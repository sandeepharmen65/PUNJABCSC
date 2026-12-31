(() => {
  const launch = document.querySelector('#csc-chat-launch');
  const panel = document.querySelector('#csc-chat-panel');
  const messages = document.querySelector('#csc-chat-messages');
  const quick = document.querySelector('#csc-chat-quick');
  const form = document.querySelector('#csc-chat-form');
  const input = document.querySelector('#csc-chat-input');
  const language = document.querySelector('#language');
  if (!launch || !panel || !messages || !quick || !form || !input) return;
  const cookieBanner = document.querySelector('#cookie-banner');
  const widget = launch.closest('.csc-chat-widget');
  const updateCookieOffset = () => {
    const height = cookieBanner && !cookieBanner.hidden ? Math.ceil(cookieBanner.getBoundingClientRect().height) : 0;
    widget?.style.setProperty('--csc-cookie-height', `${height}px`);
  };
  updateCookieOffset();
  if (cookieBanner && widget) {
    new MutationObserver(updateCookieOffset).observe(cookieBanner, { attributes: true, attributeFilter: ['hidden'] });
    window.addEventListener('resize', updateCookieOffset, { passive: true });
  }

  const copy = {
    en: {
      subtitle: 'Website guide · mood to emoji', placeholder: 'Ask a question or share how you feel…', send: 'Send message', clear: 'Clear chat',
      privacy: 'Public service guidance only. Chat and mood matching stay on this page and are not saved or sent to WhatsApp. Never share OTPs or ID numbers.',
      greeting: 'Hi! I’m Punjab. I can guide you around this website and turn feeling words into emojis. I cannot see your account or files.',
      emotionQuestion: 'Help me turn a feeling into emojis.',
      emotionHelp: 'Tell me how you feel in a few words, like “I’m happy,” “I feel worried,” or “I’m tired,” and I’ll match it with emojis.',
      emotions: {
        love: 'That sounds like love or affection: 🥰❤️',
        anxious: 'It sounds like you may be feeling worried or tense: 😟🫶',
        angry: 'It sounds like you’re feeling frustrated: 😤🔥',
        sad: 'It sounds like you’re feeling low: 😔💙',
        tired: 'It sounds like you’re feeling tired: 😴☕',
        happy: 'It sounds like a happy moment: 😊✨'
      },
      sensitive: 'For your safety, I did not display that message. Please do not enter Aadhaar/PAN numbers, passwords, OTPs or private document details here.',
      service: 'Browse the A–Z services, select one, and read its checklist before submitting a private request. Official requirements and final fees are confirmed before work starts.',
      fees: 'The website shows service estimates where available. Government portal charges can change, so Punjab CSC confirms the current official fee and service charge before paid work begins.',
      home: 'Doorstep visits are available only in the Sangrur area, Budhlada and Moonak. Choose your area and share the full address in the website form. Punjab CSC will verify the address and confirm the requested time before the visit.',
      account: 'Sign in or create your customer account from Login / Register. After sign-in, open My account to edit your profile, track requests and manage your own documents.',
      password: 'Use Forgot password on the sign-in screen. A reset link can be sent only to a verified recovery email on the account. Never share your password or reset link in chat.',
      news: 'Open Punjab News for links to government recruitment, scholarship and scheme notices. Check the issuing department’s page for current eligibility and last dates.',
      privacyAnswer: 'All forms, account details and uploaded documents stay on this website. The owner receives generic alerts only; customer information and files are never sent to WhatsApp.',
      contact: 'Punjab CSC is in Sangrur, Punjab. For general questions, use the Customer Care section. Keep applications, documents and personal details on this website.',
      fallback: 'I can help with services, checklists, fee estimates, home visits, Punjab notices and account basics. Do not share OTPs, passwords or identity numbers. For a private account issue, sign in or contact Punjab CSC.',
      quick: [['Find a service', 'service'], ['Home visit', 'home'], ['Fees', 'fees'], ['My account', 'account'], ['Mood → emoji', 'emotion']],
      actions: { documents: 'Browse services', home: 'Request a home visit', account: 'Open My account', news: 'Open Punjab News' }
    },
    pa: {
      subtitle: 'ਵੈੱਬਸਾਈਟ ਗਾਈਡ · ਭਾਵਨਾ ਤੋਂ emoji', placeholder: 'ਸਵਾਲ ਪੁੱਛੋ ਜਾਂ ਆਪਣਾ ਹਾਲ ਦੱਸੋ…', send: 'ਸੁਨੇਹਾ ਭੇਜੋ', clear: 'ਚੈਟ ਸਾਫ਼ ਕਰੋ',
      privacy: 'ਜਨਤਕ ਸੇਵਾ ਜਾਣਕਾਰੀ। ਚੈਟ ਅਤੇ ਭਾਵਨਾ ਦੀ ਪਛਾਣ ਇਸੇ ਪੇਜ ਉੱਤੇ ਹੁੰਦੀ ਹੈ; ਸੇਵ ਜਾਂ WhatsApp ਤੇ ਨਹੀਂ ਭੇਜੀ ਜਾਂਦੀ। OTP ਜਾਂ ID ਨੰਬਰ ਨਾ ਲਿਖੋ।',
      greeting: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਪੰਜਾਬ ਹਾਂ। ਮੈਂ ਵੈੱਬਸਾਈਟ ਵਰਤਣ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ ਅਤੇ ਤੁਹਾਡੀ ਭਾਵਨਾ ਲਈ emoji ਦੱਸ ਸਕਦਾ ਹਾਂ। ਮੈਨੂੰ ਤੁਹਾਡਾ ਖਾਤਾ ਜਾਂ ਫਾਈਲਾਂ ਨਹੀਂ ਦਿਖਦੀਆਂ।',
      emotionQuestion: 'ਮੇਰੀ ਭਾਵਨਾ ਲਈ emoji ਦੱਸੋ।',
      emotionHelp: 'ਕੁਝ ਸ਼ਬਦਾਂ ਵਿੱਚ ਦੱਸੋ ਕਿ ਕਿਵੇਂ ਮਹਿਸੂਸ ਕਰਦੇ ਹੋ—ਜਿਵੇਂ “ਮੈਂ ਖੁਸ਼ ਹਾਂ”, “ਮਨ ਉਦਾਸ ਹੈ” ਜਾਂ “ਮੈਂ ਥੱਕਿਆ ਹਾਂ”; ਮੈਂ ਉਸ ਲਈ emoji ਦੱਸਾਂਗਾ।',
      emotions: {
        love: 'ਤੁਹਾਡੇ ਸ਼ਬਦਾਂ ਤੋਂ ਪਿਆਰ ਜਾਂ ਲਗਾਵ ਲੱਗਦਾ ਹੈ: 🥰❤️',
        anxious: 'ਤੁਸੀਂ ਸ਼ਾਇਦ ਚਿੰਤਾ ਜਾਂ ਤਣਾਅ ਮਹਿਸੂਸ ਕਰ ਰਹੇ ਹੋ: 😟🫶',
        angry: 'ਤੁਹਾਨੂੰ ਸ਼ਾਇਦ ਗੁੱਸਾ ਜਾਂ ਖਿਝ ਮਹਿਸੂਸ ਹੋ ਰਹੀ ਹੈ: 😤🔥',
        sad: 'ਤੁਹਾਡਾ ਮਨ ਸ਼ਾਇਦ ਉਦਾਸ ਹੈ: 😔💙',
        tired: 'ਲੱਗਦਾ ਹੈ ਤੁਸੀਂ ਥੱਕੇ ਹੋਏ ਹੋ: 😴☕',
        happy: 'ਲੱਗਦਾ ਹੈ ਇਹ ਖੁਸ਼ੀ ਦਾ ਪਲ ਹੈ: 😊✨'
      },
      sensitive: 'ਤੁਹਾਡੀ ਸੁਰੱਖਿਆ ਲਈ ਇਹ ਸੁਨੇਹਾ ਨਹੀਂ ਦਿਖਾਇਆ। ਇੱਥੇ ਆਧਾਰ/PAN ਨੰਬਰ, ਪਾਸਵਰਡ, OTP ਜਾਂ ਨਿੱਜੀ ਦਸਤਾਵੇਜ਼ ਦੀ ਜਾਣਕਾਰੀ ਨਾ ਲਿਖੋ।',
      service: 'A–Z ਸੇਵਾਵਾਂ ਵੇਖੋ, ਸੇਵਾ ਚੁਣੋ ਅਤੇ ਨਿੱਜੀ ਬੇਨਤੀ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਚੈੱਕਲਿਸਟ ਪੜ੍ਹੋ। ਸਰਕਾਰੀ ਲੋੜਾਂ ਅਤੇ ਅੰਤਿਮ ਫੀਸ ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਪੱਕੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।',
      fees: 'ਜਿੱਥੇ ਉਪਲਬਧ ਹੋਵੇ, ਵੈੱਬਸਾਈਟ ਸੇਵਾ ਦਾ ਅੰਦਾਜ਼ਾ ਦਿਖਾਉਂਦੀ ਹੈ। ਸਰਕਾਰੀ ਪੋਰਟਲ ਫੀਸ ਬਦਲ ਸਕਦੀ ਹੈ; ਭੁਗਤਾਨ ਤੋਂ ਪਹਿਲਾਂ ਮੌਜੂਦਾ ਫੀਸ ਦੱਸੀ ਜਾਵੇਗੀ।',
      home: 'ਘਰ ਆਉਣ ਦੀ ਸੇਵਾ ਸਿਰਫ਼ ਸੰਗਰੂਰ ਇਲਾਕੇ, ਬੁਢਲਾਡਾ ਅਤੇ ਮੂਨਕ ਵਿੱਚ ਹੈ। ਵੈੱਬਸਾਈਟ ਫਾਰਮ ਵਿੱਚ ਇਲਾਕਾ ਅਤੇ ਪੂਰਾ ਪਤਾ ਦਿਓ। Punjab CSC ਪਤੇ ਦੀ ਜਾਂਚ ਕਰਕੇ ਮੁਲਾਕਾਤ ਦਾ ਸਮਾਂ ਪੱਕਾ ਕਰੇਗਾ।',
      account: 'Login / Register ਰਾਹੀਂ ਗਾਹਕ ਖਾਤਾ ਖੋਲ੍ਹੋ। ਲਾਗਇਨ ਤੋਂ ਬਾਅਦ My account ਵਿੱਚ ਆਪਣੀ ਪ੍ਰੋਫ਼ਾਈਲ, ਬੇਨਤੀਆਂ ਅਤੇ ਆਪਣੇ ਦਸਤਾਵੇਜ਼ ਸੰਭਾਲੋ।',
      password: 'ਲਾਗਇਨ ਪੇਜ ਤੇ Forgot password ਵਰਤੋ। ਰੀਸੈੱਟ ਲਿੰਕ ਸਿਰਫ਼ ਖਾਤੇ ਦੀ verified recovery email ਤੇ ਆ ਸਕਦਾ ਹੈ। ਆਪਣਾ ਪਾਸਵਰਡ ਜਾਂ ਲਿੰਕ ਚੈਟ ਵਿੱਚ ਨਾ ਭੇਜੋ।',
      news: 'Punjab News ਵਿੱਚ ਸਰਕਾਰੀ ਭਰਤੀ, ਸਕਾਲਰਸ਼ਿਪ ਅਤੇ ਸਕੀਮਾਂ ਦੇ ਲਿੰਕ ਵੇਖੋ। ਆਖ਼ਰੀ ਮਿਤੀ ਅਤੇ ਯੋਗਤਾ ਜਾਰੀ ਕਰਨ ਵਾਲੇ ਵਿਭਾਗ ਤੋਂ ਜਾਂਚੋ।',
      privacyAnswer: 'ਤੁਹਾਡੇ ਫਾਰਮ, ਖਾਤੇ ਦੀ ਜਾਣਕਾਰੀ ਅਤੇ ਅੱਪਲੋਡ ਕੀਤੀਆਂ ਫਾਈਲਾਂ ਇਸ ਵੈੱਬਸਾਈਟ ਤੇ ਹੀ ਰਹਿੰਦੀਆਂ ਹਨ। ਮਾਲਕ ਨੂੰ ਸਿਰਫ਼ ਆਮ ਅਲਰਟ ਮਿਲਦਾ ਹੈ; ਗਾਹਕ ਦੀ ਜਾਣਕਾਰੀ ਜਾਂ ਫਾਈਲਾਂ WhatsApp ਤੇ ਨਹੀਂ ਭੇਜੀਆਂ ਜਾਂਦੀਆਂ।',
      contact: 'Punjab CSC ਸੰਗਰੂਰ, ਪੰਜਾਬ ਵਿੱਚ ਹੈ। ਆਮ ਪੁੱਛਗਿੱਛ ਲਈ Customer Care ਭਾਗ ਵਰਤੋ। ਅਰਜ਼ੀਆਂ, ਦਸਤਾਵੇਜ਼ ਅਤੇ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਇਸ ਵੈੱਬਸਾਈਟ ਤੇ ਹੀ ਰੱਖੋ।',
      fallback: 'ਮੈਂ ਸੇਵਾਵਾਂ, ਚੈੱਕਲਿਸਟ, ਫੀਸ ਅੰਦਾਜ਼ੇ, ਘਰ ਸੇਵਾ, ਪੰਜਾਬ ਨੋਟਿਸ ਅਤੇ ਖਾਤੇ ਬਾਰੇ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ। OTP, ਪਾਸਵਰਡ ਜਾਂ ID ਨੰਬਰ ਨਾ ਲਿਖੋ। ਨਿੱਜੀ ਖਾਤੇ ਦੀ ਮਦਦ ਲਈ ਲਾਗਇਨ ਕਰੋ ਜਾਂ Punjab CSC ਨਾਲ ਸੰਪਰਕ ਕਰੋ।',
      quick: [['ਸੇਵਾ ਲੱਭੋ', 'service'], ['ਘਰ ਸੇਵਾ', 'home'], ['ਫੀਸ', 'fees'], ['ਮੇਰਾ ਖਾਤਾ', 'account'], ['ਭਾਵਨਾ → emoji', 'emotion']],
      actions: { documents: 'ਸੇਵਾਵਾਂ ਵੇਖੋ', home: 'ਘਰ ਸੇਵਾ ਮੰਗੋ', account: 'ਮੇਰਾ ਖਾਤਾ ਖੋਲ੍ਹੋ', news: 'ਪੰਜਾਬ ਨਿਊਜ਼' }
    },
    hi: {
      subtitle: 'वेबसाइट गाइड · भावना से emoji', placeholder: 'सवाल पूछें या अपना हाल बताएं…', send: 'संदेश भेजें', clear: 'चैट साफ़ करें',
      privacy: 'सार्वजनिक सेवा जानकारी। चैट और भावना पहचान इसी पेज पर रहती है; सेव या WhatsApp पर नहीं भेजी जाती। OTP या ID नंबर न लिखें।',
      greeting: 'नमस्ते! मैं पंजाब हूँ। मैं वेबसाइट इस्तेमाल करने में मदद कर सकता हूँ और आपके महसूस किए भाव को emoji में बता सकता हूँ। मुझे आपका खाता या फ़ाइलें नहीं दिखतीं।',
      emotionQuestion: 'मेरी भावना के लिए emoji बताओ।',
      emotionHelp: 'कुछ शब्दों में बताएं कि आप कैसा महसूस कर रहे हैं—जैसे “मैं खुश हूँ”, “मैं परेशान हूँ” या “मैं थका हूँ”; मैं उससे मेल खाते emoji बताऊँगा।',
      emotions: {
        love: 'आपके शब्दों से प्यार या अपनापन लग रहा है: 🥰❤️',
        anxious: 'लगता है आप शायद चिंतित या तनाव में हैं: 😟🫶',
        angry: 'लगता है आप झुंझलाहट महसूस कर रहे हैं: 😤🔥',
        sad: 'लगता है आपका मन उदास है: 😔💙',
        tired: 'लगता है आप थके हुए हैं: 😴☕',
        happy: 'लगता है यह खुशी का पल है: 😊✨'
      },
      sensitive: 'आपकी सुरक्षा के लिए यह संदेश नहीं दिखाया। यहाँ आधार/PAN नंबर, पासवर्ड, OTP या निजी दस्तावेज़ की जानकारी न लिखें।',
      service: 'A–Z सेवाएँ देखें, सेवा चुनें और निजी अनुरोध भेजने से पहले चेकलिस्ट पढ़ें। सरकारी आवश्यकताएँ और अंतिम शुल्क काम शुरू होने से पहले पक्के किए जाते हैं।',
      fees: 'जहाँ उपलब्ध हो, वेबसाइट सेवा का अनुमान दिखाती है। सरकारी पोर्टल शुल्क बदल सकता है; भुगतान से पहले मौजूदा शुल्क बताया जाएगा।',
      home: 'होम विज़िट केवल संगरूर क्षेत्र, बुढलाडा और मूनक में उपलब्ध है। वेबसाइट फ़ॉर्म में क्षेत्र और पूरा पता दें। Punjab CSC पते की जाँच करके आने का समय पक्का करेगा।',
      account: 'Login / Register से ग्राहक खाता बनाएँ। लॉगिन के बाद My account में अपनी प्रोफ़ाइल, अनुरोध और अपने दस्तावेज़ प्रबंधित करें।',
      password: 'साइन-इन पेज पर Forgot password चुनें। रीसेट लिंक केवल खाते के verified recovery email पर भेजा जा सकता है। पासवर्ड या लिंक चैट में न दें।',
      news: 'Punjab News में सरकारी भर्ती, छात्रवृत्ति और योजनाओं के लिंक देखें। अंतिम तारीख और पात्रता जारी करने वाले विभाग से जाँचें।',
      privacyAnswer: 'आपके फॉर्म, खाते की जानकारी और अपलोड की गई फाइलें इसी वेबसाइट पर रहती हैं। मालिक को केवल सामान्य अलर्ट मिलता है; ग्राहक की जानकारी या फाइलें WhatsApp पर नहीं भेजी जातीं।',
      contact: 'Punjab CSC संगरूर, पंजाब में है। सामान्य सवालों के लिए Customer Care देखें। आवेदन, दस्तावेज़ और निजी जानकारी इसी वेबसाइट पर रखें।',
      fallback: 'मैं सेवाओं, चेकलिस्ट, शुल्क अनुमान, होम विज़िट, पंजाब नोटिस और खाते की जानकारी दे सकता हूँ। OTP, पासवर्ड या ID नंबर न लिखें। निजी खाते की मदद के लिए लॉगिन करें या Punjab CSC से संपर्क करें।',
      quick: [['सेवा खोजें', 'service'], ['होम विज़िट', 'home'], ['शुल्क', 'fees'], ['मेरा खाता', 'account'], ['भावना → emoji', 'emotion']],
      actions: { documents: 'सेवाएँ देखें', home: 'होम विज़िट अनुरोध', account: 'My account खोलें', news: 'Punjab News खोलें' }
    }
  };

  let greeted = false;
  const currentCopy = () => copy[language?.value] || copy.en;
  const addMessage = (text, role, action) => {
    const row = document.createElement('article');
    row.className = `csc-chat-message ${role === 'user' ? 'is-user' : 'is-bot'}`;
    const bubble = document.createElement('p');
    bubble.textContent = text;
    row.append(bubble);
    if (action) {
      const button = document.createElement('button');
      button.className = 'csc-chat-action';
      button.type = 'button';
      button.textContent = currentCopy().actions[action];
      button.addEventListener('click', () => {
        panel.hidden = true;
        launch.setAttribute('aria-expanded', 'false');
        if (action === 'account') document.querySelector('#account-open')?.click();

        else document.querySelector(action === 'documents' ? '#documents' : action === 'home' ? '#booking' : '#opportunities')?.scrollIntoView({ behavior: 'smooth' });
      });
      row.append(button);
    }
    messages.append(row);
    messages.scrollTop = messages.scrollHeight;
  };
  const greet = () => addMessage(currentCopy().greeting, 'bot');
  const isSensitive = (text) => /\b\d{12}\b/.test(text)
    || /\b[A-Z]{5}[0-9]{4}[A-Z]\b/i.test(text)
    || /\b(?:otp|one.time.password|password|aadhaar|aadhar|pan card|account number)\b.{0,50}\b[\w@#*+-]{3,}/i.test(text);
  const detectEmotion = (value) => {
    const text = String(value || '').normalize('NFC').toLocaleLowerCase();
    const hasAny = (words) => words.some((word) => text.includes(word));
    if (hasAny(['love', 'loved', 'pyaar', 'pyar', 'ishq', 'ਪਿਆਰ', 'ਮੁਹੱਬਤ', 'प्यार', 'इश्क'])) return 'love';
    if (hasAny(['not happy', 'not okay', 'feel bad', 'feeling bad', 'ਦਿਲ ਉਦਾਸ', 'ਖੁਸ਼ ਨਹੀਂ', 'खुश नहीं'])) return 'sad';
    if (hasAny(['stressed', 'stress', 'anxious', 'anxiety', 'worried', 'worry', 'nervous', 'overwhelmed', 'pressure', 'tension', 'ghabra', 'chinta', 'ਚਿੰਤਾ', 'ਘਬਰਾਹਟ', 'ਟੈਨਸ਼ਨ', 'ਤਣਾਅ', 'तनाव', 'घबराहट', 'चिंता'])) return 'anxious';
    if (hasAny(['angry', 'mad', 'frustrated', 'annoyed', 'gussa', 'ਗੁੱਸਾ', 'ਗੁੱਸੇ', 'ਨਾਰਾਜ਼', 'चिढ़', 'गुस्सा', 'नाराज़'])) return 'angry';
    if (hasAny(['sad', 'unhappy', 'lonely', 'upset', 'feeling low', 'dukhi', 'udaas', 'udas', 'akela', 'ਦੁਖੀ', 'ਉਦਾਸ', 'ਇਕੱਲਾ', 'ਖਰਾਬ ਮਹਿਸੂਸ', 'दुखी', 'उदास', 'अकेला'])) return 'sad';
    if (hasAny(['tired', 'exhausted', 'sleepy', 'thak', 'thakk', 'ਥੱਕ', 'थक', 'नींद'])) return 'tired';
    if (hasAny(['happy', 'happiness', 'joy', 'excited', 'great', 'relieved', 'hopeful', 'proud', 'grateful', 'feel good', 'khush', 'khushi', 'changa', 'changey', 'vadhiya', 'vadiya', 'ਖੁਸ਼', 'ਖੁਸ਼', 'ਖੁਸ਼ੀ', 'ਵਧੀਆ', 'ਚੰਗਾ', 'ਬਹੁਤ ਵਧੀਆ', 'खुश', 'खुशी', 'बढ़िया', 'अच्छा', 'उत्साहित', 'राहत', 'मस्त'])) return 'happy';
    return null;
  };
  const emojiReply = (question) => {
    const mood = detectEmotion(question);
    if (mood) return currentCopy().emotions[mood];
    if (/\b(emoji|emojis|emotion|feeling|feelings|mood|bhavna|jazbaat|ehsaas)\b|ਭਾਵਨਾ|ਜਜ਼ਬਾਤ|ਮੂਡ|ਹਾਲਾਤ|भावना|जज़्बात|अहसास|मूड/i.test(question)) return currentCopy().emotionHelp;
    return null;
  };
  const answer = (question) => {
    const text = question.toLocaleLowerCase();
    const emoji = emojiReply(question);
    if (emoji) return { text: emoji };
    if (/\b(password|forgot|reset|login|log in|sign in|account|profile|track|application number)\b|ਪਾਸਵਰਡ|ਖਾਤਾ|लॉगिन|पासवर्ड|खाता/.test(text)) {
      return { text: /forgot|reset|ਪਾਸਵਰਡ|पासवर्ड/.test(text) ? currentCopy().password : currentCopy().account, action: 'account' };
    }
    if (/\b(fee|fees|price|cost|payment|charge|paise|rate)\b|ਫੀਸ|ਕਿੰਨੇ|ਕੀਮਤ|शुल्क|कीमत|पैसे/.test(text)) return { text: currentCopy().fees };
    if (/\b(home|visit|house|distance|km|kilomet|ghar|ਘਰ|ਘਰੇ|ਕਿਲੋਮੀਟਰ|घर|किलोमीटर|भेंट)\b/.test(text)) return { text: currentCopy().home, action: 'home' };
    if (/\b(job|recruit|scholarship|scheme|news|vacancy|last date|deadline)\b|ਨੌਕਰੀ|ਭਰਤੀ|ਸਕਾਲਰਸ਼ਿਪ|ਯੋਜਨਾ|ਨਿਊਜ਼|नौकरी|भर्ती|छात्रवृत्ति|योजना/.test(text)) return { text: currentCopy().news, action: 'news' };
    if (/\b(privacy|secure|security|data|whatsapp|documents private)\b|ਪਰਾਈਵੇਸੀ|ਨਿੱਜੀ|ਸੁਰੱਖਿਆ|ਡਾਟਾ|ਦਸਤਾਵੇਜ਼|गोपनीयता|निजी|सुरक्षा|डेटा|दस्तावेज/.test(text)) return { text: currentCopy().privacyAnswer };
    if (/\b(contact|phone|number|whatsapp|call|help)\b|ਸੰਪਰਕ|ਫੋਨ|ਮਦਦ|ਸਹਾਇਤਾ|संपर्क|फोन|मदद|सहायता/.test(text)) return { text: currentCopy().contact };
    if (/\b(service|document|certificate|apply|application|upload|checklist|paper|required|proof)\b|ਸੇਵਾ|ਸਰਟੀਫਿਕੇਟ|ਅਪਲਾਈ|ਦਸਤਾਵੇਜ਼|ਕਾਗਜ਼|ਕਾਗਜ਼|ਲੋੜੀਂਦੇ|सेवा|प्रमाणपत्र|आवेदन|दस्तावेज|कागज़|ज़रूरी/.test(text)) return { text: currentCopy().service, action: 'documents' };
    if (/\b(hi|hello|hey|sat sri akal|namaste)\b|ਸਤ ਸ੍ਰੀ ਅਕਾਲ|ਨਮਸਤੇ|नमस्ते/.test(text)) return { text: currentCopy().greeting };
    return { text: currentCopy().fallback };
  };
  const replyTo = (question) => {
    if (isSensitive(question)) {
      addMessage(currentCopy().sensitive, 'bot');
      return;
    }
    addMessage(question, 'user');
    const result = answer(question);
    addMessage(result.text, 'bot', result.action);
  };
  const renderQuick = () => {
    quick.replaceChildren();
    currentCopy().quick.forEach(([label, intent]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.dataset.intent = intent;
      button.addEventListener('click', () => {
        if (intent === 'emotion') {
          addMessage(currentCopy().emotionQuestion, 'user');
          addMessage(currentCopy().emotionHelp, 'bot');
          input.focus();
          return;
        }
        replyTo(intent);
      });
      quick.append(button);
    });
  };
  const renderLanguage = () => {
    const content = currentCopy();
    document.querySelector('#csc-chat-subtitle').textContent = content.subtitle;
    document.querySelector('#csc-chat-privacy').textContent = content.privacy;
    input.placeholder = content.placeholder;
    document.querySelector('#csc-chat-send').setAttribute('aria-label', content.send);
    document.querySelector('#csc-chat-clear').setAttribute('aria-label', content.clear);
    renderQuick();
  };
  const close = () => {
    panel.hidden = true;
    launch.setAttribute('aria-expanded', 'false');
    launch.focus();
  };

  launch.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    launch.setAttribute('aria-expanded', String(!panel.hidden));
    if (!greeted && !panel.hidden) {
      greet();
      greeted = true;
    }
    if (!panel.hidden) input.focus();
  });
  document.querySelector('#csc-chat-close').addEventListener('click', close);
  document.querySelector('#csc-chat-clear').addEventListener('click', () => {
    messages.replaceChildren();
    greet();
  });
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = String(input.value || '').trim().slice(0, 500);
    if (!question) return;
    input.value = '';
    replyTo(question);
  });
  language?.addEventListener('change', renderLanguage);
  renderLanguage();
})();
