(function () {
  'use strict';

  var banner = document.getElementById('connectionBanner');
  var page = document.body.getAttribute('data-pwa-page');

  function updateConnectionStatus() {
    if (!banner) return;
    if (navigator.onLine) {
      banner.className = 'connection-banner hidden';
      banner.textContent = '';
      return;
    }
    banner.className = 'connection-banner';
    banner.textContent = page === 'student'
      ? 'Anda sedang offline. Jawaban tes tersimpan di perangkat. Pengiriman dicoba saat koneksi pulih. Jika halaman ditutup, buka kembali portal di perangkat dan browser yang sama.'
      : 'Anda sedang offline. Dashboard yang tersimpan mungkin dapat dibuka, tetapi data terbaru dan semua perubahan memerlukan internet.';
  }

  window.addEventListener('online', updateConnectionStatus);
  window.addEventListener('offline', updateConnectionStatus);
  updateConnectionStatus();

  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function (error) {
        if (window.console && console.error) console.error('PWA service worker registration failed:', error);
      });
    });
  }
})();
