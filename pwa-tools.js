// Shared phone tools for Bryan's Apps: Screen Awake (Wake Lock) toggle. Works offline.
(function () {
  var btn = document.querySelector('[data-wake-toggle]');
  if (!btn) return;
  var status = document.querySelector('[data-wake-status]');
  var wanted = false;
  var lock = null;

  function paint() {
    btn.setAttribute('aria-pressed', wanted ? 'true' : 'false');
    btn.textContent = wanted ? 'Screen Awake: ON' : 'Screen Awake: OFF';
  }
  function say(msg) { if (status) status.textContent = msg; }

  function acquire() {
    if (!('wakeLock' in navigator) || !navigator.wakeLock || typeof navigator.wakeLock.request !== 'function') {
      wanted = false; paint();
      say('This browser cannot keep the screen awake.');
      return Promise.resolve();
    }
    return navigator.wakeLock.request('screen').then(function (l) {
      lock = l;
      l.addEventListener('release', function () { if (lock === l) lock = null; });
      paint();
      say('Screen stays awake.');
    }).catch(function () {
      wanted = false; lock = null; paint();
      say('Screen Awake could not start.');
    });
  }

  btn.addEventListener('click', function () {
    if (wanted) {
      wanted = false;
      var l = lock; lock = null;
      if (l) { try { l.release().catch(function () {}); } catch (e) {} }
      paint();
      say('Screen Awake is off.');
    } else {
      wanted = true;
      paint();
      acquire();
    }
  });

  document.addEventListener('visibilitychange', function () {
    if (wanted && document.visibilityState === 'visible' && !lock) acquire();
  });

  paint();
})();
