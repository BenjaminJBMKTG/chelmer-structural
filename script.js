/* Chelmer Structural: Navigation and progressive reveal */
(function () {
  document.documentElement.classList.add('js-ready');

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

  // The header gets a ground of its own once the page moves under it
  const header = document.querySelector('.site-header');
  if (header) {
    const stick = () => header.classList.toggle('is-stuck', window.scrollY > 8);
    addEventListener('scroll', stick, { passive: true });
    stick();
  }

  // Scroll reveal (immediately reveal elements already in or near viewport)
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
      { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
