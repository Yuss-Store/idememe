(function() {
  const btn = document.getElementById('pwaInstallBtn');
  let deferredPrompt = null;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
      navigator.serviceWorker.register('./sw.js').catch(function() {});
    });
  }

  if (!btn || isStandalone) return;

  function showBtn() {
    btn.style.display = 'flex';
  }

  function hideBtn() {
    btn.style.display = 'none';
  }

  window.addEventListener('beforeinstallprompt', function(e) {
    e.preventDefault();
    deferredPrompt = e;
    showBtn();
  });

  window.addEventListener('appinstalled', function() {
    deferredPrompt = null;
    hideBtn();
  });

  if (isIos) showBtn();

  btn.addEventListener('click', function() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function() {
        deferredPrompt = null;
        hideBtn();
      });
      return;
    }
    if (isIos) {
      alert('Buka lewat Safari, tekan tombol Bagikan lalu pilih "Tambah ke Layar Utama".');
    }
  });
})();
