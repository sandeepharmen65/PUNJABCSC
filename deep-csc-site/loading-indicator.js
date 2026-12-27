(() => {
  const indicator = document.getElementById('site-loading');
  if (!indicator) return;

  const message = indicator.querySelector('[data-loading-message]');
  let pageLoading = document.readyState !== 'complete';
  let navigationPending = false;
  let pendingRequests = 0;
  let showTimer = 0;
  let hideTimer = 0;
  let slowTimer = 0;

  const isBusy = () => pageLoading || navigationPending || pendingRequests > 0;

  function setMessage() {
    if (!message) return;
    if (navigationPending) message.textContent = 'Opening page…';
    else if (pendingRequests > 0 && !pageLoading) message.textContent = 'Loading your data…';
    else message.textContent = 'Loading Punjab CSC…';
  }

  function update() {
    if (!isBusy()) {
      window.clearTimeout(showTimer);
      window.clearTimeout(slowTimer);
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => indicator.classList.remove('is-visible', 'is-slow'), 180);
      return;
    }

    window.clearTimeout(hideTimer);
    setMessage();
    if (!indicator.classList.contains('is-visible')) {
      window.clearTimeout(showTimer);
      showTimer = window.setTimeout(() => {
        if (!isBusy()) return;
        indicator.classList.add('is-visible');
        slowTimer = window.setTimeout(() => {
          if (!isBusy()) return;
          indicator.classList.add('is-slow');
          if (message) message.textContent = 'This is taking longer than usual. Please wait…';
        }, 4500);
      }, 250);
    }
  }

  if (typeof window.fetch === 'function') {
    const nativeFetch = window.fetch;
    window.fetch = function (...args) {
      pendingRequests += 1;
      update();
      let request;
      try {
        request = nativeFetch.apply(this, args);
      } catch (error) {
        pendingRequests = Math.max(0, pendingRequests - 1);
        update();
        throw error;
      }
      return Promise.resolve(request).finally(() => {
        pendingRequests = Math.max(0, pendingRequests - 1);
        update();
      });
    };
  }

  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    let destination;
    try { destination = new URL(link.href, window.location.href); } catch { return; }
    if (destination.origin !== window.location.origin || (destination.pathname === window.location.pathname && destination.search === window.location.search)) return;
    navigationPending = true;
    update();
  });

  window.addEventListener('load', () => {
    pageLoading = false;
    update();
  }, { once: true });

  window.addEventListener('pageshow', () => {
    navigationPending = false;
    pageLoading = false;
    update();
  });

  update();
})();
