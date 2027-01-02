(() => {
  'use strict';
  const services = [
    {id:'train', title:'Train tickets', icon:'TR', description:'Request help with a railway reservation.', providers:[['IRCTC','https://www.irctc.co.in/']], fields:[
      ['from','From station'],['to','To station'],['date','Journey date','date'],['count','Passengers','number'],
      ['class','Travel class','select',['Any','Sleeper','3 AC','2 AC','1 AC','Chair Car','Second Sitting']],['quota','Quota','select',['General','Tatkal','Other']]
    ]},
    {id:'bus', title:'Bus tickets', icon:'BU', description:'Request help with a bus reservation.', providers:[['redBus','https://www.redbus.in/en']], fields:[
      ['from','From city'],['to','To city'],['date','Journey date','date'],['count','Passengers','number'],
      ['time','Preferred departure time','time'],['type','Bus preference','select',['Any','Seater','Sleeper','AC','Non-AC']]
    ]},
    {id:'flight', title:'Flight tickets', icon:'FL', description:'Request help with a flight reservation.', providers:[['Air India','https://www.airindia.com/en-in/book-flights/'],['IndiGo','https://www.goindigo.in/flights']], fields:[
      ['from','Departure city or airport'],['to','Arrival city or airport'],['date','Departure date','date'],['count','Passengers','number'],
      ['trip','Trip type','select',['One way','Round trip','Multi-city']],['details','Return date or other trip details','text',null,true]
    ]},
    {id:'gas', title:'Gas cylinder booking', icon:'LPG', description:'Request help with an LPG refill or new connection.', providers:[['Indane','https://cx.indianoil.in/'],['Bharatgas','https://my.ebharatgas.com/bharatgas/LPGServices/Index'],['HP Pay','https://appservices.hppay.in/']], fields:[
      ['provider','Gas provider','select',['Indane','Bharatgas','HP Gas','Other']],['type','Request type','select',['Refill','New connection','Other assistance']],
      ['area','Town / village'],['distributor','Distributor name (if known)','text',null,true]
    ]},
    {id:'ride', title:'Rapido & ride booking', icon:'RD', description:'Request help with a bike, auto or cab ride.', providers:[['Rapido','https://www.rapido.bike/Home']], fields:[
      ['from','Pickup location'],['to','Drop-off location'],['date','Travel date','date'],['time','Preferred time','time'],
      ['type','Ride type','select',['Any available','Bike','Auto','Cab']]
    ]},
    {id:'other', title:'Other ticket booking', icon:'TK', description:'Request help with another type of ticket.', providers:[], fields:[
      ['type','Ticket type'],['from','Starting point or venue'],['to','Destination or event','text',null,true],['date','Preferred date','date'],['count','Tickets','number']
    ]}
  ];
  const root = document.querySelector('[data-booking-service]');
  if (!root) return;
  const footer = document.querySelector('.booking-footer');
  if (footer) {
    const source = document.createElement('a');
    source.href = 'booking-location-sources.txt'; source.textContent = 'Location data sources';
    footer.append(document.createTextNode(' · '),source);
  }
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const link = (text, href, cls, external = false) => {
    const el = make('a', cls, text);
    el.href = href;
    if (external) { el.target = '_blank'; el.rel = 'noopener noreferrer'; }
    return el;
  };
  const today = () => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  };
  const id = root.dataset.bookingService;
  if (id === 'hub') {
    const cards = document.querySelector('#booking-cards');
    services.forEach(service => {
      const card = make('article','booking-card');
      card.append(make('span','booking-icon',service.icon), make('h2','',service.title), make('p','',service.description),
        link('Open booking page →','booking-' + service.id + '.html','booking-button'));
      cards.append(card);
    });
    return;
  }
  const service = services.find(item => item.id === id);
  if (!service) return;
  const form = document.querySelector('#booking-form');
  const fields = document.querySelector('#booking-fields');
  const status = document.querySelector('#booking-status');
  const sessionStatus = document.querySelector('#booking-session-status');
  const submit = document.querySelector('#booking-submit');
  const providerList = document.querySelector('#booking-providers');
  const contactLabel = make('label','','Customer contact number');
  const contact = make('input');
  contact.name = 'customerMobile'; contact.type = 'tel'; contact.inputMode = 'numeric';
  contact.autocomplete = 'tel-national'; contact.pattern = '[6-9][0-9]{9}';
  contact.maxLength = 10; contact.required = true; contact.placeholder = '10-digit mobile number';
  contactLabel.append(contact); fields.append(contactLabel);
  service.fields.forEach(([name,label,type='text',options,optional]) => {
    const wrap = make('label','',label + (optional ? ' · optional' : ''));
    const input = make(type === 'select' ? 'select' : 'input');
    input.name = name;
    input.required = !optional;
    if (type === 'select') options.forEach(value => {
      const option = make('option','',value); option.value = value; input.append(option);
    });
    else {
      input.type = type;
      if (type === 'date') input.min = today();
      if (type === 'number') { input.min = '1'; input.max = '20'; input.value = '1'; input.step = '1'; }
      if (type === 'text') input.maxLength = 160;
    }
    wrap.append(input); fields.append(wrap);
    if (type === 'text' && ['from','to','area'].includes(name)) {
      window.PunjabBookingLocations?.attach(input,id);
    }
  });
  if (id === 'flight') {
    const trip = form.elements.trip;
    const details = form.elements.details;
    trip.addEventListener('change', () => { details.required = trip.value !== 'One way'; });
  }
  if (service.providers.length) service.providers.forEach(([name,url]) => {
    providerList.append(link('Open ' + name + ' ↗',url,'booking-button secondary',true));
  });
  else providerList.append(make('p','','No provider link is listed for this ticket type.'));
  let profile = null;
  let checking = false;
  const checkAccount = async () => {
    if (checking) return;
    checking = true;
    sessionStatus.textContent = 'Checking your website account…';
    try {
      if (!window.DeepCSCBackend) throw new Error('unavailable');
      await window.DeepCSCBackend.initialize();
      profile = window.DeepCSCBackend.getAccount() ? await window.DeepCSCBackend.getCustomerProfile() : null;
      if (profile && !contact.value) { contact.defaultValue = profile.mobile || ''; contact.value = contact.defaultValue; }
      sessionStatus.textContent = profile ? 'Your website profile is ready.' : 'Sign in or complete your customer profile on the website home page, then check again.';
    } catch {
      profile = null;
      sessionStatus.textContent = 'Account check is temporarily unavailable. Please try again.';
    } finally { checking = false; }
  };
  document.querySelector('#booking-check-account').addEventListener('click',checkAccount);
  checkAccount();
  form.addEventListener('submit',async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.classList.remove('error');
    const blank = [...form.querySelectorAll('input[type="text"][required]')].find(input => !input.value.trim());
    if (blank) {
      status.textContent = 'Please fill in the required booking details.';
      status.classList.add('error'); blank.focus(); return;
    }
    if (!profile) {
      await checkAccount();
      if (!profile) { status.textContent = 'Please sign in and complete your profile before saving a request.'; status.classList.add('error'); return; }
    }
    const data = new FormData(form);
    if (data.get('from') && data.get('to') && String(data.get('from')).trim().toLowerCase() === String(data.get('to')).trim().toLowerCase()) {
      status.textContent = 'Please enter different starting and ending locations.'; status.classList.add('error'); return;
    }
    const details = service.fields.map(([name,label]) => {
      const region = form.elements[name]?.dataset.locationDetail;
      return label + ': ' + String(data.get(name) || '').trim() + (region ? ' · ' + region : '');
    }).join('\n');
    submit.disabled = true;
    status.textContent = 'Saving your request…';
    try {
      const saved = await window.DeepCSCBackend.createApplication({
        name:profile.full_name, mobile:contact.value.trim(), email:'', service:service.title + ' booking assistance',
        notes:details + '\nAssistance fee: ₹50 per completed booking. Provider fare separate. Customer acknowledged the fee terms.',
        files:[], storeFiles:false
      });
      if (!saved || !saved.requestId) throw new Error('Request could not be saved.');
      Promise.resolve(window.DeepCSCBackend.notifyOwnerOfWebsiteRequest?.(saved.requestId)).catch(() => {});
      status.textContent = 'Request saved' + (saved.applicationNumber ? ' · ' + saved.applicationNumber : '') + '. Punjab CSC will review it. No ticket or payment has been confirmed.';
      form.reset();
    } catch (error) {
      status.textContent = error.message || 'The request could not be saved. Please try again.';
      status.classList.add('error');
    } finally { submit.disabled = false; }
  });
})();
