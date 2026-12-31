/* scenes.js for Context and Process Mapping: Measure Before You Build
 * One SCENES.<id> per scene in script.json (intro and outro come from intro_outro.js).
 * Line indexes in h.seg are 0-based.
 */
(function () {
  const C = GL.C, clamp = GL.clamp, lerp = GL.lerp;

  /* ------------------------------------------------------------------ helpers */
  function tile(h, cx, cy, w, hh, lines, o = {}) {
    const g = h.group(o.parent);
    h.card(cx, cy, w, hh, { r: o.r === undefined ? 22 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
    const arr = Array.isArray(lines) ? lines : [lines];
    const size = o.size || 30, lh = o.lh || size * 1.3;
    arr.forEach((s, i) => h.label(s, cx + (o.dx || 0), cy + (i - (arr.length - 1) / 2) * lh + (o.dy || 0),
      { size, weight: o.weight || 600, color: o.color || C.ink, parent: g }));
    return g;
  }
  function pill(h, cx, cy, w, hh, s, o = {}) {
    return tile(h, cx, cy, w, hh, s, {
      r: hh / 2, fill: o.fill || C.navy, stroke: o.stroke || o.fill || C.navy, color: o.color || C.white,
      size: o.size || 28, weight: 700, shadow: o.shadow === undefined ? false : o.shadow, parent: o.parent
    });
  }
  function text(h, s, x, y, o = {}) {
    return h.label(s, x, y, { size: o.size || 30, weight: o.weight || 700, color: o.color || C.navy, anchor: o.anchor, parent: o.parent });
  }
  function ring(h, cx, cy, w, hh, o = {}) {
    return h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: o.r === undefined ? 24 : o.r, fill: 'none', stroke: o.color || C.blue, 'stroke-width': o.sw || 5 }, o.parent);
  }
  function box(h, x, y, w, hh, fill, o = {}) {
    return h.el('rect', { x, y, width: w, height: hh, rx: o.r === undefined ? 8 : o.r, fill }, o.parent);
  }
  function iconDoc(h, cx, cy, sc = 1, parent) {
    const g = h.group(parent), w = 40 * sc, hh = 52 * sc;
    h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: 7 * sc, fill: C.white, stroke: C.blue, 'stroke-width': 4 * sc }, g);
    for (let k = 0; k < 3; k++)
      h.el('rect', { x: cx - w / 2 + 9 * sc, y: cy - hh / 2 + 11 * sc + k * 11 * sc, width: (k === 2 ? 14 : 22) * sc, height: 5 * sc, rx: 2.5 * sc, fill: C.tint3 }, g);
    return g;
  }
  function dbIcon(h, cx, cy, w, hh, parent) {
    const g = h.group(parent), ry = w * 0.17;
    h.el('ellipse', { cx, cy: cy + hh / 2 - ry, rx: w / 2, ry, fill: C.blue }, g);
    h.el('rect', { x: cx - w / 2, y: cy - hh / 2 + ry, width: w, height: hh - 2 * ry, fill: C.blue }, g);
    h.el('ellipse', { cx, cy: cy - hh / 2 + ry, rx: w / 2, ry, fill: C.tint3 }, g);
    return g;
  }
  function clock(h, cx, cy, r, parent) {
    const g = h.group(parent);
    h.circle(cx, cy, r, { fill: C.white, stroke: C.navy, sw: 4, parent: g });
    h.line(`M${cx},${cy - r * 0.58} L${cx},${cy} L${cx + r * 0.45},${cy + r * 0.2}`, { w: 4, color: C.navy, parent: g });
    return g;
  }
  function ap(h, el, i, off, d, o = {}) {
    const p = h.seg(i, off, d === undefined ? 0.6 : d, o.ease || 'out');
    const f = o.from === undefined ? 0.9 : o.from;
    h.set(el, { o: p * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p), y: (o.dy || 0) * (1 - p) });
    return p;
  }
  const on = (h, el, i, off, d) => h.set(el, { o: h.seg(i, off, d === undefined ? 0.5 : d) });
  /* a whole phase: in at line a, out when line b starts */
  function phase(h, g, a, b) {
    h.set(g, { o: (a === null ? 1 : h.seg(a, 0.5, 0.3)) * (b === null ? 1 : 1 - h.seg(b, 0, 0.45)) });
  }

  /* ------------------------------------------------------------------ s01 cover */
  SCENES.s01 = {
    build(h) {
      const s = {};
      const A = s.A = h.group(), B = s.B = h.group();
      s.client = h.person(230, 420, 1.3, { parent: A });
      s.clientL = text(h, 'Client', 230, 570, { parent: A });
      s.slow = tile(h, 700, 420, 440, 220, 'Slow process', { size: 40, weight: 700, color: C.navy, dy: -55, parent: A });
      s.cause = pill(h, 700, 455, 320, 66, 'Slow reading', { fill: C.tint1, color: C.navy, stroke: C.tint3, size: 30, parent: A });
      s.causeL = text(h, 'Assumed cause', 700, 570, { color: C.grey, size: 28, parent: A });
      s.q = h.badge(880, 420, 'warn', 30); A.appendChild(s.q);
      const m = s.meas = h.group(A);
      h.el('rect', { x: 1230, y: 310, width: 500, height: 220, rx: 24, fill: C.white, stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '14 12' }, m);
      s.measL = text(h, 'No measurement', 1480, 420, { color: C.grey, size: 34, parent: A });
      s.stack = [0, 1, 2].map(k => { const d = iconDoc(h, 230 + 16 * k, 780 - 16 * k, 2, A); return d; });
      s.bot = h.bot(700, 780, 1.2, { parent: A });
      s.botL = text(h, 'Language model', 700, 910, { parent: A });
      s.fly = [0, 1, 2].map(() => iconDoc(h, 300, 760, 1.4, A));
      s.flyPath = h.el('path', { d: 'M300,760 C400,690 520,690 640,770', fill: 'none', stroke: 'none' }, A);
      s.ok = h.badge(790, 720, 'ok', 26); A.appendChild(s.ok);
      s.tL = text(h, 'Turnaround', 1000, 735, { anchor: 'start', parent: A });
      s.tTrack = box(h, 1000, 770, 700, 46, C.tint2, { parent: A });
      s.tBar = box(h, 1000, 770, 0, 46, C.blue, { parent: A });
      s.same = text(h, 'Unchanged', 1700, 862, { anchor: 'end', color: C.ink, parent: A });
      // phase B
      s.pm = pill(h, 960, 290, 440, 74, 'Process mapping', { size: 36, parent: B });
      s.path = h.dotted('M420,500 L1500,500', { w: 8, parent: B });
      s.tiles = [['Draw it', 420], ['Measure it', 960], ['Agree a target', 1500]].map(([t, x]) =>
        tile(h, x, 500, 380, 150, t, { size: 38, weight: 700, color: C.navy, parent: B }));
      s.rings = [420, 960, 1500].map(x => ring(h, x, 500, 380, 150, { parent: B }));
      s.dotP = h.el('path', { d: 'M420,620 L1500,620', fill: 'none', stroke: 'none' }, B);
      s.dot = h.circle(420, 620, 18, { fill: C.navy, parent: B });
      s.ask = tile(h, 960, 830, 900, 140, 'Where does the time go?', { size: 46, weight: 700, color: C.navy, fill: C.tint1, parent: B });
      return s;
    },
    update(h, s) {
      phase(h, s.A, null, 10); phase(h, s.B, 10, null);
      ap(h, s.client, 0, -0.3, 0.6); ap(h, s.clientL, 0, 0, 0.5);
      ap(h, s.slow, 0, 0.5, 0.6);
      ap(h, s.cause, 1, 0.2, 0.6, { dy: -20 }); ap(h, s.causeL, 1, 0.5, 0.5);
      s.stack.forEach((d, k) => ap(h, d, 1, 1.0 + 0.3 * k, 0.5, { dy: -30 }));
      ap(h, s.bot, 3, 0.2, 0.6); ap(h, s.botL, 3, 0.6, 0.5);
      s.fly.forEach((f, i) => {
        const at = i < 2 ? [4, 0.5 + 0.9 * i] : [7, 0.8];
        const p = h.seg(at[0], at[1], 1.0, 'inOut'), pt = h.along(s.flyPath, p);
        h.set(f, { x: pt.x - 300, y: pt.y - 760, o: p > 0 ? 1 - clamp((p - 0.8) / 0.2) : 0 });
      });
      ap(h, s.meas, 5, 0.3, 0.6); ap(h, s.measL, 5, 0.6, 0.6);
      ap(h, s.q, 6, 0.6, 0.5, { from: 0.4 });
      ap(h, s.ok, 8, 1.4, 0.5, { from: 0.4 });
      on(h, s.tL, 8, 1.6); on(h, s.tTrack, 8, 1.6);
      s.tBar.setAttribute('width', 700 * h.seg(9, 0.1, 1.2, 'inOut')); on(h, s.tBar, 9, 0.1, 0.2);
      ap(h, s.same, 9, 1.3, 0.5);
      // phase B
      ap(h, s.pm, 10, 0.8, 0.6);
      on(h, s.path, 11, 0);
      [[11, 0.2], [11, 2.0], [12, 0.2]].forEach(([l, o], i) => {
        ap(h, s.tiles[i], l, o, 0.6);
        h.set(s.rings[i], { o: h.seg(l, o + 0.5, 0.4) * (1 - h.seg(13, 0, 0.4)) });
      });
      const p = 0.5 * h.seg(11, 1.0, 1.4, 'inOut') + 0.5 * h.seg(12, 0, 1.2, 'inOut') - h.seg(13, 0.3, 2.0, 'inOut');
      const pt = h.along(s.dotP, p);
      h.set(s.dot, { x: pt.x - 420, o: h.seg(11, 0.8, 0.4) });
      ap(h, s.ask, 14, 0.4, 0.7, { dy: 24 });
    }
  };

  /* ------------------------------------------------------------------ s02 agenda */
  SCENES.s02 = {
    build(h) {
      const s = {}, Y = [270, 480, 615, 750, 885];
      s.links = [0, 1, 2, 3].map(i => h.dotted(`M190,${Y[i] + 48} L190,${Y[i + 1] - 48}`, { w: 7 }));
      s.nums = Y.map((y, i) => { const g = h.group(); h.circle(190, y, 38, { fill: C.navy, parent: g }); text(h, String(i + 1), 190, y + 1, { size: 34, color: C.white, parent: g }); return g; });
      s.items = ['Define the terms', 'Map the steps and their data sources', 'Mark where a Skill fits', 'Measure a baseline and set a target', 'Write the problem statement']
        .map((t, i) => text(h, t, 275, Y[i], { anchor: 'start', size: 40 }));
      s.terms = [['Current state', 420, 290], ['Hand-off', 690, 210], ['Lead time', 930, 230], ['Waiting time', 1195, 260]]
        .map(([t, x, w]) => pill(h, x, 370, w, 62, t, { fill: C.tint1, color: C.navy, stroke: C.tint3, size: 27 }));
      s.hl = ring(h, 700, 750, 900, 92, {});
      return s;
    },
    update(h, s) {
      s.nums.forEach((n, i) => ap(h, n, 0, 0.3 + 0.45 * i, 0.5, { from: 0.5 }));
      s.links.forEach((l, i) => on(h, l, 1, 0.2 + 0.4 * i));
      [[2, 0.2], [4, 0.2], [5, 0.2], [6, 0.2], [8, 0.2]].forEach(([l, o], i) => ap(h, s.items[i], l, o, 0.6, { dx: -24, from: 1 }));
      s.terms.forEach((t, i) => ap(h, t, 3, 0.1 + 0.8 * i, 0.5, { dy: -12 }));
      h.set(s.hl, { o: h.seg(7, 0.2, 0.5) * (1 - h.seg(8, 0, 0.4)) });
    }
  };

  /* ------------------------------------------------------------------ s03 current state */
  SCENES.s03 = {
    build(h) {
      const s = {};
      const A = s.A = h.group(), B = s.B = h.group(), D = s.D = h.group();
      // A: the existing process
      const X = [420, 960, 1500];
      s.exL = pill(h, 960, 240, 390, 66, 'Existing process', { size: 32, parent: A });
      s.old = text(h, 'Designed before language models', 960, 315, { color: C.grey, size: 28, parent: A });
      s.links = [h.dotted('M600,590 L780,590', { w: 8, parent: A }), h.dotted('M1140,590 L1320,590', { w: 8, parent: A })];
      s.steps = ['Receive letter', 'Retype letter', 'Check typing'].map((t, i) => tile(h, X[i], 590, 340, 130, t, { size: 34, weight: 700, color: C.navy, parent: A }));
      s.p1 = h.person(960, 440, 0.75, { parent: A });
      s.p2 = h.person(1500, 440, 0.75, { parent: A });
      s.fde = h.person(200, 340, 0.85, { color: C.navy, parent: A });
      s.fdeL = text(h, 'FDE', 200, 455, { parent: A });
      s.letter = iconDoc(h, 420, 490, 1.5, A);
      s.redes = text(h, 'Redesign', 420, 250, { size: 56, parent: A });
      s.mark = ring(h, 960, 590, 368, 158, { parent: A });
      s.qs = [['Still needed?', 420], ['Who or what?', 960], ['What next?', 1500]].map(([t, x]) =>
        pill(h, x, 770, 320, 70, t, { fill: C.tint1, color: C.navy, stroke: C.blue, size: 30, parent: A }));
      // B: one step faster
      s.segs = [];
      const spec = [['w', 190], ['s', 260], ['w', 250], ['s', 260], ['w', 210], ['s', 260]];
      let x = 240;
      spec.forEach(([k, w]) => {
        const g = h.group(B);
        const r = box(h, x, 560, w - 6, 110, k === 's' ? C.blue : C.tint2, { parent: g });
        const l = text(h, k === 's' ? 'Step' : 'Pause', x + w / 2 - 3, 616, { color: k === 's' ? C.white : C.navy, parent: g });
        s.segs.push({ g, r, l, x, w, k });
        x += w;
      });
      s.bot = h.bot(240 + 190 + 260 + 250 + 130, 420, 0.95, { parent: B });
      s.botL = text(h, 'Model', 240 + 190 + 260 + 250 + 270, 420, { parent: B });
      s.br = h.group(B);
      h.line('M240,730 L240,755 L1670,755 L1670,730', { w: 5, color: C.navy, parent: s.br });
      s.same = text(h, 'Everything else unchanged', 960, 815, { size: 36, parent: B });
      // D: current state
      s.term = text(h, 'Current state', 100, 250, { anchor: 'start', size: 56, parent: D });
      s.def = text(h, 'The process as it runs', 100, 320, { anchor: 'start', color: C.ink, size: 32, parent: D });
      s.act = h.group(D);
      h.dotted('M560,680 L820,680', { w: 8, parent: s.act });
      h.dotted('M1100,680 L1360,680', { w: 8, parent: s.act });
      ['Receive', 'Retype', 'Check'].forEach((t, i) => tile(h, X[i], 680, 280, 110, t, { size: 34, weight: 700, color: C.navy, parent: s.act }));
      s.queue = [0, 1, 2].map(k => iconDoc(h, 655 + 34 * k, 680, 1.25, D));
      s.qL = text(h, 'Queue', 690, 760, { parent: D });
      s.wk = h.dotted('M420,620 C560,470 1360,470 1500,620', { w: 7, color: C.blue, parent: D });
      s.wkL = text(h, 'Workaround', 960, 478, { parent: D });
      s.back = h.dotted('M1500,740 C1400,890 1060,890 960,745', { w: 7, color: C.navy, parent: D });
      s.backHead = h.el('path', { d: 'M960,740 L995,765 L968,783 Z', fill: C.navy }, D);
      s.backL = text(h, 'Sent back', 1230, 895, { parent: D });
      s.man = h.group(D);
      h.card(1420, 290, 700, 170, { parent: s.man });
      text(h, 'Procedure manual', 1420, 245, { parent: s.man });
      h.line('M1180,320 L1660,320', { w: 6, color: C.tint3, parent: s.man });
      [1180, 1420, 1660].forEach(px => h.circle(px, 320, 18, { fill: C.blue, parent: s.man }));
      s.diff = pill(h, 1420, 430, 330, 60, 'They often differ', { fill: C.tint1, color: C.navy, stroke: C.blue, parent: D });
      s.draw = ring(h, 960, 690, 1560, 480, { parent: D, sw: 5 });
      s.first = pill(h, 960, 975, 260, 62, 'Draw it first', { parent: D });
      return s;
    },
    update(h, s) {
      phase(h, s.A, null, 11); phase(h, s.B, 11, 15); phase(h, s.D, 15, null);
      s.steps.forEach((t, i) => ap(h, t, 0, -0.2 + 0.4 * i, 0.6, { dy: 20 }));
      s.links.forEach((l, i) => on(h, l, 1, 0.2 + 0.4 * i));
      ap(h, s.fde, 2, 0.6, 0.6, { dx: -30 }); ap(h, s.fdeL, 2, 1.0, 0.5);
      const step = 110 * h.seg(2, 1.6, 2.2, 'inOut');
      h.set(s.fde, { o: h.seg(2, 0.6, 0.6) * (1 - h.seg(8, 0, 0.3)), x: step });
      h.set(s.fdeL, { o: h.seg(2, 1.0, 0.5) * (1 - h.seg(8, 0, 0.3)), x: step });
      ap(h, s.exL, 3, 0.4, 0.6);
      ap(h, s.old, 4, 0.5, 0.6);
      h.set(s.exL, { o: h.seg(3, 0.4, 0.6) * (1 - 0 * h.seg(8, 0, 0.3)) });
      h.set(s.exL, { o: h.seg(3, 0.4, 0.6) });
      // letter travels
      const a = h.seg(6, 0.4, 1.4, 'inOut'), b = h.seg(7, 0.2, 1.3, 'inOut');
      const run = h.seg(5, 0.5, 3.0, 'inOut');
      const early = h.seg(6, 0, 0.1) < 1;
      h.set(s.letter, { x: early ? 1080 * run : 540 * a + 540 * b, o: early ? h.seg(5, 0.1, 0.4) * (1 - h.seg(5, 3.6, 0.4)) : h.seg(6, 0, 0.4) * (1 - h.seg(8, 0, 0.3)) });
      ap(h, s.p1, 6, 0.8, 0.6); ap(h, s.p2, 7, 0.6, 0.6);
      h.set(s.redes, { o: h.seg(8, 0.3, 0.6) });
      // old title pieces make room for the term
      h.set(s.exL, { o: h.seg(3, 0.4, 0.6), x: 0 });
      const mv = -540 + 540 * h.seg(10, 0.3, 0.8, 'inOut') + 540 * h.seg(10, 2.2, 0.8, 'inOut');
      const sweep = h.seg(9, 0, 0.1) < 1;
      h.set(s.mark, { o: h.seg(8, 1.0, 0.4), x: sweep ? 540 - 1080 * h.seg(8, 1.4, 2.6, 'inOut') : mv });
      ap(h, s.qs[0], 9, 0.7, 0.5); ap(h, s.qs[1], 10, 0.9, 0.5); ap(h, s.qs[2], 10, 2.8, 0.5);
      // B
      const shr = h.seg(12, 1.2, 1.4, 'inOut'), cut = 170 * shr;
      s.segs.forEach((g, i) => {
        ap(h, g.g, 11, 0.6 + 0.1 * i, 0.5, { from: 1, dy: 16 });
        const dx = 0, w = i === 3 ? g.w - cut : g.w;
        g.r.setAttribute('x', g.x + dx); g.r.setAttribute('width', w - 6);
        g.l.setAttribute('x', g.x + dx + w / 2 - 3);
      });
      ap(h, s.bot, 12, 0.1, 0.6, { dy: -30 }); ap(h, s.botL, 12, 0.5, 0.5);
      s.br.setAttribute('transform', `translate(0,0)`);
      on(h, s.br, 13, 0.3); ap(h, s.same, 14, 0.1, 0.6);
      // D
      ap(h, s.act, 15, 0.8, 0.8, { from: 0.96 });
      ap(h, s.term, 16, 0.1, 0.6, { dx: -20, from: 1 }); ap(h, s.def, 16, 1.4, 0.6);
      s.queue.forEach((q, k) => ap(h, q, 17, 0.2 + 0.4 * k, 0.5, { dx: -60, from: 1 }));
      on(h, s.qL, 17, 0.6); on(h, s.wk, 17, 1.7); on(h, s.wkL, 17, 1.9);
      on(h, s.back, 17, 3.1); on(h, s.backHead, 17, 3.3); on(h, s.backL, 17, 3.3);
      ap(h, s.man, 18, 0.2, 0.7, { dy: -16 });
      ap(h, s.diff, 19, 0.2, 0.5);
      h.set(s.draw, { o: h.seg(20, 0.4, 0.6) });
      ap(h, s.first, 20, 2.2, 0.6);
    }
  };

  /* the five-step connections map, shared by s04 and s05 */
  const MX = [230, 595, 960, 1325, 1690];
  const STEPS = [['Log'], ['Check', 'documents'], ['Assess', 'capacity'], ['Prepare', 'quote'], ['Approve']];
  const step = (h, x, y, lines, parent) => tile(h, x, y, 280, 140, lines, { size: 32, weight: 700, color: C.navy, lh: 40, parent });

  /* ------------------------------------------------------------------ s04 map */
  SCENES.s04 = {
    build(h) {
      const s = {};
      const A = s.A = h.group(), B = s.B = h.group(), D = s.D = h.group();
      const X = [360, 960, 1560];
      s.links = [h.dotted('M510,480 L810,480', { w: 8, parent: A }), h.dotted('M1110,480 L1410,480', { w: 8, parent: A })];
      s.steps = X.map(x => tile(h, x, 480, 300, 140, 'Step', { size: 38, weight: 700, color: C.navy, parent: A }));
      s.hand = [660, 1260].map(x => h.line(`M${x},360 L${x},600`, { w: 6, color: C.navy, parent: A }));
      s.handL = [660, 1260].map(x => text(h, 'Hand-off', x, 320, { parent: A }));
      s.clocks = [660, 1260].map(x => clock(h, x, 640, 30, A));
      s.waitL = [660, 1260].map(x => text(h, 'Wait', x, 705, { color: C.grey, size: 26, parent: A }));
      s.check = h.group(A);
      h.person(960, 310, 0.65, { parent: s.check });
      s.checkL = text(h, 'Manual check', 960, 232, { size: 26, parent: A });
      s.dbs = X.map(x => dbIcon(h, x, 790, 90, 100, A));
      s.dbL = X.map(x => text(h, 'Data source', x, 875, { size: 26, parent: A }));
      s.unk = h.group(A);
      h.el('rect', { x: 900, y: 735, width: 120, height: 112, rx: 18, fill: C.white, stroke: C.navy, 'stroke-width': 4, 'stroke-dasharray': '10 9' }, s.unk);
      text(h, '?', 960, 793, { size: 56, parent: s.unk });
      s.no = pill(h, 960, 955, 560, 64, 'Not measured, not automated', { fill: C.tint1, color: C.navy, stroke: C.blue, parent: A });
      s.work = iconDoc(h, 360, 388, 1.4, A);
      s.note = tile(h, 1240, 390, 120, 50, 'note', { size: 24, fill: C.tint1, shadow: false, parent: A });
      s.lostL = text(h, 'Information lost', 1420, 400, { color: C.grey, size: 26, parent: A });
      // B: three inputs
      s.inp = [['Documents', 'Intended process', 420], ['Interviews', 'Waiting left out', 960], ['Logs', 'Calls and emails missed', 1500]].map(([a, b, x]) => {
        const g = h.group(B);
        h.card(x, 370, 440, 190, { parent: g });
        text(h, a, x, 335, { size: 38, parent: g });
        text(h, b, x, 410, { size: 27, weight: 600, color: C.ink, parent: g });
        return g;
      });
      s.feed = [420, 960, 1500].map(x => h.dotted(`M${x},475 C${x},580 960,550 960,645`, { w: 7, parent: B }));
      s.map = h.group(B);
      h.card(960, 790, 1100, 270, { fill: C.tint1, parent: s.map });
      text(h, 'One map', 960, 700, { size: 36, parent: s.map });
      h.line('M520,825 L1400,825', { w: 6, color: C.tint3, parent: s.map });
      [520, 740, 960, 1180, 1400].forEach(x => h.circle(x, 825, 20, { fill: C.blue, parent: s.map }));
      s.case = h.group(B);
      iconDoc(h, 520, 772, 1.1, s.case);
      h.person(520, 872, 0.45, { parent: s.case });
      s.caseL = text(h, 'Walk logged cases', 960, 892, { size: 28, parent: B });
      // D: the example
      s.head = pill(h, 960, 240, 640, 66, 'New-connection requests', { size: 32, parent: D });
      s.dl = [0, 1, 2, 3].map(i => h.dotted(`M${MX[i] + 148},540 L${MX[i + 1] - 148},540`, { w: 7, parent: D }));
      s.ms = STEPS.map((t, i) => step(h, MX[i], 540, t, D));
      s.teams = ['Intake team', 'Second team', 'Engineers', 'Commercial team', 'Manager'].map((t, i) => text(h, t, MX[i], 650, { size: 27, weight: 600, color: C.grey, parent: D }));
      s.src = ['CRM', 'Documents', 'Network model', 'Price list', 'Email'].map((t, i) => {
        const g = h.group(D);
        dbIcon(h, MX[i], 760, 86, 96, g);
        text(h, t, MX[i], 843, { size: 28, parent: g });
        return g;
      });
      s.waits = [0, 1, 2, 3].map(i => clock(h, (MX[i] + MX[i + 1]) / 2, 390, 32, D));
      s.fourL = text(h, 'Four hand-offs, four waits', 960, 940, { size: 38, parent: D });
      s.req = iconDoc(h, MX[0], 420, 1.6, D);
      s.reqL = text(h, 'Request', MX[0], 345, { size: 26, parent: D });
      return s;
    },
    update(h, s) {
      phase(h, s.A, null, 9); phase(h, s.B, 9, 15); phase(h, s.D, 15, null);
      s.steps.forEach((t, i) => ap(h, t, 0, -0.1 + 0.35 * i, 0.6));
      s.links.forEach((l, i) => on(h, l, 0, 0.8 + 0.3 * i));
      s.hand.forEach((l, i) => on(h, l, 0, 2.1 + 0.2 * i)); s.handL.forEach((l, i) => on(h, l, 0, 2.1 + 0.2 * i));
      s.clocks.forEach((c, i) => ap(h, c, 0, 3.1 + 0.2 * i, 0.5)); s.waitL.forEach((l, i) => on(h, l, 0, 3.2 + 0.2 * i));
      ap(h, s.check, 1, 0.1, 0.6); on(h, s.checkL, 1, 0.4);
      s.dbs.forEach((d, i) => ap(h, d, 1, 1.5 + 0.3 * i, 0.5, { dy: 20 })); s.dbL.forEach((d, i) => on(h, d, 1, 1.6 + 0.3 * i));
      // work: to the boundary, across, then stuck at the second boundary
      const a = h.seg(2, 0.6, 2.0, 'inOut'), b = h.seg(3, 0.1, 1.3, 'inOut'), c = h.seg(4, 1.2, 1.6, 'inOut');
      h.set(s.work, { x: 300 * a + 300 * b + 265 * c, o: h.seg(2, 0.2, 0.4) });
      h.set(s.hand[0], { o: h.seg(0, 2.1, 0.5), s: 1 });
      const fall = h.seg(5, 0.3, 1.2, 'inOut');
      h.set(s.note, { o: h.seg(5, 0, 0.3) * (1 - h.seg(5, 1.3, 0.5)), y: 150 * fall });
      h.set(s.lostL, { o: h.seg(5, 0.9, 0.5) * (1 - h.seg(6, 0, 0.4)) });
      s.dbs.forEach((d, i) => {
        const p = h.seg(6, 0.2 + 0.3 * i, 0.5);
        h.set(d, { o: h.seg(1, 1.5 + 0.3 * i, 0.5) * (i === 1 ? 1 - h.seg(7, 0.4, 0.3) : 1), y: i === 1 ? -18 * p * (1 - h.seg(6, 0.9, 0.4)) : 0 });
      });
      ap(h, s.unk, 7, 0.8, 0.5);
      ap(h, s.no, 8, 0.3, 0.6, { dy: 16 });
      // B
      s.inp.forEach((g, i) => ap(h, g, 10 + i, i === 0 ? -0.2 : 0.1, 0.6, { dy: 18 }));
      s.feed.forEach((l, i) => on(h, l, 13, 0.2 + 0.25 * i));
      ap(h, s.map, 13, 0.8, 0.7);
      const w = h.seg(14, 0.6, 3.4, 'inOut');
      h.set(s.case, { x: 880 * w, o: h.seg(14, 0.1, 0.5) });
      on(h, s.caseL, 14, 0.3);
      // D
      ap(h, s.head, 15, 0.8, 0.6);
      ap(h, s.req, 16, 0.4, 0.6, { dy: -30 }); on(h, s.reqL, 16, 0.6);
      const at = [[17, 0.1], [19, 0.1], [20, 0.1], [21, 0.1], [22, 0.1]];
      at.forEach(([l, o], i) => { ap(h, s.ms[i], l, o, 0.6, { dy: 18 }); on(h, s.teams[i], l, o + 0.3); if (i > 0) on(h, s.dl[i - 1], l, o); });
      ap(h, s.src[0], 18, 0.6, 0.6, { dy: 18 });
      [[19, 1.4], [20, 1.4], [21, 2.0], [22, 1.0]].forEach(([l, o], i) => ap(h, s.src[i + 1], l, o, 0.6, { dy: 18 }));
      const mv = [[19, 0.3], [20, 0.3], [21, 0.3], [22, 0.3]].reduce((v, [l, o]) => v + h.seg(l, o, 1.2, 'inOut'), 0) * 365;
      h.set(s.req, { x: mv, o: h.seg(16, 0.4, 0.6) });
      h.set(s.reqL, { x: mv, o: h.seg(16, 0.6, 0.5) });
      s.waits.forEach((c, i) => ap(h, c, 23, 0.4 + 0.55 * i, 0.5, { from: 0.4 }));
      ap(h, s.fourL, 23, 2.2, 0.6);
    }
  };

  /* ------------------------------------------------------------------ s05 where a Skill fits */
  SCENES.s05 = {
    build(h) {
      const s = {};
      const A = s.A = h.group(), B = s.B = h.group(), K = s.K = h.group(), D = s.D = h.group();
      // A: the Skill folder
      s.folder = h.group(A);
      h.el('path', { d: 'M320,430 h130 l36,42 h174 a18,18 0 0 1 18,18 v230 a18,18 0 0 1 -18,18 h-340 a18,18 0 0 1 -18,-18 v-272 a18,18 0 0 1 18,-18 z', fill: C.tint2, stroke: C.blue, 'stroke-width': 5 }, s.folder);
      text(h, 'Skill', 490, 610, { size: 52, parent: s.folder });
      s.files = [tile(h, 960, 500, 380, 100, 'Instructions', { size: 32, parent: A }), tile(h, 960, 660, 380, 100, 'Reference files', { size: 32, parent: A })];
      s.agent = h.bot(1550, 560, 1.4, { parent: A });
      s.agentL = text(h, 'Agent', 1550, 720, { size: 34, parent: A });
      s.task = pill(h, 1550, 800, 300, 62, 'One kind of task', { fill: C.tint1, color: C.navy, stroke: C.tint3, parent: A });
      // B: one-shot test
      s.title = text(h, 'One-shot test', 960, 250, { size: 44, parent: B });
      s.bl = [h.dotted('M430,520 L600,520', { w: 8, parent: B }), h.dotted('M880,520 L1020,520', { w: 8, parent: B }), h.dotted('M1330,520 L1470,520', { w: 8, parent: B })];
      s.inT = tile(h, 260, 520, 320, 130, ['Complete', 'input'], { size: 32, color: C.navy, parent: B });
      s.run = h.group(B); h.bot(740, 510, 1.1, { parent: s.run });
      s.runL = text(h, 'Single run', 740, 640, { parent: B });
      s.outT = tile(h, 1175, 520, 300, 130, ['Finished', 'output'], { size: 32, color: C.navy, parent: B });
      s.empty = h.group(B);
      h.el('rect', { x: 1025, y: 455, width: 300, height: 130, rx: 22, fill: C.white, stroke: C.navy, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, s.empty);
      text(h, 'Nothing to review', 1175, 521, { size: 26, color: C.grey, parent: s.empty });
      s.rev = h.group(B); h.person(1610, 500, 1.1, { parent: s.rev });
      s.revL = text(h, 'Person reviews', 1610, 640, { parent: B });
      s.pkt = iconDoc(h, 430, 440, 1.4, B);
      s.stop = h.badge(830, 420, 'stop', 32); B.appendChild(s.stop);
      s.why = [['Approval', 420], ['Missing document', 800], ['Another team', 1180]].map(([t, x]) =>
        pill(h, x, 820, 340, 70, t, { fill: C.white, color: C.navy, stroke: C.red, size: 30, parent: B }));
      // K: fixed rules
      s.kT = text(h, 'Fixed rules stay as code', 960, 300, { size: 44, parent: K });
      s.sysA = tile(h, 380, 560, 340, 220, 'System A', { size: 32, color: C.navy, dy: -70, parent: K });
      s.sysB = tile(h, 1540, 560, 340, 220, 'System B', { size: 32, color: C.navy, dy: -70, parent: K });
      s.kl = h.dotted('M560,590 L1360,590', { w: 8, parent: K });
      s.code = pill(h, 960, 730, 380, 70, 'Ordinary code', { size: 32, parent: K });
      s.same = text(h, 'Same way every time', 960, 850, { parent: K });
      s.got = tile(h, 1540, 600, 220, 60, 'fields', { size: 26, fill: C.tint1, shadow: false, parent: K });
      s.fields = tile(h, 380, 600, 220, 60, 'fields', { size: 26, fill: C.tint1, shadow: false, parent: K });
      // D: the map
      s.dl = [0, 1, 2, 3].map(i => h.dotted(`M${MX[i] + 148},460 L${MX[i + 1] - 148},460`, { w: 7, parent: D }));
      s.ms = [['Log'], ['Check', 'documents'], ['Assess', 'capacity'], ['Draft', 'quote'], ['Approve']].map((t, i) => step(h, MX[i], 460, t, D));
      s.hl = [1, 3].map(i => ring(h, MX[i], 460, 296, 156, { parent: D, sw: 8, color: C.navy }));
      s.ok = [1, 3].map(i => { const b = h.badge(MX[i] + 138, 390, 'ok', 28); D.appendChild(b); return b; });
      s.ins = [['Application', 440], ['Checklist', 750]].map(([t, x]) => tile(h, x, 250, 270, 80, t, { size: 30, fill: C.tint1, parent: D }));
      s.il = [h.dotted('M440,295 L555,385', { w: 6, parent: D }), h.dotted('M750,295 L640,385', { w: 6, parent: D })];
      s.rv = h.group(D); h.person(MX[1], 640, 0.7, { parent: s.rv });
      s.rvL = text(h, 'Reviews result', MX[1], 735, { size: 28, parent: D });
      s.res = tile(h, MX[2], 290, 260, 70, 'Capacity result', { size: 26, fill: C.tint1, parent: D });
      s.chase = tile(h, 960, 750, 380, 110, ['Chase missing', 'site plan'], { size: 28, color: C.navy, lh: 38, parent: D });
      s.cx = h.badge(1148, 698, 'stop', 28); D.appendChild(s.cx);
      s.cl = h.dotted('M660,535 C700,700 720,750 765,750', { w: 6, parent: D });
      s.waitL = text(h, 'Needs a wait', 960, 850, { parent: D });
      s.mx = h.badge(MX[4] + 105, 390, 'stop', 28); D.appendChild(s.mx);
      s.mgr = text(h, 'Manager approves', MX[4], 570, { size: 26, parent: D });
      s.short = tile(h, 1010, 960, 520, 84, 'Would it be shorter?', { size: 32, color: C.navy, fill: C.tint1, parent: D });
      s.meas = pill(h, 1510, 960, 340, 70, 'Measure first', { size: 30, parent: D });
      s.clk = clock(h, 690, 958, 34, D);
      s.marker = h.circle(MX[0], 355, 16, { fill: C.navy, parent: D });
      return s;
    },
    update(h, s) {
      phase(h, s.A, null, 3); phase(h, s.B, 3, 9); phase(h, s.K, 9, 12); phase(h, s.D, 12, null);
      ap(h, s.folder, 0, 1.0, 0.7);
      s.files.forEach((f, i) => ap(h, f, 1, 0.2 + 1.0 * i, 0.7, { dx: -260 * 0.4 }));
      s.files.forEach((f, i) => { const p = h.seg(1, 0.2 + 1.0 * i, 0.9, 'inOut'); h.set(f, { o: p, x: -140 * (1 - p) }); });
      ap(h, s.agent, 2, -0.1, 0.6); ap(h, s.agentL, 2, 0.2, 0.5); ap(h, s.task, 2, 1.4, 0.5);
      const fl = h.seg(2, 0.5, 1.2, 'inOut');
      h.set(s.folder, { o: h.seg(0, 1.0, 0.7), x: 90 * fl });
      // B
      ap(h, s.title, 3, 0.7, 0.5);
      ap(h, s.run, 3, 1.4, 0.6); ap(h, s.runL, 3, 1.7, 0.5);
      ap(h, s.inT, 4, 0.1, 0.6); on(h, s.bl[0], 4, 0.6);
      on(h, s.bl[1], 5, 0.1); on(h, s.bl[2], 5, 1.6);
      h.set(s.outT, { o: h.seg(5, 0.3, 0.5) * (1 - h.seg(8, 0.2, 0.3)) });
      ap(h, s.empty, 8, 0.6, 0.5);
      ap(h, s.rev, 5, 1.8, 0.5); ap(h, s.revL, 5, 2.0, 0.5);
      const p1 = h.seg(4, 1.2, 1.6, 'inOut'), p2 = h.seg(5, 1.0, 1.6, 'inOut');
      h.set(s.pkt, { x: 310 * p1 + 870 * p2 * 1, o: h.seg(4, 0.9, 0.4) * (1 - h.seg(5, 2.6, 0.4)) });
      ap(h, s.stop, 6, 1.0, 0.5, { from: 0.4 });
      ap(h, s.why[0], 6, 2.2, 0.5, { dy: 16 }); ap(h, s.why[1], 7, 0.1, 0.5, { dy: 16 }); ap(h, s.why[2], 7, 1.4, 0.5, { dy: 16 });
      // K
      ap(h, s.kT, 9, 0.7, 0.5); ap(h, s.sysA, 9, 0.9, 0.5); ap(h, s.sysB, 9, 1.1, 0.5); on(h, s.kl, 9, 1.3);
      const again = h.seg(11, 0.35, 0.2) >= 1;
      const m = again ? h.seg(11, 0.6, 1.6, 'inOut') : h.seg(10, 0.5, 1.5, 'inOut');
      h.set(s.fields, { x: 1160 * m, o: (again ? 1 : h.seg(10, 0.1, 0.4) * (1 - h.seg(11, 0, 0.3))) * (1 - clamp((m - 0.85) / 0.12)) });
      ap(h, s.code, 11, 0.1, 0.5); h.set(s.got, { o: again ? h.seg(11, 2.2, 0.3) : h.seg(10, 2.0, 0.3) * (1 - h.seg(11, 0, 0.3)) }); ap(h, s.same, 11, 2.4, 0.5);
      // D
      s.ms.forEach((t, i) => ap(h, t, 12, 0.6 + 0.12 * i, 0.5));
      s.dl.forEach(l => on(h, l, 12, 1.0));
      const to1 = h.seg(12, 1.3, 1.2, 'inOut'), to3 = h.seg(16, 0, 1.2, 'inOut'), to4 = h.seg(19, 2.4, 0.9, 'inOut');
      h.set(s.marker, { x: (MX[1] - MX[0]) * to1 + (MX[3] - MX[1]) * to3 + (MX[4] - MX[3]) * to4, y: -10, o: h.seg(12, 1.0, 0.4) * (1 - h.seg(20, 0, 0.4)) });
      [[12, 2.6], [16, 1.2]].forEach(([l, o], i) => {
        h.set(s.hl[i], { o: h.seg(l, o, 0.4) });
        ap(h, s.ok[i], l, o + 0.2, 0.5, { from: 0.4 });
      });
      s.ins.forEach((t, i) => h.set(t, { o: h.seg(13, 0.3 + 0.8 * i, 0.5) * (1 - h.seg(18, 0, 0.4)) }));
      s.il.forEach((l, i) => h.set(l, { o: h.seg(14, 0.2 + 0.3 * i, 0.5) * (1 - h.seg(18, 0, 0.4)) }));
      ap(h, s.rv, 15, 0.4, 0.6); on(h, s.rvL, 15, 0.8);
      const r = h.seg(17, 0.7, 1.4, 'inOut');
      h.set(s.res, { x: (MX[3] - MX[2]) * r, o: h.seg(17, 0.2, 0.4) * (1 - h.seg(18, 0, 0.4)) });
      ap(h, s.chase, 18, 0.5, 0.6); on(h, s.cl, 18, 0.7); ap(h, s.cx, 18, 2.2, 0.5, { from: 0.4 });
      ap(h, s.waitL, 19, 0.2, 0.5);
      ap(h, s.mgr, 19, 2.6, 0.5); ap(h, s.mx, 19, 3.2, 0.5, { from: 0.4 });
      ap(h, s.short, 21, 0.4, 0.6, { dy: 16 });
      ap(h, s.clk, 22, 0.1, 0.5); ap(h, s.meas, 22, 0.7, 0.5);
    }
  };

  /* request timeline in working hours: touch, wait, touch, ... */
  const SEG = [['t', 1 / 6], ['w', 8], ['t', 0.5], ['w', 24], ['t', 1], ['w', 32], ['t', 2 / 3], ['w', 16], ['t', 1 / 6]];

  /* ------------------------------------------------------------------ s06 baseline */
  SCENES.s06 = {
    build(h) {
      const s = {};
      const A = s.A = h.group(), B = s.B = h.group(), D = s.D = h.group();
      s.term = text(h, 'Baseline', 960, 320, { size: 76, parent: A });
      s.def = text(h, 'Measured before any change', 960, 420, { color: C.ink, size: 36, parent: A });
      s.three = [['Time', 500], ['Cost', 960], ['Errors', 1420]].map(([t, x]) => tile(h, x, 640, 360, 160, t, { size: 46, weight: 700, color: C.navy, parent: A }));
      // B: the bar, to scale
      const X0 = 140, K = 1640 / 82.5;
      s.ends = [text(h, 'Request arrives', X0, 330, { anchor: 'start', size: 28, parent: B }), text(h, 'Finished', 1780, 330, { anchor: 'end', size: 28, parent: B })];
      s.br = h.group(B);
      h.line(`M${X0},400 L${X0},375 L1780,375 L1780,400`, { w: 5, color: C.navy, parent: s.br });
      s.leadL = text(h, 'Lead time', 960, 335, { size: 40, parent: B });
      s.run = h.circle(X0, 375, 16, { fill: C.navy, parent: B });
      let x = X0; s.waits = []; s.works = [];
      SEG.forEach(([k, hrs]) => {
        const w = hrs * K;
        if (k === 'w') { const r = box(h, x, 420, w, 100, C.tint2, { r: 6, parent: B }); s.waits.push({ r, cx: x + w / 2, w }); }
        else s.works.push({ x, w: Math.max(w, 4) });
        x += w;
      });
      s.work = s.works.map(o => box(h, o.x, 420, o.w, 100, C.navy, { r: 2, parent: B }));
      s.strip = box(h, 140, 420, 50, 100, C.navy, { r: 6, parent: B });
      s.hl = s.waits.map(o => ring(h, o.cx, 470, o.w - 6, 100, { r: 8, parent: B }));
      s.days = s.waits.map((o, i) => text(h, ['1 day', '3 days', '4 days', '2 days'][i], o.cx, 470, { size: 32, parent: B }));
      s.walk = ring(h, s.waits[0].cx, 470, 120, 112, { r: 10, color: C.navy, parent: B });
      s.pick = h.circle(s.waits[2].cx - 280, 545, 16, { fill: C.navy, parent: B });
      s.tp = h.dotted('M160,540 L160,620', { w: 6, color: C.navy, parent: B });
      s.tL = text(h, 'Touch time', 215, 655, { anchor: 'start', size: 34, parent: B });
      s.tV = text(h, '150 minutes', 215, 700, { anchor: 'start', size: 34, color: C.ink, parent: B });
      s.wL = text(h, 'Waiting time', 960, 575, { size: 34, parent: B });
      s.wV = text(h, '80 hours', 960, 622, { size: 34, color: C.ink, parent: B });
      s.rem = [tile(h, 340, 800, 400, 90, 'Better tools', { size: 32, fill: C.tint1, color: C.navy, parent: B }),
        tile(h, 1160, 800, 520, 90, 'Next person starts sooner', { size: 30, fill: C.tint1, color: C.navy, parent: B })];
      s.total = tile(h, 620, 812, 640, 140, ['Lead time', '82.5 working hours'], { size: 36, color: C.navy, lh: 50, parent: B });
      s.pct = h.label('3%', 1340, 760, { size: 110, weight: 700, color: C.navy, parent: B });
      s.pctL = text(h, 'of it is work', 1340, 850, { color: C.ink, parent: B });
      s.cost = pill(h, 560, 955, 560, 70, 'Cost: staff hours per request', { fill: C.blue, parent: B });
      s.err = pill(h, 1340, 955, 560, 70, 'Errors: share sent back', { fill: C.blue, parent: B });
      s.ill = text(h, 'Illustrative figures', 1780, 240, { anchor: 'end', size: 26, color: C.grey, weight: 600, parent: B });
      // D: many requests
      s.axis = h.line('M260,720 L1760,720', { w: 6, color: C.tint3, parent: D });
      s.axL = text(h, 'Lead time of each finished request', 1760, 768, { anchor: 'end', size: 28, color: C.grey, weight: 600, parent: D });
      const pts = [[360, 0], [420, 0], [470, 0], [470, 1], [520, 0], [520, 1], [570, 0], [570, 1], [570, 2], [620, 0], [620, 1], [670, 0], [670, 1], [730, 0], [810, 0], [900, 0], [1010, 0], [1180, 0], [1600, 0], [1700, 0]];
      s.dots = pts.map(([px, k]) => h.circle(px, 680 - 52 * k, 21, { fill: C.blue, parent: D }));
      const mark = (x, t, y) => { const g = h.group(D); h.line(`M${x},${y + 30} L${x},715`, { w: 5, color: C.navy, parent: g }); text(h, t, x, y, { parent: g }); return g; };
      s.med = mark(595, 'Median', 450);
      s.p90 = mark(1180, '90th percentile', 450);
      s.avg = h.group(D);
      h.el('path', { d: 'M595,728 L575,764 L615,764 Z', fill: C.grey }, s.avg);
      text(h, 'Average', 595, 788, { size: 28, color: C.grey, parent: s.avg });
      s.openT = text(h, 'Open requests', 260, 870, { anchor: 'start', parent: D });
      s.open = [0, 1, 2].map(i => box(h, 540, 855 + 44 * i, 0, 26, C.tint3, { r: 13, parent: D }));
      s.openRing = ring(h, 1010, 920, 1580, 194, { parent: D });
      s.missL = text(h, 'Missed by finished figures', 1760, 991, { anchor: 'end', size: 30, parent: D });
      s.manyT = text(h, 'Many requests', 260, 270, { anchor: 'start', size: 44, parent: D });
      return s;
    },
    update(h, s) {
      phase(h, s.A, null, 2); phase(h, s.B, 2, 20); phase(h, s.D, 20, null);
      ap(h, s.term, 0, -0.2, 0.6); ap(h, s.def, 0, 1.0, 0.6);
      s.three.forEach((t, i) => ap(h, t, 1, 1.8 + 0.6 * i, 0.5, { dy: 20 }));
      // bar
      s.waits.forEach((o, i) => { const p = h.seg(2, 0.6 + 0.12 * i, 0.5); h.set(o.r, { o: p }); });
      s.work.forEach(r => on(h, r, 2, 1.0));
      on(h, s.br, 3, 0.2); on(h, s.leadL, 3, 0.2); on(h, s.ends[0], 3, 1.2); on(h, s.ends[1], 4, 0.3);
      const rp = 0.6 * h.seg(3, 0.8, 2.4, 'linear') + 0.4 * h.seg(4, 0, 1.4, 'out');
      h.set(s.run, { x: 1640 * rp, o: h.seg(3, 0.4, 0.4) * (1 - h.seg(5, 0, 0.4)) });
      // touch time: the slivers light, then gather into one strip
      const gather = h.seg(12, 1.0, 1.8, 'inOut');
      s.work.forEach(r => h.set(r, { o: h.seg(2, 1.0, 0.5) }));
      h.set(s.strip, { y: 210 * gather, o: h.seg(12, 0.8, 0.3) });
      const wk = [1, 2, 3].reduce((v, i) => v + h.seg(7, 0.2 + 1.0 * i, 0.7, 'inOut') * (s.waits[i].cx - s.waits[i - 1].cx), 0);
      h.set(s.walk, { x: wk, o: h.seg(7, 0.2, 0.4) * (1 - h.seg(8, 0, 0.3)) });
      const pk = h.seg(10, 0.2, 1.4, 'inOut');
      h.set(s.pick, { x: 560 * pk, o: h.seg(10, 0, 0.3) * (1 - h.seg(11, 0, 0.3)) });
      on(h, s.tp, 5, 0.4); h.set(s.tp, { o: h.seg(5, 0.4, 0.5) * (1 - h.seg(12, 0.6, 0.4)) });
      on(h, s.tL, 5, 0.4);
      ap(h, s.wL, 6, 0.2, 0.5); ap(h, s.wV, 15, 0.8, 0.5);
      ap(h, s.tV, 12, 2.4, 0.5);
      s.rem.forEach((t, i) => h.set(t, { o: h.seg(i === 0 ? 8 : 9, 0.3, 0.5) * (1 - h.seg(11, 0, 0.4)), y: 16 * (1 - h.seg(i === 0 ? 8 : 9, 0.3, 0.5)) }));
      s.hl.forEach((r, i) => h.set(r, { o: h.seg(13, 0.5 + 0.3 * i, 0.4) * (1 - h.seg(15, 0.5, 0.4)) }));
      s.days.forEach((d, i) => ap(h, d, 14, 0.2 + 0.6 * i, 0.4, { from: 0.6 }));
      ap(h, s.total, 16, 0.3, 0.6, { dy: 18 });
      const pc = h.seg(17, 0.4, 1.2, 'out');
      s.pct.textContent = Math.round(3 * pc) + '%';
      h.set(s.pct, { o: h.seg(17, 0.3, 0.4) }); on(h, s.pctL, 17, 0.8);
      ap(h, s.cost, 18, 0.4, 0.6, { dy: 16 }); ap(h, s.err, 19, 0.4, 0.6, { dy: 16 });
      on(h, s.ill, 11, 0.2);
      // many requests
      on(h, s.manyT, 20, 0.6); on(h, s.axis, 20, 0.6); on(h, s.axL, 20, 0.8);
      s.dots.forEach((d, i) => {
        ap(h, d, 20, 0.7 + 0.08 * i, 0.4, { dy: -40 });
        d.setAttribute('fill', i >= 18 && h.seg(22, 0.4, 0.2) > 0.5 ? C.navy : C.blue);
      });
      ap(h, s.med, 21, 0.3, 0.6, { from: 1, dy: -20 }); ap(h, s.p90, 21, 2.0, 0.6, { from: 1, dy: -20 });
      h.set(s.avg, { o: h.seg(22, 0.2, 0.4), x: 260 * h.seg(22, 1.0, 1.8, 'inOut') });
      on(h, s.openT, 23, 0.3);
      s.open.forEach((r, i) => {
        r.setAttribute('width', [520, 760, 960][i] * h.seg(23, 0.4 + 0.9 * i, 0.8, 'out') + [160, 200, 240][i] * h.seg(24, 0.2 + 1.1 * i, 1.0, 'inOut'));
        on(h, r, 23, 0.4 + 0.9 * i);
      });
      on(h, s.openRing, 25, 0.3); ap(h, s.missL, 25, 1.0, 0.5);
    }
  };

  /* ------------------------------------------------------------------ s07 faster reading */
  SCENES.s07 = {
    build(h) {
      const s = {};
      const X0 = 440, K = 1180 / 82.5;
      const bar = (y, label) => {
        const g = h.group();
        const t = text(h, label, 100, y, { anchor: 'start', size: 32, parent: g });
        const segs = SEG.map(([k, hrs]) => ({ k, hrs, r: box(h, X0, y - 36, 0, 72, k === 'w' ? C.tint2 : C.navy, { r: 3, parent: g }) }));
        const tail = h.group(g); segs.slice(6).forEach(o => tail.appendChild(o.r));
        return { g, segs, y, tail };
      };
      const lay = (b, hours) => { let x = X0; b.segs.forEach((o, i) => { const w = Math.max(hours[i] * K, o.k === 't' ? 3 : 0); o.r.setAttribute('x', x); o.r.setAttribute('width', Math.max(0, w - 1)); x += hours[i] * K; }); return x; };
      s.lay = lay;
      s.b1 = bar(300, 'Today'); s.b2 = bar(480, 'Faster check'); s.b3 = bar(800, 'Shorter wait');
      lay(s.b1, SEG.map(a => a[1])); lay(s.b2, SEG.map(a => a[1])); lay(s.b3, SEG.map(a => a[1]));
      s.v1 = text(h, '82.5 hours', 1650, 300, { anchor: 'start', size: 30 });
      s.v2 = text(h, '82.25 hours', 1650, 480, { anchor: 'start', size: 30 });
      s.v3 = h.label('', 1650, 800, { anchor: 'start', size: 30, weight: 700, color: C.navy });
      s.waitL = text(h, 'Mostly waiting', 1030, 225, { size: 32 });
      s.hl = [];
      let x = X0;
      SEG.forEach(([k, hrs]) => { const w = hrs * K; if (k === 'w') s.hl.push(ring(h, x + w / 2, 300, w - 6, 76, { r: 6 })); x += w; });
      // zoom on the document check
      s.zoom = h.group();
      h.dotted(`M${X0 + (8 + 1 / 6 + 0.25) * K},520 L690,585`, { w: 5, parent: s.zoom });
      text(h, 'Document check', 440, 620, { anchor: 'start', size: 28, parent: s.zoom });
      s.zbar = box(h, 710, 598, 360, 44, C.blue, { parent: s.zoom });
      s.zL = h.label('30 minutes', 1095, 620, { anchor: 'start', size: 30, weight: 700, color: C.ink, parent: s.zoom });
      s.spare = box(h, 894, 598, 80, 44, C.tint3, { r: 8 });
      s.saved15 = pill(h, 1500, 620, 360, 64, '15 minutes saved', { fill: C.tint1, color: C.navy, stroke: C.blue });
      s.same = text(h, 'Applicant sees no change', 1780, 545, { anchor: 'end', size: 28, color: C.grey });
      s.wL = text(h, '4-day wait', X0 + (8 + 24 + 1 + 0.7 + 16) * K, 725, { size: 30 });
      s.gap = h.group();
      const newEnd = X0 + (82.5 - 24) * K, oldEnd = X0 + 82.5 * K;
      h.el('rect', { x: newEnd + 4, y: 764, width: oldEnd - newEnd - 4, height: 72, rx: 6, fill: C.white, stroke: C.green, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, s.gap);
      s.saved3 = text(h, 'Three days saved', (newEnd + oldEnd) / 2, 885, { size: 34 });
      s.share = text(h, 'Close to 30% of lead time', (newEnd + oldEnd) / 2, 935, { size: 28, color: C.ink });
      s.hands = text(h, 'No one works faster', 440, 885, { anchor: 'start', size: 30, color: C.grey });
      s.free = pill(h, 1500, 690, 360, 62, 'Frees staff time', { fill: C.blue });
      s.endLine = h.line(`M${X0 + 82.5 * K},342 L${X0 + 82.5 * K},438`, { w: 7, color: C.navy });
      s.queue = pill(h, 960, 990, 440, 58, 'Queues set the pace', { size: 30 });
      s.ill = text(h, 'Illustrative figures', 1780, 215, { anchor: 'end', size: 26, color: C.grey, weight: 600 });
      return s;
    },
    update(h, s) {
      ap(h, s.b1.g, 0, -0.2, 0.7, { from: 1, dy: 16 }); ap(h, s.v1, 0, 0.6, 0.5); on(h, s.ill, 0, 0.3);
      s.hl.forEach((r, i) => h.set(r, { o: h.seg(1, 0.8 + 0.3 * i, 0.4) * (1 - h.seg(2, 0, 0.4)) + h.seg(13, 0.2 + 0.3 * i, 0.4) }));
      h.set(s.waitL, { o: h.seg(1, 1.4, 0.5) });
      ap(h, s.b2.g, 2, 0.1, 0.6, { from: 1, dy: -16 }); ap(h, s.zoom, 2, 0.8, 0.6, { from: 1, dy: -12 });
      const half = h.seg(3, 0.3, 1.2, 'inOut');
      s.zbar.setAttribute('width', 360 - 180 * half);
      s.zL.textContent = half > 0.5 ? '15 minutes' : '30 minutes';
      s.b2.segs[2].r.setAttribute('width', Math.max(3, (0.5 - 0.25 * half) * 1180 / 82.5));
            ap(h, s.v2, 4, 0.8, 0.5);
      ap(h, s.b3.g, 6, 0.1, 0.6, { from: 1, dy: 16 });
      h.set(s.wL, { o: h.seg(6, 0.8, 0.4) * (1 - h.seg(7, 0, 0.3)) });
      const cut = h.seg(6, 2.4, 1.8, 'inOut');
      s.b3.segs[5].r.setAttribute('width', (32 - 24 * cut) * 1180 / 82.5 - 1);
      h.set(s.b3.tail, { x: -24 * cut * 1180 / 82.5 });
      s.v3.textContent = (cut > 0.5 ? '58.5' : '82.5') + ' hours';
      h.set(s.v3, { o: h.seg(6, 1.0, 0.4) });
      ap(h, s.gap, 7, 0.1, 0.6, { from: 1 }); ap(h, s.saved3, 7, 0.4, 0.5); ap(h, s.share, 8, 0.3, 0.5);
      ap(h, s.hands, 9, 0.3, 0.5);
      h.set(s.b2.g, { o: h.seg(2, 0.1, 0.6) });
      h.set(s.saved15, { o: h.seg(3, 1.6, 0.5) });
      const down = h.seg(10, 0.6, 0.8, 'inOut'), across = h.seg(10, 1.5, 1.4, 'inOut');
      h.set(s.spare, { x: 370 * across, y: 70 * down, o: h.seg(10, 0.2, 0.3) * (1 - h.seg(11, 0, 0.3)) });
      ap(h, s.free, 11, 0.3, 0.6, { dx: -30 });
      h.set(s.same, { o: h.seg(5, 0.4, 0.5) });
      const el = h.seg(12, 0.3, 1.6, 'inOut');
      h.draw(s.endLine, el); h.set(s.endLine, { o: el > 0.001 ? 1 : 0 });
      ap(h, s.queue, 14, 0.4, 0.6);
    }
  };

  /* ------------------------------------------------------------------ s08 complaint to target */
  SCENES.s08 = {
    build(h) {
      const s = {};
      const A = s.A = h.group(), B = s.B = h.group();
      const X = [380, 960, 1540];
      s.comp = tile(h, 960, 260, 520, 90, 'A vague complaint', { size: 34, color: C.navy, fill: C.tint1, parent: A });
      s.slots = X.map(x => { const g = h.group(A); h.el('rect', { x: x - 260, y: 420, width: 520, height: 260, rx: 24, fill: C.white, stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '14 12' }, g); return g; });
      s.al = X.map(x => h.dotted(`M960,310 C960,370 ${x},350 ${x},415`, { w: 6, parent: A }));
      s.parts = [['What we measure'], ['Baseline:', 'value today'], ['Target KPI:', 'value and date']].map((t, i) =>
        tile(h, X[i], 550, 520, 260, t, { size: 40, weight: 700, color: C.navy, lh: 56, parent: A }));
      s.rings = X.map(x => ring(h, x, 550, 520, 260, { parent: A }));
      s.p1 = h.person(270, 800, 0.75, { parent: A }); s.p2 = h.person(490, 800, 0.75, { parent: A, color: C.navy });
      s.neq = text(h, '≠', 380, 800, { size: 60, parent: A });
      s.risk = [['Judged differently', 380], ['No proof of gain', 960], ['No missed target', 1540]].map(([t, x]) =>
        pill(h, x, 930, 420, 70, t, { fill: C.tint1, color: C.navy, stroke: C.blue, size: 30, parent: A }));
      // B
      s.heads = [['Client complaint', 440], ['Today', 1060], ['Target and date', 1550]].map(([t, x]) => text(h, t, x, 245, { size: 30, color: C.grey, parent: B }));
      s.ill = text(h, 'Illustrative figures', 960, 995, { size: 26, color: C.grey, weight: 600, parent: B });
      s.rows = [
        ['Expense approvals', '“Take forever”', '5 days', 5, 2, v => v + ' days', 'by quarter end'],
        ['Invoices', '“Full of mistakes”', '8 in 100', 8, 2, v => v + ' in 100', 'within six months'],
        ['Supplier onboarding', '“Too expensive”', '6 staff hours', 6, 3, v => v + ' hours', 'by year end']
      ].map((r, i) => {
        const y = 385 + 225 * i;
        const comp = h.group(B);
        h.card(440, y, 640, 170, { parent: comp });
        text(h, r[0], 440, y - 30, { size: 34, parent: comp });
        text(h, r[1], 440, y + 34, { size: 32, weight: 600, color: C.ink, parent: comp });
        const today = tile(h, 1060, y, 340, 170, r[2], { size: 40, weight: 700, color: C.navy, parent: B });
        const arr = h.dotted(`M1240,${y} L1340,${y}`, { w: 8, color: C.blue, parent: B });
        const tg = h.group(B);
        h.card(1550, y, 400, 170, { fill: C.tint1, stroke: C.blue, sw: 3, parent: tg });
        const bar = box(h, 1400, y + 2, 300, 14, C.blue, { r: 7, parent: tg });
        const val = h.label(r[5](r[3]), 1550, y - 36, { size: 46, weight: 700, color: C.navy, parent: tg });
        const when = text(h, r[6], 1550, y + 42, { size: 28, weight: 600, color: C.ink, parent: tg });
        const ok = h.badge(1760, y - 70, 'ok', 26); B.appendChild(ok);
        const rg = ring(h, 935, y, 1680, 190, { parent: B, sw: 4 });
        const dot = h.circle(1240, y, 14, { fill: C.navy, parent: B });
        return { comp, today, arr, tg, val, when, ok, rg, r, bar, dot };
      });
      return s;
    },
    update(h, s) {
      phase(h, s.A, null, 11); phase(h, s.B, 11, null);
      ap(h, s.comp, 0, -0.1, 0.6);
      const sink = h.seg(1, 0.4, 1.8, 'inOut');
      h.set(s.comp, { o: h.seg(0, -0.1, 0.6), y: 40 * sink * (1 - h.seg(2, 0, 1.0, 'inOut')) });
      s.al.forEach((l, i) => on(h, l, 2, 0.4 + 0.3 * i));
      s.slots.forEach((g, i) => ap(h, g, 2, 0.1 + 0.3 * i, 0.5));
      [[3, 0.3], [4, 0.6], [5, 0.6]].forEach(([l, o], i) => ap(h, s.parts[i], l, o, 0.6, { dy: -30 }));
      s.rings.forEach((r, i) => {
        const all = h.seg(7, 0.2 + 0.2 * i, 0.4) * (1 - h.seg(8, 0, 0.3));
        const one = h.seg(8 + i, 0.2, 0.4) * (i < 2 ? 1 - h.seg(9 + i, 0, 0.3) : 1);
        h.set(r, { o: all + one });
      });
      h.set(s.parts[2], { o: h.seg(5, 0.6, 0.6), s: 1 + 0.05 * h.seg(6, 0.6, 0.5) * (1 - h.seg(6, 1.6, 0.5)) });
      [s.p1, s.p2].forEach(p => h.set(p, { o: h.seg(8, 0.8, 0.5) * (1 - h.seg(9, 0, 0.4)) }));
      h.set(s.neq, { o: h.seg(8, 1.6, 0.4) * (1 - h.seg(9, 0, 0.4)) });
      s.risk.forEach((p, i) => ap(h, p, 8 + i, i === 0 ? 2.2 : 0.8, 0.5, { dy: 16 }));
      // B
      s.heads.forEach((t, i) => on(h, t, 11, 0.7 + 0.5 * i));
      ap(h, s.ill, 12, 0.3, 0.5);
      s.rows.forEach((w, i) => {
        const L = 13 + 3 * i;
        ap(h, w.comp, L, 0.1, 0.6, { dx: -30, from: 1 });
        ap(h, w.today, L + 1, 0.3, 0.6);
        on(h, w.arr, L + 2, 0.1);
        ap(h, w.tg, L + 2, 0.3, 0.5);
        const p = h.seg(L + 2, 1.1, 2.0, 'inOut');
        w.bar.setAttribute('width', 300 * lerp(1, w.r[4] / w.r[3], p));
        const go = h.seg(L + 2, 0.1, 0.9, 'inOut');
        h.set(w.dot, { x: 100 * go, o: h.seg(L + 2, 0.1, 0.2) * (1 - clamp((go - 0.85) / 0.15)) });
        w.val.textContent = w.r[5](Math.round(lerp(w.r[3], w.r[4], p)));
        h.set(w.when, { o: h.seg(L + 2, 2.6, 0.5) });
        ap(h, w.ok, 22, 0.3 + 0.5 * i, 0.5, { from: 0.4 });
        h.set(w.rg, { o: h.seg(23, 0.3 + 0.2 * i, 0.5) });
      });
    }
  };

  /* ------------------------------------------------------------------ s09 problem statement */
  SCENES.s09 = {
    build(h) {
      const s = {};
      s.page = h.group();
      h.card(690, 605, 1180, 790, { r: 24, parent: s.page });
      s.title = text(h, 'Problem statement', 160, 262, { anchor: 'start', size: 40 });
      s.for = text(h, 'Connection requests', 1220, 262, { anchor: 'end', size: 28, color: C.grey });
      const Y = [350, 475, 600, 725, 865];
      s.heads = ['What is wrong', 'How big', 'Target', 'Guardrail', 'Sign-off'].map((t, i) => text(h, t, 160, Y[i] - 26, { anchor: 'start', size: 28, color: C.blue }));
      s.blank = Y.map((y, i) => box(h, 160, y + 10, i === 4 ? 560 : 1000, 20, C.tint2, { r: 10 }));
      const line = (t, y) => text(h, t, 160, y + 22, { anchor: 'start', size: 33, weight: 600, color: C.ink });
      s.l1 = line('Applicants wait too long for a connection quote.', Y[0]);
      s.l2a = line('A request takes just over 10 working days,', Y[1]);
      s.l2b = text(h, 'about 3% of it work.', 885, Y[1] + 22, { anchor: 'start', size: 33, weight: 600, color: C.ink });
      s.l3 = line('Under 8 working days by the end of the quarter.', Y[2]);
      s.l4 = line('The share of requests sent back does not rise.', Y[3]);
      s.sigL = h.line('M160,915 L700,915', { w: 3, color: C.tint3 });
      s.sig = h.line('M190,898 C230,830 250,930 290,885 C320,850 330,915 370,890 C410,865 420,900 470,882 C500,872 530,895 560,876', { w: 5, color: C.navy });
      s.date = text(h, 'Signed and dated', 750, 898, { anchor: 'start', size: 28 });
      s.hl = Y.map(y => ring(h, 690, y, 1130, 104, { r: 16, sw: 4 }));
      // right column
      s.guard = h.group();
      h.card(1580, 410, 460, 320, { parent: s.guard });
      text(h, 'Speed', 1470, 520, { size: 28, parent: s.guard });
      text(h, 'Quality', 1690, 520, { size: 28, parent: s.guard });
      s.speed = box(h, 1430, 420, 80, 60, C.blue, { parent: s.guard });
      s.qual = box(h, 1650, 300, 80, 180, C.navy, { parent: s.guard });
      s.spon = h.group(); h.person(1580, 380, 1.3, { parent: s.spon });
      s.sponL = text(h, 'Sponsor', 1580, 530, { size: 36 });
      s.acc = text(h, 'Accountable for the result', 1580, 580, { size: 26, color: C.ink, weight: 600 });
      s.build = tile(h, 1580, 750, 400, 90, 'Build starts after', { size: 30, color: C.navy, fill: C.tint1 });
      s.succ = h.group();
      h.line('M1400,930 L1760,930', { w: 8, color: C.tint3, parent: s.succ });
      s.flag = h.group();
      h.line('M1480,930 L1480,850', { w: 6, color: C.navy, parent: s.flag });
      h.el('path', { d: 'M1480,850 L1570,872 L1480,896 Z', fill: C.blue }, s.flag);
      s.succL = text(h, 'What counts as success', 1580, 975, { size: 26 });
      s.sol = tile(h, 1580, 520, 460, 120, ['Solution', 'not chosen yet'], { size: 32, color: C.navy, lh: 42 });
      s.q = tile(h, 1580, 730, 460, 120, ['Shorten a queue', 'first'], { size: 32, color: C.navy, lh: 42, fill: C.tint1, stroke: C.blue });
      s.ql = h.dotted('M1580,590 L1580,665', { w: 7 });
      s.ill = text(h, 'Illustrative figures', 1780, 215, { anchor: 'end', size: 26, color: C.grey, weight: 600 });
      return s;
    },
    update(h, s) {
      ap(h, s.page, 0, -0.1, 0.7, { from: 0.96 });
      ap(h, s.title, 1, 0.3, 0.5);
      const hd = [[1, 2.0], [2, 0.2], [2, 1.6], [3, 1.0], [6, 0.5]];
      hd.forEach(([l, o], i) => {
        ap(h, s.heads[i], l, o, 0.5, { dx: -16, from: 1 });
        const fill = [13, 14, 16, 17, 18][i];
        h.set(s.blank[i], { o: h.seg(l, o + 0.2, 0.5) * (i === 4 ? 0 : 1 - h.seg(fill, 0, 0.25)) });
      });
      // highlight the line being talked about
      const win = [[13, 14], [14, 16], [16, 17], [17, 18], [18, 19]];
      s.hl.forEach((r, i) => h.set(r, { o: h.seg(win[i][0], 0.1, 0.4) * (1 - h.seg(win[i][1], 0, 0.3)) }));
      const gO = h.seg(4, 0.1, 0.5) * (1 - h.seg(6, 0, 0.4));
      h.set(s.guard, { o: gO });
      const up = h.seg(5, 0.6, 2.2, 'inOut'), sp = 60 + 120 * up, q = 180 - 120 * up;
      s.speed.setAttribute('y', 480 - sp); s.speed.setAttribute('height', sp);
      s.qual.setAttribute('y', 480 - q); s.qual.setAttribute('height', q);
      const sO = h.seg(7, 0.5, 0.5) * (1 - h.seg(12, 0, 0.4));
      h.set(s.spon, { o: sO, y: 20 * (1 - h.seg(7, 0.5, 0.6)) }); h.set(s.sponL, { o: h.seg(7, 1.0, 0.5) * (1 - h.seg(12, 0, 0.4)) });
      h.set(s.acc, { o: h.seg(8, 0.6, 0.5) * (1 - h.seg(12, 0, 0.4)) });
      h.set(s.build, { o: h.seg(9, 0.6, 0.5) * (1 - h.seg(12, 0, 0.4)) });
      const fO = h.seg(10, 0.1, 0.5) * (1 - h.seg(12, 0, 0.4));
      h.set(s.succ, { o: fO }); h.set(s.succL, { o: fO });
      h.set(s.flag, { o: fO, x: 190 * h.seg(10, 0.8, 1.0, 'inOut') + 60 * h.seg(11, 0.4, 1.2, 'inOut') });
      ap(h, s.for, 12, 0.6, 0.5); on(h, s.ill, 12, 0.6);
      const write = (el, l, o) => ap(h, el, l, o, 0.7, { from: 1, dx: -24 });
      write(s.l1, 13, 0.3); write(s.l2a, 14, 0.3); write(s.l2b, 15, 0.3); write(s.l3, 16, 0.3); write(s.l4, 17, 0.3);
      h.set(s.blank[1], { o: h.seg(2, 0.4, 0.5) * (1 - h.seg(14, 0, 0.25)) });
      on(h, s.sigL, 6, 0.8);
      drawIn(h, s.sig, h.seg(18, 0.3, 1.5, 'inOut'));
      ap(h, s.date, 18, 1.6, 0.5);
      ap(h, s.sol, 19, 0.6, 0.6, { dy: 16 });
      on(h, s.ql, 20, 0.3); ap(h, s.q, 20, 0.6, 0.6, { dy: 16 });
    }
  };
  function drawIn(h, path, p) { h.draw(path, p); h.set(path, { o: p > 0.001 ? 1 : 0 }); }

  /* ------------------------------------------------------------------ s10 summary */
  SCENES.s10 = {
    build(h) {
      const s = {}, Y = [285, 440, 595, 750, 905];
      s.tiles = ['Map the current state', 'Mark one-run steps', 'Separate work from waiting', 'Baseline, target, date', 'Sign before building']
        .map((t, i) => tile(h, 610, Y[i], 920, 112, t, { size: 40, weight: 700, color: C.navy }));
      s.rings = Y.map(y => ring(h, 610, y, 920, 112, {}));
      const DY = [330, 475, 620, 765, 910];
      s.anchor = text(h, 'Connection request', 1500, 240, { size: 30 });
      s.gaps = [0, 1, 2, 3].map(i => h.dotted(`M1420,${DY[i] + 40} L1420,${DY[i + 1] - 40}`, { w: 8 }));
      s.gapHl = [0, 1, 2, 3].map(i => box(h, 1408, DY[i] + 32, 24, 81, C.blue, { r: 12 }));
      s.nodes = DY.map(y => h.circle(1420, y, 30, { fill: C.navy }));
      s.fit = [1, 3].map(i => h.circle(1420, DY[i], 44, { fill: 'none', stroke: C.blue, sw: 7 }));
      s.stamps = DY.map(y => { const g = h.group(); clock(h, 1340, y, 24, g); return g; });
      s.untouched = text(h, 'Untouched hours', 1470, 546, { anchor: 'start', size: 30 });
      s.req = iconDoc(h, 1490, DY[0], 1.4);
      return s;
    },
    update(h, s) {
      const at = [0, 2, 4, 6, 7];
      s.tiles.forEach((t, i) => ap(h, t, at[i], i === 0 ? -0.1 : 0.2, 0.6, { dx: -30, from: 1 }));
      s.rings.forEach((r, i) => {
        const cur = h.seg(at[i], 0.5, 0.4) * (1 - h.seg(i < 4 ? at[i + 1] : 9, 0, 0.4));
        h.set(r, { o: cur + h.seg(13, 0.3 + 0.15 * i, 0.4) });
      });
      on(h, s.anchor, 0, 1.0);
      s.nodes.forEach((n, i) => {
        const sh = 1 - 0.45 * h.seg(12, 0.2 + 0.7 * i, 0.6, 'inOut');
        h.set(n, { o: h.seg(0, 1.2 + 0.25 * i, 0.4), s: sh });
      });
      s.gaps.forEach(l => on(h, l, 0, 2.0));
      s.fit.forEach((f, i) => h.set(f, { o: h.seg(3, 0.6 + 0.6 * i, 0.5) * (1 - h.seg(9, 0, 0.4)) }));
      s.gapHl.forEach((g, i) => h.set(g, { o: h.seg(5, 1.0 + 0.3 * i, 0.4) * (1 - h.seg(7, 0, 0.4)) + h.seg(11, 0.3 + 0.5 * i, 0.4) }));
      const mv = [0, 1, 2, 3].reduce((v, i) => v + h.seg(10, 0.3 + 0.8 * i, 0.7, 'inOut'), 0) * 145;
      h.set(s.req, { o: h.seg(9, 0.3, 0.5), y: mv });
      s.stamps.forEach((c, i) => ap(h, c, 10, 0.3 + 0.8 * i, 0.4, { from: 0.4 }));
      ap(h, s.untouched, 11, 1.6, 0.5);
    }
  };

  /* ------------------------------------------------------------------ s11 module close */
  SCENES.s11 = {
    build(h) {
      const s = {};
      const BX = [300, 740, 1180, 1620];
      s.bl = [0, 1, 2].map(i => h.dotted(`M${BX[i] + 190},265 L${BX[i + 1] - 190},265`, { w: 7 }));
      s.big = ['Write it down', 'Test and limit', 'Measure', 'Worth building'].map((t, i) =>
        tile(h, BX[i], 265, 360, 100, t, { size: 34, weight: 700, color: C.navy }));
      s.bring = [0, 1, 2, 3].map(i => ring(h, BX[i], 265, 360, 100, { r: 22 }));
      const X = [340, 960, 1580];
      s.cols = [['Package know-how', ['Developer or', 'software engineer']], ['Test and limit it', ['Data, ML or', 'cloud engineer']], ['Measure the process', ['Solution architect or', 'technical consultant']]].map(([t, who], i) => {
        const g = h.group(), x = X[i];
        h.card(x, 690, 500, 620, { parent: g });
        pill(h, x, 425, 420, 68, t, { size: 30, parent: g });
        h.person(x, 540, 0.8, { parent: g });
        who.forEach((w, k) => text(h, w, x, 640 + 36 * k, { size: 27, weight: 600, color: C.ink, parent: g }));
        return g;
      });
      const item = (x, y, t) => tile(h, x, y, 440, 74, t, { size: 28, color: C.navy, fill: C.tint1, shadow: false });
      s.judg = item(340, 760, 'Expert judgment');
      s.arr = h.dotted('M340,805 L340,850', { w: 7 });
      s.skill = item(340, 885, 'A Skill');
      s.mate = text(h, 'A teammate runs it', 340, 960, { size: 28 });
      s.c2 = [item(960, 760, 'Loads correctly'), item(960, 850, 'Holds up'), item(960, 940, 'Limits enforced at runtime')];
      s.ok = [760, 850].map(y => h.badge(1180, y - 30, 'ok', 20));
      s.c3 = [item(1580, 760, 'Map the process'), item(1580, 850, 'Measure the waiting'), item(1580, 940, 'Agree a target first')];
      return s;
    },
    update(h, s) {
      const at = [[0, 0], [1, 0], [3, 0.6], [2, 0.3]];
      s.big.forEach((t, i) => {
        const [l, o] = at[i];
        ap(h, t, l, i === 0 ? 1.6 : o + 0.1, 0.6, { dy: -16, max: i === 3 ? 0.45 + 0.55 * h.seg(3, 2.6, 0.6) : 1 });
      });
      h.set(s.bl[0], { o: h.seg(1, 0.1, 0.5) }); h.set(s.bl[1], { o: h.seg(3, 0.6, 0.5) }); h.set(s.bl[2], { o: h.seg(3, 1.8, 0.5) });
      s.bring.forEach((r, i) => h.set(r, { o: i === 3 ? h.seg(3, 2.6, 0.5) : 0 }));
      [4, 7, 10].forEach((l, i) => ap(h, s.cols[i], l, 0.1, 0.7, { dy: 24, from: 1 }));
      ap(h, s.judg, 5, 0.4, 0.6); on(h, s.arr, 5, 1.6);
      const p = h.seg(6, 0.2, 0.7); h.set(s.skill, { o: p, y: -40 * (1 - p) }); ap(h, s.mate, 6, 1.4, 0.5);
      ap(h, s.c2[0], 8, 0.3, 0.5); ap(h, s.ok[0], 8, 1.0, 0.5, { from: 0.4 });
      ap(h, s.c2[1], 8, 1.6, 0.5); ap(h, s.ok[1], 8, 2.3, 0.5, { from: 0.4 });
      ap(h, s.c2[2], 9, 0.3, 0.5);
      ap(h, s.c3[0], 11, 1.0, 0.5); ap(h, s.c3[1], 11, 2.6, 0.5); ap(h, s.c3[2], 12, 0.3, 0.5);
    }
  };

  /* ------------------------------------------------------------------ s12 landing */
  SCENES.s12 = {
    build(h) {
      const s = {};
      const X = [330, 540, 750, 960, 1170, 1380, 1590];
      s.q = h.dotted('M220,650 L1700,650', { w: 8 });
      s.docs = X.map(x => iconDoc(h, x, 590, 2.1));
      s.lit = ring(h, 960, 590, 130, 150, { r: 18, sw: 7, color: C.navy });
      s.days = pill(h, 960, 735, 300, 70, '3 days waiting', { size: 30 });
      s.bots = [C.blue, C.navy, C.tint3].map(c => h.bot(960, 385, 1.05, { color: c }));
      s.model = text(h, 'Any model', 1070, 385, { anchor: 'start', size: 32 });
      s.look = text(h, 'Look at the queue first.', 960, 900, { size: 60 });
      return s;
    },
    update(h, s) {
      on(h, s.q, 0, -0.3);
      s.docs.forEach((d, i) => h.set(d, { o: h.seg(0, -0.2 + 0.2 * i, 0.5) * (i === 3 ? 1 : 1 - 0.55 * h.seg(0, 2.2, 0.8)) }));
      h.set(s.lit, { o: h.seg(0, 1.8, 0.5) });
      ap(h, s.days, 0, 3.2, 0.6, { dy: 14 });
      const a = h.seg(1, 0.8, 0.25), b = h.seg(1, 1.5, 0.25);
      h.set(s.bots[0], { o: h.seg(1, 0, 0.4) * (1 - a) });
      h.set(s.bots[1], { o: h.seg(1, 1.05, 0.3) * (1 - b) });
      h.set(s.bots[2], { o: h.seg(1, 1.75, 0.3) });
      on(h, s.model, 1, 0.2);
      ap(h, s.look, 2, 0.1, 0.7, { dy: 20 });
    }
  };
})();
