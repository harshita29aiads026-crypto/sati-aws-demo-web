/* AWS CLUB SATI — shared interactions */
(() => {
  const doc = document;
  const body = doc.body;
  const menuButton = doc.querySelector('.menu-toggle');
  const navigation = doc.querySelector('.primary-navigation');
  const header = doc.querySelector('.site-header');
  const backToTop = doc.querySelector('.back-to-top');
  const awsModel = doc.querySelector('model-viewer.aws-model');

  // Enable scroll reveals only after JavaScript is ready, so content stays visible without JS.
  body.classList.add('js-ready');

  // Mobile navigation.
  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  };

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      navigation.classList.toggle('is-open', !isOpen);
    });
    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    doc.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    doc.addEventListener('click', (event) => {
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  // The CSS fallback remains visible until the supplied GLB has loaded successfully.
  awsModel?.addEventListener('load', () => awsModel.closest('.hero-visual')?.classList.add('model-loaded'));

  // Header and back-to-top state.
  const updateScrollUI = () => {
    const scrolled = window.scrollY > 18;
    header?.classList.toggle('is-scrolled', scrolled);
    backToTop?.classList.toggle('is-visible', window.scrollY > 520);
  };
  updateScrollUI();
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Current year in shared footer.
  doc.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  // Reveal sections on scroll. Observe dynamically rendered cards too (Events and Resources).
  // Without the MutationObserver, client-rendered resource cards could remain transparent
  // because they are inserted after this shared script has initialized.
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    const observeRevealNode = (node) => {
      if (!(node instanceof Element)) return;
      if (node.matches('.reveal') && !node.classList.contains('is-visible')) {
        revealObserver.observe(node);
      }
      node.querySelectorAll('.reveal:not(.is-visible)').forEach((item) => revealObserver.observe(item));
    };

    doc.querySelectorAll('.reveal:not(.is-visible)').forEach((item) => revealObserver.observe(item));
    const dynamicRevealObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => mutation.addedNodes.forEach(observeRevealNode));
    });
    dynamicRevealObserver.observe(body, { childList: true, subtree: true });
  } else {
    doc.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
  }

  // Keep the quick-search shortcut on the Resources page.
  const searchInput = doc.querySelector('#resource-search');

  // Press / to focus resource search when not typing in another control.
  doc.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    const isTyping = target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
    if (!isTyping && searchInput) {
      event.preventDefault();
      searchInput.focus();
    }
  });
})();
