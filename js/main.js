/* ═══════════════════════════════════════════════════════════════
   The Digital Poets Society — gentle interactions
   1. Header state · 2. Mobile nav · 3. Scroll reveal
   4. Floating motes · 5. Candle progress · 6. Active nav link
   7. Back to top · 8. Invitation form → Web3Forms
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ── 1. Header state + 5. Progress + 7. Back to top ─────── */
  var header = $('.site-header');
  var progressBar = $('#progressBar');
  var backTop = $('#backTop');
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var doc = document.documentElement;
    var max = Math.max(1, doc.scrollHeight - window.innerHeight);
    var ratio = Math.min(1, Math.max(0, y / max));

    if (header) header.classList.toggle('scrolled', y > 40);
    if (progressBar) progressBar.style.width = (ratio * 100).toFixed(2) + '%';
    if (backTop) backTop.classList.toggle('shown', y > window.innerHeight * 0.9);

    ticking = false;
  }
  function requestScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }
  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll);
  onScroll();

  /* ── 2. Mobile navigation ────────────────────────────────── */
  var navToggle = $('#navToggle');
  var nav = $('#primaryNav');

  function setNav(open) {
    if (!header || !navToggle) return;
    header.classList.toggle('nav-open', open);
    document.body.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.querySelector('.nav-toggle-label').textContent = open ? 'Close' : 'Menu';
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      setNav(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header && header.classList.contains('nav-open')) {
      setNav(false);
      navToggle.focus();
    }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 860 && header && header.classList.contains('nav-open')) setNav(false);
  });

  /* ── 3. Scroll reveal ────────────────────────────────────── */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ── 4. Floating motes of light ──────────────────────────── */
  var motes = $('#motes');
  if (motes && !reduceMotion) {
    var count = window.innerWidth < 720 ? 14 : 26;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var m = document.createElement('span');
      m.className = 'mote';
      var size = (1.6 + Math.random() * 3.4).toFixed(1) + 'px';
      m.style.left = (4 + Math.random() * 92).toFixed(2) + '%';
      m.style.setProperty('--s', size);
      m.style.setProperty('--d', (16 + Math.random() * 22).toFixed(1) + 's');
      m.style.setProperty('--delay', (-Math.random() * 30).toFixed(1) + 's');
      m.style.setProperty('--dx', ((Math.random() * 90) - 45).toFixed(0) + 'px');
      m.style.setProperty('--o', (0.25 + Math.random() * 0.5).toFixed(2));
      frag.appendChild(m);
    }
    motes.appendChild(frag);
  }

  /* ── 6. Active navigation link ───────────────────────────── */
  var navLinks = $$('.primary-nav a[href^="#"]');
  var sections = navLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var linkObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    sections.forEach(function (s) { linkObserver.observe(s); });
  }

  /* ── 8. Invitation form ──────────────────────────────────── */
  var form = $('#inviteForm');
  var done = $('#inviteDone');
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  if (form) {
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function fieldWrap(input) { return input.closest('.field'); }

    function setError(input, message) {
      var wrap = fieldWrap(input);
      if (!wrap) return;
      wrap.classList.toggle('invalid', !!message);
      var err = $('.field-error', wrap);
      if (message) {
        if (!err) {
          err = document.createElement('p');
          err.className = 'field-error';
          wrap.appendChild(err);
        }
        err.textContent = message;
        input.setAttribute('aria-invalid', 'true');
      } else {
        if (err) err.remove();
        input.removeAttribute('aria-invalid');
      }
    }

    function validate() {
      var name = $('#invName');
      var email = $('#invEmail');
      var ok = true;
      if (!name.value.trim()) { setError(name, 'A name, however small — even a pen name will do.'); ok = false; } else setError(name, '');
      if (!email.value.trim()) { setError(email, 'We need somewhere to send the letter.'); ok = false; }
      else if (!emailRe.test(email.value.trim())) { setError(email, 'That address looks incomplete — could you check it?'); ok = false; }
      else setError(email, '');
      return ok;
    }

    ['invName', 'invEmail'].forEach(function (id) {
      var el = $('#' + id);
      if (el) el.addEventListener('input', function () { if (fieldWrap(el).classList.contains('invalid')) validate(); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) {
        var firstBad = $('.field.invalid input', form);
        if (firstBad) firstBad.focus();
        return;
      }

      var status = $('.form-status', form);
      if (!status) {
        status = document.createElement('p');
        status.className = 'form-status';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');
        form.appendChild(status);
      }
      status.textContent = '';

      var button = $('button[type="submit"]', form);
      var label = button ? $('span', button) : null;
      var original = label ? label.textContent : '';
      if (button) button.disabled = true;
      if (label) label.textContent = 'Lighting the candle…';

      var payload = {
        access_key: 'aee89f35-0cb2-41e5-bf93-7cf22548e576',
        subject: 'A new candle lit — The Digital Poets Society',
        from_name: 'The Digital Poets Society',
        name: $('#invName').value.trim().slice(0, 80),
        email: $('#invEmail').value.trim().slice(0, 120),
        message: ($('#invNote') ? $('#invNote').value.trim().slice(0, 600) : '') || '(No note left — just a candle lit.)'
      };

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      }).then(function (response) {
        if (!response.ok) throw new Error('Request failed: ' + response.status);
        return response.json();
      }).then(function (data) {
        if (!data.success) throw new Error(data.message || 'Submission failed');
        form.hidden = true;
        if (done) {
          done.hidden = false;
          done.setAttribute('tabindex', '-1');
          done.focus({ preventScroll: true });
          done.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        }
      }).catch(function () {
        if (button) button.disabled = false;
        if (label) label.textContent = original;
        status.textContent = 'The candle would not catch just now. Please try again in a moment, or write to us directly below.';
      });
    });
  }
})();
