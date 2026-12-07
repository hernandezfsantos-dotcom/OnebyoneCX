(() => {
  const id = 'G-95Z9TE3E8W';
  const key = 'onebyonecx-analytics';
  const messages = {
    fr: ['Cookies de mesure d’audience', 'Avec votre accord, Google Analytics mesure les visites sur le site.', 'Accepter', 'Refuser', 'Préférences de cookies'],
    pt: ['Cookies de análise', 'Com a tua autorização, o Google Analytics mede as visitas ao site.', 'Aceitar', 'Recusar', 'Preferências de cookies'],
    es: ['Cookies de análisis', 'Con tu permiso, Google Analytics mide las visitas al sitio.', 'Aceptar', 'Rechazar', 'Preferencias de cookies']
  };
  const [title, description, accept, decline, preferences] =
    messages[document.documentElement.lang.slice(0, 2)] || messages.fr;
  let choice;
  let analyticsLoaded = false;
  try { choice = localStorage.getItem(key); } catch {}

  function loadAnalytics() {
    if (analyticsLoaded) return;
    analyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }

  function button(label, action) {
    const element = document.createElement('button');
    element.type = 'button';
    element.textContent = label;
    element.addEventListener('click', action);
    return element;
  }

  function save(next) {
    choice = next;
    try { localStorage.setItem(key, next); } catch {}
    panel.hidden = true;
    if (next === 'accepted') {
      loadAnalytics();
    } else if (analyticsLoaded) {
      window['ga-disable-' + id] = true;
      for (const entry of document.cookie.split(';')) {
        const name = entry.split('=')[0].trim();
        if (name !== '_ga' && name !== '_ga_' + id.slice(2)) continue;
        document.cookie = name + '=; Max-Age=0; Path=/';
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=onebyonecx.com';
      }
      location.reload();
    }
  }

  const panel = document.createElement('section');
  panel.id = 'cookies';
  panel.setAttribute('aria-label', title);
  panel.style.cssText = 'position:fixed;z-index:1000;bottom:16px;left:16px;width:min(410px,calc(100% - 32px));padding:16px;background:#fff;color:#111;border:1px solid #bbb;border-radius:12px;box-shadow:0 6px 24px #0002;font:15px/1.5 system-ui';
  const heading = document.createElement('strong');
  heading.textContent = title;
  const copy = document.createElement('p');
  copy.style.margin = '6px 0 12px';
  copy.textContent = description;
  const actions = document.createElement('div');
  actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px';
  const declineButton = button(decline, () => save('declined'));
  const acceptButton = button(accept, () => save('accepted'));
  for (const option of [declineButton, acceptButton]) {
    option.style.cssText = 'padding:7px 12px;border:1px solid #333;border-radius:6px;background:#fff;color:#111;font:inherit;cursor:pointer';
    actions.append(option);
  }
  panel.append(heading, copy, actions);
  panel.hidden = choice === 'accepted' || choice === 'declined';
  document.body.append(panel);

  const triggers = [...document.querySelectorAll('a[href="#cookies"]')];
  if (triggers.length === 0) {
    const link = document.createElement('a');
    link.href = '#cookies';
    link.textContent = preferences;
    link.style.cssText = 'display:block;width:fit-content;margin:12px auto;font:13px system-ui';
    (document.querySelector('footer') || document.body).append(link);
    triggers.push(link);
  }
  for (const trigger of triggers) {
    trigger.addEventListener('click', event => {
      event.preventDefault();
      panel.hidden = false;
      declineButton.focus();
    });
  }
  if (choice === 'accepted') loadAnalytics();
})();
