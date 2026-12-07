/* SCORM 2004 (3rd Ed.) — strat subțire, cu salvare locală când cursul rulează fără LMS */
(function () {
  'use strict';
  var KEY = 'vinga_neurolab_state_v1';
  function findAPI(w) {
    var n = 0;
    try {
      while (w && n < 15) {
        if (w.API_1484_11) return w.API_1484_11;
        if (w === w.parent) break;
        w = w.parent; n++;
      }
    } catch (e) { /* cross-origin parent */ }
    return null;
  }
  var api = findAPI(window);
  if (!api) { try { if (window.opener) api = findAPI(window.opener); } catch (e) { api = null; } }
  var live = false, t0 = Date.now(), dirty = false, timer = null, terminated = false, nInter = 0;

  function call(fn, a, b) {
    if (!live) return '';
    try { var r = api[fn](a === undefined ? '' : a, b); return r; } catch (e) { return ''; }
  }
  function get(k) { return live ? String(call('GetValue', k) || '') : ''; }
  function set(k, v) { if (live) { call('SetValue', k, String(v)); dirty = true; } }
  function commit() { if (live && dirty) { call('Commit', ''); dirty = false; } }
  function soon() { clearTimeout(timer); timer = setTimeout(commit, 800); }
  function iso(ms) {
    var s = Math.round(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    return 'PT' + h + 'H' + m + 'M' + (s % 60) + 'S';
  }
  function stamp() {
    var d = new Date(); function p(x) { return (x < 10 ? '0' : '') + x; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }

  var SC = {
    inLMS: false,
    init: function () {
      if (api) {
        var r;
        try { r = api.Initialize(''); } catch (e) { r = 'false'; }
        live = (String(r) === 'true') || (api.GetLastError && String(api.GetLastError()) === '103');
      }
      SC.inLMS = live;
      if (live) {
        var cs = get('cmi.completion_status');
        if (cs === 'unknown' || cs === 'not attempted' || cs === '') set('cmi.completion_status', 'incomplete');
        set('cmi.exit', 'suspend');
        nInter = parseInt(get('cmi.interactions._count'), 10) || 0;
        commit();
      }
      return live;
    },
    learnerName: function () {
      var n = get('cmi.learner_name');
      if (n && n.indexOf(',') > 0) { var p = n.split(','); n = (p[1] || '').trim() + ' ' + (p[0] || '').trim(); }
      return n.trim();
    },
    load: function () {
      var s = '';
      if (live) s = get('cmi.suspend_data');
      if (!s) { try { s = localStorage.getItem(KEY) || ''; } catch (e) { s = ''; } }
      try { return s ? JSON.parse(s) : null; } catch (e) { return null; }
    },
    location: function () { return live ? get('cmi.location') : ''; },
    save: function (state, loc) {
      var s = JSON.stringify(state);
      if (s.length > 60000) s = s.slice(0, 60000);
      try { localStorage.setItem(KEY, s); } catch (e) { /* plin sau blocat */ }
      if (live) { set('cmi.suspend_data', s); if (loc) set('cmi.location', loc); set('cmi.session_time', iso(Date.now() - t0)); soon(); }
    },
    progress: function (frac) { if (live) { set('cmi.progress_measure', Math.max(0, Math.min(1, frac)).toFixed(2)); soon(); } },
    complete: function (raw, max) {
      if (!live) return;
      set('cmi.completion_status', 'completed');
      set('cmi.success_status', 'passed');
      if (max > 0) {
        set('cmi.score.min', 0); set('cmi.score.max', max); set('cmi.score.raw', raw);
        set('cmi.score.scaled', (raw / max).toFixed(2));
      }
      commit();
    },
    interaction: function (o) {
      if (!live) return;
      var b = 'cmi.interactions.' + nInter + '.';
      set(b + 'id', o.id);
      set(b + 'type', o.type);
      set(b + 'timestamp', stamp());
      if (o.description) set(b + 'description', o.description.slice(0, 250));
      if (o.correct !== undefined && o.correct !== null) set(b + 'correct_responses.0.pattern', o.correct);
      if (o.response !== undefined) set(b + 'learner_response', String(o.response).slice(0, o.type === 'long-fill-in' ? 4000 : 250));
      if (o.result) set(b + 'result', o.result);
      nInter++; soon();
    },
    exit: function () {
      if (!live || terminated) return;
      set('cmi.exit', 'suspend'); set('cmi.session_time', iso(Date.now() - t0));
      commit(); try { set('adl.nav.request', 'exitAll'); } catch (e) { }
      terminated = true; try { api.Terminate(''); } catch (e) { }
    },
    finish: function () {
      if (!live || terminated) return;
      set('cmi.exit', 'suspend'); set('cmi.session_time', iso(Date.now() - t0)); commit();
      terminated = true; try { api.Terminate(''); } catch (e) { }
    }
  };
  window.addEventListener('pagehide', function () { SC.finish(); });
  window.addEventListener('beforeunload', function () { SC.finish(); });
  window.SC = SC;
})();
