(() => {
  const input = document.querySelector('#directory-query');
  if (!input) return;
  const cards = [...document.querySelectorAll('.directory-card')];
  const count = document.querySelector('#directory-count');
  const empty = document.querySelector('#directory-empty');
  const normalize = value => value.normalize('NFKC').toLocaleLowerCase().trim();
  function filter() {
    const words = normalize(input.value).split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const card of cards) {
      const text = normalize(card.dataset.service || '');
      const match = words.every(word => text.includes(word));
      card.hidden = !match;
      if (match) visible++;
    }
    count.textContent = visible + (visible === 1 ? ' service' : ' services');
    empty.hidden = visible !== 0;
  }
  input.addEventListener('input', filter);
  filter();
})();
