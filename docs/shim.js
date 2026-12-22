/* Environnement minimal qui reproduit l'API `dash` de l'artefact, pour la démo statique. */
(function () {
  var loaders = {}, calcs = {}, draws = [], sources = {}, version = 0, cache = {};
  var base = { sleep: 1, sleepB: 1, sleepC: 1, daily: 1, dailyB: 1, dailyC: 1, exercises: 1, weight: 1, vitals: 1 }, P = {};
  function dataOf(id) {
    if (sources[id]) return sources[id];
    var c = calcs[id];
    if (!c) return { status: 'missing', data: [] };
    var ins = c.inputs.map(dataOf);
    // Une source en erreur met le calcul en erreur, au lieu de le laisser « en chargement ».
    if (ins.some(function (s) { return s.status === 'error'; })) return { status: 'error', data: [] };
    if (ins.some(function (s) { return s.status !== 'ok'; })) return { status: 'loading', data: [] };
    if (cache[id] && cache[id].v === version) return cache[id].r;
    var r = { status: 'ok', data: c.fn.apply(null, ins.map(function (s) { return s.data; })) };
    cache[id] = { v: version, r: r };
    return r;
  }
  window.dash = {
    colors: ['var(--c0)', 'var(--c1)', 'var(--c2)', 'var(--c3)'],
    loader: function (id, o) { loaders[id] = o; },
    calc: function (id, o) { calcs[id] = o; },
    data: dataOf,
    params: function () { return Object.assign({}, P); },
    setParams: function (o) { Object.assign(P, o); version++; run(); },
    resetParams: function () { P = {}; version++; run(); },
    setLink: function () {}, refresh: function () {},
    onData: function (fn) { fn(); },
    draw: function (name, fn) {
      if (fn === undefined) { run(name); return; }
      draws.push([name, typeof fn === 'function' ? fn : fn.update || fn.mount]);
    }
  };
  function run(only) {
    draws.forEach(function (d) {
      if (only && d[0] !== only) return;
      document.querySelectorAll('[data-draw="' + d[0] + '"]').forEach(function (el) {
        try { d[1](el); } catch (e) { console.error('draw ' + d[0], e); }
      });
    });
  }
  Object.keys(base).forEach(function (k) { sources[k] = { status: 'loading', data: [] }; });
  document.addEventListener('DOMContentLoaded', function () {
    run();
    // Toutes les sources sont prêtes avant le dessin : un seul passage au lieu d'un par source.
    Promise.all(Object.keys(base).map(function (k) {
      return Promise.resolve().then(function () {
        if (!loaders[k]) return [];
        var ans = window.MOCK[k];
        return loaders[k].fn({ answer: ans, items: [ans], args: {}, call: function () { return Promise.resolve(ans); } });
      }).then(function (r) { sources[k] = { status: 'ok', data: Array.isArray(r) ? r : r.data, columns: r.columns }; })
        .catch(function (e) { console.error('source ' + k, e); sources[k] = { status: 'error', data: [] }; });
    })).then(function () { version++; run(); });
    var t, w = document.documentElement.clientWidth;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { var nw = document.documentElement.clientWidth; if (nw !== w) { w = nw; run(); } }, 120); });
  });
})();
