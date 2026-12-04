(function () {
  'use strict';

  var panel = document.getElementById('background');
  var images = window.TRAVEL_BACKGROUNDS;
  if (!panel || !Array.isArray(images) || !images.length) return;

  var host = 'https://www.bing.com';
  var fallback = './assets/bg.jpg';
  var storageKey = 'travel-bg-index';

  function readIndex() {
    try {
      var value = parseInt(sessionStorage.getItem(storageKey), 10);
      return isNaN(value) ? -1 : value;
    } catch (e) {
      return -1;
    }
  }

  function writeIndex(index) {
    try {
      sessionStorage.setItem(storageKey, String(index));
    } catch (e) {}
  }

  function resolveUrl(path) {
    return /^https?:\/\//i.test(path) ? path : host + path;
  }

  function applyBackground(url) {
    panel.style.background = '#0b1120 url("' + url + '") center center / cover no-repeat';
  }

  var current = readIndex();
  var index = (current < 0 || current >= images.length)
    ? Math.floor(Math.random() * images.length)
    : (current + 1) % images.length;

  writeIndex(index);

  var settled = false;
  var timer = setTimeout(function () {
    if (settled) return;
    settled = true;
    applyBackground(fallback);
  }, 6000);

  var probe = new Image();
  probe.onload = function () {
    if (settled) return;
    settled = true;
    clearTimeout(timer);
    applyBackground(resolveUrl(images[index]));
  };
  probe.onerror = function () {
    if (settled) return;
    settled = true;
    clearTimeout(timer);
    applyBackground(fallback);
  };
  probe.src = resolveUrl(images[index]);
})();
