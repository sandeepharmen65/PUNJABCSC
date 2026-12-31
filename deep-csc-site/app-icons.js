(() => {
  const choices = [
    { id: 'digital-seva', label: 'Digital Seva', asset: '01-digital-seva.svg' },
    { id: 'identity-card', label: 'Identity Card', asset: '02-identity-card.svg' },
    { id: 'documents', label: 'Documents', asset: '03-documents.svg' },
    { id: 'payments', label: 'Payments', asset: '04-payments.svg' },
    { id: 'application-status', label: 'Application Status', asset: '05-application-status.svg' },
    { id: 'print-scan', label: 'Print and Scan', asset: '06-print-scan.svg' },
    { id: 'help-support', label: 'Help and Support', asset: '07-help-support.svg' },
  ].map((choice) => {
    const base = choice.asset.replace(/\.svg$/, '');
    return { ...choice, image: `/app-icons/${choice.asset}`, touchIcon: `/app-icons/${base}-192.png`, manifest: choice.id === 'digital-seva' ? '/manifest.webmanifest?v=icons-20270102a' : `/app-icons/manifests/${choice.id}.webmanifest?v=icons-20270102a` };
  });
  const byId = new Map(choices.map((choice) => [choice.id, choice]));
  const defaultChoice = choices[0];
  const keyFor = (username) => {
    const safeUsername = String(username || '').trim().toLowerCase();
    return safeUsername ? `punjab-csc-app-icon:v1:${safeUsername}` : '';
  };
  const get = (username) => {
    const key = keyFor(username);
    if (!key) return defaultChoice;
    try { return byId.get(window.localStorage.getItem(key)) || defaultChoice; } catch { return defaultChoice; }
  };
  const apply = (username) => {
    const choice = get(username);
    const manifest = document.querySelector('#app-manifest');
    const favicon = document.querySelector('#app-favicon');
    const touchIcon = document.querySelector('#app-touch-icon');
    if (manifest) manifest.href = choice.manifest;
    if (favicon) favicon.href = `${choice.image}?v=icons-20270102a`;
    if (touchIcon) touchIcon.href = `${choice.touchIcon}?v=icons-20270102a`;
    return choice;
  };
  const save = (username, choiceId) => {
    const key = keyFor(username);
    const choice = byId.get(choiceId);
    if (!key || !choice) return null;
    try { window.localStorage.setItem(key, choice.id); } catch { return null; }
    return apply(username);
  };
  window.PunjabAppIcons = Object.freeze({ choices, get, apply, save, defaultId: defaultChoice.id });
  apply('');
})();