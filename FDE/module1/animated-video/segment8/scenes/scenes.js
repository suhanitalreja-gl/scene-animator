/* scenes.js for Prompting, Discovery and Evaluations: Building a Gold Set
 * One SCENES.<id> per scene in script.json. The intro and outro come from intro_outro.js.
 * Elements are registered with an entry line (and an optional exit line); update() sets all of them every call.
 * Red, green and yellow appear only on the verdict pills of the ledger (s05).
 */
(function () {
  const C = GL.C;

  /* ------------------------------------------------------------------ helpers */
  function tile(h, cx, cy, w, hh, lines, o = {}) {
    const g = h.group(o.parent);
    const rect = h.card(cx, cy, w, hh, { r: o.r === undefined ? 20 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
    if (o.dash) rect.setAttribute('stroke-dasharray', '10 9');
    const arr = [].concat(lines || []);
    const size = o.size || 30, lh = o.lh || size * 1.3;
    arr.forEach((s, i) => h.label(s, cx + (o.dx || 0), cy + (i - (arr.length - 1) / 2) * lh,
      { size, weight: o.weight || 600, color: o.color || C.ink, parent: g }));
    return g;
  }
  const solid = (h, cx, cy, w, hh, s, o = {}) =>
    tile(h, cx, cy, w, hh, s, Object.assign({ fill: C.navy, stroke: C.navy, color: C.white, weight: 700 }, o));
  const soft = (h, cx, cy, w, hh, s, o = {}) =>
    tile(h, cx, cy, w, hh, s, Object.assign({ fill: C.tint1, stroke: C.tint3, shadow: false }, o));
  const txt = (h, s, x, y, o = {}) => h.label(s, x, y, Object.assign({ size: 30, weight: 600 }, o));
  const rect = (h, x, y, w, hh, fill, parent, r) =>
    h.el('rect', { x, y, width: w, height: hh, rx: r === undefined ? Math.min(12, hh / 2) : r, fill }, parent);
  const ring = (h, x, y, w, hh, parent) =>
    h.el('rect', { x, y, width: w, height: hh, rx: 22, fill: 'none', stroke: C.blue, 'stroke-width': 6 }, parent);
  const path = (h, d, parent, color) => h.dotted(d, { parent, color: color || C.blue, w: 6 });

  /* A registry of timed elements: add(el, line, {off, out, dy, dx, max}) */
  function reg(h) {
    const list = [];
    const add = (el, line, o = {}) => { list.push([el, line, o]); return el; };
    add.list = list;
    return add;
  }
  function run(h, add) {
    for (const [el, line, o] of add.list) {
      const p = line < 0 ? h.seg(0, -0.45, 0.45) : h.seg(line, o.off || 0, o.d || 0.55, 'out');
      let op = p * (o.max === undefined ? 1 : o.max);
      if (o.out !== undefined) op *= 1 - h.seg(o.out, o.outOff || 0, 0.45);
      h.set(el, { o: op, x: (o.dx || 0) * (1 - p), y: (o.dy === undefined ? 16 : o.dy) * (1 - p) });
    }
  }
  /* A phase group: visible from line a until line b. */
  function phase(h, g, a, b) {
    let op = a === 0 ? 1 : h.seg(a, 0.5, 0.5);
    if (b !== undefined) op *= 1 - h.seg(b, 0, 0.45);
    h.set(g, { o: op });
  }
  function scene(build, extra) {
    return {
      build(h) { const add = reg(h); const s = build(h, add) || {}; s.add = add; return s; },
      update(h, s) { run(h, s.add); if (extra) extra(h, s); }
    };
  }
  const pulse = (h, line, off = 0, hold) =>
    h.seg(line, off, 0.45) * (hold === undefined ? 1 : 1 - h.seg(hold, 0, 0.4));

  /* A page of five equal grey lines. Returns the group and its line bars. */
  function page(h, add, x, y, w, hh, lineAt, parent) {
    const g = h.group(parent);
    h.card(x + w / 2, y + hh / 2, w, hh, { r: 20, parent: g });
    const bars = [0, 1, 2, 3, 4].map(k => {
      const b = rect(h, x + 40, y + hh * 0.13 + k * hh * 0.172, w - 80, Math.max(10, hh * 0.055), C.tint2, g);
      if (lineAt !== undefined) add(b, lineAt, { off: k * 0.18, dy: 0, dx: -20 });
      return b;
    });
    return { g, bars };
  }

  /* ------------------------------------------------------------------ s01 cover */
  SCENES.s01 = scene((h, add) => {
    add(txt(h, 'Model output', 480, 265, { color: C.navy, weight: 700, size: 34 }), 0);
    const pg = page(h, add, 220, 310, 520, 500, 0);
    [1, 3].forEach(k => add(h.el('rect', { x: 248, y: 310 + 53 + k * 86, width: 464, height: 52, rx: 14, fill: 'none', stroke: C.navy, 'stroke-width': 5, 'stroke-dasharray': '12 10' }), 1, { off: k * 0.25, dy: 0, out: 3 }));
    add(pg.g, 0);
    add(solid(h, 480, 865, 380, 70, 'Structure valid', { size: 28 }), 2);
    const lit = pg.bars.map((b, k) => add(rect(h, 260, 310 + 65 + k * 86, 440, 28, C.blue), 3, { off: 0.3, dy: 0, out: 7 }));
    add(soft(h, 480, 950, 380, 62, 'Same phrasing', { size: 28 }), 4, { out: 7 });

    // downstream
    add(path(h, 'M760,560 L1120,560'), 5, { out: 7 });
    add(h.server(1300, 560, 220), 5, { out: 7 });
    add(txt(h, 'Downstream system', 1300, 700), 5, { out: 7 });
    add(h.person(1620, 540, 1.1), 5, { off: 0.6, out: 7 });
    add(txt(h, 'Reader', 1620, 700), 5, { off: 0.6, out: 7 });
    const dots = [0, 1, 2].map(k => h.circle(0, 0, 15, { fill: C.navy }));
    const route = h.el('path', { d: 'M760,560 L1180,560', fill: 'none' });
    add(txt(h, 'Errors inherited', 960, 510, { color: C.navy }), 6, { out: 7 });

    // plausibility against correctness
    add(tile(h, 1300, 440, 560, 170, '', {}), 7, { off: 0.55 });
    add(txt(h, 'Looks right', 1300, 415, { size: 52, weight: 700, color: C.navy }), 7, { off: 0.55 });
    add(txt(h, 'Form and tone', 1300, 482, { size: 30, color: C.grey }), 8);
    add(txt(h, 'against', 1300, 570, { size: 30, color: C.grey }), 7, { off: 0.9 });
    add(tile(h, 1300, 700, 560, 170, '', { stroke: C.blue, sw: 4 }), 7, { off: 1.2 });
    add(txt(h, 'Is right', 1300, 675, { size: 52, weight: 700, color: C.navy }), 7, { off: 1.2 });
    add(txt(h, 'True and supported', 1300, 742, { size: 30, color: C.grey }), 9);
    add(path(h, 'M1012,700 L760,620'), 10, { out: 12 });
    add(txt(h, 'Evidence held', 885, 710, { size: 28, color: C.navy }), 10, { out: 12 });

    const q = add(solid(h, 1300, 915, 560, 92, 'Which lines hold?', { size: 40 }), 11, { off: 0.3 });
    const marks = [0, 1, 2, 3, 4].map(k => add(txt(h, '?', 776, 389 + k * 86, { size: 44, weight: 700, color: C.blue }), 12, { off: k * 0.2 }));
    return { dots, route, q };
  }, (h, s) => {
    s.dots.forEach((d, k) => {
      const p = h.seg(6, 0.1 + k * 0.45, 1.3, 'lin');
      const pt = h.along(s.route, p);
      d.setAttribute('cx', pt.x); d.setAttribute('cy', pt.y);
      h.set(d, { o: p > 0.001 && p < 0.97 ? 1 : 0 });
    });
  });

  /* ------------------------------------------------------------------ s02 agenda */
  SCENES.s02 = scene((h, add) => {
    const digits = [];
    const Y = [310, 500, 690, 880];
    const I = h.group();
    page(h, add, 250, 330, 420, 440, undefined, I);
    add(txt(h, 'Model output', 460, 290, { color: C.navy, weight: 700, parent: I }), 0);
    add(rect(h, 250, 820, 420, 46, C.tint1, I), 0, { off: 0.4 });
    for (let k = 0; k <= 10; k++) add(rect(h, 268 + k * 38, 820, 5, k % 5 ? 18 : 30, C.navy, I, 2), 0, { off: 0.6 + k * 0.08, dy: 0 });
    add(txt(h, 'Measure it', 460, 915, { parent: I }), 0, { off: 0.8 });
    [0, 1, 2, 3].forEach(k => {
      const x = 1000 + k * 200, hh = 120 * (k + 1);
      add(tile(h, x, 866 - hh / 2, 180, hh, '', { parent: I, fill: C.tint1, stroke: C.blue, sw: 4, shadow: false }), 1, { off: k * 0.6, dy: 30 });
      add(txt(h, String(k + 1), x, 866 - hh + 55, { size: 44, weight: 700, color: C.navy, parent: I }), 1, { off: k * 0.6, dy: 30 });
    });
    add(txt(h, 'Each step builds on the last', 1300, 925, { size: 32, color: C.navy, weight: 700, parent: I }), 1, { off: 1.8 });

    add(path(h, 'M200,350 L200,840', undefined, C.tint3), 2, { off: 0.6, dy: 0 });
    Y.forEach((y, i) => {
      add(h.circle(200, y, 46, { fill: C.tint3 }), 2, { off: 0.5 + i * 0.12 });
    });
    const on = (i, line, label) => {
      const off = i === 0 ? 0.9 : 0;
      add(h.circle(200, Y[i], 46, { fill: C.navy }), line, { off, dy: 0 });
      const d = add(txt(h, String(i + 1), 200, Y[i] + 2, { size: 36, weight: 700, color: C.navy }), 2, { off: 0.5 + i * 0.12, dy: 0 });
      digits.push([d, line]);
      add(txt(h, label, 290, Y[i], { size: 38, weight: 700, color: C.navy, anchor: 'start' }), line, { off });
    };
    on(0, 2, 'Define');
    [['Gold set', 550, 200, 2, 1.0], ['Atomic fact', 780, 220, 3, 0], ['Precision', 1010, 200, 3, 0.8], ['Recall', 1220, 180, 3, 1.5]]
      .forEach(([s, x, w, l, off]) => add(soft(h, x, Y[0], w, 58, s, { size: 28, r: 29 }), l, { off }));

    on(1, 4, 'Score one ticket triage output');
    [0, 1, 2].forEach(k => {
      add(rect(h, 1280, Y[1] - 44 + k * 34, 330, 20, C.tint2), 4, { off: 0.4 + k * 0.2 });
      add(h.circle(1660, Y[1] - 34 + k * 34, 13, { fill: C.blue }), 5, { off: k * 0.35 });
    });

    on(2, 6, 'Read the two scores together');
    const bars = [rect(h, 1280, Y[2] - 42, 420, 34, C.navy), rect(h, 1280, Y[2] + 10, 210, 34, C.blue)];
    bars.forEach((b, k) => add(b, 6, { off: 0.3 + k * 0.3 }));
    add(ring(h, 1262, Y[2] - 62, 456, 126), 7, { dy: 0 });

    on(3, 8, 'Name what a gold set leaves out');
    add(h.circle(1430, Y[3], 62, { fill: C.tint1, stroke: C.blue, sw: 5 }), 8, { off: 0.4 });
    add(h.circle(1430, Y[3], 24, { fill: C.navy }), 8, { off: 0.6 });
    add(h.el('circle', { cx: 1600, cy: Y[3], r: 30, fill: C.white, stroke: C.navy, 'stroke-width': 5, 'stroke-dasharray': '10 9' }), 9, { off: 0.2 });
    return { digits, I };
  }, (h, s) => {
    phase(h, s.I, 0, 2);
    s.digits.forEach(([d, line]) => d.setAttribute('fill', h.seg(line, line === 2 ? 0.9 : 0, 0.4) > 0.5 ? C.white : C.navy));
  });

  /* ------------------------------------------------------------------ s03 comparison */
  SCENES.s03 = scene((h, add) => {
    // phase A: one model, identical fluency (lines 0-3)
    const A = h.group();
    add(h.bot(300, 560, 1.6, { parent: A }), 0);
    add(txt(h, 'Model', 300, 720, { parent: A }), 0);
    [0, 1, 2, 3].forEach(k => {
      const y = 380 + k * 120;
      add(path(h, `M410,560 L700,${y}`, A, C.tint3), 1, { off: k * 0.2 });
      add(tile(h, 920, y, 420, 84, '', { parent: A }), 2, { off: k * 0.35 });
      add(rect(h, 750, y - 10, 340, 20, C.blue, A), 2, { off: k * 0.35 });
    });
    add(txt(h, 'Next tokens', 920, 295, { color: C.navy, parent: A }), 2);
    [['Supported', 380], ['Unsupported', 500], ['Supported', 620], ['Unsupported', 740]].forEach(([s, y], k) =>
      add(soft(h, 1400, y, 320, 70, s, { parent: A, size: 30 }), 3, { off: k * 0.25 }));
    add(txt(h, 'Same fluency', 920, 860, { size: 36, weight: 700, color: C.navy, parent: A }), 3, { off: 1.0 });

    // phase B: two cards (lines 4-12)
    const B = h.group();
    add(tile(h, 480, 460, 700, 500, '', { parent: B }), 4, { off: 0.5 });
    add(txt(h, 'Looks right', 480, 262, { size: 46, weight: 700, color: C.navy, parent: B }), 4, { off: 0.5 });
    [['Fluent prose', 360, 4, 0.8], ['Tidy layout', 460, 4, 1.5], ['Confident tone', 560, 5, 0.3]].forEach(([s, y, l, off]) =>
      add(soft(h, 480, y, 580, 78, s, { parent: B }), l, { off }));
    add(txt(h, 'Presentation only', 480, 660, { color: C.grey, parent: B }), 5, { off: 1.5 });

    add(tile(h, 1390, 460, 700, 500, '', { parent: B, stroke: C.blue, sw: 4 }), 6);
    add(txt(h, 'Is right', 1390, 262, { size: 46, weight: 700, color: C.navy, parent: B }), 6);
    [0, 1, 2].forEach(k => add(h.el('rect', { x: 1100, y: 321 + k * 100, width: 580, height: 78, rx: 20, fill: 'none', stroke: C.tint3, 'stroke-width': 3, 'stroke-dasharray': '10 9' }, B), 6, { off: 0.4 + k * 0.2 }));
    add(soft(h, 1390, 360, 580, 78, 'Each statement supported', { parent: B }), 7);
    add(soft(h, 1390, 460, 580, 78, 'Outcome checked', { parent: B }), 9, { off: 1.0 });
    add(soft(h, 1390, 560, 580, 78, 'Human judgement used', { parent: B }), 11);

    // the agent example under the right card (lines 8-10)
    add(h.bot(1070, 870, 0.8, { parent: B }), 8, { out: 11 });
    add(solid(h, 1290, 870, 230, 80, 'Reports done', { parent: B, size: 26 }), 8, { off: 0.5, out: 11 });
    add(path(h, 'M1420,870 L1510,870', B), 9, { out: 11 });
    add(h.server(1630, 870, 170, { parent: B }), 9, { out: 11 });
    add(txt(h, 'Actual state', 1630, 975, { size: 28, parent: B }), 9, { out: 11 });
    add(tile(h, 1630, 750, 300, 62, 'Never performed', { parent: B, stroke: C.navy, sw: 4, size: 28, dash: true }), 10, { out: 11 });
    add(h.person(1390, 840, 1.1, { parent: B }), 11, { off: 0.5 });
    add(txt(h, 'Expert', 1390, 975, { size: 28, parent: B }), 11, { off: 0.5 });

    add(path(h, 'M840,460 L1030,460', B), 12, { dy: 0 });
    add(ring(h, 130, 210, 700, 500, B), 12, { dy: 0 });
    add(ring(h, 1040, 210, 700, 500, B), 12, { dy: 0 });

    // phase C: mixed output, one rating against three, then a fixed reference (lines 13-17)
    const D = h.group();
    add(txt(h, 'One output', 420, 270, { color: C.navy, weight: 700, parent: D }), 13, { off: 0.5 });
    add(tile(h, 420, 570, 520, 540, '', { parent: D }), 13, { off: 0.5 });
    [0, 1, 2, 3, 4].forEach(k => {
      const y = 370 + k * 98;
      const b = h.el('rect', { x: 210, y: y - 18, width: 420, height: 36, rx: 10, fill: k % 2 ? C.white : C.blue, stroke: C.blue, 'stroke-width': 4, 'stroke-dasharray': k % 2 ? '10 9' : 'none' }, D);
      add(b, 13, { off: 0.7 + k * 0.12 });
    });
    add(solid(h, 420, 915, 520, 70, 'Supported and unsupported', { parent: D, size: 28 }), 13, { off: 1.2 });

    add(path(h, 'M700,570 L1000,570', D), 13, { off: 2.0, out: 14 });
    add(tile(h, 1300, 570, 520, 200, '', { parent: D }), 13, { off: 2.2, out: 14 });
    add(txt(h, 'One overall rating', 1300, 525, { size: 34, weight: 700, parent: D }), 13, { off: 2.2, out: 14 });
    add(rect(h, 1100, 590, 400, 34, C.tint2, D), 13, { off: 2.5, out: 14 });
    add(rect(h, 1100, 590, 260, 34, C.grey, D), 13, { off: 2.8, out: 14 });

    [['Fluency', 350, 14, 0.8], ['Correctness', 540, 15, 0.1], ['Citation quality', 730, 15, 1.2]].forEach(([s, y, l, off], k) => {
      add(tile(h, 1300, y, 640, 150, '', { parent: D }), l, { off, out: 16 });
      add(txt(h, s, 1300, y - 30, { size: 34, weight: 700, color: C.navy, parent: D }), l, { off, out: 16 });
      add(rect(h, 1040, y + 15, 520, 30, C.tint2, D), l, { off: off + 0.2, out: 16 });
      add(rect(h, 1040, y + 15, [440, 300, 180][k], 30, C.blue, D), l, { off: off + 0.5, out: 16 });
    });
    add(tile(h, 1320, 570, 600, 540, '', { parent: D, stroke: C.navy, sw: 5 }), 16, { off: 0.6 });
    add(txt(h, 'Fixed reference', 1320, 345, { size: 38, weight: 700, color: C.navy, parent: D }), 16, { off: 0.6 });
    [0, 1, 2, 3, 4].forEach(k => {
      const y = 370 + k * 98 + 40;
      add(rect(h, 1100, y - 18, 440, 36, C.navy, D), 17, { off: k * 0.12 });
      add(path(h, `M655,${y - 40} L995,${y}`, D, C.tint3), 17, { off: 0.6 + k * 0.12, dy: 0 });
    });
    return { A, B, D };
  }, (h, s) => { phase(h, s.A, 0, 4); phase(h, s.B, 4, 13); phase(h, s.D, 13); });

  /* ------------------------------------------------------------------ s04 definition */
  SCENES.s04 = scene((h, add) => {
    const head = (s, x, y, g) => txt(h, s, x, y, { size: 62, weight: 700, color: C.navy, parent: g });
    // A1: what a gold set holds (lines 0-3)
    const A = h.group();
    add(head('Gold set', 960, 260, A), 0);
    add(txt(h, 'Versioned sample', 370, 370, { parent: A }), 0, { off: 0.8 });
    [0, 1, 2].forEach(k => {
      const y = 480 + k * 140;
      add(tile(h, 370, y, 360, 104, 'Input', { parent: A }), 0, { off: 1.2 + k * 0.2 });
      add(path(h, `M562,${y} L700,${y}`, A), 1, { off: k * 0.2, dy: 0 });
      add(soft(h, 900, y, 390, 104, 'Reference answer', { parent: A }), 1, { off: k * 0.2 });
    });
    add(h.person(1500, 460, 1.0, { parent: A }), 1, { off: 0.8, out: 3 });
    add(txt(h, 'Domain expert', 1500, 590, { parent: A }), 1, { off: 0.8, out: 3 });
    add(solid(h, 1500, 750, 420, 90, 'Scoring instructions', { parent: A }), 2, { out: 3 });
    add(solid(h, 370, 900, 140, 62, 'Version', { parent: A, size: 28 }), 3);
    ['Run one', 'Run two'].forEach((s, k) => {
      add(soft(h, 1500, 520 + k * 190, 420, 110, s, { parent: A }), 3, { off: 0.5 + k * 0.4 });
      add(path(h, `M1107,${620} L1280,${520 + k * 190}`, A), 3, { off: 0.8 + k * 0.4, dy: 0 });
    });
    add(txt(h, 'Comparable scores', 1500, 885, { color: C.navy, weight: 700, parent: A }), 3, { off: 1.6 });

    // A2: the cases it covers (lines 4-6)
    const B = h.group();
    add(head('Gold set', 960, 260, B), 4, { off: 0.4 });
    [['Routine', 400, 4, 0.7], ['Difficult', 960, 5, 0.0], ['No determinable answer', 1520, 5, 1.2]].forEach(([s, x, l, off]) => {
      add(tile(h, x, 470, 480, 170, s, { parent: B, size: 32 }), l, { off });
      add(path(h, `M${x},572 L${960 + (x - 960) * 0.25},700`, B, C.tint3), 6, { dy: 0 });
    });
    add(h.person(580, 820, 1.0, { parent: B }), 6, { off: 0.3 });
    add(h.person(1340, 820, 1.0, { parent: B, color: C.navy }), 6, { off: 0.6 });
    add(solid(h, 960, 790, 520, 110, 'Answer and evidence', { parent: B, size: 34 }), 6, { off: 1.0 });
    add(txt(h, 'Reviewers agree', 960, 900, { color: C.grey, parent: B }), 6, { off: 1.4 });

    // A3: the key stays out of the model input (lines 7-8)
    const K = h.group();
    add(head('Gold set', 960, 260, K), 7, { off: 0.4 });
    add(tile(h, 420, 590, 520, 300, ['Reference', 'answers'], { parent: K, size: 40, stroke: C.navy, sw: 5 }), 7, { off: 0.5 });
    add(rect(h, 935, 370, 30, 460, C.navy, K), 7, { off: 1.0 });
    add(txt(h, 'Kept from model', 950, 885, { color: C.navy, weight: 700, parent: K }), 7, { off: 1.3 });
    add(h.bot(1500, 560, 1.7, { parent: K }), 7, { off: 0.8 });
    add(txt(h, 'Model', 1500, 725, { parent: K }), 7, { off: 0.8 });
    add(path(h, 'M700,460 C900,310 1150,330 1390,480', K, C.navy), 8, { dy: 0 });
    add(soft(h, 1130, 420, 260, 70, 'Leaked label', { parent: K }), 8, { off: 0.3 });
    add(rect(h, 1240, 820, 520, 36, C.tint2, K), 8, { off: 0.6 });
    const inflate = rect(h, 1240, 820, 10, 36, C.navy, K);
    add(inflate, 8, { off: 0.6, dy: 0 });
    add(txt(h, 'Inflated score', 1500, 895, { parent: K }), 8, { off: 0.9 });

    // B: atomic facts (lines 9-12)
    const F = h.group();
    add(head('Atomic fact', 960, 270, F), 9, { off: 0.5 });
    add(tile(h, 960, 430, 940, 120, 'One reference answer sentence', { parent: F, size: 34 }), 9, { off: 0.7 });
    [[610, 'First fact'], [1310, 'Second fact']].forEach(([x, s], k) => {
      add(path(h, `M960,496 L${x},610`, F), 10, { off: k * 0.3, dy: 0 });
      add(soft(h, x, 670, 480, 110, s, { parent: F, size: 34 }), 11, { off: 0.3 + k * 0.5 });
    });
    add(txt(h, 'Verified independently', 960, 610, { color: C.grey, parent: F }), 10, { off: 0.7, out: 11 });
    add(solid(h, 610, 830, 480, 80, 'Captured', { parent: F }), 12);
    add(tile(h, 1310, 830, 480, 80, 'Missed', { parent: F, stroke: C.navy, sw: 4, dash: true }), 12, { off: 0.8 });
    add(txt(h, 'One output', 960, 920, { color: C.grey, parent: F }), 12, { off: 1.2 });

    // C: the ticket (lines 13-23)
    const T = h.group();
    add(tile(h, 500, 560, 520, 240, ['IT service desk', 'ticket triage'], { parent: T, size: 36 }), 13, { off: 0.5, out: 14 });
    add(tile(h, 450, 590, 720, 640, '', { parent: T }), 14, { off: 0.5 });
    add(txt(h, 'Online retailer ticket', 450, 325, { size: 34, weight: 700, color: C.navy, parent: T }), 14, { off: 0.5 });
    add(soft(h, 450, 385, 260, 52, 'Illustrative', { parent: T, size: 24, r: 26 }), 14, { off: 0.9 });
    [['Arrived nine days late', 470, 15, 0.3], ['One of two mugs cracked', 570, 16, 0.0],
      ['Two charges appear', 670, 16, 1.6], ['Wants to return mug', 770, 17, 0.2]].forEach(([s, y, l, off]) =>
      add(soft(h, 450, y, 620, 76, s, { parent: T, size: 32 }), l, { off }));

    add(h.bot(1090, 580, 1.2, { parent: T }), 18, { out: 20 });
    add(txt(h, 'Triage model', 1090, 710, { parent: T }), 18, { out: 20 });
    add(path(h, 'M830,580 L990,580', T), 18, { off: 0.4, dy: 0, out: 20 });
    [['Delivery', 420, 18, 0.9], ['Payments', 580, 19, 0.0], ['Returns', 740, 19, 0.6]].forEach(([s, y, l, off]) => {
      add(path(h, `M1180,580 L1350,${y}`, T, C.tint3), l, { off, dy: 0, out: 20 });
      add(tile(h, 1530, y, 340, 100, s, { parent: T, size: 32 }), l, { off, out: 20 });
    });

    add(h.el('rect', { x: 900, y: 200, width: 700, height: 640, rx: 120, fill: C.tint1, stroke: C.navy, 'stroke-width': 5 }, T), 20, { off: 0.5 });
    add(txt(h, 'Gold set', 1250, 255, { size: 46, weight: 700, color: C.navy, parent: T }), 20, { off: 0.6 });
    add(txt(h, 'Atomic fact', 1250, 315, { size: 30, color: C.blue, parent: T }), 20, { off: 1.0 });
    [['Late delivery', 410], ['Damaged item', 515], ['Duplicate charge', 620], ['Return request', 725]].forEach(([s, y], k) =>
      add(tile(h, 1250, y, 500, 82, s, { parent: T, size: 32 }), 21, { off: k * 0.55 }));
    add(tile(h, 1250, 915, 460, 82, 'No order number', { parent: T, size: 32, stroke: C.navy, sw: 4, dash: true }), 22, { off: 0.6 });
    add(txt(h, 'Outside the key', 1660, 915, { size: 28, color: C.navy, weight: 700, parent: T }), 23);
    return { A, B, K, F, T, inflate };
  }, (h, s) => {
    phase(h, s.A, 0, 4); phase(h, s.B, 4, 7); phase(h, s.K, 7, 9); phase(h, s.F, 9, 13); phase(h, s.T, 13);
    s.inflate.setAttribute('width', 200 + 290 * h.seg(8, 1.0, 1.0));
  });

  /* ------------------------------------------------------------------ s05 ledger */
  const ROWS = [
    ['Delivery was late', 'Matches the ticket', true],
    ['A payment failed', 'Two charges reported', false],
    ['Wants to return mug', 'Customer asks', true],
    ['No order number', 'Checked observation', true],
    ['Refund was issued', 'Not in ticket', false]
  ];
  const GOLD = ['G1 Late delivery', 'G2 Damaged item', 'G3 Duplicate charge', 'G4 Return request'];
  SCENES.s05 = scene((h, add) => {
    const RY = k => 345 + k * 100;
    // setup: the fixed key and what a ledger records (lines 0-4)
    const A = h.group();
    add(tile(h, 390, 420, 460, 200, ['Gold set', 'fixed'], { parent: A, size: 42, stroke: C.navy, sw: 5 }), 0);
    [['Statement', 1060, 320, 1, 0.3], ['Verdict', 1060, 470, 2, 0.0], ['Short reason', 1060, 620, 2, 1.6]].forEach(([s, x, y, l, off]) =>
      add(tile(h, x, y, 520, 110, s, { parent: A, size: 36 }), l, { off }));
    add(txt(h, 'Ledger', 1060, 222, { size: 40, weight: 700, color: C.navy, parent: A }), 1);
    add(ring(h, 800, 565, 520, 110, A), 3, { dy: 0 });
    add(solid(h, 1060, 750, 320, 66, 'Auditable', { parent: A, size: 30 }), 3, { off: 0.4 });
    add(h.person(1580, 600, 1.2, { parent: A }), 4);
    add(txt(h, 'Second reviewer', 1580, 750, { parent: A }), 4);
    add(path(h, 'M1480,620 L1335,620', A), 4, { off: 0.5, dy: 0 });

    // ledger (lines 5-23)
    const L = h.group();
    add(txt(h, 'Statement', 130, 250, { size: 28, color: C.grey, anchor: 'start', parent: L }), 5, { off: 0.5 });
    add(txt(h, 'Verdict', 690, 250, { size: 28, color: C.grey, parent: L }), 5, { off: 0.5 });
    add(txt(h, 'Reason', 830, 250, { size: 28, color: C.grey, anchor: 'start', parent: L }), 5, { off: 0.5 });
    const rows = ROWS.map(([stmt, reason, ok], k) => {
      const y = RY(k), g = h.group(L), all = h.group(g);
      add(h.group(all), 0);
      add(tile(h, 650, y, 1090, 86, '', { parent: g.firstChild }), 5, { off: 0.5 + k * 0.15 });
      add(txt(h, String(k + 1), 140, y, { size: 30, weight: 700, color: C.blue, parent: g.firstChild }), 5, { off: 0.6 + k * 0.15 });
      const at = [[6, 0.2], [7, 0.0], [9, 0.0], [10, 0.2], [12, 0.2]][k];
      add(txt(h, stmt, 180, y, { size: 30, anchor: 'start', parent: g.firstChild }), at[0], { off: at[1] });
      const v = [[6, 1.6], [8, 0.2], [9, 1.8], [11, 0.3], [13, 1.4]][k];
      add(tile(h, 690, y, 230, 54, ok ? 'Supported' : 'Unsupported', { parent: g.firstChild, fill: ok ? C.green : C.red, stroke: ok ? C.green : C.red, color: C.white, size: 25, weight: 700, r: 27, shadow: false }), v[0], { off: v[1], dy: 0 });
      const r = [[6, 2.0], [7, 2.0], [9, 2.2], [11, 0.6], [13, 0.2]][k];
      add(txt(h, reason, 830, y, { size: 26, color: C.grey, anchor: 'start', parent: g.firstChild }), r[0], { off: r[1], dy: 0 });
      return g;
    });
    add(txt(h, 'Gold facts', 1590, 250, { size: 30, weight: 700, color: C.navy, parent: L }), 14);
    const gy = [345, 450, 600, 705];
    GOLD.forEach((s, k) => {
      const miss = k === 1 || k === 2;
      add(tile(h, 1590, gy[k], 430, 82, s, { parent: L, size: 28 }), 14, { off: 0.2 + k * 0.25, out: miss ? 16 : undefined });
      if (miss) {
        add(tile(h, 1590, gy[k], 430, 82, s, { parent: L, size: 28, stroke: C.navy, sw: 4, dash: true, color: C.navy, shadow: false }), 16, { off: 0.5 });
      }
    });
    add(txt(h, 'Missing', 1590, 525, { size: 26, weight: 700, color: C.navy, parent: L }), 16, { off: 1.0 });
    add(path(h, `M1198,${RY(0)} L1372,${gy[0]}`, L, C.navy), 15, { off: 0.6, dy: 0 });
    add(path(h, `M1198,${RY(2)} L1372,${gy[3]}`, L, C.navy), 15, { off: 1.8, dy: 0 });

    // formula frames
    const formula = (x, name, top, bottom, line, res, resLine) => {
      add(tile(h, x, 920, 540, 170, '', { parent: L, stroke: C.blue, sw: 3 }), line);
      add(txt(h, name, x, 865, { size: 32, weight: 700, color: C.navy, parent: L }), line);
      add(txt(h, top, x, 912, { size: 26, parent: L }), line, { off: 0.6, out: resLine[0], outOff: resLine[1] });
      add(h.line(`M${x - 190},940 L${x + 190},940`, { parent: L, w: 3 }), line, { off: 0.8, out: resLine[0], outOff: resLine[1] });
      add(txt(h, bottom, x, 970, { size: 26, parent: L }), line, { off: 1.0, out: resLine[0], outOff: resLine[1] });
      add(txt(h, res, x, 945, { size: 46, weight: 700, color: C.navy, parent: L }), resLine[0], { off: resLine[1] + 0.5 });
    };
    formula(375, 'Precision', 'Supported statements', 'All statements made', 17, '3 of 5 = 60%', [18, 1.4]);
    formula(945, 'Recall', 'Gold facts captured', 'All gold facts', 19, '2 of 4 = 50%', [20, 0.2]);

    [1, 4].forEach(k => {
      add(ring(h, 100, RY(k) - 48, 1100, 96, L), 21, { off: 0.2, dy: 0, out: 22 });
    });
    [1, 2].forEach(k => add(ring(h, 1367, gy[k] - 46, 446, 92, L), 22, { off: 0.2, dy: 0, out: 23 }));
    [2, 1, 0].forEach(k => add(tile(h, 1590 - k * 18, 900 - k * 18, 330, 90, k ? '' : 'Every ticket', { parent: L }), 23, { off: (2 - k) * 0.3 }));
    add(txt(h, 'Counts totalled', 1590, 990, { size: 28, color: C.navy, weight: 700, parent: L }), 23, { off: 1.2 });
    return { A, L, rows };
  }, (h, s) => {
    phase(h, s.A, 0, 5); phase(h, s.L, 5);
    const dim = h.seg(14, 0.2, 0.6) * (1 - h.seg(17, 0, 0.5));
    s.rows.forEach((g, k) => { h.set(g, { o: (k === 0 || k === 2) ? 1 : 1 - 0.55 * dim }); });
  });

  /* ------------------------------------------------------------------ s06 two scores */
  SCENES.s06 = scene((h, add) => {
    // phase A: the two failure modes (lines 0-6)
    const A = h.group();
    add(txt(h, 'Precision', 440, 260, { size: 44, weight: 700, color: C.navy, parent: A }), 0);
    add(txt(h, 'Recall', 1400, 260, { size: 44, weight: 700, color: C.navy, parent: A }), 0, { off: 0.4 });
    add(h.el('rect', { x: 140, y: 330, width: 600, height: 500, rx: 30, fill: C.tint1, stroke: C.blue, 'stroke-width': 4 }, A), 2);
    add(txt(h, 'What was said', 440, 870, { parent: A }), 2);
    [0, 1, 2, 3].forEach(k => {
      const y = 405 + k * 115;
      add(rect(h, 200, y - 28, 480, 56, k === 1 || k === 3 ? C.tint3 : C.navy, A), 0, { off: 0.6 + k * 0.2, out: k === 1 || k === 3 ? 3 : undefined, outOff: 1.0 });
      add(path(h, `M1100,${y} L1700,${y}`, A, C.tint2), 4, { off: k * 0.1, dy: 0 });
      add(h.el('rect', { x: 1160, y: y - 28, width: 480, height: 56, rx: 12, fill: k % 2 ? C.white : C.navy, stroke: C.navy, 'stroke-width': 4, 'stroke-dasharray': k % 2 ? '10 9' : 'none' }, A), 4, { off: 0.2 + k * 0.2 });
    });
    add(txt(h, 'Omissions shown', 1400, 870, { parent: A }), 4, { off: 1.2 });
    add(txt(h, 'Says less, scores higher', 440, 930, { color: C.navy, weight: 700, parent: A }), 3, { off: 1.6 });
    add(ring(h, 130, 215, 620, 90, A), 5, { dy: 0 });
    add(ring(h, 1090, 215, 620, 90, A), 5, { dy: 0 });
    add(solid(h, 920, 970, 420, 74, 'Report both', { parent: A }), 6);
    add(path(h, 'M780,575 L1060,575', A), 1, { dy: 0 });
    add(txt(h, 'Optimising one alone', 920, 530, { size: 26, color: C.grey, parent: A }), 1, { out: 4 });

    // phase B: the ledger (lines 7-13)
    const B = h.group();
    const bars = (x, g, pLine, pOff) => {
      const bx = x - 280;
      [['Precision', 440, C.navy], ['Recall', 590, C.blue]].forEach(([s, y], k) => {
        add(txt(h, s, bx, y - 40, { size: 30, anchor: 'start', parent: g }), pLine, { off: pOff + k * 0.3 });
        add(rect(h, bx, y - 10, 560, 46, C.tint2, g), pLine, { off: pOff + k * 0.3 });
      });
    };
    add(tile(h, 490, 500, 680, 480, '', { parent: B }), 7, { off: 0.5 });
    add(txt(h, 'Full output', 490, 310, { size: 44, weight: 700, color: C.navy, parent: B }), 7, { off: 0.5 });
    bars(490, B, 7, 0.8);
    add(rect(h, 210, 430, 336, 46, C.navy, B), 7, { off: 1.4 });
    add(rect(h, 210, 580, 280, 46, C.blue, B), 7, { off: 1.7 });
    add(txt(h, '3 of 5', 770, 400, { size: 36, weight: 700, color: C.navy, anchor: 'end', parent: B }), 7, { off: 1.4 });
    add(txt(h, '2 of 4', 770, 550, { size: 36, weight: 700, color: C.blue, anchor: 'end', parent: B }), 7, { off: 1.7 });

    add(tile(h, 1390, 500, 680, 480, '', { parent: B, stroke: C.blue, sw: 4 }), 8);
    add(txt(h, 'Two statements', 1390, 310, { size: 44, weight: 700, color: C.navy, parent: B }), 8);
    add(soft(h, 1225, 390, 290, 56, 'Late delivery', { parent: B, size: 27 }), 8, { off: 1.6, out: 10, outOff: -0.4 });
    add(soft(h, 1545, 390, 290, 56, 'Return request', { parent: B, size: 27 }), 9, { out: 10, outOff: -0.4 });
    bars(1390, B, 10, 0.2);
    const pBar = rect(h, 1110, 430, 10, 46, C.navy, B);
    add(pBar, 10, { off: 0.3, dy: 0 });
    add(rect(h, 1110, 580, 280, 46, C.blue, B), 11);
    add(txt(h, '2 of 2', 1670, 400, { size: 36, weight: 700, color: C.navy, anchor: 'end', parent: B }), 10, { off: 1.3 });
    add(txt(h, '2 of 4', 1670, 550, { size: 36, weight: 700, color: C.blue, anchor: 'end', parent: B }), 11, { off: 0.4 });
    add(soft(h, 1390, 680, 560, 60, 'Late delivery, return request', { parent: B, size: 27 }), 10, { off: 0.6 });
    add(ring(h, 1092, 376, 596, 112, B), 12, { dy: 0, out: 13 });
    add(tile(h, 1200, 870, 380, 80, 'Duplicate charge', { parent: B, stroke: C.navy, sw: 4, dash: true }), 13);
    add(tile(h, 1600, 870, 340, 80, 'Damaged item', { parent: B, stroke: C.navy, sw: 4, dash: true }), 13, { off: 0.6 });
    add(txt(h, 'Never mentioned', 1390, 960, { color: C.navy, weight: 700, parent: B }), 13, { off: 1.0 });

    // phase C: the study (lines 14-18)
    const R = h.group();
    add(tile(h, 520, 320, 620, 150, 'University of Massachusetts Amherst', { parent: R, size: 28 }), 14, { off: 0.5 });
    add(tile(h, 1360, 320, 620, 150, 'University of Maryland', { parent: R, size: 36 }), 15);
    [0, 1, 2, 3, 4, 5].forEach(k => add(h.bot(635 + k * 130, 490, 0.55, { parent: R }), 16, { off: k * 0.2 }));
    add(txt(h, 'Six models', 340, 490, { parent: R }), 16);
    add(txt(h, 'Long-form answers', 960, 590, { color: C.grey, parent: R }), 17);
    add(txt(h, 'Precision', 440, 660, { anchor: 'end', parent: R }), 17, { off: 0.4 });
    add(txt(h, 'Recall', 440, 750, { anchor: 'end', parent: R }), 17, { off: 0.4 });
    add(rect(h, 480, 635, 760, 50, C.navy, R), 17, { off: 0.8 });
    add(rect(h, 480, 725, 430, 50, C.blue, R), 17, { off: 1.3 });
    add(txt(h, 'Reported overall', 1400, 705, { size: 30, weight: 700, color: C.navy, parent: R }), 17, { off: 1.6 });
    add(soft(h, 960, 880, 880, 120, '', { parent: R }), 18, { off: 0.8 });
    add(txt(h, 'One benchmark, mostly reversed', 790, 880, { size: 28, parent: R }), 18, { off: 0.8 });
    add(rect(h, 1110, 848, 130, 24, C.navy, R), 18, { off: 1.3 });
    add(rect(h, 1110, 892, 230, 24, C.blue, R), 18, { off: 1.6 });
    add(txt(h, 'Source: Jafari, Allan and Iyyer, arXiv, April 2026', 960, 1000, { size: 24, color: C.grey, parent: R }), 14, { off: 0.5, dy: 0 });

    // phase D: the repaired output (lines 19-24)
    const P = h.group();
    add(txt(h, 'Repaired output', 480, 250, { size: 44, weight: 700, color: C.navy, parent: P }), 19, { off: 0.5 });
    const line = (y, s, l, off, extra) => add(tile(h, 480, y, 560, 72, s, Object.assign({ parent: P, size: 28 }, extra)), l, Object.assign({ off }, extra && extra.t));
    line(335, 'Late delivery', 19, 0.6);
    line(420, 'Return request', 19, 0.8);
    line(505, 'Damaged item', 19, 1.6, { stroke: C.blue, sw: 5 });
    line(590, 'Duplicate charge', 19, 2.4, { stroke: C.blue, sw: 5 });
    line(675, 'No order number', 19, 1.0);
    add(ring(h, 195, 634, 570, 82, P), 20, { dy: 0, out: 21 });
    [['Payment failed', 780], ['Refund issued', 865]].forEach(([s, y], k) => {
      add(tile(h, 480, y, 560, 72, s, { parent: P, size: 28, color: C.grey, fill: C.tint1 }), 19, { off: 1.2 + k * 0.2, out: 22 });
      add(h.line(`M320,${y} L640,${y}`, { parent: P, color: C.navy, w: 5 }), 21, { off: 0.5 + k * 0.7, dy: 0, out: 22 });
    });
    [['Precision', 420, '5 of 5'], ['Recall', 590, '4 of 4']].forEach(([s, y, v], k) => {
      add(txt(h, s, 1000, y - 45, { anchor: 'start', parent: P }), 22, { off: k * 0.5 });
      add(rect(h, 1000, y - 12, 640, 50, k ? C.blue : C.navy, P), 22, { off: 0.3 + k * 0.6 });
      add(txt(h, v, 1640, y - 45, { size: 38, weight: 700, color: C.navy, anchor: 'end', parent: P }), 22, { off: 0.3 + k * 0.6 });
    });
    add(txt(h, 'This one ticket', 1320, 700, { color: C.grey, parent: P }), 22, { off: 1.5 });
    add(tile(h, 1320, 830, 640, 130, '', { parent: P, stroke: C.navy, sw: 4, dash: true }), 23);
    add(txt(h, 'Cause of double charge', 1320, 805, { size: 32, parent: P }), 23);
    add(txt(h, 'Unknown', 1320, 855, { size: 34, weight: 700, color: C.navy, parent: P }), 23, { off: 1.5 });
    add(txt(h, 'Not in the ticket', 1320, 940, { color: C.grey, parent: P }), 24, { off: 0.4 });
    return { A, B, R, P, pBar };
  }, (h, s) => {
    phase(h, s.A, 0, 7); phase(h, s.B, 7, 14); phase(h, s.R, 14, 19); phase(h, s.P, 19);
    s.pBar.setAttribute('width', 336 + 224 * h.seg(10, 0.5, 1.0));
  });

  /* ------------------------------------------------------------------ s07 sample */
  SCENES.s07 = scene((h, add) => {
    // phase A: sample against all inputs (lines 0-9)
    const A = h.group();
    const big = h.group(A);
    add(h.el('circle', { cx: 760, cy: 600, r: 375, fill: C.tint1, stroke: C.blue, 'stroke-width': 5 }, big), 2);
    add(txt(h, 'All inputs', 760, 285, { size: 38, weight: 700, color: C.navy, parent: big }), 2);
    add(h.circle(660, 640, 165, { fill: C.white, stroke: C.navy, sw: 6, parent: A }), 0);
    add(txt(h, 'Gold set', 660, 570, { size: 38, weight: 700, color: C.navy, parent: A }), 0);
    [0, 1, 2, 3, 4, 5].forEach(k => add(h.circle(590 + (k % 3) * 70, 640 + Math.floor(k / 3) * 60, 17, { fill: C.blue, parent: A }), 1, { off: k * 0.2 }));
    add(h.el('circle', { cx: 760, cy: 600, r: 375, fill: 'none', stroke: C.navy, 'stroke-width': 9 }, big), 3, { dy: 0, out: 4 });
    add(h.el('circle', { cx: 660, cy: 640, r: 165, fill: 'none', stroke: C.blue, 'stroke-width': 14 }, A), 3, { off: 0.7, dy: 0, out: 4 });
    add(txt(h, 'Production inputs', 1500, 290, { color: C.grey, parent: A }), 3, { out: 4 });
    add(path(h, 'M1390,300 L1040,430', A, C.tint3), 3, { out: 4, dy: 0 });
    add(h.el('circle', { cx: 930, cy: 490, r: 112, fill: C.white, stroke: C.navy, 'stroke-width': 6, 'stroke-dasharray': '14 12' }, big), 4);
    add(txt(h, 'Coverage gap', 1500, 360, { size: 38, weight: 700, color: C.navy, parent: A }), 4);
    add(path(h, 'M1280,362 L1052,450', big, C.navy), 4, { off: 0.4, dy: 0 });
    add(txt(h, 'Never sampled', 930, 490, { size: 22, color: C.navy, parent: big }), 5, { off: 0.4 });
    add(path(h, 'M960,800 L1600,800', A, C.navy), 6, { dy: 0 });
    add(h.el('path', { d: 'M1630,800 L1594,780 L1594,820 Z', fill: C.navy }, A), 6, { off: 1.0 });
    add(txt(h, 'Distribution shift', 1450, 745, { size: 38, weight: 700, color: C.navy, parent: A }), 6, { off: 0.4 });
    add(txt(h, 'Live mix moves', 1450, 865, { color: C.grey, parent: A }), 7, { off: 0.5 });
    add(h.el('circle', { cx: 660, cy: 640, r: 186, fill: 'none', stroke: C.navy, 'stroke-width': 8 }, A), 8, { dy: 0 });
    add(solid(h, 210, 640, 220, 70, 'Measured', { parent: A }), 8, { off: 0.5 });
    add(tile(h, 1500, 560, 420, 80, 'Outside unchecked', { parent: A, stroke: C.navy, sw: 4, dash: true }), 9);

    // phase B: the study (lines 10-14)
    const B = h.group();
    add(txt(h, 'Dartmouth College', 960, 265, { size: 44, weight: 700, color: C.navy, parent: B }), 10, { off: 0.5 });
    add(txt(h, '192', 480, 450, { size: 150, weight: 700, color: C.navy, parent: B }), 11);
    add(txt(h, 'Prompt shift settings', 480, 565, { parent: B }), 11, { off: 0.5 });
    ['Time', 'User group', 'Geography'].forEach((s, k) =>
      add(soft(h, 1360, 370 + k * 105, 440, 80, s, { parent: B, size: 32 }), 12, { off: k * 0.6 }));
    add(txt(h, 'Performance', 420, 690, { color: C.grey, parent: B }), 14);
    add(txt(h, 'Sampled mix', 620, 760, { anchor: 'end', parent: B }), 14, { off: 0.2 });
    add(txt(h, 'Moderate shift', 620, 860, { anchor: 'end', parent: B }), 14, { off: 0.9 });
    add(rect(h, 660, 735, 760, 50, C.navy, B), 14, { off: 0.3 });
    add(rect(h, 660, 835, 400, 50, C.blue, B), 14, { off: 1.1 });
    add(txt(h, 'Large drop', 1260, 860, { size: 34, weight: 700, color: C.navy, parent: B }), 14, { off: 1.6 });
    add(txt(h, 'Source: Seegmiller and Preum, arXiv, April 2026', 960, 990, { size: 24, color: C.grey, parent: B }), 10, { off: 0.5, dy: 0 });

    // phase C: support triage (lines 15-18)
    const D = h.group();
    add(tile(h, 490, 500, 700, 470, '', { parent: D, stroke: C.navy, sw: 5 }), 15, { off: 0.5 });
    add(txt(h, 'Triage gold set', 490, 310, { size: 38, weight: 700, color: C.navy, parent: D }), 15, { off: 0.5 });
    [0, 1, 2].forEach(k => add(soft(h, 490, 410 + k * 100, 540, 76, 'Late delivery ticket', { parent: D }), 16, { off: k * 0.3 }));
    add(solid(h, 490, 800, 320, 70, 'Scores well', { parent: D }), 16, { off: 1.8 });
    add(tile(h, 1390, 370, 620, 110, 'Disputed charge ticket', { parent: D, stroke: C.navy, sw: 4, dash: true, size: 34 }), 17);
    add(txt(h, 'Nothing revealed', 1390, 465, { color: C.grey, parent: D }), 17, { off: 0.6 });
    add(txt(h, 'Live ticket mix', 1390, 585, { size: 32, weight: 700, color: C.navy, parent: D }), 18, { off: 0.2 });
    const mix = ['Delivery', 'Returns', 'Payments'].map((s, k) => {
      const y = 660 + k * 90;
      add(txt(h, s, 1270, y, { anchor: 'end', parent: D }), 18, { off: 0.3 });
      const b = rect(h, 1300, y - 20, 100, 40, k ? C.blue : C.navy, D);
      add(b, 18, { off: 0.4, dy: 0 });
      return b;
    });
    add(txt(h, 'Sale period', 1180, 950, { color: C.grey, parent: D }), 18, { off: 1.0 });
    add(txt(h, 'New returns policy', 1560, 950, { color: C.grey, parent: D }), 18, { off: 1.6 });

    // phase D: respond and report (lines 19-23)
    const E = h.group();
    add(tile(h, 450, 560, 660, 520, '', { parent: E, stroke: C.navy, sw: 5 }), 19, { off: 0.5 });
    add(txt(h, 'Gold set', 450, 345, { size: 38, weight: 700, color: C.navy, parent: E }), 19, { off: 0.5 });
    add(soft(h, 450, 440, 540, 80, 'Late delivery', { parent: E }), 19, { off: 0.6 });
    ['Disputed charge', 'Returns policy case'].forEach((s, k) =>
      add(tile(h, 450, 550 + k * 110, 540, 80, s, { parent: E, stroke: C.blue, sw: 5 }), 19, { off: 1.2 + k * 0.5, dx: -40 }));
    add(txt(h, 'Vetted references added', 450, 760, { color: C.grey, parent: E }), 19, { off: 2.2 });
    add(tile(h, 1340, 570, 760, 640, '', { parent: E }), 20);
    add(txt(h, 'Misses by category', 1340, 310, { size: 38, weight: 700, color: C.navy, parent: E }), 20);
    ['Delivery', 'Returns', 'Payments', 'Untested'].forEach((s, k) =>
      add(tile(h, 1340, 430 + k * 125, 640, 96, s, { parent: E, size: 34, dash: k === 3, stroke: k === 3 ? C.navy : C.tint2 }), 21, { off: k * 0.6 }));
    add(ring(h, 1008, 747, 664, 116, E), 22, { dy: 0 });
    add(solid(h, 1340, 965, 420, 70, 'Limit made explicit', { parent: E }), 23);
    return { A, B, D, E, big, mix };
  }, (h, s) => {
    phase(h, s.A, 0, 10); phase(h, s.B, 10, 15); phase(h, s.D, 15, 19); phase(h, s.E, 19);
    h.set(s.big, { x: 70 * h.seg(6, 0.6, 2.2) });
    const q = h.seg(18, 1.2, 1.6);
    [[380, 180], [120, 340], [110, 200]].forEach(([a, b], k) => s.mix[k].setAttribute('width', a + (b - a) * q));
  });

  /* ------------------------------------------------------------------ s08 summary */
  SCENES.s08 = scene((h, add) => {
    const Y = [300, 460, 620, 780];
    const tiles = [
      ['Every statement needs support', 0, 0.3],
      ['Vetted facts, kept from the model', 2, 0.3],
      ['Read precision and recall together', 4, 0.6],
      ['A sample, with gaps and shift', 7, 0.3]
    ];
    tiles.forEach(([s, l, off], i) => {
      add(tile(h, 610, Y[i], 980, 120, '', {}), l, { off });
      add(h.circle(200, Y[i], 34, { fill: C.navy }), l, { off });
      add(txt(h, String(i + 1), 200, Y[i] + 1, { size: 32, weight: 700, color: C.white }), l, { off });
      add(txt(h, s, 270, Y[i], { size: 36, weight: 700, color: C.navy, anchor: 'start' }), l, { off });
      add(ring(h, 120, Y[i] - 60, 980, 120), 12, { off: 0.2, dy: 0 });
    });
    const pg = page(h, add, 1260, 250, 440, 480, undefined);
    add(pg.g, 0);
    [0, 1, 2, 3, 4].forEach(k => add(h.circle(1280 + 0, 250 + 75 + k * 82.6, 12, { fill: C.blue }), 1, { off: k * 0.3, out: 3 }));
    add(solid(h, 1480, 790, 380, 70, 'Reference key', { size: 28 }), 2, { off: 1.2, out: 4 });
    add(path(h, 'M1480,752 L1480,735'), 3, { dy: 0, out: 4 });
    [['Precision', 790, 380, C.navy], ['Recall', 850, 190, C.blue]].forEach(([s, y, w, col], k) => {
      add(txt(h, s, 1400, y, { size: 28, anchor: 'end' }), 4, { off: 0.6 + k * 0.3, out: 7 });
      add(rect(h, 1420, y - 16, 380, 32, C.tint2), 4, { off: 0.6 + k * 0.3, out: 7 });
      add(rect(h, 1420, y - 16, w, 32, col), 5, { off: 0.5 + k * 0.8, out: 7 });
    });
    add(h.el('circle', { cx: 1420, cy: 870, r: 95, fill: C.tint1, stroke: C.blue, 'stroke-width': 5 }), 7, { off: 0.8, out: 9 });
    add(h.circle(1400, 885, 42, { fill: C.navy }), 7, { off: 1.1, out: 9 });
    add(txt(h, 'Gaps and shift', 1650, 870, { size: 28 }), 8, { out: 9 });
    add(tile(h, 1480, 880, 440, 190, '', {}), 9, { off: 0.5, out: 11 });
    add(txt(h, 'Evaluation report', 1480, 820, { size: 30, weight: 700, color: C.navy }), 9, { off: 0.5, out: 11 });
    add(rect(h, 1300, 855, 200, 20, C.tint2), 9, { off: 0.8, out: 11 });
    add(tile(h, 1480, 930, 380, 56, 'Untested', { size: 26, stroke: C.navy, sw: 4, dash: true, shadow: false }), 9, { off: 1.4, out: 11 });
    add(ring(h, 1282, 894, 396, 72), 10, { dy: 0, out: 11 });
    [1, 3].forEach(k => add(h.el('rect', { x: 1296, y: 250 + 62 + k * 82.6 - 10, width: 368, height: 46, rx: 12, fill: C.white, stroke: C.navy, 'stroke-width': 5, 'stroke-dasharray': '12 10' }), 11, { off: k * 0.3, dy: 0 }));
    add(txt(h, 'Never covered', 1480, 790, { size: 32, weight: 700, color: C.navy }), 11, { off: 1.0 });
  });
})();
