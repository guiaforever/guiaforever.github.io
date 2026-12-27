# Editar el contenido de Guía Forever

El sitio ahora utiliza páginas HTML estáticas. Los textos y elementos principales están escritos directamente en cada archivo HTML; no se generan desde objetos JavaScript.

## Dónde editar

- Portada: `index.html`
- Guías de clase: `clases/warrior.html`, `clases/paladin.html`, `clases/hunter.html`, `clases/rogue.html`, `clases/priest.html`, `clases/shaman.html`, `clases/mage.html`, `clases/warlock.html` y `clases/druid.html`.
- Hardcore: `hardcore/index.html`
- Addons: `addons/index.html`
- Índice de Lore: `lore/index.html`
- Artículos de Lore: cada artículo tiene su propio `lore/<slug>/index.html`.
- Estilos compartidos: `styles.css`.

## Cómo hacer cambios

Edita directamente el texto, encabezados, listas, enlaces e imágenes en el HTML correspondiente. No necesitas modificar JavaScript para cambiar contenido. El JavaScript restante se limita a interacciones pequeñas, como abrir el menú móvil y cambiar de pestaña; el contenido de las pestañas ya está presente en el HTML.

Todas las páginas enlazan la hoja de estilos común `/styles.css`. Los cambios de diseño compartidos deben hacerse allí.

## SEO

Cada sección tiene su propio archivo HTML, título de página y descripción meta. Esto permite que los buscadores encuentren contenido sin tener que ejecutar un renderizador de JavaScript. El mapa del sitio está en `sitemap.xml`.
