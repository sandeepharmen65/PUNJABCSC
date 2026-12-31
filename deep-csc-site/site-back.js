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

  // Keep the control in the page header so it never floats over page content.
  const header = document.querySelector('.topbar, .booking-header');
  const brand = header?.querySelector('.brand, .booking-brand');
  button.classList.add('site-side-back-inline');
  if (brand) brand.insertAdjacentElement('afterend', button);
  else if (header) header.prepend(button);
  else document.querySelector('main')?.prepend(button);

  const updateVisibility = () => {
    const visible = !document.body.classList.contains('application-open') && (!homePage || window.scrollY > 8);
    button.classList.toggle('is-visible', visible);
    button.setAttribute('aria-hidden', String(!visible));
    button.tabIndex = visible ? 0 : -1;
    document.body.classList.toggle('site-back-visible', visible);
  };
  window.addEventListener('scroll', updateVisibility, { passive: true });
  window.addEventListener('pageshow', updateVisibility);
  window.addEventListener('hashchange', updateVisibility);
  new MutationObserver(updateVisibility).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  updateVisibility();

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
