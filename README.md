# M&M Drilling Fluids Service — Propuesta de Rediseño Corporativo

Propuesta visual moderna para **M&M Drilling Fluids Service S.A.C.** elaborada a partir de los textos e imágenes originales de [mymdrillingfluids.com](https://mymdrillingfluids.com/).

## Características principales
- Estética industrial B2B con **bordes rectos (`0px`)** y alto contraste (`Obsidian Dark` + `Warm Alabaster`).
- Tipografía corporativa de ingeniería: **IBM Plex Sans** + **IBM Plex Mono**.
- Catálogo interactivo de los **14 productos publicados** con filtro por pestañas lineales, búsqueda en tiempo real y vista de detalle con cotización prellenada y enlace directo a WhatsApp.
- Sección **Nosotros** (socios creadores, trayectoria internacional, Misión/Visión, Valores y certificaciones ISO 9001, 14001 y 45001).
- Sección **Servicios** (5 servicios con vistas de detalle y sectores de aplicación).
- Sección **Noticias** con galería fotográfica y visor lightbox (soporte teclado `Escape`, `←`, `→`).
- Animaciones corporativas respetando `prefers-reduced-motion`.

## Cómo visualizarlo
1. **Directo (sin dependencias):** abre `index.html` en tu navegador.
2. **Con servidor local:**
   ```bash
   node server.js
   ```
   y abre `http://localhost:3000`.
3. **GitHub Pages:** al encontrarse `index.html` en la raíz, puedes habilitar **Settings → Pages → Branch: `main` / `/ (root)`** para compartir un enlace en vivo.

## Próximo paso sugerido
Para la versión final con panel administrativo se recomienda migrar esta interfaz a **Astro + Node.js + MySQL** (verificando carga persistente de imágenes y PDFs TDS/SDS).
