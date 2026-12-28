/* Chelmer Structural — Navigation, scroll state, progressive reveal, and enquiry form handling */
(function () {
  document.documentElement.classList.add('js-ready');

  // Sticky transparent header on homepage
  const header = document.querySelector('.site-header--transparent');
  if (header) {
    const syncHeader = () => {
      if (window.scrollY > 40) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  // Mobile menu drawer
  const toggle = document.querySelector('.nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('[data-animate]');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Static form handler (graceful notice while placeholder endpoint is configured)
  const form = document.getElementById('survey-enquiry-form');
  const statusEl = document.getElementById('form-status');
  if (form && statusEl) {
    form.addEventListener('submit', async (e) => {
      const action = form.getAttribute('action') || '';
      if (action.includes('REPLACE_WITH_YOUR_FORM_ID')) {
        e.preventDefault();
        statusEl.textContent =
          'Enquiry form check passed. Replace the placeholder Formspree/Web3Forms action URL in contact.html before taking live Essex enquiries.';
        statusEl.classList.add('is-visible');
        return;
      }
      e.preventDefault();
      try {
        const res = await fetch(action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' },
        });
        if (res.ok) {
          form.reset();
          statusEl.textContent =
            'Thank you. Your enquiry has been received and will be passed to an independent structural engineer covering your Essex postcode.';
          statusEl.classList.add('is-visible');
        } else {
          statusEl.textContent =
            'Something went wrong sending your enquiry. Please check your details and try again.';
          statusEl.classList.add('is-visible');
        }
      } catch {
        statusEl.textContent =
          'Network error while sending your enquiry. Please check your connection and try again.';
        statusEl.classList.add('is-visible');
      }
    });
  }
})();
