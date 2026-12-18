/**
 * AI Neural Portfolio Scripts - Pratik Laxman Tekale
 */
(function () {
  "use strict";

  const THEME_KEY = "pratik-ai-portfolio-theme";

  /**
   * Apply saved theme immediately and bind toggle button
   */
  function initThemeToggle() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "light") {
      document.body.classList.add("light-mode");
    }

    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    const updateIcon = () => {
      const isLight = document.body.classList.contains("light-mode");
      toggleBtn.innerHTML = isLight
        ? '<i class="bi bi-moon-stars"></i>'
        : '<i class="bi bi-sun"></i>';
      toggleBtn.setAttribute(
        "aria-label",
        isLight ? "Switch to Dark AI Mode" : "Switch to Light Mode"
      );
    };

    updateIcon();

    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      const isLight = document.body.classList.contains("light-mode");
      localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
      updateIcon();
    });
  }

  /**
   * Scroll header background state
   */
  function toggleScrolled() {
    const body = document.body;
    const header = document.querySelector("#header");
    if (!header) return;
    if (
      !header.classList.contains("scroll-up-sticky") &&
      !header.classList.contains("sticky-top") &&
      !header.classList.contains("fixed-top")
    ) {
      return;
    }
    window.scrollY > 40
      ? body.classList.add("scrolled")
      : body.classList.remove("scrolled");
  }

  /**
   * Mobile navigation toggle
   */
  function initMobileNav() {
    const mobileNavToggleBtn = document.querySelector(".mobile-nav-toggle");
    if (!mobileNavToggleBtn) return;

    const toggleNav = () => {
      document.body.classList.toggle("mobile-nav-active");
      mobileNavToggleBtn.classList.toggle("bi-list");
      mobileNavToggleBtn.classList.toggle("bi-x");
    };

    mobileNavToggleBtn.addEventListener("click", toggleNav);

    document.querySelectorAll("#navmenu a").forEach((link) => {
      link.addEventListener("click", () => {
        if (document.body.classList.contains("mobile-nav-active")) {
          toggleNav();
        }
      });
    });

    document.querySelectorAll(".navmenu .toggle-dropdown").forEach((item) => {
      item.addEventListener("click", function (e) {
        e.preventDefault();
        this.parentNode.classList.toggle("active");
        if (this.parentNode.nextElementSibling) {
          this.parentNode.nextElementSibling.classList.toggle("dropdown-active");
        }
        e.stopImmediatePropagation();
      });
    });
  }

  /**
   * Scroll top button
   */
  function initScrollTop() {
    const scrollTop = document.querySelector(".scroll-top");
    if (!scrollTop) return;

    const toggleScrollTop = () => {
      window.scrollY > 120
        ? scrollTop.classList.add("active")
        : scrollTop.classList.remove("active");
    };

    scrollTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("load", toggleScrollTop);
    document.addEventListener("scroll", toggleScrollTop);
  }

  /**
   * Preloader & AI Loader dismissal
   */
  function initLoaders() {
    const hideLoaders = () => {
      const loader = document.getElementById("loader");
      if (loader) loader.classList.add("hidden");
      const preloader = document.getElementById("preloader");
      if (preloader) preloader.remove();
    };

    window.addEventListener("load", () => {
      setTimeout(hideLoaders, 220);
    });
    // Fallback so loader never blocks if an external resource lags
    setTimeout(hideLoaders, 1600);
  }

  /**
   * Vendor initializers (guarded so missing libs on subpages never throw)
   */
  function initVendors() {
    if (typeof AOS !== "undefined") {
      AOS.init({
        duration: 650,
        easing: "ease-out-cubic",
        once: true,
        mirror: false,
      });
    }

    const selectTyped = document.querySelector(".typed");
    if (selectTyped && typeof Typed !== "undefined") {
      const rawItems = selectTyped.getAttribute("data-typed-items") || "";
      const typedStrings = rawItems
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (typedStrings.length) {
        new Typed(".typed", {
          strings: typedStrings,
          loop: true,
          typeSpeed: 65,
          backSpeed: 36,
          backDelay: 1800,
        });
      }
    }

    if (typeof PureCounter !== "undefined") {
      new PureCounter();
    }

    if (typeof GLightbox !== "undefined" && document.querySelector(".glightbox")) {
      GLightbox({ selector: ".glightbox" });
    }

    if (typeof Swiper !== "undefined") {
      document.querySelectorAll(".init-swiper").forEach((swiperElement) => {
        const configEl = swiperElement.querySelector(".swiper-config");
        if (!configEl) return;
        const config = JSON.parse(configEl.innerHTML.trim());
        new Swiper(swiperElement, config);
      });
    }

    if (typeof Isotope !== "undefined" && typeof imagesLoaded !== "undefined") {
      document.querySelectorAll(".isotope-layout").forEach((isotopeItem) => {
        const container = isotopeItem.querySelector(".isotope-container");
        if (!container) return;

        const layout = isotopeItem.getAttribute("data-layout") || "fitRows";
        const filter = isotopeItem.getAttribute("data-default-filter") || "*";
        const sort = isotopeItem.getAttribute("data-sort") || "original-order";

        let isoInstance;
        imagesLoaded(container, function () {
          isoInstance = new Isotope(container, {
            itemSelector: ".isotope-item",
            layoutMode: layout,
            filter: filter,
            sortBy: sort,
          });
        });

        isotopeItem
          .querySelectorAll(".isotope-filters li")
          .forEach((filterBtn) => {
            filterBtn.addEventListener("click", function () {
              const active = isotopeItem.querySelector(
                ".isotope-filters .filter-active"
              );
              if (active) active.classList.remove("filter-active");
              this.classList.add("filter-active");
              if (isoInstance) {
                isoInstance.arrange({
                  filter: this.getAttribute("data-filter"),
                });
              }
              if (typeof AOS !== "undefined") AOS.refresh();
            });
          });
      });
    }
  }

  /**
   * Custom Interactive AI Neural Network Canvas with Synaptic Data Pulses
   */
  function initAINeuralCanvas() {
    const canvas = document.getElementById("ai-neural-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: null, y: null, radius: 155 };
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener("mouseleave", () => {
      mouse.x = null;
      mouse.y = null;
    });

    const getNodeCount = () => {
      const area = width * height;
      return Math.min(82, Math.max(34, Math.floor(area / 22000)));
    };

    class NeuralNode {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.55;
        this.vy = (Math.random() - 0.5) * 0.55;
        this.radius = Math.random() * 2.1 + 1.4;
        this.isViolet = Math.random() > 0.62;
        this.phase = Math.random() * Math.PI * 2;
      }
      update() {
        this.phase += 0.03;
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius && dist > 1) {
            const pull = (1 - dist / mouse.radius) * 0.018;
            this.x += dx * pull;
            this.y += dy * pull;
          }
        }
      }
      draw(isLight) {
        const pulse = 0.65 + Math.sin(this.phase) * 0.35;
        const primary = isLight ? "2, 132, 199" : "0, 229, 255";
        const secondary = isLight ? "124, 58, 237" : "168, 85, 247";
        const rgb = this.isViolet ? secondary : primary;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * (0.9 + pulse * 0.25), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${0.55 + pulse * 0.35})`;
        ctx.fill();

        // Soft outer halo
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${0.06 * pulse})`;
        ctx.fill();
      }
    }

    let nodes = Array.from({ length: getNodeCount() }, () => new NeuralNode());

    const pulses = [];
    function spawnPulse() {
      if (nodes.length < 2 || pulses.length > 14) return;
      const a = nodes[Math.floor(Math.random() * nodes.length)];
      const maxDist = 155;
      for (let i = 0; i < nodes.length; i++) {
        const b = nodes[i];
        if (a === b) continue;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < maxDist) {
          pulses.push({ a, b, t: 0, speed: 0.02 + Math.random() * 0.02 });
          break;
        }
      }
    }

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      nodes = Array.from({ length: getNodeCount() }, () => new NeuralNode());
    });

    let frame = 0;
    function animate() {
      frame++;
      ctx.clearRect(0, 0, width, height);
      const isLight = document.body.classList.contains("light-mode");
      const linkRgb = isLight ? "2, 132, 199" : "56, 189, 248";
      const mouseRgb = isLight ? "124, 58, 237" : "168, 85, 247";
      const maxDistance = 148;

      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        n1.update();

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * (isLight ? 0.2 : 0.26);
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = `rgba(${linkRgb}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const mDist = Math.hypot(n1.x - mouse.x, n1.y - mouse.y);
          if (mDist < mouse.radius) {
            const mAlpha = (1 - mDist / mouse.radius) * 0.4;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${mouseRgb}, ${mAlpha})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }

        n1.draw(isLight);
      }

      if (frame % 16 === 0) spawnPulse();

      for (let k = pulses.length - 1; k >= 0; k--) {
        const p = pulses[k];
        p.t += p.speed;
        if (p.t >= 1) {
          pulses.splice(k, 1);
          continue;
        }
        const px = p.a.x + (p.b.x - p.a.x) * p.t;
        const py = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? "rgba(124, 58, 237, 0.9)" : "rgba(0, 229, 255, 0.95)";
        ctx.fill();
      }

      requestAnimationFrame(animate);
    }

    animate();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initMobileNav();
    initScrollTop();
    initLoaders();
    initVendors();
    initAINeuralCanvas();
    toggleScrolled();
  });

  document.addEventListener("scroll", toggleScrolled);
})();
