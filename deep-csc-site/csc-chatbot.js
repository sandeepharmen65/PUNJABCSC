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
  const siteHeader = document.querySelector('.topbar');
  let layoutFrame = 0;
  const updatePanelBounds = () => {
    layoutFrame = 0;
    if (!widget || panel.hidden) return;
    const headerBottom = Math.max(0, siteHeader?.getBoundingClientRect().bottom || 0);
    widget.style.setProperty('--csc-chat-top', Math.ceil(headerBottom + 10) + 'px');
  };
  const schedulePanelBounds = () => {
    if (!panel.hidden && !layoutFrame) layoutFrame = window.requestAnimationFrame(updatePanelBounds);
  };
  window.addEventListener('resize', schedulePanelBounds, { passive: true });
  window.addEventListener('scroll', schedulePanelBounds, { passive: true });
  if (siteHeader && 'ResizeObserver' in window) new ResizeObserver(schedulePanelBounds).observe(siteHeader);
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
      subtitle: 'Website guide · mood to emoji', placeholder: 'Ask a question or share how you feel…', send: 'Send message', clear: 'Clear chat', thinking: 'Thinking…',
      aiError: 'I could not get an AI reply right now. Please try again in a moment.',
      privacy: 'This guide answers on your device. Chat is not sent to OpenAI or WhatsApp and is not saved by this website. Do not enter passwords, OTPs, ID numbers or private documents.',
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
      quickQuestions: { service: 'How do I find a service and check its document checklist?', home: 'How can I request a doorstep visit?', fees: 'Where can I check the current service fee and payment details?', account: 'How do I sign in and manage my customer account?' },
      actions: { documents: 'Browse services', home: 'Request a home visit', account: 'Open My account', news: 'Open Punjab News' }
    },
    pa: {
      subtitle: 'ਵੈੱਬਸਾਈਟ ਗਾਈਡ · ਭਾਵਨਾ ਤੋਂ emoji', placeholder: 'ਸਵਾਲ ਪੁੱਛੋ ਜਾਂ ਆਪਣਾ ਹਾਲ ਦੱਸੋ…', send: 'ਸੁਨੇਹਾ ਭੇਜੋ', clear: 'ਚੈਟ ਸਾਫ਼ ਕਰੋ', thinking: 'ਜਵਾਬ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ…',
      aiError: 'ਇਸ ਵੇਲੇ AI ਜਵਾਬ ਨਹੀਂ ਮਿਲਿਆ। ਕੁਝ ਦੇਰ ਬਾਅਦ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      privacy: 'ਇਹ ਗਾਈਡ ਤੁਹਾਡੀ ਡਿਵਾਈਸ ਤੇ ਜਵਾਬ ਦਿੰਦੀ ਹੈ। ਚੈਟ OpenAI ਜਾਂ WhatsApp ਨੂੰ ਨਹੀਂ ਭੇਜੀ ਜਾਂਦੀ ਅਤੇ ਵੈੱਬਸਾਈਟ ਇਸ ਨੂੰ ਸੇਵ ਨਹੀਂ ਕਰਦੀ। ਪਾਸਵਰਡ, OTP ਜਾਂ ਨਿੱਜੀ ਦਸਤਾਵੇਜ਼ ਨਾ ਲਿਖੋ।',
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
      quickQuestions: { service: 'ਵੈੱਬਸਾਈਟ ਤੇ ਸੇਵਾ ਅਤੇ ਉਸ ਦੀ ਦਸਤਾਵੇਜ਼ ਚੈੱਕਲਿਸਟ ਕਿਵੇਂ ਲੱਭਾਂ?', home: 'ਘਰ ਆਉਣ ਦੀ ਸੇਵਾ ਲਈ ਬੇਨਤੀ ਕਿਵੇਂ ਕਰਾਂ?', fees: 'ਮੌਜੂਦਾ ਸੇਵਾ ਫੀਸ ਅਤੇ ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਕਿੱਥੇ ਵੇਖਾਂ?', account: 'ਗਾਹਕ ਖਾਤੇ ਵਿੱਚ ਲਾਗਇਨ ਕਰਕੇ ਉਸ ਨੂੰ ਕਿਵੇਂ ਸੰਭਾਲਾਂ?' },
      actions: { documents: 'ਸੇਵਾਵਾਂ ਵੇਖੋ', home: 'ਘਰ ਸੇਵਾ ਮੰਗੋ', account: 'ਮੇਰਾ ਖਾਤਾ ਖੋਲ੍ਹੋ', news: 'ਪੰਜਾਬ ਨਿਊਜ਼' }
    },
    hi: {
      subtitle: 'वेबसाइट गाइड · भावना से emoji', placeholder: 'सवाल पूछें या अपना हाल बताएं…', send: 'संदेश भेजें', clear: 'चैट साफ़ करें', thinking: 'जवाब तैयार हो रहा है…',
      aiError: 'अभी AI से जवाब नहीं मिल पाया। कृपया थोड़ी देर बाद फिर कोशिश करें।',
      privacy: 'यह गाइड आपके डिवाइस पर जवाब देती है। चैट OpenAI या WhatsApp को नहीं भेजी जाती और वेबसाइट इसे सेव नहीं करती। पासवर्ड, OTP या निजी दस्तावेज़ न लिखें।',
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
      quickQuestions: { service: 'वेबसाइट पर कोई सेवा और उसकी दस्तावेज़ चेकलिस्ट कैसे खोजें?', home: 'होम विज़िट के लिए अनुरोध कैसे भेजूँ?', fees: 'वर्तमान सेवा शुल्क और भुगतान की जानकारी कहाँ देखें?', account: 'ग्राहक खाते में साइन इन करके उसे कैसे प्रबंधित करें?' },
      actions: { documents: 'सेवाएँ देखें', home: 'होम विज़िट अनुरोध', account: 'My account खोलें', news: 'Punjab News खोलें' }
    }
  };

  copy.ro = {
    ...copy.en,
    greeting: 'Sat sri akal! Main Punjab haan. Main services, documents, fees te booking bare guide kar sakda haan.',
    sensitive: 'Aadhaar/PAN number, password, OTP jaan private document details chat vich na likho.',
    service: 'Our Services vich service chuno te ohdi checklist kholo. Final requirements portal te confirm karo.',
    fees: 'Service da total website te check karo. Final fee kam shuru hon ton pehlan confirm hovegi.',
    home: 'Doorstep service Sangrur area, Budhlada te Moonak layi hai. Booking form vich poora address deo. Punjab CSC address te time manually confirm karega.',
    account: 'Login / Register ton sign in karo. My account vich profile, requests te documents manage karo.',
    password: 'Sign in page te Forgot password chuno. Reset link verified recovery email te aavega.',
    news: 'Punjab News vich jobs, scholarships te schemes de official links vekho. Last date official portal ton check karo.',
    privacyAnswer: 'Chat guide tuhade device te chaldi hai. Private forms te files website account vich rehnde ne.',
    contact: 'General query layi Customer Care section vich call, WhatsApp jaan email de options ne.',
    fallback: 'Service da naam likho, jivein Income Certificate, PAN Card jaan Pension. Main checklist te fee di guidance de sakda haan.',
    emotionHelp: 'Apna mood daso, jivein khush, udaas jaan thakk gaya.',
    emotions: {love:'Pyaar ❤️🥰',anxious:'Chinta 😟🫶',angry:'Gussa 😤',sad:'Udaasi 😔💙',tired:'Thakaan 😴',happy:'Khushi 😊✨'},
    actions: {documents:'Services vekho',home:'Home visit request',account:'My account kholo',news:'Punjab News kholo'}
  };
  const guideCopy = {
    en: {choose:'Choose the service or application type.',docs:'Preparation checklist',fee:'Total fee',estimate:'Listed estimate',confirm:'Confirm the current total with Punjab CSC before work starts.',open:'Open service checklist',source:'Official source',more:'What would you like to check?',noMatch:'I could not identify that service. Please write its name, for example PAN Card or Income Certificate.'},
    pa: {choose:'ਸੇਵਾ ਜਾਂ ਅਰਜ਼ੀ ਦੀ ਕਿਸਮ ਚੁਣੋ।',docs:'ਤਿਆਰੀ ਦੀ ਚੈੱਕਲਿਸਟ',fee:'ਕੁੱਲ ਫੀਸ',estimate:'ਦਰਜ ਅੰਦਾਜ਼ਾ',confirm:'ਕੰਮ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਮੌਜੂਦਾ ਕੁੱਲ ਫੀਸ ਪੱਕੀ ਕਰੋ।',open:'ਸੇਵਾ ਚੈੱਕਲਿਸਟ ਖੋਲ੍ਹੋ',source:'ਸਰਕਾਰੀ ਸਰੋਤ',more:'ਤੁਸੀਂ ਕੀ ਵੇਖਣਾ ਚਾਹੁੰਦੇ ਹੋ?',noMatch:'ਸੇਵਾ ਦਾ ਨਾਮ ਪਛਾਣਿਆ ਨਹੀਂ ਗਿਆ। ਜਿਵੇਂ PAN Card ਜਾਂ Income Certificate ਲਿਖੋ।'},
    hi: {choose:'सेवा या आवेदन का प्रकार चुनें।',docs:'तैयारी की चेकलिस्ट',fee:'कुल शुल्क',estimate:'दर्ज अनुमान',confirm:'काम शुरू होने से पहले मौजूदा कुल शुल्क पक्का करें।',open:'सेवा चेकलिस्ट खोलें',source:'सरकारी स्रोत',more:'आप क्या देखना चाहते हैं?',noMatch:'सेवा का नाम पहचान में नहीं आया। जैसे PAN Card या Income Certificate लिखें।'},
    ro: {choose:'Service jaan application di kisam chuno.',docs:'Documents di checklist',fee:'Total fee',estimate:'List vich andaza',confirm:'Kam shuru hon ton pehlan current total confirm karo.',open:'Service checklist kholo',source:'Official source',more:'Tusi ki check karna chaunde ho?',noMatch:'Service da naam samajh nahi aaya. PAN Card jaan Income Certificate varga naam likho.'}
  };
  const botMoodImages = {
    greeting: '/assets/punjab-bot-wave.webp',
    neutral: '/assets/punjab-bot-neutral.webp',
    happy: '/assets/punjab-bot-happy.webp',
    tablet: '/assets/punjab-bot-tablet.webp',
    gift: '/assets/punjab-bot-gift.webp',
    briefcase: '/assets/punjab-bot-briefcase.webp',
    waiting: '/assets/punjab-bot-stage.webp'
  };
  const botMoodVersion = '?v=bot-moods-20270104b';
  const botImages = Array.from(document.querySelectorAll('.csc-chat-launch-bot, .csc-chat-header-bot'));
  const setBotMood = (mood) => {
    const path = botMoodImages[mood] || botMoodImages.neutral;
    botImages.forEach((image) => {
      if (!image.getAttribute('src')?.startsWith(path)) image.src = `${path}${botMoodVersion}`;
    });
  };
  let greeted = false;
  let replyLanguage = null;
  const chatLanguageToggle = document.querySelector('#csc-chat-language-toggle');
  const chatLanguageOptions = document.querySelector('#csc-chat-language-options');
  const chatLanguageButtons = Array.from(document.querySelectorAll('[data-chat-language]'));
  const chatLanguageNames = { en: 'English', pa: 'ਪੰਜਾਬੀ', hi: 'हिन्दी' };
  const chatLanguageLabels = { en: 'Language', pa: 'ਭਾਸ਼ਾ', hi: 'भाषा' };
  let chatLanguage = null;
  try {
    const saved = sessionStorage.getItem('punjab-chat-language');
    if (Object.hasOwn(chatLanguageNames, saved)) chatLanguage = saved;
  } catch {}
  const currentCopy = () => copy[replyLanguage || chatLanguage || language?.value] || copy.en;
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

        else document.querySelector(action === 'documents' ? '#our-services' : action === 'home' ? '#booking' : '#opportunities')?.scrollIntoView({ behavior: 'smooth' });
      });
      row.append(button);
    }
    messages.append(row);
    messages.scrollTop = messages.scrollHeight;
    return bubble;
  };
  const greet = () => {
    setBotMood('greeting');
    addMessage(currentCopy().greeting, 'bot');
  };
  const isSensitive = (text) => /(?:^|\D)\d(?:[\s-]?\d){11}(?:\D|$)/.test(text)
    || /\b[A-Z]{5}[0-9]{4}[A-Z]\b/i.test(text)
    || /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text)
    || /(?:^|\D)(?:\+?91[\s-]?)?[6-9]\d{9}(?:\D|$)/.test(text)
    || /\b(?:otp|one[- ]time password)\b\s*(?:is|:|=)?\s*\d{4,8}\b/i.test(text)
    || /\bpassword\s*(?:is|:|=)\s*\S{4,}/i.test(text);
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
  const responseMood = (question, action) => {
    const emotion = detectEmotion(question);
    if (emotion === 'happy') return 'happy';
    if (emotion === 'love') return 'gift';
    if (emotion) return 'neutral';
    if (action === 'documents' || action === 'news') return 'tablet';
    if (action === 'home' || action === 'account') return 'briefcase';
    return 'neutral';
  };
  const aliases = {
    aadhar:'aadhaar', adhar:'aadhaar', 'ਆਧਾਰ':'aadhaar', 'ਅਧਾਰ':'aadhaar', 'आधार':'aadhaar',
    'ਪੈਨ':'pan', 'पैन':'pan', 'ਪਾਸਪੋਰਟ':'passport', 'पासपोर्ट':'passport',
    janam:'birth', janm:'birth', 'ਜਨਮ':'birth', 'जन्म':'birth',
    maut:'death', 'ਮੌਤ':'death', 'मौत':'death', jaat:'caste', jati:'caste', 'ਜਾਤ':'caste', 'ਜਾਤੀ':'caste', 'जाति':'caste',
    aamdani:'income', kamai:'income', 'ਆਮਦਨ':'income', 'आय':'income', 'ਆਮਦਨੀ':'income', 'आमदनी':'income',
    'ਵੋਟਰ':'voter', 'वोटर':'voter', 'ਪੈਨਸ਼ਨ':'pension', 'पेंशन':'pension',
    'ਰਾਸ਼ਨ':'ration', 'ਰਾਸ਼ਨ':'ration', 'राशन':'ration', 'ਸਕਾਲਰਸ਼ਿਪ':'scholarship', 'छात्रवृत्ति':'scholarship',
    license:'licence', driving:'driving', domicile:'resident',
    documents:'docs', document:'docs', paperwork:'docs', kagaz:'docs', kagaj:'docs', kaggaz:'docs', dastavez:'docs',
    'ਕਾਗਜ਼':'docs', 'ਕਾਗਜ਼':'docs', 'ਦਸਤਾਵੇਜ਼':'docs', 'ਦਸਤਾਵੇਜ਼ਾਂ':'docs', 'दस्तावेज':'docs', 'कागज़':'docs',
    fees:'fee', charges:'fee', price:'fee', cost:'fee', paise:'fee', paisa:'fee', 'ਫੀਸ':'fee', 'शुल्क':'fee', 'पैसे':'fee'
  };
  const words = value => String(value || '').normalize('NFKC').toLocaleLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu)?.map(word => aliases[word] || word) || [];
  const ignored = new Set('a an the is are for to of my me do i how what which please need want get find show tell about and or in on can will be it this that service services certificate certificates card cards form forms application apply docs fee fees checklist required requirements update correction number much many total help online new ka ki ke koi kiya kitne kitni kitna kinne kinni kinna kede kehde kehra kehri kivein kiven kitho kithe chahida chahide chahidae lagde lagdi lagda layi lai da di de nu vich te hai hain kya kaise kitne ke liye ' .trim().split(/\s+/));
  const meaningful = value => [...new Set(words(value).filter(word => !ignored.has(word)))];
  const guideLanguage = question => {
    if (chatLanguage) return chatLanguage;
    if (/[\u0A00-\u0A7F]/.test(question)) return 'pa';
    if (/[\u0900-\u097F]/.test(question)) return 'hi';
    if (/\b(kiven|kivein|kithe|kitho|kinne|kinni|kinna|kehde|kede|chahide|chahida|lagdi|lagde|layi|vich|bnauna|banwana|daso|dasdo)\b/i.test(question)) return 'ro';
    return language?.value || 'en';
  };
  const guideIntent = question => {
    const tokens = words(question);
    if (tokens.includes('fee') || /\b(how much|kinne paise|kinni fee|kitna|kitni|kitne|kharcha)\b|ਕਿੰਨੀ|ਕਿੰਨੇ|ਕੀਮਤ|ਪੈਸੇ|कितना|कितनी|कीमत/i.test(question)) return 'fee';
    if (tokens.includes('docs') || /\b(checklist|required|requirements|proof|papers|documents|document)\b|ਲੋੜੀਂਦੇ|ਚੈੱਕਲਿਸਟ|ज़रूरी|चेकलिस्ट/i.test(question)) return 'docs';
    return 'overview';
  };
  const findServices = question => {
    const catalog = window.PunjabCSCGuide?.services() || [];
    const query = meaningful(question);
    if (!query.length) return [];
    return catalog.map(item => {
      const name = meaningful(item.name);
      const overlap = name.filter(word => query.includes(word)).length;
      const score = overlap ? overlap * 10 + (name.every(word => query.includes(word)) ? 4 : 0) - name.length * 0.2 : 0;
      return { ...item, score };
    }).filter(item => item.score > 0).sort((a,b) => b.score - a.score || a.name.localeCompare(b.name));
  };
  const choices = (bubble, items) => {
    const row = bubble.parentElement;
    const group = document.createElement('div');
    group.className = 'csc-chat-choices';
    items.forEach(({ label, run, href }) => {
      const node = document.createElement(href ? 'a' : 'button');
      node.className = 'csc-chat-action';
      node.textContent = label;
      if (href) {
        node.href = href;
        node.target = '_blank';
        node.rel = 'noopener noreferrer';
      } else {
        node.type = 'button';
        node.addEventListener('click', run);
      }
      group.append(node);
    });
    row.append(group);
    messages.scrollTop = messages.scrollHeight;
  };
  let lastService = '';
  const openService = name => {
    panel.hidden = true;
    launch.setAttribute('aria-expanded', 'false');
    window.dispatchEvent(new CustomEvent('punjab-open-service', { detail: name }));
  };
  const showService = (name, intent = 'overview', variant = '') => {
    const guide = window.PunjabCSCGuide;
    const details = guide?.details(name, variant);
    if (!details) return;
    lastService = name;
    const labels = guideCopy[replyLanguage || 'en'] || guideCopy.en;
    if (intent === 'docs' && details.variants.length > 1 && !variant) {
      const bubble = addMessage(name + '\n' + labels.choose, 'bot');
      choices(bubble, details.variants.map(([value, label]) => ({ label, run: () => showService(name, 'docs', value) })));
      return;
    }
    if (intent === 'docs') {
      const docs = details.documents.map(doc => '• ' + doc.name + ' (' + doc.status + ')').join('\n');
      const bubble = addMessage(name + '\n' + labels.docs + '\n' + docs + (details.note ? '\n' + details.note : ''), 'bot');
      const links = [{ label: labels.open, run: () => openService(name) }];
      if (/^https:\/\//i.test(details.source || '')) links.push({ label: labels.source, href: details.source });
      choices(bubble, links);
      return;
    }
    if (intent === 'fee') {
      const amount = typeof details.fee === 'string' && /₹\s*\d/.test(details.fee) ? details.fee : '';
      const bubble = addMessage(name + '\n' + (amount ? (details.feeConfirmed ? labels.fee : labels.estimate) + ': ' + amount + '\n' : '') + labels.confirm, 'bot');
      choices(bubble, [{ label: labels.open, run: () => openService(name) }]);
      return;
    }
    const item = guide.services().find(service => service.name === name);
    const bubble = addMessage(name + '\n' + (item?.description || '') + '\n' + labels.more, 'bot');
    choices(bubble, [
      { label: labels.docs, run: () => showService(name, 'docs') },
      { label: currentCopy().quick[2][0], run: () => showService(name, 'fee') },
      { label: labels.open, run: () => openService(name) }
    ]);
  };
  const replyTo = question => {
    replyLanguage = guideLanguage(question);
    if (isSensitive(question)) {
      addMessage(currentCopy().sensitive, 'bot');
      return;
    }
    addMessage(question, 'user');
    const intent = guideIntent(question);
    const matches = findServices(question);
    const labels = guideCopy[replyLanguage] || guideCopy.en;
    if (matches.length) {
      const best = matches[0];
      const close = matches.filter(item => best.score - item.score < 3).slice(0, 5);
      setBotMood(responseMood(question, 'documents'));
      if (close.length > 1) {
        const bubble = addMessage(labels.choose, 'bot');
        choices(bubble, close.map(item => ({ label: item.name, run: () => showService(item.name, intent) })));
      } else showService(best.name, intent);
      return;
    }
    if (lastService && intent !== 'overview') {
      setBotMood('tablet');
      showService(lastService, intent);
      return;
    }
    const suggested = answer(question);
    setBotMood(responseMood(question, suggested.action));
    addMessage(suggested.text, 'bot', suggested.action);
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
          setBotMood('neutral');
          addMessage(currentCopy().emotionQuestion, 'user');
          addMessage(currentCopy().emotionHelp, 'bot');
          input.focus();
          return;
        }
        replyTo(currentCopy().quickQuestions[intent] || intent);
      });
      quick.append(button);
    });
  };
  const renderLanguage = () => {
    replyLanguage = null;
    const content = currentCopy();
    const selected = chatLanguage || language?.value || 'en';
    if (chatLanguageToggle) chatLanguageToggle.textContent = '🌐 ' + chatLanguageLabels[selected] + ' · ' + chatLanguageNames[selected] + ' ▾';
    chatLanguageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.chatLanguage === selected)));
    document.querySelector('#csc-chat-subtitle').textContent = content.subtitle;
    document.querySelector('#csc-chat-privacy').textContent = content.privacy;
    input.placeholder = content.placeholder;
    document.querySelector('#csc-chat-send').setAttribute('aria-label', content.send);
    document.querySelector('#csc-chat-clear').setAttribute('aria-label', content.clear);
    renderQuick();
  };
  const closeLanguageOptions = () => {
    if (chatLanguageOptions) chatLanguageOptions.hidden = true;
    chatLanguageToggle?.setAttribute('aria-expanded', 'false');
  };
  chatLanguageToggle?.addEventListener('click', () => {
    chatLanguageOptions.hidden = !chatLanguageOptions.hidden;
    chatLanguageToggle.setAttribute('aria-expanded', String(!chatLanguageOptions.hidden));
  });
  chatLanguageButtons.forEach(button => button.addEventListener('click', () => {
    chatLanguage = button.dataset.chatLanguage;
    try { sessionStorage.setItem('punjab-chat-language', chatLanguage); } catch {}
    closeLanguageOptions();
    renderLanguage();
    const confirmation = { en: 'I will reply in English.', pa: 'ਹੁਣ ਮੈਂ ਪੰਜਾਬੀ ਵਿੱਚ ਜਵਾਬ ਦੇਵਾਂਗਾ।', hi: 'अब मैं हिन्दी में जवाब दूँगा।' };
    if (greeted) addMessage(confirmation[chatLanguage], 'bot');
    chatLanguageToggle?.focus();
  }));
  panel.addEventListener('click', event => {
    if (!event.target.closest('.csc-chat-language')) closeLanguageOptions();
  });
  const close = () => {
    panel.hidden = true;
    launch.setAttribute('aria-expanded', 'false');
    launch.focus();
  };

  launch.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    launch.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) updatePanelBounds();
    if (!greeted && !panel.hidden) {
      greet();
      greeted = true;
    }
    if (!panel.hidden) input.focus();
  });
  document.querySelector('#csc-chat-close').addEventListener('click', close);
  document.querySelector('#csc-chat-clear').addEventListener('click', () => {
    lastService = '';
    replyLanguage = null;
    messages.replaceChildren();
    greet();
  });
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && chatLanguageOptions && !chatLanguageOptions.hidden) {
      event.stopPropagation();
      closeLanguageOptions();
      chatLanguageToggle?.focus();
      return;
    }
    if (event.key === 'Escape') close();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = String(input.value || '').trim().slice(0, 500);
    if (!question) return;
    input.value = '';
    void replyTo(question);
  });
  language?.addEventListener('change', renderLanguage);
  renderLanguage();
})();
