(() => {
  const button = document.querySelector('#mobile-menu');
  const nav = document.querySelector('#main-nav');
  const group = document.querySelector('.nav-group');
  if (!button || !nav) return;
  const setMenu = open => {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (!open && group) group.open = false;
  };
  // Own the toggle even if the main page has not finished initializing.
  button.onclick = () => setMenu(button.getAttribute('aria-expanded') !== 'true');
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('pointerdown', event => {
    if (!button.contains(event.target) && !nav.contains(event.target)) setMenu(false);
    else if (group && !group.contains(event.target)) group.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (group && group.open) {
      group.open = false;
      group.querySelector('summary')?.focus();
    } else if (button.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      button.focus();
    }
  });
  const desktop = window.matchMedia('(min-width: 1151px)');
  desktop.addEventListener('change', event => { if (event.matches) setMenu(false); });
})();
