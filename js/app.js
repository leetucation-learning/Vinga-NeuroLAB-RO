/* NeuroLab · Construim un neuron cu creionul 3D — motorul cursului (HTML + SCORM 2004, mobil întâi) */
(function () {
  'use strict';
  var D = window.COURSE, SC = window.SC;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  function h(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }
  var IP = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
    prev: '<path d="M15 18l-6-6 6-6"/>', next: '<path d="M9 18l6-6-6-6"/>',
    play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>', pause: '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none"/>',
    replay: '<path d="M3 12a9 9 0 1 0 2.6-6.4M3 4v5h5"/>',
    cc: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10.5 10.2a2.2 2.2 0 1 0 0 3.6M16.5 10.2a2.2 2.2 0 1 0 0 3.6"/>',
    text: '<path d="M5 6h14M5 10h14M5 14h10M5 18h7"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="M7 7l10 10M17 7L7 17"/>',
    share: '<circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="6" r="2.6"/><circle cx="18" cy="18" r="2.6"/><path d="M8.3 10.8l7.4-3.6M8.3 13.2l7.4 3.6"/>',
    lens: '<circle cx="10.5" cy="10.5" r="6"/><path d="M20 20l-5-5"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.4"/>', download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    print: '<path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/>', rotate: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4"/>',
    doc: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>', pen: '<path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 5H5a3 3 0 0 0 3 4M16 5h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7"/>',
    home: '<path d="M3 11l9-7 9 7v9H3z"/>', users: '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20c1-3.6 3.5-5.5 6.5-5.5s5.5 1.9 6.5 5.5M16 4.8a3.2 3.2 0 0 1 0 6.2M18 14.6c1.8.7 3 2.5 3.5 5.4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
    exit: '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>', neuron: '<circle cx="8" cy="12" r="3.2"/><path d="M5.6 9.8L3 6M5.4 14.2L3 18M8 8.8V4M11.2 12H21M17 12l3-3M17 12l3 3"/>'
  };
  function ic(n, cls) { return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (IP[n] || '') + '</svg>'; }
  var NSTEP = D.steps.length;
  var STEPCOL = ['var(--blue-ink)'].concat(D.steps.map(function (s, i) { return 'var(--s' + (i + 1) + ')'; }));
  var SEQ = D.screens.filter(function (s) { return s.id !== '8.0'; }).map(function (s) { return s.id; });
  var BY = {}; D.screens.forEach(function (s) { BY[s.id] = s; });
  var REQUIRED = D.screens.filter(function (s) { return s.step >= 1 && s.step <= NSTEP; }).map(function (s) { return s.id; });
  var SCORED = D.scored;
  var TEAM = {}; D.teams.forEach(function (t) { TEAM[t.id] = t; });
  var BASE = (function () { var s = document.currentScript && document.currentScript.src; return s ? s.replace(/js\/app\.js.*$/, '') : ''; })();
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PREVIEW = !!window.NEURO_PREVIEW;

  /* ---------------- state ---------------- */
  var state = { v: 1, cur: '0.0', from: null, visited: {}, ex: {}, team: null, pres: {}, likert: {}, sound: true, cc: false, done: false, sent: {} };
  SC.init();
  var saved = SC.load();
  if (saved && saved.v === 1) { for (var k in saved) state[k] = saved[k]; }
  var resumeAt = (saved && saved.cur && saved.cur !== '0.0') ? saved.cur : (SC.location() || null);
  state.cur = '0.0';
  var learner = SC.learnerName();
  if (learner && !state.pres.nume) state.pres.nume = learner;
  var saveT = null;
  function save() { clearTimeout(saveT); saveT = setTimeout(function () { SC.save(state, state.cur); }, 250); }
  function saveNow() { clearTimeout(saveT); SC.save(state, state.cur); }
  function exState(id) { return state.ex[id] || (state.ex[id] = {}); }
  function score() { return SCORED.reduce(function (n, id) { return n + (state.ex[id] && state.ex[id].first === true ? 1 : 0); }, 0); }
  function record(id, o) {
    if (state.sent[id]) return; state.sent[id] = 1;
    o.id = id; SC.interaction(o); save();
  }
  function stepDone(n) { return D.screens.filter(function (s) { return s.step === n; }).every(function (s) { return state.visited[s.id]; }); }
  function checkComplete() {
    var n = REQUIRED.filter(function (id) { return state.visited[id]; }).length;
    SC.progress(n / REQUIRED.length);
    if (!state.done && n === REQUIRED.length) {
      state.done = true; SC.complete(score(), SCORED.length); saveNow();
      toast('Ai parcurs toate cele trei etape. Cursul este finalizat.');
    }
  }

  /* ---------------- audio + cues ---------------- */
  var vo = $('#vo'), cur = null, rafId = null, unlocked = false;
  function revealAll() { $$('.cue', $('#screen')).forEach(function (e) { e.classList.add('on'); }); }
  function setPlayBtn(mode) {
    var b = $('#btnPlay'); if (!b) return;
    var map = { play: ['play', 'Ascultă'], pause: ['pause', 'Pauză'], replay: ['replay', 'Reia'] };
    b.innerHTML = ic(map[mode][0]) + '<span>' + map[mode][1] + '</span>';
    b.setAttribute('aria-label', mode === 'pause' ? 'Pauză narațiune' : (mode === 'replay' ? 'Reia narațiunea' : 'Ascultă narațiunea'));
  }
  function ccShow(text) {
    var c = $('#cc');
    if (!state.cc || !text) { c.hidden = true; return; }
    c.hidden = false; c.innerHTML = '<span>' + esc(text) + '</span>';
  }
  function tick() {
    if (!cur || !cur.cues) return;
    var t = vo.currentTime, idx = -1;
    for (var i = 0; i < cur.cues.length; i++) if (t >= cur.cues[i] - 0.05) idx = i;
    $$('.cue[data-cue]', $('#screen')).forEach(function (e) { if (+e.getAttribute('data-cue') <= idx) e.classList.add('on'); });
    ccShow(cur.narr[idx] || '');
    if (!vo.paused) rafId = requestAnimationFrame(tick);
  }
  function stopAudio() { try { vo.pause(); } catch (e) { } cancelAnimationFrame(rafId); ccShow(''); }
  function playCurrent(fromStart) {
    if (!cur || !cur.audio) return;
    if (fromStart || vo.getAttribute('data-src') !== cur.audio) { vo.src = BASE + cur.audio; vo.setAttribute('data-src', cur.audio); vo.currentTime = 0; }
    var p = vo.play();
    unlocked = true;
    if (p && p.catch) p.catch(function () { revealAll(); setPlayBtn('play'); });
  }
  vo.addEventListener('play', function () { setPlayBtn('pause'); cancelAnimationFrame(rafId); rafId = requestAnimationFrame(tick); });
  vo.addEventListener('pause', function () { cancelAnimationFrame(rafId); if (!vo.ended) { setPlayBtn('play'); revealAll(); ccShow(''); } });
  vo.addEventListener('ended', function () { setPlayBtn('replay'); revealAll(); ccShow(''); });
  vo.addEventListener('error', function () { revealAll(); setPlayBtn('play'); });

  /* ---------------- navigation ---------------- */
  function seqIndex(id) { return SEQ.indexOf(id); }
  var cleanup = [];
  function go(id, opts) {
    opts = opts || {};
    if (!BY[id]) return;
    stopAudio();
    cleanup.forEach(function (f) { try { f(); } catch (e) { } }); cleanup = [];
    if (id === '8.0' && state.cur !== '8.0') state.from = state.cur;
    var first = !state.visited[id];
    if (id !== '0.0') { state.cur = id; state.visited[id] = true; }
    cur = BY[id];
    render(cur);
    window.scrollTo(0, 0);
    var t = $('#screen h1'); if (t && !opts.noFocus) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
    if (cur.audio && state.sound && (first || opts.play) && unlockedOK()) { playCurrent(true); }
    else { revealAll(); setPlayBtn('play'); }
    if (id !== '0.0') { checkComplete(); saveNow(); }
  }
  function unlockedOK() { return unlocked || navigator.userActivation === undefined || (navigator.userActivation && navigator.userActivation.hasBeenActive); }
  function next() {
    if (state.cur === '8.0') return go('9.0');
    var i = seqIndex(state.cur); if (i >= 0 && i < SEQ.length - 1) go(SEQ[i + 1]);
  }
  function prev() {
    if (state.cur === '8.0') return go(state.from && state.from !== '8.0' ? state.from : '9.0');
    var i = seqIndex(state.cur); if (i > 0) go(SEQ[i - 1]);
  }

  /* ---------------- chrome ---------------- */
  function updateChrome(s) {
    document.body.classList.toggle('start', s.id === '0.0');
    document.documentElement.style.setProperty('--step', STEPCOL[s.step >= 1 && s.step <= NSTEP ? s.step : 0]);
    var st = $('#topStep');
    if (s.step >= 1 && s.step <= NSTEP) st.textContent = 'Etapa ' + s.step + ' din ' + NSTEP + ' · ' + D.steps[s.step - 1].name;
    else if (s.id === '8.0') st.textContent = 'Pentru profesori';
    else if (s.id === '9.0') st.textContent = 'Final și materiale';
    else st.textContent = 'NeuroLab';
    var pr = $('#topProg'); pr.innerHTML = '';
    for (var n = 1; n <= NSTEP; n++) {
      var i = document.createElement('i'); i.style.setProperty('--c', STEPCOL[n]);
      if (stepDone(n)) i.className = 'on'; if (s.step === n) i.className += ' cur on'; pr.appendChild(i);
    }
    var ix = seqIndex(s.id);
    $('#topCount').textContent = ix > 0 ? ix + ' / ' + (SEQ.length - 1) : '';
    $('#btnPrev').disabled = (ix <= 1 && s.id !== '8.0');
    var nb = $('#btnNext'); nb.disabled = (s.id === '9.0');
    nb.innerHTML = '<span>' + (s.id === SEQ[SEQ.length - 2] || s.id === '8.0' ? 'Final' : 'Înainte') + '</span>' + ic('next');
    $('#btnPlay').disabled = !s.audio; $('#btnText').disabled = !(s.narr && s.narr.length);
    $('#btnCC').setAttribute('aria-pressed', state.cc ? 'true' : 'false');
  }

  /* ---------------- render ---------------- */
  var R = {};
  function blockEl(b, s) {
    var fn = R[b.t]; if (!fn) return null;
    var el = fn(b, s); if (!el) return null;
    el.classList.add('blk');
    if (b.cue !== undefined && s.audio) { el.classList.add('cue'); el.setAttribute('data-cue', b.cue); }
    return el;
  }
  function render(s) {
    updateChrome(s);
    var root = $('#screen'); root.innerHTML = '';
    var sc = document.createElement('div'); sc.className = 'screen wrap'; sc.id = 'scr-' + s.id.replace('.', '-');
    if (s.type === 'start') { root.appendChild(renderStart()); requestAnimationFrame(layoutAll); return; }
    if (s.kicker) sc.appendChild(h('<p class="kicker"><span class="dot" aria-hidden="true"></span>' + esc(s.kicker) + '</p>'));
    sc.appendChild(h('<h1>' + esc(s.title) + '</h1>'));
    (s.blocks || []).forEach(function (b) { var e = blockEl(b, s); if (e) sc.appendChild(e); });
    if (s.type === 'final') renderFinal(sc);
    root.appendChild(sc);
    requestAnimationFrame(layoutAll);
  }
  function layoutAll() { $$('#screen .neuron-svg').forEach(function (svg) { if (!svg.getAttribute('data-my')) { if (layoutMyelin(svg)) svg.setAttribute('data-my', '1'); } }); }

  R.p = function (b) { return h('<p>' + md(b.text) + '</p>'); };
  R.lead = function (b) { return h('<p class="lead">' + md(b.text) + '</p>'); };
  R.img = function (b) {
    if (b.group && window.NEURO_HIDE_GROUP) return h('<figure><div class="ph hero">' + neuronSVG({ label: 'Desenul unui neuron' }) + '</div><figcaption>Fotografia de grup cu neuronul NeuroLab e disponibilă în cursul din LMS.</figcaption></figure>');
    var ss = b.srcset ? ' srcset="' + b.srcset + '" sizes="(min-width: 760px) 720px, 100vw"' : '';
    return h('<figure class="' + (b.cls || '') + '"><div class="ph"><img src="' + b.src + '"' + ss + ' alt="' + esc(b.alt) + '" loading="lazy" decoding="async"></div>' + (b.cap ? '<figcaption>' + md(b.cap) + '</figcaption>' : '') + '</figure>');
  };
  R.note = function (b) { return h('<div class="note ' + (b.kind || '') + '">' + ic(b.kind === 'safety' ? 'warn' : 'info') + '<p>' + md(b.text) + '</p></div>'); };
  R.list = function (b) { return h('<ul class="list">' + b.items.map(function (t) { return '<li>' + ic('check') + '<span>' + md(t) + '</span></li>'; }).join('') + '</ul>'); };
  R.counters = function (b) {
    var el = h('<div class="counters">' + b.items.map(function (it) { return '<div class="counter"><b data-n="' + it.n + '">' + it.n + '</b><span>' + esc(it.label) + '</span></div>'; }).join('') + '</div>');
    if (!reduced) {
      var done = false;
      var run = function () {
        if (done) return; done = true;
        $$('b[data-n]', el).forEach(function (bb) {
          var n = +bb.getAttribute('data-n'), t0 = performance.now();
          (function step(t) { var k = Math.min(1, (t - t0) / 1200); bb.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
        });
      };
      var mo = new MutationObserver(function () { if (el.classList.contains('on') || !el.classList.contains('cue')) { run(); mo.disconnect(); } });
      mo.observe(el, { attributes: true, attributeFilter: ['class'] });
      setTimeout(function () { if (!el.classList.contains('cue') || el.classList.contains('on')) run(); }, 50);
    }
    return el;
  };

  /* ---------- neuron (SVG desenat în cod: corp, dendrite, axon, mielină, terminații, celula următoare) ---------- */
  var NV = { w: 430, h: 230 };
  var NP = {
    soma: [92, 115],
    dend: [
      ['M92 115 L86 58', 'M86 58 L70 34 M86 58 L100 30 M70 34 L60 20 M70 34 L76 16'],
      ['M92 115 L48 82', 'M48 82 L22 74 M48 82 L36 56 M22 74 L10 62 M22 74 L8 84'],
      ['M92 115 L40 120', 'M40 120 L14 108 M40 120 L16 138 M14 108 L4 98'],
      ['M92 115 L56 162', 'M56 162 L30 178 M56 162 L52 196 M30 178 L14 174 M30 178 L22 200'],
      ['M92 115 L102 174', 'M102 174 L88 206 M102 174 L124 202'],
      ['M92 115 L126 70', 'M126 70 L124 42 M126 70 L150 56']
    ],
    axon: 'M120 118 C 160 130, 182 98, 222 106 S 292 132, 332 114',
    term: [['M332 114 C 345 102, 352 92, 362 84', 364, 82], ['M332 114 C 348 110, 358 106, 370 103', 372, 103], ['M332 114 C 348 122, 358 126, 368 130', 370, 131], ['M332 114 C 342 128, 348 140, 354 150', 356, 152]],
    next: 'M432 117 L404 117 M404 117 L384 84 M404 117 L386 103 M404 117 L384 131 M410 117 L370 165 M404 117 L414 92'
  };
  var PARTS = [
    { id: 'corp', team: 't1', name: 'Corpul celular și nucleul', col: '#7C3AED', extra: 'E centrul neuronului: din el pornesc dendritele și axonul.' },
    { id: 'dendrite', team: 't2', name: 'Dendritele', col: '#A855F7', extra: 'Un neuron poate avea multe dendrite, ramificate ca un copac.' },
    { id: 'axon', team: 't3', name: 'Axonul', col: '#D49A00', extra: 'Un neuron are de obicei un singur axon, care poate fi foarte lung.' },
    { id: 'mielina', team: 't4', name: 'Teaca de mielină', col: '#0891B2', extra: 'Între segmente rămân mici spații: nodurile Ranvier.' },
    { id: 'terminatii', team: 't5', name: 'Terminațiile axonale și sinapsa', col: '#EA580C', extra: '' }
  ];
  var nid = 0;
  function neuronSVG(opts) {
    opts = opts || {}; var p = 'n' + (++nid);
    var s = '<svg class="neuron-svg" viewBox="0 0 ' + NV.w + ' ' + NV.h + '" ' + (opts.label ? 'role="img" aria-label="' + esc(opts.label) + '"' : 'aria-hidden="true" focusable="false"') + '>' +
      '<defs><pattern id="' + p + 'm" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 3h6M3 0v6" stroke="#E9D5FF" stroke-width=".9" opacity=".55"/></pattern>' +
      '<pattern id="' + p + 'o" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 2h4M2 0v4" stroke="#FFE0B2" stroke-width=".8"/></pattern>' +
      '<filter id="' + p + 'g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs>';
    // celula următoare (sinapsă)
    s += '<g class="part p-terminatii nx"><path d="' + NP.next + '" stroke="#C4B5FD" stroke-width="5" fill="none" stroke-linecap="round"/></g>';
    // dendrite
    s += '<g class="part p-dendrite">' + NP.dend.map(function (d) { return '<path d="' + d[0] + '" stroke="#9333EA" stroke-width="9" fill="none" stroke-linecap="round"/><path d="' + d[1] + '" stroke="#A855F7" stroke-width="4.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }).join('') + '</g>';
    // axon
    s += '<g class="part p-axon"><path d="' + NP.axon + '" stroke="#A16207" stroke-width="10" fill="none" stroke-linecap="round"/><path class="ax-core" d="' + NP.axon + '" stroke="#FACC15" stroke-width="7" fill="none" stroke-linecap="round"/></g>';
    // mielina (segmente puse cu stroke-dasharray, calculate după lungimea axonului)
    s += '<g class="part p-mielina"><path class="my" d="' + NP.axon + '" stroke="#0E7490" stroke-width="15" fill="none"/><path class="my" d="' + NP.axon + '" stroke="#22D3EE" stroke-width="12.5" fill="none"/>' +
      '<path class="my mesh" d="' + NP.axon + '" stroke="#CFFAFE" stroke-width="12.5" fill="none" opacity=".55"/></g>';
    // terminații
    s += '<g class="part p-terminatii">' + NP.term.map(function (t) { return '<path d="' + t[0] + '" stroke="#EAB308" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="' + t[1] + '" cy="' + t[2] + '" r="5.6" fill="#F97316" stroke="#C2410C" stroke-width="1.2"/><circle cx="' + t[1] + '" cy="' + t[2] + '" r="5" fill="url(#' + p + 'o)"/>'; }).join('') + '</g>';
    // corp celular + nucleu
    s += '<g class="part p-corp"><circle cx="92" cy="115" r="31" fill="#7E22CE" stroke="#581C87" stroke-width="2"/><circle cx="92" cy="115" r="31" fill="url(#' + p + 'm)"/>' +
      '<circle cx="92" cy="115" r="21" fill="none" stroke="#C084FC" stroke-width="1.4" stroke-dasharray="3 3"/>' +
      '<circle cx="92" cy="115" r="12.5" fill="#F97316" stroke="#C2410C" stroke-width="1.5"/><circle cx="92" cy="115" r="12" fill="url(#' + p + 'o)"/></g>';
    if (opts.hits) {
      s += '<g class="hits" fill="none" stroke="transparent">' +
        '<path data-part="terminatii" d="' + NP.next + '" stroke-width="16"/>' +
        '<path data-part="dendrite" d="' + NP.dend.map(function (d) { return d[0] + ' ' + d[1]; }).join(' ') + '" stroke-width="18" stroke-linecap="round"/>' +
        '<path data-part="axon" d="' + NP.axon + '" stroke-width="24"/>' +
        '<path data-part="mielina" class="my-hit" d="' + NP.axon + '" stroke-width="24"/>' +
        '<g data-part="terminatii">' + NP.term.map(function (t) { return '<path d="' + t[0] + '" stroke-width="16"/><circle cx="' + t[1] + '" cy="' + t[2] + '" r="11" fill="transparent"/>'; }).join('') + '</g>' +
        '<circle data-part="corp" cx="92" cy="115" r="34" fill="transparent"/></g>';
    }
    s += '<g class="msg" style="display:none"><circle r="9" fill="#FDE68A" filter="url(#' + p + 'g)"/><circle r="4.6" fill="#fff" stroke="#EA580C" stroke-width="2"/></g>' +
      '<g class="nt" style="display:none"><circle r="2" fill="#EA580C"/><circle r="2" fill="#EA580C"/><circle r="2" fill="#EA580C"/></g>';
    if (opts.hero && !reduced) {
      s += '<circle r="4.2" fill="#fff" stroke="#EA580C" stroke-width="2"><animateMotion dur="5.5s" repeatCount="indefinite" path="M14 108 L40 120 L80 116 L120 118 C 160 130, 182 98, 222 106 S 292 132, 332 114 C 348 110, 358 106, 372 103 L386 104 L404 117 L432 117"/></circle>';
    }
    return s + '</svg>';
  }
  // segmentele de mielină: 5 manșoane, cu noduri Ranvier între ele; întoarce pozițiile nodurilor (lungimi pe axon)
  function layoutMyelin(svg) {
    var ax = $('.ax-core', svg); if (!ax || !ax.getTotalLength) return null;
    var L = ax.getTotalLength(), start = 16, end = 22, n = 5, gap = 7;
    var seg = (L - start - end - (n - 1) * gap) / n, dash = ['0', String(start)];
    for (var i = 0; i < n; i++) { dash.push(seg.toFixed(2)); dash.push(String(i < n - 1 ? gap : L)); }
    $$('.my, .my-hit', svg).forEach(function (pth) { pth.setAttribute('stroke-dasharray', dash.join(' ')); });
    $$('.mesh', svg).forEach(function (pth) { pth.setAttribute('stroke-dasharray', dash.join(' ')); pth.style.strokeDasharray = ''; });
    var nodes = []; for (var k = 1; k < n; k++) nodes.push(start + k * seg + (k - 0.5) * gap);
    return { L: L, nodes: nodes, start: start, endMy: L - end };
  }
  R.neuron = function (b) {
    var st = exState(b.id); st.seen = st.seen || [];
    var el = h('<div class="ex neuron"><div class="n-stage">' + neuronSVG({ hits: true, label: 'Desenul unui neuron: corpul celular cu nucleul, dendritele, axonul cu teaca de mielină, terminațiile axonale și, alături, celula următoare.' }) + '</div>' +
      '<p class="q n-q">Atinge o parte a neuronului sau alege-o din listă.</p><div class="n-legend" role="group" aria-label="Părțile neuronului"></div>' +
      '<div class="n-panel" id="np-' + b.id + '" role="region" aria-live="polite" aria-label="Despre partea aleasă" hidden></div>' +
      '<div class="n-path"><button type="button" class="btn n-run">' + ic('spark') + 'Arată drumul mesajului</button><ol class="n-steps" aria-label="Drumul mesajului prin neuron">' +
      ['Dendritele primesc semnalul.', 'Corpul celular integrează informațiile.', 'Axonul conduce impulsul; pe mielină, impulsul sare din nod în nod.', 'Terminațiile axonale transmit semnalul.', 'La sinapsă, semnalul trece spațiul mic spre celula următoare.'].map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
      '</ol></div><div class="fb" role="status" aria-live="polite"></div></div>');
    var svg = $('svg', el), leg = $('.n-legend', el), panel = $('.n-panel', el), fbe = $('.fb', el), run = $('.n-run', el), steps = $$('.n-steps li', el);
    var geo = null;
    function lay() { if (!geo) geo = layoutMyelin(svg); }
    requestAnimationFrame(lay); setTimeout(lay, 60);
    function select(pid, fromSvg) {
      var P = PARTS.filter(function (x) { return x.id === pid; })[0], T = TEAM[P.team];
      svg.setAttribute('data-sel', pid);
      $$('button', leg).forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-part') === pid ? 'true' : 'false'); });
      panel.hidden = false; panel.style.setProperty('--c', T.ink);
      panel.innerHTML = '<img src="' + T.img + '" alt="" loading="lazy"><div><p class="n-team">Echipa ' + T.n + ' · ' + esc(T.name) + '</p><h2>' + esc(P.name) + '</h2><p>' + esc(T.bio) + (P.extra ? ' ' + esc(P.extra) : '') + '</p></div>';
      if (st.seen.indexOf(pid) < 0) { st.seen.push(pid); save(); }
      $$('button', leg).forEach(function (x) { if (st.seen.indexOf(x.getAttribute('data-part')) >= 0) x.classList.add('seen'); });
      if (st.seen.length === PARTS.length) {
        fb(fbe, true, 'Ai explorat toate cele cinci părți. Acum urmărește drumul mesajului.', 'Gata.');
        record(b.id, { type: 'other', response: 'toate', description: 'Explorarea neuronului: cele cinci părți' });
      }
      if (fromSvg && window.innerWidth < 760) panel.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    }
    PARTS.forEach(function (P) {
      var bt = h('<button type="button" class="n-chip' + (st.seen.indexOf(P.id) >= 0 ? ' seen' : '') + '" data-part="' + P.id + '" aria-pressed="false" aria-controls="np-' + b.id + '" style="--c:' + P.col + '"><i aria-hidden="true"></i>' + esc(P.name.replace(' și nucleul', '').replace(' și sinapsa', '')) + '<span class="chk">' + ic('check') + '</span></button>');
      bt.addEventListener('click', function () { select(P.id); });
      leg.appendChild(bt);
    });
    $$('.hits [data-part]', svg).forEach(function (g) { g.addEventListener('click', function (e) { e.stopPropagation(); select(g.getAttribute('data-part'), true); }); });
    if (st.seen.length === PARTS.length) fb(fbe, true, 'Ai explorat toate cele cinci părți.', 'Gata.');
    // drumul mesajului
    var anim = null;
    function stop() { if (anim) cancelAnimationFrame(anim); anim = null; }
    cleanup.push(stop);
    run.addEventListener('click', function () {
      lay(); stop(); svg.removeAttribute('data-sel'); $$('button', leg).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      var dot = $('.msg', svg), nt = $('.nt', svg), ax = $('.ax-core', svg);
      var tmp = document.createElementNS('http://www.w3.org/2000/svg', 'path'); tmp.setAttribute('d', 'M14 108 L40 120 L80 116'); tmp.setAttribute('fill', 'none'); svg.appendChild(tmp);
      var tmp2 = document.createElementNS('http://www.w3.org/2000/svg', 'path'); tmp2.setAttribute('d', NP.term[1][0]); tmp2.setAttribute('fill', 'none'); svg.appendChild(tmp2);
      function onPath(pth, l) { var q = pth.getPointAtLength(l); return [q.x, q.y]; }
      // cadre: [durată ms, funcție(k) -> [x,y], pas]
      var A = [];
      A.push([900, function (k) { return onPath(tmp, k * tmp.getTotalLength()); }, 0]);
      A.push([700, function (k) { return [80 + k * 40, 116 + 2 * Math.sin(k * Math.PI)]; }, 1]);
      var hops = [0, geo ? geo.start : 16].concat(geo ? geo.nodes : []).concat([geo ? geo.endMy : 200]);
      for (var i = 0; i < hops.length - 1; i++) (function (a, z, slow) { A.push([slow ? 420 : 300, function (k) { var e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; return onPath(ax, a + (z - a) * e); }, 2]); })(hops[i], hops[i + 1], i === 0);
      A.push([300, function (k) { var L = ax.getTotalLength(), a = geo ? geo.endMy : L - 20; return onPath(ax, a + (L - a) * k); }, 2]);
      A.push([650, function (k) { return onPath(tmp2, k * tmp2.getTotalLength()); }, 3]);
      A.push([1100, function (k) { return [372 + k * 14, 103 + k * 1]; }, 4]);
      var total = A.reduce(function (n, a) { return n + a[0]; }, 0);
      run.disabled = true; dot.style.display = ''; svg.classList.add('running');
      if (reduced) {
        steps.forEach(function (li) { li.classList.add('on'); });
        dot.style.display = 'none'; run.disabled = false; run.innerHTML = ic('replay') + 'Arată din nou'; svg.classList.remove('running');
        record('drum_mesaj', { type: 'other', response: 'vazut', description: 'Drumul mesajului prin neuron' });
        tmp.remove(); tmp2.remove(); return;
      }
      steps.forEach(function (li) { li.classList.remove('on', 'now'); });
      var t0 = performance.now();
      function frame(t) {
        var e = t - t0, acc = 0, idx = A.length - 1, k = 1;
        for (var i = 0; i < A.length; i++) { if (e < acc + A[i][0]) { idx = i; k = (e - acc) / A[i][0]; break; } acc += A[i][0]; }
        var pt = A[idx][1](Math.max(0, Math.min(1, k)));
        dot.setAttribute('transform', 'translate(' + pt[0].toFixed(1) + ' ' + pt[1].toFixed(1) + ')');
        var sp = A[idx][2];
        steps.forEach(function (li, j) { li.classList.toggle('on', j <= sp); li.classList.toggle('now', j === sp); });
        svg.setAttribute('data-flow', ['dendrite', 'corp', 'axon', 'terminatii', 'terminatii'][sp]);
        if (sp === 4) { nt.style.display = ''; $$('circle', nt).forEach(function (c, j) { c.setAttribute('cx', 372 + k * 13); c.setAttribute('cy', 103 + (j - 1) * 5 * k); c.setAttribute('opacity', 1 - k * .6); }); }
        if (e < total) anim = requestAnimationFrame(frame);
        else {
          anim = null; dot.style.display = 'none'; nt.style.display = 'none'; svg.removeAttribute('data-flow'); svg.classList.remove('running');
          steps.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
          run.disabled = false; run.innerHTML = ic('replay') + 'Arată din nou'; tmp.remove(); tmp2.remove();
          record('drum_mesaj', { type: 'other', response: 'vazut', description: 'Drumul mesajului prin neuron' });
        }
      }
      anim = requestAnimationFrame(frame);
    });
    return el;
  };
  R.teamstrip = function () {
    return h('<ul class="teamstrip" aria-label="Cele cinci echipe">' + D.teams.map(function (t) {
      return '<li style="--c:' + t.color + '"><div class="ph"><img src="' + t.img + '" alt="" loading="lazy"></div><b>' + t.n + '</b><span>' + esc(t.part) + '</span></li>';
    }).join('') + '</ul>');
  };

  /* ---------- feedback helper ---------- */
  function fb(el, ok, text, head) {
    el.className = 'fb show ' + (ok ? 'ok' : 'ko');
    el.innerHTML = ic(ok ? 'check' : 'x') + '<p><strong>' + (head || (ok ? 'Corect.' : 'Nu încă.')) + '</strong> ' + md(text) + '</p>';
  }

  /* ---------- choice ---------- */
  R.choice = function (b) {
    var st = exState(b.id);
    var el = h('<fieldset class="ex"><legend>' + (b.img ? '<img class="q-img" src="' + b.img + '" alt="' + esc(b.imgAlt || '') + '" loading="lazy">' : '') + '<span>' + md(b.q) + '</span></legend><div class="opts"></div><div class="fb" role="status" aria-live="polite"></div></fieldset>');
    var box = $('.opts', el), fbe = $('.fb', el);
    b.options.forEach(function (o) {
      var btn = h('<button type="button" class="opt" aria-pressed="false"><span>' + esc(o.text) + '</span><span class="mark"></span></button>');
      function show() { $$('.opt', box).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); x.classList.remove('ok', 'ko'); $('.mark', x).innerHTML = ''; }); btn.setAttribute('aria-pressed', 'true'); btn.classList.add(o.ok ? 'ok' : 'ko'); $('.mark', btn).innerHTML = ic(o.ok ? 'check' : 'x'); fb(fbe, o.ok, o.fb, o.ok ? 'Bine ales.' : 'Nu chiar.'); }
      btn.addEventListener('click', function () {
        show();
        if (st.first === undefined) {
          st.first = !!o.ok;
          record(b.id, { type: 'choice', response: o.id, result: o.ok ? 'correct' : 'incorrect', correct: b.options.filter(function (x) { return x.ok; })[0].id, description: b.q });
        }
        st.sel = o.id; if (o.ok) st.ok = true; save();
      });
      box.appendChild(btn);
      if (st.sel === o.id) setTimeout(show, 0);
    });
    return el;
  };

  /* ---------- match (tap-tap) ---------- */
  R.match = function (b) {
    var st = exState(b.id); st.pairs = st.pairs || {};
    var el = h('<div class="ex"><p class="q">' + md(b.q) + '</p><div class="m-left text"></div><div class="m-right" role="group" aria-label="Variante"></div>' +
      '<p class="m-status" aria-live="polite"></p><div class="btns"><button type="button" class="btn chk" disabled>Verifică</button><button type="button" class="btn sec rst" hidden>Încearcă din nou</button></div><div class="fb" role="status" aria-live="polite"></div></div>');
    var L = $('.m-left', el), Rt = $('.m-right', el), status = $('.m-status', el), chk = $('.chk', el), rst = $('.rst', el), fbe = $('.fb', el);
    var sel = null, checked = false;
    var rmap = {}; b.right.forEach(function (r, i) { rmap[r.id] = { text: r.text, n: i + 1 }; });
    function draw() {
      $$('.m-item', L).forEach(function (it) {
        var id = it.getAttribute('data-id'), p = st.pairs[id];
        $('.as', it).textContent = p ? '→ ' + rmap[p].n + '. ' + rmap[p].text : '';
        it.setAttribute('aria-pressed', sel === id ? 'true' : 'false');
        it.setAttribute('aria-label', (it.getAttribute('data-label') || '') + (p ? '. Potrivit cu: ' + rmap[p].text : '. Nepotrivit încă'));
      });
      $$('.m-target', Rt).forEach(function (t) { t.classList.toggle('armed', !!sel); });
      chk.disabled = Object.keys(st.pairs).length < b.left.length || checked;
    }
    b.left.forEach(function (l) {
      var it = h('<button type="button" class="m-item" data-id="' + l.id + '" data-label="' + esc(l.text) + '"><span class="t">' + (l.dot ? '<i class="mdot" style="background:' + l.dot + '" aria-hidden="true"></i>' : '') + esc(l.text) + '</span><span class="as"></span><span class="badge"></span></button>');
      it.addEventListener('click', function () {
        if (checked) return;
        sel = (sel === l.id) ? null : l.id;
        status.textContent = sel ? 'Acum atinge varianta potrivită.' : '';
        draw();
      });
      L.appendChild(it);
    });
    b.right.forEach(function (r, i) {
      var t = h('<button type="button" class="m-target"><span class="n">' + (i + 1) + '</span><span>' + esc(r.text) + '</span></button>');
      t.addEventListener('click', function () {
        if (checked) return;
        if (!sel) { status.textContent = 'Atinge mai întâi un element din listă.'; return; }
        Object.keys(st.pairs).forEach(function (k) { if (st.pairs[k] === r.id) delete st.pairs[k]; });
        st.pairs[sel] = r.id; var nextOpen = b.left.filter(function (l) { return !st.pairs[l.id]; })[0];
        sel = null; status.textContent = 'Potrivire salvată.'; draw(); save();
        if (nextOpen) { var nx = $('.m-item[data-id="' + nextOpen.id + '"]', L); if (nx) nx.focus({ preventScroll: true }); } else chk.focus({ preventScroll: true });
      });
      Rt.appendChild(t);
    });
    chk.addEventListener('click', function () {
      checked = true; var good = 0;
      $$('.m-item', L).forEach(function (it) {
        var id = it.getAttribute('data-id'), ok = st.pairs[id] === id; if (ok) good++;
        it.classList.toggle('ok', ok); it.classList.toggle('ko', !ok); $('.badge', it).innerHTML = ic(ok ? 'check' : 'x');
      });
      var all = good === b.left.length;
      fb(fbe, all, all ? b.ok : (good + ' din ' + b.left.length + ' potriviri sunt corecte. ' + b.ko));
      if (st.first === undefined) {
        st.first = all;
        record(b.id, { type: 'matching', response: b.left.map(function (l) { return l.id + '[.]' + (st.pairs[l.id] || ''); }).join('[,]'), correct: b.left.map(function (l) { return l.id + '[.]' + l.id; }).join('[,]'), result: all ? 'correct' : 'incorrect', description: b.q });
      }
      st.ok = all; rst.hidden = all; chk.hidden = all; save(); draw();
    });
    rst.addEventListener('click', function () {
      checked = false;
      $$('.m-item', L).forEach(function (it) { var id = it.getAttribute('data-id'); if (it.classList.contains('ko')) delete st.pairs[id]; it.classList.remove('ok', 'ko'); $('.badge', it).innerHTML = ''; });
      fbe.className = 'fb'; rst.hidden = true; chk.hidden = false; status.textContent = 'Am păstrat potrivirile corecte. Refă-le pe celelalte.'; draw(); save();
    });
    draw();
    if (st.ok) { setTimeout(function () { chk.disabled = false; chk.click(); }, 0); }
    return el;
  };

  /* ---------- sort ---------- */
  R.sort = function (b) {
    var st = exState(b.id); st.ch = st.ch || {};
    var el = h('<div class="ex"><p class="q">' + md(b.q) + '</p><div class="s-items"></div><div class="btns"><button type="button" class="btn chk" disabled>Verifică</button></div><div class="fb" role="status" aria-live="polite"></div></div>');
    var box = $('.s-items', el), chk = $('.chk', el), fbe = $('.fb', el);
    function ready() { chk.disabled = Object.keys(st.ch).length < b.items.length; }
    b.items.forEach(function (it) {
      var row = h('<div class="s-item" role="group" aria-label="' + esc(it.text) + '"><div class="t">' + esc(it.text) + '</div><div class="seg"></div><p class="s-why"></p></div>');
      b.bins.forEach(function (bin) {
        var bt = h('<button type="button" aria-pressed="' + (st.ch[it.id] === bin.id) + '">' + ic(bin.id === 'da' ? 'check' : 'x') + esc(bin.label) + '</button>');
        bt.addEventListener('click', function () {
          st.ch[it.id] = bin.id; $$('button', $('.seg', row)).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); bt.setAttribute('aria-pressed', 'true');
          row.classList.remove('ok', 'ko'); $('.s-why', row).innerHTML = ''; ready(); save();
        });
        $('.seg', row).appendChild(bt);
      });
      row.setAttribute('data-id', it.id); box.appendChild(row);
    });
    chk.addEventListener('click', function () {
      var good = 0;
      b.items.forEach(function (it) {
        var row = $('.s-item[data-id="' + it.id + '"]', box), ok = st.ch[it.id] === it.bin; if (ok) good++;
        row.classList.toggle('ok', ok); row.classList.toggle('ko', !ok);
        $('.s-why', row).innerHTML = ic(ok ? 'check' : 'x') + '<span>' + (ok ? '' : '<strong>Mai bine: ' + esc(b.bins.filter(function (x) { return x.id === it.bin; })[0].label) + '.</strong> ') + esc(it.why) + '</span>';
      });
      var all = good === b.items.length;
      fb(fbe, all, all ? 'Toate alegerile sunt potrivite. Așa lucrezi sigur și piesele ies bine.' : good + ' din ' + b.items.length + ' sunt potrivite. Citește explicațiile, schimbă alegerile și verifică din nou.');
      if (st.first === undefined) {
        st.first = all;
        record(b.id, { type: 'matching', response: b.items.map(function (it) { return it.id + '[.]' + (st.ch[it.id] || ''); }).join('[,]'), correct: b.items.map(function (it) { return it.id + '[.]' + it.bin; }).join('[,]'), result: all ? 'correct' : 'incorrect', description: b.q });
      }
      st.ok = all; save();
    });
    ready();
    if (st.ok) setTimeout(function () { chk.click(); }, 0);
    return el;
  };

  /* ---------- order ---------- */
  R.order = function (b) {
    var st = exState(b.id); st.seq = st.seq || [];
    if (!st.shuf) { st.shuf = b.items.map(function (x) { return x.id; }); for (var i = st.shuf.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = st.shuf[i]; st.shuf[i] = st.shuf[j]; st.shuf[j] = t; } if (st.shuf.join() === b.items.map(function (x) { return x.id; }).join()) st.shuf.reverse(); }
    var txt = {}; b.items.forEach(function (x) { txt[x.id] = x.text; });
    var el = h('<div class="ex"><p class="q">' + md(b.q) + '</p><p class="o-label">Ordinea ta</p><ol class="o-seq"></ol><p class="o-label">Etapele</p><div class="o-pool"></div>' +
      '<div class="btns"><button type="button" class="btn chk" disabled>Verifică</button><button type="button" class="btn sec rst">Reia</button></div><div class="fb" role="status" aria-live="polite"></div></div>');
    var seq = $('.o-seq', el), pool = $('.o-pool', el), chk = $('.chk', el), rst = $('.rst', el), fbe = $('.fb', el), checked = false;
    function draw() {
      seq.innerHTML = ''; pool.innerHTML = '';
      for (var k = 0; k < b.items.length; k++) {
        var id = st.seq[k];
        var li = document.createElement('li');
        if (id) {
          var bt = h('<button type="button" class="o-slot" aria-label="Poziția ' + (k + 1) + ': ' + esc(txt[id]) + '. Atinge ca să o scoți."><span>' + esc(txt[id]) + '</span></button>');
          (function (kk) { bt.addEventListener('click', function () { if (checked) return; st.seq.splice(kk, 1); draw(); save(); }); })(k);
          if (checked) bt.classList.add(b.items[k].id === id ? 'ok' : 'ko');
          li.appendChild(bt);
        } else li.appendChild(h('<div class="o-slot empty">Atinge o etapă de mai jos</div>'));
        seq.appendChild(li);
      }
      st.shuf.forEach(function (id) {
        if (st.seq.indexOf(id) >= 0) return;
        var bt = h('<button type="button">' + esc(txt[id]) + '</button>');
        bt.addEventListener('click', function () { st.seq.push(id); draw(); save(); var f = $('.o-pool button', el) || chk; f.focus(); });
        pool.appendChild(bt);
      });
      chk.disabled = st.seq.length < b.items.length || checked;
    }
    chk.addEventListener('click', function () {
      checked = true; var good = 0; b.items.forEach(function (x, k) { if (st.seq[k] === x.id) good++; });
      var all = good === b.items.length; draw();
      fb(fbe, all, all ? b.ok : good + ' din ' + b.items.length + ' etape sunt la locul lor. ' + b.ko);
      if (st.first === undefined) {
        st.first = all;
        record(b.id, { type: 'sequencing', response: st.seq.join('[,]'), correct: b.items.map(function (x) { return x.id; }).join('[,]'), result: all ? 'correct' : 'incorrect', description: b.q });
      }
      st.ok = all; save();
    });
    rst.addEventListener('click', function () { checked = false; st.seq = []; fbe.className = 'fb'; draw(); save(); });
    draw();
    if (st.ok && st.seq.length === b.items.length) setTimeout(function () { chk.disabled = false; chk.click(); }, 0);
    return el;
  };

  /* ---------- echipele ---------- */
  function sheetHTML(t) {
    return '<div class="sheet" style="--c:' + t.ink + ';--cl:' + t.color + '"><div class="sheet-top"><img src="' + t.img + '" alt="' + esc(t.alt) + '"><div><p class="n-team">NeuroLab · Echipa ' + t.n + '</p><h2>' + esc(t.name) + '</h2><p class="sheet-part">' + esc(t.part) + ' · ' + t.size + ' elevi</p></div></div>' +
      '<h3>' + ic('pen') + 'Ce construim cu creioanele 3D</h3><p>' + esc(t.build) + '</p>' +
      '<h3>' + ic('neuron') + 'Ce trebuie să știm din biologie</h3><p>' + esc(t.bio) + '</p>' +
      '<h3>' + ic('spark') + 'Provocarea echipei</h3><p class="chal">' + esc(t.challenge) + '</p>' +
      '<p class="sheet-end">' + ic('users') + '<span>La final: fixați piesele pe suportul comun și explicați colegilor rolul componentei voastre.</span></p></div>';
  }
  R.teams = function (b) {
    var el = h('<div><div class="teams" role="group" aria-label="Alege echipa"></div><div class="team-sheet" aria-live="polite"></div></div>');
    var G = $('.teams', el), S = $('.team-sheet', el);
    function show(focus) {
      $$('button', G).forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-id') === state.team ? 'true' : 'false'); });
      if (!state.team) { S.innerHTML = '<p class="empty-hint">Atinge o echipă ca să vezi fișa ei.</p>'; return; }
      S.innerHTML = sheetHTML(TEAM[state.team]);
      if (focus) { var hh = $('h2', S); hh.setAttribute('tabindex', '-1'); hh.focus({ preventScroll: true }); S.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' }); }
    }
    D.teams.forEach(function (t) {
      var bt = h('<button type="button" class="team" data-id="' + t.id + '" aria-pressed="false" style="--c:' + t.ink + ';--cl:' + t.color + '"><span class="ph"><img src="' + t.img + '" alt="" loading="lazy"></span>' +
        '<span class="tn">' + t.n + '</span><strong>' + esc(t.name) + '</strong><span class="tp">' + esc(t.part) + '</span><span class="ts">' + ic('users') + t.size + ' elevi</span></button>');
      bt.addEventListener('click', function () {
        state.team = t.id; save(); show(true);
        record('echipa', { type: 'choice', response: t.id, description: 'Echipa aleasă' });
      });
      G.appendChild(bt);
    });
    show(false);
    return el;
  };

  /* ---------- prezentarea echipei (.docx) ---------- */
  function today() { var d = new Date(); return ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + d.getFullYear(); }
  var PFIELDS = null;
  R.present = function (b) {
    PFIELDS = b.fields; var S = state.pres;
    if (!S.data) S.data = today();
    var t = state.team && TEAM[state.team];
    var el = h('<div class="ex present"><div class="pres-team"></div><div class="sheet-head">' +
      '<div class="field"><label for="s-nume">Numele (opțional)</label><input id="s-nume" type="text" maxlength="80" autocomplete="name"></div>' +
      '<div class="field"><label for="s-clasa">Clasa</label><input id="s-clasa" type="text" maxlength="20"></div></div><div class="qs"></div><p class="saved" aria-live="polite"></p>' +
      '<div class="btns"><button type="button" class="btn dl-docx">' + ic('download') + 'Descarcă prezentarea (Word)</button><button type="button" class="btn sec pr">' + ic('print') + 'Tipărește / PDF</button></div></div>');
    var pt = $('.pres-team', el);
    if (t) pt.innerHTML = '<div class="pt" style="--c:' + t.ink + '"><img src="' + t.img + '" alt=""><p><span>Echipa ' + t.n + ' · ' + esc(t.name) + '</span><strong>' + esc(t.part) + '</strong><small>Provocarea: ' + esc(t.challenge) + '</small></p></div>';
    else { pt.innerHTML = '<div class="note">' + ic('info') + '<p>Nu ți-ai ales încă echipa. <button type="button" class="linkbtn">Alege echipa</button></p></div>'; $('.linkbtn', pt).addEventListener('click', function () { go('2.1', { play: false }); }); }
    var qs = $('.qs', el), sp = $('.saved', el), tm = null;
    b.fields.forEach(function (q) {
      var ph = q.id === 'p1' && t ? 'Componenta noastră este ' + t.part.toLowerCase() + '…' : '';
      qs.appendChild(h('<div class="field"><label for="s-' + q.id + '">' + esc(q.label) + '</label><textarea id="s-' + q.id + '" maxlength="800" rows="3" aria-describedby="h-' + q.id + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '></textarea><small id="h-' + q.id + '">' + esc(q.hint) + '</small></div>'));
    });
    var ids = ['nume', 'clasa'].concat(b.fields.map(function (q) { return q.id; }));
    ids.forEach(function (id) {
      var f = $('#s-' + id, el); f.value = S[id] || '';
      f.addEventListener('input', function () {
        clearTimeout(tm); tm = setTimeout(function () {
          ids.forEach(function (k) { S[k] = $('#s-' + k, el).value; }); save(); sp.textContent = 'Salvat.';
          var n = b.fields.filter(function (q) { return (S[q.id] || '').trim().length > 2; }).length;
          if (n >= 3) record('prezentare', { type: 'long-fill-in', response: b.fields.map(function (q, i) { return (i + 1) + ') ' + (S[q.id] || ''); }).join(' | ').slice(0, 3900), description: 'Prezentarea componentei' });
          setTimeout(function () { sp.textContent = ''; }, 1800);
        }, 600);
      });
    });
    $('.dl-docx', el).addEventListener('click', function (e) { downloadDocx(e.currentTarget); });
    $('.pr', el).addEventListener('click', printPres);
    return el;
  };
  function ensureFields() { if (!PFIELDS) { var b = BY['3.2'].blocks.filter(function (x) { return x.t === 'present'; })[0]; PFIELDS = b.fields; } }
  function presDoc() {
    ensureFields();
    var S = state.pres, t = state.team && TEAM[state.team];
    return {
      logo: BASE + 'media/brand/lv_docx.png', partners: BASE + 'media/brand/parteneri_docx.png',
      title: 'Prezentarea echipei', subtitle: 'NeuroLab · Construim un neuron cu creionul 3D',
      fields: [['Numele', S.nume], ['Clasa', S.clasa], ['Data', S.data || today()], ['Echipa', t ? t.n + ' · ' + t.name : ''], ['Componenta', t ? t.part : '']],
      intro: t ? 'Provocarea echipei: ' + t.challenge : 'Drumul mesajului: dendrite → corp celular → axon → terminații axonale → sinapsă',
      sections: PFIELDS.map(function (q) { return { q: q.label, hint: q.hint, a: S[q.id] || '' }; }),
      photosTitle: t ? 'Imaginea de inspirație a echipei' : '',
      photos: t ? [{ src: BASE + t.img.replace('.webp', '_docx.jpg'), label: 'Imagine ilustrativă generată digital, pentru inspirație artistică; nu este o fotografie a unui obiect realizat de elevi.', wcm: 4.2 }] : [],
      notes: [],
      footer: 'Laboratorul Viitorului la Vinga · Liceul Tehnologic Vinga · Asociația Tehnoarte · ' + D.funding
    };
  }
  var PREVIEW_MSG = 'În previzualizare, descărcările și tipărirea sunt blocate. În LMS și pe site merg.';
  function downloadDocx(btn) {
    if (PREVIEW) { toast(PREVIEW_MSG); return; }
    var old = btn ? btn.innerHTML : ''; if (btn) { btn.disabled = true; btn.innerHTML = 'Se pregătește…'; }
    var t = state.team && TEAM[state.team];
    window.DOCX.build(presDoc(), BASE).then(function (blob) {
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'NeuroLab_Prezentare' + (t ? '_Echipa_' + t.n : '') + '.docx';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
      record('descarcare_prezentare', { type: 'other', response: 'docx', description: 'Prezentarea descărcată (Word)' });
      toast('Prezentarea a fost descărcată.');
    }).catch(function () { toast('Descărcarea nu merge aici. Folosește Tipărește / PDF.'); })
      .then(function () { if (btn) { btn.disabled = false; btn.innerHTML = old; } });
  }
  function printPres() {
    if (PREVIEW) { toast(PREVIEW_MSG); return; }
    var d = presDoc(), pa = $('#printArea');
    pa.innerHTML = '<img class="plogo" src="' + d.logo + '" alt=""><h1>' + esc(d.title) + '</h1><p>' + esc(d.subtitle) + '</p>' +
      d.fields.map(function (f) { return '<p><b>' + esc(f[0]) + ':</b> ' + esc(f[1] || '……………………………') + '</p>'; }).join('') +
      '<p><i>' + esc(d.intro) + '</i></p>' +
      d.sections.map(function (s, i) { return '<div class="pq"><b>' + (i + 1) + '. ' + esc(s.q) + '</b><div class="pa">' + esc(s.a) + '</div></div>'; }).join('') +
      (d.photos.length ? '<div class="pq pphotos"><b>' + esc(d.photosTitle) + '</b><img src="' + d.photos[0].src + '" alt=""><p style="font-size:8pt">' + esc(d.photos[0].label) + '</p></div>' : '') +
      '<p style="margin-top:14pt"><img src="' + d.partners + '" alt="" style="width:100%"></p><p style="font-size:8pt">' + esc(d.footer) + '</p>';
    setTimeout(function () { window.print(); }, 300);
  }

  /* ---------- Sketchfab ---------- */
  R.sketchfab = function () {
    var S = D.sketchfab;
    var el = h('<article class="sf"><div class="sf-stage"><div class="sf-poster"><img class="sf-thumb" src="' + S.thumb + '" alt="" loading="lazy" referrerpolicy="no-referrer"><div class="sf-art">' + neuronSVG({}) + '</div></div>' +
      '<button type="button" class="btn sf-load">' + ic('rotate') + 'Rotește macheta aici</button></div>' +
      '<div class="bd"><p class="kind">' + ic('cube') + 'Macheta 3D pe Sketchfab</p><h2>„' + esc(S.title) + '”, de ' + esc(S.author) + '</h2>' +
      '<p>Rotește neuronul cu degetul sau cu mouse-ul și apropie-te de el. Macheta are aproximativ ' + esc(S.faces) + ' de fețe: pe date mobile, deschide-o pe Wi-Fi.</p>' +
      '<div class="row"><a class="btn sec" href="' + S.url + '" target="_blank" rel="noopener">' + ic('external') + 'Deschide pe Sketchfab<span class="sr"> (filă nouă)</span></a></div></div></article>');
    var th = $('.sf-thumb', el); th.addEventListener('error', function () { th.remove(); }); th.addEventListener('load', function () { el.classList.add('has-thumb'); });
    $('a', el).addEventListener('click', function () { record('sketchfab', { type: 'other', response: 'link', description: 'Macheta 3D pe Sketchfab' }); });
    var lb = $('.sf-load', el);
    if (PREVIEW) { lb.remove(); return el; }
    lb.addEventListener('click', function () {
      var stage = $('.sf-stage', el);
      stage.innerHTML = '<iframe title="Macheta 3D Neuron (Sketchfab). Rotește cu degetul sau cu mouse-ul." src="' + S.embed + '" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen loading="lazy"></iframe>';
      el.classList.add('live');
      record('sketchfab', { type: 'other', response: 'embed', description: 'Macheta 3D pe Sketchfab' });
    });
    return el;
  };

  /* ---------- verbe, pași ---------- */
  R.verbs = function () {
    var V = [['dendrite', 'Dendritele', 'primesc', '#A855F7'], ['corp', 'Corpul celular', 'integrează', '#7C3AED'], ['axon', 'Axonul', 'conduce', '#CA8A04'], ['mielina', 'Mielina', 'grăbește', '#0891B2'], ['terminatii', 'Terminațiile', 'transmit', '#EA580C']];
    return h('<ol class="verbs" aria-label="Neuronul în cinci verbe">' + V.map(function (v, i) { return '<li style="--c:' + v[3] + '"><i aria-hidden="true">' + (i + 1) + '</i><span>' + esc(v[1]) + '</span><strong>' + esc(v[2]) + '</strong></li>'; }).join('') + '</ol>');
  };
  R.recs = function (b) { return h('<div><h2>' + esc(b.title || 'Recomandări') + '</h2><ol class="recs">' + b.items.map(function (r, i) { return '<li><strong>' + (i + 1) + '. ' + esc(r[0]) + '.</strong> ' + esc(r[1]) + '</li>'; }).join('') + '</ol></div>'); };

  /* ---------- branding ---------- */
  function partnersHTML() {
    return '<div class="partners" role="list" aria-label="Finanțare și parteneri">' +
      '<div class="partner" role="listitem"><small>Program</small><img src="media/brand/p_fondul.webp" alt="Fondul pentru un viitor mai bun în comunități"></div>' +
      '<div class="partner" role="listitem"><small>Sprijinit de</small><img src="media/brand/p_lidl.webp" alt="Lidl"></div>' +
      '<div class="partner wide" role="listitem"><small>Coordonat de</small><img src="media/brand/p_ffcr.webp" alt="Federația Fundațiile Comunitare din România (FFCR)"></div>' +
      '<div class="partner" role="listitem"><small>Implementat în județul Arad prin</small><img src="media/brand/p_fct.webp" alt="Fundația Comunitară Timișoara"></div></div>';
  }

  /* ---------- start ---------- */
  function renderStart() {
    var resume = resumeAt && BY[resumeAt] && resumeAt !== '0.1' && Object.keys(state.visited).length > 2;
    var el = h('<div class="start-scr"><span class="deco ring1" aria-hidden="true"></span><span class="deco ring2" aria-hidden="true"></span><span class="deco arc" aria-hidden="true"></span><span class="deco arc2" aria-hidden="true"></span>' +
      '<div class="start-in"><div class="brandrow"><img class="lv" src="media/brand/laboratorul_viitorului.png" alt="Laboratorul Viitorului la Vinga: creație, fotografie și 3D"></div>' +
      '<p class="eyebrow">Activitate în echipe · creioane 3D · biologie</p><h1>NeuroLab</h1><p class="sub">Construim un neuron cu creionul 3D</p>' +
      '<div class="hero">' + neuronSVG({ hero: true }) + '</div>' +
      '<p class="meta">Cinci echipe, cinci părți ale neuronului, un singur neuron uriaș. Descoperă cum funcționează, alege-ți echipa și pregătește-te să construiești. Aproximativ 15 minute, cu sunet.</p>' +
      '<div class="start-btns"></div>' +
      '<label class="switch"><input type="checkbox" id="sw-sound"' + (state.sound ? ' checked' : '') + '><span>Pornește cu sunet</span></label>' +
      '<div class="orgs"><div><img class="badge" src="media/brand/liceul_vinga.png" alt="Liceul Tehnologic Vinga"><img src="media/brand/tehnoarte.png" alt="Asociația Tehnoarte"></div><span>Liceul Tehnologic Vinga · Asociația Tehnoarte</span></div>' + partnersHTML() +
      '<p class="fundline">' + esc(D.funding) + '</p></div></div>');
    var bx = $('.start-btns', el);
    if (resume) {
      var bc = h('<button type="button" class="btn block">' + ic('play') + 'Continuă de la „' + esc(BY[resumeAt].title) + '”</button>');
      bc.addEventListener('click', function () { unlocked = true; go(resumeAt, { play: true }); });
      bx.appendChild(bc);
      var bs = h('<button type="button" class="btn sec block">Începe de la capăt</button>');
      bs.addEventListener('click', function () { unlocked = true; go('0.1', { play: true }); });
      bx.appendChild(bs);
    } else {
      var b = h('<button type="button" class="btn block">' + ic('play') + 'Începe</button>');
      b.addEventListener('click', function () { unlocked = true; go('0.1', { play: true }); });
      bx.appendChild(b);
    }
    $('#sw-sound', el).addEventListener('change', function (e) { state.sound = e.target.checked; save(); });
    return el;
  }

  /* ---------- final ---------- */
  function renderFinal(sc) {
    var missing = REQUIRED.filter(function (id) { return !state.visited[id]; });
    var top = missing.length ? h('<div class="complete no">' + ic('info') + '<div><p>Mai ai ' + missing.length + (missing.length === 1 ? ' ecran' : ' ecrane') + ' de parcurs ca să finalizezi cursul.</p><div class="btns" style="margin:.5rem 0 0"></div></div></div>')
      : h('<div class="complete">' + ic('trophy') + '<p>Ai parcurs toate cele trei etape. Cursul este finalizat.</p></div>');
    if (missing.length) { var bb = h('<button type="button" class="btn sec">Mergi la „' + esc(BY[missing[0]].title) + '”</button>'); bb.addEventListener('click', function () { go(missing[0], { play: true }); }); $('.btns', top).appendChild(bb); }
    sc.appendChild(top);
    var t = state.team && TEAM[state.team];
    if (t) sc.appendChild(h('<div class="pt mine" style="--c:' + t.ink + '"><img src="' + t.img + '" alt=""><p><span>Echipa ta</span><strong>' + t.n + ' · ' + esc(t.name) + '</strong><small>' + esc(t.part) + '</small></p></div>'));
    sc.appendChild(h('<h2>Materiale</h2>'));
    var dl = h('<div class="dl"></div>');
    var b1 = h('<button type="button">' + ic('doc') + '<span>Prezentarea ta, completată<small>Word (.docx), cu imaginea echipei</small></span></button>');
    b1.addEventListener('click', function () { downloadDocx(null); });
    dl.appendChild(b1);
    D.downloads.forEach(function (d) { var a = h('<a href="' + d.file + '" download target="_blank" rel="noopener">' + ic('download') + '<span>' + esc(d.title) + '<small>' + esc(d.kind) + '</small></span></a>'); a.addEventListener('click', function (e) { if (PREVIEW) { e.preventDefault(); toast(PREVIEW_MSG); } else record('descarcare_fise', { type: 'other', response: 'pdf', description: d.title }); }); dl.appendChild(a); });
    var sf = h('<a href="' + D.sketchfab.url + '" target="_blank" rel="noopener">' + ic('cube') + '<span>Macheta 3D „Neuron” pe Sketchfab<small>Se deschide într-o filă nouă</small></span></a>');
    dl.appendChild(sf);
    var b2 = h('<button type="button">' + ic('print') + '<span>Tipărește prezentarea<small>Sau salveaz-o ca PDF din fereastra de tipărire</small></span></button>');
    b2.addEventListener('click', printPres); dl.appendChild(b2);
    sc.appendChild(dl);
    sc.appendChild(h('<h2>Ce părere ai?</h2>'));
    var lk = h('<div class="likert"></div>');
    D.likert.forEach(function (q) {
      var row = h('<div class="lk" role="group" aria-label="' + esc(q.q) + '"><p style="margin:0;font-weight:700">' + esc(q.q) + '</p><div class="scale"></div><div class="ends"><span>1 · deloc</span><span>5 · întru totul</span></div></div>');
      for (var v = 1; v <= 5; v++) (function (v) {
        var bt = h('<button type="button" aria-pressed="' + (state.likert[q.id] === v) + '" aria-label="' + v + ' din 5">' + v + '</button>');
        bt.addEventListener('click', function () { state.likert[q.id] = v; $$('button', $('.scale', row)).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); bt.setAttribute('aria-pressed', 'true'); save(); });
        $('.scale', row).appendChild(bt);
      })(v);
      lk.appendChild(row);
    });
    sc.appendChild(lk);
    var send = h('<div class="btns"><button type="button" class="btn">Trimite părerea</button></div>'), fbe = h('<div class="fb" role="status" aria-live="polite"></div>');
    $('button', send).addEventListener('click', function () {
      var n = 0; D.likert.forEach(function (q) { if (state.likert[q.id]) { n++; record('parere_' + q.id, { type: 'likert', response: 'v' + state.likert[q.id], description: q.q }); } });
      fb(fbe, n > 0, n ? 'Mulțumim! Părerea ta ne ajută să îmbunătățim cursul.' : 'Alege o notă la cel puțin o întrebare.', n ? 'Trimis.' : 'Încă nimic.');
    });
    sc.appendChild(send); sc.appendChild(fbe);
    var tp = h('<div class="btns"><button type="button" class="btn sec">' + ic('user') + 'Pentru profesori</button></div>');
    $('button', tp).addEventListener('click', function () { go('8.0', { play: true }); });
    sc.appendChild(tp);
    sc.appendChild(h('<details class="box"><summary>Credite și surse</summary><dl class="credits">' + D.credits.map(function (c) { return '<dt>' + esc(c[0]) + '</dt><dd>' + esc(c[1]) + '</dd>'; }).join('') + '</dl></details>'));
    sc.appendChild(h('<div class="brand-end"><img class="lv" src="media/brand/laboratorul_viitorului.png" alt="Laboratorul Viitorului la Vinga"><div><img src="media/brand/tehnoarte.png" alt="Asociația Tehnoarte" class="teh"><img src="media/brand/liceul_vinga.png" alt="Liceul Tehnologic Vinga" class="badge"></div></div>'));
    sc.appendChild(h(partnersHTML()));
    sc.appendChild(h('<p class="fundline">' + esc(D.funding) + '</p>'));
    sc.appendChild(h('<p class="leet">E-learning: Gelu-Emanuel Cebzan · <b>LEETUCATION</b></p>'));
    var ex = h('<div class="btns" style="justify-content:center"></div>');
    if (SC.inLMS) { var be = h('<button type="button" class="btn">' + ic('exit') + 'Ieși din curs</button>'); be.addEventListener('click', function () { saveNow(); SC.exit(); toast('Progresul tău e salvat. Poți închide fereastra.'); be.disabled = true; }); ex.appendChild(be); }
    var bh = h('<button type="button" class="btn sec">' + ic('home') + 'Înapoi la început</button>'); bh.addEventListener('click', function () { go('0.1', { play: false }); }); ex.appendChild(bh);
    sc.appendChild(ex);
  }

  /* ---------------- menu, text, toast ---------------- */
  var lastFocus = null;
  function openLayer(el) { lastFocus = document.activeElement; var s = h('<div class="scrim"></div>'); s.addEventListener('click', closeLayer); document.body.appendChild(s); document.body.appendChild(el); el.hidden = false; var f = $('button, a, [tabindex]', el); if (f) f.focus(); document.addEventListener('keydown', escClose); }
  function closeLayer() { $$('.scrim, .drawer, .dlg').forEach(function (e) { e.remove(); }); document.removeEventListener('keydown', escClose); $('#btnMenu').setAttribute('aria-expanded', 'false'); if (lastFocus) lastFocus.focus(); }
  function escClose(e) { if (e.key === 'Escape') closeLayer(); }
  function openMenu() {
    var el = h('<nav class="drawer" aria-label="Cuprins"><button type="button" class="ib close" aria-label="Închide cuprinsul">' + ic('close') + '</button><h2>Cuprins</h2><div class="m-list"></div><hr class="m-sep"><div class="m-opts"></div></nav>');
    var L = $('.m-list', el);
    function link(s) {
      var b = h('<button type="button" class="m-link' + (state.visited[s.id] ? ' done' : '') + '"' + (state.cur === s.id ? ' aria-current="page"' : '') + '>' + ic(state.visited[s.id] ? 'check' : 'next') + '<span>' + esc(s.title) + '</span></button>');
      b.addEventListener('click', function () { closeLayer(); go(s.id, { play: true }); }); return b;
    }
    L.appendChild(link(BY['0.1']));
    D.steps.forEach(function (st) {
      L.appendChild(h('<p class="m-step" style="--c:' + STEPCOL[st.n] + '">' + st.n + '. ' + esc(st.name) + '</p>'));
      D.screens.filter(function (s) { return s.step === st.n; }).forEach(function (s) { L.appendChild(link(s)); });
    });
    L.appendChild(h('<hr class="m-sep">')); L.appendChild(link(BY['9.0'])); L.appendChild(link(BY['8.0']));
    var O = $('.m-opts', el);
    var snd = h('<label class="switch" style="justify-content:flex-start"><input type="checkbox"' + (state.sound ? ' checked' : '') + '><span>Narațiunea pornește singură</span></label>');
    $('input', snd).addEventListener('change', function (e) { state.sound = e.target.checked; save(); });
    var ccl = h('<label class="switch" style="justify-content:flex-start"><input type="checkbox"' + (state.cc ? ' checked' : '') + '><span>Subtitrare (CC)</span></label>');
    $('input', ccl).addEventListener('change', function (e) { state.cc = e.target.checked; $('#btnCC').setAttribute('aria-pressed', state.cc); if (!state.cc) ccShow(''); save(); });
    O.appendChild(snd); O.appendChild(ccl);
    var ab = h('<button type="button" class="m-link">' + ic('info') + '<span>Despre curs și credite</span></button>');
    ab.addEventListener('click', function () { closeLayer(); openAbout(); }); O.appendChild(ab);
    if (SC.inLMS) { var ex = h('<button type="button" class="m-link">' + ic('exit') + '<span>Ieși din curs</span></button>'); ex.addEventListener('click', function () { closeLayer(); saveNow(); SC.exit(); toast('Progresul tău e salvat. Poți închide fereastra.'); }); O.appendChild(ex); }
    $('.close', el).addEventListener('click', closeLayer);
    $('#btnMenu').setAttribute('aria-expanded', 'true');
    openLayer(el);
  }
  function openText() {
    if (!cur || !cur.narr) return;
    var el = h('<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-t"><button type="button" class="ib close" aria-label="Închide">' + ic('close') + '</button><h2 id="dlg-t">' + esc(cur.title) + '</h2>' + cur.narr.map(function (n) { return '<p>' + esc(n) + '</p>'; }).join('') + '</div>');
    $('.close', el).addEventListener('click', closeLayer); openLayer(el);
  }
  function openAbout() {
    var el = h('<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-a"><button type="button" class="ib close" aria-label="Închide">' + ic('close') + '</button><h2 id="dlg-a">Despre curs</h2>' +
      '<p>' + esc(D.funding) + '</p><dl class="credits">' + D.credits.map(function (c) { return '<dt>' + esc(c[0]) + '</dt><dd>' + esc(c[1]) + '</dd>'; }).join('') + '</dl>' +
      '<p class="src">Versiunea ' + esc(D.course.version) + '. Ce scrii în curs rămâne în LMS sau pe dispozitivul tău.</p></div>');
    $('.close', el).addEventListener('click', closeLayer); openLayer(el);
  }
  var toastT = null;
  function toast(msg) { var t = $('.toast'); if (t) t.remove(); t = h('<div class="toast" role="status">' + esc(msg) + '</div>'); document.body.appendChild(t); clearTimeout(toastT); toastT = setTimeout(function () { t.remove(); }, 3800); }

  /* ---------------- wire up ---------------- */
  $('#btnMenu').innerHTML = ic('menu');
  $('#btnPrev').innerHTML = ic('prev') + '<span>Înapoi</span>';
  $('#btnCC').innerHTML = ic('cc') + '<span>Subtitrare</span>';
  $('#btnText').innerHTML = ic('text') + '<span>Text</span>';
  setPlayBtn('play');
  $('#btnMenu').addEventListener('click', openMenu);
  $('#btnPrev').addEventListener('click', prev);
  $('#btnNext').addEventListener('click', next);
  $('#btnText').addEventListener('click', openText);
  $('#btnCC').addEventListener('click', function () { state.cc = !state.cc; $('#btnCC').setAttribute('aria-pressed', state.cc); if (!state.cc) ccShow(''); else tick(); save(); });
  $('#btnPlay').addEventListener('click', function () {
    if (!cur || !cur.audio) return;
    if (!vo.paused) { vo.pause(); return; }
    unlocked = true;
    playCurrent(vo.ended || vo.getAttribute('data-src') !== cur.audio);
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { saveNow(); } });
  window.NEURO = { go: go, state: state, toast: toast };   // pentru teste
  go('0.0', { noFocus: true });
})();
