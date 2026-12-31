(() => {
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!pointer.matches || reducedMotion.matches) return;

  const cards = [
    '.quick-service-grid a', '.corner-card', '.document-card', '.opportunity-card',
    '.booking-card', '.directory-card', '.branch-area-card', '.verified-branch-card',
    '.news-category-card', '.customer-summary-card', '.customer-account-card',
    '.customer-address-card', '.customer-application-card', '.owner-stat',
    '.owner-chart-panel', '.owner-insight-panel', '.owner-live-card',
    '.owner-record-card', '.owner-operation-card', '.owner-settings-card',
  ].join(',');

  const attach = (card) => {
    if (card.dataset.tiltReady) return;
    card.dataset.tiltReady = 'true';

    card.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const bounds = card.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      const maxTilt = card.matches('.quick-service-grid a,.corner-card') ? 9 : 6;
      card.style.setProperty('--card-tilt-x', `${((0.5 - y) * maxTilt).toFixed(2)}deg`);
      card.style.setProperty('--card-tilt-y', `${((x - 0.5) * maxTilt).toFixed(2)}deg`);
      card.dataset.tiltActive = 'true';
    }, { passive: true });

    card.addEventListener('pointerleave', () => {
      delete card.dataset.tiltActive;
      card.style.removeProperty('--card-tilt-x');
      card.style.removeProperty('--card-tilt-y');
    }, { passive: true });
  };

  const scan = (root) => {
    if (root instanceof Element && root.matches(cards)) attach(root);
    root.querySelectorAll?.(cards).forEach(attach);
  };

  scan(document);
  new MutationObserver((records) => {
    for (const record of records) record.addedNodes.forEach((node) => {
      if (node instanceof Element) scan(node);
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
