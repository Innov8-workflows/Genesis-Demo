
(function () {
  'use strict';

  var LEAD_URL = 'https://script.google.com/macros/s/AKfycbyMlTQwKgBo6GGSqgzlh2zxrplOvqmz9SzKZQph6lk8NdsamHOoJMiIYHWKBlHcukT9RA/exec';
  if (LEAD_URL.indexOf('https://script.google.com/macros/s/') !== 0) return;

  
  var LEAD_TEST = /[?&]test=1/.test(location.search);

  
  function pagePath() {
    var p = location.pathname || '/';
    var m = p.match(/^\/[^/]+-Demo(\/.*)$/);
    return m ? m[1] : p;
  }

  function sendLead(d) {
    try {
      d.page = pagePath();
      d.referrer = document.referrer || '';
      if (LEAD_TEST) d.test = true;
      fetch(LEAD_URL, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify(d)
      })['catch'](function () {  });
    } catch (e) {  }
  }
  window.genLead = sendLead;

  
  function where(el) {
    if (!el || !el.closest) return 'page';
    if (el.closest('.wa-float')) return 'whatsapp button';
    if (el.closest('.mobile-menu')) return 'menu';
    if (el.closest('.nav, header')) return 'header';
    if (el.closest('#quoteForm')) return 'quote form';
    if (el.closest('.hero, .page-head')) return 'hero';
    if (el.closest('#contact, .ci-list')) return 'contact details';
    if (el.closest('.final-cta, .cta-band, .cta')) return 'call to action';
    if (el.closest('footer')) return 'footer';
    return 'page';
  }

  
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('tel:') === 0) {
      sendLead({ type: 'Call click', phone: h.slice(4), source: where(a) });
    } else if (/^https:\/\/wa\.me\//.test(h)) {
      sendLead({ type: 'WhatsApp click', source: where(a) });
    } else if (h.indexOf('mailto:') === 0) {
      sendLead({ type: 'Email click', details: h.slice(7).split('?')[0], source: where(a) });
    }
  }, true);
})();
