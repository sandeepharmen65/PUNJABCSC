(() => {
  const header = document.querySelector('header');
  if (!header) return;
  const pages = [
    ['All services', 'Service checklist and applications', '/#documents', 'documents forms checklist'],
    ['Other Services', 'Browse additional service checklists', '/other-services.html', 'more directory documents'],
    ['Ticket & gas booking', 'Train, bus, flight, LPG and ride assistance', '/booking.html', 'travel airport station rapido cylinder'],
    ['Train booking', 'Railway ticket assistance', '/booking-train.html', 'rail station train'],
    ['Bus booking', 'Bus ticket assistance', '/booking-bus.html', 'travel bus'],
    ['Flight booking', 'Flight ticket assistance', '/booking-flight.html', 'airport airplane air'],
    ['LPG gas booking', 'Cylinder booking assistance', '/booking-gas.html', 'gas cylinder'],
    ['Ride booking', 'Local ride assistance', '/booking-ride.html', 'rapido cab taxi'],
    ['Branches & areas', 'Punjab branch directory', '/branches.html', 'district block location'],
    ['Home service', 'Doorstep service requests', '/#booking', 'doorstep visit location'],
    ['Shop booking', 'Book a shop visit', '/#shop-booking', 'appointment visit'],
    ['Customer account', 'Login, registration and account', '/#customer', 'profile sign in sign up'],
    ['Punjab news', 'Jobs, scholarships and schemes', '/#opportunities', 'recruitment government updates'],
    ['Customer care', 'Contact and general queries', '/#customer-care', 'email phone whatsapp help'],
    ['Reviews', 'Customer ratings and reviews', '/#reviews', 'rating stars feedback'],
    ['Privacy policy', 'Privacy and legal information', '/legal.html#privacy', 'terms data policy'],
    ['Terms of service', 'Legal terms', '/legal.html#terms', 'conditions legal']
  ].map(([name, description, href, keywords]) => ({name, description, href, keywords, type:'Page'}));
  const aliases = 'aadhaar aadhar ਆਧਾਰ आधार pan ਪੈਨ पैन passport ਪਾਸਪੋਰਟ पासपोर्ट pension ਪੈਨਸ਼ਨ पेंशन income ਆਮਦਨ आय caste ਜਾਤि जाति voter ਵੋਟਰ वोटर scholarship ਸਕਾਲਰਸ਼ਿਪ छात्रवृत्ति';
  const normalize = value => String(value || '').normalize('NFKC').toLocaleLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
  const keywordsFor = name => normalize(aliases).split(' ').filter(word => {
    const groups = ['aadhaar aadhar ਆਧਾਰ आधार','pan ਪੈਨ पैन','passport ਪਾਸਪੋਰਟ पासपोर्ट','pension ਪੈਨਸ਼ਨ पेंशन','income ਆਮਦਨ आय','caste ਜਾਤि जाति','voter ਵੋਟਰ वोटर','scholarship ਸਕਾਲਰਸ਼ਿਪ छात्रवृत्ति'];
    return groups.some(group => group.split(' ').includes(word) && normalize(name).includes(group.split(' ')[0]));
  }).join(' ');
  const section = document.createElement('section');
  section.className = 'global-search';
  section.setAttribute('aria-label', 'Website search');
  section.innerHTML = `<div class="global-search-inner"><form class="global-search-form" role="search"><label for="global-site-search">Search Punjab CSC</label><div class="global-search-input-wrap"><span aria-hidden="true">⌕</span><input id="global-site-search" type="search" placeholder="Search services, bookings, branches…" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="global-search-results"><button type="submit">Search</button></div><div class="global-search-popover" hidden><div id="global-search-results" role="listbox" aria-label="Search results"></div><p class="global-search-status" role="status" aria-live="polite"></p></div></form><p class="global-search-caption">Find a service, checklist or page</p></div>`;
  header.after(section);
  const form = section.querySelector('form'), input = section.querySelector('input'), pop = section.querySelector('.global-search-popover'), list = section.querySelector('[role=listbox]'), status = section.querySelector('[role=status]');
  let catalog = pages.slice(), results = [], active = -1, loaded = false, loading;
  const load = () => {
    if (!loading) loading = fetch('/site-search-services.json').then(response => {
      if (!response.ok) throw new Error('Search unavailable');
      return response.json();
    }).then(items => {
      if (!Array.isArray(items)) throw new Error('Invalid search data');
      catalog = pages.concat(items.map(item => ({...item, type:'Service', keywords:keywordsFor(item.name)})));
      loaded = true;
    }).catch(() => { loading = null; }).finally(() => { if (input.value.trim()) render(); });
    return loading;
  };
  const close = () => { pop.hidden = true; input.setAttribute('aria-expanded','false'); input.removeAttribute('aria-activedescendant'); active = -1; };
  const select = index => {
    const item = results[index];
    if (!item) return;
    close();
    if (item.type === 'Service') {
      const url = new URL('/', location.origin);
      url.searchParams.set('find-service', item.name);
      url.hash = 'documents';
      if (location.pathname === '/' || location.pathname === '/index.html') openService(item.name);
      else location.assign(url.href);
    } else location.assign(item.href);
  };
  function openService(name) {
    const field = document.querySelector('#service-search');
    if (!field) { location.assign('/?find-service=' + encodeURIComponent(name) + '#documents'); return; }
    field.value = name;
    field.dispatchEvent(new Event('input', {bubbles:true}));
    const card = [...document.querySelectorAll('#document-grid .document-card')].find(element => element.querySelector('h3')?.textContent === name);
    if (card) { document.querySelector('#documents').scrollIntoView({block:'start'}); card.querySelector('button.button')?.click(); }
    else { field.scrollIntoView({block:'center'}); field.focus(); }
  }
  function highlight(index) {
    active = index;
    [...list.children].forEach((option, i) => option.setAttribute('aria-selected', String(i === active)));
    if (active >= 0) { input.setAttribute('aria-activedescendant', 'global-search-option-' + active); list.children[active]?.scrollIntoView({block:'nearest'}); }
    else input.removeAttribute('aria-activedescendant');
  }
  function render() {
    const query = normalize(input.value);
    if (!query) { close(); return; }
    const words = query.split(' ');
    results = catalog.map(item => {
      const name = normalize(item.name), haystack = normalize([item.name,item.description,item.keywords].join(' '));
      const score = !words.every(word => haystack.includes(word)) ? 0 : name === query ? 4 : name.startsWith(query) ? 3 : name.includes(query) ? 2 : 1;
      return {item, score};
    }).filter(entry => entry.score).sort((a,b) => b.score-a.score || a.item.name.localeCompare(b.item.name)).slice(0,12).map(entry => entry.item);
    list.replaceChildren(); active = -1; input.removeAttribute('aria-activedescendant');
    results.forEach((item,index) => {
      const option = document.createElement('div'); option.id = 'global-search-option-' + index; option.className = 'global-search-option'; option.setAttribute('role','option'); option.setAttribute('aria-selected','false');
      const copy = document.createElement('span'), title = document.createElement('strong'), detail = document.createElement('small'), type = document.createElement('span');
      title.textContent = item.name; detail.textContent = item.description; type.textContent = item.type; type.className = 'global-search-type';
      copy.append(title,detail); option.append(copy,type);
      option.addEventListener('pointerdown', event => event.preventDefault()); option.addEventListener('click', () => select(index)); list.append(option);
    });
    status.textContent = results.length ? `${results.length} suggestions. Use arrow keys to choose.` : loaded ? 'No matches. Try another search.' : 'No matches in pages yet. Loading services…';
    pop.hidden = false; input.setAttribute('aria-expanded','true');
  }
  input.addEventListener('focus', load);
  input.addEventListener('input', () => { load(); render(); });
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') { close(); return; }
    if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && results.length && !pop.hidden) {
      event.preventDefault(); highlight(event.key === 'ArrowDown' ? (active+1)%results.length : (active <= 0 ? results.length-1 : active-1));
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!pop.hidden && results.length) select(active >= 0 ? active : 0);
    else { render(); if (!loaded) load(); }
  });
  document.addEventListener('pointerdown', event => { if (!section.contains(event.target)) close(); });
  section.addEventListener('focusout', () => setTimeout(() => { if (!section.contains(document.activeElement)) close(); }, 0));
  const requested = new URLSearchParams(location.search).get('find-service');
  if (requested && (location.pathname === '/' || location.pathname === '/index.html')) {
    const start = () => openService(requested);
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start, {once:true});
  }
})();
