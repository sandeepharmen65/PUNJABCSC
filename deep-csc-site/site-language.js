(() => {
  const names = { en: 'English', pa: 'ਪੰਜਾਬੀ', hi: 'हिन्दी' };
  const labels = { en: 'Language', pa: 'ਭਾਸ਼ਾ', hi: 'भाषा' };
  const storageKey = 'punjab-csc-language';
  const translations = {
    'Home': ['ਘਰ', 'होम'], 'Services': ['ਸੇਵਾਵਾਂ', 'सेवाएँ'],
    'Customer Care': ['ਗਾਹਕ ਸੇਵਾ', 'ग्राहक सेवा'], 'Branches': ['ਸ਼ਾਖਾਵਾਂ', 'शाखाएँ'],
    'Punjab news': ['ਪੰਜਾਬ ਖ਼ਬਰਾਂ', 'पंजाब समाचार'], 'My account': ['ਮੇਰਾ ਖਾਤਾ', 'मेरा खाता'],
    'Contact': ['ਸੰਪਰਕ', 'संपर्क'], 'Documents': ['ਦਸਤਾਵੇਜ਼', 'दस्तावेज़'],
    'Home service': ['ਘਰ ਸੇਵਾ', 'घर सेवा'], 'Shop visit': ['ਦੁਕਾਨ ਮੁਲਾਕਾਤ', 'दुकान पर मुलाकात'],
    'Bookings': ['ਬੁਕਿੰਗ', 'बुकिंग'], 'Ticket & gas booking': ['ਟਿਕਟ ਅਤੇ ਗੈਸ ਬੁਕਿੰਗ', 'टिकट और गैस बुकिंग'],
    'Punjab-wide digital services': ['ਪੰਜਾਬ ਭਰ ਦੀਆਂ ਡਿਜੀਟਲ ਸੇਵਾਵਾਂ', 'पंजाब भर की डिजिटल सेवाएँ'],
    'Punjab-wide service areas.': ['ਪੰਜਾਬ ਭਰ ਦੇ ਸੇਵਾ ਖੇਤਰ', 'पंजाब भर के सेवा क्षेत्र'],
    'Branches & service coverage': ['ਸ਼ਾਖਾਵਾਂ ਅਤੇ ਸੇਵਾ ਖੇਤਰ', 'शाखाएँ और सेवा क्षेत्र'],
    'FIND YOUR AREA': ['ਆਪਣਾ ਇਲਾਕਾ ਲੱਭੋ', 'अपना क्षेत्र खोजें'],
    'Other Services': ['ਹੋਰ ਸੇਵਾਵਾਂ', 'अन्य सेवाएँ'],
    'Browse additional services and select one to see its document checklist.': ['ਹੋਰ ਸੇਵਾਵਾਂ ਵੇਖੋ ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਚੈੱਕਲਿਸਟ ਲਈ ਇੱਕ ਚੁਣੋ।', 'अन्य सेवाएँ देखें और दस्तावेज़ों की सूची के लिए एक चुनें।'],
    'Search other services': ['ਹੋਰ ਸੇਵਾਵਾਂ ਲੱਭੋ', 'अन्य सेवाएँ खोजें'],
    'Choose a service to open its own booking page. Request assistance from Punjab CSC or visit the provider directly.': ['ਬੁਕਿੰਗ ਪੇਜ ਖੋਲ੍ਹਣ ਲਈ ਸੇਵਾ ਚੁਣੋ। Punjab CSC ਤੋਂ ਮਦਦ ਲਵੋ ਜਾਂ ਸਿੱਧਾ ਪ੍ਰਦਾਤਾ ਕੋਲ ਜਾਓ।', 'बुकिंग पेज खोलने के लिए सेवा चुनें। Punjab CSC से सहायता लें या सीधे प्रदाता के पास जाएँ।'],
    'Policies & customer terms': ['ਨੀਤੀਆਂ ਅਤੇ ਗਾਹਕ ਦੀਆਂ ਸ਼ਰਤਾਂ', 'नीतियाँ और ग्राहक की शर्तें'],
    'Punjab News': ['ਪੰਜਾਬ ਖ਼ਬਰਾਂ', 'पंजाब समाचार'],
    'Search district or block': ['ਜ਼ਿਲ੍ਹਾ ਜਾਂ ਬਲਾਕ ਲੱਭੋ', 'ज़िला या ब्लॉक खोजें'],
    'District': ['ਜ਼ਿਲ੍ਹਾ', 'ज़िला'], 'Block': ['ਬਲਾਕ', 'ब्लॉक'],
    'Use my location once': ['ਮੇਰੀ ਲੋਕੇਸ਼ਨ ਇੱਕ ਵਾਰ ਵਰਤੋ', 'मेरी लोकेशन एक बार उपयोग करें'],
    'Physical branches': ['ਅਸਲ ਸ਼ਾਖਾਵਾਂ', 'भौतिक शाखाएँ'],
    'View checklist →': ['ਚੈੱਕਲਿਸਟ ਵੇਖੋ →', 'चेकलिस्ट देखें →'],
    'Train tickets': ['ਰੇਲ ਟਿਕਟਾਂ', 'ट्रेन टिकट'], 'Bus tickets': ['ਬੱਸ ਟਿਕਟਾਂ', 'बस टिकट'],
    'Flight tickets': ['ਹਵਾਈ ਟਿਕਟਾਂ', 'हवाई टिकट'], 'Gas cylinder booking': ['ਗੈਸ ਸਿਲੰਡਰ ਬੁਕਿੰਗ', 'गैस सिलेंडर बुकिंग'],
    'Rapido & ride booking': ['Rapido ਅਤੇ ਰਾਈਡ ਬੁਕਿੰਗ', 'Rapido और राइड बुकिंग'],
    'Other ticket booking': ['ਹੋਰ ਟਿਕਟ ਬੁਕਿੰਗ', 'अन्य टिकट बुकिंग'],
    'Booking request': ['ਬੁਕਿੰਗ ਬੇਨਤੀ', 'बुकिंग अनुरोध'],
    'Provider websites': ['ਪ੍ਰਦਾਤਾਵਾਂ ਦੀਆਂ ਵੈੱਬਸਾਈਟਾਂ', 'प्रदाता वेबसाइटें'],
    'Save booking request': ['ਬੁਕਿੰਗ ਬੇਨਤੀ ਸੇਵ ਕਰੋ', 'बुकिंग अनुरोध सहेजें'],
    'Check sign-in': ['ਲਾਗਇਨ ਜਾਂਚੋ', 'साइन इन जाँचें'],
    'Open booking page →': ['ਬੁਕਿੰਗ ਪੇਜ ਖੋਲ੍ਹੋ →', 'बुकिंग पेज खोलें →'],
    'From station': ['ਸ਼ੁਰੂਆਤੀ ਸਟੇਸ਼ਨ', 'प्रस्थान स्टेशन'], 'To station': ['ਮੰਜ਼ਿਲ ਸਟੇਸ਼ਨ', 'गंतव्य स्टेशन'],
    'From city': ['ਸ਼ੁਰੂਆਤੀ ਸ਼ਹਿਰ', 'प्रस्थान शहर'], 'To city': ['ਮੰਜ਼ਿਲ ਸ਼ਹਿਰ', 'गंतव्य शहर'],
    'Journey date': ['ਸਫ਼ਰ ਦੀ ਮਿਤੀ', 'यात्रा की तारीख'], 'Passengers': ['ਯਾਤਰੀ', 'यात्री'],
    'Travel class': ['ਸਫ਼ਰ ਦੀ ਸ਼੍ਰੇਣੀ', 'यात्रा श्रेणी'], 'Quota': ['ਕੋਟਾ', 'कोटा'],
    'Departure city or airport': ['ਰਵਾਨਗੀ ਦਾ ਸ਼ਹਿਰ ਜਾਂ ਹਵਾਈ ਅੱਡਾ', 'प्रस्थान शहर या हवाई अड्डा'],
    'Arrival city or airport': ['ਪਹੁੰਚਣ ਦਾ ਸ਼ਹਿਰ ਜਾਂ ਹਵਾਈ ਅੱਡਾ', 'आगमन शहर या हवाई अड्डा'],
    'Departure date': ['ਰਵਾਨਗੀ ਦੀ ਮਿਤੀ', 'प्रस्थान की तारीख'],
    'Gas provider': ['ਗੈਸ ਪ੍ਰਦਾਤਾ', 'गैस प्रदाता'], 'Request type': ['ਬੇਨਤੀ ਦੀ ਕਿਸਮ', 'अनुरोध का प्रकार'],
    'Town / village': ['ਸ਼ਹਿਰ / ਪਿੰਡ', 'शहर / गाँव'],
    'Pickup location': ['ਚੁੱਕਣ ਦੀ ਥਾਂ', 'पिकअप स्थान'], 'Drop-off location': ['ਛੱਡਣ ਦੀ ਥਾਂ', 'ड्रॉप स्थान'],
    'Preferred time': ['ਪਸੰਦੀਦਾ ਸਮਾਂ', 'पसंदीदा समय'], 'Travel date': ['ਸਫ਼ਰ ਦੀ ਮਿਤੀ', 'यात्रा की तारीख'],
    'Back': ['ਵਾਪਸ', 'वापस']
  };
  function translateStatic(lang) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.parentElement || node.parentElement.closest('script,style,textarea,select,.site-language')) continue;
      if (!node.__cscOriginal) {
        const key = node.textContent.trim();
        if (translations[key]) node.__cscOriginal = node.textContent;
      }
      if (node.__cscOriginal) nodes.push(node);
    }
    nodes.forEach(node => {
      const original = node.__cscOriginal;
      const pair = translations[original.trim()];
      node.textContent = lang === 'en' ? original : original.replace(original.trim(), pair[lang === 'pa' ? 0 : 1]);
    });
  }
  function init() {
    const header = document.querySelector('.topbar, .booking-header');
    if (!header) return;
    const select = document.querySelector('#language');
    const control = document.createElement('div');
    control.className = 'site-language';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'site-language-toggle';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'site-language-options');
    const options = document.createElement('div');
    options.id = 'site-language-options';
    options.className = 'site-language-options';
    options.hidden = true;
    const buttons = Object.entries(names).map(([code, name]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.lang = code;
      button.textContent = name;
      button.addEventListener('click', () => { setLanguage(code); close(); toggle.focus(); });
      options.append(button);
      return [code, button];
    });
    const close = () => { options.hidden = true; toggle.setAttribute('aria-expanded', 'false'); };
    toggle.addEventListener('click', () => {
      options.hidden = !options.hidden;
      toggle.setAttribute('aria-expanded', String(!options.hidden));
    });
    document.addEventListener('click', event => { if (!control.contains(event.target)) close(); });
    control.addEventListener('keydown', event => {
      if (event.key === 'Escape') { close(); toggle.focus(); }
    });
    control.append(toggle, options);
    if (select) { select.hidden = true; select.before(control); }
    else header.append(control);
    function setLanguage(code) {
      if (!Object.hasOwn(names, code)) code = 'en';
      document.documentElement.lang = code;
      if (select && (select.value !== code || code !== 'en')) {
        select.value = code;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
      if (!select) translateStatic(code);
      toggle.textContent = '🌐 ' + labels[code] + ' · ' + names[code] + ' ▾';
      buttons.forEach(([value, button]) => button.setAttribute('aria-pressed', String(value === code)));
      try { sessionStorage.setItem(storageKey, code); } catch {}
    }
    let saved = 'en';
    try { saved = sessionStorage.getItem(storageKey) || 'en'; } catch {}
    setLanguage(saved);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
