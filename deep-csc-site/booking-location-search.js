(() => {
  'use strict';
  let indexPromise;
  let nextId = 0;
  const normalize = value => String(value || '').normalize('NFD')
    .replace(/([a-z])[̀-ͯ]+/gi, '$1')
    .toLocaleLowerCase('en-IN').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
  const kinds = {
    train: ['station','city','village'],
    flight: ['airport','city','village'],
    bus: ['city','village'],
    ride: ['station','airport','city','village'],
    gas: ['city','village'],
    other: ['city','village','station','airport']
  };
  const kindLabel = {station:'Railway station',airport:'Airport',city:'City / town',village:'Village'};
  function loadIndex() {
    if (!indexPromise) {
      const get = url => fetch(url, {cache:'force-cache'}).then(response => {
        if (!response.ok) throw new Error('Location list unavailable');
        return response.json();
      });
      indexPromise = Promise.allSettled([
        get('/booking-locations.json?v=20261230a'),
        get('/punjab-locations.json?v=20261220a')
      ]).then(([locationsResult,punjabResult]) => {
        if (locationsResult.status === 'rejected' && punjabResult.status === 'rejected') throw new Error('Location lists unavailable');
        if (locationsResult.status === 'rejected' || punjabResult.status === 'rejected') indexPromise = null;
        const rows = locationsResult.status === 'fulfilled' ? locationsResult.value : [];
        const districts = punjabResult.status === 'fulfilled' ? punjabResult.value.districts : [];
        for (const district of districts) for (const tehsil of district.tehsils) {
          for (const place of tehsil.localities) {
            rows.push([place.category === 'Rural' ? 'village' : 'city', place.name, '',
              [tehsil.name,district.name,'Punjab'].join(', '), place.localName ? [place.localName] : []]);
          }
        }
        return rows.map(([kind,name,code,region,aliases]) => {
          const primary = normalize(name);
          const alternate = (aliases || []).map(normalize).filter(Boolean);
          const shortName = kind === 'station' ? primary.replace(/ (junction|jn|cantt|cantonment|terminal|central)$/, '') : primary;
          return {kind,name,code,region,primary,shortName,codeKey:normalize(code),alternate,regionKey:normalize(region)};
        });
      }).catch(error => { indexPromise = null; throw error; });
    }
    return indexPromise;
  }
  function find(index, query, service) {
    const q = normalize(query), words = q.split(' ');
    if (q.length < 2) return [];
    const preferred = kinds[service] || kinds.other;
    const matches = [];
    for (const item of index) {
      const priority = preferred.indexOf(item.kind);
      if (priority < 0) continue;
      let score = Infinity;
      if (item.codeKey && item.codeKey === q) score = 0;
      else if (item.primary === q || item.shortName === q || item.alternate.includes(q)) score = 1;
      else if (item.primary.startsWith(q)) score = 2;
      else if (item.alternate.some(x => x === q || x.startsWith(q))) score = 3;
      else if (words.every(word => item.primary.split(' ').some(part => part.startsWith(word)))) score = 4;
      else if (words.every(word => (item.primary + ' ' + item.regionKey + ' ' + item.alternate.join(' ')).includes(word))) score = 5;
      if (score !== Infinity) matches.push({item,score:score * 10 + priority});
    }
    matches.sort((a,b) => a.score - b.score || a.item.name.localeCompare(b.item.name) || a.item.region.localeCompare(b.item.region));
    const seen = new Set();
    return matches.filter(({item}) => {
      const key = [item.kind,item.name,item.code,item.region].join('|');
      if (seen.has(key)) return false;
      seen.add(key); return true;
    }).slice(0,8).map(match => match.item);
  }
  function attach(input, service) {
    const field = input.closest('label');
    const container = document.createElement('div');
    container.className = 'booking-location-field';
    field.replaceWith(container);
    container.append(field);
    const id = 'booking-location-' + (++nextId);
    const list = document.createElement('ul');
    list.id = id; list.className = 'booking-location-list'; list.hidden = true; list.setAttribute('role','listbox');
    const hint = document.createElement('span');
    hint.className = 'booking-location-hint'; hint.textContent = 'Type 2 or more letters to see suggestions.';
    container.append(list,hint);
    input.autocomplete = 'off';
    input.setAttribute('role','combobox'); input.setAttribute('aria-autocomplete','list');
    input.setAttribute('aria-controls',id); input.setAttribute('aria-expanded','false');
    let selected = -1, items = [], timer, generation = 0;
    function close() {
      generation++; selected = -1; items = []; list.hidden = true; list.replaceChildren();
      input.setAttribute('aria-expanded','false'); input.removeAttribute('aria-activedescendant');
    }
    function highlight(position) {
      selected = position;
      [...list.children].forEach((option,i) => option.setAttribute('aria-selected',String(i === position)));
      if (position >= 0) {
        input.setAttribute('aria-activedescendant',id + '-' + position);
        list.children[position]?.scrollIntoView({block:'nearest'});
      } else input.removeAttribute('aria-activedescendant');
    }
    function choose(position) {
      const item = items[position];
      if (!item) return;
      input.value = item.name + (item.code ? ' (' + item.code + ')' : '');
      input.dataset.locationDetail = item.region || '';
      close(); hint.textContent = [kindLabel[item.kind],item.region].filter(Boolean).join(' · ');
      input.focus();
    }
    async function update() {
      const query = input.value.trim(), current = ++generation;
      if (query.length < 2) { close(); hint.textContent = 'Type 2 or more letters to see suggestions.'; return; }
      hint.textContent = 'Loading location suggestions…';
      try {
        const index = await loadIndex();
        if (current !== generation || document.activeElement !== input || input.value.trim() !== query) return;
        items = find(index,query,service); selected = -1; list.replaceChildren();
        input.removeAttribute('aria-activedescendant');
        items.forEach((item,i) => {
          const option = document.createElement('li');
          option.id = id + '-' + i; option.setAttribute('role','option'); option.setAttribute('aria-selected','false');
          const title = document.createElement('strong'); title.textContent = item.name + (item.code ? ' (' + item.code + ')' : '');
          const sub = document.createElement('small'); sub.textContent = [kindLabel[item.kind],item.region].filter(Boolean).join(' · ');
          option.append(title,sub);
          option.addEventListener('pointerdown',event => { event.preventDefault(); choose(i); });
          option.addEventListener('click',() => choose(i));
          list.append(option);
        });
        list.hidden = !items.length;
        input.setAttribute('aria-expanded',String(!!items.length));
        hint.textContent = items.length ? items.length + ' suggestions. Use arrow keys to choose.' : 'No match found. You can enter the location manually.';
      } catch {
        if (current !== generation) return;
        close(); hint.textContent = 'Suggestions are unavailable. You can enter the location manually.';
      }
    }
    input.addEventListener('input',() => {
      delete input.dataset.locationDetail;
      close(); clearTimeout(timer); timer = setTimeout(update,90);
    });
    input.addEventListener('focus',() => { loadIndex().catch(() => {}); if (input.value.trim().length >= 2) update(); });
    input.addEventListener('blur',() => { clearTimeout(timer); close(); });
    input.addEventListener('keydown',event => {
      if (event.key === 'Escape') { clearTimeout(timer); close(); return; }
      if (list.hidden || !items.length) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        highlight(event.key === 'ArrowDown' ? (selected + 1) % items.length : (selected <= 0 ? items.length - 1 : selected - 1));
      } else if (event.key === 'Enter' && selected >= 0) {
        event.preventDefault(); choose(selected);
      }
    });
    input.form?.addEventListener('reset',() => { delete input.dataset.locationDetail; close(); hint.textContent = 'Type 2 or more letters to see suggestions.'; });
  }
  window.PunjabBookingLocations = Object.freeze({attach});
})();
