/* ============================================================
   لمسات راقية — Refined Touches · Twilight Theme
   Front-end behaviours (no dependencies)
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(message) {
    var el = document.querySelector('.rt-toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'rt-toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.remove(); }, 3200);
  }

  /* ---------- Drawers (menu + search) ---------- */
  var overlay = document.querySelector('.rt-overlay');

  function closeDrawers() {
    document.querySelectorAll('.rt-drawer.is-open').forEach(function (d) {
      d.classList.remove('is-open');
      d.setAttribute('aria-hidden', 'true');
    });
    if (overlay) overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function openDrawer(name) {
    var drawer = document.querySelector('.rt-drawer[data-rt-drawer="' + name + '"]');
    if (!drawer) return;
    closeDrawers();
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-rt-open]');
    if (opener) {
      e.preventDefault();
      openDrawer(opener.getAttribute('data-rt-open'));
      return;
    }
    if (e.target.closest('[data-rt-close]')) {
      e.preventDefault();
      closeDrawers();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawers();
  });

  /* ---------- Tabs ---------- */
  document.addEventListener('click', function (e) {
    var tab = e.target.closest('[data-rt-tab]');
    if (!tab) return;
    var wrap = tab.closest('[data-rt-tabs]');
    if (!wrap) return;
    var key = tab.getAttribute('data-rt-tab');

    wrap.querySelectorAll('.rt-tab').forEach(function (t) { t.classList.remove('is-active'); });
    tab.classList.add('is-active');
    wrap.querySelectorAll('.rt-tab-panel').forEach(function (p) {
      p.classList.toggle('is-active', p.getAttribute('data-rt-panel') === key);
    });
  });

  /* ---------- Product gallery ---------- */
  var main = document.getElementById('rt-gallery-main');
  document.addEventListener('click', function (e) {
    var thumb = e.target.closest('[data-rt-thumb]');
    if (!thumb || !main || main.tagName !== 'IMG') return;
    main.src = thumb.getAttribute('data-rt-thumb');
  });

  /* ---------- Shop sorting (Salla reads ?sort= on the server) ---------- */
  var sortSelect = document.querySelector('[data-rt-sort]');
  if (sortSelect) {
    var params = new URLSearchParams(window.location.search);
    var current = params.get('sort');
    if (current) sortSelect.value = current;

    sortSelect.addEventListener('change', function () {
      var next = new URLSearchParams(window.location.search);
      next.set('sort', sortSelect.value);
      window.location.search = next.toString();
    });
  }

  /* ---------- Newsletter ---------- */
  document.addEventListener('submit', function (e) {
    var news = e.target.closest('[data-rt-newsletter]');
    if (news) {
      e.preventDefault();
      news.reset();
      toast(news.getAttribute('data-success') || 'تم الاشتراك بنجاح ✓');
      return;
    }

    /* ---------- Review form (UI only until a backend is wired) ---------- */
    var review = e.target.closest('[data-rt-review-form]');
    if (review) {
      e.preventDefault();
      var note = document.querySelector('.rt-review-form__note');
      toast(note ? note.textContent : 'شكراً لك!');
      review.reset();
    }
  });
})();
