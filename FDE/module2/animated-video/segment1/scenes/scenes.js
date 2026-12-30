/* scenes.js for Context and Process Mapping: Beyond a Single Prompt
 * One SCENES.<id> per scene in script.json. Rules: SKILL.md ("Scenes") and references/animation-patterns.md.
 * Objects are built at their resting place; update() is a pure function of time, anchored to subtitle lines with h.seg.
 */
(function () {
  const C = GL.C, clamp = GL.clamp;
  const REDT = '#FCE8E6', GREENT = '#E6F4EC';       // light grounds for the semantic red and green

  /* ------------------------------------------------------------------ helpers */
  function tile(h, cx, cy, w, hh, lines, o = {}) {
    const g = h.group(o.parent);
    h.card(cx, cy, w, hh, { r: o.r === undefined ? 22 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
    const arr = Array.isArray(lines) ? lines : [lines];
    const size = o.size || 30, lh = o.lh || size * 1.35;
    arr.forEach((s, i) => s && h.label(s, cx + (o.dx || 0), cy + (i - (arr.length - 1) / 2) * lh + (o.dy || 0),
      { size, weight: o.weight || 600, color: o.color || C.ink, parent: g }));
    return g;
  }
  function pill(h, cx, cy, w, hh, s, o = {}) {
    return tile(h, cx, cy, w, hh, s, {
      r: hh / 2, fill: o.fill || C.navy, stroke: o.stroke || o.fill || C.navy, sw: o.sw, color: o.color || C.white,
      size: o.size || 28, weight: 700, shadow: o.shadow, parent: o.parent, dx: o.dx
    });
  }
  function lab(h, s, x, y, size, color, parent, anchor) {
    return h.label(s, x, y, { size: size || 28, weight: 700, color: color || C.navy, parent, anchor });
  }
  function iconDoc(h, cx, cy, sc = 1, parent, col = C.blue) {
    const g = h.group(parent), w = 40 * sc, hh = 52 * sc;
    h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: 7 * sc, fill: C.white, stroke: col, 'stroke-width': 4 * sc }, g);
    for (let k = 0; k < 3; k++)
      h.el('rect', { x: cx - w / 2 + 9 * sc, y: cy - hh / 2 + 11 * sc + k * 11 * sc, width: (k === 2 ? 14 : 22) * sc, height: 5 * sc, rx: 2.5 * sc, fill: col === C.blue ? C.tint3 : col }, g);
    return g;
  }
  function iconSearch(h, cx, cy, sc = 1, parent) {
    const g = h.group(parent);
    h.el('circle', { cx: cx - 6 * sc, cy: cy - 6 * sc, r: 18 * sc, fill: C.tint1, 'fill-opacity': 0.4, stroke: C.blue, 'stroke-width': 6 * sc }, g);
    h.el('line', { x1: cx + 7 * sc, y1: cy + 7 * sc, x2: cx + 24 * sc, y2: cy + 24 * sc, stroke: C.blue, 'stroke-width': 8 * sc, 'stroke-linecap': 'round' }, g);
    return g;
  }
  function into(parent, el) { parent.appendChild(el); return el; }
  function bdg(h, parent, x, y, kind, r) { return into(parent, h.badge(x, y, kind, r)); }
  function qm(h, x, y, r, parent, fill) {            // a question mark in a disc
    const g = h.group(parent);
    h.circle(x, y, r, { fill: fill || C.grey, parent: g });
    lab(h, '?', x, y + 1, r * 1.25, C.white, g);
    return g;
  }
  function num(h, n, x, y, r, parent, fill, color) {
    const g = h.group(parent);
    h.circle(x, y, r, { fill: fill || C.navy, parent: g });
    lab(h, String(n), x, y + 1, r * 0.95, color || C.white, g);
    return g;
  }
  function outline(h, cx, cy, w, hh, col, parent, r = 22, sw = 5) {
    return h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: r, fill: 'none', stroke: col || C.blue, 'stroke-width': sw }, parent);
  }
  function bar(h, x, y, w, hh, col, parent) { return h.el('rect', { x, y, width: w, height: hh, rx: Math.min(hh / 2, 12), fill: col || C.tint3 }, parent); }
  /* skeleton text: rows of bars starting at x; returns the rects with their full width in .W */
  function text(h, x, y, ws, parent, col, o = {}) {
    return ws.map((w, i) => { const r = bar(h, x, y + i * (o.lh || 26), w, o.hh || 12, col || C.tint3, parent); r.W = w; return r; });
  }
  /* type the rows one after another during line i */
  function type(h, rows, i, off, d) {
    rows.forEach((r, k) => { const p = h.seg(i, off + k * d, d, 'soft'); r.setAttribute('width', r.W * p); h.set(r, { o: p > 0.01 ? 1 : 0 }); });
  }
  function grow(h, r, i, off, d) { const p = h.seg(i, off, d); r.setAttribute('width', r.W * p); h.set(r, { o: p > 0.004 ? 1 : 0 }); return p; }
  /* appear: fade + scale + slide, anchored to a line. Returns progress. o.out = [line, offset] fades it out again. */
  function ap(h, el, i, off, d, o = {}) {
    const p = h.seg(i, off, d === undefined ? 0.6 : d, o.ease || 'out');
    const f = o.from === undefined ? 0.9 : o.from;
    const q = o.out ? 1 - h.seg(o.out[0], o.out[1], o.out[2] || 0.3) : 1;
    h.set(el, { o: p * q, s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p), y: (o.dy || 0) * (1 - p) });
    return p;
  }
  const fade = (h, el, i, off, d, o = {}) => ap(h, el, i, off, d, Object.assign({ from: 1 }, o));
  /* phase gate: a group is invisible before line a (+0.5 s when a phase precedes it) and fades out at the start of line b */
  function ph(h, g, a, b) {
    const inn = a === null ? 1 : (h.seg(a, 0.5, 0.05) > 0 ? 1 : 0), out = b === null ? 1 : 1 - h.seg(b, 0, 0.45);
    h.set(g, { o: inn * out });
  }
  /* go: move el through points, one segment per [line, offset, duration]; fades in at o.a = [line, off], out at o.z = [line, off] */
  function go(h, el, pts, segs, o = {}) {
    let x = pts[0][0], y = pts[0][1];
    segs.forEach((s, k) => { const p = h.seg(s[0], s[1], s[2], 'inOut'); x += (pts[k + 1][0] - pts[k][0]) * p; y += (pts[k + 1][1] - pts[k][1]) * p; });
    const a = o.a ? h.seg(o.a[0], o.a[1], 0.4) : 1, z = o.z ? 1 - h.seg(o.z[0], o.z[1], 0.3) : 1;
    h.set(el, { x: x - pts[0][0], y: y - pts[0][1], o: a * z });
  }
  function drawIn(h, path, p) { h.draw(path, p); h.set(path, { o: p > 0.001 ? 1 : 0 }); }
  const pulse = (p) => 1 + 0.09 * Math.sin(Math.PI * p);

  /* ------------------------------------------------------------------ s01 cover */
  SCENES.s01 = {
    build(h) {
      const s = {}, Y = [390, 610, 830], A = s.A = h.group();
      s.mod = pill(h, 960, 250, 520, 62, 'Context and Process Mapping', { size: 26, fill: C.tint1, color: C.navy, shadow: false, parent: A });
      const W = [[210, 150, 180], [120, 220, 90], [190, 100, 230]];
      s.links = Y.map(y => { const g = h.group(A); h.dotted(`M620,${y} L880,610`, { parent: g }); h.dotted(`M1050,610 L1275,${y}`, { parent: g }); return g; });
      s.tok = Y.map(y => iconDoc(h, 640, y, 1.1, A));
      s.bot = h.bot(960, 620, 1.35, { parent: A });
      s.botLab = lab(h, 'Same model', 960, 745, 32, C.navy, A);
      s.per = Y.map(y => h.person(170, y - 10, 0.72, { parent: A }));
      s.card = Y.map(y => tile(h, 440, y, 330, 150, '', { parent: A }));
      s.rows = Y.map((y, i) => text(h, 310, y - 34, W[i], A, C.tint3, { hh: 16 }));
      s.edge = Y.map(y => outline(h, 440, y, 330, 150, C.blue, A));
      s.ans = Y.map((y, i) => tile(h, 1450, y, 330, 130, 'Answer ' + 'ABC'[i], { size: 34, weight: 700, color: C.navy, parent: A }));
      s.lit = Y.map((y, i) => { const g = h.group(A); outline(h, 1450, y, 330, 130, C.blue, g); return g; });
      s.ok = bdg(h, A, 1612, Y[0] - 58, 'ok', 26);
      s.pass = lab(h, 'Passed once', 1640, Y[0] + 6, 27, C.green, A, 'start');
      s.lost = lab(h, 'Not recorded', 1640, Y[0] + 6, 27, C.grey, A, 'start');
      s.h1 = lab(h, 'Three wordings', 440, 265, 32, C.navy, A);
      s.h2 = lab(h, 'Three answers', 1450, 265, 32, C.navy, A);
      s.q = qm(h, 605, Y[0], 28, A, C.navy);

      const B = s.B = h.group();
      s.term = lab(h, 'One-off prompting', 960, 340, 78, C.navy, B);
      const X = [420, 960, 1500];
      s.track = h.dotted('M420,810 L1500,810', { parent: B });
      s.st = ['Write a request', 'Check the reply', 'Move on'].map((t, i) => tile(h, X[i], 600, 420, 130, t, { size: 36, weight: 700, color: C.navy, fill: C.tint1, parent: B }));
      s.d = h.group(B); iconDoc(h, 420, 810, 2, s.d);
      s.dok = h.group(B); bdg(h, s.dok, 1010, 762, 'ok', 24);

      const D = s.D = h.group();
      s.pc = h.group(D); tile(h, 520, 600, 320, 190, '', { parent: s.pc }); text(h, 400, 545, [210, 150, 180], s.pc, C.tint3, { hh: 16, lh: 32 });
      s.pcl = lab(h, 'One prompt', 520, 735, 32, C.navy, D);
      s.pp = [400, 600, 800].map(y => { const g = h.group(D); h.person(180, y - 10, 0.72, { parent: g }); h.dotted(`M250,${y} L345,600`, { parent: g }); return g; });
      s.cl = h.dotted('M700,600 L800,600', { parent: D });
      const gx = [890, 1010, 1130], gy = [480, 600, 720];
      s.cells = []; gy.forEach(y => gx.forEach(x => s.cells.push(tile(h, x, y, 100, 100, '', { r: 16, fill: C.tint1, shadow: false, parent: D }))));
      s.cellLab = lab(h, 'Many cases', 1010, 380, 32, C.navy, D);
      s.al = h.dotted('M1200,600 L1400,600', { parent: D });
      s.next = tile(h, 1570, 600, 300, 160, 'Next task', { size: 36, weight: 700, color: C.navy, parent: D });
      s.nlit = outline(h, 1570, 600, 300, 160, C.blue, D);
      s.at = h.group(D); iconDoc(h, 1215, 600, 1.3, s.at);
      s.one = h.group(D); tile(h, 890, 480, 100, 100, '', { r: 16, fill: GREENT, stroke: C.green, sw: 4, shadow: false, parent: s.one }); bdg(h, s.one, 890, 480, 'ok', 26);
      s.cq = []; gy.forEach((y, j) => gx.forEach((x, i) => { if (i || j) s.cq.push(lab(h, '?', x, y + 1, 40, C.grey, D)); }));
      s.oneLab = lab(h, 'One case tested', 1010, 830, 32, C.green, D);
      s.restLab = lab(h, 'The rest untested', 1010, 880, 32, C.grey, D);

      const E = s.E = h.group();
      s.e1 = h.group(E); h.card(520, 600, 720, 420, { parent: s.e1 }); lab(h, 'What a test proves', 520, 470, 42, C.navy, s.e1); iconDoc(h, 520, 650, 3.4, s.e1);
      s.e1b = bdg(h, E, 590, 580, 'ok', 32);
      s.e2 = h.group(E); h.card(1400, 600, 720, 420, { parent: s.e2 }); lab(h, 'What must stay fixed', 1400, 470, 42, C.navy, s.e2);
      s.e2r = [580, 645, 710].map(y => { const r = bar(h, 1200, y - 21, 400, 42, C.blue, E); r.W = 400; return r; });
      return s;
    },
    update(h, s) {
      const Y = [390, 610, 830];
      ph(h, s.A, null, 8);
      ap(h, s.mod, 0, -0.4, 0.6, { out: [3, 0] });
      s.per.forEach((p, i) => ap(h, p, i, 0, 0.6, { dy: 20 }));
      s.card.forEach((c, i) => ap(h, c, i, i ? 0.3 : 0.1, 0.6));
      type(h, s.rows[0], 0, 0.2, 0.25); type(h, s.rows[1], 1, 1.0, 0.6); type(h, s.rows[2], 2, 0.8, 0.6);
      ap(h, s.bot, 0, 0.3, 0.6);
      s.links.forEach((l, i) => fade(h, l, i ? 3 : 0, i ? 0 : 0.7, 0.5));
      const T = [[0, 1.2, 0.7], [3, 0.1, 0.8], [3, 1.4, 0.8]];
      s.tok.forEach((t, i) => go(h, t, [[640, Y[i]], [960, 610], [1270, Y[i]]], [T[i], [T[i][0], T[i][1] + T[i][2], T[i][2]]], { a: [T[i][0], T[i][1] - 0.4], z: [T[i][0], T[i][1] + 2 * T[i][2] - 0.2] }));
      s.ans.forEach((a, i) => ap(h, a, T[i][0], T[i][1] + 2 * T[i][2], 0.5));
      s.lit.forEach((a, i) => fade(h, a, 4, 0.1 + 0.25 * i, 0.5, { out: [5, 0] }));
      ap(h, s.ok, 0, 3.0, 0.5, { from: 0.5, out: [7, 0.2] });
      fade(h, s.pass, 0, 3.1, 0.5, { out: [7, 0.2] });
      fade(h, s.lost, 7, 0.55, 0.5);
      fade(h, s.h2, 3, 0.4, 0.5);
      h.set(s.bot, { o: h.seg(0, 0.3, 0.6), s: pulse(h.seg(5, 0.2, 1.0, 'lin')) });
      fade(h, s.botLab, 5, 0.3, 0.5);
      fade(h, s.h1, 6, 0.1, 0.5);
      s.edge.forEach((e, i) => fade(h, e, 6, 0.4 + 0.3 * i, 0.5));
      go(h, s.q, [[605, Y[0]], [605, Y[1]], [605, Y[2]]], [[7, 1.0, 0.7], [7, 1.9, 0.7]], { a: [7, 0.4] });

      ph(h, s.B, 8, 11);
      ap(h, s.term, 8, 0.6, 0.7);
      ap(h, s.st[0], 9, 0, 0.6, { dy: 20 }); fade(h, s.track, 9, 0.5, 0.5);
      ap(h, s.st[1], 10, 0, 0.6, { dy: 20 }); ap(h, s.st[2], 10, 1.4, 0.6, { dy: 20 });
      const mv = [[10, 0.3, 0.9], [10, 1.9, 0.9]];
      go(h, s.d, [[420, 810], [960, 810], [1500, 810]], mv, { a: [9, 0.8] });
      const dp = h.seg(10, 1.9, 0.9);
      h.set(s.dok, { o: h.seg(10, 1.2, 0.4), x: 540 * dp });

      ph(h, s.D, 11, 16);
      ap(h, s.pc, 11, 0.6, 0.5); fade(h, s.pcl, 11, 0.8, 0.5);
      s.pp.forEach((p, i) => ap(h, p, 12, 0.1 + 0.35 * i, 0.6, { dx: -20 }));
      fade(h, s.cl, 12, 1.3, 0.5); fade(h, s.cellLab, 12, 1.5, 0.5);
      s.cells.forEach((c, i) => ap(h, c, 12, 1.5 + 0.12 * i, 0.5));
      fade(h, s.al, 13, 0, 0.5); ap(h, s.next, 13, 0.2, 0.6);
      go(h, s.at, [[1215, 600], [1395, 600]], [[13, 1.2, 1.3]], { a: [13, 0.8], z: [13, 2.4] });
      fade(h, s.nlit, 13, 2.5, 0.5);
      ap(h, s.one, 14, 0.3, 0.6); fade(h, s.oneLab, 14, 1.7, 0.5);
      fade(h, s.restLab, 15, 0.3, 0.5); s.cq.forEach((q, i) => fade(h, q, 15, 0.6 + 0.35 * i, 0.5));

      ph(h, s.E, 16, null);
      ap(h, s.e1, 16, 0.6, 0.6); ap(h, s.e1b, 16, 1.3, 0.5, { from: 0.5 });
      ap(h, s.e2, 17, 0.1, 0.6);
      s.e2r.forEach((r, i) => grow(h, r, 17, 0.8 + 0.6 * i, 0.6));
    }
  };

  /* ------------------------------------------------------------------ s02 agenda */
  SCENES.s02 = {
    build(h) {
      const s = {}, Y = [275, 445, 615, 785];
      const T = ['Define one-off prompt and reusable process', 'Follow one incident through dependent steps', 'Find where ad-hoc prompting loses know-how', 'Test whether temperature zero fixes it'];
      s.rows = Y.map((y, i) => { const g = h.group(); h.card(960, y, 1740, 136, { parent: g }); num(h, i + 1, 170, y, 36, g); h.label(T[i], 236, y, { anchor: 'start', size: 33, weight: 600, parent: g }); return g; });
      s.lit = Y.map(y => outline(h, 960, y, 1740, 136, C.blue, undefined, 24, 4));
      s.p = [pill(h, 1300, Y[0], 270, 64, 'One-off prompt', { size: 27, fill: C.blue }), pill(h, 1630, Y[0], 320, 64, 'Reusable process', { size: 27, fill: C.blue })];
      const g2 = s.x2 = h.group(); h.dotted(`M1290,${Y[1]} L1650,${Y[1]}`, { parent: g2 }); [1290, 1470, 1650].forEach(x => h.circle(x, Y[1], 26, { fill: C.blue, parent: g2 }));
      const g3 = s.x3 = h.group(); h.person(1290, Y[2] - 8, 0.52, { parent: g3 }); h.person(1650, Y[2] - 8, 0.52, { parent: g3 }); h.dotted(`M1340,${Y[2]} L1600,${Y[2]}`, { parent: g3 }); h.card(1470, Y[2], 130, 74, { r: 16, parent: g3, fill: C.tint1 }); text(h, 1428, Y[2] - 18, [84, 56], g3, C.tint3);
      s.x4 = pill(h, 1470, Y[3], 340, 64, 'Temperature zero', { size: 27, fill: C.blue });
      s.end = tile(h, 960, 940, 1740, 96, 'Then name what must stay constant', { size: 34, weight: 700, color: C.navy, fill: C.tint1, shadow: false });
      return s;
    },
    update(h, s) {
      s.rows.forEach((r, i) => ap(h, r, i * 2, 0, 0.6, { dy: 24, from: 0.97 }));
      ap(h, s.p[0], 1, 0.9, 0.6); ap(h, s.p[1], 1, 2.1, 0.6);
      ap(h, s.x2, 3, 0.2, 0.7); ap(h, s.x3, 5, 0.1, 0.7); ap(h, s.x4, 7, 0.2, 0.6);
      s.lit.forEach((l, i) => fade(h, l, 8, 0.2 + 0.25 * i, 0.5));
      ap(h, s.end, 9, 0.2, 0.6, { dy: 20, from: 0.97 });
    }
  };

  /* ------------------------------------------------------------------ s03 list */
  const L3 = [2, 4, 6, 8, 10, 13], N3 = [3, 5, 7, 9, 11, 14];
  SCENES.s03 = {
    build(h) {
      const s = {}, Y = [262, 392, 522, 652, 782, 912];
      const T = ['Turn a prompt into a file', 'Package know-how as a Skill', 'Share a Skill with enforced limits', 'Evaluate a Skill on ten cases', 'Choose processes that suit a Skill', 'Map a process and set its target'];
      const U = ['Reviewed and reused by a team', 'Loaded when a task needs it', 'With a version and an owner', 'Shows some things, not others', 'After counting cost and checking', 'Agreed before anything is built'];
      s.rail = h.line('M150,262 L150,912', { w: 5, color: C.tint2 });
      s.empty = Y.map(y => h.circle(150, y, 38, { fill: C.tint2 }));
      s.on = Y.map((y, i) => num(h, i + 1, 150, y, 38));
      s.t = Y.map((y, i) => h.label(T[i], 230, y, { anchor: 'start', size: 40, weight: 700, color: C.navy }));
      s.u = Y.map((y, i) => tile(h, 1520, y, 580, 78, U[i], { size: 28, fill: C.tint1, shadow: false, r: 39 }));
      s.l5 = outline(h, 1520, Y[4], 580, 78, C.blue, undefined, 39, 4);
      return s;
    },
    update(h, s) {
      s.empty.forEach((e, i) => ap(h, e, 0, 0.1 + 0.4 * i, 0.5, { from: 0.6 }));
      fade(h, s.rail, 1, 0.1, 0.7);
      L3.forEach((l, i) => { ap(h, s.on[i], l, 0, 0.5, { from: 0.8 }); fade(h, s.t[i], l, 0.2, 0.6, { dx: 24 }); ap(h, s.u[i], N3[i], 0.2, 0.6, { dx: 20, from: 1 }); });
      fade(h, s.l5, 12, 0.2, 0.5, { out: [13, 0] });
    }
  };

  /* ------------------------------------------------------------------ s04 definition */
  SCENES.s04 = {
    build(h) {
      const s = {};
      const A = s.A = h.group();
      s.t1 = lab(h, 'One-off prompt', 960, 260, 66, C.navy, A);
      s.prob = h.group(A); h.card(310, 600, 340, 220, { parent: s.prob, fill: C.tint1 }); lab(h, 'Problem', 310, 535, 34, C.navy, s.prob); qm(h, 310, 630, 46, s.prob, C.blue);
      s.pr = h.group(A); h.card(930, 600, 460, 380, { parent: s.pr }); s.prT = lab(h, 'Prompt', 930, 455, 34, C.navy, A); s.gcsT = lab(h, 'GCS prompt', 930, 455, 34, C.navy, A);
      s.l1 = h.dotted('M500,600 L680,600', { parent: A }); s.l2 = h.dotted('M1180,600 L1400,600', { parent: A });
      s.prl = outline(h, 930, 600, 460, 380, C.blue, A, 24);
      s.sk = h.group(A); text(h, 760, 530, [300, 220, 320, 180], s.sk, C.tint3, { hh: 18, lh: 46 });
      s.gcs = ['Goal', 'Context', 'Success'].map((t, i) => pill(h, 930, 540 + 85 * i, 340, 66, t, { size: 32, fill: C.blue, shadow: false, parent: A }));
      s.rep = h.group(A); h.card(1590, 600, 360, 240, { parent: s.rep }); lab(h, 'Reply', 1590, 525, 34, C.navy, s.rep); text(h, 1470, 580, [240, 180, 210], s.rep, C.tint3, { hh: 16, lh: 34 });
      s.tk = h.group(A); iconDoc(h, 1190, 600, 1.4, s.tk);
      s.stamp = bdg(h, A, 1755, 490, 'ok', 36);
      s.op = lab(h, 'One problem', 310, 850, 36, C.navy, A); s.ow = lab(h, 'One wording', 930, 850, 36, C.navy, A);

      const B = s.B = h.group();
      s.t2 = lab(h, 'Reusable process', 960, 260, 66, C.navy, B);
      s.cell = []; s.fill = [];
      for (let c = 0; c < 8; c++) for (let r = 0; r < 4; r++) {
        const x = 800 + c * 110, y = 440 + r * 110;
        s.cell.push(h.circle(x, y, 32, { fill: C.tint2, parent: B }));
        const f = h.circle(x, y, 32, { fill: C.blue, parent: B }); f.col = c; s.fill.push(f);
      }
      s.scan = h.group(B); h.card(710, 605, 26, 450, { r: 13, fill: C.navy, parent: s.scan });
      s.who = [440, 610, 780].map(y => h.person(330, y - 10, 0.8, { parent: B }));
      s.whoL = lab(h, 'Whoever runs it', 330, 910, 34, C.navy, B);
      s.each = lab(h, 'Each new case', 1185, 910, 34, C.navy, B);
      s.good = h.group(B); h.circle(800, 440, 32, { fill: C.green, parent: s.good }); bdg(h, s.good, 800, 440, 'ok', 32);
      s.goodL = lab(h, 'One good reply', 1185, 910, 34, C.green, B);

      const D = s.D = h.group();
      s.req = h.group(D); h.card(330, 560, 380, 260, { parent: s.req }); lab(h, 'Same request', 330, 480, 34, C.navy, s.req); text(h, 200, 540, [260, 190, 230], s.req, C.tint3, { hh: 16, lh: 36 });
      s.d1 = h.dotted('M540,560 L760,400', { parent: D }); s.d2 = h.dotted('M540,560 L760,720', { parent: D });
      s.r1 = h.group(D); h.card(960, 400, 380, 220, { parent: s.r1 }); lab(h, 'First run', 960, 335, 32, C.navy, s.r1); text(h, 830, 390, [260, 120, 200], s.r1, C.blue, { hh: 16, lh: 34 });
      s.r2 = h.group(D); h.card(960, 720, 380, 220, { parent: s.r2 }); lab(h, 'Second run', 960, 655, 32, C.navy, s.r2); text(h, 830, 710, [110, 250, 160], s.r2, C.navy, { hh: 16, lh: 34 });
      s.k1 = h.group(D); iconDoc(h, 545, 560, 1.3, s.k1); s.k2 = h.group(D); iconDoc(h, 545, 560, 1.3, s.k2);
      s.nw = h.group(D); h.card(1550, 560, 500, 380, { parent: s.nw, fill: C.tint1 }); lab(h, 'New wording', 1550, 430, 34, C.navy, s.nw); bar(h, 1350, 560, 400, 50, C.tint2, s.nw);
      s.acc = bar(h, 1350, 560, 340, 50, C.blue, D);
      s.accL = lab(h, 'Accuracy shifts', 1550, 670, 32, C.navy, D);

      const F = s.F = h.group();
      s.oc = lab(h, 'Operations centre', 1110, 250, 44, C.navy, F);
      const N = [[640, 440], [1050, 370], [1560, 440], [720, 780], [1190, 740], [1640, 800]];
      const ln = (a, b, col) => `M${N[a][0]},${N[a][1]} L${N[b][0]},${N[b][1]}`;
      const E = [[0, 1], [1, 2], [0, 3], [2, 5], [3, 4], [4, 5]];
      s.net = h.group(F); E.forEach(e => h.line(ln(e[0], e[1]), { w: 7, color: C.tint3, parent: s.net }));
      s.whole = h.line(ln(1, 4), { w: 7, color: C.tint3, parent: F });
      s.cut = h.group(F); h.line('M1050,370 L1100,501', { w: 9, color: C.red, parent: s.cut }); h.line('M1140,609 L1190,740', { w: 9, color: C.red, parent: s.cut });
      s.nodes = N.map(n => h.circle(n[0], n[1], 34, { fill: C.blue, shadow: true, parent: F }));
      s.eng = h.person(230, 560, 1.1, { parent: F }); s.engL = lab(h, 'Engineer', 230, 700, 32, C.navy, F);
      s.ep = h.group(F); iconDoc(h, 400, 560, 2, s.ep);
      s.rd = bdg(h, F, 1120, 555, 'ok', 34);
      s.rdL = lab(h, 'One cut tested', 700, 930, 36, C.green, F);
      s.qs = E.map(e => qm(h, (N[e[0]][0] + N[e[1]][0]) / 2, (N[e[0]][1] + N[e[1]][1]) / 2, 28, F));
      s.qL = lab(h, 'Every other cut untested', 1330, 930, 36, C.grey, F);

      const G = s.G = h.group();
      s.gc = h.group(G); h.card(500, 600, 760, 560, { parent: s.gc }); lab(h, 'One-off prompt', 500, 385, 42, C.navy, s.gc); h.card(680, 580, 220, 220, { parent: s.gc, fill: C.tint1 }); iconDoc(h, 680, 580, 2.6, s.gc);
      s.gb = bdg(h, G, 792, 470, 'ok', 34);
      s.gd = h.dotted('M330,580 L550,580', { parent: G }); s.gq = qm(h, 260, 580, 46, G, C.blue);
      s.gu = lab(h, 'Unlikely to recur', 500, 790, 34, C.navy, G);
      s.gr = h.group(G); h.card(1370, 600, 860, 560, { parent: s.gr }); lab(h, 'Maintained process', 1370, 385, 42, C.navy, s.gr);
      s.b1L = lab(h, 'Effort to build', 1010, 480, 30, C.ink, G, 'start'); s.b1T = bar(h, 1010, 510, 720, 60, C.tint1, G); s.b1 = bar(h, 1010, 510, 660, 60, C.navy, G); s.b1.W = 660;
      s.b2L = lab(h, 'Effort saved', 1010, 660, 30, C.ink, G, 'start'); s.b2T = bar(h, 1010, 690, 720, 60, C.tint1, G); s.b2 = bar(h, 1010, 690, 210, 60, C.blue, G); s.b2.W = 210;

      const K = s.K = h.group(), X = [510, 1410];
      s.kc = X.map((x, i) => { const g = h.group(K); h.card(x, 600, 780, 600, { parent: g }); num(h, i + 1, x - 320, 370, 40, g); return g; });
      s.kd = X.map((x, i) => { const g = h.group(K); iconDoc(h, i ? 1190 : 510, 610, 2.8, g); return g; });
      s.k1L = lab(h, 'Repeated runs', 540, 370, 42, C.navy, K); s.k2L = lab(h, 'Reply becomes input', 1450, 370, 42, C.navy, K);
      s.kr = h.dotted('M510,450 A160,160 0 1 1 509,450', { parent: K, w: 6 });
      s.kp = h.el('path', { d: 'M510,450 A160,160 0 1 1 509,450', fill: 'none', stroke: 'none' }, K);
      s.dot = h.circle(510, 450, 18, { fill: C.navy, parent: K });
      s.kn = h.group(K); h.dotted('M1265,610 L1480,610', { parent: s.kn }); tile(h, 1620, 610, 260, 150, 'Next task', { size: 34, weight: 700, color: C.navy, fill: C.tint1, parent: s.kn });
      s.kt = h.group(K); iconDoc(h, 1280, 610, 1.3, s.kt);
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 6);
      ap(h, s.t1, 0, 0, 0.6); ap(h, s.prob, 0, 0.6, 0.6); fade(h, s.l1, 0, 1.1, 0.5); ap(h, s.pr, 0, 1.4, 0.6);
      fade(h, s.sk, 0, 1.7, 0.5, { out: [3, 0.1] }); fade(h, s.prT, 0, 1.4, 0.6, { out: [3, 2.6, 0.25] }); fade(h, s.gcsT, 3, 2.95, 0.4);
      fade(h, s.l2, 1, 0, 0.5); go(h, s.tk, [[1190, 600], [1390, 600]], [[1, 0.4, 1.0]], { a: [1, 0], z: [1, 1.3] }); ap(h, s.rep, 1, 1.4, 0.5);
      fade(h, s.prl, 2, 0.2, 0.5);
      s.gcs.forEach((g, i) => ap(h, g, 3, 0.7 + 0.6 * i, 0.6));
      ap(h, s.stamp, 4, 0.4, 0.5, { from: 0.5 });
      ap(h, s.ow, 5, 0.9, 0.5); ap(h, s.op, 5, 1.8, 0.5);

      ph(h, s.B, 6, 10);
      ap(h, s.t2, 6, 0.6, 0.6); s.cell.forEach((c, i) => fade(h, c, 6, 0.9 + 0.08 * Math.floor(i / 4), 0.5));
      const sp = h.seg(7, 0.2, 2.0, 'soft');
      h.set(s.scan, { x: 950 * sp, o: h.seg(7, 0, 0.3) * (1 - h.seg(7, 2.1, 0.4)) });
      s.fill.forEach((f, i) => { const on = clamp((950 * sp - (90 + f.col * 110)) / 60); h.set(f, { o: on * (1 - h.seg(9, 0, 0.4)) }); });
      fade(h, s.each, 7, 0.8, 0.5, { out: [9, 0] });
      s.who.forEach((p, i) => ap(h, p, 8, 0.1 + 0.4 * i, 0.6)); fade(h, s.whoL, 8, 0.3, 0.5);
      ap(h, s.good, 9, 0.5, 0.6); fade(h, s.goodL, 9, 0.6, 0.5);

      ph(h, s.D, 10, 13);
      ap(h, s.req, 10, 0.55, 0.5); fade(h, s.d1, 10, 0.8, 0.4); go(h, s.k1, [[545, 560], [755, 400]], [[10, 1.1, 0.8]], { a: [10, 0.8], z: [10, 1.8] }); ap(h, s.r1, 10, 1.9, 0.5);
      fade(h, s.d2, 11, 0, 0.4); go(h, s.k2, [[545, 560], [755, 720]], [[11, 0.3, 0.8]], { a: [11, 0], z: [11, 1.0] }); ap(h, s.r2, 11, 1.1, 0.5);
      ap(h, s.nw, 12, 0.1, 0.6); fade(h, s.acc, 12, 0.4, 0.5); s.acc.setAttribute('width', 340 - 90 * h.seg(12, 1.5, 1.0)); fade(h, s.accL, 12, 1.6, 0.5);

      ph(h, s.F, 13, 19);
      fade(h, s.oc, 13, 0.6, 0.5); s.nodes.forEach((n, i) => ap(h, n, 13, 0.8 + 0.3 * i, 0.5)); fade(h, s.net, 13, 2.2, 0.6);
      fade(h, s.whole, 13, 2.2, 0.6, { out: [15, 0.2] });
      ap(h, s.eng, 14, 0, 0.6); fade(h, s.engL, 14, 0.2, 0.5);
      fade(h, s.cut, 15, 0.5, 0.5);
      go(h, s.ep, [[400, 560], [1000, 560]], [[15, 1.2, 1.4]], { a: [14, 0.7] });
      ap(h, s.rd, 16, 0.3, 0.5, { from: 0.5 }); fade(h, s.rdL, 17, 0.3, 0.5);
      s.qs.forEach((q, i) => ap(h, q, 18, 0.1 + 0.25 * i, 0.5)); fade(h, s.qL, 18, 0.8, 0.5);

      ph(h, s.G, 19, 25);
      ap(h, s.gc, 19, 0.55, 0.6); ap(h, s.gb, 19, 1.6, 0.5, { from: 0.5 });
      fade(h, s.gd, 20, 0, 0.5); go(h, s.gq, [[260, 580], [500, 580]], [[20, 0.7, 1.0]], { a: [20, 0.1] });
      fade(h, s.gu, 21, 0.2, 0.5);
      ap(h, s.gr, 22, 0, 0.6); fade(h, s.b1L, 22, 0.4, 0.5); fade(h, s.b1T, 22, 0.4, 0.5); grow(h, s.b1, 22, 0.9, 1.6);
      fade(h, s.b2L, 23, 0.6, 0.5); fade(h, s.b2T, 23, 0.6, 0.5); grow(h, s.b2, 24, 0.5, 0.9);

      ph(h, s.K, 25, null);
      s.kc.forEach((c, i) => ap(h, c, 25, 0.6 + 0.5 * i, 0.6)); s.kd.forEach((c, i) => ap(h, c, 26, 0.2 + 0.4 * i, 0.6));
      fade(h, s.k1L, 27, 0.1, 0.5); fade(h, s.kr, 27, 0.2, 0.5);
      const lp = h.seg(27, 0.6, 2.2, 'soft'), pt = h.along(s.kp, lp);
      h.set(s.dot, { x: pt.x - 510, y: pt.y - 450, o: h.seg(27, 0.2, 0.4) });
      fade(h, s.k2L, 28, 0.1, 0.5); ap(h, s.kn, 28, 0.4, 0.6);
      go(h, s.kt, [[1280, 610], [1470, 610]], [[28, 1.5, 1.2]], { a: [28, 1.0], z: [28, 2.6] });
    }
  };

  /* ------------------------------------------------------------------ s05 process: dependent tasks */
  const X3 = [360, 960, 1560], STEPS = ['Find the node', 'Set severity', 'Write dispatch'];
  SCENES.s05 = {
    build(h) {
      const s = {};
      const A = s.A = h.group();
      s.goal = tile(h, 960, 280, 460, 110, 'Client’s goal', { size: 40, weight: 700, color: C.white, fill: C.navy, stroke: C.navy, parent: A });
      s.gl = X3.map(x => h.dotted(`M960,345 L${x},465`, { parent: A }));
      s.sg = ['First goal', 'Second goal', 'Third goal'].map((t, i) => tile(h, X3[i], 560, 360, 170, t, { size: 36, weight: 700, color: C.navy, parent: A }));
      s.sr = X3.map(x => outline(h, x, 560, 360, 170, C.red, A));
      s.ln = [0, 1].map(i => h.dotted(`M${X3[i] + 195},560 L${X3[i + 1] - 230},560`, { parent: A }));
      s.hd = [0, 1].map(i => h.el('path', { d: `M${X3[i + 1] - 192},560 l-32,-20 l0,40 Z`, fill: C.blue }, A));
      s.tk = h.group(A); iconDoc(h, 570, 560, 1.3, s.tk);
      s.tr = h.group(A); iconDoc(h, 570, 560, 1.3, s.tr, C.red); s.tr2 = h.group(A); iconDoc(h, 1170, 560, 1.3, s.tr2, C.red);
      s.fact = lab(h, 'Taken as fact', 960, 690, 32, C.navy, A);
      s.ok = [1, 2].map(i => bdg(h, A, X3[i] + 168, 485, 'ok', 28)); s.okL = lab(h, 'Sound reasoning', 1560, 690, 32, C.green, A);
      s.wa = h.arrow(1560, 730, 1560, 800, { w: 9, color: C.red, parent: A });
      s.wr = tile(h, 1560, 870, 360, 110, 'Wrong result', { size: 36, weight: 700, color: C.red, fill: REDT, stroke: C.red, sw: 4, parent: A });

      const M = s.M = h.group();
      h.person(700, 560, 1.4, { parent: M }); s.cutG = h.group(M);
      h.circle(1000, 570, 40, { fill: C.blue, parent: s.cutG }); h.circle(1420, 570, 40, { fill: C.blue, parent: s.cutG });
      h.line('M1045,570 L1165,570', { w: 12, color: C.red, parent: s.cutG }); h.line('M1255,570 L1375,570', { w: 12, color: C.red, parent: s.cutG });
      lab(h, 'Fibre cut', 1210, 680, 36, C.navy, s.cutG); lab(h, 'Engineer', 700, 740, 36, C.navy, M);

      const B = s.B = h.group();
      s.trk = h.dotted('M360,660 L1560,660', { parent: B });
      s.cd = X3.map((x, i) => { const g = h.group(B); h.card(x, 395, 480, 330, { parent: g }); num(h, i + 1, x - 180, 285, 32, g); lab(h, STEPS[i], x - 128, 286, 34, C.navy, g, 'start'); return g; });
      const V = ['Node A', 'Customers of node A', 'Crew to building A'], W = ['Node B', 'Customers of node B', 'Crew to building B'];
      s.v = V.map((t, i) => tile(h, X3[i], 420, 420, 110, t, { size: 32, weight: 700, fill: C.tint1, shadow: false, parent: B }));
      s.w = W.map((t, i) => tile(h, X3[i], 420, 420, 110, t, { size: 32, weight: 700, fill: REDT, stroke: C.red, sw: 4, color: C.red, shadow: false, parent: B }));
      s.t1 = h.group(B); iconDoc(h, 360, 660, 1.7, s.t1);
      s.bA = tile(h, 1560, 790, 400, 96, 'Building A', { size: 32, weight: 700, color: C.navy, parent: B });
      s.bB = tile(h, 1560, 930, 400, 96, 'Building B', { size: 32, weight: 700, color: C.navy, parent: B });
      s.bBr = outline(h, 1560, 930, 400, 96, C.red, B);
      s.fault = tile(h, 360, 860, 420, 100, 'Fault at node A', { size: 32, weight: 700, color: C.navy, fill: C.tint1, shadow: false, parent: B });
      s.crew = pill(h, 860, 860, 170, 70, 'Crew', { size: 30, fill: C.blue, parent: B });
      s.err = h.line('M360,660 L1560,660', { w: 12, color: C.red, parent: B });
      s.t2 = h.group(B); iconDoc(h, 360, 660, 1.7, s.t2, C.red);
      s.well = lab(h, 'Well written', 1560, 518, 32, C.green, B);
      s.lens = h.group(B); iconSearch(h, 1390, 420, 2.2, s.lens);
      s.errL = pill(h, 960, 745, 440, 72, 'Error carried forward', { size: 32, fill: C.red, parent: B });

      const D = s.D = h.group();
      s.bot = h.bot(900, 350, 1.15, { parent: D }); s.botL = lab(h, 'Agent', 1000, 350, 40, C.navy, D, 'start');
      s.st = X3.map((x, i) => tile(h, x, 560, 360, 130, STEPS[i], { size: 34, weight: 700, color: C.navy, parent: D }));
      s.t3 = h.dotted('M360,700 L1560,700', { parent: D });
      s.ck = [660, 1260].map(x => pill(h, x, 560, 150, 66, 'Check', { size: 28, fill: C.green, parent: D }));
      s.dt = h.group(D); iconDoc(h, 360, 700, 1.6, s.dt);
      s.b1 = bdg(h, D, 530, 500, 'ok', 28); s.qq = [1, 2].map(i => qm(h, X3[i] + 170, 500, 28, D));
      s.b23 = [1, 2].map(i => bdg(h, D, X3[i] + 170, 500, 'ok', 28));
      s.rl = lab(h, 'Series reliability', 180, 830, 34, C.navy, D, 'start'); s.rt = bar(h, 180, 860, 1560, 60, C.tint1, D); s.rb = bar(h, 180, 860, 1560, 60, C.blue, D);
      s.ml = lab(h, 'Multiply the steps', 1740, 830, 34, C.navy, D, 'end');
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 8);
      ap(h, s.goal, 0, 0, 0.6); s.gl.forEach((l, i) => fade(h, l, 0, 0.8 + 0.4 * i, 0.5)); s.sg.forEach((g, i) => ap(h, g, 0, 1.1 + 0.5 * i, 0.6, { dy: -24 }));
      s.ln.forEach((l, i) => fade(h, l, 1, 0.2 + 0.7 * i, 0.5));
      s.hd.forEach((l, i) => fade(h, l, 2, 0.2 + 0.5 * i, 0.5));
      go(h, s.tk, [[570, 560], [760, 560]], [[3, 0.7, 1.3]], { a: [3, 0.2], z: [3, 1.9] });
      fade(h, s.fact, 4, 0.4, 0.5);
      fade(h, s.sr[0], 5, 0.1, 0.5); go(h, s.tr, [[570, 560], [760, 560]], [[5, 0.9, 1.2]], { a: [5, 0.5], z: [5, 2.0] });
      s.ok.forEach((b, i) => ap(h, b, 6, 0.4 + 0.5 * i, 0.5, { from: 0.5 })); fade(h, s.okL, 6, 0.9, 0.5);
      go(h, s.tr2, [[1170, 560], [1360, 560]], [[7, 0.3, 1.1]], { a: [7, 0], z: [7, 1.3] });
      fade(h, s.wa, 7, 1.5, 0.5); ap(h, s.wr, 7, 1.7, 0.6, { dy: -20 }); fade(h, s.sr[1], 5, 2.2, 0.5); fade(h, s.sr[2], 7, 1.4, 0.5);

      h.set(s.M, { o: h.seg(8, 0.55, 0.5) * (1 - h.seg(9, 0, 0.35)) });
      fade(h, s.cutG, 8, 0.8, 0.4);

      ph(h, s.B, 9, 21);
      s.cd.forEach((c, i) => ap(h, c, 9, 0.6 + 0.6 * i, 0.6, { dy: 24, from: 0.96 }));
      const sw = [[14, 0.1], [15, 1.4], [16, 0.1]];
      const vi = [[10, 0.8], [12, 0.2], [13, 0.5]];
      s.v.forEach((v, i) => ap(h, v, vi[i][0], vi[i][1], 0.6, { out: [sw[i][0], sw[i][1], 0.25] }));
      s.w.forEach((v, i) => ap(h, v, sw[i][0], sw[i][1] + 0.35, 0.5));
      fade(h, s.trk, 10, 1.2, 0.5);
      go(h, s.t1, [[360, 660], [960, 660], [1560, 660]], [[11, 0.4, 1.2], [13, 0, 1.2]], { a: [10, 1.5], z: [14, 0.1] });
      ap(h, s.bA, 13, 0.6, 0.6); ap(h, s.bB, 13, 0.8, 0.6);
      { const q = h.seg(16, 0, 0.3), again = h.seg(16, 0.35, 0.4), p1 = h.seg(13, 1.9, 1.2), p2 = h.seg(16, 0.9, 1.2);
        const x = again > 0 ? 385 * p2 : 385 * p1, y = again > 0 ? 70 * p2 : -70 * p1;
        h.set(s.crew, { x, y, o: again > 0 ? again : h.seg(13, 1.2, 0.5) * (1 - q) }); }
      ap(h, s.fault, 14, 0.9, 0.6);
      go(h, s.t2, [[360, 660], [960, 660], [1560, 660]], [[15, 0.2, 1.2], [16, 0, 0.9]], { a: [14, 0.8] });
      fade(h, s.bBr, 16, 2.1, 0.4);
      fade(h, s.well, 17, 0.4, 0.5);
      go(h, s.lens, [[1390, 420], [1720, 420]], [[18, 0.5, 1.6]], { a: [18, 0.1], z: [18, 2.2] });
      drawIn(h, s.err, h.seg(19, 0.3, 1.8)); ap(h, s.errL, 20, 0.1, 0.5);

      ph(h, s.D, 21, null);
      ap(h, s.bot, 21, 0.55, 0.6); fade(h, s.botL, 21, 0.8, 0.5); s.st.forEach((t, i) => ap(h, t, 21, 0.8 + 0.3 * i, 0.6));
      s.ck.forEach((c, i) => ap(h, c, 22, 0.1 + 0.3 * i, 0.5)); fade(h, s.t3, 22, 0, 0.5);
      go(h, s.dt, [[360, 700], [1560, 700]], [[22, 0.8, 2.2]], { a: [22, 0.3], z: [23, 0.3] });
      ap(h, s.b1, 23, 0.4, 0.5, { from: 0.5 }); s.qq.forEach((q, i) => ap(h, q, 23, 1.6 + 0.4 * i, 0.5, { out: [24, 0.1] }));
      s.b23.forEach((q, i) => ap(h, q, 24, 0.5 + 0.4 * i, 0.5, { from: 0.5 }));
      fade(h, s.rl, 25, 0, 0.5); fade(h, s.rt, 25, 0, 0.5); fade(h, s.rb, 25, 0, 0.5);
      s.rb.setAttribute('width', 1560 * (1 - 0.271 * h.seg(25, 0.8, 1.6)));
      fade(h, s.ml, 26, 0.4, 0.5);
    }
  };

  /* ------------------------------------------------------------------ s06 number */
  const R = [0.9, 0.81, 0.729, 0.6561, 0.59049];
  SCENES.s06 = {
    build(h) {
      const s = {};
      const A = s.A = h.group();
      const X = [260, 640, 1020];
      s.a = ['First step', 'Second step', 'Third step'].map((t, i) => tile(h, X[i], 590, 270, 170, t, { size: 32, weight: 700, color: C.navy, parent: A }));
      s.ab = X.map(x => bdg(h, A, x + 125, 510, 'ok', 28));
      s.ax = [450, 830].map(x => lab(h, '×', x, 588, 72, C.blue, A)); s.ae = lab(h, '=', 1215, 588, 72, C.blue, A);
      s.ar = tile(h, 1550, 590, 480, 170, 'Whole series succeeds', { size: 34, weight: 700, color: C.white, fill: C.navy, stroke: C.navy, parent: A });

      const B = s.B = h.group();
      s.big = lab(h, '90%', 400, 440, 190, C.navy, B); s.bigL = lab(h, 'of runs succeed', 400, 580, 36, C.ink, B);
      const K = 5.6, base = 880, BX = [860, 1070, 1280, 1490, 1700]; s.K = K; s.base = base;
      s.bars = R.map((r, i) => { const b = bar(h, BX[i] - 75, base - 100 * r * K, 150, 100 * r * K, i === 4 ? C.navy : C.blue, B); b.H = 100 * r * K; return b; });
      s.bv = R.map((r, i) => lab(h, Math.round(r * 100) + '%', BX[i], base - 100 * r * K - 34, 36, C.navy, B));
      s.bl = ['One step', 'Two steps', 'Three', 'Four', 'Five'].map((t, i) => lab(h, t, BX[i], base + 36, 30, C.ink, B));
      s.sa = lab(h, 'Simplified arithmetic', 400, 710, 32, C.grey, B);
      s.as = tile(h, 400, 800, 560, 92, 'Assumes independent steps', { size: 32, fill: C.tint1, shadow: false, parent: B });
      s.aw = bdg(h, B, 672, 758, 'warn', 30);

      const D = s.D = h.group(), DX = [320, 740, 1180, 1600];
      s.dl = h.dotted('M320,690 L1600,690', { parent: D });
      s.dt = DX.map((x, i) => tile(h, x, 540, 290, 140, ['First step', 'Second step', 'Third step', 'Fourth step'][i], { size: 32, weight: 700, color: C.navy, parent: D }));
      s.dr = DX.map(x => outline(h, x, 540, 290, 140, C.red, D));
      s.e1 = h.group(D); iconDoc(h, 320, 690, 1.6, s.e1, C.red); s.e2 = h.group(D); iconDoc(h, 320, 690, 1.6, s.e2, C.red);
      s.more = lab(h, 'Later errors more likely', 1180, 820, 38, C.red, D);
      s.gate = h.group(D); h.card(960, 640, 34, 330, { r: 17, fill: C.green, stroke: C.green, parent: s.gate }); lab(h, 'Check', 960, 440, 36, C.green, s.gate);
      s.stopL = lab(h, 'Error stopped', 740, 820, 38, C.green, D);

      const E = s.E = h.group(), x0 = 520, k = 12;
      s.x0 = x0; s.k = k;
      s.l1 = lab(h, 'Any single step', 480, 380, 34, C.navy, E, 'end'); s.b1 = bar(h, x0, 335, 90 * k, 90, C.blue, E); s.b1.W = 90 * k; s.v1 = lab(h, '90%', x0 + 90 * k + 30, 380, 44, C.navy, E, 'start');
      s.l2 = lab(h, 'Five-step series', 480, 560, 34, C.navy, E, 'end'); s.b2 = bar(h, x0, 515, 59 * k, 90, C.navy, E); s.b2.W = 59 * k; s.v2 = lab(h, '59%', x0 + 59 * k + 30, 560, 44, C.navy, E, 'start');
      s.gap = h.el('rect', { x: x0 + 59 * k + 4, y: 515, width: 31 * k - 4, height: 90, rx: 12, fill: 'none', stroke: C.red, 'stroke-width': 5, 'stroke-dasharray': '14 12' }, E);
      s.gl = lab(h, 'Expected too much', x0 + 74.5 * k, 645, 32, C.red, E);
      s.pr = [0, 1, 2, 3, 4].map(i => { const g = h.group(E); iconDoc(h, 620 + 190 * i, 800, 2, g); return g; });
      s.pb = [0, 1, 2, 3, 4].map(i => bdg(h, E, 662 + 190 * i, 752, 'ok', 24)); s.pl = lab(h, 'Each prompt tested alone', 1000, 920, 34, C.navy, E);

      const F = s.F = h.group();
      s.ft = X3.map((x, i) => tile(h, x, 390, 420, 140, STEPS[i], { size: 34, weight: 700, color: C.navy, dy: 0, parent: F }));
      s.fl = [0, 1].map(i => h.arrow(X3[i] + 230, 390, X3[i + 1] - 230, 390, { w: 10, parent: F }));
      s.fp = X3.map(x => lab(h, '90%', x, 510, 44, C.blue, F));
      s.ib = bar(h, 360, 720, 1200, 90, C.tint2, F); s.ir = bar(h, 360, 720, 1200 * 0.271, 90, C.red, F); s.ir.W = 1200 * 0.271;
      s.il = lab(h, 'All incidents', 1560, 680, 34, C.navy, F, 'end');
      s.itk = h.group(F); h.line('M660,690 L660,840', { w: 6, color: C.navy, parent: s.itk }); lab(h, 'One in four', 660, 660, 34, C.navy, s.itk);
      s.iv = lab(h, 'About 27% go wrong', 360, 880, 38, C.red, F, 'start');

      const G = s.G = h.group();
      s.gb = X3.map(x => bar(h, x - 110, 330, 220, 430, C.blue, G)); s.HH = [430, 430, 430]; s.HL = [350, 400, 270];
      s.gt = X3.map((x, i) => lab(h, STEPS[i], x, 800, 34, C.navy, G));
      s.lv = h.dotted('M200,330 L1720,330', { color: C.navy, parent: G }); s.lvL = lab(h, 'Same rate every time', 960, 270, 36, C.navy, G);
      s.gp = X3.map(x => h.person(x, 890, 0.62, { parent: G })); s.lvN = lab(h, 'Rate differs by person', 960, 270, 36, C.navy, G);
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 3);
      s.a.forEach((t, i) => { ap(h, t, 0, 0.3 + 0.7 * i, 0.6); ap(h, s.ab[i], 0, 0.9 + 0.7 * i, 0.5, { from: 0.5 }); });
      s.ax.forEach((t, i) => ap(h, t, 1, 0.5 + 0.5 * i, 0.5)); fade(h, s.ae, 2, 0.2, 0.5); ap(h, s.ar, 2, 1.0, 0.6);

      ph(h, s.B, 3, 10);
      const at = [[3, 1.5], [4, 1.3], [5, 0.7], [5, 2.5], [6, 0.7]], d = 1.0;
      let v = 0;
      s.bars.forEach((b, i) => {
        const p = h.seg(at[i][0], at[i][1], d); v += (Math.round(R[i] * 100) - (i ? Math.round(R[i - 1] * 100) : 0)) * p;
        const H = b.H * p; b.setAttribute('height', H); b.setAttribute('y', s.base - H); h.set(b, { o: p > 0.004 ? 1 : 0 });
        fade(h, s.bv[i], at[i][0], at[i][1] + d, 0.4); fade(h, s.bl[i], at[i][0], at[i][1] - 0.3, 0.5);
      });
      s.big.textContent = Math.round(v) + '%'; fade(h, s.big, 3, 1.3, 0.5); fade(h, s.bigL, 3, 1.8, 0.5);
      fade(h, s.sa, 7, 0.3, 0.5); ap(h, s.as, 8, 0.4, 0.6); ap(h, s.aw, 9, 0.4, 0.5, { from: 0.5 });

      ph(h, s.D, 10, 12);
      s.dt.forEach((t, i) => ap(h, t, 10, 0.55 + 0.1 * i, 0.5)); fade(h, s.dl, 10, 0.8, 0.4);
      const DX = [320, 740, 1180, 1600], e = h.seg(10, 1.4, 2.4, 'soft'), off = 1 - h.seg(11, 0, 0.35), pos = 320 + 1280 * e;
      h.set(s.e1, { x: pos - 320, o: h.seg(10, 1.0, 0.4) * off });
      s.dr.forEach((r, i) => h.set(r, { o: h.seg(10, 1.0, 0.4) * clamp((pos - DX[i] + 40) / 60) * (i > 1 ? off : 1) }));
      fade(h, s.more, 10, 2.4, 0.5, { out: [11, 0] });
      ap(h, s.gate, 11, 0.4, 0.5); go(h, s.e2, [[320, 690], [895, 690]], [[11, 1.0, 1.5]], { a: [11, 0.6] });
      fade(h, s.stopL, 11, 2.5, 0.5);

      ph(h, s.E, 12, 16);
      fade(h, s.l1, 12, 0.6, 0.5); grow(h, s.b1, 12, 0.9, 1.1); fade(h, s.v1, 12, 2.0, 0.4);
      fade(h, s.l2, 13, 0, 0.5); grow(h, s.b2, 13, 0.3, 1.1); fade(h, s.v2, 13, 1.4, 0.4, { out: [15, 0] });
      s.pr.forEach((p, i) => { ap(h, p, 14, 0.1 * i, 0.5); ap(h, s.pb[i], 14, 0.6 + 0.25 * i, 0.5, { from: 0.5 }); }); fade(h, s.pl, 14, 0.4, 0.5);
      fade(h, s.gap, 15, 0.4, 0.6); fade(h, s.gl, 15, 0.9, 0.5);

      ph(h, s.F, 16, 20);
      s.ft.forEach((t, i) => ap(h, t, 16, 0.55 + 0.3 * i, 0.6)); s.fl.forEach((t, i) => fade(h, t, 17, 0.3 + 0.6 * i, 0.5));
      s.fp.forEach((t, i) => ap(h, t, 18, 0.2 + 0.4 * i, 0.5));
      fade(h, s.ib, 19, 0, 0.5); fade(h, s.il, 19, 0.1, 0.5); grow(h, s.ir, 19, 0.6, 1.8); fade(h, s.itk, 19, 2.0, 0.5); fade(h, s.iv, 19, 2.6, 0.5);

      ph(h, s.G, 20, null);
      s.gb.forEach((b, i) => { const q = h.seg(i === 0 ? 22 : 23, [1.6, 0.2, 1.1][i], 0.8), H = 430 + (s.HL[i] - 430) * q; b.setAttribute('height', H); b.setAttribute('y', 760 - H); fade(h, b, 20, 0.6 + 0.3 * i, 0.6); });
      s.gt.forEach((t, i) => fade(h, t, 20, 0.8 + 0.3 * i, 0.5));
      fade(h, s.lv, 21, 0.4, 0.5); fade(h, s.lvL, 21, 0.6, 0.5, { out: [22, 0.6] }); fade(h, s.lvN, 22, 1.0, 0.5);
      s.gp.forEach((p, i) => ap(h, p, 22, 0.1 + 0.35 * i, 0.6));
    }
  };

  /* ------------------------------------------------------------------ s07 process: ad-hoc prompting */
  function chatWin(h, x, y, w, hh, parent) {
    const g = h.group(parent); h.card(x, y, w, hh, { r: 20, parent: g });
    h.el('path', { d: `M${x - w / 2},${y - hh / 2 + 46} v-26 q0,-20 20,-20 h${w - 40} q20,0 20,20 v26 Z`, fill: C.navy }, g);
    [0, 1, 2].forEach(k => h.circle(x - w / 2 + 30 + k * 24, y - hh / 2 + 23, 7, { fill: C.tint3, parent: g }));
    return g;
  }
  SCENES.s07 = {
    build(h) {
      const s = {}, HL = ['Rewritten each time', 'Different results', 'Lost in chat'];
      s.hc = X3.map(x => h.card(x, 245, 500, 80, { r: 40, fill: C.tint1, shadow: false }));
      s.hn = X3.map((x, i) => num(h, i + 1, x - 208, 245, 28));
      s.ht = X3.map((x, i) => lab(h, HL[i], x + 24, 246, 34, C.navy));
      const A = s.A = h.group();
      s.p = X3.map(x => h.person(x, 370, 0.6, { parent: A }));
      s.w = X3.map(x => chatWin(h, x, 600, 460, 310, A));
      const W = [[380, 250], [220, 340], [330, 150]];
      s.r = X3.map((x, i) => text(h, x - 195, 520, W[i], A, C.tint3, { hh: 20, lh: 40 }));
      s.u = X3.map(x => pill(h, x, 690, 220, 58, 'Untested', { size: 28, fill: C.grey, shadow: false, parent: A }));
      const RU = ['Name one node', 'List the alarms', 'Use the map'];
      s.ru = X3.map((x, i) => tile(h, x, 675, 380, 80, RU[i], { size: 32, weight: 700, color: C.navy, fill: C.tint1, shadow: false, parent: A }));
      s.ro = X3.map(x => outline(h, x, 675, 380, 80, C.blue, A));
      s.ra = X3.map(x => h.dotted(`M${x},770 L${x},830`, { parent: A }));
      s.re = ['Node A', 'Node B', 'Nodes A and C'].map((t, i) => tile(h, X3[i], 890, 320, 96, t, { size: 34, weight: 700, color: C.ink, parent: A }));

      const B = s.B = h.group();
      s.sh = h.el('rect', { x: 330, y: 380, width: 600, height: 470, rx: 20, fill: 'none', stroke: C.tint3, 'stroke-width': 5, 'stroke-dasharray': '16 14' }, B);
      s.gone = lab(h, 'Chat closed', 630, 615, 40, C.grey, B);
      s.me = h.person(190, 600, 0.95, { parent: B }); s.meL = lab(h, 'One engineer', 190, 735, 30, C.navy, B);
      const M = s.M = h.group(B);
      chatWin(h, 630, 615, 600, 470, M); text(h, 370, 460, [420, 300], M, C.tint3, { hh: 20, lh: 40 });
      s.cor = tile(h, 630, 610, 550, 90, 'Ignore planned maintenance', { size: 31, weight: 700, color: C.white, fill: C.blue, stroke: C.blue, shadow: false, parent: M });
      s.bad = h.group(M); tile(h, 630, 755, 300, 90, 'Node B', { size: 34, weight: 700, color: C.red, fill: REDT, stroke: C.red, sw: 4, shadow: false, parent: s.bad });
      s.good = h.group(M); tile(h, 630, 755, 300, 90, 'Node A', { size: 34, weight: 700, color: C.green, fill: GREENT, stroke: C.green, sw: 4, shadow: false, parent: s.good }); bdg(h, s.good, 780, 712, 'ok', 26);
      s.hist = lab(h, 'One chat history', 630, 905, 36, C.navy, B);
      s.team = [430, 640, 850].map(y => h.person(1680, y - 10, 0.85, { parent: B }));
      s.sl = h.dotted('M990,630 L1570,630', { parent: B });
      s.se = h.group(B); iconSearch(h, 1540, 630, 2, s.se); s.sb = bdg(h, B, 1000, 700, 'stop', 30);
      s.mi = [430, 640, 850].map(y => { const g = h.group(B); h.card(1340, y, 440, 150, { parent: g }); text(h, 1150, y - 44, [300], g, C.tint3, { hh: 18 }); h.el('rect', { x: 1150, y: y - 8, width: 380, height: 62, rx: 14, fill: 'none', stroke: C.red, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, g); lab(h, 'Correction missing', 1340, y + 23, 28, C.red, g); return g; });
      return s;
    },
    update(h, s) {
      s.hc.forEach((c, i) => fade(h, c, 1, 0.3 + 0.4 * i, 0.5)); s.hn.forEach((c, i) => ap(h, c, 1, 0.4 + 0.4 * i, 0.5));
      [2, 5, 8].forEach((l, i) => fade(h, s.ht[i], l, 0.4, 0.5));
      ph(h, s.A, null, 8);
      s.p.forEach((p, i) => { ap(h, p, 0, 0.1 + 0.6 * i, 0.6); ap(h, s.w[i], 0, 0.4 + 0.6 * i, 0.6, { dy: 20 }); });
      s.r.forEach((r, i) => type(h, r, i === 0 ? 2 : 3, [0.9, 0, 1.2][i], 0.55));
      s.u.forEach((u, i) => ap(h, u, 4, 0.2 + 0.3 * i, 0.5, { out: [5, 1.6] }));
      s.ra.forEach((r, i) => fade(h, r, 5, 0.4 + 0.4 * i, 0.5)); s.re.forEach((r, i) => ap(h, r, 5, 0.7 + 0.4 * i, 0.6, { dy: -20 }));
      s.ru.forEach((r, i) => ap(h, r, 6, 0.2 + 0.7 * i, 0.6)); s.ro.forEach((r, i) => fade(h, r, 7, 0.3 + 0.3 * i, 0.5));

      ph(h, s.B, 8, null);
      ap(h, s.me, 8, 0.6, 0.6); fade(h, s.meL, 8, 0.8, 0.5);
      const close = h.seg(12, 0.4, 1.5), inn = h.seg(8, 0.8, 0.6, 'out');
      h.set(s.M, { o: inn * (1 - h.seg(12, 1.5, 0.4)), s: (0.94 + 0.06 * inn) * (1 - 0.8 * close) });
      { const p = h.seg(9, 0.2, 0.9); h.set(s.cor, { o: h.seg(9, 0, 0.4), x: 0, y: -70 * (1 - p) }); }
      fade(h, s.bad, 8, 1.2, 0.5, { out: [9, 1.3, 0.25] }); fade(h, s.good, 9, 1.65, 0.5);
      fade(h, s.hist, 10, 0.2, 0.5, { out: [12, 0] });
      s.team.forEach((p, i) => ap(h, p, 11, 0.3 * i, 0.6)); fade(h, s.sl, 11, 0.6, 0.5, { out: [12, 0] });
      go(h, s.se, [[1540, 630], [1000, 630]], [[11, 1.2, 1.5]], { a: [11, 0.8], z: [12, 0] }); ap(h, s.sb, 11, 2.7, 0.5, { from: 0.5, out: [12, 0] });
      fade(h, s.sh, 12, 1.4, 0.6); fade(h, s.gone, 12, 2.0, 0.5);
      s.mi.forEach((m, i) => ap(h, m, 13, 0.1 + 0.4 * i, 0.6));
    }
  };

  /* ------------------------------------------------------------------ s08 comparison: temperature zero */
  SCENES.s08 = {
    build(h) {
      const s = {};
      const A = s.A = h.group(), AY = [440, 600, 760], AW = [740, 460, 260];
      s.a0 = pill(h, 960, 260, 460, 84, 'Temperature zero', { size: 40, parent: A });
      s.al = AY.map((y, i) => lab(h, 'Token ' + 'ABC'[i], 430, y, 36, C.navy, A, 'end'));
      s.ab = AY.map((y, i) => bar(h, 470, y - 38, AW[i], 76, i ? C.tint3 : C.blue, A));
      s.af = outline(h, 890, 760, 1300, 124, C.navy, A, 26, 6); s.am = lab(h, 'Most probable', 1520, 442, 30, C.navy, A, 'end');

      const B = s.B = h.group();
      const side = (x, t) => { const g = h.group(B); h.card(x, 610, 830, 800, { parent: g }); pill(h, x, 280, 520, 76, t, { size: 36, parent: g }); return g; };
      s.bl = side(505, 'Expected: identical'); s.br = side(1415, 'Observed: varied');
      const row = (x, y, t) => tile(h, x, y, 700, 76, t, { size: 32, fill: C.tint1, shadow: false, r: 18, parent: B });
      s.rl = ['Temperature zero', 'Same wording', 'Same model and rule'].map((t, i) => row(505, 390 + 92 * i, t));
      s.rr = ['2024 preprint', 'Five models, eight tasks', 'Ten runs each'].map((t, i) => row(1415, 390 + 92 * i, t));
      s.an = [265, 505, 745].map(x => { const g = h.group(B); h.card(x, 745, 200, 180, { r: 16, parent: g }); text(h, x - 70, 695, [140, 90, 120], g, C.blue, { hh: 16, lh: 36 }); return g; });
      s.ao = [265, 505, 745].map(x => outline(h, x, 745, 200, 180, C.blue, B, 16));
      s.aL = lab(h, 'Same answer each run', 505, 900, 34, C.navy, B);
      s.sL = lab(h, 'Accuracy scale', 1065, 690, 30, C.ink, B, 'start'); s.st = bar(h, 1065, 730, 700, 80, C.tint2, B); s.sb = bar(h, 1505, 730, 105, 80, C.navy, B);
      s.sV = lab(h, 'Up to 15% apart', 1415, 900, 34, C.navy, B);

      const D = s.D = h.group(), DX = [660, 860, 1060, 1260];
      s.sv = h.server(960, 330, 300, { parent: D }); s.svL = lab(h, 'Shared server', 960, 450, 36, C.navy, D);
      s.dl = h.dotted('M960,490 L960,580', { parent: D });
      s.tr = h.group(D); h.card(960, 680, 860, 170, { fill: C.tint1, parent: s.tr }); s.trL = lab(h, 'Shared server batch', 960, 820, 36, C.navy, D);
      const cell = (x, dark) => { const g = h.group(D); h.card(x, 680, 170, 110, { r: 16, fill: dark ? C.tint3 : C.white, stroke: C.tint3, shadow: false, parent: g }); text(h, x - 55, 655, dark ? [70, 110] : [110, 60], g, dark ? C.white : C.tint3, { hh: 14, lh: 32 }); return g; };
      s.o1 = [1, 2, 3].map(k => cell(DX[k], false)); s.o2 = [0, 1, 3].map(k => cell(DX[k], true));
      s.me = tile(h, DX[0], 680, 170, 110, 'Ours', { size: 32, weight: 700, color: C.white, fill: C.navy, stroke: C.navy, r: 16, parent: D });

      const E = s.E = h.group();
      const sum = (y, t, L) => { const g = h.group(E); lab(h, t, 180, y, 36, C.navy, g, 'start'); L.forEach((c, i) => { tile(h, 640 + 170 * i, y, 110, 110, c, { size: 46, weight: 700, color: C.white, fill: c === 'c' ? C.navy : C.blue, stroke: C.blue, r: 20, shadow: false, parent: g }); if (i < 2) lab(h, '+', 725 + 170 * i, y, 44, C.navy, g); }); return g; };
      s.s1 = sum(420, 'First batch', ['a', 'b', 'c']); s.s2 = sum(660, 'Second batch', ['c', 'b', 'a']);
      s.eq = [420, 660].map(y => lab(h, '=', 1100, y, 52, C.navy, E));
      s.t1 = bar(h, 1170, 380, 560, 80, C.blue, E); s.t1.W = 560; s.t2 = bar(h, 1170, 620, 520, 80, C.blue, E); s.t2.W = 520;
      s.g = h.group(E); h.el('path', { d: 'M1690,350 L1690,730 M1730,350 L1730,730', stroke: C.red, 'stroke-width': 5, 'stroke-dasharray': '10 10', fill: 'none' }, s.g);
      s.gL = lab(h, 'Slightly different totals', 1450, 800, 38, C.navy, E);

      const F = s.F = h.group(), FY = [450, 610, 770];
      s.f0 = pill(h, 960, 260, 460, 84, 'Temperature zero', { size: 40, parent: F });
      s.fl = FY.map((y, i) => lab(h, 'Token ' + 'ABC'[i], 320, y, 34, C.navy, F, 'end'));
      s.fb = FY.map((y, i) => bar(h, 350, y - 36, [640, 620, 260][i], 72, i === 2 ? C.tint3 : C.blue, F));
      s.fr = h.group(F); h.line('M1040,450 h34 v160 h-34', { w: 6, color: C.navy, parent: s.fr }); s.frL = lab(h, 'Almost equal', 700, 530, 32, C.navy, F);
      s.ff = outline(h, 650, 450, 1000, 104, C.navy, F, 24, 7);
      const tail = (y, col) => [1290, 1490, 1690].map(x => { const g = h.group(F); h.card(x, y, 160, 84, { r: 16, fill: col, stroke: col, shadow: false, parent: g }); bar(h, x - 50, y - 8, 100, 16, C.white, g); return g; });
      s.ta = tail(450, C.blue); s.tb = tail(610, C.navy); s.tL = lab(h, 'Later tokens', 1490, 530, 32, C.navy, F);
      s.hi = lab(h, 'Highest score wins', 1490, 770, 36, C.navy, F);

      const G = s.G = h.group();
      s.g1 = h.group(G); h.card(505, 600, 800, 540, { parent: s.g1 }); lab(h, 'Plan for some variation', 505, 410, 42, C.navy, s.g1);
      const GW = [[150, 90, 130], [150, 90, 80], [150, 60, 130]];
      s.gr = [265, 505, 745].map((x, i) => { const g = h.group(G); h.card(x, 640, 210, 210, { r: 16, parent: g }); text(h, x - 75, 580, GW[i], g, C.blue, { hh: 18, lh: 44 }); return g; });
      s.g2 = h.group(G); h.card(1415, 600, 800, 540, { parent: s.g2 }); lab(h, 'Control the wording', 1415, 410, 42, C.navy, s.g2);
      s.gp = h.group(G); h.card(1415, 640, 440, 230, { r: 18, fill: C.tint1, parent: s.gp }); s.gt = text(h, 1240, 572, [340, 260, 310], G, C.blue, { hh: 22, lh: 50 });
      s.gk = bdg(h, G, 1632, 530, 'ok', 36);
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 2);
      ap(h, s.a0, 0, 0, 0.6); s.al.forEach((l, i) => fade(h, l, 0, 0.6 + 0.4 * i, 0.5)); s.ab.forEach((l, i) => fade(h, l, 0, 0.7 + 0.4 * i, 0.5));
      go(h, s.af, [[0, 0], [0, -320]], [[1, 0.6, 1.3]], { a: [1, 0.1] }); fade(h, s.am, 1, 1.9, 0.5);

      ph(h, s.B, 2, 13);
      ap(h, s.bl, 2, 0.55, 0.6, { from: 0.96 }); ap(h, s.rl[0], 2, 1.0, 0.6); ap(h, s.rl[1], 3, 0.4, 0.6);
      ap(h, s.an[0], 4, 0.6, 0.6); ap(h, s.an[1], 5, 0.4, 0.6); ap(h, s.an[2], 5, 1.0, 0.6); fade(h, s.aL, 5, 1.3, 0.5); ap(h, s.rl[2], 6, 0.5, 0.6);
      s.ao.forEach((o, i) => fade(h, o, 7, 0.1 + 0.2 * i, 0.5));
      ap(h, s.br, 8, 0.2, 0.6, { from: 0.96 }); ap(h, s.rr[0], 9, 0.3, 0.6); ap(h, s.rr[1], 10, 0.4, 0.6); ap(h, s.rr[2], 11, 0.2, 0.6);
      fade(h, s.sL, 12, 0, 0.5); fade(h, s.st, 12, 0, 0.5);
      const sp = h.seg(12, 0.7, 1.5); s.sb.setAttribute('width', 14 + 91 * sp); s.sb.setAttribute('x', 1557 - (14 + 91 * sp) / 2); fade(h, s.sb, 12, 0.3, 0.4); fade(h, s.sV, 12, 1.5, 0.5);

      ph(h, s.D, 13, 16);
      ap(h, s.sv, 13, 0.55, 0.6); fade(h, s.svL, 13, 0.9, 0.5);
      fade(h, s.dl, 14, 0, 0.5); ap(h, s.tr, 14, 0, 0.6); fade(h, s.trL, 14, 2.2, 0.5);
      s.o1.forEach((o, i) => ap(h, o, 14, 1.6 + 0.35 * i, 0.5, { out: [15, 0.1] }));
      { const inn = h.seg(14, 0.6, 1.1), mv = h.seg(15, 0.7, 1.0); h.set(s.me, { x: -420 * (1 - inn) + 400 * mv, o: h.seg(14, 0.2, 0.4) }); }
      s.o2.forEach((o, i) => ap(h, o, 15, 1.8 + 0.25 * i, 0.5));

      ph(h, s.E, 16, 20);
      ap(h, s.s1, 16, 0.6, 0.6); ap(h, s.s2, 17, 0.2, 0.6);
      s.eq.forEach((e, i) => fade(h, e, 18, 0.7 * i, 0.4)); grow(h, s.t1, 18, 0.3, 1.0); grow(h, s.t2, 18, 1.5, 1.0);
      fade(h, s.g, 19, 0.1, 0.5); fade(h, s.gL, 19, 0.4, 0.5);

      ph(h, s.F, 20, 28);
      s.fl.forEach((l, i) => fade(h, l, 20, 0.55 + 0.2 * i, 0.5));
      const g0 = [0, 1, 2].map(i => h.seg(20, 0.7 + 0.6 * i, 0.6));
      const wA = 640 - 20 * h.seg(22, 0.1, 0.7) + 25 * h.seg(26, 0.8, 0.8), wB = 620 + 30 * h.seg(22, 0.1, 0.7) - 40 * h.seg(26, 0.8, 0.8);
      [wA, wB, 260].forEach((w, i) => { s.fb[i].setAttribute('width', w * g0[i]); h.set(s.fb[i], { o: g0[i] > 0.004 ? 1 : 0 }); });
      fade(h, s.fr, 21, 0.4, 0.5, { out: [22, 0] }); fade(h, s.frL, 21, 0.6, 0.5, { out: [22, 0] });
      { const y = 160 * (h.seg(22, 1.3, 0.9) - h.seg(27, 0.1, 0.8)); h.set(s.ff, { y, o: h.seg(22, 0.45, 0.4) }); }
      s.tb.forEach((t, i) => ap(h, t, 23, 0.2 + 0.5 * i, 0.5, { out: [27, 0.1] })); fade(h, s.tL, 23, 0.6, 0.5);
      ap(h, s.f0, 24, 0.1, 0.5); fade(h, s.hi, 25, 0.5, 0.5);
      s.ta.forEach((t, i) => ap(h, t, 27, 0.7 + 0.2 * i, 0.5));

      ph(h, s.G, 28, null);
      ap(h, s.g1, 28, 0.55, 0.6, { from: 0.96 }); s.gr.forEach((g, i) => ap(h, g, 28, 1.1 + 0.6 * i, 0.6));
      ap(h, s.g2, 29, 0, 0.6, { from: 0.96 }); ap(h, s.gp, 29, 0.4, 0.5); type(h, s.gt, 29, 0.9, 0.5); ap(h, s.gk, 29, 2.6, 0.5, { from: 0.5 });
    }
  };

  /* ------------------------------------------------------------------ s09 definition: reusable process */
  SCENES.s09 = {
    build(h) {
      const s = {};
      const A = s.A = h.group(), RX = 780, RY = 610, PY = [530, 625, 720];
      s.ring = h.el('path', { d: `M${RX},${RY - 300} A300,300 0 1 1 ${RX - 0.5},${RY - 300}`, fill: 'none', stroke: C.blue, 'stroke-width': 12, 'stroke-linecap': 'round' }, A);
      s.rL = lab(h, 'Reusable process', RX, 420, 40, C.navy, A);
      s.sl = PY.map(y => h.el('rect', { x: RX - 230, y: y - 36, width: 460, height: 72, rx: 36, fill: C.tint1, stroke: C.tint3, 'stroke-width': 3, 'stroke-dasharray': '10 10' }, A));
      s.pl = ['Same instructions', 'Same context', 'Same success definition'].map((t, i) => pill(h, RX, PY[i], 460, 72, t, { size: 31, shadow: false, parent: A }));
      s.cl = h.dotted('M200,610 L460,610', { parent: A }); s.cL = lab(h, 'New case', 210, 710, 34, C.navy, A);
      s.c1 = h.group(A); iconDoc(h, 200, 610, 2, s.c1); s.c2 = h.group(A); iconDoc(h, 200, 610, 2, s.c2);
      s.w = tile(h, 1480, 380, 560, 100, 'One agreed wording', { size: 34, weight: 700, color: C.navy, fill: C.tint1, shadow: false, parent: A });
      s.ru = [1330, 1630].map((x, i) => { const g = h.group(A); h.card(x, 610, 260, 240, { parent: g }); lab(h, ['First run', 'Second run'][i], x, 535, 32, C.navy, g); text(h, x - 85, 590, [[170, 120, 150], [170, 80, 150]][i], g, C.blue, { hh: 18, lh: 38 }); return g; });
      s.wd = lab(h, 'Changed by decision', 1480, 810, 34, C.navy, A);
      s.cx = ['Standing rules', 'Reference material'].map((t, i) => tile(h, 1480, 370 + 130 * i, 520, 100, t, { size: 34, weight: 700, color: C.navy, fill: C.tint1, shadow: false, parent: A }));
      s.cp = [1290, 1480, 1670].map(x => h.person(x, 790, 0.8, { parent: A })); s.ck = [1290, 1480, 1670].map(x => h.dotted(`M${1480 + (x - 1480) * 0.35},570 L${x},715`, { parent: A }));
      s.co = lab(h, 'Shared by the team', 1480, 910, 34, C.navy, A);
      s.rp = [1280, 1480, 1680].map((x, i) => { const g = h.group(A); h.card(x, 560, 170, 220, { r: 16, parent: g }); text(h, x - 55, 495, [[110, 70, 100], [60, 110, 80], [100, 100, 50]][i], g, C.blue, { hh: 16, lh: 44 }); return g; });
      s.rv = lab(h, 'Replies still vary', 1480, 390, 34, C.navy, A); s.rb = [1280, 1480, 1680].map(x => bdg(h, A, x + 80, 455, 'ok', 26)); s.rc = tile(h, 1480, 770, 560, 100, 'Same written condition', { size: 34, weight: 700, color: C.navy, fill: C.tint1, shadow: false, parent: A });

      const B = s.B = h.group(), FY = [400, 600, 800];
      s.oc = lab(h, 'Operations centre', 960, 240, 42, C.navy, B);
      s.f = FY.map(y => { const g = h.group(B); h.card(280, y, 340, 160, { parent: g }); lab(h, 'Fibre cut', 280, y - 42, 32, C.navy, g); return g; });
      const AL = [[0, 2, 3], [1, 4], [0, 1, 3, 4]];
      s.fa = FY.map((y, i) => { const g = h.group(B); for (let k = 0; k < 5; k++) h.circle(180 + 50 * k, y + 26, 16, { fill: AL[i].includes(k) ? C.red : C.tint2, parent: g }); return g; });
      s.l1 = h.dotted('M465,600 L610,560', { parent: B });
      s.pn = h.group(B); h.card(890, 545, 520, 510, { parent: s.pn }); lab(h, 'Reusable process', 890, 345, 38, C.navy, s.pn);
      s.pr = ['Three steps, same wording', 'Network map', 'Maintenance rule'].map((t, i) => tile(h, 890, 450 + 125 * i, 460, 96, t, { size: 28, weight: 700, color: C.navy, fill: C.tint1, shadow: false, parent: B }));
      s.ct = h.group(B); iconDoc(h, 480, 600, 1.8, s.ct);
      s.l2 = h.dotted('M1165,560 L1300,560', { parent: B });
      s.nt = h.group(B); h.card(1560, 560, 460, 420, { parent: s.nt }); lab(h, 'Dispatch note', 1560, 405, 38, C.navy, s.nt);
      s.nr = ['One node', 'Its alarms'].map((t, i) => tile(h, 1560, 520 + 125 * i, 380, 96, t, { size: 34, weight: 700, color: C.white, fill: C.blue, stroke: C.blue, shadow: false, parent: B }));
      s.nk = h.group(B); iconDoc(h, 1175, 560, 1.5, s.nk);
      s.e1 = h.group(B); h.person(790, 930, 0.62, { parent: s.e1 }); lab(h, 'Any shift', 850, 935, 34, C.navy, s.e1, 'start');
      s.e2 = h.group(B); h.person(1430, 930, 0.62, { parent: s.e2 }); lab(h, 'Colleague checks', 1490, 935, 34, C.navy, s.e2, 'start'); s.ek = bdg(h, B, 1785, 355, 'ok', 32);

      const D = s.D = h.group();
      s.d1L = lab(h, 'Model’s variation', 600, 450, 40, C.navy, D, 'end'); s.d1 = bar(h, 650, 400, 640, 100, C.blue, D); s.d1.W = 640;
      s.d2L = lab(h, 'Our own changes', 600, 720, 40, C.navy, D, 'end'); s.d2t = h.el('rect', { x: 650, y: 670, width: 900, height: 100, rx: 12, fill: 'none', stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '14 12' }, D); s.d2 = bar(h, 650, 670, 900, 100, C.tint3, D);
      s.ms = h.line('M650,545 v30 h640 v-30', { w: 7, color: C.navy, parent: D }); s.mL = lab(h, 'Measured fairly', 970, 615, 38, C.navy, D);
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 13);
      drawIn(h, s.ring, h.seg(0, 0.1, 1.6)); fade(h, s.rL, 0, 0.5, 0.5); s.sl.forEach((r, i) => fade(h, r, 0, 1.4 + 0.3 * i, 0.5));
      fade(h, s.cl, 1, 0, 0.5, { out: [13, 0] }); fade(h, s.cL, 1, 0.2, 0.5);
      go(h, s.c1, [[200, 610], [440, 610]], [[1, 1.0, 1.4]], { a: [1, 0.3], z: [1, 2.3] });
      [2, 6, 10].forEach((l, i) => ap(h, s.pl[i], l, 0.4, 0.6));
      const o1 = { out: [6, 0] }, o2 = { out: [10, 0] };
      ap(h, s.w, 3, 0.1, 0.6, o1); s.ru.forEach((r, i) => ap(h, r, 4, 0.2 + 0.8 * i, 0.6, o1)); fade(h, s.wd, 5, 0.8, 0.5, o1);
      ap(h, s.cx[0], 6, 1.6, 0.6, o2); ap(h, s.cx[1], 7, 0.2, 0.6, o2);
      s.cp.forEach((p, i) => ap(h, p, 8, 0.1 + 0.3 * i, 0.6, o2)); s.ck.forEach((p, i) => fade(h, p, 9, 0.2 + 0.4 * i, 0.5, o2)); fade(h, s.co, 9, 0.6, 0.5, o2);
      go(h, s.c2, [[200, 610], [440, 610]], [[10, 1.2, 1.2]], { a: [10, 0.7], z: [10, 2.2] });
      s.rp.forEach((p, i) => ap(h, p, 11, 0.1 + 0.4 * i, 0.6)); fade(h, s.rv, 11, 0.6, 0.5); ap(h, s.rc, 12, 0.4, 0.6); s.rb.forEach((p, i) => ap(h, p, 12, 1.3 + 0.5 * i, 0.5, { from: 0.5 }));

      ph(h, s.B, 13, 22);
      fade(h, s.oc, 13, 0.6, 0.5); s.f.forEach((f, i) => ap(h, f, 13, 0.8 + 0.4 * i, 0.6)); s.fa.forEach((f, i) => fade(h, f, 14, 0.2 + 0.5 * i, 0.5));
      ap(h, s.pn, 15, 0, 0.6); ap(h, s.pr[0], 15, 0.6, 0.6); fade(h, s.l1, 15, 0.3, 0.5); go(h, s.ct, [[480, 600], [605, 562]], [[15, 1.1, 1.0]], { a: [15, 0.6], z: [15, 2.0] });
      ap(h, s.pr[1], 16, 0.2, 0.6); ap(h, s.pr[2], 17, 0.1, 0.6);
      fade(h, s.l2, 18, 0, 0.4); go(h, s.nk, [[1175, 560], [1300, 560]], [[18, 0.3, 0.9]], { a: [18, 0], z: [18, 1.1] }); ap(h, s.nt, 18, 1.2, 0.5); ap(h, s.nr[0], 18, 1.6, 0.5); ap(h, s.nr[1], 19, 0.3, 0.6);
      ap(h, s.e1, 20, 0.2, 0.6); ap(h, s.e2, 21, 0.1, 0.6); ap(h, s.ek, 21, 0.9, 0.5, { from: 0.5 });

      ph(h, s.D, 22, null);
      fade(h, s.d1L, 22, 0.55, 0.5); grow(h, s.d1, 22, 0.8, 1.2);
      fade(h, s.d2L, 23, 0, 0.5); fade(h, s.d2t, 23, 0, 0.5); fade(h, s.d2, 23, 0.1, 0.5); { const w = 900 * (1 - h.seg(23, 0.9, 1.6)); s.d2.setAttribute('width', w); if (w < 4) h.set(s.d2, { o: 0 }); }
      drawIn(h, s.ms, h.seg(24, 0.4, 1.2)); fade(h, s.mL, 24, 1.4, 0.5);
    }
  };

  /* ------------------------------------------------------------------ s10 summary */
  SCENES.s10 = {
    build(h) {
      const s = {}, Y = [290, 465, 640, 815];
      const T = ['One test covers one case', 'Errors travel down a chain', 'Private prompts lose know-how', 'Three things stay fixed'];
      s.r = Y.map((y, i) => { const g = h.group(); h.card(560, y, 940, 136, { parent: g }); num(h, i + 1, 170, y, 38, g); h.label(T[i], 240, y, { anchor: 'start', size: 38, weight: 700, color: C.navy, parent: g }); return g; });
      s.l3 = outline(h, 560, Y[2], 940, 136, C.blue, undefined, 24);
      s.ch = [['Instructions', 225, 270], ['Context', 520, 230], ['Success definition', 855, 350]].map(a => pill(h, a[1], 940, a[2], 66, a[0], { size: 29, fill: C.blue, shadow: false }));
      const A = s.A = h.group();
      s.tk = h.group(A); h.card(1450, 400, 460, 330, { parent: s.tk }); lab(h, 'Dispatch ticket', 1450, 290, 38, C.navy, s.tk); text(h, 1280, 350, [340, 250, 310], s.tk, C.tint3, { hh: 20, lh: 50 });
      s.ok = bdg(h, A, 1675, 245, 'ok', 34);
      const CX = [1300, 1450, 1600];
      s.cd = h.group(A); h.dotted('M1300,650 L1600,650', { parent: s.cd }); CX.forEach(x => h.circle(x, 650, 30, { fill: C.blue, parent: s.cd }));
      s.cr = CX.map(x => h.circle(x, 650, 30, { fill: C.red, parent: A }));
      s.t0 = pill(h, 1450, 780, 400, 76, 'Temperature zero', { size: 34, parent: A }); s.t1 = lab(h, 'Reply still varies', 1450, 870, 36, C.navy, A);
      const B = s.B = h.group();
      s.fl = h.group(B); h.el('path', { d: 'M1220,560 h170 l36,42 h254 q20,0 20,20 v190 q0,20 -20,20 h-460 q-20,0 -20,-20 v-232 q0,-20 20,-20 Z', fill: C.tint2, stroke: C.tint3, 'stroke-width': 3 }, s.fl);
      s.pc = h.group(B); h.card(1450, 370, 400, 260, { parent: s.pc }); s.pt = text(h, 1300, 300, [300, 220, 270], s.pc, C.blue, { hh: 22, lh: 54 });
      s.fr = h.group(B); h.el('path', { d: 'M1200,660 h500 v152 q0,20 -20,20 h-460 q-20,0 -20,-20 Z', fill: C.blue }, s.fr);
      s.fn = lab(h, 'Prompts as Files', 1450, 745, 42, C.white, B);
      s.pp = [1290, 1450, 1610].map(x => h.person(x, 920, 0.62, { parent: B }));
      return s;
    },
    update(h, s) {
      [0, 2, 4, 8].forEach((l, i) => ap(h, s.r[i], l, 0, 0.6, { dy: 24, from: 0.97 }));
      fade(h, s.l3, 5, 0.2, 0.5, { out: [8, 0] });
      ap(h, s.ch[0], 8, 1.4, 0.5); ap(h, s.ch[1], 9, 0.1, 0.5); ap(h, s.ch[2], 9, 0.8, 0.5);
      ph(h, s.A, null, 10);
      ap(h, s.tk, 0, 0.5, 0.6); ap(h, s.ok, 1, 0.3, 0.5, { from: 0.5 }); fade(h, s.cd, 2, 0.8, 0.6);
      s.cr.forEach((c, i) => fade(h, c, 3, 0.3 + 0.7 * i, 0.5));
      ap(h, s.t0, 6, 0.4, 0.6); fade(h, s.t1, 7, 0.6, 0.5);
      ph(h, s.B, 10, null);
      type(h, s.pt, 11, 0.3, 0.6);
      const p = h.seg(12, 0.9, 1.1);
      h.set(s.pc, { o: h.seg(10, 0.55, 0.5), y: 215 * p });
      fade(h, s.fl, 12, 0, 0.5); fade(h, s.fr, 12, 0.1, 0.5);
      s.pp.forEach((q, i) => ap(h, q, 13, 0.1 + 0.4 * i, 0.6)); fade(h, s.fn, 14, 0.8, 0.5);
    }
  };
})();
