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
    const heading=document.createElement('h1');heading.textContent='Private test environment';
    const message=document.createElement('p');message.textContent='Live school sign-in is disabled on preview addresses. Use the official portal, or the fictional public demo. A separate test backend must be configured before authenticated staging tests.';
    const officialLink=document.createElement('a');officialLink.href=official+'/school-portal/';officialLink.textContent='Open official portal';
    const demo=document.createElement('a');demo.href='../system-demo.html';demo.textContent='Open fictional demo';
    loading.replaceChildren(heading,message,officialLink,document.createElement('br'),demo);return;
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
  import('./app.js?v=production2').then(async (module) => {
    if (typeof module.start !== 'function') throw new Error('Portal startup entry point missing');
    const status=loading.querySelector('[role="status"]');
    if(status&&loading.isConnected)status.textContent='Checking your account and preparing your workspace…';
    await module.start();
  }).catch((error) => {
    console.error('iCON portal startup failed:', error);
    show('The portal could not load its required files. Try refreshing. If the problem continues, contact your administrator.');
  }).finally(() => clearTimeout(watchdog));
})();
