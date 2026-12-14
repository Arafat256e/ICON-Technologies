// Start after deferred dependencies; catch module loading and initialization failures.
(() => {
  const root = document.getElementById('root');
  const loading = document.getElementById('portal-loading');
  if (!root || !loading) return;
  const official = 'https://icontech.site';
  const host = location.hostname.toLowerCase();
  // GitHub Pages is not the commercial login host. Do not initialize authentication there.
  if (host === 'github.io' || host.endsWith('.github.io') || host === 'github.com' || host.endsWith('.github.com')) {
    const heading = document.createElement('h1'); heading.textContent = 'Open the official iCON portal';
    const link = document.createElement('a'); link.href = official + '/school-portal/'; link.textContent = 'Continue to iCON';
    loading.replaceChildren(heading, link);
    return;
  }
  const allowedHosts = ['icontech.site', 'icon-technologies.pages.dev', ...(Array.isArray(window.ICON_BRAND?.productionHosts) ? window.ICON_BRAND.productionHosts : [])];
  const production = location.protocol === 'https:' && allowedHosts.includes(host);
  if (!production) {
    const notice = document.createElement('aside'); notice.id = 'nonproduction-notice';
    notice.textContent = 'Test environment — use test accounts and fictional school records only.';
    notice.style.cssText = 'padding:10px 16px;background:#fff4d8;color:#573900;text-align:center;font:14px system-ui';
    root.before(notice);
  }

  const show = (text) => {
    if (!loading.isConnected) return;
    const heading = document.createElement('h1'); heading.textContent = 'Unable to open iCON';
    const message = document.createElement('p'); message.textContent = text;
    const retry = document.createElement('button'); retry.type = 'button'; retry.className = 'primary'; retry.textContent = 'Try again'; retry.addEventListener('click', () => location.reload());
    const back = document.createElement('a'); back.href = '../index.html'; back.textContent = 'Back to iCON Technologies';
    loading.replaceChildren(heading, message, retry, back);
  };
  const watchdog = setTimeout(() => show('The connection is taking longer than expected. Check your internet connection and try again.'), 15000);
  import('./app.js?v=workspaceforms1').then(async (module) => {
    if (typeof module.start !== 'function') throw new Error('Portal startup entry point missing');
    const status=loading.querySelector('[role="status"]');
    if(status&&loading.isConnected)status.textContent='Checking your account and preparing your workspace…';
    await module.start();
  }).catch((error) => {
    console.error('iCON portal startup failed:', error);
    show('The portal could not load its required files. Try refreshing. If the problem continues, contact your administrator.');
  }).finally(() => clearTimeout(watchdog));
})();
