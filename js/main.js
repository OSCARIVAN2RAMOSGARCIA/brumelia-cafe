/**
 * Brumelia Café - Menú Digital
 * Interacciones sutiles: revelado al cargar/scroll y pequeños detalles ambientales.
 */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function revealOnLoad() {
    var elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    // Si el usuario prefiere reducir movimiento, mostrar todo de inmediato
    if (prefersReduced.matches) {
      elements.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    // Usar IntersectionObserver para revelar al entrar en vista
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

      elements.forEach(function (el) { observer.observe(el); });
    } else {
      // Fallback: mostrar todo
      elements.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  function softenSnowOnSmallScreens() {
    var snowflakes = document.querySelectorAll('.snowflake');
    if (!snowflakes.length) return;

    function update() {
      var small = window.innerWidth < 560;
      var verySmall = window.innerWidth < 400;
      var hideAfter = verySmall ? 5 : (small ? 7 : snowflakes.length);

      snowflakes.forEach(function (flake, index) {
        // en móvil ocultamos algunos para no saturar (también hay regla CSS)
        if (index >= hideAfter) {
          flake.style.display = 'none';
        } else {
          flake.style.display = '';
        }
      });
    }

    update();
    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(update, 150);
    });
  }

  function handleReducedMotionChange() {
    // Responder si el usuario cambia la preferencia en tiempo real
    function onChange(e) {
      var elements = document.querySelectorAll('.reveal');
      var snowflakes = document.querySelectorAll('.snowflake');
      if (e.matches) {
        elements.forEach(function (el) { el.classList.add('is-visible'); });
        snowflakes.forEach(function (s) { s.style.animation = 'none'; s.style.display = 'none'; });
      } else {
        snowflakes.forEach(function (s) { s.style.animation = ''; s.style.display = ''; });
        softenSnowOnSmallScreens();
      }
    }

    if (prefersReduced.addEventListener) {
      prefersReduced.addEventListener('change', onChange);
    } else if (prefersReduced.addListener) {
      prefersReduced.addListener(onChange);
    }
  }

  function updateVisitCounter() {
    var el = document.getElementById('visit-count');
    if (!el) return;

    var namespace = 'brumelia-cafe-menu';
    var key = 'visitas';
    var localKey = 'brumelia_visit_count';

    function show(value) {
      if (typeof value === 'number' && isFinite(value)) {
        el.textContent = value.toLocaleString('es-MX');
      }
    }

    function fallback() {
      try {
        var current = parseInt(localStorage.getItem(localKey) || '0', 10);
        if (isNaN(current)) current = 0;
        current += 1;
        localStorage.setItem(localKey, String(current));
        show(current);
      } catch (e) {
        el.textContent = '1';
      }
    }

    // Contador público estático; si falla, usa conteo local del navegador.
    var url = 'https://api.counterapi.dev/v1/' + encodeURIComponent(namespace) + '/' + encodeURIComponent(key) + '/up';
    fetch(url, { method: 'GET', mode: 'cors', cache: 'no-store' })
      .then(function (res) { return res.ok ? res.json() : Promise.reject(res); })
      .then(function (data) {
        var value = data && (typeof data.count === 'number' ? data.count : data.value);
        if (typeof value === 'number') {
          show(value);
          try { localStorage.setItem(localKey, String(value)); } catch (e) {}
        } else {
          fallback();
        }
      })
      .catch(function () { fallback(); });
  }

  function markReady() {
    document.documentElement.classList.add('js-ready');
  }

  function init() {
    markReady();
    revealOnLoad();
    softenSnowOnSmallScreens();
    handleReducedMotionChange();
    updateVisitCounter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
