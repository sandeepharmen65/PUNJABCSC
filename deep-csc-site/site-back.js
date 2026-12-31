(() => {
  const homePage = location.pathname === '/' || location.pathname.endsWith('/index.html');
  let button = document.querySelector('#site-side-back');
  if (!button) {
    button = document.createElement('button');
    button.id = 'site-side-back';
    button.className = 'site-side-back';
    button.type = 'button';
    button.setAttribute('aria-label', 'Go back to the previous page');
    button.title = 'Go back to the previous page';
    button.innerHTML = '<span aria-hidden="true">←</span><span>Back</span>';
    document.body.append(button);
  }

  const sections = [location.hash];
  let goingBack = false;
  window.addEventListener('hashchange', () => {
    if (goingBack) goingBack = false;
    else if (sections.at(-1) !== location.hash) sections.push(location.hash);
  });

  button.addEventListener('click', () => {
    if (homePage && sections.length > 1) {
      sections.pop();
      const previous = sections.at(-1);
      if (location.hash !== previous) {
        goingBack = true;
        location.hash = previous || '#home';
      }
      return;
    }

    if (homePage && location.hash && location.hash !== '#home') {
      goingBack = true;
      location.hash = '#home';
      return;
    }

    let sameSite = false;
    try { sameSite = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch {}
    if (sameSite && history.length > 1) history.back();
    else if (!homePage) location.assign('/');
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
