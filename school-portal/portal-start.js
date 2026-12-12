// Start after deferred dependencies; catch module loading and initialization failures.
(() => {
  const root = document.getElementById('root');
  const loading = document.getElementById('portal-loading');
  if (!root || !loading) return;
  const show = (text) => {
    if (!loading.isConnected) return;
    const heading = document.createElement('h1'); heading.textContent = 'Unable to open iCON';
    const message = document.createElement('p'); message.textContent = text;
    const retry = document.createElement('button'); retry.type = 'button'; retry.className = 'primary'; retry.textContent = 'Try again'; retry.addEventListener('click', () => location.reload());
    const back = document.createElement('a'); back.href = '../index.html'; back.textContent = 'Back to iCON Technologies';
    loading.replaceChildren(heading, message, retry, back);
  };
  const watchdog = setTimeout(() => show('The connection is taking longer than expected. Check your internet connection and try again.'), 15000);
  import('./app.js?v=onboarding1').then(async (module) => {
    if (typeof module.start !== 'function') throw new Error('Portal startup entry point missing');
    await module.start();
  }).catch((error) => {
    console.error('iCON portal startup failed:', error);
    show('The portal could not load its required files. Try refreshing. If the problem continues, contact your administrator.');
  }).finally(() => clearTimeout(watchdog));
})();
