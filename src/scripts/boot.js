/* Runs inline in <head>: applies saved settings before the first paint. site.js reuses window.EM. */
(function () {
  var KEY = 'em:settings';
  var root = document.documentElement;
  var media = function (q) { return window.matchMedia ? window.matchMedia(q) : { matches: false }; };
  var EM = (window.EM = {
    KEY: KEY,
    SCALES: [87.5, 100, 112.5, 125, 137.5, 150],
    // motion is null until the visitor chooses, so the operating system decides.
    defaults: { theme: 'system', scale: 100, motion: null, font: 'serif', contrast: 'standard', leading: 'comfortable', measure: 'comfortable', translations: 'show' },
    allowed: { theme: ['light', 'dark', 'system'], motion: ['full', 'reduced', 'none'], font: ['serif', 'sans'], contrast: ['soft', 'standard', 'high'], leading: ['compact', 'comfortable', 'relaxed'], measure: ['narrow', 'comfortable', 'wide'], translations: ['show', 'tap'] },
    darkQuery: media('(prefers-color-scheme: dark)'),
    motionQuery: media('(prefers-reduced-motion: reduce)'),
    read: function () {
      var out = Object.assign({}, EM.defaults), saved = {};
      try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
      Object.keys(EM.allowed).forEach(function (k) { if (EM.allowed[k].indexOf(saved[k]) > -1) out[k] = saved[k]; });
      if (EM.SCALES.indexOf(saved.scale) > -1) out.scale = saved.scale;
      // Someone who asks the device for more contrast gets it here too, until they choose otherwise.
      if (!saved.contrast && media('(prefers-contrast: more)').matches) out.contrast = 'high';
      return out;
    },
    theme: function (s) { return s.theme === 'system' ? (EM.darkQuery.matches ? 'dark' : 'light') : s.theme; },
    motion: function (s) { return s.motion || (EM.motionQuery.matches ? 'reduced' : 'full'); },
    apply: function (s) {
      root.dataset.theme = EM.theme(s);
      root.dataset.motion = EM.motion(s);
      ['font', 'contrast', 'leading', 'measure', 'translations'].forEach(function (k) { root.dataset[k] = s[k]; });
      root.style.setProperty('--scale', s.scale / 100);
      var tc = document.querySelector('meta[name="theme-color"]');
      if (tc) tc.content = root.dataset.theme === 'dark' ? '#0b1322' : '#f7f9fc';
    },
  });
  root.classList.add('js');
  EM.apply(EM.read());
})();
