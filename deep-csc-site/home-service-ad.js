(() => {
  const copy = {
    en: {
      badge: 'Digital seva & e-governance support',
      title: 'Government certificates and online forms, all in one place',
      description: 'Punjab-wide help with certificates, identity services, applications and student support.',
      cta: 'Choose a service',
      fees: 'Review the checklist for the current total. Final charges are confirmed before payment.',
      groups: { certificates: 'Certificates', records: 'Birth, death and marriage', identity: 'PAN and voter ID', jobs: 'Government jobs', students: 'Scholarships and students', travel: 'Passport and driving licence' },
      choices: { caste: 'Caste certificate', residence: 'Residence certificate', income: 'Income certificate', ews: 'EWS certificate', birth: 'Birth certificate', death: 'Death certificate', marriage: 'Marriage certificate', pan: 'PAN card', voter: 'Voter card', job: 'Recruitment forms', scholarship: 'Scholarship forms', student: 'Admission help', passport: 'Passport', driving: 'Driving licence', learner: 'Learner licence' }
    },
    pa: {
      badge: 'ਡਿਜ਼ੀਟਲ ਸੇਵਾ ਅਤੇ ਈ-ਗਵਰਨੈਂਸ ਸਹਾਇਤਾ',
      title: 'ਸਰਕਾਰੀ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਆਨਲਾਈਨ ਫਾਰਮ — ਇੱਕੋ ਥਾਂ',
      description: 'ਪੰਜਾਬ ਭਰ ਵਿੱਚ ਸਰਟੀਫਿਕੇਟ, ਪਛਾਣ ਸੇਵਾਵਾਂ, ਅਰਜ਼ੀਆਂ ਅਤੇ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਸਹਾਇਤਾ।',
      cta: 'ਸੇਵਾ ਚੁਣੋ',
      fees: 'ਮੌਜੂਦਾ ਕੁੱਲ ਰਕਮ ਲਈ ਚੈਕਲਿਸਟ ਵੇਖੋ। ਭੁਗਤਾਨ ਤੋਂ ਪਹਿਲਾਂ ਅੰਤਿਮ ਫੀਸ ਦੀ ਪੁਸ਼ਟੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।',
      groups: { certificates: 'ਸਰਟੀਫਿਕੇਟ', records: 'ਜਨਮ, ਮੌਤ ਅਤੇ ਵਿਆਹ', identity: 'ਪੈਨ ਅਤੇ ਵੋਟਰ ਕਾਰਡ', jobs: 'ਸਰਕਾਰੀ ਨੌਕਰੀਆਂ', students: 'ਵਜ਼ੀਫ਼ੇ ਅਤੇ ਵਿਦਿਆਰਥੀ', travel: 'ਪਾਸਪੋਰਟ ਅਤੇ ਡਰਾਈਵਿੰਗ ਲਾਇਸੈਂਸ' },
      choices: { caste: 'ਜਾਤੀ ਸਰਟੀਫਿਕੇਟ', residence: 'ਰਿਹਾਇਸ਼ ਸਰਟੀਫਿਕੇਟ', income: 'ਆਮਦਨ ਸਰਟੀਫਿਕੇਟ', ews: 'EWS ਸਰਟੀਫਿਕੇਟ', birth: 'ਜਨਮ ਸਰਟੀਫਿਕੇਟ', death: 'ਮੌਤ ਸਰਟੀਫਿਕੇਟ', marriage: 'ਵਿਆਹ ਸਰਟੀਫਿਕੇਟ', pan: 'ਪੈਨ ਕਾਰਡ', voter: 'ਵੋਟਰ ਕਾਰਡ', job: 'ਭਰਤੀ ਫਾਰਮ', scholarship: 'ਵਜ਼ੀਫ਼ਾ ਫਾਰਮ', student: 'ਦਾਖ਼ਲਾ ਸਹਾਇਤਾ', passport: 'ਪਾਸਪੋਰਟ', driving: 'ਡਰਾਈਵਿੰਗ ਲਾਇਸੈਂਸ', learner: 'ਲਰਨਰ ਲਾਇਸੈਂਸ' }
    },
    hi: {
      badge: 'डिजिटल सेवा और ई-गवर्नेंस सहायता',
      title: 'सरकारी प्रमाणपत्र और ऑनलाइन फॉर्म — एक ही जगह',
      description: 'पंजाब भर में प्रमाणपत्र, पहचान सेवाओं, आवेदन और विद्यार्थियों के लिए सहायता।',
      cta: 'सेवा चुनें',
      fees: 'मौजूदा कुल राशि के लिए चेकलिस्ट देखें। भुगतान से पहले अंतिम शुल्क की पुष्टि की जाती है।',
      groups: { certificates: 'प्रमाणपत्र', records: 'जन्म, मृत्यु और विवाह', identity: 'पैन और वोटर कार्ड', jobs: 'सरकारी नौकरियां', students: 'छात्रवृत्ति और विद्यार्थी', travel: 'पासपोर्ट और ड्राइविंग लाइसेंस' },
      choices: { caste: 'जाति प्रमाणपत्र', residence: 'निवास प्रमाणपत्र', income: 'आय प्रमाणपत्र', ews: 'EWS प्रमाणपत्र', birth: 'जन्म प्रमाणपत्र', death: 'मृत्यु प्रमाणपत्र', marriage: 'विवाह प्रमाणपत्र', pan: 'पैन कार्ड', voter: 'वोटर कार्ड', job: 'भर्ती फॉर्म', scholarship: 'छात्रवृत्ति फॉर्म', student: 'प्रवेश सहायता', passport: 'पासपोर्ट', driving: 'ड्राइविंग लाइसेंस', learner: 'लर्नर लाइसेंस' }
    }
  };
  const groups = {
    certificates: [['caste', 'Caste Certificate'], ['residence', 'Resident Certificate'], ['income', 'Income Certificate'], ['ews', 'Income and Assets Certificate (EWS)']],
    records: [['birth', 'Birth Certificate (First Copy)'], ['death', 'Death Certificate (First Copy)'], ['marriage', 'Marriage Certificate']],
    identity: [['pan', 'PAN Card'], ['voter', 'Voter Card (New / Correction)']],
    jobs: [['job', 'Government Job Forms (SSC / UPSC / PSSSB)']],
    students: [['scholarship', 'School / College Admission & Scholarship'], ['student', 'Scholarship & Student']],
    travel: [['passport', 'Passport (36 Pages)'], ['driving', 'Driving Licence'], ['learner', 'Learning Driving Licence']]
  };

  document.addEventListener('DOMContentLoaded', () => {
    const panel = document.querySelector('#home-service-ad');
    const siteLanguage = document.querySelector('#language');
    if (!panel) return;
    const safeLanguage = (value) => Object.hasOwn(copy, value) ? value : 'en';
    const render = (requestedLanguage) => {
      const language = safeLanguage(requestedLanguage);
      const text = copy[language];
      panel.querySelector('[data-ad-badge]').textContent = text.badge;
      panel.querySelector('[data-ad-title]').textContent = text.title;
      panel.querySelector('[data-ad-description]').textContent = text.description;
      panel.querySelector('[data-ad-cta]').setAttribute('aria-label', text.cta);
      panel.querySelector('[data-ad-cta]').firstChild.textContent = `${text.cta} `;
      panel.querySelector('[data-ad-fee-note]').textContent = text.fees;
      panel.querySelectorAll('[data-ad-group]').forEach((heading) => { heading.textContent = text.groups[heading.dataset.adGroup]; });
      panel.querySelectorAll('[data-ad-options]').forEach((container) => {
        const items = groups[container.dataset.adOptions] || [];
        const fragment = document.createDocumentFragment();
        for (const [labelKey, service] of items) {
          const button = document.createElement('button');
          button.type = 'button';
          button.dataset.adService = service;
          button.textContent = text.choices[labelKey];
          fragment.append(button);
        }
        container.replaceChildren(fragment);
      });
      panel.querySelectorAll('[data-ad-language]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.adLanguage === language));
      });
    };

    panel.addEventListener('click', (event) => {
      const languageButton = event.target.closest('[data-ad-language]');
      if (languageButton) {
        if (siteLanguage && siteLanguage.value !== languageButton.dataset.adLanguage) {
          siteLanguage.value = languageButton.dataset.adLanguage;
          siteLanguage.dispatchEvent(new Event('change', { bubbles: true }));
        }
        render(languageButton.dataset.adLanguage);
        return;
      }
      const serviceButton = event.target.closest('[data-ad-service]');
      if (!serviceButton) return;
      const title = serviceButton.dataset.adService;
      const available = window.PunjabCSCGuide?.services?.().some((item) => item.name === title);
      if (!available) {
        window.dispatchEvent(new CustomEvent('punjab-open-service', { detail: title }));
        return;
      }
      window.dispatchEvent(new CustomEvent('punjab-open-service', { detail: title }));
    });

    siteLanguage?.addEventListener('change', () => render(siteLanguage.value));
    render(siteLanguage?.value || 'en');
  });
})();
