/* ============================================================
   Shree Ganesh Dry Cleaners — Unified JavaScript
   Mobile Menu | Smooth Scroll | FAQ Accordion | Fade-In | CTA
   ============================================================ */

(function () {
  'use strict';

  // ── Mobile Menu Toggle ──────────────────────────────────
  function setupMobileMenu() {
    var btn = document.querySelector('.mobile-menu-btn');
    var menu = document.querySelector('.nav-menu');
    if (!btn || !menu) return;

    // Set initial accessibility attributes
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-haspopup', 'true');
    btn.setAttribute('aria-controls', 'nav-menu');
    menu.setAttribute('id', 'nav-menu');

    btn.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('active');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      btn.setAttribute('aria-label', isOpen ? 'Close Menu' : 'Open Menu');
      
      var icon = btn.querySelector('i');
      if (icon) {
        icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
      }
    });

    // Close menu when a link is clicked (mobile)
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Open Menu');
        var icon = btn.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });
  }

  // ── Close menu on outside click ─────────────────────────
  document.addEventListener('click', function (e) {
    var menu = document.querySelector('.nav-menu');
    var btn = document.querySelector('.mobile-menu-btn');
    if (!menu || !btn) return;
    if (!menu.classList.contains('active')) return;
    if (!menu.contains(e.target) && !btn.contains(e.target)) {
      menu.classList.remove('active');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Open Menu');
      var icon = btn.querySelector('i');
      if (icon) icon.className = 'fas fa-bars';
    }
  });

  // ── Close menu on Escape key ────────────────────────────
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var menu = document.querySelector('.nav-menu');
      var btn = document.querySelector('.mobile-menu-btn');
      if (menu && menu.classList.contains('active')) {
        menu.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Open Menu');
        var icon = btn.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
        btn.focus();
      }
    }
  });

  // ── FAQ Accordion ───────────────────────────────────────
  function setupFAQ() {
    var questions = document.querySelectorAll('.faq-question');
    questions.forEach(function (q) {
      q.addEventListener('click', function () {
        var item = this.parentElement;
        var isOpen = item.classList.contains('open');

        // Close all
        document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
          openItem.classList.remove('open');
        });

        // Toggle current
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    });
  }

  // ── Fade-In on Scroll (Intersection Observer) ───────────
  function setupFadeIn() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: show all
      document.querySelectorAll('.fade-in').forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    document.querySelectorAll('.fade-in').forEach(function (el) {
      observer.observe(el);
    });
  }

  // ── Price Calculator (if present on page) ───────────────
  function setupCalculator() {
    var inputs = document.querySelectorAll('.calc-input');
    var totalEl = document.getElementById('bill-total');
    if (!inputs.length || !totalEl) return;

    function updateTotal() {
      var total = 0;
      inputs.forEach(function (input) {
        var price = parseFloat(input.getAttribute('data-price'));
        var qty = parseInt(input.value, 10);
        if (isNaN(qty) || qty < 0) qty = 0;
        total += price * qty;
      });
      totalEl.textContent = (total % 1 === 0)
        ? total.toLocaleString('en-IN')
        : total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    inputs.forEach(function (input) {
      input.addEventListener('input', function () {
        var val = parseInt(input.value, 10);
        if (input.value !== '' && (isNaN(val) || val < 0)) {
          input.value = 0;
        }
        updateTotal();
      });
    });

    updateTotal();
  }

  // ── Gallery Show More/Less ──────────────────────────────
  function setupGalleryToggle() {
    var btn = document.getElementById('show-more-btn');
    var items = document.querySelectorAll('.gallery-item.collapsible-item');
    if (!btn || !items.length) return;

    // Initialize button attributes
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'gallery-grid');
    var grid = document.querySelector('.gallery-grid');
    if (grid && !grid.id) {
      grid.id = 'gallery-grid';
    }

    btn.addEventListener('click', function () {
      var isExpanded = btn.getAttribute('aria-expanded') === 'true';
      var nextExpanded = !isExpanded;

      items.forEach(function (photo) {
        if (nextExpanded) {
          photo.classList.remove('hidden');
          photo.classList.add('visible'); // ensure instant fade-in when revealed
        } else {
          photo.classList.add('hidden');
        }
      });

      btn.setAttribute('aria-expanded', nextExpanded ? 'true' : 'false');
      btn.innerHTML = nextExpanded
        ? '<i class="fas fa-chevron-up"></i> Show Less'
        : '<i class="fas fa-images"></i> View More Photos';

      if (nextExpanded) {
        if (items[0]) {
          items[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } else {
        if (grid) {
          grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  }

  // ── Smooth scroll for anchor links ──────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── Initialize all ──────────────────────────────────────
  setupMobileMenu();
  setupFAQ();
  setupFadeIn();
  setupCalculator();
  setupGalleryToggle();

})();
