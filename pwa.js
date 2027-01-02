/* Device-local notification test. No remote push subscription or backend calls. */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const dialog = el('pwa-dialog');
  let installEvent = null, registration = null, workerError = '', busy = false;
  const secure = () => window.isSecureContext && /^https?:$/.test(location.protocol);
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const apple = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const permission = () => 'Notification' in window ? Notification.permission : 'unsupported';
  const message = text => { el('pwa-message').textContent = text; };
  function refresh() {
    el('pwa-secure').textContent = secure() ? 'Secure' : 'HTTPS required';
    el('pwa-worker').textContent = registration?.active ? 'Active' : workerError ? 'Unavailable' : secure() && 'serviceWorker' in navigator ? 'Starting…' : 'Unsupported';
    el('pwa-mode').textContent = standalone() ? 'Home screen app' : 'Browser';
    const p = permission();
    el('pwa-permission').textContent = ({granted:'Enabled',denied:'Blocked',default:'Not requested',unsupported:'Unavailable'})[p] || p;
    el('pwa-install').disabled = !secure() || standalone() || busy;
    el('pwa-enable').disabled = busy || !secure() || !registration?.active || p !== 'default' || (apple() && !standalone());
    el('pwa-test').disabled = busy || !secure() || !registration?.active || p !== 'granted' || (apple() && !standalone());
  }
  async function register() {
    if (!secure() || !('serviceWorker' in navigator)) { workerError = 'Secure hosting and a supported browser are required.'; refresh(); return; }
    try {
      const expectedScope = new URL('./', location.href).href;
      registration = await navigator.serviceWorker.register('./sw.js', {scope:'./',updateViaCache:'none'});
      if (registration.scope !== expectedScope) throw new Error('Unexpected service worker scope');
      for (const worker of [registration.installing, registration.waiting]) worker?.addEventListener('statechange', refresh);
      registration.addEventListener('updatefound', () => registration.installing?.addEventListener('statechange',refresh));
      navigator.serviceWorker.addEventListener('controllerchange',refresh);
      navigator.serviceWorker.ready.then(r=>{if(r.scope===expectedScope){registration=r;refresh();}}).catch(()=>{});
    } catch (err) { workerError = err.message || 'Registration failed'; registration = null; }
    refresh();
  }
  window.addEventListener('beforeinstallprompt', e=>{e.preventDefault();installEvent=e;refresh();});
  window.addEventListener('appinstalled',()=>{installEvent=null;refresh();message('App installed. Open it from your Home Screen to test.');});
  el('pwa-close').onclick = () => dialog.close();
  el('pwa-install').onclick = async () => {
    if (installEvent) {
      const event = installEvent; installEvent = null; busy=true; refresh();
      try { await event.prompt(); const result=await event.userChoice; message(result.outcome==='accepted'?'Installation accepted. Open the app from your Home Screen.':'Installation cancelled. You can try the browser menu.'); }
      catch { message('Use the browser menu to install or add to Home Screen.'); }
      finally { busy=false;refresh(); }
    } else { message(apple()?'Open in Safari, tap Share, then Add to Home Screen. Open the new icon.':'Open Chrome’s menu (⋮), choose Install app or Add to Home screen, then launch it. If unavailable, check that all files are hosted over HTTPS.'); }
  };
  el('pwa-enable').onclick = async () => {
    if (permission()!=='default' || !registration?.active) return;
    busy=true;refresh();
    try { const result=await Notification.requestPermission();message(result==='granted'?'Notifications enabled. Tap Send a real test notification.':result==='denied'?'Notifications blocked. Change permission in your browser or phone settings.':'Permission not granted. You can try again.'); }
    catch (err) { message('Permission request unavailable: '+err.message); }
    finally { busy=false;refresh(); }
  };
  el('pwa-test').onclick = async () => {
    if (!registration?.active || permission()!=='granted') {refresh();return;}
    busy=true;refresh();
    try {
      await registration.showNotification('🎉 We’ve got a crew! · Test',{body:'JB Pop Up Crew device test. Tap to return to the app.',icon:new URL('./icon-192.png',location.href).href,tag:'jb-device-test',data:{kind:'device-test'}});
      message('Test submitted to your phone. Check the notification shade or lock screen. Delivery/display depends on phone settings.');
    } catch(err) {message('Test failed: '+err.message);}
    finally {busy=false;refresh();}
  };
  function open() { refresh(); if(!dialog.open) dialog.showModal(); if(workerError)message(workerError+' Open the GitHub Pages HTTPS address, not a downloaded file.'); else if(apple()&&!standalone())message('On iPhone/iPad, add the app to your Home Screen first and launch it there.'); else if(permission()==='denied')message('Notification permission is blocked. Change it in browser or phone settings.'); }
  window.JBDevice = {open};
  window.addEventListener('focus',refresh);
  document.addEventListener('visibilitychange',refresh);
  if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e=>{if(e.data?.kind==='jb-device-test-click'){open();message('Notification tapped successfully. Welcome back!');}});
  if(new URLSearchParams(location.search).get('device-test')==='1'){open();message('Notification tapped successfully. Welcome back!');}
  refresh();register();
})();
