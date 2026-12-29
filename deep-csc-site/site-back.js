(() => {
  const button = document.querySelector('#site-side-back');
  if (!button) return;
  const sections = [location.hash];
  let goingBack = false;
  window.addEventListener('hashchange', () => {
    if (goingBack) goingBack = false;
    else if (sections.at(-1) !== location.hash) sections.push(location.hash);
  });
  button.addEventListener('click', () => {
    if (sections.length > 1) {
      sections.pop();
      const previous = sections.at(-1);
      if (location.hash !== previous) {
        goingBack = true;
        location.hash = previous || '#home';
      }
      return;
    }
    if (location.hash && location.hash !== '#home') {
      goingBack = true;
      location.hash = '#home';
      return;
    }
    let sameSite = false;
    try { sameSite = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch {}
    if (sameSite && history.length > 1) history.back();
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
