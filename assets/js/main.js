/* LG Home Comfort Ontario — site scripts (no dependencies) */

/* ===== Google Sheet: paste your Apps Script Web app URL here (see google-sheet/Code.gs) ===== */
var SHEET_URL = ''; // e.g. 'https://script.google.com/macros/s/XXXXXXXX/exec'
/* ======================================================================================== */

(function () {
  'use strict';

  /* Footer year */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Fade-in on scroll */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* FAQ: only one answer open at a time */
  var faqs = document.querySelectorAll('.faq details');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* Unsubscribe form → Zapier webhook */
  var form = document.getElementById('unsubForm');
  if (!form) return;

  var email = form.elements.email;
  var reason = form.elements.reason;
  var msg = document.getElementById('unsubMsg');
  var btn = form.querySelector('button[type="submit"]');

  // Pre-fill email when the link in a marketing email includes ?email=...
  var qs = new URLSearchParams(location.search).get('email');
  if (qs) email.value = qs;

  function show(text, ok) {
    msg.textContent = text;
    msg.className = 'form-msg ' + (ok ? 'ok' : 'err');
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    reason.removeAttribute('aria-invalid');
    email.removeAttribute('aria-invalid');

    if (!reason.value) { reason.setAttribute('aria-invalid', 'true'); reason.focus(); show('Please select a reason for unsubscribing.', false); return; }
    if (!email.value || !email.checkValidity()) { email.setAttribute('aria-invalid', 'true'); email.focus(); show('Please enter a valid email address.', false); return; }

    btn.disabled = true;
    btn.textContent = 'Sending…';

    var data = { reason: reason.value, email: email.value.trim() };

    // 1) Zapier (existing flow) and 2) Google Sheet, sent together.
    // no-cors means we can't read the replies, so a network failure is the only error we can detect.
    var send = function (url, extra) {
      return fetch(url, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(Object.assign({}, data, extra || {})) });
    };
    var jobs = [send(form.action)];
    if (SHEET_URL) jobs.push(send(SHEET_URL, { page: location.href.split('?')[0], ua: navigator.userAgent }).catch(function () {}));

    Promise.all(jobs)
      .then(function () {
        form.reset();
        show('You have been unsubscribed. It can take up to 10 business days for all marketing messages to stop.', true);
        btn.textContent = 'Unsubscribed';
      })
      .catch(function () {
        btn.disabled = false;
        btn.textContent = 'Unsubscribe Now';
        show('Something went wrong. Please try again or email info@lghomecomfort.ca.', false);
      });
  });
})();
