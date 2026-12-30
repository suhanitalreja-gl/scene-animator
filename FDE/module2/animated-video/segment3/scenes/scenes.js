/* scenes.js for Context and Process Mapping: Inside a Skill
 * One SCENES.<id> per scene in script.json. Rules: SKILL.md ("Scenes") and references/animation-patterns.md.
 * Line numbers in this file are 1-based, the same as in the contact sheets (line 0 = the scene start).
 */
(function () {
  const C = GL.C, clamp = GL.clamp, lerp = GL.lerp;

  /* ------------------------------------------------------------------ helpers */
  const seg = (h, l, off = 0, d = 0.6, e = 'inOut') => h.seg(l - 1, off, d, e);
  /* appear: fade + small slide + a little scale */
  function ap(h, el, l, off = 0, d = 0.6, o = {}) {
    const p = seg(h, l, off, d, 'out'), f = o.from === undefined ? 0.94 : o.from;
    h.set(el, { o: p * (o.k === undefined ? 1 : o.k), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p), y: (o.dy || 0) * (1 - p) });
    return p;
  }
  /* a phase is a group: in at line a (after the previous phase has left), out at line b */
  function phase(h, g, a, b) { h.set(g, { o: (a ? seg(h, a, 0.5, 0.5) : 1) * (b ? 1 - seg(h, b, 0, 0.45) : 1) }); }
  const win = (h, a, b) => seg(h, a, 0, 0.5) * (b ? 1 - seg(h, b, 0, 0.5) : 1);
  /* keyed value: start v0, then [line, offset, duration, value] ... */
  function keyed(h, v0, keys) { let v = v0; for (const [l, off, d, to] of keys) v = lerp(v, to, seg(h, l, off, d)); return v; }
  function mix(a, b, p) {
    const n = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), x = n(a), y = n(b);
    return '#' + x.map((v, i) => Math.round(lerp(v, y[i], p)).toString(16).padStart(2, '0')).join('');
  }
  const paint = (el, a, b, p) => el.setAttribute('fill', mix(a, b, p));
  const rect = (h, x, y, w, hh, fill, parent, rx) => h.el('rect', { x, y, width: w, height: hh, rx: rx === undefined ? Math.min(hh / 2, 8) : rx, fill }, parent);
  function outline(h, cx, cy, w, hh, o = {}) {
    return h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: o.r || 20, fill: 'none', stroke: o.color || C.blue,
      'stroke-width': o.sw || 6, 'stroke-dasharray': o.dash || null }, o.parent);
  }
  function tile(h, cx, cy, w, hh, text, o = {}) {
    const g = h.group(o.parent), arr = Array.isArray(text) ? text : [text], size = o.size || 30, lh = o.lh || size * 1.35;
    g.box = h.card(cx, cy, w, hh, { r: o.r === undefined ? 18 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
    g.txt = arr.map((s, i) => h.label(s, cx + (o.dx || 0), cy + (i - (arr.length - 1) / 2) * lh, { size, weight: o.weight || 600, color: o.color || C.ink, parent: g }));
    return g;
  }
  const pill = (h, cx, cy, w, hh, s, o = {}) => tile(h, cx, cy, w, hh, s, Object.assign({ r: hh / 2, fill: C.navy, stroke: o.fill || C.navy, color: C.white, size: 28, weight: 700 }, o));
  /* a file: white card, blue edge, name at the top, text bars below */
  function file(h, cx, cy, w, hh, name, o = {}) {
    const g = h.group(o.parent), L = cx - w / 2, T = cy - hh / 2;
    g.box = h.card(cx, cy, w, hh, { r: 14, parent: g, fill: o.fill, stroke: o.stroke });
    g.edge = rect(h, L + 14, T + 14, 9, hh - 28, o.accent || C.blue, g, 4);
    if (name) g.name = h.label(name, cx + 10, o.bars ? T + 38 : cy, { size: o.size || 26, weight: 700, color: o.color || C.navy, parent: g });
    g.bars = [];
    for (let k = 0; k < (o.bars || 0); k++) g.bars.push(rect(h, L + 42, T + 74 + k * (o.gap || 28), (w - 76) * [1, 0.82, 0.92, 0.6, 0.86][k % 5], 11, C.tint2, g));
    return g;
  }
  /* a folder: back, room for a file that rises, front */
  function folder(h, cx, cy, w, hh, name, o = {}) {
    const g = h.group(o.parent), L = cx - w / 2, T = cy - hh / 2;
    g.back = h.el('path', { d: `M${L + 12},${T} H${L + w * 0.4} L${L + w * 0.47},${T + hh * 0.13} H${L + w - 14} Q${L + w},${T + hh * 0.13} ${L + w},${T + hh * 0.13 + 14} V${T + hh - 14} Q${L + w},${T + hh} ${L + w - 14},${T + hh} H${L + 14} Q${L},${T + hh} ${L},${T + hh - 14} V${T + 12} Q${L},${T} ${L + 12},${T} Z`, fill: o.back || C.blue, filter: 'url(#gl-soft)' }, g);
    g.inner = h.group(g);
    const ft = T + hh * 0.34;
    g.front = h.el('rect', { x: L, y: ft, width: w, height: T + hh - ft, rx: 14, fill: o.front || C.tint2, stroke: o.back || C.blue, 'stroke-width': 3 }, g);
    if (name) g.lab = h.label(name, cx, (ft + T + hh) / 2, { size: o.size || 30, weight: 700, color: o.color || C.navy, parent: g });
    return g;
  }
  /* carry a dot along a path during line l; in at the start, out at the end */
  function runDot(h, el, path, l, off, d) {
    const p = seg(h, l, off, d), a = h.along(path, 0), b = h.along(path, p);
    h.set(el, { x: b.x - a.x, y: b.y - a.y, o: seg(h, l, off - 0.35, 0.35) * (1 - clamp((p - 0.88) / 0.12)) });
  }
  const link = (h, d, parent, o = {}) => { const el = h.dotted(d, Object.assign({ parent, w: 6 }, o)); return el; };
  const dotAt = (h, x, y, parent, r = 14) => h.circle(x, y, r, { fill: C.navy, parent });
  const text = (h, s, x, y, size, o = {}) => h.label(s, x, y, Object.assign({ size, weight: 700, color: C.navy }, o));
  const monitor = (h, s) => h.label(s, 960, 1003, { size: 22, weight: 500, color: C.grey });
  const width = (el, v) => el.setAttribute('width', Math.max(0, v));

  /* ------------------------------------------------------------------ intro (drawn by intro_outro.js) */
  /* ------------------------------------------------------------------ 1. cover */
  SCENES.s01 = {
    build(h) {
      const s = {}, A = s.A = h.group(), X = 560, L = 280;
      s.page = h.card(X, 510, 560, 580, { r: 18, parent: A });
      s.edge = h.el('rect', { x: L, y: 220, width: 560, height: 580, rx: 18, fill: 'none', stroke: C.blue, 'stroke-width': 6 }, A);
      text(h, 'Prompt file', L + 36, 262, 34, { anchor: 'start', parent: A });
      s.rulesLab = text(h, 'Rules', L + 36, 340, 28, { anchor: 'start', parent: A, color: C.ink });
      s.rules = [0, 1, 2, 3, 4, 5].map(k => rect(h, L + 250, 318 + k * 32, [260, 220, 250, 190, 240, 210][k], 13, C.tint3, A));
      s.limit = h.el('line', { x1: L - 60, y1: 530, x2: L + 640, y2: 530, stroke: C.grey, 'stroke-width': 5, 'stroke-dasharray': '16 12' }, A);
      s.limitLab = text(h, 'One page', L + 740, 530, 28, { parent: A, color: C.grey });
      s.def = h.group(A);
      s.defLab = text(h, 'Definitions', L + 36, 620, 28, { anchor: 'start', parent: s.def, color: C.ink });
      for (let r = 0; r < 3; r++) { rect(h, L + 250, 566 + r * 38, 80, 30, C.tint3, s.def, 5); rect(h, L + 338, 566 + r * 38, 172, 30, C.tint1, s.def, 5); }
      s.calc = h.group(A);
      s.calcLab = text(h, 'Calculation', L + 36, 755, 28, { anchor: 'start', parent: s.calc, color: C.ink });
      [['', C.tint3], ['', C.tint3], ['', C.blue]].forEach((q, k) => { s.res = rect(h, L + 250 + k * 96, 730, 68, 50, q[1], s.calc, 10); });
      text(h, '÷', L + 332, 755, 26, { parent: s.calc }); text(h, '=', L + 428, 755, 26, { parent: s.calc });
      s.scan = rect(h, L + 14, 292, 532, 10, C.navy, A, 5);
      s.link = link(h, 'M860,440 H1330', A);
      s.bot = h.bot(1450, 440, 1.5, { parent: A });
      s.botLab = text(h, 'Model', 1450, 580, 32, { parent: A });
      s.track = rect(h, 1200, 690, 500, 44, C.tint2, A, 22);
      s.fill = rect(h, 1200, 690, 0, 44, C.blue, A, 22);
      s.tok = text(h, 'Tokens on every run', 1450, 780, 30, { parent: A, color: C.ink });
      s.warn = h.badge(830, 236, 'warn', 34); A.appendChild(s.warn);
      // the same three things, in separate places
      const B = s.B = h.group();
      s.fold = folder(h, 960, 390, 460, 290, 'Agent Skill', { parent: B, size: 38 });
      s.agent = h.bot(1560, 400, 1.2, { parent: B });
      s.agentLab = text(h, 'Agent', 1560, 515, 30, { parent: B });
      s.cards = [['Rules', 420], ['Definitions', 960], ['Calculation', 1500]].map(([n, x]) => ({ x, g: file(h, x, 760, 400, 240, n, { parent: B, size: 32, bars: 4, gap: 34 }) }));
      s.path = h.el('path', { d: 'M1470,440 C1300,520 1010,540 970,640', fill: 'none', stroke: 'none' }, B);
      s.dot = dotAt(h, 1470, 440, B);
      s.qs = [['What goes inside?', 420], ['How does it open?', 960], ['When is it needed?', 1500]].map(([t, x]) => tile(h, x, 760, 460, 130, t, { size: 36, color: C.navy, fill: C.tint1, stroke: C.tint3 }));
      return s;
    },
    update(h, s) {
      phase(h, s.A, 0, 10);
      const H = keyed(h, 200, [[2, 0.5, 1.4, 270], [3, 0.2, 0.9, 330], [3, 1.6, 0.9, 480], [4, 0.2, 1, 590], [9, 0.2, 1.2, 640]]);
      s.page.setAttribute('height', H); s.edge.setAttribute('height', H);
      h.set(s.page, {}); h.set(s.edge, { o: win(h, 5) });
      s.rules.forEach((r, k) => {
        h.set(r, { o: k < 3 ? seg(h, 1, 0.4 + 0.3 * k, 0.5) : seg(h, k === 3 ? 2 : 3, k === 3 ? 1.6 : 0.5 + 0.35 * (k - 4), 0.5) });
        paint(r, C.tint3, C.yellow, k === 2 || k === 4 ? seg(h, 8, 0.4 + 0.25 * k, 0.7) : 0);
      });
      h.set(s.limit, { o: seg(h, 2, 0, 0.6) }); h.set(s.limitLab, { o: seg(h, 2, 0.3, 0.6) });
      ap(h, s.def, 3, 2.1, 0.6); ap(h, s.calc, 4, 0.8, 0.6); paint(s.res, C.tint3, C.blue, seg(h, 4, 2.4, 0.6));
      [s.rulesLab, s.defLab, s.calcLab].forEach((l, k) => paint(l, C.ink, C.blue, seg(h, 5, 0.3 + 0.35 * k, 0.5)));
      h.set(s.scan, { y: 480 * seg(h, 6, 0.5, 1.7), o: seg(h, 6, 0.1, 0.3) * (1 - seg(h, 6, 2.2, 0.3)) });
      ap(h, s.bot, 6, 0, 0.6); ap(h, s.botLab, 6, 0.2, 0.6); h.set(s.link, { o: seg(h, 6, 0.4, 0.6) });
      h.set(s.track, { o: seg(h, 7, 0, 0.5) }); h.set(s.tok, { o: seg(h, 7, 0, 0.5) });
      width(s.fill, 500 * seg(h, 7, 0.4, 1.4)); h.set(s.fill, { o: seg(h, 7, 0.4, 0.2) });
      ap(h, s.warn, 9, 1.2, 0.6, { from: 0.5 });
      phase(h, s.B, 10);
      ap(h, s.fold, 10, 0.6, 0.7, { dy: 30 });
      s.cards.forEach((c, k) => {
        const p = seg(h, 11, 0.2 + 0.85 * k, 0.9), out = 1 - seg(h, 14, 0, 0.45);
        h.set(c.g, { x: (960 - c.x) * (1 - p), y: -240 * (1 - p), s: 0.6 + 0.4 * p, o: clamp(p * 3) * out });
        if (k === 1) { paint(c.g.edge, C.blue, C.navy, seg(h, 13, 0.9, 0.3)); c.g.bars.forEach((b, j) => paint(b, C.tint2, C.blue, seg(h, 13, 1.2 + 0.3 * j, 0.35))); }
      });
      ap(h, s.agent, 12, 0.6, 0.6); ap(h, s.agentLab, 12, 0.8, 0.6);
      runDot(h, s.dot, s.path, 13, 0.3, 0.9);
      ap(h, s.qs[0], 14, 0.5, 0.6, { dy: 24 }); ap(h, s.qs[1], 14, 1.8, 0.6, { dy: 24 }); ap(h, s.qs[2], 15, 0.2, 0.6, { dy: 24 });
    }
  };

  /* ------------------------------------------------------------------ 2. agenda */
  SCENES.s02 = {
    build(h) {
      const s = {}, A = s.A = h.group();
      s.t = [['Contents', 380], ['Loading', 960], ['Choice', 1540]].map(([t, x]) => tile(h, x, 560, 400, 190, t, { size: 46, color: C.navy, parent: A, fill: C.white, stroke: C.tint3 }));
      s.ring = outline(h, 1540, 560, 400, 190, { dash: '16 12', color: C.tint3, parent: A, r: 18 });
      s.links = ['M600,560 H740', 'M1180,560 H1320'].map(d => link(h, d, A, { w: 8 }));
      s.path = h.el('path', { d: 'M380,700 H1540', fill: 'none', stroke: 'none' }, A);
      s.dot = dotAt(h, 380, 700, A, 16);
      const B = s.B = h.group(), Y = s.Y = [250, 450, 600, 750, 900];
      const T = ['Define Skill, description and progressive disclosure', 'Read the parts of a SKILL.md', 'Place references, examples and scripts', 'Follow three stages of loading', 'Choose between prompt, file, Skill and workflow'];
      s.rows = T.map((t, i) => {
        const g = h.group(B); g.c = h.circle(170, Y[i], 38, { fill: C.blue, parent: g });
        text(h, String(i + 1), 170, Y[i] + 1, 34, { color: C.white, parent: g });
        text(h, t, 250, Y[i], 36, { anchor: 'start', color: C.ink, weight: 600, parent: g }); return g;
      });
      s.pills = [['Skill', 330, 160], ['Description', 560, 250], ['Progressive disclosure', 920, 400]].map(([t, x, w]) => pill(h, x, 335, w, 60, t, { fill: C.tint1, stroke: C.tint3, color: C.navy, parent: B }));
      s.bar = rect(h, 1330, 742, 420, 36, C.blue, B, 18); s.barL = text(h, 'Tokens', 1330, 708, 28, { anchor: 'start', parent: B });
      s.steps = [0, 1, 2, 3].map(k => rect(h, 1430 + k * 92, 930 - 34 * (k + 1), 80, 34 * (k + 1), [C.tint3, C.tint3, C.blue, C.navy][k], B, 8));
      return s;
    },
    update(h, s) {
      phase(h, s.A, 0, 4);
      s.t.forEach((t, k) => ap(h, t, 1, 0.1 + 0.45 * k, 0.6, { dy: 20 }));
      s.links.forEach((l, k) => h.set(l, { o: seg(h, 1, 1 + 0.4 * k, 0.6) }));
      h.set(s.ring, { o: win(h, 2, 3) });
      const p = seg(h, 3, 0.2, 2.2); h.set(s.dot, { x: 1160 * p, o: seg(h, 3, 0, 0.3) });
      s.t.forEach((t, k) => paint(t.box, C.white, C.tint2, clamp((p - [0, 0.42, 0.92][k]) * 10)));
      phase(h, s.B, 4);
      [4, 6, 7, 8, 10].forEach((l, k) => { ap(h, s.rows[k], l, k ? 0.1 : 0.6, 0.6, { dx: -24, from: 1 }); paint(s.rows[k].c, C.blue, C.navy, seg(h, 12, 0.1 + 0.35 * k, 0.4)); });
      s.pills.forEach((q, k) => ap(h, q, 5, [0, 0.6, 1.4][k], 0.5, { dy: 14 }));
      width(s.bar, keyed(h, 420, [[9, 0.3, 1.1, 50]])); h.set(s.bar, { o: seg(h, 8, 0.7, 0.6) }); h.set(s.barL, { o: seg(h, 8, 0.7, 0.6) });
      s.steps.forEach((b, k) => ap(h, b, k ? 11 : 10, k ? 0.2 + 0.5 * (k - 1) : 1, 0.5, { dy: 24, from: 1 }));
    }
  };

  /* ------------------------------------------------------------------ 3. definition */
  SCENES.s03 = {
    build(h) {
      const s = {};
      const A = s.A = h.group();
      s.term = text(h, 'Skill', 110, 262, 84, { anchor: 'start', parent: A });
      s.def = text(h, 'A folder for one kind of task', 110, 345, 36, { anchor: 'start', color: C.ink, weight: 600, parent: A });
      s.fold = folder(h, 560, 740, 500, 320, 'Folder', { parent: A, size: 38 });
      s.file = file(h, 560, 610, 340, 200, 'SKILL.md', { parent: s.fold.inner, bars: 4, size: 32 });
      s.bot = h.bot(1400, 640, 1.5, { parent: A });
      s.botLab = text(h, 'Agent', 1400, 780, 34, { parent: A });
      s.stepL = h.line('M1310,860 H1490', { w: 5, color: C.tint3, parent: A });
      s.steps = [1310, 1400, 1490].map(x => h.circle(x, 860, 24, { fill: C.tint2, stroke: C.blue, sw: 4, parent: A }));
      s.stepLab = text(h, 'Several steps', 1400, 922, 28, { color: C.ink, parent: A });
      s.task = tile(h, 1400, 330, 260, 90, 'Task', { size: 34, fill: C.tint1, parent: A });
      s.pA = h.el('path', { d: 'M1290,650 C1150,560 950,560 770,620', fill: 'none', stroke: 'none' }, A);
      s.lA = link(h, 'M1290,650 C1150,560 950,560 770,620', A); s.dA = dotAt(h, 1290, 650, A);
      // separate files
      const B = s.B = h.group();
      s.wide = folder(h, 960, 575, 1560, 700, '', { parent: B, back: C.tint3, front: C.tint1 });
      const fx = [440, 960, 1480];
      s.fs = ['Rules', 'Reference material', 'Code'].map((t, k) => file(h, fx[k], 680, 420, 330, t, { parent: B, bars: 6, gap: 36, size: 32 }));
      s.neu = file(h, 960, 680, 420, 330, 'Reference material', { parent: B, bars: 6, gap: 36, size: 32, accent: C.navy });
      s.neu.bars.forEach(b => b.setAttribute('fill', C.blue));
      // one kind of task each
      const D = s.D = h.group();
      s.bot2 = h.bot(960, 330, 1.1, { parent: D }); s.bot2Lab = text(h, 'Agent', 1090, 330, 32, { anchor: 'start', parent: D });
      s.three = [['Task A', 430], ['Task B', 960], ['Task C', 1490]].map(([t, x]) => folder(h, x, 700, 400, 270, t, { parent: D, size: 38 }));
      s.ring = outline(h, 1490, 700, 440, 310, { parent: D });
      s.kind = text(h, 'One task per folder', 960, 910, 34, { color: C.ink, parent: D });
      s.pD = h.el('path', { d: 'M960,410 C960,500 1490,430 1490,550', fill: 'none', stroke: 'none' }, D);
      s.lD = link(h, 'M960,410 C960,500 1490,430 1490,550', D); s.dD = dotAt(h, 960, 410, D);
      // context, never weights
      const E = s.E = h.group();
      s.ctx = h.card(560, 480, 620, 460, { parent: E, fill: C.tint1, stroke: C.tint3 }); s.ctxLab = text(h, 'Context', 560, 295, 34, { parent: E });
      s.pr = tile(h, 560, 410, 440, 100, 'Prompt', { size: 34, parent: E });
      s.sk = tile(h, 560, 570, 440, 140, 'Skill', { size: 34, parent: E, fill: C.blue, stroke: C.blue, color: C.white });
      s.net = h.group(E);
      h.card(1440, 450, 520, 400, { parent: s.net }); text(h, 'Model', 1440, 295, 34, { parent: s.net });
      const nx = [1290, 1440, 1590], ny = [370, 450, 530];
      for (let a = 0; a < 2; a++) for (const u of ny) for (const v of ny) h.el('line', { x1: nx[a], y1: u, x2: nx[a + 1], y2: v, stroke: C.tint3, 'stroke-width': 3 }, s.net);
      for (const x of nx) for (const y of ny) h.circle(x, y, 17, { fill: C.blue, parent: s.net });
      s.wLab = text(h, 'Weights unchanged', 1440, 605, 30, { color: C.ink, parent: E });
      s.lE = link(h, 'M890,450 H1160', E, { w: 8 }); s.dE = dotAt(h, 890, 450, E);
      s.res = [['Model A result', 800, 560], ['Model B result', 890, 860]].map(([t, y, w]) => ({ w, l: text(h, t, 520, y, 30, { anchor: 'end', color: C.ink, parent: E }), b: rect(h, 560, y - 23, 0, 46, C.blue, E, 14) }));
      // one format, several vendors
      const F = s.F = h.group();
      s.os = text(h, 'Open standard', 960, 260, 60, { parent: F });
      s.host = text(h, 'Hosted by the Agentic AI Foundation', 960, 335, 32, { color: C.ink, weight: 600, parent: F });
      s.fF = folder(h, 440, 650, 440, 300, 'One folder', { parent: F, size: 36 });
      s.v = [['Vendor A', 470], ['Vendor B', 660], ['Vendor C', 850]].map(([t, y]) => {
        const d = `M680,650 C900,650 1000,${y} 1230,${y}`;
        return { l: link(h, d, F), p: h.el('path', { d, fill: 'none', stroke: 'none' }, F), d: dotAt(h, 680, 650, F), b: h.bot(1330, y + 8, 0.9, { parent: F }), t: text(h, t, 1430, y, 34, { anchor: 'start', parent: F, color: C.grey }) };
      });
      // the bank
      const G = s.G = h.group();
      s.bank = h.group(G);
      h.el('path', { d: 'M170,420 L350,310 L530,420 Z', fill: C.navy, filter: 'url(#gl-soft)' }, s.bank);
      for (let k = 0; k < 4; k++) rect(h, 205 + k * 80, 435, 50, 140, C.blue, s.bank, 6);
      rect(h, 170, 585, 360, 34, C.navy, s.bank, 6); text(h, 'Commercial bank', 350, 665, 32, { parent: s.bank });
      s.cf = folder(h, 960, 540, 460, 290, 'covenant-check', { parent: G, size: 36 });
      s.cm = file(h, 960, 435, 320, 185, 'SKILL.md', { parent: s.cf.inner, bars: 3, size: 32, accent: C.navy });
      s.per = h.person(1560, 400, 1.25, { parent: G }); s.perLab = text(h, 'Borrower', 1560, 545, 32, { parent: G });
      s.cov = pill(h, 1560, 630, 260, 70, 'Covenant', { parent: G, size: 32 });
      s.lG = link(h, 'M1200,540 H1430', G);
      s.life = rect(h, 170, 790, 1580, 46, C.tint2, G, 23); s.lifeF = rect(h, 170, 790, 0, 46, C.blue, G, 23);
      s.lifeLab = text(h, 'Life of the loan', 960, 885, 32, { color: C.ink, parent: G });
      s.mon = monitor(h, 'MONITOR: the Agentic AI Foundation has hosted the format since October 2026, and vendor support can change.');
      return s;
    },
    update(h, s) {
      ap(h, s.mon, 0, 0, 0.5, { from: 1 });
      phase(h, s.A, 0, 6);
      ap(h, s.term, 1, 0, 0.6); ap(h, s.fold, 1, 0.8, 0.7, { dy: 30 }); ap(h, s.def, 1, 2, 0.6);
      h.set(s.file, { y: keyed(h, 185, [[2, 0.3, 1.1, 40], [5, 2, 0.7, 0]]), o: seg(h, 2, 0, 0.2) });
      ap(h, s.bot, 3, 0, 0.7, { dy: 20 }); ap(h, s.botLab, 3, 0.4, 0.6);
      h.set(s.stepL, { o: seg(h, 4, 0, 0.5) }); ap(h, s.stepLab, 4, 0.2, 0.6);
      s.steps.forEach((c, k) => { ap(h, c, 4, 0.1, 0.5); paint(c, C.tint2, C.blue, seg(h, 4, 0.9 + 0.5 * k, 0.5)); });
      h.set(s.task, { y: 110 * seg(h, 5, 0.6, 0.6), s: 1 - 0.4 * seg(h, 5, 0.6, 0.6), o: seg(h, 5, 0, 0.5) * (1 - seg(h, 5, 1, 0.25)) });
      h.set(s.lA, { o: seg(h, 5, 0.3, 0.6) }); runDot(h, s.dA, s.pA, 5, 1.2, 0.8);
      phase(h, s.B, 6, 8);
      s.fs.forEach((f, k) => {
        const p = seg(h, 6, 1 + 0.7 * k, 0.6, 'out'), q = k === 1 ? seg(h, 7, 0.3, 0.8) : 0;
        h.set(f, { y: 30 * (1 - p) - 250 * q, o: p * (1 - clamp((q - 0.5) * 2)) });
      });
      const nq = seg(h, 7, 1.2, 0.8); h.set(s.neu, { y: 160 * (1 - nq), o: clamp(nq * 2) });
      phase(h, s.D, 8, 10);
      s.three.forEach((f, k) => { const l = k === 2 ? seg(h, 9, 1.4, 0.5) : 0; const p = seg(h, 8, 0.6 + 0.3 * k, 0.6, 'out'); h.set(f, { o: p * (k < 2 ? 1 - 0.55 * seg(h, 9, 1.4, 0.5) : 1), y: 20 * (1 - p) }); paint(f.front, C.tint2, C.tint3, l); });
      ap(h, s.kind, 8, 1.4, 0.6); ap(h, s.bot2, 9, 0, 0.5); ap(h, s.bot2Lab, 9, 0.1, 0.5); h.set(s.lD, { o: seg(h, 9, 0.2, 0.5) });
      runDot(h, s.dD, s.pD, 9, 0.6, 0.9); h.set(s.ring, { o: seg(h, 9, 1.4, 0.5) });
      phase(h, s.E, 10, 14);
      const a = seg(h, 10, 1.1, 1), b = seg(h, 11, 0.1, 1);
      h.set(s.pr, { y: 330 * (1 - a), o: seg(h, 10, 0.6, 0.5) });
      h.set(s.sk, { y: 260 * (1 - b), o: seg(h, 11, -0.2, 0.5) });
      ap(h, s.net, 11, 1, 0.6, { dx: 30 });
      h.set(s.lE, { o: seg(h, 12, 0, 0.5) });
      const dp = seg(h, 12, 0.6, 1.1); h.set(s.dE, { x: 270 * dp, o: seg(h, 12, 0.3, 0.3) * (1 - clamp((dp - 0.88) / 0.12)) });
      ap(h, s.wLab, 12, 2, 0.6);
      s.res.forEach((r, k) => { ap(h, r.l, 13, 0.1 + 0.9 * k, 0.5); width(r.b, r.w * seg(h, 13, 0.4 + 0.9 * k, 1)); h.set(r.b, { o: seg(h, 13, 0.4 + 0.9 * k, 0.2) }); });
      phase(h, s.F, 14, 17);
      ap(h, s.os, 14, 0.6, 0.6); ap(h, s.fF, 14, 1, 0.6, { dy: 24 }); ap(h, s.host, 15, 0.1, 0.6);
      s.v.forEach((v, k) => {
        h.set(v.l, { o: seg(h, 15, 1.4 + 0.3 * k, 0.6) }); ap(h, v.b, 15, 1.8 + 0.4 * k, 0.6); ap(h, v.t, 15, 1.9 + 0.4 * k, 0.6);
        runDot(h, v.d, v.p, 16, 0.3 + 0.8 * k, 0.8); paint(v.t, C.grey, C.navy, seg(h, 16, 1 + 0.8 * k, 0.4));
      });
      phase(h, s.G, 17);
      ap(h, s.bank, 17, 0.6, 0.7, { dy: 24 });
      const c = seg(h, 18, 0.2, 1.1); h.set(s.cf, { x: -430 * (1 - c), s: 0.5 + 0.5 * c, o: clamp(c * 3) });
      ap(h, s.per, 19, 0.6, 0.6, { dy: 20 }); ap(h, s.perLab, 19, 0.9, 0.6); h.set(s.lG, { o: seg(h, 19, 1.2, 0.6) }); ap(h, s.cov, 19, 2.2, 0.6, { dy: -20 });
      h.set(s.life, { o: seg(h, 20, 0, 0.5) }); ap(h, s.lifeLab, 20, 0.2, 0.6); width(s.lifeF, 1580 * seg(h, 20, 0.6, 2)); h.set(s.lifeF, { o: seg(h, 20, 0.6, 0.2) });
      const r = seg(h, 21, 0.9, 1); h.set(s.cm, { y: 155 * (1 - r), o: seg(h, 21, 0.7, 0.2) }); paint(s.cm.box, C.white, C.tint1, seg(h, 21, 1.9, 0.5));
    }
  };

  /* ------------------------------------------------------------------ 4. excerpt */
  const yRow = r => 250 + 60 * r;
  SCENES.s04 = {
    build(h) {
      const s = {}, spans = s.spans = [];
      h.card(622, 580, 1076, 770, { r: 20 });
      s.band = h.el('rect', { x: 98, y: 224, width: 1048, height: 52, rx: 12, fill: C.tint1, stroke: C.tint3, 'stroke-width': 3 });
      const R = [[['---']], [['name:', 'k'], [' covenant-check', 'n']],
        [['description:', 'k'], [' Checks a borrower’s quarterly certificate', 'a']],
        [['against the debt limit in the loan agreement.', 'a'], [' Use when', 'b']],
        [['a certificate arrives or a covenant review is due.', 'b']], [['---']],
        [['1. Read debt and earnings from the certificate.']],
        [['2. Adjust earnings using '], ['references/definitions.md', 'f'], ['.']],
        [['3. Run '], ['scripts/debt_ratio.py', 'g'], [' on the adjusted figures.']],
        [['4. Compare the ratio with the limit in the loan agreement.']],
        [['5. Fill in '], ['assets/memo-template.md', 'i'], ['.']],
        [['6. Hand the memo to a credit analyst for review.']]];
      s.rows = R.map((row, i) => {
        const t = h.label('', 124 + (i === 3 || i === 4 ? 36 : 0), yRow(i), { size: 29, weight: 600, anchor: 'start' });
        t.setAttribute('style', 'white-space:pre');
        row.forEach(([w, tag]) => { const e = h.el('tspan', { fill: C.ink }, t); e.textContent = w; if (tag) spans.push([e, tag]); });
        return t;
      });
      s.mark = h.circle(109, yRow(6), 9, { fill: C.navy });
      const X = 1500, g = () => h.group();
      const head = (G, t) => pill(h, X, 250, 420, 76, t, { parent: G, size: 34 });
      const R1 = s.R1 = g(); s.when1 = tile(h, X, 370, 520, 100, 'Read first', { parent: R1, size: 36, color: C.navy, fill: C.tint1 });
      s.when2 = tile(h, X, 760, 520, 100, 'Read after choosing', { parent: R1, size: 36, color: C.navy, fill: C.tint1 });
      s.j1 = link(h, 'M1170,370 H1230', R1); s.j2 = link(h, 'M1170,760 H1230', R1);
      const R2 = s.R2 = g(); s.y0 = head(R2, 'YAML');
      s.y1 = tile(h, X - 135, 370, 240, 76, 'Name', { parent: R2, size: 30 }); s.y2 = tile(h, X + 135, 370, 240, 76, 'Description', { parent: R2, size: 30 });
      s.k1 = pill(h, X - 135, 500, 200, 70, 'Key', { parent: R2, fill: C.blue, stroke: C.blue }); s.k2 = tile(h, X + 100, 500, 270, 70, '', { parent: R2, r: 35 });
      s.k3 = rect(h, X, 492, 0, 16, C.tint3, R2); s.k4 = text(h, 'Value', X + 100, 565, 28, { parent: R2, color: C.ink });
      s.bot = h.bot(X, 790, 1.4, { parent: R2 }); s.botLab = text(h, 'Agent', X, 925, 30, { parent: R2 });
      s.meta = pill(h, 1250, 640, 0, 0, '', { parent: R2 }); h.set(s.meta, { o: 0 });
      s.chip = tile(h, 1270, 660, 200, 64, 'Metadata', { parent: R2, size: 28, color: C.navy, fill: C.tint1, stroke: C.blue });
      const R3 = s.R3 = g(); head(R3, 'Name'); s.fo = folder(h, X, 680, 460, 300, '', { parent: R3 });
      s.nm = text(h, 'covenant-check', X, 730, 36, { parent: R3 });
      const R4 = s.R4 = g(); head(R4, 'Description'); s.d1 = tile(h, X, 370, 420, 84, 'What it does', { parent: R4, size: 32 }); s.d2 = tile(h, X, 480, 420, 84, 'When to use it', { parent: R4, size: 32 });
      s.b4 = h.bot(1310, 760, 1, { parent: R4 }); s.b4l = text(h, 'Agent', 1310, 865, 30, { parent: R4 }); s.f4 = folder(h, 1660, 790, 300, 210, 'Skill', { parent: R4, size: 32 }); s.fi4 = file(h, 1660, 715, 210, 135, '', { parent: s.f4.inner, bars: 3 });
      s.l4 = link(h, 'M1385,760 H1495', R4); s.dot4 = dotAt(h, 1385, 760, R4);
      const R5 = s.R5 = g(); head(R5, 'Instructions'); s.i1 = tile(h, X, 370, 420, 84, 'Steps in Markdown', { parent: R5, size: 32 });
      s.f5 = folder(h, X, 680, 460, 300, 'Chosen Skill', { parent: R5, size: 34 }); s.fi5 = file(h, X, 565, 320, 190, '', { parent: s.f5.inner, bars: 4 });
      const R6 = s.R6 = g(); head(R6, 'Description'); s.c = h.group(R6); h.card(X, 620, 520, 480, { parent: s.c }); text(h, 'Quarterly certificate', X, 430, 34, { parent: s.c });
      s.cb = [['Debt', 540, 400], ['Earnings', 680, 250]].map(([t, y, w]) => ({ w, l: text(h, t, X - 215, y - 36, 28, { anchor: 'start', color: C.ink, parent: R6 }), b: rect(h, X - 215, y - 8, 0, 44, C.blue, R6, 10) }));
      s.lim = h.el('line', { x1: X + 130, y1: 490, x2: X + 130, y2: 610, stroke: C.navy, 'stroke-width': 6, 'stroke-dasharray': '14 10' }, R6);
      s.limLab = text(h, 'Debt limit', X + 130, 800, 30, { parent: R6 }); s.limL = link(h, `M${X + 130},630 V770`, R6);
      const R7 = s.R7 = g(); head(R7, 'When to use it'); s.o1 = tile(h, X, 460, 520, 130, 'Certificate arrived', { parent: R7, size: 36, fill: C.tint1 }); s.o2 = tile(h, X, 640, 520, 130, 'Covenant review due', { parent: R7, size: 36, fill: C.tint1 });
      const R8 = s.R8 = g(); head(R8, 'Instructions'); s.an = h.person(X, 760, 1.4, { parent: R8 }); s.anLab = text(h, 'Credit analyst', X, 925, 32, { parent: R8 });
      s.memo = file(h, X, 560, 260, 150, 'Memo', { parent: R8, bars: 2, size: 30 });
      const R9 = s.R9 = g(); head(R9, 'Files'); s.fs = [['Definitions file', 670], ['Ratio script', 730 + 80], ['Memo template', 950 - 0]].map(([t], k) => file(h, X, 440 + k * 170, 460, 120, t, { parent: R9, size: 34 }));
      return s;
    },
    update(h, s) {
      const top = keyed(h, 0, [[2, 1.2, 0.7, 6], [3, 0, 0.7, 0], [9, 0.4, 0.7, 1], [11, 0.4, 0.7, 2], [14, 0.6, 0.7, 6], [17, 0, 0.7, 2], [21, 0.4, 0.7, 3], [23, 0.4, 0.7, 6]]);
      const bot = keyed(h, 5, [[2, 1.2, 0.7, 11], [3, 0, 0.7, 5], [9, 0.4, 0.7, 1], [11, 0.4, 0.7, 4], [14, 0.6, 0.7, 11], [17, 0, 0.7, 4], [23, 0.4, 0.7, 11]]);
      s.band.setAttribute('y', yRow(top) - 27); s.band.setAttribute('height', 60 * (bot - top) + 54); h.set(s.band, { o: seg(h, 1, 0.8, 0.6) });
      const w2 = (a, off, b, bo = 0) => seg(h, a, off, 0.4) * (1 - seg(h, b, bo, 0.2));
      const on = { k: w2(5, 0, 9), n: w2(9, 1.1, 11), a: w2(11, 1.1, 14) + w2(18, 0, 21), b: w2(12, 0, 14, 0.3) + w2(21, 1.1, 23), f: seg(h, 25, 0.3, 0.4), g: seg(h, 25, 0.8, 0.4), i: seg(h, 25, 1.3, 0.4) };
      s.spans.forEach(([e, t]) => paint(e, C.ink, C.blue, clamp(on[t])));
      const dim = 0.65 * win(h, 8, 14);
      s.rows.forEach((r, i) => h.set(r, { o: seg(h, 1, 0.05 * i, 0.5) * (i > 5 ? 1 - dim : 1) }));
      phase(h, s.R1, 0, 3); ap(h, s.when1, 2, 0.2, 0.6); h.set(s.j1, { o: seg(h, 2, 0.2, 0.6) }); ap(h, s.when2, 2, 1.4, 0.6); h.set(s.j2, { o: seg(h, 2, 1.4, 0.6) });
      phase(h, s.R2, 3, 9); ap(h, s.y1, 4, 0.1, 0.5, { dy: 16 }); ap(h, s.y2, 4, 0.8, 0.5, { dy: 16 });
      ap(h, s.k1, 5, 1, 0.6); ap(h, s.k2, 6, 0, 0.5); ap(h, s.k4, 6, 0.1, 0.5); width(s.k3, 200 * seg(h, 6, 0.5, 1)); h.set(s.k3, { o: seg(h, 6, 0.5, 0.2) });
      h.set(s.meta, { o: 0 });
      ap(h, s.bot, 7, 0, 0.6); ap(h, s.botLab, 7, 0.1, 0.6);
      const m = seg(h, 7, 1, 1.1); h.set(s.chip, { x: 230 * m, y: 0 + 90 * m, s: 1 - 0.3 * clamp((m - 0.7) / 0.3), o: seg(h, 7, 0.5, 0.4) * (1 - clamp((m - 0.85) / 0.15)) });
      phase(h, s.R3, 9, 11); ap(h, s.fo, 10, 0, 0.6); h.set(s.nm, { y: -350 * (1 - seg(h, 10, 0.7, 1)), o: seg(h, 9, 0.8, 0.5) });
      phase(h, s.R4, 11, 14); ap(h, s.d1, 11, 1.2, 0.6); ap(h, s.d2, 12, 0.1, 0.6); ap(h, s.b4, 13, 0, 0.6); ap(h, s.b4l, 13, 0.1, 0.6); ap(h, s.f4, 13, 0.2, 0.6); h.set(s.l4, { o: seg(h, 13, 0.6, 0.5) });
      const q = seg(h, 13, 1.4, 0.8); h.set(s.dot4, { x: 110 * q, o: seg(h, 13, 1.1, 0.3) * (1 - clamp((q - 0.88) / 0.12)) });
      h.set(s.fi4, { y: 110 * (1 - seg(h, 13, 2.2, 0.8)), o: seg(h, 13, 2.1, 0.2) });
      phase(h, s.R5, 14, 17); ap(h, s.i1, 15, 0, 0.6); ap(h, s.f5, 16, 0, 0.6); h.set(s.fi5, { y: 165 * (1 - seg(h, 16, 1.2, 1)), o: seg(h, 16, 1.1, 0.2) });
      phase(h, s.R6, 17, 21); ap(h, s.c, 18, 0.3, 0.6, { dy: 20 });
      s.cb.forEach((c, k) => { ap(h, c.l, 19, 0.1 + 0.7 * k, 0.5); width(c.b, c.w * seg(h, 19, 0.3 + 0.7 * k, 0.9)); h.set(c.b, { o: seg(h, 19, 0.3 + 0.7 * k, 0.2) }); });
      h.set(s.lim, { o: seg(h, 20, 0.2, 0.6) }); h.set(s.limL, { o: seg(h, 20, 0.5, 0.6) }); ap(h, s.limLab, 20, 0.7, 0.6);
      phase(h, s.R7, 21, 23); ap(h, s.o1, 22, 0.1, 0.6, { dy: 16 }); ap(h, s.o2, 22, 1.4, 0.6, { dy: 16 });
      phase(h, s.R8, 23, 25); h.set(s.mark, { y: 300 * seg(h, 24, 0.2, 2.4), o: win(h, 24, 25) });
      ap(h, s.an, 24, 0.4, 0.6); ap(h, s.anLab, 24, 0.6, 0.6); ap(h, s.memo, 24, 2.4, 0.7, { dx: -120 });
      phase(h, s.R9, 25); s.fs.forEach((f, k) => ap(h, f, 25, 0.7 + 0.5 * k, 0.6, { dx: -40, from: 1 }));
    }
  };

  /* ------------------------------------------------------------------ 5. supporting files */
  SCENES.s05 = {
    build(h) {
      const s = {}, A = s.A = h.group();
      s.md = h.card(360, 580, 460, 700, { r: 18, parent: A }); text(h, 'SKILL.md', 360, 280, 36, { parent: A });
      s.st = [0, 1, 2, 3, 4, 5].map(k => { const g = h.group(A), y = 350 + k * 66; h.circle(180, y, 15, { fill: C.blue, parent: g }); rect(h, 215, y - 8, [300, 250, 320, 270, 300, 230][k], 16, C.tint3, g); return g; });
      s.det = h.group(A); s.detBox = h.card(370, 500, 380, 150, { r: 14, parent: s.det, fill: C.tint1, stroke: C.blue }); for (let k = 0; k < 3; k++) rect(h, 210, 455 + k * 34, [320, 280, 300][k], 16, C.blue, s.det);
      s.detLab = text(h, 'Detail for one step', 1290, 660, 34, { color: C.ink, parent: A });
      const Y = s.Y = [320, 570, 820];
      s.slots = Y.map(y => outline(h, 1240, y, 1100, 210, { dash: '14 12', sw: 4, color: C.tint3, parent: A }));
      s.k = ['Reference material', 'Example or template', 'Script'].map((t, i) => { const g = file(h, 1240, Y[i], 1100, 210, '', { parent: A }); text(h, t, 750, Y[i], 36, { anchor: 'start', parent: g }); return g; });
      for (let r = 0; r < 4; r++) { rect(h, 1290, 246 + r * 38, 130, 30, C.tint3, s.k[0], 5); rect(h, 1430, 246 + r * 38, 310, 30, C.tint1, s.k[0], 5); }
      s.look = h.el('rect', { x: 1284, y: 241, width: 462, height: 40, rx: 8, fill: 'none', stroke: C.navy, 'stroke-width': 5 }, A);
      const doc = (x, col, p) => [0, 1, 2, 3].map(k => rect(h, x + 20, 510 + k * 34, [120, 160, 140, 90][k], 14, col, p));
      h.card(1390, 570, 200, 170, { r: 12, parent: s.k[1] }); doc(1290, C.tint3, s.k[1]); s.outc = h.card(1640, 570, 200, 170, { r: 12, parent: A }); s.outb = doc(1540, C.blue, A);
      s.runs = [0, 1].map(k => ({ t: rect(h, 1290, 758 + k * 52, 440, 34, C.tint2, s.k[2], 17), b: rect(h, 1290, 758 + k * 52, 0, 34, C.blue, A, 17) }));
      s.same = text(h, 'Same answer', 1510, 880, 28, { color: C.ink, parent: A });
      // a tool and a Skill
      const B = s.B = h.group();
      s.bot = h.bot(330, 640, 1.5, { parent: B }); s.botLab = text(h, 'Agent', 330, 785, 34, { parent: B });
      s.tool = h.group(B); h.card(960, 640, 420, 250, { parent: s.tool, fill: C.navy, stroke: C.navy }); text(h, 'Tool', 960, 585, 42, { color: C.white, parent: s.tool });
      s.run = text(h, 'Run code', 960, 690, 32, { color: C.white, parent: B });
      s.l1 = link(h, 'M450,640 H740', B); s.l2 = link(h, 'M1180,640 H1400', B);
      s.scr = file(h, 600, 830, 260, 110, 'Script', { parent: B, size: 32 }); s.out = file(h, 1560, 640, 280, 130, 'Output', { parent: B, size: 34, accent: C.navy });
      s.sk = folder(h, 960, 315, 340, 210, 'Skill', { parent: B, size: 38 }); s.skLab = text(h, 'How to use it', 1165, 330, 34, { anchor: 'start', parent: B, color: C.ink });
      s.l3 = link(h, 'M960,430 V505', B); s.d3 = dotAt(h, 960, 430, B);
      // the covenant check
      const D = s.D = h.group(), fx = [340, 960, 1580];
      s.f3 = ['Definitions file', 'Ratio script', 'Memo template'].map((t, k) => file(h, fx[k], 262, 460, 110, t, { parent: D, size: 34 }));
      s.earn = tile(h, 340, 650, 320, 230, 'Earnings', { parent: D, size: 34, fill: C.blue, stroke: C.blue, color: C.white });
      s.cost = tile(h, 340, 480, 320, 96, 'Certain costs', { parent: D, size: 32, fill: C.tint3, stroke: C.tint3, color: C.navy });
      s.adj = pill(h, 960, 505, 380, 74, 'Adjusted earnings', { parent: D, size: 32 });
      s.debt = pill(h, 960, 395, 380, 74, 'Debt', { parent: D, size: 32, fill: C.blue, stroke: C.blue }); s.div = rect(h, 750, 446, 420, 7, C.ink, D, 3);
      s.rT = rect(h, 740, 690, 440, 56, C.tint2, D, 14); s.rB = rect(h, 740, 690, 0, 56, C.blue, D, 14);
      s.lim = h.el('line', { x1: 1090, y1: 650, x2: 1090, y2: 772, stroke: C.ink, 'stroke-width': 6, 'stroke-dasharray': '14 10' }, D);
      s.limLab = text(h, 'Limit of 3.5 times', 1060, 618, 30, { parent: D, color: C.ink });
      s.num = text(h, '0.0 times', 960, 835, 60, { parent: D });
      s.memo = h.group(D); h.card(1580, 640, 460, 480, { parent: s.memo }); text(h, 'Memo', 1580, 445, 34, { parent: s.memo });
      [500, 535, 690, 725, 760, 795].forEach((y, k) => rect(h, 1395, y, [370, 320, 370, 340, 370, 220][k], 14, C.tint2, s.memo));
      s.br = pill(h, 960, 930, 400, 76, 'Covenant breached', { parent: D, size: 32, fill: C.red, stroke: C.red });
      // each step names its file
      const E = s.E = h.group(), ey = s.ey = [380, 590, 800];
      h.card(560, 590, 920, 700, { parent: E, r: 20 }); text(h, 'SKILL.md', 560, 285, 34, { parent: E });
      s.e = [['2', 'Adjust earnings', 'references/definitions.md', 'Definitions file'], ['3', 'Run the ratio', 'scripts/debt_ratio.py', 'Ratio script'], ['5', 'Fill in the memo', 'assets/memo-template.md', 'Memo template']].map((q, k) => {
        const y = ey[k] + 20, g = h.group(E); h.circle(180, y, 34, { fill: C.navy, parent: g }); text(h, q[0], 180, y + 1, 32, { color: C.white, parent: g });
        text(h, q[1], 245, y - 24, 36, { anchor: 'start', color: C.ink, parent: g }); const p = text(h, q[2], 245, y + 28, 30, { anchor: 'start', color: C.blue, parent: g });
        return { g, p, l: link(h, `M1050,${y} H1270`, E), d: dotAt(h, 1050, y, E), f: file(h, 1540, y, 460, 130, q[3], { parent: E, size: 34 }) };
      });
      return s;
    },
    update(h, s) {
      phase(h, s.A, 0, 10);
      const up = seg(h, 2, 0.4, 1.1), m = seg(h, 1, 1.5, 1.3);
      s.md.setAttribute('height', 700 - 200 * up); h.set(s.md, { o: seg(h, 1, 0, 0.5) });
      s.st.forEach((g, k) => h.set(g, { y: k > 1 ? 180 * (1 - up) : 0, o: seg(h, 1, 0.1 + 0.08 * k, 0.5) }));
      h.set(s.det, { x: 920 * m, y: 50 * m, o: seg(h, 1, 0.4, 0.5) * (1 - seg(h, 3, 0, 0.4)) }); ap(h, s.detLab, 1, 2.9, 0.5, { k: 1 - seg(h, 3, 0, 0.4) });
      s.slots.forEach((q, k) => h.set(q, { o: seg(h, 3, 0.4 + 0.4 * k, 0.6) * (1 - seg(h, [4, 6, 8][k], 0.2, 0.5)) }));
      s.k.forEach((g, k) => ap(h, g, [4, 6, 8][k], 0.1, 0.7, { dx: 60, from: 1 }));
      h.set(s.look, { y: keyed(h, 0, [[5, 0.7, 0.5, 38], [5, 1.6, 0.5, 76], [5, 2.5, 0.5, 114]]), o: win(h, 5, 6) });
      h.set(s.outc, { o: seg(h, 7, 0, 0.5) }); s.outb.forEach((b, k) => { width(b, [120, 160, 140, 90][k] * seg(h, 7, 0.4 + 0.45 * k, 0.5)); h.set(b, { o: seg(h, 7, 0.4 + 0.45 * k, 0.15) }); });
      s.runs.forEach((r, k) => { h.set(r.t, {}); width(r.b, 440 * seg(h, 9, 0.1 + 0.9 * k, 0.9)); h.set(r.b, { o: seg(h, 9, 0.1 + 0.9 * k, 0.15) }); }); ap(h, s.same, 9, 1.9, 0.5);
      phase(h, s.B, 10, 13);
      ap(h, s.bot, 10, 0.6, 0.6); ap(h, s.botLab, 10, 0.7, 0.6); ap(h, s.scr, 10, 0.9, 0.6);
      ap(h, s.tool, 10, 1.4, 0.6); h.set(s.l1, { o: seg(h, 10, 1.7, 0.5) }); ap(h, s.run, 11, 0.1, 0.6);
      const t = seg(h, 11, 1, 1); if (t > 0) h.set(s.scr, { x: 280 * t, y: -170 * t, s: 1 - 0.3 * t, o: 1 - clamp((t - 0.6) / 0.25) });
      h.set(s.l2, { o: seg(h, 11, 1.7, 0.5) }); const u = seg(h, 11, 2.1, 0.9); h.set(s.out, { x: -330 * (1 - u), o: clamp((u - 0.35) * 3) });
      ap(h, s.sk, 12, 0.1, 0.6, { dy: -16 }); ap(h, s.skLab, 12, 0.7, 0.6); h.set(s.l3, { o: seg(h, 12, 0.7, 0.5) });
      const v = seg(h, 12, 1.4, 0.8); h.set(s.d3, { y: 75 * v, o: seg(h, 12, 1.1, 0.3) * (1 - clamp((v - 0.88) / 0.12)) });
      phase(h, s.D, 13, 22);
      s.f3.forEach((f, k) => { ap(h, f, 13, 0.6 + 0.5 * k, 0.6, { dy: 20 }); });
      paint(s.f3[0].box, C.white, C.tint2, win(h, 16, 17)); paint(s.f3[1].box, C.white, C.tint2, win(h, 17, 21)); paint(s.f3[2].box, C.white, C.tint2, win(h, 21));
      ap(h, s.earn, 14, 0.2, 0.6, { dy: 20 }); const c = seg(h, 15, 0.3, 1.1); h.set(s.cost, { y: -80 * (1 - c), o: seg(h, 14, 1.9, 0.6) });
      const a = seg(h, 17, 0.9, 1.2); h.set(s.adj, { x: -620 * (1 - a), y: 325 * (1 - a), o: seg(h, 16, 0.8, 0.6) });
      ap(h, s.debt, 17, 0.2, 0.6); h.set(s.div, { o: seg(h, 17, 0.4, 0.5) });
      h.set(s.rT, { o: seg(h, 18, 0.2, 0.5) }); h.set(s.lim, { o: seg(h, 18, 1.2, 0.6) }); ap(h, s.limLab, 18, 1.4, 0.6);
      const r = seg(h, 19, 0.3, 1.6); width(s.rB, 380 * r); h.set(s.rB, { o: seg(h, 19, 0.3, 0.2) }); paint(s.rB, C.blue, C.red, seg(h, 20, 0.2, 0.5));
      s.num.textContent = (3.8 * r).toFixed(1) + ' times'; h.set(s.num, { o: seg(h, 19, 0.1, 0.4) }); paint(s.num, C.navy, C.red, seg(h, 20, 0.2, 0.5));
      ap(h, s.memo, 20, 2.4, 0.6);
      const b = seg(h, 21, 0.6, 1.2); h.set(s.br, { x: 620 * b, y: -315 * clamp((b - 0.58) / 0.42), o: seg(h, 20, 1.4, 0.6) });
      phase(h, s.E, 22);
      s.e.forEach((e, k) => { ap(h, e.g, 22, 0.6 + 0.35 * k, 0.6, { dx: -20, from: 1 }); ap(h, e.f, 22, 0.8 + 0.35 * k, 0.6); h.set(e.l, { o: seg(h, 23, 0.1, 0.5) });
        const p = seg(h, 23, 0.3 + 0.75 * k, 0.7); h.set(e.d, { x: 220 * p, o: seg(h, 23, 0.1 + 0.75 * k, 0.25) * (1 - clamp((p - 0.88) / 0.12)) }); paint(e.f.box, C.white, C.tint2, seg(h, 23, 0.9 + 0.75 * k, 0.4)); });
    }
  };

  /* ------------------------------------------------------------------ 6. three stages */
  SCENES.s06 = {
    build(h) {
      const s = {}, A = s.A = h.group();
      s.inst = text(h, 'Installed Skills', 480, 270, 36, { parent: A }); s.grid = [];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) s.grid.push(folder(h, 195 + c * 190, 410 + r * 190, 156, 130, '', { parent: A }));
      s.rowR = outline(h, 480, 410, 770, 164, { parent: A, color: C.navy });
      s.cw = text(h, 'Context window', 1400, 270, 36, { parent: A }); h.card(1400, 600, 660, 560, { parent: A, fill: C.white, stroke: C.tint3, sw: 4 });
      s.lev = h.el('rect', { x: 1082, y: 868, width: 636, height: 0, rx: 14, fill: C.tint3 }, A); s.un = text(h, 'Unused material', 1400, 640, 40, { parent: A });
      const B = s.B = h.group(); s.pd = text(h, 'Progressive disclosure', 960, 290, 72, { parent: B });
      s.doc = h.card(960, 660, 1000, 520, { parent: B, r: 20 }); s.docE = rect(h, 482, 422, 12, 60, C.blue, B, 6);
      s.p1 = [0, 1].map(k => rect(h, 520, 440 + k * 34, [420, 340][k], 18, C.blue, B)); s.p1l = text(h, 'Enough to decide', 1400, 466, 32, { anchor: 'end', parent: B });
      s.p2 = [0, 1, 2, 3, 4, 5, 6].map(k => rect(h, 520, 580 + k * 40, [820, 760, 860, 700, 840, 780, 420][k], 18, C.tint3, B)); s.p2l = text(h, 'More when required', 1400, 875, 32, { anchor: 'end', parent: B });
      const D = s.D = h.group(), X = [340, 960, 1580];
      s.line = link(h, 'M400,240 H900 M1020,240 H1520', D, { w: 7 });
      s.c = X.map((x, k) => { const g = h.group(D); h.circle(x, 240, 32, { parent: g }); text(h, String(k + 1), x, 241, 32, { color: C.white, parent: g }); return g; });
      s.ring = h.circle(340, 240, 42, { fill: 'none', stroke: C.navy, sw: 7, parent: D });
      s.hd = ['Name and description', 'Full instructions', 'Supporting files'].map((t, k) => text(h, t, X[k], 322, 34, { parent: D }));
      s.strips = [0, 1, 2, 3].map(k => { const g = h.group(D), y = 400 + k * 72; g.box = h.card(340, y, 440, 56, { r: 12, parent: g }); rect(h, 145, y - 8, 110, 16, C.blue, g); rect(h, 275, y - 8, 240, 16, C.tint3, g); return g; });
      s.t1 = text(h, 'About 100 tokens each', 340, 705, 30, { color: C.ink, parent: D });
      s.body = file(h, 960, 508, 440, 272, 'SKILL.md', { parent: D, bars: 6, size: 30, gap: 30 }); s.t2 = text(h, 'Under 5,000 tokens', 960, 705, 30, { color: C.ink, parent: D });
      s.f = ['Reference', 'Template', 'Script'].map((t, k) => file(h, 1580, 412 + k * 98, 380, 78, t, { parent: D, size: 30 })); s.t3 = text(h, 'Code stays outside', 1580, 705, 30, { color: C.ink, parent: D });
      s.cx = text(h, 'Context window', 100, 795, 30, { anchor: 'start', parent: D }); s.bar = h.card(960, 880, 1736, 100, { r: 18, parent: D, stroke: C.tint3, sw: 4 });
      s.b1 = rect(h, 104, 842, 190, 76, C.navy, D, 10); s.b2 = rect(h, 304, 842, 640, 76, C.blue, D, 10); s.b3 = rect(h, 954, 842, 190, 76, C.tint3, D, 10); s.b4 = tile(h, 1230, 880, 152, 76, 'Output', { parent: D, size: 28, fill: C.navy, stroke: C.navy, color: C.white, r: 10, shadow: false });
      const E = s.E = h.group();
      s.an = h.person(200, 340, 1.1, { parent: E }); s.anL = text(h, 'Analyst', 200, 475, 32, { parent: E });
      s.q = tile(h, 720, 340, 680, 110, 'Did this borrower meet its debt limit?', { parent: E, size: 32, fill: C.tint1, stroke: C.tint3 });
      s.cf = folder(h, 1560, 350, 420, 270, 'covenant-check', { parent: E, size: 34 });
      s.l = link(h, 'M1080,340 H1330', E); s.dot = dotAt(h, 1080, 340, E);
      s.sl = h.line('M200,620 H1200', { w: 6, color: C.tint3, parent: E });
      s.s6 = [0, 1, 2, 3, 4, 5].map(k => { const g = h.group(E); g.c = h.circle(200 + 200 * k, 620, 34, { fill: C.tint2, stroke: C.blue, sw: 4, parent: g }); g.t = text(h, String(k + 1), 200 + 200 * k, 621, 30, { parent: g }); return g; });
      s.mk = h.circle(200, 620, 45, { fill: 'none', stroke: C.navy, sw: 7, parent: E });
      s.dl = link(h, 'M400,675 V755', E); s.df = file(h, 400, 825, 380, 120, 'Definitions file', { parent: E, size: 32 });
      s.ml = link(h, 'M1000,675 V755', E); s.mf = file(h, 1000, 825, 380, 120, 'Memo template', { parent: E, size: 32, fill: '#F3F4F7', color: C.grey, accent: C.grey }); s.mfl = text(h, 'Closed until step 5', 1000, 925, 28, { parent: E, color: C.grey });
      s.tk = rect(h, 1380, 610, 380, 54, C.tint2, E, 27); s.tkf = rect(h, 1380, 610, 0, 54, C.blue, E, 27); s.tkl = text(h, 'Tokens used', 1570, 710, 32, { parent: E, color: C.ink });
      s.mon = monitor(h, 'MONITOR: token figures are specification guidance, and some agents load names without descriptions.');
      return s;
    },
    update(h, s) {
      ap(h, s.mon, 0, 0, 0.5, { from: 1 });
      phase(h, s.A, 0, 4);
      ap(h, s.inst, 1, 0, 0.5); s.grid.forEach((f, k) => { ap(h, f, 1, 0.1 + 0.12 * k, 0.5); }); h.set(s.rowR, { y: keyed(h, 0, [[2, 0.8, 0.5, 190], [2, 1.7, 0.5, 380]]), o: win(h, 2, 3) });
      const L = 60 * 0 + 520 * (0.55 * seg(h, 2, 0.2, 2) + 0.4 * seg(h, 3, 0, 1.2)); s.lev.setAttribute('height', L); s.lev.setAttribute('y', 872 - L); h.set(s.lev, { o: seg(h, 2, 0.1, 0.2) }); ap(h, s.un, 3, 1.2, 0.6);
      phase(h, s.B, 4, 7); ap(h, s.pd, 4, 0.6, 0.7);
      const H = keyed(h, 110, [[6, 0.2, 1.2, 520]]); s.doc.setAttribute('height', H); s.doc.setAttribute('y', 400); h.set(s.doc, { o: seg(h, 5, 0, 0.5) }); s.docE.setAttribute('height', H - 44); h.set(s.docE, { o: seg(h, 5, 0, 0.5) });
      s.p1.forEach((b, k) => { width(b, [420, 340][k] * seg(h, 5, 0.4 + 0.5 * k, 0.8)); h.set(b, { o: seg(h, 5, 0.4 + 0.5 * k, 0.2) }); }); ap(h, s.p1l, 5, 1.4, 0.6);
      s.p2.forEach((b, k) => h.set(b, { o: seg(h, 6, 0.8 + 0.12 * k, 0.5) })); ap(h, s.p2l, 6, 1.7, 0.6);
      phase(h, s.D, 7, 20);
      s.c.forEach((g, k) => ap(h, g, 7, 0.6 + 0.4 * k, 0.6)); h.set(s.line, { o: seg(h, 7, 1, 0.6) });
      h.set(s.ring, { x: 620 * seg(h, 12, 0.2, 1.1) + 620 * seg(h, 16, 0.2, 1.1), o: seg(h, 8, 0, 0.5) });
      [8, 12, 16].forEach((l, k) => ap(h, s.hd[k], l, k ? 1.1 : 0.4, 0.6));
      s.strips.forEach((g, k) => { ap(h, g, 9, 0.1 + 0.4 * k, 0.6, { dy: 14 }); paint(g.box, C.white, C.tint2, k === 2 ? seg(h, 11, 0.4, 0.5) : 0); });
      ap(h, s.cx, 9, 0.6, 0.5); h.set(s.bar, { o: seg(h, 9, 0.6, 0.5) }); width(s.b1, 190 * seg(h, 9, 1.4, 1.4)); h.set(s.b1, { o: seg(h, 9, 1.4, 0.2) });
      ap(h, s.t1, 10, 0.1, 0.6); ap(h, s.body, 13, 0, 0.6); s.body.bars.forEach((b, k) => paint(b, C.tint2, C.blue, seg(h, 13, 0.6 + 0.3 * k, 0.28))); ap(h, s.t2, 14, 0.1, 0.6);
      const d = seg(h, 15, 0.4, 1); h.set(s.b2, { x: 336 * (1 - d), y: -260 * (1 - d), s: 0.62 + 0.38 * d, o: clamp(d * 4) });
      s.f.forEach((f, k) => { ap(h, f, 16, 1.2 + 0.25 * k, 0.6); }); paint(s.f[0].box, C.white, C.tint3, seg(h, 17, 0.2, 0.5));
      const e = seg(h, 17, 1, 1); h.set(s.b3, { x: 530 * (1 - e), y: -468 * (1 - e), o: clamp((e - 0.1) * 4) });
      const o = seg(h, 18, 0.4, 1.1); h.set(s.b4, { x: 350 * (1 - o), y: -272 * (1 - o), o: clamp((o - 0.25) * 4) }); paint(s.f[2].edge, C.blue, C.navy, seg(h, 18, 0, 0.4));
      ap(h, s.t3, 19, 0.1, 0.6);
      phase(h, s.E, 20);
      ap(h, s.an, 20, 0.6, 0.6); ap(h, s.anL, 20, 0.7, 0.6); ap(h, s.q, 20, 1.2, 0.6, { dx: -30 });
      ap(h, s.cf, 21, 0, 0.6); h.set(s.l, { o: seg(h, 21, 0.2, 0.5) }); const p = seg(h, 21, 0.7, 0.9); h.set(s.dot, { x: 250 * p, o: seg(h, 21, 0.4, 0.3) * (1 - clamp((p - 0.88) / 0.12)) }); paint(s.cf.front, C.tint2, C.tint3, seg(h, 21, 1.6, 0.5));
      h.set(s.sl, { o: seg(h, 22, 0, 0.5) }); s.s6.forEach((g, k) => { ap(h, g, 22, 0.1 + 0.08 * k, 0.5); }); h.set(s.mk, { x: 200 * seg(h, 22, 1.8, 0.8), o: seg(h, 22, 0.8, 0.4) });
      h.set(s.dl, { o: seg(h, 22, 2.5, 0.4) }); ap(h, s.df, 22, 2.6, 0.6, { dy: -20 });
      h.set(s.ml, { o: seg(h, 23, 0.1, 0.5) }); ap(h, s.mf, 23, 0.2, 0.6); ap(h, s.mfl, 23, 1, 0.6);
      h.set(s.tk, { o: seg(h, 24, 0, 0.5) }); width(s.tkf, 54 + 40 * seg(h, 24, 0.5, 0.9)); h.set(s.tkf, { o: seg(h, 24, 0.4, 0.3) }); ap(h, s.tkl, 24, 0.2, 0.5);
    }
  };

  /* ------------------------------------------------------------------ 7. the saving */
  SCENES.s07 = {
    build(h) {
      const s = {}, A = s.A = h.group();
      s.f = []; for (let k = 0; k < 8; k++) { const x = 190 + k * 220, g = folder(h, x, 340, 176, 150, '', { parent: A }); g.st = rect(h, x - 58, 350, 116, 16, C.white, g); if (k === 5) { g.fi = file(h, x, 290, 120, 95, '', { parent: g.inner }); } s.f.push(g); }
      s.la = text(h, 'Every Skill in full', 110, 520, 34, { anchor: 'start', color: C.ink, parent: A }); s.ba = rect(h, 110, 560, 100, 80, C.tint3, A, 10);
      s.lb = text(h, 'Staged loading', 110, 740, 34, { anchor: 'start', color: C.ink, parent: A }); s.bb = rect(h, 110, 780, 30, 80, C.navy, A, 4);
      const B = s.B = h.group();
      s.g1 = pill(h, 660, 250, 420, 76, 'Lower cost', { parent: B, size: 34 }); s.g2 = pill(h, 1260, 250, 420, 76, 'Protected quality', { parent: B, size: 34 });
      s.cx = h.card(960, 640, 1100, 600, { parent: B, fill: C.white, stroke: C.tint3, sw: 4 }); s.imp = tile(h, 960, 640, 560, 100, 'Important text', { parent: B, size: 38, color: C.white, fill: C.navy, stroke: C.navy, shadow: false });
      s.ir = [400, 460, 520, 760, 820].map((y, k) => rect(h, 480 + (k % 2) * 60, y - 13, 900 - (k % 3) * 60, 26, C.tint3, B, 13)); s.irl = text(h, 'Irrelevant text', 960, 890, 32, { parent: B, color: C.grey });
      const D = s.D = h.group();
      s.bot = h.bot(190, 290, 0.9, { parent: D }); s.t20 = text(h, 'Twenty Skills', 280, 265, 44, { anchor: 'start', parent: D }); s.t5 = text(h, '5,000 tokens each', 280, 322, 32, { anchor: 'start', color: C.ink, weight: 600, parent: D });
      s.l1 = text(h, 'All instructions', 110, 440, 34, { anchor: 'start', color: C.ink, parent: D }); s.n1 = text(h, '0 tokens', 1610, 430, 60, { anchor: 'end', parent: D }); s.b1 = rect(h, 110, 485, 0, 90, C.tint3, D, 10);
      s.rq = tile(h, 1735, 530, 190, 90, ['First', 'request'], { parent: D, size: 28, lh: 34, fill: C.tint1 });
      s.l2 = text(h, 'Names and descriptions', 110, 690, 34, { anchor: 'start', color: C.ink, parent: D }); s.b2 = rect(h, 110, 735, 0, 90, C.navy, D, 6); s.b3 = rect(h, 144, 735, 75, 90, C.blue, D, 6);
      s.n2 = text(h, '0 tokens', 270, 780, 60, { anchor: 'start', parent: D }); s.pc = text(h, '2% of the full load', 730, 782, 32, { anchor: 'start', color: C.ink, parent: D }); s.add = text(h, '5,000 more for covenant-check', 110, 885, 32, { anchor: 'start', color: C.blue, parent: D });
      s.stack = [3, 2, 1, 0].map(k => folder(h, 1520 + k * 26, 790 - k * 20, 260, 190, '', { parent: D, size: 32 })); s.n19 = text(h, 'Nineteen Skills stay closed', 1540, 930, 30, { color: C.ink, parent: D });
      const E = s.E = h.group(), ex = s.ex = [430, 960, 1490];
      s.b = h.bot(960, 320, 1.1, { parent: E }); s.bl = text(h, 'Agent', 1085, 320, 32, { anchor: 'start', parent: E });
      s.ef = ex.map((x, k) => { const g = folder(h, x, 760, 380, 250, '', { parent: E }); g.d = tile(h, x, 525, 380, 84, 'Description', { parent: E, size: 32 }); if (k === 2) g.fs = [0, 1, 2].map(j => file(h, x - 110 + 110 * j, 800, 92, 104, '', { parent: E, accent: C.grey, fill: '#F3F4F7' })); return g; });
      s.er = outline(h, 430, 525, 410, 112, { parent: E, color: C.navy }); s.rt = text(h, 'Right Skill', 1490, 930, 34, { parent: E }); s.ch = text(h, 'Chosen', 430, 930, 34, { parent: E, color: C.grey });
      const F = s.F = h.group();
      s.fb = h.bot(960, 320, 1.1, { parent: F }); s.ff = [];
      for (let k = 0; k < 8; k++) s.ff.push(folder(h, 190 + k * 220, 660, 190, 150, '', { parent: F }));
      s.few = text(h, 'Fewer, distinct Skills', 960, 900, 40, { parent: F }); s.fl = link(h, 'M960,410 V540', F); s.fd = dotAt(h, 960, 410, F); s.ok = h.badge(1100, 560, 'ok', 32); F.appendChild(s.ok);
      s.mon = monitor(h, 'MONITOR: about 100 and 5,000 tokens per Skill are the specification’s guidance figures.');
      return s;
    },
    update(h, s) {
      ap(h, s.mon, 0, 0, 0.5, { from: 1 });
      phase(h, s.A, 0, 5);
      s.f.forEach((g, k) => { ap(h, g, k < 2 ? 1 : 2, k < 2 ? 0.2 * k : 0.2 + 0.3 * (k - 2), 0.5, { dy: -14 }); paint(g.st, C.white, C.navy, seg(h, 3, 0.2 + 0.28 * k, 0.24)); if (g.fi) h.set(g.fi, { y: 76 * (1 - seg(h, 4, 1.2, 0.9)), o: seg(h, 4, 1.1, 0.2) }); });
      const n = 2 * seg(h, 1, 0.6, 1) + 6 * seg(h, 2, 0.3, 2.1); [s.la, s.lb].forEach((l, k) => ap(h, l, 1, 0.3 + 0.3 * k, 0.5));
      width(s.ba, 205 * n); width(s.bb, 5 * n + 205 * seg(h, 4, 1.8, 0.8)); h.set(s.ba, { o: seg(h, 1, 0.5, 0.3) }); h.set(s.bb, { o: seg(h, 1, 0.7, 0.3) });
      phase(h, s.B, 5, 8); ap(h, s.g1, 5, 0.6, 0.6); ap(h, s.g2, 5, 1.9, 0.6); h.set(s.cx, { o: seg(h, 6, 0, 0.5) }); ap(h, s.imp, 6, 0.4, 0.6);
      s.ir.forEach((b, k) => { const p = seg(h, 7, 0.1 + 0.32 * k, 0.6); h.set(b, { x: (k % 2 ? 90 : -40) * (1 - p), o: p }); }); ap(h, s.irl, 7, 1.4, 0.5); s.imp.box.setAttribute('stroke', 'none'); paint(s.imp.box, C.navy, '#6F8FCB', seg(h, 7, 0.9, 1));
      phase(h, s.D, 8, 16); ap(h, s.bot, 8, 0.6, 0.6); ap(h, s.t20, 9, 0.1, 0.6); ap(h, s.t5, 9, 1.4, 0.6);
      ap(h, s.l1, 10, 0, 0.5); const a = seg(h, 10, 0.4, 2); width(s.b1, 1500 * a); h.set(s.b1, { o: seg(h, 10, 0.4, 0.2) }); s.n1.textContent = (Math.round(100 * a) * 1000).toLocaleString('en-US') + ' tokens'; h.set(s.n1, { o: seg(h, 10, 0.3, 0.4) });
      ap(h, s.rq, 11, 0.2, 0.7, { dx: 0, dy: -30 });
      ap(h, s.l2, 12, 0, 0.5); const b = seg(h, 12, 1, 1.3); width(s.b2, 30 * b); h.set(s.b2, { o: seg(h, 12, 1, 0.2) }); s.n2.textContent = (Math.round(20 * b) * 100).toLocaleString('en-US') + ' tokens'; h.set(s.n2, { o: seg(h, 12, 0.9, 0.4) });
      ap(h, s.pc, 13, 0.1, 0.6); width(s.b3, 75 * seg(h, 14, 1.4, 0.9)); h.set(s.b3, { o: seg(h, 14, 1.4, 0.2) }); ap(h, s.add, 14, 2, 0.6);
      s.stack.forEach((f, k) => ap(h, f, 15, 0.1 + 0.2 * k, 0.6, { dx: 30 })); ap(h, s.n19, 15, 0.9, 0.6);
      phase(h, s.E, 16, 20); ap(h, s.b, 16, 0.6, 0.6); ap(h, s.bl, 16, 0.7, 0.6); s.ef.forEach((g, k) => { ap(h, g, 16, 1 + 0.25 * k, 0.6); ap(h, g.d, 17, 0.1 + 0.2 * k, 0.5); });
      h.set(s.er, { x: keyed(h, 0, [[17, 1.4, 0.6, 530], [17, 2.4, 0.6, 1060], [18, 0.2, 0.9, 0]]), o: seg(h, 17, 0.8, 0.4) }); ap(h, s.ch, 18, 1, 0.5); ap(h, s.rt, 18, 1.4, 0.5);
      paint(s.ef[2].front, C.tint2, '#E4E7EE', seg(h, 19, 0, 0.6)); paint(s.ef[2].back, C.blue, C.grey, seg(h, 19, 0, 0.6)); s.ef[2].fs.forEach((f, k) => ap(h, f, 19, 0.4 + 0.3 * k, 0.6));
      phase(h, s.F, 20); const keep = { 1: 430, 3: 960, 6: 1490 }, col = { 1: C.tint3, 3: C.navy, 6: C.white };
      ap(h, s.fb, 20, 0.6, 0.6);
      s.ff.forEach((f, k) => { const p = seg(h, 20, 0.6 + 0.12 * k, 0.5, 'out'), x = 190 + k * 220; if (k in keep) { const m = seg(h, 21, 0.7 + 0.6 * Object.keys(keep).indexOf(String(k)), 0.6); h.set(f, { x: (keep[k] - x) * m, s: 1 + 0.5 * m, o: p }); paint(f.front, C.tint2, col[k], seg(h, 22, 0.5 + 0.4 * Object.keys(keep).indexOf(String(k)), 0.6)); } else h.set(f, { o: p * (1 - seg(h, 21, 0.1 + 0.08 * k, 0.5)) }); });
      ap(h, s.few, 22, 0.2, 0.6); h.set(s.fl, { o: seg(h, 23, 0, 0.5) }); const q = seg(h, 23, 0.5, 0.9); h.set(s.fd, { y: 130 * q, o: seg(h, 23, 0.2, 0.3) * (1 - clamp((q - 0.88) / 0.12)) }); ap(h, s.ok, 23, 1.5, 0.6, { from: 0.5 });
    }
  };

  /* ------------------------------------------------------------------ 8. a relevant Skill can stay closed */
  SCENES.s08 = {
    build(h) {
      const s = {}, A = s.A = h.group();
      s.rq = tile(h, 330, 400, 380, 130, 'Request', { parent: A, size: 40, fill: C.tint1, color: C.navy });
      s.ds = file(h, 1560, 370, 460, 250, 'Description', { parent: A, bars: 4, size: 34, gap: 36 });
      s.bot = h.bot(960, 400, 1.6, { parent: A }); s.bl = text(h, 'Model', 960, 550, 34, { parent: A });
      s.la = link(h, 'M540,400 H840', A); s.lb = link(h, 'M1310,400 H1080', A); s.dt = dotAt(h, 540, 400, A);
      s.fo = folder(h, 1560, 730, 420, 270, 'Relevant Skill', { parent: A, size: 34 }); s.cl = text(h, 'Stays closed', 1560, 920, 32, { color: C.grey, parent: A });
      s.ask = tile(h, 700, 690, 620, 110, 'Will this Skill help?', { parent: A, size: 38, color: C.navy });
      s.pr = ['ok', 'ok', 'stop'].map((k, i) => { const b = h.badge(560 + 140 * i, 830, k, 42); A.appendChild(b); return b; }); s.prl = text(h, 'Predictions', 700, 920, 32, { color: C.ink, parent: A });
      const B = s.B = h.group(), cx = 500, cy = 560, R = 230, arc = `M${cx},${cy - R} A${R},${R} 0 1 1 ${cx - 0.01},${cy - R}`;
      s.tr = h.el('path', { d: arc, fill: 'none', stroke: C.tint2, 'stroke-width': 52 }, B);
      const pt = q => [cx + R * Math.sin(q * 2 * Math.PI), cy - R * Math.cos(q * 2 * Math.PI)], p0 = pt(0.727), p1 = pt(0.993);
      s.miss = h.el('path', { d: `M${p0[0]},${p0[1]} A${R},${R} 0 0 1 ${p1[0]},${p1[1]}`, fill: 'none', stroke: C.yellow, 'stroke-width': 52 }, B);
      s.arc = h.el('path', { d: arc, fill: 'none', stroke: C.blue, 'stroke-width': 52 }, B); s.arcL = 2 * Math.PI * R;
      s.n = text(h, '0%', cx, cy - 14, 100, { parent: B }); s.nl = text(h, 'loaded', cx, cy + 66, 36, { parent: B, color: C.ink });
      const a = 0.44 * 2 * Math.PI, tx = q => cx + q * Math.sin(a), ty = q => cy - q * Math.cos(a);
      s.tick = h.el('line', { x1: tx(196), y1: ty(196), x2: tx(290), y2: ty(290), stroke: C.navy, 'stroke-width': 7, 'stroke-linecap': 'round' }, B); s.tl = text(h, '44%', 655, 860, 36, { parent: B });
      s.rl = text(h, 'Skills Claude loaded', cx, 930, 34, { parent: B, color: C.ink }); s.ml = text(h, 'Missed', 225, 330, 36, { parent: B });
      s.pp = h.group(B); s.ppb = h.card(1360, 330, 760, 180, { parent: s.pp }); text(h, 'April 2026 preprint', 1360, 295, 42, { parent: s.pp }); s.uc = text(h, 'UC Santa Barbara and MIT', 1360, 365, 34, { parent: B, color: C.ink, weight: 600 });
      s.ppo = outline(h, 1360, 330, 760, 180, { parent: B, r: 24 });
      s.sk = h.group(B); h.card(1360, 670, 560, 420, { parent: s.sk, r: 18 }); text(h, 'Skill', 1360, 505, 38, { parent: s.sk });
      s.skb = [0, 1, 2, 3, 4, 5].map(k => ({ w: [240, 460, 430, 460, 400, 300][k], b: rect(h, 1130, 560 + k * 50, 10, 22, C.tint3, B, 11) })); s.rw = text(h, 'Skill rewritten', 1360, 930, 34, { parent: B }); s.nd = text(h, 'Name and description only', 1360, 930, 34, { parent: B });
      const D = s.D = h.group();
      s.b2 = h.bot(430, 400, 1.5, { parent: D }); s.b2l = text(h, 'Agent', 430, 545, 34, { parent: D }); s.ans = file(h, 1000, 400, 480, 280, 'Answer', { parent: D, bars: 5, size: 38, gap: 34 }); s.ne = text(h, 'No error raised', 1000, 595, 34, { parent: D, color: C.ink });
      s.gk = tile(h, 430, 790, 480, 120, 'General knowledge', { parent: D, size: 36, fill: C.tint1, color: C.navy }); s.gl = link(h, 'M430,715 V590', D); s.gd = dotAt(h, 430, 715, D);
      s.tf = ['Definitions', 'Template', 'Script'].map((t, k) => file(h, 1550, 330 + k * 170, 400, 120, t, { parent: D, size: 34, accent: C.grey, color: C.grey, fill: '#F3F4F7' })); s.nu = text(h, 'Not used', 1550, 800, 34, { parent: D, color: C.grey });
      const E = s.E = h.group();
      s.d2 = file(h, 460, 400, 520, 270, 'Description', { parent: E, bars: 4, size: 38, gap: 38 }); s.fo2 = folder(h, 1440, 460, 480, 310, 'Skill', { parent: E, size: 40 }); s.fi2 = file(h, 1440, 350, 340, 200, '', { parent: s.fo2.inner, bars: 4 });
      s.le = link(h, 'M740,440 H1180', E, { w: 8 }); s.de = dotAt(h, 740, 440, E, 16);
      s.ts = [['Description tests', 750], ['Instruction tests', 870]].map(([t, y]) => { const b = h.badge(1640, y, 'ok', 32); E.appendChild(b); return { l: text(h, t, 200, y, 36, { anchor: 'start', color: C.ink, parent: E }), t: rect(h, 620, y - 25, 940, 50, C.tint2, E, 25), b: rect(h, 620, y - 25, 0, 50, C.blue, E, 25), k: b }; });
      s.mon = monitor(h, 'MONITOR: the loading rates come from one April 2026 preprint and may change.');
      return s;
    },
    update(h, s) {
      ap(h, s.mon, 0, 0, 0.5, { from: 1 });
      phase(h, s.A, 0, 7); ap(h, s.rq, 1, 0.1, 0.6, { dx: -20 }); ap(h, s.ds, 1, 1.4, 0.6, { dx: 20 }); ap(h, s.bot, 2, 0, 0.6); ap(h, s.bl, 2, 0.2, 0.6); h.set(s.la, { o: seg(h, 2, 0.3, 0.5) }); h.set(s.lb, { o: seg(h, 2, 0.3, 0.5) });
      const p = seg(h, 2, 0.7, 0.9); h.set(s.dt, { x: 300 * p, o: seg(h, 2, 0.5, 0.3) * (1 - clamp((p - 0.88) / 0.12)) });
      ap(h, s.fo, 3, 0, 0.6, { dy: 20 }); ap(h, s.cl, 3, 1, 0.6); s.ds.bars.forEach((b, k) => paint(b, C.tint2, C.blue, seg(h, 4, 0.4 + 0.5 * k, 0.5))); ap(h, s.ask, 5, 0, 0.6);
      s.pr.forEach((b, k) => ap(h, b, 6, 0.1 + 0.6 * k, 0.5, { from: 0.5 })); ap(h, s.prl, 6, 0.1, 0.5);
      phase(h, s.B, 7, 17); ap(h, s.pp, 7, 0.6, 0.6, { dy: 20 }); ap(h, s.uc, 8, 0.3, 0.6); h.set(s.tr, { o: seg(h, 9, 0, 0.6) }); ap(h, s.rl, 9, 1.5, 0.6);
      const v = 0.44 * seg(h, 10, 0.8, 1.6) + 0.28 * seg(h, 12, 0.3, 1.3); s.arc.style.strokeDasharray = `${s.arcL} ${s.arcL}`; s.arc.style.strokeDashoffset = s.arcL * (1 - v); h.set(s.arc, { o: v > 0.001 ? 1 : 0 }); s.n.textContent = Math.round(v * 100) + '%';
      h.set(s.n, { o: seg(h, 10, 0.1, 0.5) }); h.set(s.nl, { o: seg(h, 10, 0.1, 0.5) }); h.set(s.tick, { o: seg(h, 12, 0.2, 0.5) }); ap(h, s.tl, 12, 0.2, 0.5);
      ap(h, s.sk, 11, 0, 0.5); const dim = win(h, 13);
      s.skb.forEach((r, k) => { const old = 1 - seg(h, 11, 0.5 + 0.4 * k, 0.2), neu = seg(h, 11, 0.7 + 0.4 * k, 0.4); width(r.b, r.w * (0.85 * old + neu)); r.b.setAttribute('fill', neu > 0 ? C.blue : C.tint3); h.set(r.b, { o: seg(h, 11, 0, 0.5) * (k > 1 ? 1 - 0.8 * dim : 1) }); });
      ap(h, s.rw, 11, 1.4, 0.6, { k: 1 - seg(h, 13, 0, 0.4) }); ap(h, s.nd, 14, 0.2, 0.6);
      paint(s.n, C.navy, C.grey, seg(h, 15, 2, 0.8) * (1 - seg(h, 16, 0, 0.4))); h.set(s.ppo, { o: win(h, 15, 16) }); h.set(s.miss, { o: seg(h, 16, 0.6, 0.6) }); ap(h, s.ml, 16, 0.9, 0.6);
      phase(h, s.D, 17, 20); ap(h, s.b2, 17, 0.6, 0.6); ap(h, s.b2l, 17, 0.7, 0.6); const u = seg(h, 17, 1.3, 1); h.set(s.ans, { x: -420 * (1 - u), s: 0.5 + 0.5 * u, o: clamp((u - 0.4) * 3) });
      ap(h, s.ne, 18, 0.2, 0.6); ap(h, s.gk, 18, 1.4, 0.6); h.set(s.gl, { o: seg(h, 18, 1.7, 0.4) }); const g = seg(h, 18, 2.2, 0.8); h.set(s.gd, { y: -125 * g, o: seg(h, 18, 1.9, 0.3) * (1 - clamp((g - 0.88) / 0.12)) });
      s.tf.forEach((f, k) => ap(h, f, 19, 0.2 + 0.5 * k, 0.6)); ap(h, s.nu, 19, 1.6, 0.6);
      phase(h, s.E, 20); ap(h, s.d2, 20, 0.6, 0.6); s.d2.bars.forEach((b, k) => paint(b, C.tint2, C.blue, seg(h, 20, 1 + 0.3 * k, 0.28))); ap(h, s.fo2, 21, 0, 0.6); h.set(s.le, { o: seg(h, 21, 0.2, 0.5) }); const e = seg(h, 21, 0.7, 0.9); h.set(s.de, { x: 440 * e, o: seg(h, 21, 0.4, 0.3) * (1 - clamp((e - 0.88) / 0.12)) }); h.set(s.fi2, { y: 162 * (1 - seg(h, 21, 1.6, 0.9)), o: seg(h, 21, 1.5, 0.2) });
      s.ts.forEach((t, k) => { ap(h, t.l, 22, 0.1 + 0.3 * k, 0.5); h.set(t.t, { o: seg(h, 22, 0.1 + 0.3 * k, 0.5) }); width(t.b, 940 * seg(h, 22, 0.6 + 0.3 * k, 1.2)); h.set(t.b, { o: seg(h, 22, 0.6 + 0.3 * k, 0.2) }); ap(h, t.k, 22, 2 + 0.3 * k, 0.5, { from: 0.5 }); });
    }
  };

  /* ------------------------------------------------------------------ 9. four approaches */
  SCENES.s09 = {
    build(h) {
      const s = {}, A = s.A = h.group();
      s.fo = folder(h, 560, 620, 460, 310, 'Skill', { parent: A, size: 42 });
      s.w = ['Write', 'Test', 'Maintain'].map((t, k) => tile(h, 1010, 730 - k * 120, 340, 100, t, { parent: A, size: 36, fill: [C.blue, C.blue, C.navy][k], stroke: 'none', color: C.white }));
      s.sp = file(h, 1520, 715, 300, 130, 'Prompt', { parent: A, size: 36 }); s.spl = text(h, 'Simpler approach', 1520, 830, 32, { parent: A, color: C.ink }); s.fol = text(h, 'More effort', 780, 860, 32, { parent: A, color: C.ink });
      const B = s.B = h.group(), X = s.X = [300, 740, 1180, 1620], T = s.T = [760, 640, 520, 400];
      s.st = ['One-off prompt', 'Prompt file', 'Skill', 'GenAI workflow'].map((t, k) => { const g = h.group(B); g.box = h.el('rect', { x: X[k] - 205, y: T[k], width: 410, height: 970 - T[k], rx: 18, fill: C.tint2, stroke: C.tint3, 'stroke-width': 3 }, g); g.t = text(h, t, X[k], T[k] + 55, 38, { parent: g }); return g; });
      s.ln = [0, 1, 2].map(k => link(h, `M${X[k] + 60},${T[k] - 45} C${X[k] + 180},${T[k] - 60} ${X[k + 1] - 160},${T[k + 1] - 130} ${X[k + 1] - 60},${T[k + 1] - 60}`, B));
      const two = (k, a, b) => [a, b].map((t, j) => t && text(h, t, X[k], T[k] - 170 + j * 44, 29, { parent: B, color: C.ink, weight: 600 }));
      s.cd = [two(0, 'New or exploratory', 'Unlikely to return'), two(1, 'Task recurs', 'Colleagues need it'), two(2, 'Needs files or scripts', 'Loads without reminders'), ['Same steps at volume', 'Waits for approvals', 'Several systems'].map((t, j) => text(h, t, X[3], [212, 288, 250][j], 29, { parent: B, color: C.ink, weight: 600 }))];
      s.jd = text(h, 'Takes judgment', 1180, 655, 30, { parent: B, color: C.ink, weight: 600 }); s.pe = h.person(1180, 760, 0.85, { parent: B }); s.pel = text(h, 'Person reviews', 1180, 880, 28, { parent: B, color: C.ink });
      s.pel2 = text(h, 'Analyst reviews', 1180, 880, 28, { parent: B, color: C.ink });
      s.fx = [0, 1, 2, 3].map(k => h.circle(1500 + 80 * k, 560, 26, { fill: C.blue, parent: B })); s.fxl = h.line('M1500,560 H1740', { w: 6, color: C.blue, parent: B }); B.insertBefore(s.fxl, s.fx[0]);
      s.fxt = text(h, 'Code fixes the sequence', 1620, 770, 28, { parent: B, color: C.ink }); s.mc = text(h, 'Model call', 1580, 670, 28, { parent: B }); s.ml = link(h, 'M1580,600 V640', B, { color: C.navy });
      s.tk = tile(h, X[0], T[0] - 48, 150, 70, 'Task', { parent: B, size: 30, fill: C.navy, stroke: 'none', color: C.white, r: 35 });
      s.cv = tile(h, X[0], T[0] - 48, 300, 70, 'Covenant check', { parent: B, size: 30, fill: C.navy, stroke: 'none', color: C.white, r: 35 });
      s.ex = [text(h, 'One question', X[0], T[0] - 125, 32, { parent: B, color: C.ink }), text(h, 'Every quarter', X[1], T[1] - 125, 32, { parent: B, color: C.ink }), h.group(B)];
      text(h, 'Definitions, template, script', X[2], T[2] - 125, 28, { parent: s.ex[2], color: C.ink });
      s.lit = outline(h, 1180, 745, 410, 450, { parent: B, r: 18, color: C.navy });
      return s;
    },
    update(h, s) {
      phase(h, s.A, 0, 4); ap(h, s.fo, 1, 0.1, 0.7, { dy: 24 }); s.w.forEach((w, k) => { const p = seg(h, 2, 0.1 + 0.6 * k, 0.6); h.set(w, { y: -90 * (1 - p), o: clamp(p * 2) }); }); ap(h, s.fol, 2, 1.8, 0.5); ap(h, s.sp, 3, 0.8, 0.6, { dx: 30 }); ap(h, s.spl, 3, 1.2, 0.6);
      phase(h, s.B, 4);
            s.st.forEach((g, k) => {
        const p = seg(h, k ? 5 : 4, k ? 0.1 + 0.4 * (k - 1) : 0.7, 0.6, 'out'); h.set(g, { y: 40 * (1 - p), o: p });
        const flash = seg(h, 6, 0.2 + 0.45 * k, 0.4) * (1 - seg(h, 7, 0.1 + 0.28 * k, 0.25));
        const a = [win(h, 8, 11), win(h, 11, 12) + 0.45 * win(h, 12, 15), win(h, 15, 20), win(h, 20, 22)][k], b = [win(h, 22, 24), win(h, 24, 25), win(h, 25), 0][k]; paint(g.box, C.tint1, C.tint3, clamp(flash + a + b));
      });
      s.ln.forEach((l, k) => h.set(l, { o: seg(h, 7, 0.4 + 0.4 * k, 0.6) * (1 - seg(h, [9, 12, 13][k], 0, 0.4)) }));
      const out = 1 - seg(h, 22, 0, 0.45); [[8, 1.6, 9, 1.2], [10, 0.1, 10, 1.6], [13, 0.2, 14, 0.2], [18, 0.3, 19, 0.4]].forEach((c, k) => { ap(h, s.cd[k][0], c[0], c[1], 0.6, { k: out }); ap(h, s.cd[k][1], c[2], c[3], 0.6, { k: out }); }); ap(h, s.cd[3][2], 18, 2.6, 0.6, { k: out });
      const hop = (l, off) => seg(h, l, off, 1);
      const a = hop(11, 0.55), b = hop(15, 0.55), c = hop(20, 0.55); h.set(s.tk, { x: 440 * (a + b + c), y: -120 * (a + b + c), o: seg(h, 8, 0.3, 0.6) * out });
      ap(h, s.jd, 16, 0.3, 0.6, { k: out }); h.set(s.pe, { o: seg(h, 17, 0, 0.6) * out + seg(h, 27, 0.1, 0.6) }); ap(h, s.pel, 17, 0.2, 0.6, { k: out }); ap(h, s.pel2, 27, 0.3, 0.6);
      s.fx.forEach((d, k) => { ap(h, d, 21, 0.1 + 0.3 * k, 0.5, { k: out }); paint(d, C.blue, C.yellow, 0); }); h.set(s.fxl, { o: seg(h, 21, 0.4, 0.6) * out }); ap(h, s.fxt, 21, 0.9, 0.6, { k: out }); paint(s.fx[1], C.blue, C.navy, seg(h, 21, 2, 0.4)); ap(h, s.mc, 21, 2.1, 0.6, { k: out }); h.set(s.ml, { o: seg(h, 21, 2.1, 0.5) * out });
      const e = hop(24, 0.55), f = hop(25, 0.55); h.set(s.cv, { x: 440 * (e + f), y: -120 * (e + f), o: seg(h, 22, 0.6, 0.6) });
      ap(h, s.ex[0], 23, 0.1, 0.6); ap(h, s.ex[1], 24, 1.6, 0.6); ap(h, s.ex[2], 26, 0.1, 0.6); h.set(s.lit, { o: seg(h, 27, 0.9, 0.6) });
    }
  };

  /* ------------------------------------------------------------------ 10. summary */
  SCENES.s10 = {
    build(h) {
      const s = {}, A = s.A = h.group();
      s.fo = folder(h, 390, 560, 460, 310, 'covenant-check', { parent: A, size: 36 }); s.fi = file(h, 390, 435, 330, 190, 'SKILL.md', { parent: s.fo.inner, bars: 4, size: 32 });
      s.st = [0, 1, 2, 3].map(k => rect(h, 190 + k * 104, 920 - 36 * (k + 1), 92, 36 * (k + 1), [C.tint3, C.tint3, C.blue, C.navy][k], A, 8));
      const B = s.B = h.group(); h.card(390, 600, 520, 700, { parent: B, r: 18 }); s.eg = rect(h, 130, 250, 520, 12, C.navy, B, 6); text(h, 'SKILL.md', 390, 305, 36, { parent: B });
      s.dl = text(h, 'Description', 170, 365, 30, { anchor: 'start', parent: B, color: C.ink }); s.d = [420, 330].map((w, k) => rect(h, 170, 400 + k * 34, w, 18, C.tint3, B)); s.dn = [400, 300].map((w, k) => rect(h, 170, 468 + k * 34, 0, 18, C.navy, B));
      s.bd = [440, 390, 430, 350, 440, 400, 260].map((w, k) => rect(h, 170, 590 + k * 48, w, 18, C.tint3, B)); s.bw = [440, 390, 430, 350, 440, 400, 260];
      s.cv = h.group(B); h.card(390, 740, 480, 370, { parent: s.cv, r: 16, fill: C.tint2, stroke: C.tint3 }); s.q = text(h, 'When to use it?', 390, 740, 40, { parent: B });
      s.r = ['A Skill is a folder for one kind of task', 'The description decides whether it loads', 'Detail loads when a step needs it', 'Conditions choose the approach'].map((t, k) => { const y = 325 + 185 * k, g = h.group(); g.box = h.card(1260, y, 1120, 140, { parent: g, r: 22 }); h.circle(785, y, 38, { fill: C.navy, parent: g }); text(h, String(k + 1), 785, y + 1, 34, { color: C.white, parent: g }); text(h, t, 855, y, 38, { anchor: 'start', color: C.ink, parent: g }); return g; });
      return s;
    },
    update(h, s) {
      [1, 3, 5, 7].forEach((l, k) => { ap(h, s.r[k], l, 0.2, 0.7, { dx: -20, from: 1 }); paint(s.r[k].box, C.white, C.tint1, clamp(win(h, l, [3, 5, 7, 10][k]) + seg(h, 18, 0.1 + 0.3 * k, 0.28))); });
      phase(h, s.A, 0, 10); ap(h, s.fo, 1, 0.4, 0.7, { dy: 24 }); h.set(s.fi, { y: keyed(h, 180, [[2, 0.2, 1.1, 0], [3, 0.4, 1, 180], [5, 0.4, 0.9, 100], [6, 0.4, 0.9, 0]]), o: seg(h, 2, 0, 0.2) }); paint(s.fo.front, C.tint2, '#EEF0F5', win(h, 4, 5));
      s.st.forEach((b, k) => ap(h, b, k === 3 ? 9 : 8, k === 3 ? 0.2 : 0.1 + 0.5 * k, 0.6, { dy: 24, from: 1 }));
      phase(h, s.B, 10); s.d.forEach(b => paint(b, C.tint3, C.blue, seg(h, 11, 0.4, 0.6))); paint(s.dl, C.ink, C.blue, seg(h, 11, 0, 0.35));
      const c = seg(h, 12, 0.1, 1); h.set(s.cv, { y: 60 * (1 - c), o: c * (1 - seg(h, 16, 0.1, 0.7)) }); h.set(s.q, { o: seg(h, 13, 0.4, 0.6) * (1 - seg(h, 16, 0, 0.4)) });
      s.dn.forEach((b, k) => { width(b, [400, 300][k] * seg(h, 14 + k, 0.4, 1.1)); h.set(b, { o: seg(h, 14 + k, 0.4, 0.2) }); });
      h.set(s.eg, { o: seg(h, 16, 0.4, 0.6) }); s.bd.forEach((b, k) => { paint(b, C.tint3, C.blue, seg(h, 17, 0.1 + 0.28 * k, 0.26)); });
    }
  };
})();
