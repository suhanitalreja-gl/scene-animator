/* scenes.js for Prompting, Discovery and Evaluations: Catching Hallucinations
 * One SCENES.<id> per scene in script.json. Rules: SKILL.md ("Scenes") and references/animation-patterns.md.
 * The intro and outro come from intro_outro.js (generated).
 * Every line index below is 0-based. A registry (R) sets every animated element on every update.
 */
(function () {
  const C = GL.C;

  /* ------------------------------------------------------------------ helpers */
  /* reg(h): collects animated elements; A(el, line, {off, d, until, uoff, dy, max}) */
  function scene(build) {
    return {
      build(h) {
        const items = [], extra = [];
        const A = (el, i, o = {}) => { items.push({ el, i, o }); return el; };
        build(h, A, extra);
        return { items, extra };
      },
      update(h, s) {
        for (const { el, i, o } of s.items) {
          const off = o.off === undefined ? 0 : o.off;
          const p = i < 0 ? 1 : h.seg(i, off, o.d || 0.55, 'out');
          const q = o.until === undefined ? 0 : h.seg(o.until, o.uoff || 0, 0.45);
          h.set(el, { o: p * (1 - q) * (o.max === undefined ? 1 : o.max), y: (o.dy === undefined ? 16 : o.dy) * (1 - p) });
        }
        s.extra.forEach(f => f(h));
      }
    };
  }
  const txt = (h, s, x, y, o = {}) => h.label(s, x, y, Object.assign({ size: 30, weight: 600, color: C.ink }, o));
  function tile(h, cx, cy, w, hh, lines, o = {}) {
    const g = h.group(o.parent);
    h.card(cx, cy, w, hh, { r: o.r === undefined ? 22 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
    const arr = [].concat(lines), size = o.size || 30, lh = o.lh || size * 1.35;
    arr.forEach((s, i) => txt(h, s, cx, cy + (i - (arr.length - 1) / 2) * lh + (o.dy || 0),
      { size, weight: o.weight || 600, color: o.color || C.ink, parent: g }));
    return g;
  }
  function pill(h, cx, cy, w, hh, s, o = {}) {
    return tile(h, cx, cy, w, hh, s, { r: hh / 2, fill: o.fill || C.navy, stroke: o.stroke || o.fill || C.navy, color: o.color || C.white,
      size: o.size || 28, weight: 700, shadow: false, parent: o.parent });
  }
  const soft = (h, cx, cy, w, hh, s, o = {}) => pill(h, cx, cy, w, hh, s, Object.assign({ fill: C.tint1, stroke: C.tint2, color: C.navy }, o));
  const ring = (h, cx, cy, w, hh, o = {}) => h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: o.r || 24,
    fill: 'none', stroke: o.color || C.blue, 'stroke-width': o.w || 6, 'stroke-dasharray': o.dash || null }, o.parent || h.g);
  const bar = (h, x, y, w, o = {}) => h.el('rect', { x, y: y - (o.h || 22) / 2, width: w, height: o.h || 22, rx: (o.h || 22) / 2, fill: o.fill || C.tint2 }, o.parent || h.g);
  const dline = (h, d) => h.dotted(d, { w: 7, color: C.blue });
  function head(h, x, y, ang, parent) {
    const g = h.group(parent);
    h.el('path', { d: 'M0,0 L-24,-14 L-24,14 Z', fill: C.blue, stroke: C.blue, 'stroke-width': 3, 'stroke-linejoin': 'round',
      transform: `translate(${x},${y}) rotate(${ang})` }, g);
    return g;
  }
  function stack(h, cx, cy, w, hh, parent) {
    const g = h.group(parent);
    for (let k = 2; k >= 0; k--) h.doc(cx + k * 22, cy - k * 22, w, hh, { parent: g });
    return g;
  }
  function magnifier(h, cx, cy, sc = 1) {
    const g = h.group();
    h.el('circle', { cx: cx - 6 * sc, cy: cy - 6 * sc, r: 24 * sc, fill: 'none', stroke: C.navy, 'stroke-width': 7 * sc }, g);
    h.el('line', { x1: cx + 12 * sc, y1: cy + 12 * sc, x2: cx + 34 * sc, y2: cy + 34 * sc, stroke: C.navy, 'stroke-width': 10 * sc, 'stroke-linecap': 'round' }, g);
    return g;
  }
  const lab = (h, s, x, y, o = {}) => txt(h, s, x, y, Object.assign({ size: 30, weight: 700, color: C.navy }, o));

  /* ------------------------------------------------------------------ 1. cover */
  SCENES.s01 = scene((h, A, X) => {
    const card = h.group();
    h.card(560, 450, 560, 440, { parent: card });
    lab(h, 'Draft answer', 560, 275, { parent: card });
    A(card, 0, { off: 0 });
    const ys = [350, 430, 510, 610], ws = [440, 390, 420, 410];
    ys.forEach((y, k) => A(bar(h, 320, y, ws[k], { h: 30 }), 0, { off: 0.4 + 0.3 * k }));
    const gold = h.group();
    h.card(560, 850, 560, 190, { fill: C.tint1, parent: gold });
    lab(h, 'Gold set', 560, 795, { parent: gold });
    A(gold, 0, { off: 1.6, until: 7 });
    [0, 1, 2, 3, 4].forEach(k => A(h.badge(360 + 100 * k, 875, 'ok', 26), 0, { off: 2.1 + 0.25 * k, until: 2, dy: 0 }));
    [0, 1, 2, 3, 4].forEach(k => A(h.circle(360 + 100 * k, 875, 24, { fill: C.blue }), 2, { off: 0.3 + 0.3 * k, until: 7, dy: 0 }));
    const st = stack(h, 1420, 440, 230, 250);
    A(st, 1, { off: 0 });
    A(lab(h, 'Source documents', 1442, 620), 1, { off: 0.3 });
    [0, 1, 2].forEach(k => A(dline(h, `M${320 + ws[k] + 16},${ys[k]} L1290,${380 + 55 * k}`), 1, { off: 0.8 + 0.25 * k, dy: 0 }));
    // the unsupported line: lit, then plain again while style offers no signal, then lit
    A(bar(h, 320, 610, ws[3], { h: 30, fill: C.navy }), 1, { off: 1.8, until: 4, dy: 0 });
    A(bar(h, 320, 610, ws[3], { h: 30, fill: C.navy }), 6, { off: 0, dy: 0 });
    A(lab(h, 'No support', 980, 610), 1, { off: 2.3, until: 4 });
    A(lab(h, 'No support', 980, 610), 6, { off: 0.3 });
    const person = h.group();
    h.person(1500, 850, 1.0, { parent: person });
    soft(h, 1160, 850, 340, 76, 'New question', { parent: person, size: 30 });
    A(person, 3, { off: 0, until: 7 });
    A(h.bot(170, 480, 0.95), 4, { off: 0, until: 6 });
    ys.forEach((y, k) => A(h.circle(320 + ws[k] - 4, y, 9, { fill: C.blue }), 4, { off: 0.5 + 0.4 * k, until: 6, dy: 0 }));
    A(lab(h, 'Same fluent style', 1070, 660), 5, { off: 0, until: 6 });
    A(pill(h, 1070, 720, 340, 80, 'Hallucination', { size: 36 }), 6, { off: 0.2, until: 9, uoff: 0 });
    // several forms, each with its own check
    [0, 1, 2, 3].forEach(k => {
      const x = 420 + 360 * k, g = h.group();
      h.card(x, 850, 300, 150, { parent: g });
      h.doc(x - 60, 850, 90, 100, { parent: g });
      g.appendChild(magnifier(h, x + 70, 846, 0.9));
      A(g, 7, { off: 0.3 + 0.45 * k, until: 8 });
    });
    const mg = magnifier(h, 700, 604, 1.4);
    const m = h.group(); m.appendChild(mg);
    X.push(h2 => {
      const move = h2.seg(9, 0, 1.4);
      h2.set(m, { o: h2.seg(8, 0.55, 0.6), x: 480 * (1 - move), y: 250 * (1 - move) });
    });
    A(pill(h, 1070, 760, 500, 80, 'Outside the gold set', { size: 32 }), 10, { off: 0.2 });
  });

  /* ------------------------------------------------------------------ 2. agenda */
  SCENES.s02 = scene((h, A) => {
    const rows = [270, 540, 710, 900];
    rows.forEach((y, k) => {
      const on = h.group();
      h.circle(160, y, 40, { fill: C.navy, parent: on });
      txt(h, String(k + 1), 160, y + 1, { size: 36, weight: 700, color: C.white, parent: on });
      A(on, [1, 5, 7, 9][k], { off: 0, dy: 0 });
    });
    // lines 1-2: which failure is it? then the four-way taxonomy
    const w = h.group();
    h.card(720, 540, 520, 300, { parent: w });
    lab(h, 'Which failure?', 720, 440, { size: 36, parent: w });
    [515, 575, 635].forEach((y, k) => bar(h, 520, y, [380, 300, 340][k], { h: 28, parent: w, fill: k === 1 ? C.navy : C.tint2 }));
    A(w, 0, { off: 0.3, until: 2 });
    A(magnifier(h, 900, 580, 2.2), 0, { off: 1.4, until: 2 });
    A(tile(h, 1400, 330, 300, 100, 'Taxonomy', { size: 36, fill: C.tint1 }), 1, { off: 0.1, until: 2 });
    [480, 590, 700, 810].forEach((y, k) => {
      A(dline(h, `M1300,385 L1300,${y} L1390,${y}`), 1, { off: 0.3 + 0.2 * k, until: 2, dy: 0 });
      A(soft(h, 1540, y, 280, 76, 'Type ' + ['one', 'two', 'three', 'four'][k]), 1, { off: 0.4 + 0.2 * k, until: 2 });
    });
    const item = (s, y, i, off) => A(lab(h, s, 235, y, { size: 38, anchor: 'start' }), i, { off });
    item('Define the types', 270, 2, 0);
    A(pill(h, 770, 270, 320, 66, 'hallucination'), 2, { off: 1.0 });
    A(soft(h, 400, 362, 330, 64, 'fabricated fact'), 3, { off: 0 });
    A(soft(h, 760, 362, 340, 64, 'wrong attribution'), 3, { off: 1.2 });
    A(soft(h, 470, 442, 420, 64, 'unsupported inference'), 4, { off: 0 });
    A(soft(h, 920, 442, 420, 64, 'outdated information'), 4, { off: 1.4 });
    item('Check against sources', 540, 5, 0);
    A(tile(h, 1150, 540, 200, 90, 'Claim', { fill: C.tint1 }), 5, { off: 1.2 });
    A(dline(h, 'M1265,540 L1455,540'), 6, { off: 0, dy: 0 });
    A(tile(h, 1610, 540, 280, 90, 'Passage', { fill: C.tint1 }), 6, { off: 0.5 });
    item('Compare three checks', 710, 7, 0);
    ['Repeated runs', 'Model judge', 'Human spot check'].forEach((s, k) => {
      const x = [930, 1270, 1630][k], w = [300, 280, 360][k];
      A(soft(h, x, 710, w, 72, s), 7, { off: 1.0 + 0.9 * k });
      A(ring(h, x, 710, w + 16, 88, { r: 44, dash: '60 36', w: 5 }), 8, { off: 0.2 * k, dy: 0 });
    });
    item('Repair the answer', 900, 9, 0);
    const d = h.group();
    h.card(1150, 900, 420, 150, { parent: d });
    [0, 1, 2].forEach(k => bar(h, 990, 860 + 40 * k, [320, 280, 240][k], { parent: d }));
    A(d, 9, { off: 1.0 });
    A(h.badge(1340, 960, 'ok', 30), 9, { off: 2.0 });
  });

  /* ------------------------------------------------------------------ 3. definition: four types */
  SCENES.s03 = scene((h, A) => {
    A(lab(h, 'Hallucination', 960, 250, { size: 68 }), 0, { off: 0, until: 12 });
    A(txt(h, 'Stated as fact, without adequate support', 960, 325, { size: 32 }), 0, { off: 1.4, until: 12 });
    A(txt(h, 'or in conflict with the available evidence', 960, 372, { size: 32 }), 1, { off: 1.0, until: 12 });
    const st = h.group();
    h.card(560, 640, 520, 200, { parent: st });
    txt(h, 'Generated statement', 560, 600, { size: 30, weight: 700, color: C.navy, parent: st });
    bar(h, 370, 655, 380, { parent: st }); bar(h, 370, 695, 300, { parent: st });
    A(st, 0, { off: 0.8, until: 2 });
    A(dline(h, 'M840,640 L1090,640'), 1, { off: 0.3, until: 2, dy: 0 });
    A(stack(h, 1320, 660, 210, 220), 1, { off: 0, until: 2 });
    A(h.badge(965, 640, 'stop', 34), 1, { off: 1.6, until: 2 });
    A(lab(h, 'No adequate support', 965, 830), 1, { off: 1.8, until: 2 });
    const xs = [300, 740, 1180, 1620];
    const cardAt = [3, 6, 8, 10];
    xs.forEach((x, k) => A(ring(h, x, 620, 390, 370, { color: C.tint3, dash: '14 12', w: 4 }), 2, { off: 0.3 + 0.35 * k, until: cardAt[k], dy: 0 }));
    xs.forEach((x, k) => {
      const g = h.group();
      soft(h, x, 540, 250, 76, 'Type ' + ['one', 'two', 'three', 'four'][k], { parent: g });
      g.appendChild(dline(h, `M${x},590 L${x},650`));
      pill(h, x, 700, 250, 76, 'Its own check', { parent: g });
      A(g, 2, { off: 0.5 + 0.35 * k, until: cardAt[k] });
    });
    const names = ['Fabricated fact', 'Wrong attribution', 'Unsupported inference', 'Outdated information'];
    xs.forEach((x, k) => {
      const g = h.group();
      h.card(x, 620, 390, 370, { parent: g });
      lab(h, names[k], x, 475, { size: 28, parent: g });
      A(g, cardAt[k], { off: k === 0 ? 0 : 0.1, until: 12 });
    });
    // 1: an entity that does not exist
    const e = h.group();
    ring(h, 300, 615, 170, 180, { color: C.blue, dash: '16 12', w: 5, parent: e });
    txt(h, '?', 300, 617, { size: 92, weight: 700, color: C.blue, parent: e });
    A(e, 3, { off: 0.5, until: 12 });
    A(txt(h, 'Does not exist', 300, 755, { size: 28 }), 4, { off: 0.3, until: 12 });
    A(magnifier(h, 385, 690, 1.3), 5, { off: 0.2, until: 12 });
    // 2: a claim credited to a source that does not contain it
    const c = h.group();
    soft(h, 740, 550, 200, 62, 'Claim', { parent: c });
    h.card(740, 700, 240, 130, { parent: c });
    [0, 1, 2].forEach(j => bar(h, 650, 668 + 32 * j, [180, 150, 120][j], { h: 14, parent: c }));
    A(c, 6, { off: 0.8, until: 12 });
    A(dline(h, 'M740,592 L740,628'), 6, { off: 0.8, until: 12, dy: 0 });
    const n = h.group();
    h.card(740, 700, 240, 130, { parent: n });
    txt(h, 'Not in it', 740, 700, { size: 30, weight: 700, color: C.navy, parent: n });
    A(n, 7, { off: 0.8, until: 12, dy: 0 });
    // 3: a conclusion without its premise
    const u = h.group();
    ring(h, 1180, 560, 270, 80, { dash: '14 10', w: 5, parent: u });
    txt(h, 'No premise', 1180, 560, { size: 28, color: C.grey, parent: u });
    A(u, 9, { off: 0, until: 12 });
    A(dline(h, 'M1180,610 L1180,655'), 8, { off: 1.6, until: 12, dy: 0 });
    A(tile(h, 1180, 710, 270, 90, 'Conclusion', { fill: C.tint1 }), 8, { off: 1.0, until: 12 });
    // 4: once correct, now shown as current
    A(tile(h, 1530, 640, 160, 150, ['Once', 'correct'], { size: 28, fill: C.tint1 }), 10, { off: 0.9, until: 12 });
    A(dline(h, 'M1615,640 L1640,640'), 11, { off: 0.2, until: 12, dy: 0 });
    A(tile(h, 1722, 640, 160, 150, ['Shown as', 'current'], { size: 26 }), 11, { off: 0.3, until: 12 });
    const tags = [['Search for', 'the original'], ['Open the', 'named source'], ['Ask for', 'the premise'], ['Compare', 'effective dates']];
    [5, 7, 9, 11].forEach((i, k) => A(tile(h, xs[k], 880, 330, 110, tags[k], { size: 30, fill: C.navy, stroke: C.navy, color: C.white, shadow: false }), i, { off: 1.2, until: 12 }));

    // the HR policy assistant
    const b = h.group();
    h.bot(230, 330, 1.1, { parent: b });
    lab(h, 'HR assistant', 230, 450, { parent: b });
    A(b, 12, { off: 0.6 });
    const docs = h.group();
    stack(h, 1650, 330, 130, 140, docs);
    lab(h, 'HR policy documents', 1640, 450, { size: 26, parent: docs });
    A(docs, 13, { off: 0 });
    A(dline(h, 'M1540,330 L1475,330'), 13, { off: 0.6, dy: 0 });
    const q = h.group();
    h.card(950, 325, 1030, 170, { parent: q });
    lab(h, 'Draft answer', 950, 280, { size: 28, parent: q });
    txt(h, '“Unused leave carries over until the end of March.”', 950, 350, { size: 34, parent: q });
    A(q, 14, { off: 0 });
    const vx = [300, 740, 1180, 1620];
    const at = [15, 16, 18, 20];
    const when = [[15, 0], [16, 0], [18, 0], [19, 1.0]];
    vx.forEach((x, k) => {
      const g = h.group();
      h.card(x, 730, 400, 320, { parent: g });
      lab(h, names[k], x, 610, { size: 28, parent: g });
      A(g, when[k][0], { off: when[k][1] });
    });
    const f = h.group();
    ring(h, 300, 715, 200, 130, { dash: '14 10', w: 5, parent: f });
    txt(h, 'Circular', 300, 715, { size: 30, parent: f });
    txt(h, 'HR never issued it', 300, 840, { size: 28, parent: f });
    A(f, 15, { off: 0.9 });
    A(tile(h, 740, 715, 280, 110, 'Travel policy', { fill: C.tint1 }), 16, { off: 0.6 });
    A(txt(h, 'No mention of leave', 740, 840, { size: 28 }), 17, { off: 0.3 });
    const l = h.group();
    [0, 1, 2].forEach(j => soft(h, 1180, 668 + 50 * j, 270, 42, 'Late approval', { size: 22, parent: l }));
    A(l, 18, { off: 0.6 });
    A(pill(h, 1180, 840, 270, 58, 'Read as a rule', { size: 28 }), 19, { off: 0 });
    A(tile(h, 1620, 715, 300, 130, ['Superseded', 'leave policy'], { fill: C.tint1 }), 19, { off: 1.6 });
    A(txt(h, 'Quoted as current', 1620, 840, { size: 28 }), 19, { off: 2.2 });
    A(pill(h, 700, 470, 420, 58, 'Unsupported inference', { size: 26 }), 20, { off: 0 });
    A(pill(h, 1180, 470, 420, 58, 'Outdated information', { size: 26 }), 20, { off: 0.6 });
    A(lab(h, 'No frequency claim', 960, 955, { size: 34 }), 21, { off: 0.3 });
  });

  /* ------------------------------------------------------------------ 4. verification against the source */
  SCENES.s04 = scene((h, A) => {
    // phase 0: every type goes back to evidence
    const names = ['Fabricated fact', 'Wrong attribution', 'Unsupported inference', 'Outdated information'];
    const pos = [[420, 350], [1500, 350], [420, 850], [1500, 850]];
    pos.forEach(([x, y], k) => {
      A(soft(h, x, y, 440, 80, names[k], { size: 30 }), 0, { off: 0.2 + 0.3 * k, until: 2 });
      const sx = x < 960 ? x + 230 : x - 230, ex = x < 960 ? 850 : 1070;
      A(dline(h, `M${sx},${y} L${ex},${y < 600 ? 540 : 660}`), 0, { off: 1.4 + 0.2 * k, until: 2, dy: 0 });
    });
    A(h.doc(960, 600, 180, 210), 0, { off: 0, until: 2 });
    A(ring(h, 960, 600, 210, 240), 1, { off: 0.3, until: 2, dy: 0 });
    A(lab(h, 'The source', 960, 750), 1, { off: 0.3, until: 2 });

    // phase 1: five attributes
    A(tile(h, 420, 340, 440, 150, 'The claim', { fill: C.tint1, size: 36 }), 2, { off: 0.55, until: 10 });
    A(tile(h, 1500, 340, 440, 150, 'Supporting passage', { size: 34 }), 2, { off: 1.2, until: 10 });
    A(dline(h, 'M655,340 L1265,340'), 2, { off: 1.8, until: 9, dy: 0 });
    A(lab(h, 'Looks like support', 960, 295), 8, { off: 1.4, until: 9 });
    A(h.badge(960, 340, 'stop', 40), 9, { off: 0, until: 10 });
    A(lab(h, 'Supports nothing', 960, 425), 9, { off: 0.2, until: 10 });
    const at = ['Entity', 'Date', 'Quantity', 'Scope', 'Speaker'];
    const sub = [['Who or', 'what'], ['Matches', 'exactly'], ['Matches', 'exactly'], ['Population', 'and period'], ['Has the', 'authority']];
    const when = [[4, 0], [5, 0], [5, 1.3], [6, 0], [7, 0]];
    at.forEach((s, k) => {
      const x = 300 + 330 * k;
      const g = h.group();
      h.card(x, 700, 300, 320, { parent: g });
      lab(h, s, x, 590, { size: 34, parent: g });
      h.el('rect', { x: x - 34, y: 640, width: 68, height: 68, rx: 14, fill: C.white, stroke: C.tint3, 'stroke-width': 6 }, g);
      A(g, 3, { off: 0.2 + 0.25 * k, until: 10 });
      A(h.badge(x, 674, 'ok', 36), when[k][0], { off: when[k][1] + 0.3, until: k === 3 ? 8 : 10, dy: 0 });
      A(tile(h, x, 790, 250, 100, sub[k], { size: 28, fill: C.tint1, shadow: false }), when[k][0], { off: when[k][1], until: 10 });
      A(ring(h, x, 700, 300, 320), when[k][0], { off: when[k][1], until: [5, 6, 6, 7, 8][k], dy: 0 });
    });
    A(h.badge(1290, 674, 'stop', 36), 8, { off: 0.4, until: 10, dy: 0 });
    A(ring(h, 1290, 700, 300, 320, { color: C.red }), 8, { off: 0.4, until: 10, dy: 0 });

    // phase 2: citations and locators
    A(tile(h, 380, 520, 480, 150, 'The sentence', { fill: C.tint1, size: 36 }), 10, { off: 0.55, until: 15 });
    A(tile(h, 1400, 330, 420, 100, 'Citation', { size: 36 }), 10, { off: 1.0, until: 12 });
    A(pill(h, 380, 680, 340, 70, 'Needs a locator', { size: 30 }), 11, { off: 0.2, until: 15 });
    const d = h.group();
    h.card(1400, 620, 560, 560, { parent: d });
    lab(h, 'Document', 1400, 385, { parent: d });
    [440, 495, 550, 690, 745, 800, 855].forEach((y, j) => bar(h, 1170, y, [440, 390, 420, 430, 360, 410, 300][j], { parent: d }));
    A(d, 12, { off: 0.3, until: 15 });
    const pz = h.group();
    h.card(1400, 620, 500, 90, { fill: C.tint1, stroke: C.blue, sw: 4, shadow: false, parent: pz });
    txt(h, 'Passage at this position', 1400, 620, { size: 30, parent: pz });
    A(pz, 12, { off: 1.6, until: 15 });
    A(dline(h, 'M635,540 L1120,615'), 13, { off: 0.3, until: 15, dy: 0 });
    A(head(h, 1142, 618, 9), 13, { off: 1.0, until: 15, dy: 0 });
    A(h.badge(880, 578, 'stop', 40), 14, { off: 0.2, until: 15 });
    A(lab(h, 'Does not entail it', 880, 500), 14, { off: 0.4, until: 15 });

    // phase 3: the carry-over claim
    const cl = h.group();
    h.card(960, 320, 1060, 180, { parent: cl });
    lab(h, 'Carry-over claim', 960, 272, { size: 28, parent: cl });
    A(cl, 15, { off: 0.55, until: 20 });
    A(txt(h, 'Unused leave carries over', 760, 355, { size: 34 }), 15, { off: 0.8, until: 20 });
    const date = h.group();
    txt(h, 'until the end of March.', 1197, 355, { size: 34, parent: date });
    A(date, 15, { off: 0.8, until: 18, uoff: 0.8, dy: 0 });
    A(h.el('line', { x1: 994, y1: 357, x2: 1402, y2: 357, stroke: C.red, 'stroke-width': 6 }), 18, { off: 0.1, until: 18, uoff: 0.8, dy: 0 });
    const gone = h.group();
    ring(h, 1197, 355, 420, 56, { dash: '14 10', w: 4, color: C.red, r: 16, parent: gone });
    txt(h, 'date removed', 1197, 355, { size: 26, color: C.red, parent: gone });
    A(gone, 18, { off: 1.3, until: 20, dy: 0 });
    const dn = ['Leave policy', 'Travel policy', 'HR circulars'];
    [440, 960, 1480].forEach((x, k) => {
      const w = [15, 16, 16][k], off = [1.6, 0, 1.0][k];
      A(dline(h, `M${960 + (x - 960) * 0.45},425 L${x},545`), w, { off, until: 20, dy: 0 });
      const g = h.group();
      h.card(x, 650, 360, 190, { parent: g });
      h.doc(x, 620, 100, 90, { parent: g });
      lab(h, dn[k], x, 705, { parent: g });
      A(g, w, { off: off + 0.3, until: 20 });
      A(soft(h, x, 790, 280, 62, 'No passage', { size: 28 }), 17, { off: 0.3 + 0.4 * k, until: 20 });
    });
    const po = h.group();
    h.person(560, 900, 0.9, { parent: po });
    lab(h, 'Policy owner', 730, 920, { parent: po });
    A(po, 19, { off: 0, until: 20 });
    A(pill(h, 1240, 920, 440, 80, 'Remove, ask HR', { size: 34 }), 19, { off: 0.9, until: 20 });
    A(h.badge(1440, 290, 'stop', 32), 18, { off: 0.6, until: 20 });

    // phase 4: one at a time against thousands
    for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) {
      const x = 320 + 160 * c, y = 300 + 125 * r;
      const first = r === 2 && c === 4;
      A(h.doc(x, y, 110, 90), first ? 20 : 21, { off: first ? 0.55 : 0.1 + 0.05 * (r + c) });
    }
    A(ring(h, 960, 550, 140, 116, { color: C.navy, w: 8 }), 20, { off: 1.0, dy: 0 });
    A(lab(h, 'One claim at a time', 960, 930, { size: 34 }), 20, { off: 1.2, until: 21 });
    A(lab(h, 'Thousands in production', 960, 930, { size: 34 }), 21, { off: 0.6 });
  });

  /* ------------------------------------------------------------------ 5. sampling and judging */
  SCENES.s05 = scene((h, A) => {
    // the table that accumulates
    A(lab(h, 'Catches', 850, 680, { size: 32 }), 2, { off: 0.2 });
    A(lab(h, 'Misses', 1450, 680, { size: 32 }), 2, { off: 0.2 });
    const names = ['Repeated runs', 'Model judge', 'Human spot check'];
    const rows = [750, 850, 950];
    const lit = [[3, 8], [8, 14], [14, 19]];
    rows.forEach((y, k) => {
      A(soft(h, 310, y, 400, 76, names[k], { size: 30 }), 2, { off: 0.5 + 0.35 * k });
      A(ring(h, 310, y, 412, 88, { color: C.navy, r: 44 }), lit[k][0], { until: lit[k][1], dy: 0 });
      A(ring(h, 310, y, 412, 88, { color: C.navy, r: 44 }), 22, { off: 0.2, dy: 0 });
    });
    const cell = (s, x, y, i, off) => A(tile(h, x, y, 540, 76, s, { size: 28 }), i, { off });
    cell('Claims that change', 850, 750, 5, 1.2);
    cell('The same falsehood', 1450, 750, 7, 0.8);
    cell('Grades at scale', 850, 850, 9, 1.0);
    cell('Three judge biases', 1450, 850, 11, 0.6);
    cell('High-impact statements', 850, 950, 15, 1.2);
    cell('Cases nobody read', 1450, 950, 18, 1.2);

    // phase 0
    for (let k = 0; k < 14; k++) {
      const x = 620 + 75 * (k % 5) + 12 * Math.floor(k / 5), y = 500 - 90 * Math.floor(k / 5);
      A(h.doc(x, y, 68, 80), 0, { off: 0.1 * k, until: 3 });
    }
    A(h.person(1300, 420, 1.2), 0, { off: 0, until: 3 });
    A(lab(h, 'One reviewer', 1300, 565), 0, { off: 0.3, until: 3 });
    A(pill(h, 1580, 340, 240, 70, 'Sample', { size: 30 }), 1, { off: 0, until: 3 });
    A(pill(h, 1580, 440, 240, 70, 'Automate', { size: 30 }), 1, { off: 0.8, until: 3 });

    // phase 1: the same prompt several times
    A(tile(h, 320, 400, 340, 130, 'Same prompt', { fill: C.tint1, size: 34 }), 4, { off: 0.2, until: 8 });
    A(lab(h, 'Self-consistency', 320, 260, { size: 36 }), 3, { off: 0.3, until: 8 });
    const runs = ['Run one', 'Run two', 'Run three'];
    [850, 1220, 1590].forEach((x, k) => {
      A(dline(h, `M500,400 C560,400 600,230 ${x - 40},250`), 4, { off: 0.6 + 0.3 * k, until: 8, dy: 0 });
      const g = h.group();
      h.card(x, 420, 320, 290, { parent: g });
      lab(h, runs[k], x, 320, { parent: g });
      bar(h, x - 120, 375, 240, { parent: g }); bar(h, x - 120, 415, 190, { parent: g });
      A(g, 4, { off: 0.9 + 0.3 * k, until: 8 });
      A(soft(h, x, 495, 260, 64, ['Detail A', 'Detail B', 'Detail C'][k], { size: 28 }), 5, { off: 0.2 + 0.25 * k, until: 7 });
      A(ring(h, x, 495, 280, 82, { color: C.yellow, r: 40 }), 5, { off: 1.2, until: 7, dy: 0 });
      A(pill(h, x, 495, 260, 64, 'Same wrong detail', { size: 22 }), 7, { off: 0.6, until: 8, dy: 0 });
    });
    A(lab(h, 'Flagged: the runs differ', 1220, 610), 5, { off: 1.5, until: 6 });
    A(lab(h, 'A guess tends to vary', 1220, 610), 6, { off: 0.2, until: 7 });
    A(lab(h, 'Every run agrees, no flag', 1220, 610), 7, { off: 1.2, until: 8 });

    // phase 2: LLM as judge
    const j = h.group();
    h.bot(300, 370, 1.2, { parent: j });
    lab(h, 'Judge model', 300, 510, { parent: j });
    A(j, 8, { off: 0.55, until: 14 });
    [270, 390, 510].forEach((y, k) => {
      const g = h.group();
      h.card(750, y, 440, 96, { parent: g });
      bar(h, 560, y - 16, 300, { h: 18, parent: g }); bar(h, 560, y + 18, 220, { h: 18, parent: g });
      A(g, 8, { off: 0.9 + 0.3 * k, until: 14 });
      A(h.badge(925, y, k === 1 ? 'stop' : 'ok', 26), 8, { off: 2.2 + 0.4 * k, until: 14 });
      A(dline(h, `M400,370 L515,${y}`), 8, { off: 1.6, until: 14, dy: 0 });
    });
    A(tile(h, 1200, 390, 260, 190, 'Rubric', { fill: C.tint1, size: 34 }), 9, { off: 0, until: 10 });
    const many = h.group();
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) h.doc(1450 + 90 * c, 270 + 82 * r, 66, 66, { parent: many });
    A(many, 9, { off: 1.0, until: 10 });
    ['Position bias', 'Verbosity bias', 'Self-enhancement bias'].forEach((s, k) =>
      A(soft(h, 1400, 270 + 120 * k, 460, 76, s, { size: 30 }), 10, { off: 0.2 + 1.1 * k, until: 12 }));
    A(ring(h, 1400, 510, 476, 92, { color: C.navy, r: 46 }), 11, { off: 0, until: 12, dy: 0 });
    A(lab(h, 'Prefers its own output', 1400, 600), 11, { off: 0.3, until: 12 });
    const ex = h.group();
    h.person(1620, 370, 1.1, { parent: ex });
    lab(h, 'Expert labels', 1620, 510, { parent: ex });
    A(ex, 12, { off: 0.55, until: 14 });
    [270, 390, 510].forEach((y, k) => {
      A(h.badge(1250, y, k === 1 ? 'stop' : 'ok', 26), 12, { off: 1.0 + 0.3 * k, until: 14 });
      A(dline(h, `M975,${y} L1200,${y}`), 13, { off: 0.2 + 0.2 * k, until: 14, dy: 0 });
    });
    A(lab(h, 'Calibrate first', 1100, 600), 13, { off: 0.5, until: 14 });

    // phase 3: human spot check
    const rv = h.group();
    h.person(250, 380, 1.2, { parent: rv });
    lab(h, 'Reviewer', 250, 520, { parent: rv });
    A(rv, 14, { off: 0.55, until: 19 });
    [300, 470].forEach((y, k) => {
      const g = h.group();
      h.card(690, y, 500, 130, { parent: g });
      lab(h, 'High impact', 690, y - 28, { size: 28, parent: g });
      bar(h, 480, y + 18, 420, { h: 18, parent: g });
      A(g, 15, { off: 0.3 + 0.4 * k, until: 19 });
      A(bar(h, 480, y + 18, 420, { h: 18, fill: C.blue }), 15, { off: 1.6 + 0.6 * k, until: 19, dy: 0 });
    });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
      const x = 1090 + 120 * c, y = 290 + 120 * r, sampled = (r === 0 && c === 1) || (r === 1 && c === 4) || (r === 2 && c === 2);
      A(h.doc(x, y, 90, 90), 14, { off: 1.0 + 0.04 * (r * 6 + c), until: 19 });
      if (sampled) A(ring(h, x, y, 108, 108), 16, { off: 0.3 + 0.2 * c, until: 19, dy: 0 });
      else {
        const u = h.group();
        h.card(x, y, 90, 90, { r: 14, fill: C.tint1, shadow: false, parent: u });
        txt(h, '?', x, y + 2, { size: 46, weight: 700, color: C.grey, parent: u });
        A(u, 18, { off: 0.2 + 0.03 * (r * 6 + c), until: 19, dy: 0 });
      }
    }
    A(pill(h, 250, 590, 300, 60, 'Most judgment', { size: 28 }), 17, { off: 0.2, until: 19 });

    // phase 4: the HR policy assistant
    const b = h.group();
    h.bot(250, 370, 1.1, { parent: b });
    lab(h, 'HR assistant', 250, 495, { parent: b });
    A(b, 19, { off: 0.55 });
    [640, 960, 1280].forEach((x, k) => {
      A(tile(h, x, 310, 290, 130, [['Run one', 'Run two', 'Run three'][k], 'End of March'], { size: 30, lh: 46 }), 20, { off: 0.3 + 0.5 * k });
    });
    const pd = h.group();
    stack(h, 1640, 320, 120, 140, pd);
    lab(h, 'HR policy documents', 1630, 440, { size: 26, parent: pd });
    A(pd, 21, { off: 0 });
    A(soft(h, 1640, 510, 260, 62, 'No passage', { size: 28 }), 21, { off: 0.8 });
    A(pill(h, 960, 500, 560, 76, 'Date reported as unverified', { size: 30 }), 22, { off: 0.6 });
  });

  /* ------------------------------------------------------------------ 6. remediation */
  SCENES.s06 = scene((h, A, X) => {
    const xs = [320, 740, 1160, 1620], ws = [260, 260, 320, 380];
    const st = ['Ground', 'Tighten', 'Allow unknown', 'Review checklist'];
    A(dline(h, 'M320,260 L1620,260'), 1, { off: 0, dy: 0 });
    const lit = [[2, 6], [6, 9], [9, 13], [13, null]];
    xs.forEach((x, k) => {
      A(soft(h, x, 260, ws[k], 80, st[k], { size: 30 }), 1, { off: 0.3 + 0.35 * k });
      A(ring(h, x, 260, ws[k] + 14, 94, { color: C.navy, r: 47 }), lit[k][0], lit[k][1] ? { until: lit[k][1], dy: 0 } : { dy: 0 });
    });

    // phase 0: the gaps
    const a = h.group();
    h.card(960, 640, 760, 400, { parent: a });
    lab(h, 'Draft answer', 960, 485, { parent: a });
    [555, 625, 695, 765].forEach((y, k) => bar(h, 640, y, [600, 520, 580, 440][k], { h: 28, parent: a }));
    A(a, 0, { off: 0, until: 2 });
    [625, 765].forEach((y, k) => A(bar(h, 640, y, [520, 440][k === 0 ? 0 : 1], { h: 28, fill: C.navy }), 0, { off: 0.8 + 0.4 * k, until: 2, dy: 0 }));

    // phase 1: ground
    const sd = h.group();
    stack(h, 300, 640, 180, 210, sd);
    lab(h, 'Supplied documents', 322, 800, { parent: sd });
    A(sd, 3, { off: 0, until: 6 });
    A(dline(h, 'M460,640 L610,640'), 3, { off: 0.5, until: 6, dy: 0 });
    A(h.bot(720, 640, 1.1), 2, { off: 0.3, until: 6 });
    A(dline(h, 'M815,640 L930,640'), 3, { off: 1.0, until: 6, dy: 0 });
    [500, 640, 780].forEach((y, k) => {
      const g = h.group();
      h.card(1140, y, 380, 104, { parent: g });
      lab(h, 'Claim', 1140, y - 18, { size: 26, parent: g });
      bar(h, 990, y + 22, 300, { h: 16, parent: g });
      A(g, 3, { off: 1.3 + 0.3 * k, until: 6 });
      A(dline(h, `M1345,${y} L1435,${y}`), 4, { off: 0.2 + 0.4 * k, until: 6, dy: 0 });
      A(soft(h, 1580, y, 250, 80, '“Quote”', { size: 30 }), 4, { off: 0.4 + 0.4 * k, until: 6 });
      A(h.badge(1760, y, 'ok', 28), 5, { off: 0.2 + 0.25 * k, until: 6 });
    });

    // phase 2: Goal, Context, Success
    ['Goal', 'Context', 'Success'].forEach((s, k) => {
      const x = [420, 960, 1500][k], g = h.group();
      h.card(x, 640, 460, 380, { parent: g });
      lab(h, s, x, 500, { size: 44, parent: g });
      A(g, 6, { off: 0.55 + 0.35 * k, until: 9 });
    });
    A(bar(h, 260, 610, 320, { h: 26, fill: C.tint3 }), 6, { off: 2.0, until: 9 });
    A(bar(h, 260, 665, 250, { h: 26, fill: C.tint3 }), 6, { off: 2.2, until: 9 });
    const pm = h.group();
    stack(h, 938, 650, 130, 140, pm);
    txt(h, 'Permitted documents', 960, 780, { size: 30, parent: pm });
    A(pm, 7, { off: 0.3, until: 9 });
    const rc = h.group();
    [580, 650].forEach((y, k) => { bar(h, 1420, y, [240, 190][k], { h: 24, fill: C.tint3, parent: rc }); });
    A(rc, 8, { off: 0.3, until: 9 });
    [580, 650].forEach((y, k) => A(h.badge(1370, y, 'ok', 26), 8, { off: 0.6 + 0.4 * k, until: 9 }));
    A(txt(h, 'What a reviewer checks', 1500, 780, { size: 30 }), 8, { off: 1.4, until: 9 });

    // phase 3: abstention
    A(h.bot(320, 640, 1.3), 9, { off: 0.55, until: 13 });
    const say = h.group();
    h.card(700, 480, 420, 110, { fill: C.tint1, parent: say });
    txt(h, '“I do not know.”', 700, 480, { size: 38, weight: 700, color: C.navy, parent: say });
    A(say, 10, { off: 0.3, until: 13 });
    A(lab(h, 'Accuracy score', 1260, 480, { size: 34 }), 11, { off: 0, until: 13 });
    [['Abstains', 640, 11], ['Guesses', 780, 12]].forEach(([s, y, i]) => {
      A(lab(h, s, 780, y, { anchor: 'start' }), i, { off: 0.3, until: 13 });
      A(h.el('rect', { x: 990, y: y - 26, width: 500, height: 52, rx: 26, fill: C.tint1, stroke: C.tint2, 'stroke-width': 3 }), i, { off: 0.3, until: 13, dy: 0 });
    });
    A(txt(h, 'No credit', 1620, 640, { size: 30 }), 11, { off: 1.6, until: 13 });
    const gb = h.el('rect', { x: 990, y: 754, width: 0, height: 52, rx: 26, fill: C.blue });
    X.push(h2 => { gb.setAttribute('width', 200 * h2.seg(12, 0.6, 1.0)); h2.set(gb, { o: h2.seg(12, 0.6, 0.2) * (1 - h2.seg(13, 0, 0.45)) }); });
    A(txt(h, 'Sometimes', 1620, 780, { size: 30 }), 12, { off: 1.4, until: 13 });
    A(pill(h, 1240, 900, 460, 76, 'Favours guessing', { size: 32 }), 12, { off: 2.4, until: 13 });

    // phase 4: the five-item checklist
    const rv = h.group();
    h.person(220, 620, 1.1, { parent: rv });
    lab(h, 'Reviewer', 220, 750, { parent: rv });
    A(rv, 13, { off: 0.55, until: 20 });
    const ys = [430, 545, 660, 775, 890];
    ys.forEach((y, k) => {
      const g = h.group();
      h.card(910, y, 1040, 94, { parent: g });
      h.el('rect', { x: 420, y: y - 24, width: 48, height: 48, rx: 10, fill: C.white, stroke: C.tint3, 'stroke-width': 5 }, g);
      A(g, 13, { off: 0.8 + 0.25 * k, until: 20 });
    });
    const items = [['Source and locator', 14, 0.4], ['Claims outside the gold set', 16, 0.3], ['Unsupported causes as hypotheses', 17, 0.3],
      ['Recompute both scores', 18, 0.3], ['Authorised reviewer resolves or accepts', 19, 0.3]];
    items.forEach(([s, i, off], k) => {
      A(txt(h, s, 505, ys[k], { anchor: 'start', size: 30, until: 20 }), i, { off, until: k === 0 ? 15 : 20 });
      A(h.badge(444, ys[k], 'ok', 27), i, { off: off + 0.5, until: 20, dy: 0 });
    });
    A(txt(h, 'Source, locator, speaker, date', 505, 430, { anchor: 'start', size: 30 }), 15, { off: 0.45, until: 20, dy: 0 });
    A(soft(h, 1285, 430, 250, 62, 'or unknown', { size: 26 }), 15, { off: 1.5, until: 20 });
    A(tile(h, 1660, 640, 300, 170, ['Precision', 'and recall'], { size: 34, fill: C.tint1 }), 18, { off: 0.6, until: 20 });
    A(dline(h, 'M1435,775 C1580,790 1660,780 1660,745'), 18, { off: 1.2, until: 20, dy: 0 });
    A(head(h, 1660, 736, -90), 18, { off: 1.6, until: 20, dy: 0 });

    // phase 5: the travel claim
    const tc = h.group();
    h.card(960, 480, 1060, 170, { parent: tc });
    lab(h, 'Answer', 960, 437, { size: 28, parent: tc });
    txt(h, '“A travel claim failed for a missing receipt.”', 960, 510, { size: 34, parent: tc });
    A(tc, 20, { off: 0.55, until: 23 });
    A(ring(h, 960, 480, 1060, 170, { dash: '18 14', w: 5 }), 21, { off: 1.4, until: 23, dy: 0 });
    A(pill(h, 960, 640, 440, 80, 'Hypothesis to test', { size: 32 }), 21, { off: 1.6, until: 23 });
    A(dline(h, 'M960,695 L960,790'), 22, { off: 0.2, until: 23, dy: 0 });
    const code = h.group();
    h.card(960, 880, 520, 150, { fill: C.tint1, parent: code });
    h.doc(790, 880, 90, 100, { parent: code });
    lab(h, 'Rejection code', 1010, 880, { size: 34, parent: code });
    A(code, 22, { off: 0.5, until: 23 });

    // phase 6: grounding reduces, review stays
    A(lab(h, 'Unsupported claims', 960, 440, { size: 36 }), 23, { off: 0.55 });
    A(txt(h, 'Before grounding', 500, 560, { size: 30 }), 23, { off: 0.7 });
    A(bar(h, 680, 560, 800, { h: 60, fill: C.tint3 }), 23, { off: 0.9 });
    A(txt(h, 'After grounding', 500, 670, { size: 30 }), 23, { off: 1.2 });
    const ab = h.el('rect', { x: 680, y: 640, width: 800, height: 60, rx: 30, fill: C.blue });
    X.push(h2 => { ab.setAttribute('width', 800 - 580 * h2.seg(23, 1.8, 1.4)); h2.set(ab, { o: h2.seg(23, 1.3, 0.4) }); });
    const rr = h.group();
    h.person(760, 860, 1.0, { parent: rr });
    lab(h, 'Review stays', 960, 875, { size: 34, anchor: 'start', parent: rr });
    A(rr, 24, { off: 0 });
  });

  /* ------------------------------------------------------------------ 7. summary */
  SCENES.s07 = scene((h, A) => {
    const items = [['A statement without support', 0], ['Four types, four checks', 1], ['A matching passage or nothing', 2],
      ['Every check misses something', 5], ['Repair, then score again', 7]];
    const ys = [290, 430, 570, 710, 850];
    items.forEach(([s, i], k) => {
      const g = h.group();
      h.card(490, ys[k], 780, 112, { parent: g });
      h.circle(170, ys[k], 30, { fill: C.navy, parent: g });
      txt(h, String(k + 1), 170, ys[k] + 1, { size: 30, weight: 700, color: C.white, parent: g });
      txt(h, s, 230, ys[k], { anchor: 'start', size: 32, weight: 700, color: C.navy, parent: g });
      A(g, i, { off: k === 0 ? 0.3 : 0.2 });
      A(ring(h, 490, ys[k], 780, 112), 12, { off: 0.15 * k, dy: 0 });
    });
    A(soft(h, 1110, 545, 320, 50, 'Entity, date', { size: 24 }), 3, { off: 0.8 });
    A(soft(h, 1110, 600, 400, 50, 'Quantity, scope, speaker', { size: 24 }), 4, { off: 0.2 });
    A(soft(h, 1110, 710, 320, 56, 'Report the risk', { size: 26 }), 6, { off: 0.8 });
    A(soft(h, 1110, 825, 400, 50, 'Ground, allow unknown', { size: 24 }), 8, { off: 0.4 });
    A(soft(h, 1110, 880, 320, 50, 'Review, rescore', { size: 24 }), 9, { off: 0.4 });
    const a = h.group();
    h.card(1580, 450, 380, 340, { parent: a });
    lab(h, 'Draft answer', 1580, 325, { size: 28, parent: a });
    [385, 440, 495, 550].forEach((y, k) => bar(h, 1430, y, [240, 200, 230, 180][k], { parent: a, fill: k === 2 ? C.navy : C.tint2 }));
    A(a, 0, { off: 0 });
    A(tile(h, 1580, 800, 380, 150, ['First prompt:', 'ask for a locator'], { size: 30, fill: C.tint1 }), 10, { off: 0.8 });
    [385, 440, 495, 550].forEach((y, k) => A(h.circle(1720, y, 15, { fill: C.blue }), 11, { off: 0.3 + 0.35 * k }));
    A(lab(h, 'Each claim has evidence', 1580, 665, { size: 26 }), 11, { off: 1.6 });
  });

  /* ------------------------------------------------------------------ 8. module close */
  SCENES.s08 = scene((h, A) => {
    // phase 0: where the value comes from
    const bt = h.group();
    h.bot(960, 530, 1.2, { parent: bt });
    lab(h, 'Agent', 1090, 530, { anchor: 'start', parent: bt });
    A(bt, 0, { off: 0, until: 7 });
    A(tile(h, 960, 280, 520, 120, 'Value of its output', { size: 34, fill: C.tint1 }), 1, { off: 0.3, until: 7 });
    A(dline(h, 'M960,350 L960,415'), 2, { off: 1.2, until: 7, dy: 0 });
    A(pill(h, 670, 530, 280, 70, 'Goal we give it', { size: 26 }), 2, { off: 1.0, until: 7 });
    const src = [[400, ['Goal, context,', 'success test'], 3, 1.2], [960, ['What the client', 'tells us'], 5, 0.4], [1520, ['Evidence', 'we verify'], 6, 0.4]];
    src.forEach(([x, s, i, off]) => {
      A(tile(h, x, 830, 440, 170, s, { size: 34 }), i, { off, until: 7 });
      A(dline(h, x === 960 ? 'M960,735 L960,615' : `M${x},735 C${x},620 ${x < 960 ? 780 : 1140},620 ${x < 960 ? 870 : 1050},585`), i, { off: off + 0.4, until: 7, dy: 0 });
    });
    // phase 1: three readers
    const xs = [340, 960, 1580];
    xs.forEach((x, k) => A(ring(h, x, 590, 500, 700, { color: C.tint3, w: 4, dash: '14 12' }), 7, { off: 0.55 + 0.25 * k, until: [8, 10, 13][k], dy: 0 }));
    const heads = [['Developers and', 'software engineers'], ['Data, ML and', 'cloud engineers'], ['Architects and', 'consultants who code']];
    xs.forEach((x, k) => {
      const g = h.group();
      h.card(x, 590, 500, 700, { parent: g });
      h.person(x, 350, 0.9, { parent: g });
      heads[k].forEach((s, j) => lab(h, s, x, 475 + 44 * j, { size: 32, parent: g }));
      A(g, [8, 10, 13][k], { off: 0.1 });
    });
    const work = [['Client-facing work', 8, 9], ['Adding agentic AI', 10, 11], ['Still writes code', 13, 14]];
    work.forEach(([s, i, end], k) => {
      const x = xs[k], g = h.group();
      if (k === 0) { h.person(x - 70, 690, 0.8, { parent: g }); h.person(x + 70, 690, 0.8, { parent: g, color: C.navy }); }
      if (k === 1) { h.server(x - 80, 680, 120, { parent: g }); h.bot(x + 90, 690, 0.9, { parent: g }); }
      if (k === 2) { h.doc(x, 680, 170, 150, { parent: g }); }
      lab(h, s, x, 820, { parent: g });
      A(g, i, { off: 0.7, until: end });
    });
    const says = [['Ask questions that', 'separate symptom', 'from cause.'], ['Explain model behaviour;', 'choose prompt,', 'workflow or agent.'], ['Score answers by fact;', 'name what is', 'unchecked.']];
    const at = [9, 11, 14];
    xs.forEach((x, k) => {
      const g = h.group();
      says[k].forEach((s, j) => txt(h, s, x, 595 + 44 * j, { size: 30, parent: g }));
      A(g, at[k], { off: k === 1 ? 0.2 : 0.3 });
    });
    A(soft(h, 340, 790, 260, 68, 'Symptom', { size: 28 }), 9, { off: 1.0 });
    A(dline(h, 'M340,830 L340,850'), 9, { off: 1.6, dy: 0 });
    A(pill(h, 340, 888, 260, 68, 'Cause', { size: 28 }), 9, { off: 1.8 });
    ['Prompt', 'Workflow', 'Agent'].forEach((s, k) => A(soft(h, 960, 750 + 68 * k, 280, 56, s, { size: 28 }), 12, { off: 0.3 + 0.7 * k }));
    [760, 828, 896].forEach((y, k) => {
      const g = h.group();
      h.card(1550, y, 300, 56, { r: 28, fill: C.tint1, shadow: false, parent: g });
      txt(h, 'Fact', 1520, y, { size: 26, color: C.navy, parent: g });
      A(g, 14, { off: 1.0 + 0.4 * k, until: k === 2 ? 15 : undefined });
      if (k < 2) A(h.badge(1650, y, 'ok', 22), 14, { off: 1.4 + 0.4 * k });
    });
    A(soft(h, 1550, 896, 300, 56, 'Fact unverified', { size: 26 }), 15, { off: 0.3, dy: 0 });
  });

  /* ------------------------------------------------------------------ 9. landing */
  SCENES.s09 = scene((h, A) => {
    A(h.line('M200,760 L1720,760', { w: 8, color: C.tint3 }), 0, { off: 0, dy: 0 });
    const rv = h.group();
    h.circle(1500, 760, 18, { parent: rv });
    h.doc(1500, 650, 130, 130, { parent: rv });
    lab(h, 'Draft review', 1500, 830, { parent: rv });
    A(rv, 0, { off: 0.6 });
    const m = h.group();
    h.circle(420, 760, 18, { fill: C.navy, parent: m });
    h.person(360, 640, 0.9, { parent: m });
    h.person(490, 640, 0.9, { color: C.navy, parent: m });
    lab(h, 'Next client meeting', 420, 830, { parent: m });
    A(m, 1, { off: 0.2 });
    A(lab(h, 'Write the success criterion first.', 960, 330, { size: 58 }), 2, { off: 0.2 });
    const c = h.group();
    h.card(440, 930, 430, 100, { parent: c });
    h.el('rect', { x: 252, y: 906, width: 48, height: 48, rx: 10, fill: C.white, stroke: C.tint3, 'stroke-width': 5 }, c);
    txt(h, 'Success criterion', 480, 930, { size: 30, parent: c });
    A(c, 2, { off: 1.0 });
    A(txt(h, 'One thing a reviewer could check.', 960, 440, { size: 42 }), 3, { off: 0.2 });
    A(h.badge(276, 930, 'ok', 30), 3, { off: 1.8 });
  });
})();
