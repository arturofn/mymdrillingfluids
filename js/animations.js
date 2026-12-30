window.MYM_ANIM = (function () {
  let revealObserver = null;
  let counterObserver = null;
  let heroTimer = null;
  let aboutTimer = null;
  let globalInitialized = false;
  let rafId = null;

  const prefersReducedMotion = function () {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  };

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    const progressEl = document.getElementById("scroll-progress");
    if (progressEl) {
      progressEl.style.width = progress.toFixed(2) + "%";
    }

    const header = document.getElementById("site-header");
    if (header) {
      const alwaysLight = header.classList.contains("header-solid-light");
      if (scrollTop > 40 || alwaysLight) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }
    rafId = null;
  }

  function initGlobal() {
    if (globalInitialized) {
      updateScrollUI();
      return;
    }
    globalInitialized = true;
    window.addEventListener(
      "scroll",
      function () {
        if (rafId === null) {
          rafId = window.requestAnimationFrame(updateScrollUI);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateScrollUI, { passive: true });
    updateScrollUI();
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-target") || "0", 10);
    const prefix = el.getAttribute("data-prefix") || "";
    const suffix = el.getAttribute("data-suffix") || "";

    if (prefersReducedMotion() || target <= 0) {
      el.textContent = prefix + target + suffix;
      return;
    }

    const duration = 1200;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(eased * target);
      el.textContent = prefix + current + suffix;
      if (t < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = prefix + target + suffix;
      }
    }

    window.requestAnimationFrame(step);
  }

  function observeReveals(root) {
    if (!root) return;
    const revealItems = root.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
    const counters = root.querySelectorAll(".stat-number[data-target]");

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (el) {
        el.classList.add("is-visible");
      });
      counters.forEach(function (el) {
        animateCounter(el);
      });
      return;
    }

    revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });

    counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  function initHeroSlider(root) {
    if (!root) return;
    const slider = root.querySelector("[data-hero-slider]");
    if (!slider) return;

    const slides = slider.querySelectorAll(".hero-slide");
    const dots = slider.querySelectorAll(".hero-dot");
    const labelEl = slider.querySelector("[data-hero-label]");
    const prevBtn = slider.querySelector("[data-hero-prev]");
    const nextBtn = slider.querySelector("[data-hero-next]");
    if (slides.length <= 1) return;

    let current = 0;
    const intervalMs = 5500;

    function goTo(index) {
      const nextIndex = (index + slides.length) % slides.length;
      slides.forEach(function (slide, idx) {
        slide.classList.toggle("is-active", idx === nextIndex);
      });
      dots.forEach(function (dot, idx) {
        const isActive = idx === nextIndex;
        dot.classList.toggle("is-active", isActive);
        dot.setAttribute("aria-selected", isActive ? "true" : "false");
        const bar = dot.querySelector(".hero-dot-bar");
        if (bar) {
          bar.style.animation = "none";
          // Trigger reflow to restart progress bar
          void bar.offsetWidth;
          if (isActive && !prefersReducedMotion()) {
            bar.style.animation = "heroProgress " + intervalMs + "ms linear forwards";
          }
        }
      });
      if (labelEl) {
        labelEl.textContent = slides[nextIndex].getAttribute("data-label") || "";
      }
      current = nextIndex;
    }

    function startTimer() {
      stopTimer();
      if (prefersReducedMotion()) return;
      heroTimer = window.setInterval(function () {
        goTo(current + 1);
      }, intervalMs);
    }

    function stopTimer() {
      if (heroTimer !== null) {
        window.clearInterval(heroTimer);
        heroTimer = null;
      }
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener("click", function () {
        goTo(idx);
        startTimer();
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goTo(current - 1);
        startTimer();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goTo(current + 1);
        startTimer();
      });
    }

    slider.addEventListener("mouseenter", stopTimer);
    slider.addEventListener("mouseleave", startTimer);

    goTo(0);
    startTimer();
  }

  function initAboutGallery(root) {
    if (!root) return;
    const gallery = root.querySelector("[data-about-gallery]");
    if (!gallery) return;

    const mainImg = gallery.querySelector("[data-gallery-main]");
    const captionEl = gallery.querySelector("[data-gallery-caption]");
    const thumbs = gallery.querySelectorAll("[data-gallery-thumb]");
    if (!mainImg || thumbs.length === 0) return;

    let current = 0;

    function setActive(index) {
      const targetIndex = (index + thumbs.length) % thumbs.length;
      const thumb = thumbs[targetIndex];
      const src = thumb.getAttribute("data-src");
      const caption = thumb.getAttribute("data-caption") || "";

      thumbs.forEach(function (btn, idx) {
        btn.classList.toggle("is-active", idx === targetIndex);
      });

      mainImg.style.opacity = "0.25";
      window.setTimeout(function () {
        if (src) mainImg.setAttribute("src", src);
        mainImg.setAttribute("alt", caption);
        if (captionEl) captionEl.textContent = caption;
        mainImg.style.opacity = "1";
      }, 150);

      current = targetIndex;
    }

    thumbs.forEach(function (thumb, idx) {
      thumb.addEventListener("click", function () {
        setActive(idx);
        restartTimer();
      });
    });

    function restartTimer() {
      if (aboutTimer !== null) {
        window.clearInterval(aboutTimer);
        aboutTimer = null;
      }
      if (prefersReducedMotion()) return;
      aboutTimer = window.setInterval(function () {
        setActive(current + 1);
      }, 5000);
    }

    gallery.addEventListener("mouseenter", function () {
      if (aboutTimer !== null) {
        window.clearInterval(aboutTimer);
        aboutTimer = null;
      }
    });
    gallery.addEventListener("mouseleave", restartTimer);

    restartTimer();
  }

  function cleanup() {
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
    if (counterObserver) {
      counterObserver.disconnect();
      counterObserver = null;
    }
    if (heroTimer !== null) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
    if (aboutTimer !== null) {
      window.clearInterval(aboutTimer);
      aboutTimer = null;
    }
  }

  return {
    initGlobal: initGlobal,
    updateScrollUI: updateScrollUI,
    observeReveals: observeReveals,
    initHeroSlider: initHeroSlider,
    initAboutGallery: initAboutGallery,
    cleanup: cleanup
  };
})();
