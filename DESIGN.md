# Sistema de diseño — Portal institucional UTU

## Propósito y modo de experiencia
Portal institucional público de la Universidad Tecnológica del Usumacinta. La experiencia principal es **Persuade + Read**: orientar a aspirantes, estudiantes, comunidad y visitantes; presentar la identidad institucional y facilitar el acceso a información académica y de contacto.

## Identidad visual
- Azul institucional: `#30348C`.
- Verde institucional: `#30BF97`.
- Fondo principal: blanco; superficies secundarias: `#F7F8FC` y `#F2F2F2`.
- Texto principal: `#1C1F33`; tinta oscura: `#0F1226`; texto secundario: `#5B607A`.
- Conservar los colores oficiales y no sustituirlos por gradientes genéricos. Los gradientes existentes se reservan para superficies institucionales puntuales.

## Tipografía
- Cuerpo: Inter.
- Títulos y display: Manrope.
- Escala tipográfica por roles mediante variables `--fs-*`.
- Titulares con contraste claro de tamaño, peso y espacio; cuerpo con interlineado generoso y medida de lectura aproximada de 60–70 caracteres.
- Evitar títulos de sección pequeños y textos secundarios excesivamente largos.

## Espaciado y composición
- Contenedor máximo: `--container-max`; padding lateral fluido: `--container-pad`.
- Espaciado de secciones: `--section-space`; variante compacta: `--section-space-compact`.
- Agrupar por proximidad antes de añadir cajas o bordes.
- Mantener una jerarquía por sección: contexto breve, título dominante, descripción concisa y acción cuando aplique.
- No convertir cada bloque de contenido en una tarjeta.

## Componentes
- Botones geométricos, con esquinas discretamente redondeadas; radio de referencia `--radius-control`.
- Tarjetas solo cuando el contenido sea una unidad comparable; radio de referencia `--radius-card`.
- Evitar controles tipo cápsula/pill como patrón visual dominante.
- Header institucional compartido, navegación desktop por categorías y menú móvil con acordeones.
- Las páginas interiores deben conservar breadcrumbs y una cabecera con título y descripción.

## Responsive
- Mobile-first; breakpoints por necesidad del contenido.
- Móvil: lectura en una columna, objetivos táctiles de al menos 44px y navegación que respeta las áreas seguras del dispositivo.
- Tablet: composiciones de dos columnas cuando el contenido lo permita.
- Escritorio: usar el espacio horizontal sin estirar las líneas de lectura.
- Conservar el comportamiento del hero con `svh` / `dvh` para adaptarse a las barras del navegador móvil.

## Movimiento y estados
- Movimiento breve y funcional: feedback, continuidad y revelado de contenido.
- No ocultar contenido esencial si falla JavaScript.
- Respetar `prefers-reduced-motion`.
- No usar animaciones permanentes o `will-change` global sin necesidad.
- Focus visible consistente; controles táctiles con área suficiente.

## Rendimiento y accesibilidad
- Reservar dimensiones para imágenes y medios.
- Priorizar el recurso LCP; usar lazy loading solo para recursos fuera de la primera vista.
- Preferir imágenes responsivas y formatos modernos cuando existan variantes optimizadas.
- Mantener contraste AA, orden semántico de encabezados, navegación por teclado y etiquetas accesibles.

## Límites de dirección
- No reemplazar la identidad institucional ni inventar información oficial.
- No añadir contenido factual, fechas, cifras o servicios sin fuente confirmada.
- Evitar exceso de tarjetas, chips, pills, gradientes, blur y animaciones decorativas.
- La oferta educativa debe priorizar el grado de Ingeniería o Licenciatura y presentar TSU como etapa inicial de continuidad, según el contenido institucional existente.
