// Encadré affiché au clic sur un bouton « Télécharger » (liens .dl).
// Le téléchargement suit son cours normalement (sauf sur iPhone/iPad, où un
// APK ne sert à rien) ; l'encadré explique la suite selon l'appareil.
(() => {
  const dialog = document.getElementById('dl-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const ua = navigator.userAgent;
  const isIos = /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  // Navigateurs intégrés (Facebook, Instagram, WebView…) : téléchargements souvent bloqués.
  const isInApp = /FBAN|FBAV|Instagram|Line\/|; wv\)/i.test(ua);

  const device = isIos ? 'ios' : isAndroid ? 'android' : 'desktop';
  dialog.querySelectorAll('[data-for]').forEach(el => {
    el.hidden = !el.dataset.for.split(' ').includes(device);
  });
  dialog.querySelectorAll('[data-inapp]').forEach(el => { el.hidden = el.hidden || !isInApp; });

  dialog.querySelectorAll('[data-page-url]').forEach(el => {
    el.textContent = location.origin + location.pathname;
  });

  document.querySelectorAll('a.dl').forEach(link => {
    // Sur iPhone/iPad rien n'est téléchargé : clic compté à part dans GoatCounter.
    if (isIos && link.dataset.goatcounterClick) {
      link.dataset.goatcounterClick = link.dataset.goatcounterClick.replace('telecharger', 'ios');
      link.dataset.goatcounterTitle = `${link.dataset.goatcounterTitle} (iPhone/iPad, sans téléchargement)`;
    }
    link.addEventListener('click', event => {
      if (isIos) event.preventDefault();
      dialog.querySelectorAll('a.retry').forEach(a => { a.href = link.href; });
      // Laisse le navigateur démarrer le téléchargement avant d'ouvrir l'encadré.
      setTimeout(() => dialog.showModal(), 150);
    });
  });

  dialog.querySelectorAll('[data-close]').forEach(btn =>
    btn.addEventListener('click', () => dialog.close()));
  // Fermer en touchant le fond grisé.
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
})();
