(function () {
  var tag = document.currentScript;
  var site = tag && tag.getAttribute('data-site');
  if (!site) return;
  var API = 'https://portal.absystems.io';
  var q = new URLSearchParams(location.search);
  var path = location.pathname.replace(/\/index\.html$/, '/');
  var utm = {
    utm_source: (q.get('utm_source') || '').slice(0, 100),
    utm_medium: (q.get('utm_medium') || '').slice(0, 100),
    utm_campaign: (q.get('utm_campaign') || '').slice(0, 100)
  };
  var referrer = '';
  try { referrer = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) { void e; }
  var noTrack = navigator.doNotTrack === '1' || navigator.globalPrivacyControl;

  function post(url, body) {
    // text/plain keeps this a simple CORS request (no preflight).
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify(body),
      credentials: 'omit',
      keepalive: true
    });
  }

  if (!noTrack) {
    post(API + '/api/public/views', {
      site_slug: site, path: path, referrer: referrer, utm: utm
    }).catch(function () {});
  }

  fetch(API + '/api/public/site-config/' + encodeURIComponent(site), { credentials: 'omit' })
    .then(function (r) { if (!r.ok) throw new Error('config'); return r.json(); })
    .then(function (c) {
      document.querySelectorAll('[data-ab-phone]').forEach(function (el) {
        var show = c.active && c.phone;
        el.hidden = !show;
        if (!show) return;
        el.textContent = c.phone;
        if (el.tagName === 'A') el.href = 'tel:' + c.phoneHref;
      });
      if (c.ctaText) {
        document.querySelectorAll('[data-ab-cta]').forEach(function (el) {
          el.textContent = c.ctaText;
        });
      }
    })
    .catch(function () { /* Keep static fallback; placeholders stay hidden. */ });

  window.abLeads = {
    recordExternal: function () {
      if (site !== 'valuation-desk') return;
      post(API + '/api/public/leads/valuation-desk', {
        form_key: 'valuation',
        submission_id: crypto.randomUUID(),
        path: path,
        referrer: noTrack ? '' : referrer,
        utm: noTrack ? {} : utm
      }).catch(function () {});
    }
  };

  document.querySelectorAll('form[data-ab-lead]').forEach(function (form) {
    var hp = form.querySelector('[name="company_url"]');
    if (!hp) {
      hp = document.createElement('input');
      hp.type = 'text';
      hp.name = 'company_url';
      hp.tabIndex = -1;
      hp.autocomplete = 'off';
      hp.setAttribute('aria-hidden', 'true');
      hp.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
      form.appendChild(hp);
    }

    var submissionId = crypto.randomUUID();
    var busy = false;

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (busy || !form.reportValidity()) return;
      var status = form.querySelector('.form-status');
      var button = form.querySelector('[type="submit"], button:not([type])');
      var fields = {};
      new FormData(form).forEach(function (v, k) {
        if (typeof v === 'string') fields[k] = v;
      });
      busy = true;
      if (button) button.disabled = true;
      try {
        var res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=UTF-8', 'Accept': 'application/json' },
          credentials: 'omit',
          body: JSON.stringify({
            form_key: 'default',
            submission_id: submissionId,
            fields: fields,
            path: path,
            referrer: noTrack ? '' : referrer,
            utm: noTrack ? {} : utm
          })
        });
        var data = await res.json().catch(function () { return {}; });
        if (!res.ok) throw new Error(data.error || 'Your enquiry could not be sent. Please try again.');
        form.reset();
        submissionId = crypto.randomUUID();
        if (status) status.textContent = form.getAttribute('data-success') || 'Thank you. Your enquiry has been received.';
      } catch (err) {
        if (status) status.textContent = err instanceof TypeError
          ? 'Network error. Please check your connection and try again.'
          : err.message;
      } finally {
        busy = false;
        if (button) button.disabled = false;
        if (status) status.classList.add('is-visible');
      }
    });
  });
})();
