(() => {
  const group = document.querySelector('.nav-group');
  if (!group) return;
  group.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { group.open = false; }));
  document.addEventListener('pointerdown', event => {
    if (!group.contains(event.target)) group.open = false;
  });
  group.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      group.open = false;
      group.querySelector('summary').focus();
    }
  });
})();
