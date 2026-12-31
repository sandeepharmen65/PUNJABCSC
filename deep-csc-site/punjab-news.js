(() => {
  const form = document.querySelector('#news-search-form');
  const topic = document.querySelector('#news-topic');
  const from = document.querySelector('#news-from');
  const to = document.querySelector('#news-to');
  const status = document.querySelector('#news-search-status');
  const time = document.querySelector('#news-page-time');
  if (!form || !topic || !from || !to || !status || !time) return;
  const dateValue = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const today = new Date();
  const monthAgo = new Date(today);
  monthAgo.setDate(monthAgo.getDate() - 30);
  to.value = dateValue(today);
  from.value = dateValue(monthAgo);
  to.max = dateValue(today);
  from.max = dateValue(today);
  time.dateTime = today.toISOString();
  time.textContent = `Search prepared ${new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(today)}`;
  const validRange = () => {
    if (from.value && to.value && from.value <= to.value) return true;
    status.textContent = 'Choose a valid date range. The From date must not be after the To date.';
    (from.value > to.value ? from : to).focus();
    return false;
  };
  from.addEventListener('change', () => { if (validRange()) status.textContent = 'Google News opens in a new tab; check each original notice before acting.'; });
  to.addEventListener('change', () => { if (validRange()) status.textContent = 'Google News opens in a new tab; check each original notice before acting.'; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!validRange()) return;
    const target = new URL('https://news.google.com/search');
    target.search = new URLSearchParams({ q: `${topic.value} after:${from.value} before:${to.value}`, hl: 'en-IN', gl: 'IN', ceid: 'IN:en' }).toString();
    window.open(target.href, '_blank', 'noopener,noreferrer');
    status.textContent = 'Live Google News results opened. Verify the source and date on every notice.';
  });
})();
