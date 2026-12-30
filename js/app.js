window.MYM_APP = (function () {
  const DATA = window.MYM_DATA;
  const ANIM = window.MYM_ANIM;

  const state = {
    homeCategory: "all",
    catalogCategory: "all",
    catalogQuery: "",
    lightboxImages: [],
    lightboxIndex: 0
  };

  const ICONS = {
    arrowRight:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>',
    arrowLeft:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"></path><path d="m12 19-7-7 7-7"></path></svg>',
    chevLeft:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>',
    chevRight:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>',
    search:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>',
    pin:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    mail:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',
    phone:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
    check:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>',
    whatsapp:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z"></path></svg>'
  };

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCategoryLabel(key) {
    const found = DATA.productCategories.find(function (c) {
      return c.key === key;
    });
    return found ? found.label : "Producto";
  }

  function getFilteredProducts(category, query) {
    const q = (query || "").trim().toLowerCase();
    return DATA.products.filter(function (p) {
      const catMatch = !category || category === "all" || p.categoryKey === category;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        p.name,
        p.shortSubtitle,
        p.categoryHeading,
        p.presentation,
        p.descriptionParagraphs.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return haystack.indexOf(q) !== -1;
    });
  }

  function renderProductCard(product, delayIndex) {
    const delay = Math.min(delayIndex * 55, 330);
    return (
      '<article class="product-card reveal" style="--delay:' + delay + 'ms">' +
      '  <a href="#producto/' + escapeHtml(product.slug) + '" class="product-stage" aria-label="Ver detalle de ' + escapeHtml(product.name) + '">' +
      '    <img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name) + '" loading="lazy" />' +
      "  </a>" +
      '  <div class="product-body">' +
      '    <p class="product-cat">' + escapeHtml(product.categoryHeading) + "</p>" +
      '    <h3 class="product-title"><a href="#producto/' + escapeHtml(product.slug) + '">' + escapeHtml(product.name) + "</a></h3>" +
      '    <p class="product-tagline">' + escapeHtml(product.shortSubtitle) + "</p>" +
      '    <div class="product-footer">' +
      '      <span class="pack-badge" title="' + escapeHtml(product.presentation) + '">' + escapeHtml(product.presentation) + "</span>" +
      '      <a href="#producto/' + escapeHtml(product.slug) + '" class="card-link">Ver más ' + ICONS.arrowRight + "</a>" +
      "    </div>" +
      "  </div>" +
      "</article>"
    );
  }

  function renderServiceCard(service, delayIndex) {
    const delay = Math.min(delayIndex * 65, 320);
    return (
      '<article class="service-card reveal" style="--delay:' + delay + 'ms">' +
      '  <a href="#servicio/' + escapeHtml(service.slug) + '" class="service-card-media">' +
      '    <img src="' + escapeHtml(service.image) + '" alt="' + escapeHtml(service.title) + '" loading="lazy" />' +
      '    <span class="service-num">' + escapeHtml(service.number) + "</span>" +
      "  </a>" +
      '  <div class="service-card-body">' +
      '    <h3 class="service-card-title"><a href="#servicio/' + escapeHtml(service.slug) + '">' + escapeHtml(service.title) + "</a></h3>" +
      '    <p class="service-card-summary">' + escapeHtml(service.summary) + "</p>" +
      '    <a href="#servicio/' + escapeHtml(service.slug) + '" class="service-card-link">Ver detalle ' + ICONS.arrowRight + "</a>" +
      "  </div>" +
      "</article>"
    );
  }

  function renderForm(options) {
    const opts = options || {};
    const dark = Boolean(opts.dark);
    const title = opts.title || "Solicitar información";
    const lead = opts.lead || "Rellena el formulario y nos pondremos en contacto contigo a la brevedad.";
    const defaultMsg = opts.defaultMessage || "";
    const submitLabel = opts.submitLabel || "Enviar";
    const formId = opts.id || "contact-form";

    return (
      '<div class="form-card ' + (dark ? "form-card-dark" : "") + '">' +
      "  <h3>" + escapeHtml(title) + "</h3>" +
      '  <p class="form-lead">' + escapeHtml(lead) + "</p>" +
      '  <form class="js-demo-form" id="' + escapeHtml(formId) + '" novalidate>' +
      '    <div class="form-grid">' +
      '      <div class="form-group">' +
      '        <label for="' + escapeHtml(formId) + '-name">Nombre y apellido *</label>' +
      '        <input type="text" id="' + escapeHtml(formId) + '-name" name="name" placeholder="Tu nombre completo" required />' +
      "      </div>" +
      '      <div class="form-group">' +
      '        <label for="' + escapeHtml(formId) + '-email">Correo electrónico *</label>' +
      '        <input type="email" id="' + escapeHtml(formId) + '-email" name="email" placeholder="nombre@empresa.com" required />' +
      "      </div>" +
      '      <div class="form-group">' +
      '        <label for="' + escapeHtml(formId) + '-phone">Teléfono</label>' +
      '        <input type="tel" id="' + escapeHtml(formId) + '-phone" name="phone" placeholder="+51 999 999 999" />' +
      "      </div>" +
      '      <div class="form-group">' +
      '        <label for="' + escapeHtml(formId) + '-country">País</label>' +
      '        <input type="text" id="' + escapeHtml(formId) + '-country" name="country" placeholder="Perú" />' +
      "      </div>" +
      '      <div class="form-group full">' +
      '        <label for="' + escapeHtml(formId) + '-message">Mensaje *</label>' +
      '        <textarea id="' + escapeHtml(formId) + '-message" name="message" placeholder="Cuéntanos sobre tu requerimiento o proyecto..." required>' + escapeHtml(defaultMsg) + "</textarea>" +
      "      </div>" +
      "    </div>" +
      '    <div class="form-submit-row">' +
      '      <button type="submit" class="btn btn-primary">' + escapeHtml(submitLabel) + " " + ICONS.arrowRight + "</button>" +
      '      <p class="form-note">Respuesta directa vía ' + escapeHtml(DATA.brand.email) + "</p>" +
      "    </div>" +
      '    <div class="form-feedback" role="status" aria-live="polite"></div>' +
      "  </form>" +
      "</div>"
    );
  }

  function renderContactCards() {
    return (
      '<div class="contact-info-list">' +
      '  <div class="contact-info-card">' +
      '    <span class="contact-icon-wrap">' + ICONS.pin + "</span>" +
      "    <div>" +
      '      <p class="mono-label">Ubicación</p>' +
      '      <p class="contact-info-value">' + escapeHtml(DATA.brand.location) + "</p>" +
      "    </div>" +
      "  </div>" +
      '  <a class="contact-info-card" href="mailto:' + escapeHtml(DATA.brand.email) + '">' +
      '    <span class="contact-icon-wrap">' + ICONS.mail + "</span>" +
      "    <div>" +
      '      <p class="mono-label">Correo electrónico</p>' +
      '      <p class="contact-info-value">' + escapeHtml(DATA.brand.email) + "</p>" +
      "    </div>" +
      "  </a>" +
      '  <a class="contact-info-card" href="' + escapeHtml(DATA.brand.phoneHref) + '">' +
      '    <span class="contact-icon-wrap">' + ICONS.phone + "</span>" +
      "    <div>" +
      '      <p class="mono-label">Teléfono / WhatsApp</p>' +
      '      <p class="contact-info-value">' + escapeHtml(DATA.brand.phoneDisplay) + "</p>" +
      "    </div>" +
      "  </a>" +
      "</div>"
    );
  }

  function renderFoundersStrip() {
    const items = DATA.about.founders
      .map(function (f) {
        return '<div class="founder-entry">' + escapeHtml(f) + "</div>";
      })
      .join("");
    return (
      '<div class="founders-block">' +
      '  <p class="mono-label founders-label">Socios creadores</p>' +
      '  <div class="founders-strip">' + items + "</div>" +
      "</div>"
    );
  }

  function renderCountriesStrip(label) {
    const title = label || "Trayectoria nacional e internacional";
    const items = DATA.about.countries
      .map(function (c, idx) {
        const sep = idx > 0 ? '<span class="country-sep" aria-hidden="true">/</span>' : "";
        return sep + '<span class="country-name">' + escapeHtml(c) + "</span>";
      })
      .join("");
    return (
      '<div class="countries-strip">' +
      '  <p class="mono-label countries-label">' + escapeHtml(title) + "</p>" +
      '  <p class="countries-inline">' + items + "</p>" +
      "</div>"
    );
  }

  function renderPageHero(eyebrow, title, subtitle, bgImage, breadcrumbs) {
    const crumbsHtml = (breadcrumbs || [])
      .map(function (c, idx, arr) {
        const isLast = idx === arr.length - 1;
        if (isLast || !c.href) {
          return "<span>" + escapeHtml(c.label) + "</span>";
        }
        return '<a href="' + escapeHtml(c.href) + '">' + escapeHtml(c.label) + '</a><span class="breadcrumb-sep">/</span>';
      })
      .join("");

    return (
      '<section class="page-hero">' +
      '  <img class="page-hero-bg" src="' + escapeHtml(bgImage) + '" alt="" aria-hidden="true" />' +
      '  <div class="page-hero-overlay" aria-hidden="true"></div>' +
      '  <div class="container">' +
      (crumbsHtml ? '    <nav class="breadcrumb" aria-label="Ruta de navegación">' + crumbsHtml + "</nav>" : "") +
      '    <span class="eyebrow">' + escapeHtml(eyebrow) + "</span>" +
      '    <h1 class="page-hero-title">' + escapeHtml(title) + "</h1>" +
      (subtitle ? '    <p class="page-hero-sub">' + escapeHtml(subtitle) + "</p>" : "") +
      "  </div>" +
      "</section>"
    );
  }

  /* =========================================================
     VIEW 1: HOME
     ========================================================= */
  function renderHome() {
    const slidesHtml = DATA.hero.slides
      .map(function (slide, idx) {
        return (
          '<div class="hero-slide ' + (idx === 0 ? "is-active" : "") + '" data-label="' + escapeHtml(slide.label) + '">' +
          '  <img class="hero-slide-img" src="' + escapeHtml(slide.image) + '" alt="' + escapeHtml(slide.alt) + '" />' +
          "</div>"
        );
      })
      .join("");

    const dotsHtml = DATA.hero.slides
      .map(function (slide, idx) {
        return (
          '<button type="button" class="hero-dot ' + (idx === 0 ? "is-active" : "") + '" aria-label="Ver diapositiva ' + (idx + 1) + ': ' + escapeHtml(slide.label) + '" aria-selected="' + (idx === 0 ? "true" : "false") + '">' +
          '  <span class="hero-dot-bar"></span>' +
          "</button>"
        );
      })
      .join("");

    const metricsHtml = DATA.metrics
      .map(function (m, idx) {
        return (
          '<div class="metric-item reveal" style="--delay:' + idx * 80 + 'ms">' +
          '  <div class="stat-number" data-target="' + m.target + '" data-prefix="' + escapeHtml(m.prefix) + '" data-suffix="' + escapeHtml(m.suffix) + '">' + escapeHtml(m.prefix + m.target + m.suffix) + "</div>" +
          '  <p class="metric-label">' + escapeHtml(m.label) + "</p>" +
          "</div>"
        );
      })
      .join("");

    const thumbsHtml = DATA.about.galleryImages
      .map(function (img, idx) {
        return (
          '<button type="button" class="about-thumb ' + (idx === 0 ? "is-active" : "") + '" data-gallery-thumb data-src="' + escapeHtml(img.src) + '" data-caption="' + escapeHtml(img.caption) + '" aria-label="Ver imagen: ' + escapeHtml(img.caption) + '">' +
          '  <img src="' + escapeHtml(img.src) + '" alt="' + escapeHtml(img.caption) + '" loading="lazy" />' +
          "</button>"
        );
      })
      .join("");

    const homeFilterPills = DATA.productCategories
      .map(function (cat) {
        const count = cat.key === "all" ? DATA.products.length : getFilteredProducts(cat.key, "").length;
        return (
          '<button type="button" class="filter-pill ' + (state.homeCategory === cat.key ? "is-active" : "") + '" data-home-filter="' + escapeHtml(cat.key) + '">' +
          escapeHtml(cat.label) + " (" + count + ")" +
          "</button>"
        );
      })
      .join("");

    const homeProducts = getFilteredProducts(state.homeCategory, "").slice(0, 6);
    const homeProductsHtml = homeProducts
      .map(function (p, i) {
        return renderProductCard(p, i);
      })
      .join("");

    const isoCardsHtml = DATA.about.certifications
      .map(function (cert, idx) {
        return (
          '<div class="iso-card reveal-scale" style="--delay:' + idx * 80 + 'ms">' +
          '  <img src="' + escapeHtml(cert.image) + '" alt="Certificación ' + escapeHtml(cert.code) + '" loading="lazy" />' +
          '  <p class="iso-card-code">' + escapeHtml(cert.code) + "</p>" +
          '  <p class="iso-card-label">' + escapeHtml(cert.label) + "</p>" +
          "</div>"
        );
      })
      .join("");

    const servicesHtml = DATA.services
      .map(function (s, idx) {
        return renderServiceCard(s, idx);
      })
      .join("");

    const latestNews = DATA.news[0];

    return (
      '<div class="page-view">' +
      '  <section class="hero" data-hero-slider>' +
      '    <div class="hero-slides">' + slidesHtml + "</div>" +
      '    <div class="hero-overlay" aria-hidden="true"></div>' +
      '    <div class="hero-topo" aria-hidden="true"></div>' +
      '    <div class="container hero-content">' +
      '      <div class="hero-inner">' +
      '        <div class="hero-badge">' +
      '          <span class="hero-badge-dot" aria-hidden="true"></span>' +
      '          <span class="mono-label" data-hero-label>' + escapeHtml(DATA.hero.slides[0].label) + "</span>" +
      "        </div>" +
      '        <h1 class="hero-title">' + escapeHtml(DATA.hero.headline) + "</h1>" +
      '        <p class="hero-subtitle">' + escapeHtml(DATA.hero.subheadline) + "</p>" +
      '        <div class="hero-actions">' +
      '          <a href="#empresa-resumen" class="btn btn-primary">' + escapeHtml(DATA.hero.ctaLabel) + " " + ICONS.arrowRight + "</a>" +
      '          <a href="#productos" class="btn btn-outline-light">Explorar productos (14)</a>' +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      '    <div class="hero-controls">' +
      '      <div class="container hero-controls-inner">' +
      '        <div class="hero-dots" role="tablist" aria-label="Diapositivas">' + dotsHtml + "</div>" +
      '        <div class="hero-arrows">' +
      '          <button type="button" class="hero-arrow" data-hero-prev aria-label="Diapositiva anterior">' + ICONS.chevLeft + "</button>" +
      '          <button type="button" class="hero-arrow" data-hero-next aria-label="Diapositiva siguiente">' + ICONS.chevRight + "</button>" +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </section>" +

      '  <section class="metrics-bar" aria-label="Indicadores de la empresa">' +
      '    <div class="container"><div class="metrics-grid">' + metricsHtml + "</div></div>" +
      "  </section>" +

      '  <section id="empresa-resumen" class="section-white section-pad">' +
      '    <div class="container">' +
      '      <div class="about-split">' +
      '        <div class="reveal-left" data-about-gallery>' +
      '          <div class="about-gallery-main">' +
      '            <img data-gallery-main src="' + escapeHtml(DATA.about.galleryImages[0].src) + '" alt="' + escapeHtml(DATA.about.galleryImages[0].caption) + '" />' +
      '            <span class="about-gallery-caption" data-gallery-caption>' + escapeHtml(DATA.about.galleryImages[0].caption) + "</span>" +
      "          </div>" +
      '          <div class="about-thumbs">' + thumbsHtml + "</div>" +
      "        </div>" +
      '        <div class="about-copy reveal-right">' +
      '          <span class="eyebrow">Desde 2019 · Lima, Perú</span>' +
      '          <h2 class="section-title">' + escapeHtml(DATA.about.title) + "</h2>" +
      '          <p>' + escapeHtml(DATA.about.paragraphs[0]) + "</p>" +
      renderFoundersStrip() +
      '          <a href="#nosotros" class="btn btn-outline-dark">Leer más ' + ICONS.arrowRight + "</a>" +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </section>" +

      '  <section class="section-light section-pad">' +
      '    <div class="container">' +
      '      <div class="section-head-row reveal">' +
      "        <div>" +
      '          <span class="eyebrow">Portafolio especializado</span>' +
      '          <h2 class="section-title">Nuestros Productos</h2>' +
      '          <p class="section-subtitle">' + escapeHtml(DATA.sectionIntros.productsSubtitle) + "</p>" +
      "        </div>" +
      '        <a href="#productos" class="btn btn-primary">Ver todos los productos ' + ICONS.arrowRight + "</a>" +
      "      </div>" +
      '      <div class="filter-bar reveal">' +
      '        <div class="filter-pills" id="home-filter-pills">' + homeFilterPills + "</div>" +
      "      </div>" +
      '      <div class="products-grid" id="home-products-grid">' + homeProductsHtml + "</div>" +
      "    </div>" +
      "  </section>" +

      '  <section class="section-white section-pad-sm">' +
      '    <div class="container">' +
      '      <div class="iso-band">' +
      '        <div class="reveal-left">' +
      '          <span class="eyebrow">Respaldo y estándares</span>' +
      '          <h2 class="section-title">Políticas de Calidad &amp; Trayectoria Internacional</h2>' +
      '          <p class="section-subtitle">' + escapeHtml(DATA.about.qualityPolicy[1]) + "</p>" +
      renderCountriesStrip("Trayectoria nacional e internacional") +
      "        </div>" +
      '        <div class="iso-cards">' + isoCardsHtml + "</div>" +
      "      </div>" +
      "    </div>" +
      "  </section>" +

      '  <section class="section-dark section-pad">' +
      '    <div class="container">' +
      '      <div class="section-head-row reveal">' +
      "        <div>" +
      '          <span class="eyebrow">Ingeniería y campo</span>' +
      '          <h2 class="section-title">Nuestros Servicios</h2>' +
      '          <p class="section-subtitle">' + escapeHtml(DATA.sectionIntros.servicesSubtitle) + "</p>" +
      "        </div>" +
      '        <a href="#servicios" class="btn btn-outline-light">Ver todos ' + ICONS.arrowRight + "</a>" +
      "      </div>" +
      '      <div class="services-grid">' + servicesHtml + "</div>" +
      "    </div>" +
      "  </section>" +

      '  <section class="section-light section-pad">' +
      '    <div class="container">' +
      '      <div class="section-head-row reveal">' +
      "        <div>" +
      '          <span class="eyebrow">Actualidad</span>' +
      '          <h2 class="section-title">Noticias</h2>' +
      "        </div>" +
      '        <a href="#noticias" class="btn btn-outline-dark">Ver noticias ' + ICONS.arrowRight + "</a>" +
      "      </div>" +
      '      <article class="news-feature-card reveal">' +
      '        <a href="#noticia/' + escapeHtml(latestNews.slug) + '" class="news-feature-media">' +
      '          <img src="' + escapeHtml(latestNews.coverImage) + '" alt="' + escapeHtml(latestNews.title) + '" loading="lazy" />' +
      "        </a>" +
      '        <div class="news-feature-body">' +
      '          <div class="news-meta">' +
      "            <span>" + escapeHtml(latestNews.date) + "</span>" +
      '            <span class="dot" aria-hidden="true"></span>' +
      "            <span>" + escapeHtml(latestNews.author) + "</span>" +
      "          </div>" +
      '          <h3 class="news-feature-title"><a href="#noticia/' + escapeHtml(latestNews.slug) + '">' + escapeHtml(latestNews.title) + "</a></h3>" +
      '          <p class="news-feature-excerpt">' + escapeHtml(latestNews.excerpt) + "</p>" +
      '          <div><a href="#noticia/' + escapeHtml(latestNews.slug) + '" class="btn btn-primary">Ver más ' + ICONS.arrowRight + "</a></div>" +
      "        </div>" +
      "      </article>" +
      "    </div>" +
      "  </section>" +

      '  <section class="section-white section-pad">' +
      '    <div class="container">' +
      '      <div class="contact-grid">' +
      '        <div class="reveal-left">' +
      '          <span class="eyebrow">Hablemos</span>' +
      '          <h2 class="section-title">Contacto</h2>' +
      '          <p class="section-subtitle">' + escapeHtml(DATA.sectionIntros.contactLead) + "</p>" +
      renderContactCards() +
      "        </div>" +
      '        <div class="reveal-right">' +
      renderForm({
        id: "home-contact-form",
        title: "Envíanos tu consulta",
        lead: "Nuestro equipo técnico responde solicitudes de cotización y asesoría a la brevedad."
      }) +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </section>" +
      "</div>"
    );
  }

  /* =========================================================
     VIEW 2: NOSOTROS
     ========================================================= */
  function renderAbout() {
    const paragraphsHtml = DATA.about.paragraphs
      .map(function (p) {
        return "<p>" + escapeHtml(p) + "</p>";
      })
      .join("");

    const thumbsHtml = DATA.about.galleryImages
      .map(function (img, idx) {
        return (
          '<button type="button" class="about-thumb ' + (idx === 0 ? "is-active" : "") + '" data-gallery-thumb data-src="' + escapeHtml(img.src) + '" data-caption="' + escapeHtml(img.caption) + '" aria-label="Ver imagen: ' + escapeHtml(img.caption) + '">' +
          '  <img src="' + escapeHtml(img.src) + '" alt="' + escapeHtml(img.caption) + '" loading="lazy" />' +
          "</button>"
        );
      })
      .join("");

    const missionHtml = DATA.about.mission
      .map(function (m) {
        return "<p>" + escapeHtml(m) + "</p>";
      })
      .join("");

    const visionHtml = DATA.about.vision
      .map(function (v) {
        return "<p>" + escapeHtml(v) + "</p>";
      })
      .join("");

    const valuesHtml = DATA.about.values
      .map(function (val, idx) {
        const num = String(idx + 1).padStart(2, "0");
        return (
          '<div class="value-card reveal" style="--delay:' + idx * 55 + 'ms">' +
          '  <p class="value-index">' + num + "</p>" +
          '  <p class="value-name">' + escapeHtml(val) + "</p>" +
          "</div>"
        );
      })
      .join("");

    const qualityHtml = DATA.about.qualityPolicy
      .map(function (q) {
        return "<p>" + escapeHtml(q) + "</p>";
      })
      .join("");

    const isoCardsHtml = DATA.about.certifications
      .map(function (cert, idx) {
        return (
          '<div class="iso-card reveal-scale" style="--delay:' + idx * 80 + 'ms">' +
          '  <img src="' + escapeHtml(cert.image) + '" alt="Certificación ' + escapeHtml(cert.code) + '" loading="lazy" />' +
          '  <p class="iso-card-code">' + escapeHtml(cert.code) + "</p>" +
          '  <p class="iso-card-label">' + escapeHtml(cert.label) + "</p>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="page-view">' +
      renderPageHero(
        "Nosotros",
        "Nuestra Empresa",
        "Más de 30 años de experiencia combinada de nuestros socios creadores en proyectos nacionales e internacionales.",
        DATA.about.galleryImages[2].src,
        [{ label: "Inicio", href: "#inicio" }, { label: "Nosotros" }]
      ) +
      '  <section class="section-white section-pad">' +
      '    <div class="container">' +
      '      <div class="about-split">' +
      '        <div class="about-copy reveal-left">' +
      '          <span class="eyebrow">Historia y equipo fundador</span>' +
      '          <h2 class="section-title">Tecnología moderna respaldada por experiencia real</h2>' +
      paragraphsHtml +
      renderFoundersStrip() +
      renderCountriesStrip("Experiencia nacional e internacional") +
      "        </div>" +
      '        <div class="reveal-right" data-about-gallery>' +
      '          <div class="about-gallery-main">' +
      '            <img data-gallery-main src="' + escapeHtml(DATA.about.galleryImages[0].src) + '" alt="' + escapeHtml(DATA.about.galleryImages[0].caption) + '" />' +
      '            <span class="about-gallery-caption" data-gallery-caption>' + escapeHtml(DATA.about.galleryImages[0].caption) + "</span>" +
      "          </div>" +
      '          <div class="about-thumbs">' + thumbsHtml + "</div>" +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </section>" +

      '  <section class="section-light section-pad">' +
      '    <div class="container">' +
      '      <div class="mv-grid">' +
      '        <div class="mv-card reveal">' +
      '          <span class="eyebrow">Propósito</span>' +
      "          <h3>Misión</h3>" +
      missionHtml +
      "        </div>" +
      '        <div class="mv-card reveal" style="--delay:100ms">' +
      '          <span class="eyebrow">Futuro</span>' +
      "          <h3>Visión</h3>" +
      visionHtml +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </section>" +

      '  <section class="section-dark section-pad">' +
      '    <div class="container">' +
      '      <div class="reveal" style="margin-bottom:36px;">' +
      '        <span class="eyebrow">Cultura corporativa</span>' +
      '        <h2 class="section-title">Nuestros Valores</h2>' +
      "      </div>" +
      '      <div class="values-grid">' + valuesHtml + "</div>" +
      "    </div>" +
      "  </section>" +

      '  <section class="section-white section-pad">' +
      '    <div class="container">' +
      '      <div class="iso-band">' +
      '        <div class="about-copy reveal-left">' +
      '          <span class="eyebrow">Compromiso ISO</span>' +
      '          <h2 class="section-title">Políticas de Calidad</h2>' +
      qualityHtml +
      '          <div style="margin-top:26px;"><a href="#contacto" class="btn btn-primary">Contáctanos ' + ICONS.arrowRight + "</a></div>" +
      "        </div>" +
      '        <div class="iso-cards">' + isoCardsHtml + "</div>" +
      "      </div>" +
      "    </div>" +
      "  </section>" +
      "</div>"
    );
  }

  /* =========================================================
     VIEW 3: PRODUCTOS (CATÁLOGO COMPLETO)
     ========================================================= */
  function renderProducts() {
    const filterPills = DATA.productCategories
      .map(function (cat) {
        const count = cat.key === "all" ? DATA.products.length : getFilteredProducts(cat.key, "").length;
        return (
          '<button type="button" class="filter-pill ' + (state.catalogCategory === cat.key ? "is-active" : "") + '" data-catalog-filter="' + escapeHtml(cat.key) + '">' +
          escapeHtml(cat.label) + " (" + count + ")" +
          "</button>"
        );
      })
      .join("");

    const filtered = getFilteredProducts(state.catalogCategory, state.catalogQuery);

    return (
      '<div class="page-view">' +
      renderPageHero(
        "Productos",
        "Nuestros Productos",
        DATA.sectionIntros.productsSubtitle,
        "https://mymdrillingfluids.com/wp-content/uploads/2022/07/banner-ejemplo-1-1.jpg",
        [{ label: "Inicio", href: "#inicio" }, { label: "Productos" }]
      ) +
      '  <section class="section-light section-pad-sm" style="padding-bottom:96px;">' +
      '    <div class="container">' +
      '      <div class="filter-bar filter-bar-sticky">' +
      '        <div class="filter-pills" id="catalog-filter-pills">' + filterPills + "</div>" +
      '        <div class="search-box">' +
      ICONS.search +
      '          <input type="search" id="catalog-search" placeholder="Buscar producto o función..." value="' + escapeHtml(state.catalogQuery) + '" aria-label="Buscar producto" />' +
      "        </div>" +
      "      </div>" +
      '      <p class="results-meta" id="catalog-results-meta">' + renderResultsCount(filtered.length) + "</p>" +
      '      <div class="products-grid" id="catalog-products-grid">' + renderCatalogGridContent(filtered) + "</div>" +
      "    </div>" +
      "  </section>" +
      "</div>"
    );
  }

  function renderResultsCount(count) {
    return "Mostrando " + count + " de " + DATA.products.length + " productos publicados";
  }

  function renderCatalogGridContent(list) {
    if (!list.length) {
      return (
        '<div class="empty-state">' +
        "  <h3>Sin resultados</h3>" +
        "  <p>No encontramos productos que coincidan con tu búsqueda actual.</p>" +
        '  <button type="button" class="btn btn-outline-dark btn-sm" id="reset-catalog-filters">Ver los ' + DATA.products.length + " productos</button>" +
        "</div>"
      );
    }
    return list
      .map(function (p, idx) {
        return renderProductCard(p, idx);
      })
      .join("");
  }

  /* =========================================================
     VIEW 4: DETALLE DE PRODUCTO
     ========================================================= */
  function renderProductDetail(slug) {
    const product = DATA.products.find(function (p) {
      return p.slug === slug;
    });

    if (!product) {
      return (
        '<div class="page-view">' +
        renderPageHero(
          "Productos",
          "Producto no encontrado",
          "El producto solicitado no se encuentra en el catálogo actual.",
          "https://mymdrillingfluids.com/wp-content/uploads/2022/07/banner-ejemplo-1-1.jpg",
          [{ label: "Inicio", href: "#inicio" }, { label: "Productos", href: "#productos" }]
        ) +
        '  <section class="section-light section-pad"><div class="container" style="text-align:center;">' +
        '    <a href="#productos" class="btn btn-primary">Volver al catálogo de productos</a>' +
        "  </div></section>" +
        "</div>"
      );
    }

    const descHtml = product.descriptionParagraphs
      .map(function (p) {
        return "<p>" + escapeHtml(p) + "</p>";
      })
      .join("");

    const appsHtml =
      product.applications && product.applications.length
        ? '<div class="detail-list-card">' +
          "  <h3>Aplicaciones / Funciones</h3>" +
          "  <ul>" +
          product.applications
            .map(function (a) {
              return "<li>" + escapeHtml(a) + "</li>";
            })
            .join("") +
          "  </ul>" +
          "</div>"
        : "";

    const waMsg = encodeURIComponent(
      "Hola, deseo solicitar información y cotización sobre el producto " + product.name + "."
    );

    const relatedSame = DATA.products.filter(function (p) {
      return p.slug !== product.slug && p.categoryKey === product.categoryKey;
    });
    const relatedOther = DATA.products.filter(function (p) {
      return p.slug !== product.slug && p.categoryKey !== product.categoryKey;
    });
    const related = relatedSame.concat(relatedOther).slice(0, 3);
    const relatedHtml = related
      .map(function (p, i) {
        return renderProductCard(p, i);
      })
      .join("");

    return (
      '<div class="page-view">' +
      renderPageHero(
        getCategoryLabel(product.categoryKey),
        product.name,
        product.shortSubtitle,
        "https://mymdrillingfluids.com/wp-content/uploads/2022/07/foto-ejemplo-2-1.jpg",
        [
          { label: "Inicio", href: "#inicio" },
          { label: "Productos", href: "#productos" },
          { label: product.name }
        ]
      ) +
      '  <section class="section-light section-pad">' +
      '    <div class="container">' +
      '      <div class="detail-grid">' +
      '        <div class="reveal-left">' +
      '          <div class="detail-stage-card">' +
      '            <img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name) + '" />' +
      "          </div>" +
      '          <div class="detail-meta-box">' +
      '            <div class="detail-meta-col">' +
      '              <p class="mono-label">Presentación</p>' +
      '              <p class="detail-meta-value">' + escapeHtml(product.presentation) + "</p>" +
      "            </div>" +
      '            <div class="detail-meta-divider" aria-hidden="true"></div>' +
      '            <div class="detail-meta-col">' +
      '              <p class="mono-label">Categoría</p>' +
      '              <p class="detail-meta-value">' + escapeHtml(getCategoryLabel(product.categoryKey)) + "</p>" +
      "            </div>" +
      "          </div>" +
      "        </div>" +
      '        <div class="detail-content reveal-right">' +
      '          <span class="eyebrow">' + escapeHtml(product.categoryHeading) + "</span>" +
      "          <h1>" + escapeHtml(product.name) + "</h1>" +
      '          <p class="detail-subtitle">' + escapeHtml(product.shortSubtitle) + "</p>" +
      '          <div class="detail-paragraphs">' + descHtml + "</div>" +
      appsHtml +
      '          <div class="detail-actions">' +
      '            <a href="#solicitar-cotizacion" class="btn btn-primary" data-scroll-to="solicitar-cotizacion">Solicitar cotización ' + ICONS.arrowRight + "</a>" +
      '            <a href="' + escapeHtml(DATA.brand.whatsappHref) + "?text=" + waMsg + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">' + ICONS.whatsapp + " Consultar por WhatsApp</a>" +
      '            <a href="#productos" class="btn btn-outline-dark">' + ICONS.arrowLeft + " Volver</a>" +
      "          </div>" +
      "        </div>" +
      "      </div>" +

      '      <div id="solicitar-cotizacion" class="quote-panel reveal" style="margin-top:64px;">' +
      "        <div>" +
      '          <span class="eyebrow">Atención comercial y técnica</span>' +
      '          <h2 class="section-title" style="color:#FFFFFF;">Cotizar ' + escapeHtml(product.name) + "</h2>" +
      '          <p class="section-subtitle" style="color:var(--obsidian-muted);">Contáctanos para recibir disponibilidad, precios por volumen y asesoría técnica para su aplicación en campo.</p>' +
      '          <div style="margin-top:24px;">' +
      renderContactCards() +
      "          </div>" +
      "        </div>" +
      renderForm({
        id: "product-quote-form",
        dark: true,
        title: "Solicitar cotización / ficha técnica",
        lead: "Completa tus datos y te responderemos a la brevedad.",
        defaultMessage: "Hola, deseo recibir cotización y asesoría técnica sobre " + product.name + " (" + product.presentation + ").",
        submitLabel: "Enviar solicitud"
      }) +
      "      </div>" +
      "    </div>" +
      "  </section>" +

      '  <section class="section-white section-pad">' +
      '    <div class="container">' +
      '      <div class="section-head-row reveal">' +
      "        <div>" +
      '          <span class="eyebrow">Portafolio M&amp;M</span>' +
      '          <h2 class="section-title">Productos relacionados</h2>' +
      "        </div>" +
      '        <a href="#productos" class="btn btn-outline-dark">Ver todos (14) ' + ICONS.arrowRight + "</a>" +
      "      </div>" +
      '      <div class="products-grid">' + relatedHtml + "</div>" +
      "    </div>" +
      "  </section>" +
      "</div>"
    );
  }

  /* =========================================================
     VIEW 5: SERVICIOS & DETALLE
     ========================================================= */
  function renderServices() {
    const cardsHtml = DATA.services
      .map(function (s, idx) {
        return renderServiceCard(s, idx);
      })
      .join("");

    return (
      '<div class="page-view">' +
      renderPageHero(
        "Servicios",
        "Nuestros Servicios",
        DATA.sectionIntros.servicesSubtitle,
        "https://mymdrillingfluids.com/wp-content/uploads/2022/07/banner-ejemplo-1-1.jpg",
        [{ label: "Inicio", href: "#inicio" }, { label: "Servicios" }]
      ) +
      '  <section class="section-dark section-pad">' +
      '    <div class="container">' +
      '      <div class="services-grid">' + cardsHtml + "</div>" +
      "    </div>" +
      "  </section>" +
      '  <section class="section-white section-pad">' +
      '    <div class="container">' +
      '      <div class="contact-grid">' +
      '        <div class="reveal-left">' +
      '          <span class="eyebrow">Soporte en campo</span>' +
      '          <h2 class="section-title">¿Necesitas asesoría para tu proyecto?</h2>' +
      '          <p class="section-subtitle">Rellena el formulario y nos pondremos en contacto contigo a la brevedad.</p>' +
      renderContactCards() +
      "        </div>" +
      '        <div class="reveal-right">' +
      renderForm({
        id: "services-contact-form",
        title: "Solicitar asesoría técnica",
        lead: "Cuéntanos sobre tu tipo de perforación y terreno."
      }) +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </section>" +
      "</div>"
    );
  }

  function renderServiceDetail(slug) {
    const service = DATA.services.find(function (s) {
      return s.slug === slug;
    });

    if (!service) {
      return renderServices();
    }

    const paragraphsHtml = service.paragraphs
      .map(function (p) {
        return "<p>" + escapeHtml(p) + "</p>";
      })
      .join("");

    const bulletsHtml =
      service.bullets && service.bullets.length
        ? '<div class="detail-list-card"><h3>Alcance del servicio</h3><ul>' +
          service.bullets
            .map(function (b) {
              return "<li>" + escapeHtml(b) + "</li>";
            })
            .join("") +
          "</ul></div>"
        : "";

    const sectorsHtml =
      service.sectors && service.sectors.length
        ? '<div style="margin-top:28px;">' +
          '  <span class="eyebrow">Actividades</span>' +
          '  <h3 style="font-family:var(--font-display);font-size:1.25rem;margin:0 0 8px;">Ingeniería de Fluidos de perforación en actividades de:</h3>' +
          '  <div class="sectors-grid">' +
          service.sectors
            .map(function (sec) {
              return '<div class="sector-item"><span class="sector-dot" aria-hidden="true"></span><span>' + escapeHtml(sec) + "</span></div>";
            })
            .join("") +
          "  </div>" +
          "</div>"
        : "";

    const sidebarLinks = DATA.services
      .map(function (s) {
        return (
          '<a href="#servicio/' + escapeHtml(s.slug) + '" class="sidebar-service-link ' + (s.slug === service.slug ? "is-active" : "") + '">' +
          '  <span class="mono-num">' + escapeHtml(s.number) + "</span>" +
          "  <span>" + escapeHtml(s.title) + "</span>" +
          "</a>"
        );
      })
      .join("");

    return (
      '<div class="page-view">' +
      renderPageHero(
        "Servicio " + service.number,
        service.title,
        service.summary,
        service.image,
        [
          { label: "Inicio", href: "#inicio" },
          { label: "Servicios", href: "#servicios" },
          { label: "Servicio " + service.number }
        ]
      ) +
      '  <section class="section-light section-pad">' +
      '    <div class="container">' +
      '      <div class="service-detail-grid">' +
      '        <div class="reveal-left">' +
      '          <div class="service-detail-photo">' +
      '            <img src="' + escapeHtml(service.image) + '" alt="' + escapeHtml(service.title) + '" />' +
      "          </div>" +
      '          <div class="detail-paragraphs">' + paragraphsHtml + "</div>" +
      bulletsHtml +
      sectorsHtml +
      '          <div class="detail-actions">' +
      '            <a href="#servicios" class="btn btn-outline-dark">' + ICONS.arrowLeft + " Ver todos los servicios</a>" +
      "          </div>" +
      "        </div>" +
      '        <aside class="reveal-right">' +
      '          <div class="sidebar-nav-card">' +
      "            <h3>Todos los servicios</h3>" +
      '            <div class="sidebar-service-list">' + sidebarLinks + "</div>" +
      "          </div>" +
      renderForm({
        id: "service-detail-form",
        dark: true,
        title: "Consultar este servicio",
        lead: "Nuestro equipo técnico te atenderá a la brevedad.",
        defaultMessage: "Hola, solicito información sobre el servicio: " + service.title + ".",
        submitLabel: "Enviar consulta"
      }) +
      "        </aside>" +
      "      </div>" +
      "    </div>" +
      "  </section>" +
      "</div>"
    );
  }

  /* =========================================================
     VIEW 6: NOTICIAS & DETALLE
     ========================================================= */
  function renderNews() {
    const cardsHtml = DATA.news
      .map(function (item) {
        return (
          '<article class="news-feature-card reveal">' +
          '  <a href="#noticia/' + escapeHtml(item.slug) + '" class="news-feature-media">' +
          '    <img src="' + escapeHtml(item.coverImage) + '" alt="' + escapeHtml(item.title) + '" />' +
          "  </a>" +
          '  <div class="news-feature-body">' +
          '    <div class="news-meta">' +
          "      <span>" + escapeHtml(item.date) + "</span>" +
          '      <span class="dot" aria-hidden="true"></span>' +
          "      <span>" + escapeHtml(item.author) + "</span>" +
          '      <span class="dot" aria-hidden="true"></span>' +
          "      <span>" + item.gallery.length + " fotografías</span>" +
          "    </div>" +
          '    <h2 class="news-feature-title"><a href="#noticia/' + escapeHtml(item.slug) + '">' + escapeHtml(item.title) + "</a></h2>" +
          '    <p class="news-feature-excerpt">' + escapeHtml(item.excerpt) + "</p>" +
          '    <div><a href="#noticia/' + escapeHtml(item.slug) + '" class="btn btn-primary">Leer artículo y galería ' + ICONS.arrowRight + "</a></div>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<div class="page-view">' +
      renderPageHero(
        "Actualidad",
        "Noticias",
        "Capacitaciones, talleres técnicos y novedades de M&M Drilling Fluids Service.",
        "https://mymdrillingfluids.com/wp-content/uploads/2022/07/banner-ejemplo-1-1.jpg",
        [{ label: "Inicio", href: "#inicio" }, { label: "Noticias" }]
      ) +
      '  <section class="section-light section-pad">' +
      '    <div class="container">' + cardsHtml + "</div>" +
      "  </section>" +
      "</div>"
    );
  }

  function renderNewsDetail(slug) {
    const article =
      DATA.news.find(function (n) {
        return n.slug === slug;
      }) || DATA.news[0];

    const bodyHtml = article.body
      .map(function (p) {
        return "<p>" + escapeHtml(p) + "</p>";
      })
      .join("");

    const galleryHtml = article.gallery
      .map(function (src, idx) {
        return (
          '<button type="button" class="gallery-tile reveal-scale" style="--delay:' + idx * 45 + 'ms" data-lightbox-index="' + idx + '" aria-label="Abrir fotografía ' + (idx + 1) + ' de ' + article.gallery.length + '">' +
          '  <img src="' + escapeHtml(src) + '" alt="Fotografía ' + (idx + 1) + ' — ' + escapeHtml(article.title) + '" loading="lazy" />' +
          "</button>"
        );
      })
      .join("");

    state.lightboxImages = article.gallery.slice();

    return (
      '<div class="page-view">' +
      renderPageHero(
        article.date + " · " + article.author,
        article.title,
        article.excerpt,
        article.coverImage,
        [
          { label: "Inicio", href: "#inicio" },
          { label: "Noticias", href: "#noticias" },
          { label: "Taller" }
        ]
      ) +
      '  <section class="section-light section-pad">' +
      '    <div class="container">' +
      '      <div class="article-body reveal">' + bodyHtml + "</div>" +
      '      <div class="reveal" style="margin-bottom:20px;">' +
      '        <span class="eyebrow">Galería fotográfica</span>' +
      '        <h2 class="section-title" style="font-size:1.75rem;">Momentos del taller (' + article.gallery.length + " fotos)</h2>" +
      "      </div>" +
      '      <div class="news-gallery-grid">' + galleryHtml + "</div>" +
      '      <div style="margin-top:44px;">' +
      '        <a href="#noticias" class="btn btn-outline-dark">' + ICONS.arrowLeft + " Volver a Noticias</a>" +
      "      </div>" +
      "    </div>" +
      "  </section>" +
      "</div>"
    );
  }

  /* =========================================================
     VIEW 7: CONTACTO
     ========================================================= */
  function renderContact() {
    return (
      '<div class="page-view">' +
      renderPageHero(
        "Contacto",
        "Contáctanos",
        DATA.sectionIntros.contactPageLead,
        "https://mymdrillingfluids.com/wp-content/uploads/2022/07/banner-ejemplo-1-1.jpg",
        [{ label: "Inicio", href: "#inicio" }, { label: "Contacto" }]
      ) +
      '  <section class="section-light section-pad">' +
      '    <div class="container">' +
      '      <div class="contact-grid">' +
      '        <div class="reveal-left">' +
      '          <span class="eyebrow">Canales directos</span>' +
      '          <h2 class="section-title">Atención comercial y asesoría técnica</h2>' +
      '          <p class="section-subtitle">' + escapeHtml(DATA.sectionIntros.contactPageLead) + "</p>" +
      renderContactCards() +
      '          <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px;">' +
      '            <a href="' + escapeHtml(DATA.brand.whatsappHref) + '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">' + ICONS.whatsapp + " Escribir por WhatsApp</a>" +
      '            <a href="' + escapeHtml(DATA.brand.linkedin) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">LinkedIn</a>' +
      '            <a href="' + escapeHtml(DATA.brand.facebook) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">Facebook</a>' +
      "          </div>" +
      "        </div>" +
      '        <div class="reveal-right">' +
      renderForm({
        id: "page-contact-form",
        title: "Envíanos un mensaje",
        lead: "Completa el formulario y nos pondremos en contacto contigo a la brevedad."
      }) +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </section>" +
      "</div>"
    );
  }

  /* =========================================================
     Router & Event Binding
     ========================================================= */
  function parseHash() {
    const raw = (window.location.hash || "#inicio").replace(/^#/, "").trim();
    if (!raw || raw === "inicio") return { view: "inicio", slug: null };
    if (raw === "nosotros") return { view: "nosotros", slug: null };
    if (raw === "productos") return { view: "productos", slug: null };
    if (raw.indexOf("producto/") === 0) return { view: "producto", slug: raw.slice("producto/".length) };
    if (raw === "servicios") return { view: "servicios", slug: null };
    if (raw.indexOf("servicio/") === 0) return { view: "servicio", slug: raw.slice("servicio/".length) };
    if (raw === "noticias") return { view: "noticias", slug: null };
    if (raw.indexOf("noticia/") === 0) return { view: "noticia", slug: raw.slice("noticia/".length) };
    if (raw === "contacto") return { view: "contacto", slug: null };
    return { view: "inicio", slug: null };
  }

  function updateActiveNav(view) {
    const groupMap = {
      inicio: "inicio",
      nosotros: "nosotros",
      productos: "productos",
      producto: "productos",
      servicios: "servicios",
      servicio: "servicios",
      noticias: "noticias",
      noticia: "noticias",
      contacto: "contacto"
    };
    const activeKey = groupMap[view] || "inicio";
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("data-nav") === activeKey);
    });
  }

  function bindDynamicEvents(root) {
    // Smooth internal scroll buttons inside views
    root.querySelectorAll('a[href="#empresa-resumen"]').forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.getElementById("empresa-resumen");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    });

    root.querySelectorAll("[data-scroll-to]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        const id = btn.getAttribute("data-scroll-to");
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    });

    // Home product category filter
    const homePills = root.querySelectorAll("[data-home-filter]");
    homePills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        state.homeCategory = pill.getAttribute("data-home-filter") || "all";
        homePills.forEach(function (p) {
          p.classList.toggle("is-active", p === pill);
        });
        const grid = document.getElementById("home-products-grid");
        if (grid) {
          const list = getFilteredProducts(state.homeCategory, "").slice(0, 6);
          grid.innerHTML = list
            .map(function (p, i) {
              return renderProductCard(p, i);
            })
            .join("");
          grid.querySelectorAll(".reveal").forEach(function (el) {
            el.classList.add("is-visible");
          });
        }
      });
    });

    // Catalog filters & real-time search
    const catalogPills = root.querySelectorAll("[data-catalog-filter]");
    const searchInput = document.getElementById("catalog-search");

    function updateCatalogGrid() {
      const grid = document.getElementById("catalog-products-grid");
      const meta = document.getElementById("catalog-results-meta");
      if (!grid) return;
      const filtered = getFilteredProducts(state.catalogCategory, state.catalogQuery);
      if (meta) meta.textContent = renderResultsCount(filtered.length);
      grid.innerHTML = renderCatalogGridContent(filtered);
      grid.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("is-visible");
      });
      const resetBtn = document.getElementById("reset-catalog-filters");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          state.catalogCategory = "all";
          state.catalogQuery = "";
          if (searchInput) searchInput.value = "";
          catalogPills.forEach(function (p) {
            p.classList.toggle("is-active", p.getAttribute("data-catalog-filter") === "all");
          });
          updateCatalogGrid();
        });
      }
    }

    catalogPills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        state.catalogCategory = pill.getAttribute("data-catalog-filter") || "all";
        catalogPills.forEach(function (p) {
          p.classList.toggle("is-active", p === pill);
        });
        updateCatalogGrid();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.catalogQuery = searchInput.value || "";
        updateCatalogGrid();
      });
    }

    // Lightbox triggers
    root.querySelectorAll("[data-lightbox-index]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = parseInt(btn.getAttribute("data-lightbox-index") || "0", 10);
        openLightbox(idx);
      });
    });

    // Demo contact forms
    root.querySelectorAll(".js-demo-form").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const nameInput = form.querySelector('[name="name"]');
        const emailInput = form.querySelector('[name="email"]');
        const msgInput = form.querySelector('[name="message"]');
        const feedback = form.querySelector(".form-feedback");

        const nameVal = nameInput ? nameInput.value.trim() : "";
        const emailVal = emailInput ? emailInput.value.trim() : "";
        const msgVal = msgInput ? msgInput.value.trim() : "";

        if (!nameVal || !emailVal || !msgVal || emailVal.indexOf("@") === -1) {
          if (feedback) {
            feedback.className = "form-feedback is-visible";
            feedback.style.background = "#FEF2F2";
            feedback.style.color = "#B91C1C";
            feedback.style.borderColor = "rgba(185, 28, 28, 0.25)";
            feedback.innerHTML = "<span>Por favor completa tu nombre, un correo electrónico válido y el mensaje.</span>";
          }
          return;
        }

        if (feedback) {
          feedback.removeAttribute("style");
          feedback.className = "form-feedback is-visible";
          feedback.innerHTML =
            ICONS.check +
            "<span>¡Gracias, <strong>" +
            escapeHtml(nameVal) +
            "</strong>! Hemos registrado tu solicitud (modo demostración). Para envío real en vivo puedes escribir a <strong>" +
            escapeHtml(DATA.brand.email) +
            "</strong>.</span>";
        }
        form.reset();
      });
    });
  }

  function renderCurrentRoute() {
    const root = document.getElementById("app-root");
    if (!root) return;

    ANIM.cleanup();
    const route = parseHash();
    updateActiveNav(route.view);

    let html = "";
    switch (route.view) {
      case "nosotros":
        html = renderAbout();
        document.title = "Nosotros — M&M Drilling Fluids Service";
        break;
      case "productos":
        html = renderProducts();
        document.title = "Productos (14) — M&M Drilling Fluids Service";
        break;
      case "producto":
        html = renderProductDetail(route.slug);
        document.title = "Producto — M&M Drilling Fluids Service";
        break;
      case "servicios":
        html = renderServices();
        document.title = "Servicios — M&M Drilling Fluids Service";
        break;
      case "servicio":
        html = renderServiceDetail(route.slug);
        document.title = "Servicio — M&M Drilling Fluids Service";
        break;
      case "noticias":
        html = renderNews();
        document.title = "Noticias — M&M Drilling Fluids Service";
        break;
      case "noticia":
        html = renderNewsDetail(route.slug);
        document.title = "Noticias — M&M Drilling Fluids Service";
        break;
      case "contacto":
        html = renderContact();
        document.title = "Contacto — M&M Drilling Fluids Service";
        break;
      default:
        html = renderHome();
        document.title = "M&M Drilling Fluids Service — Fluidos de Perforación";
        break;
    }

    root.innerHTML = html;
    window.scrollTo({ top: 0, behavior: "auto" });

    bindDynamicEvents(root);
    ANIM.observeReveals(root);
    ANIM.initHeroSlider(root);
    ANIM.initAboutGallery(root);
    ANIM.updateScrollUI();
  }

  /* =========================================================
     Lightbox Controls
     ========================================================= */
  function openLightbox(index) {
    const modal = document.getElementById("lightbox");
    if (!modal || !state.lightboxImages.length) return;
    state.lightboxIndex = (index + state.lightboxImages.length) % state.lightboxImages.length;
    updateLightboxImage();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const modal = document.getElementById("lightbox");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function updateLightboxImage() {
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    const src = state.lightboxImages[state.lightboxIndex];
    if (img && src) img.setAttribute("src", src);
    if (cap) cap.textContent = "Fotografía " + (state.lightboxIndex + 1) + " de " + state.lightboxImages.length;
  }

  function stepLightbox(delta) {
    if (!state.lightboxImages.length) return;
    state.lightboxIndex = (state.lightboxIndex + delta + state.lightboxImages.length) % state.lightboxImages.length;
    updateLightboxImage();
  }

  /* =========================================================
     Chrome Events (Mobile Drawer, Floating Widget, Lightbox)
     ========================================================= */
  function initChrome() {
    const menuToggle = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    function setDrawer(open) {
      if (!drawer || !menuToggle) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (menuToggle) {
      menuToggle.addEventListener("click", function () {
        setDrawer(!drawer.classList.contains("is-open"));
      });
    }

    document.querySelectorAll("[data-close-drawer]").forEach(function (el) {
      el.addEventListener("click", function () {
        setDrawer(false);
      });
    });

    const floatWrap = document.getElementById("floating-contact");
    const floatToggle = document.getElementById("floating-toggle");
    const floatActions = document.getElementById("floating-actions");
    if (floatWrap && floatToggle) {
      floatToggle.addEventListener("click", function () {
        const isOpen = floatWrap.classList.toggle("is-open");
        floatToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        if (floatActions) floatActions.setAttribute("aria-hidden", isOpen ? "false" : "true");
      });
    }

    const lbClose = document.getElementById("lightbox-close");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    const lbModal = document.getElementById("lightbox");

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { stepLightbox(-1); });
    if (lbNext) lbNext.addEventListener("click", function () { stepLightbox(1); });
    if (lbModal) {
      lbModal.addEventListener("click", function (e) {
        if (e.target === lbModal) closeLightbox();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (lbModal && lbModal.classList.contains("is-open")) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
      } else if (drawer && drawer.classList.contains("is-open") && e.key === "Escape") {
        setDrawer(false);
      }
    });
  }

  function init() {
    ANIM.initGlobal();
    initChrome();
    window.addEventListener("hashchange", renderCurrentRoute);
    renderCurrentRoute();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  return {
    init: init,
    renderCurrentRoute: renderCurrentRoute
  };
})();
