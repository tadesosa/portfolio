# Tadeo Sosa: página personal

Sitio estático en español e inglés (HTML, CSS y JS, sin compilación). El visitante completa una frase y un celular 3D arma una app de ejemplo para su negocio; con eso se escribe solo el mensaje de WhatsApp.

- `index.html`: contenido. El español está en el texto y el inglés en `data-en`.
- `data.js`: rubros, colores, servicios y precios de ejemplo de la portada.
- `main.js`: idioma, frase, mensaje y número de WhatsApp (`WHATSAPP`; también está en los links de `index.html`).
- `screen.js`: la app que se ve en el celular, dibujada en un canvas.
- `scene.js`: el celular 3D (Three.js). Si el equipo no soporta WebGL queda uno plano.
- `vendor/three.js`: Three.js recortado a lo que se usa (licencia MIT).

Para verlo en local: `python -m http.server` dentro de esta carpeta.
Para abrirlo en un idioma fijo: `?lang=es` o `?lang=en`.
