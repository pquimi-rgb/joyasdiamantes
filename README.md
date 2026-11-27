# AURÉLIA — Sitio Web de Alta Joyería (Cadenas y Anillos de Diamante)

Plantilla web de lujo lista para desplegar gratuitamente en **GitHub Pages**.

## Estructura del Proyecto
- `index.html`: Estructura principal del sitio (Hero, Pilares de Calidad, Catálogo con Filtros, Artesanía, Atelier a Medida, Carrito y Modal de Vista Rápida).
- `css/styles.css`: Diseño editorial responsivo en tonos Marfil, Obsidiana y Oro Champán.
- `js/app.js`: Catálogo dinámico, filtros por categoría, carrito de selección y conexión directa con WhatsApp.

## Cómo publicar en GitHub Pages en 3 pasos
1. Crea un nuevo repositorio público en GitHub (ej. `mi-joyeria`).
2. Descomprime este archivo `.zip` y sube todos los archivos (`index.html`, carpeta `css/`, carpeta `js/`, `README.md`) a la raíz de tu repositorio.
3. Ve a **Settings > Pages**, en *Source* selecciona la rama `main` y la carpeta `/ (root)`, y guarda. En unos segundos tendrás tu enlace activo.

## Personalización Rápida
- **Número de WhatsApp:** Abre `js/app.js` y modifica la constante `WHATSAPP_NUMBER = "593990000000";` en la línea 6 con tu número real (incluyendo código de país sin `+`).
- **Nombre de tu marca:** Busca y reemplaza `AURÉLIA` en `index.html` por el nombre de tu joyería.
- **Productos y precios:** Edita el arreglo `products` dentro de `js/app.js` con tus propias fotos, pesos en gramos, quilates y precios.
