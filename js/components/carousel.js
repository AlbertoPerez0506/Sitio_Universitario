import { prefersReducedMotion } from '../core/utils.js';

export function initCarousels() {
    document.querySelectorAll('[data-carousel]').forEach(root => {
        if (root.dataset.carouselReady === 'true') return;
        const track = root.querySelector('[data-carousel-track]');
        const slides = Array.from(root.querySelectorAll('[data-carousel-slide]'));
        if (!track || slides.length < 2) return;
        root.dataset.carouselReady = 'true';

        const prev = root.querySelector('[data-carousel-prev]');
        const next = root.querySelector('[data-carousel-next]');
        const dotsWrap = root.querySelector('[data-carousel-dots]');
        const toggle = root.querySelector('[data-carousel-toggle]');
        const progress = root.querySelector('[data-carousel-progress] .hero__progress-bar');
        const current = root.querySelector('[data-carousel-current]');
        const total = root.querySelector('[data-carousel-total]');
        const delay = Math.max(0, Number.parseInt(root.dataset.autoplay || '0', 10) || 0);
        const reduced = prefersReducedMotion();
        const pad = n => String(n).padStart(2, '0');

        let index = Math.max(0, slides.findIndex(s => s.classList.contains('is-active')));
        let timer = 0, frame = 0, sequence = 0;
        let userPaused = false, hovered = false, focused = false, visible = true;
        let destroyed = false, pointer = null;

        if (total) total.textContent = pad(slides.length);
        const dots = [];
        if (dotsWrap) {
            const fragment = document.createDocumentFragment();
            slides.forEach((_, i) => {
                const dot = document.createElement('button');
                dot.type = 'button'; dot.className = 'hero__dot';
                dot.setAttribute('aria-label', `Mostrar diapositiva ${i + 1}`);
                dot.setAttribute('aria-current', String(i === index));
                dot.addEventListener('click', () => goTo(i, true));
                dots.push(dot); fragment.appendChild(dot);
            });
            dotsWrap.replaceChildren(fragment);
        }

        const canAutoplay = () => !destroyed && !reduced && delay > 0 &&
            !userPaused && !hovered && !focused && visible && !document.hidden;

        function stopClock() {
            if (timer) clearTimeout(timer);
            timer = 0;
            if (frame) cancelAnimationFrame(frame);
            frame = 0;
            progress?.classList.remove('is-animating');
        }
        function startClock() {
            stopClock();
            if (!canAutoplay()) return;
            if (progress) {
                progress.style.setProperty('--hero-autoplay-duration', `${delay}ms`);
                frame = requestAnimationFrame(() => {
                    frame = 0;
                    if (canAutoplay()) progress.classList.add('is-animating');
                });
            }
            timer = window.setTimeout(() => { timer = 0; goTo(index + 1, false); }, delay);
        }
        function update() {
            slides.forEach((slide, i) => {
                const active = i === index;
                slide.classList.toggle('is-active', active);
                slide.setAttribute('aria-hidden', String(!active));
                if ('inert' in slide) active ? slide.removeAttribute('inert') : slide.setAttribute('inert', '');
            });
            dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
            if (current) current.textContent = pad(index + 1);
            track.style.transform = `translate3d(-${index * 100}%,0,0)`;
        }
        function prepare(position) {
            const image = slides[position]?.querySelector('img');
            if (!image) return Promise.resolve();
            image.loading = 'eager';
            if ('fetchPriority' in image && position !== 0) image.fetchPriority = 'low';
            const decode = () => image.decode ? image.decode().catch(() => {}) : Promise.resolve();
            if (image.complete) return image.naturalWidth ? decode() : Promise.resolve();
            return new Promise(resolve => {
                let done = false;
                const finish = () => {
                    if (done) return;
                    done = true;
                    image.removeEventListener('load', finish);
                    image.removeEventListener('error', finish);
                    resolve();
                };
                image.addEventListener('load', finish, { once: true });
                image.addEventListener('error', finish, { once: true });
                window.setTimeout(finish, 2200);
            }).then(decode).catch(() => {});
        }
        async function goTo(target, manual = false) {
            if (destroyed) return;
            if (manual) stopClock();
            const destination = (target + slides.length) % slides.length;
            const ticket = ++sequence;
            await prepare(destination);
            if (destroyed || ticket !== sequence) return;
            index = destination;
            update();
            const ahead = (index + 1) % slides.length;
            if (ahead !== 0 && ahead !== index) prepare(ahead);
            startClock();
        }

        prev?.addEventListener('click', () => goTo(index - 1, true));
        next?.addEventListener('click', () => goTo(index + 1, true));
        root.addEventListener('keydown', e => {
            if (e.altKey || e.ctrlKey || e.metaKey) return;
            if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1, true); }
            else if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1, true); }
            else if (e.key === 'Home') { e.preventDefault(); goTo(0, true); }
            else if (e.key === 'End') { e.preventDefault(); goTo(slides.length - 1, true); }
        });
        root.addEventListener('pointerenter', () => { hovered = true; stopClock(); });
        root.addEventListener('pointerleave', () => { hovered = false; startClock(); });
        root.addEventListener('focusin', () => { focused = true; stopClock(); });
        root.addEventListener('focusout', e => {
            if (e.relatedTarget && root.contains(e.relatedTarget)) return;
            focused = false; startClock();
        });
        toggle?.addEventListener('click', () => {
            userPaused = !userPaused;
            toggle.setAttribute('aria-pressed', String(userPaused));
            toggle.setAttribute('aria-label', userPaused ? 'Reanudar carrusel' : 'Pausar carrusel');
            startClock();
        });

        root.addEventListener('pointerdown', e => {
            if (e.pointerType !== 'touch' || !e.isPrimary) return;
            pointer = { x: e.clientX, y: e.clientY, id: e.pointerId };
            stopClock();
        }, { passive: true });
        root.addEventListener('pointerup', e => {
            if (!pointer || e.pointerId !== pointer.id) return;
            const dx = e.clientX - pointer.x, dy = e.clientY - pointer.y;
            pointer = null;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) goTo(index + (dx < 0 ? 1 : -1), true);
            else startClock();
        }, { passive: true });
        root.addEventListener('pointercancel', () => { pointer = null; startClock(); }, { passive: true });

        const onVisibility = () => startClock();
        document.addEventListener('visibilitychange', onVisibility);
        let observer = null;
        if ('IntersectionObserver' in window) {
            observer = new IntersectionObserver(entries => {
                visible = entries[0]?.isIntersecting ?? true;
                startClock();
            }, { threshold: 0.12 });
            observer.observe(root);
        }
        update();
        prepare(index).then(() => {
            if (destroyed) return;
            const ahead = (index + 1) % slides.length;
            if (ahead !== 0) prepare(ahead);
            startClock();
        });
        root.addEventListener('utu:carousel-destroy', () => {
            destroyed = true; stopClock(); observer?.disconnect();
            document.removeEventListener('visibilitychange', onVisibility);
        }, { once: true });
    });
}
