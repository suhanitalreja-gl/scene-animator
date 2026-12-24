/* scenes.js for Prompting, Discovery and Evaluations: Goals Before Steps
 * One SCENES.<id> per scene in script.json. Every action is anchored to a subtitle line (0-based).
 * The intro and outro are generated into intro_outro.js.
 */
(function () {
  const C = GL.C;

  /* ------------------------------------------------------------------ helpers */
  // A scene is a list of actions built at final position; update() replays them.
  function scene(make) {
    return {
      build(h) { const acts = []; make(h, kit(h, acts)); return acts; },
      update(h, acts) { acts.forEach(f => f()); }
    };
  }
  function kit(h, acts) {
    const k = {};
    k.g = parent => h.group(parent);
    // fade and rise in on line i
    k.in = (el, i, off = 0, dy = 18, d = 0.6) => {
      acts.push(() => { const p = i < 0 ? 1 : h.seg(i, off, d, 'out'); h.set(el, { o: p, y: dy * (1 - p) }); });
      return el;
    };
    // a phase group: visible from line a until line b starts
    k.phase = (a, b) => {
      const g = h.group();
      acts.push(() => h.set(g, { o: (a <= 0 ? 1 : h.seg(a, 0.45, 0.4)) * (b === undefined ? 1 : 1 - h.seg(b, 0, 0.45)) }));
      return g;
    };
    k.dim = (el, i, to = 0.35, off = 0) => { acts.push(() => h.set(el, { o: 1 - (1 - to) * h.seg(i, off, 0.6) })); return el; };
    k.act = f => acts.push(f);
    k.text = (p, s, x, y, o = {}) => h.label(s, x, y, {
      size: o.size || 30, weight: o.weight || 600, color: o.color || C.ink, anchor: o.anchor, parent: p });
    k.tile = (p, cx, cy, w, hh, s, o = {}) => {
      const g = h.group(p);
      h.card(cx, cy, w, hh, { r: o.r === undefined ? 20 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
      if (s) k.text(g, s, cx, cy, o);
      return g;
    };
    k.pill = (p, cx, cy, w, s, o = {}) => k.tile(p, cx, cy, w, o.h || 62, s, {
      r: (o.h || 62) / 2, fill: o.fill || C.navy, stroke: o.stroke || o.fill || C.navy, color: o.color || C.white,
      size: o.size || 28, weight: 700, shadow: false });
    k.slot = (p, cx, cy, w, hh) => h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: 18,
      fill: 'none', stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '14 12' }, p);
    k.ring = (p, cx, cy, w, hh, col) => h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: 22,
      fill: 'none', stroke: col || C.blue, 'stroke-width': 6 }, p);
    k.bar = (p, x, y, w, hh, col) => h.el('rect', { x, y, width: w, height: hh, rx: Math.min(hh, w) / 2 > 12 ? 10 : Math.min(hh, w) / 2, fill: col || C.tint2 }, p);
    // a page with grey text bars; rows are widths as fractions
    k.page = (p, cx, cy, w, hh, rows, o = {}) => {
      const g = h.group(p);
      h.card(cx, cy, w, hh, { r: 16, fill: o.fill, stroke: o.stroke, parent: g });
      const n = rows.length, step = (hh - 50) / n;
      rows.forEach((f, j) => f && k.bar(g, cx - w / 2 + 24, cy - hh / 2 + 28 + j * step, (w - 48) * f, 11, j === 0 ? (o.accent || C.blue) : C.tint2));
      return g;
    };
    k.draw = (path, i, off = 0, d = 0.9) => {
      acts.push(() => { const p = h.seg(i, off, d); h.draw(path, p); h.set(path, { o: p > 0.001 ? 1 : 0 }); });
      return path;
    };
    k.badge = (p, cx, cy, kind, r) => { const b = h.badge(cx, cy, kind, r || 26); p.appendChild(b); return b; };
    k.flag = (p, x, y, s) => {
      const g = h.group(p);
      h.line(`M${x},${y} L${x},${y + 110}`, { w: 8, color: C.navy, parent: g });
      h.el('path', { d: `M${x},${y} L${x + 200},${y} L${x + 172},${y + 32} L${x + 200},${y + 64} L${x},${y + 64} Z`, fill: C.navy }, g);
      k.text(g, s, x + 92, y + 33, { size: 28, weight: 700, color: C.white });
      return g;
    };
    k.person = (p, cx, cy, sc, lab, o = {}) => {
      const g = h.group(p);
      h.person(cx, cy, sc, { parent: g });
      if (lab) k.text(g, lab, cx, cy + 88 * sc + 34, { size: o.size || 30, weight: 700, color: C.navy });
      return g;
    };
    k.bot = (p, cx, cy, sc, lab) => {
      const g = h.group(p);
      h.bot(cx, cy, sc, { parent: g });
      if (lab) k.text(g, lab, cx, cy + 60 * sc + 34, { size: 30, weight: 700, color: C.navy });
      return g;
    };
    return k;
  }


  /* ------------------------------------------------------------------ 1. cover */
  SCENES.s01 = scene((h, k) => {
    const A = k.phase(0, 6);
    k.in(k.person(A, 220, 450, 1.3, 'Us'), 0, 0);
    const req = k.g(A);
    h.card(620, 460, 420, 330, { parent: req });
    k.text(req, 'Quick request', 620, 340, { size: 34, weight: 700, color: C.navy });
    k.bar(req, 450, 395, 340, 16);
    k.bar(req, 450, 465, 100, 16); k.bar(req, 700, 465, 90, 16);
    const word = k.bar(req, 570, 453, 110, 40, C.tint3);
    k.bar(req, 450, 535, 250, 16);
    k.in(req, 0, 0.6);
    const rest = k.g(A);
    const exec = k.g(rest);
    k.in(k.bot(exec, 1130, 450, 1.3, 'Agent'), 1, 0);
    const tools = k.g(exec);
    h.server(1620, 420, 170, { parent: tools });
    k.text(tools, 'Tools', 1620, 540, { size: 30, weight: 700, color: C.navy });
    k.in(tools, 1, 0.6);
    k.in(h.dotted('M1225,410 C1320,330 1430,330 1520,400', { w: 8, parent: exec, color: C.blue }), 1, 0.9, 0);
    const ans = k.g(exec);
    k.page(ans, 1280, 780, 420, 190, [0, 0.9, 0.75, 0.85]);
    k.text(ans, 'Confident answer', 1280, 725, { size: 30, weight: 700, color: C.navy });
    k.in(ans, 2, 0);
    k.in(k.pill(exec, 1670, 780, 320, 'Unintended task', { fill: C.tint1, color: C.navy, stroke: C.tint3 }), 2, 1.1);
    k.dim(exec, 5, 0.3);
    const circ = h.el('ellipse', { cx: 625, cy: 473, rx: 88, ry: 40, fill: 'none', stroke: C.navy, 'stroke-width': 6 }, A);
    k.in(circ, 3, 0, 0);
    const forks = k.g(A);
    h.dotted('M600,515 C560,600 420,640 390,720', { w: 7, parent: forks, color: C.blue });
    h.dotted('M650,515 C690,600 720,640 730,720', { w: 7, parent: forks, color: C.blue });
    k.tile(forks, 370, 760, 270, 76, 'Reading one', { fill: C.tint1 });
    k.tile(forks, 720, 760, 270, 76, 'Reading two', { fill: C.tint1 });
    k.in(forks, 3, 0.6);
    const pick = k.g(A);
    k.ring(pick, 720, 760, 290, 96, C.navy);
    k.text(pick, 'Its own meaning', 720, 858, { size: 32, weight: 700, color: C.navy });
    k.in(pick, 4, 0.3);
    const up = k.g(A);
    k.ring(up, 620, 460, 448, 358, C.navy);
    k.pill(up, 620, 232, 300, 'Upstream fault');
    k.in(up, 5, 0);

    const B = k.phase(6);
    const st = k.g(B);
    k.text(st, 'Instructions', 450, 340, { size: 40, weight: 700, color: C.navy });
    ['Step one', 'Step two', 'Step three'].forEach((s, j) => k.in(k.tile(st, 450, 440 + 115 * j, 320, 84, s, { fill: C.tint1 }), 6, 0.6 + 0.45 * j));
    k.in(st, 6, 0.5);
    const go = k.g(B);
    k.text(go, 'Goal', 1470, 340, { size: 40, weight: 700, color: C.navy });
    h.circle(1200, 555, 20, { fill: C.navy, parent: go });
    h.circle(1690, 555, 62, { fill: C.tint2, parent: go });
    h.circle(1690, 555, 38, { fill: C.blue, parent: go });
    h.circle(1690, 555, 14, { fill: C.white, parent: go });
    k.text(go, 'End state', 1690, 660, { size: 30, weight: 700, color: C.navy });
    k.in(go, 7, 0);
    k.in(k.pill(B, 960, 235, 520, 'Steps against goals', { size: 36, h: 76 }), 8, 0);
    const r1 = k.g(B);
    k.draw(h.line('M250,420 L250,690', { w: 9, parent: r1 }), 9, 0, 0.8);
    k.in(k.text(r1, 'One fixed route', 450, 790, { size: 30, weight: 700, color: C.navy }), 9, 0.4);
    const r2 = k.g(B);
    ['M1225,550 C1330,420 1520,420 1615,535', 'M1225,555 L1615,555', 'M1225,560 C1330,690 1520,690 1615,575']
      .forEach(d => h.dotted(d, { w: 8, color: C.blue, parent: r2 }));
    k.text(r2, 'Model picks the route', 1440, 790, { size: 30, weight: 700, color: C.navy });
    k.in(r2, 9, 0.9);
    k.in(k.pill(B, 960, 920, 480, 'How should we ask?', { size: 36, h: 80, fill: C.blue }), 10, 0.2);
    k.in(k.bot(B, 910, 560, 1.4, 'Agent'), 11, 0);
  });

  /* ------------------------------------------------------------------ 2. agenda */
  SCENES.s02 = scene((h, k) => {
    const Y = [270, 480, 600, 720, 840];
    // line 1: the question, answered in five parts laid along delivery work
    const O = k.phase(0, 1);
    k.in(k.pill(O, 960, 300, 520, 'How to specify the task?', { size: 34, h: 76, fill: C.blue }), 0, 0);
    const road = k.g(O);
    h.line('M260,600 L1640,600', { w: 9, color: C.tint3, parent: road });
    h.el('path', { d: 'M1680,600 L1640,576 L1640,624 Z', fill: C.tint3 }, road);
    k.text(road, 'Order of delivery work', 960, 730, { size: 36, weight: 700, color: C.navy });
    k.in(road, 0, 0.4, 0);
    [360, 640, 920, 1200, 1480].forEach((x, j) => {
      const c = k.g(O);
      h.circle(x, 600, 46, { fill: C.navy, parent: c });
      k.text(c, String(j + 1), x, 602, { size: 36, weight: 700, color: C.white });
      k.in(c, 0, 0.7 + 0.3 * j);
    });
    const lit = [1, 3, 5, 6, 7];
    Y.forEach((y, j) => {
      const outer = k.g();
      k.act(() => h.set(outer, { o: 1 - h.seg(lit[j], 0, 0.25) }));
      const e = k.g(outer);
      h.circle(170, y, 38, { fill: C.tint2, parent: e });
      k.text(e, String(j + 1), 170, y + 2, { size: 34, weight: 700, color: C.navy });
      k.in(e, 1, 0, 0);
    });
    const row = (j, s, i, off) => {
      const g = k.g();
      h.circle(170, Y[j], 38, { fill: C.navy, parent: g });
      k.text(g, String(j + 1), 170, Y[j] + 2, { size: 34, weight: 700, color: C.white });
      k.text(g, s, 250, Y[j], { size: 38, weight: 700, color: C.navy, anchor: 'start' });
      k.in(g, i, off + 0.25, 0);
    };
    const term = (cx, w, s, i, off) => k.in(k.pill(undefined, cx, 370, w, s, { fill: C.tint1, color: C.navy, stroke: C.tint3 }), i, off);
    row(0, 'Define the terms', 1, 0);
    term(365, 230, 'Milestone', 1, 0.9); term(610, 220, 'Baseline', 1, 1.6);
    term(940, 400, 'Instruction-style prompt', 2, 0); term(1315, 310, 'Goal-style prompt', 2, 0.8);
    term(1605, 230, 'Delegation', 2, 1.6);
    row(1, 'What a first answer proves', 3, 0);
    k.in(k.text(undefined, 'and what it leaves open', 900, Y[1], { size: 34, color: C.blue, anchor: 'start' }), 4, 0, 0);
    row(2, 'When each prompt style fits', 5, 0);
    row(3, 'Delegation with explicit limits', 6, 0);
    row(4, 'What a vague request leaves undecided', 7, 0);
    k.in(k.text(undefined, 'and how an agent fills it', 1120, Y[4], { size: 34, color: C.blue, anchor: 'start' }), 8, 0, 0);
  });

  /* ------------------------------------------------------------------ 3. first useful answer */
  SCENES.s03 = scene((h, k) => {
    const A = k.phase(0, 9);
    k.in(k.person(A, 200, 420, 1.2, 'Us'), 0, 0);
    k.in(k.bot(A, 660, 420, 1.2, 'Agent'), 0, 0.4);
    const ask = k.g(A);
    h.dotted('M300,420 L560,420', { w: 8, color: C.blue, parent: ask });
    k.text(ask, 'Short request', 430, 370, { size: 28, weight: 700, color: C.navy });
    k.in(ask, 0, 0.8, 0);
    const res = k.g(A);
    k.page(res, 1120, 420, 260, 250, [0.6, 0.9, 0.8, 0.9, 0.7]);
    h.line('M760,420 L960,420', { w: 8, color: C.tint3, parent: res });
    k.in(res, 1, 0);
    const mag = k.g(A);
    h.circle(1190, 470, 52, { fill: 'none', stroke: C.navy, sw: 10, parent: mag });
    h.line('M1228,508 L1275,555', { w: 14, color: C.navy, parent: mag });
    k.in(mag, 1, 1.4);
    k.in(k.text(A, 'First milestone', 1120, 610, { size: 34, weight: 700, color: C.navy }), 2, 0.4);
    k.in(k.badge(A, 1250, 295, 'ok', 32), 3, 0.2);
    k.draw(h.line('M300,420 L560,420', { w: 7, parent: A }), 3, 1.0);
    const nb = k.g(A);
    k.slot(nb, 420, 760, 340, 100); k.text(nb, 'Custom tooling', 420, 760, { color: C.grey });
    k.slot(nb, 820, 760, 340, 100); k.text(nb, 'Orchestration', 820, 760, { color: C.grey });
    k.text(nb, 'Not built yet', 620, 855, { size: 28, color: C.grey });
    k.in(nb, 4, 0);
    k.in(k.flag(A, 1120, 200, 'Baseline'), 5, 0.2);
    const bars = k.g(A);
    k.bar(bars, 1430, 600, 120, 200, C.navy);
    k.bar(bars, 1650, 600, 120, 200, C.tint3);
    h.line('M1390,800 L1810,800', { w: 5, color: C.tint3, parent: bars });
    k.text(bars, 'Baseline', 1490, 840, { size: 28, weight: 700, color: C.navy });
    k.text(bars, 'Later change', 1710, 840, { size: 28, weight: 700, color: C.navy });
    k.in(bars, 6, 0);
    const add = k.g(A);
    k.bar(add, 1650, 500, 120, 94, C.blue);
    k.text(add, 'Added complexity', 1660, 895, { size: 26, weight: 700, color: C.blue });
    k.in(add, 7, 0.6, -30);
    const gain = k.g(A);
    h.el('line', { x1: 1400, y1: 600, x2: 1800, y2: 600, stroke: C.ink, 'stroke-width': 3, 'stroke-dasharray': '10 10' }, gain);
    k.text(gain, 'Measured gain', 1710, 460, { size: 28, weight: 700, color: C.green });
    k.badge(gain, 1610, 548, 'ok', 24);
    k.in(gain, 8, 0.2);

    const I = k.phase(9, 11);
    k.text(I, 'Prior authorisation', 960, 270, { size: 46, weight: 700, color: C.navy });
    const ins = k.g(I);
    h.card(320, 560, 300, 300, { parent: ins, fill: C.tint1 });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) k.bar(ins, 250 + c * 52, 470 + r * 52, 34, 34, C.blue);
    k.text(ins, 'Health insurer', 320, 668, { size: 30, weight: 700, color: C.navy });
    k.in(ins, 9, 0.5);
    k.in(k.tile(I, 740, 560, 280, 130, 'Treatment', { size: 34 }), 10, 0.6);
    const ap_ = k.g(I);
    h.line('M890,560 L990,560', { w: 8, parent: ap_ });
    k.tile(ap_, 1150, 560, 300, 130, 'Approval', { size: 34, fill: C.tint1 });
    k.badge(ap_, 1290, 500, 'ok', 30);
    k.in(ap_, 10, 0.1);
    const pay = k.g(I);
    h.line('M1310,560 L1430,560', { w: 8, parent: pay });
    k.tile(pay, 1590, 560, 280, 130, 'Payment', { size: 34 });
    k.in(pay, 10, 1.3);

    const B = k.phase(11, 18);
    k.in(k.person(B, 220, 420, 1.2, 'Clinical reviewer'), 11, 0.5);
    const req = k.g(B);
    k.page(req, 596, 404, 240, 300, []);
    k.page(req, 578, 422, 240, 300, []);
    k.page(req, 560, 440, 240, 300, [0.6, 0.9, 0.8, 0.9, 0.7, 0.85]);
    k.text(req, '40-page request', 570, 640, { size: 32, weight: 700, color: C.navy });
    k.text(req, 'Illustrative', 570, 684, { size: 24, color: C.grey });
    k.in(req, 11, 0.8);
    const crit = k.g(B);
    k.text(crit, 'Five coverage criteria', 570, 770, { size: 30, weight: 700, color: C.navy });
    for (let j = 0; j < 5; j++) {
      const c = k.tile(crit, 250 + j * 160, 850, 140, 76, '', { fill: C.tint1 });
      k.text(c, String(j + 1), 250 + j * 160, 851, { size: 32, weight: 700, color: C.navy });
      k.in(c, 12, 0.2 + 0.25 * j);
    }
    k.in(crit, 12, 0);
    k.in(k.bot(B, 900, 420, 1.0, 'Agent'), 13, 0);
    k.in(h.dotted('M720,420 L815,420', { w: 8, color: C.blue, parent: B }), 13, 0.5, 0);

    const S = k.phase(14, 20);
    const sum = k.g(S);
    h.card(1440, 540, 760, 620, { parent: sum });
    k.text(sum, 'One-page summary', 1440, 285, { size: 36, weight: 700, color: C.navy });
    k.text(sum, 'What the file states', 1250, 370, { size: 28, weight: 700, color: C.blue });
    [0.9, 0.7, 0.85, 0.6, 0.8].forEach((f, j) => k.bar(sum, 1100, 430 + j * 55, 300 * f, 14));
    k.in(sum, 14, 0.1);
    const col2 = k.g(S);
    h.line('M1440,350 L1440,800', { w: 3, color: C.tint2, parent: col2 });
    k.text(col2, 'Still open', 1630, 370, { size: 28, weight: 700, color: C.blue });
    k.in(col2, 15, 0);
    k.in(k.tile(S, 1630, 470, 350, 80, 'Criterion without evidence', { size: 22, fill: C.tint1 }), 16, 0.2);
    k.in(k.tile(S, 1630, 580, 350, 80, 'Missing record', { size: 24, fill: C.tint1 }), 16, 1.3);
    const ver = k.g(B);
    h.line('M1060,640 L720,540', { w: 7, color: C.navy, parent: ver });
    k.text(ver, 'Checked against pages', 870, 692, { size: 26, weight: 700, color: C.navy });
    k.badge(ver, 895, 590, 'ok', 26);
    k.in(ver, 17, 0.2);

    const U = k.phase(18, 20);
    const oth = k.g(U);
    [260, 440, 620].forEach(x => k.page(oth, x, 380, 140, 180, [0.6, 0.9, 0.7, 0.8]));
    k.text(oth, 'Other requests', 440, 510, { size: 30, weight: 700, color: C.navy });
    k.in(oth, 18, 0.5);
    const au = k.g(U);
    k.tile(au, 850, 380, 320, 80, 'Accuracy unproven', { fill: C.white, stroke: C.yellow, sw: 5, size: 28 });
    k.badge(au, 850, 310, 'warn', 30);
    k.in(au, 18, 1.0);
    const wk = k.g(U);
    for (let j = 0; j < 5; j++) k.tile(wk, 200 + j * 120, 720, 100, 130, '', { fill: C.tint1 });
    k.text(wk, 'Client’s daily work', 440, 830, { size: 30, weight: 700, color: C.navy });
    k.in(wk, 19, 0);
    const pu = k.g(U);
    k.tile(pu, 850, 720, 340, 80, 'Production unproven', { fill: C.white, stroke: C.yellow, sw: 5, size: 28 });
    k.badge(pu, 850, 650, 'warn', 30);
    k.in(pu, 19, 0.8);

    const N = k.phase(20);
    const base = k.g(N);
    k.page(base, 450, 520, 300, 320, [0.6, 0.9, 0.8, 0.9, 0.7]);
    k.text(base, 'One-page summary', 450, 730, { size: 30, weight: 700, color: C.navy });
    k.in(base, 20, 0.5);
    k.in(k.flag(N, 450, 250, 'Baseline'), 20, 0.9);
    const nxt = k.g(N);
    k.draw(h.line('M660,520 L1190,520', { w: 9, parent: nxt }), 21, 0, 0.9);
    k.slot(nxt, 1420, 520, 300, 320);
    k.text(nxt, '?', 1420, 525, { size: 130, weight: 700, color: C.blue });
    k.text(nxt, 'Next result', 1420, 730, { size: 30, weight: 700, color: C.navy });
    k.in(nxt, 21, 0, 0);
    k.in(k.pill(N, 920, 460, 380, 'How to specify it?', { size: 30, fill: C.blue }), 21, 0.8);
  });

  /* ------------------------------------------------------------------ 4. two ways to ask */
  SCENES.s04 = scene((h, k) => {
    // two named styles
    const A = k.phase(0, 6);
    k.in(k.pill(A, 960, 230, 240, 'Baseline'), 0, 0.2);
    const fork = k.g(A);
    k.draw(h.line('M840,230 C640,230 520,260 520,330', { w: 8, color: C.tint3, parent: fork }), 1, 0, 0.8);
    k.draw(h.line('M1080,230 C1280,230 1400,260 1400,330', { w: 8, color: C.tint3, parent: fork }), 1, 0, 0.8);
    const lc = k.g(A), rc = k.g(A);
    k.tile(lc, 520, 610, 640, 540, '');
    k.text(lc, 'Instruction-style prompt', 520, 400, { size: 36, weight: 700, color: C.navy });
    h.line('M400,650 L640,650', { w: 8, color: C.tint3, parent: lc });
    [400, 520, 640].forEach(x => h.circle(x, 650, 38, { fill: C.tint3, parent: lc }));
    k.in(lc, 1, 0.3);
    k.tile(rc, 1400, 610, 640, 540, '');
    k.text(rc, 'Goal-style prompt', 1400, 400, { size: 36, weight: 700, color: C.navy });
    h.circle(1180, 680, 16, { fill: C.navy, parent: rc });
    h.circle(1620, 680, 34, { fill: C.blue, parent: rc }); h.circle(1620, 680, 12, { fill: C.white, parent: rc });
    k.in(rc, 1, 0.6);
    // the card being defined lights, the other steps back
    const lr = k.ring(A, 520, 610, 652, 552, C.navy), rr = k.ring(A, 1400, 610, 652, 552, C.navy);
    k.act(() => {
      const on = h.seg(2, 0, 0.5), sw = h.seg(4, 0, 0.5);
      h.set(lr, { o: on * (1 - sw) }); h.set(rr, { o: sw });
    });
    k.in(k.text(A, 'Specifies the procedure', 520, 500, { size: 32 }), 2, 0.2);
    [400, 520, 640].forEach((x, j) => {
      const c = k.g(A);
      h.circle(x, 650, 38, { fill: C.blue, parent: c });
      k.text(c, String(j + 1), x, 652, { size: 32, weight: 700, color: C.white });
      k.in(c, 3, 0.2 + 0.4 * j, 0);
    });
    k.in(k.text(A, 'Steps and their order', 520, 780, { size: 30, weight: 700, color: C.navy }), 3, 0.2);
    k.in(k.text(A, 'Outcome and limits', 1400, 500, { size: 32 }), 4, 0.9);
    const rt = k.g(A);
    ['M1200,676 C1300,570 1490,570 1586,664', 'M1200,680 L1580,680', 'M1200,686 C1300,790 1490,790 1586,696']
      .forEach(d => h.dotted(d, { w: 8, color: C.blue, parent: rt }));
    k.text(rt, 'Route left open', 1400, 820, { size: 30, weight: 700, color: C.navy });
    k.in(rt, 5, 0);

    // the agent's advantage
    const B = k.phase(6, 8);
    k.in(k.bot(B, 400, 520, 1.4, 'Agent'), 6, 0.5);
    const tool = k.g(B);
    h.server(900, 320, 180, { parent: tool });
    k.text(tool, 'Tool', 900, 430, { size: 30, weight: 700, color: C.navy });
    h.dotted('M480,450 C550,330 660,290 790,300', { w: 8, color: C.blue, parent: tool });
    k.in(tool, 6, 0.9);
    const back = k.g(B);
    h.dotted('M880,470 C820,540 660,550 500,520', { w: 8, color: C.navy, parent: back });
    k.tile(back, 790, 610, 230, 80, 'Result', { fill: C.tint1 });
    k.in(back, 7, 0);
    const nx = k.g(B);
    ['Search again', 'Read a file', 'Stop and report'].forEach((s, j) => k.tile(nx, 1500, 330 + 170 * j, 380, 100, s, { size: 32 }));
    ['M1010,310 L1290,330', 'M1010,330 L1290,500', 'M1010,350 L1290,660'].forEach(d => h.dotted(d, { w: 6, parent: nx }));
    k.in(nx, 7, 0.6);
    k.in(k.ring(B, 1500, 500, 400, 120, C.navy), 7, 1.5, 0);
    k.in(k.text(B, 'Chooses next action', 1500, 790, { size: 32, weight: 700, color: C.navy }), 7, 1.5);

    // fixed script
    const F = k.phase(8, 10);
    const alt = k.g(F);
    h.dotted('M260,520 C500,230 1100,230 1500,500', { w: 8, parent: alt });
    h.dotted('M260,540 C500,830 1100,830 1500,560', { w: 8, parent: alt });
    k.text(alt, 'Other valid routes', 900, 250, { size: 30, color: C.grey });
    k.in(alt, 8, 1.2);
    const sc = k.g(F);
    h.line('M260,530 L1220,530', { w: 9, color: C.navy, parent: sc });
    ['Step one', 'Step two', 'Step three'].forEach((s, j) => k.tile(sc, 430 + 340 * j, 530, 240, 96, s, { fill: C.tint1 }));
    k.text(sc, 'Fixed script', 430, 640, { size: 30, weight: 700, color: C.navy });
    k.in(sc, 8, 0.5);
    k.in(k.tile(F, 1580, 530, 180, 130, 'Goal', { size: 34, fill: C.white, stroke: C.blue, sw: 5 }), 8, 0.8);
    const odd = k.g(F);
    h.el('path', { d: 'M700,840 L800,790 L850,860 L930,830 L900,930 L740,940 Z', fill: C.tint3, stroke: C.navy, 'stroke-width': 4 }, odd);
    k.text(odd, 'Unexpected format', 1140, 880, { size: 30, weight: 700, color: C.navy });
    k.in(odd, 9, 0, 40);
    k.in(k.badge(F, 940, 530, 'stop', 40), 9, 0.9);

    // default, exceptions, and the scale
    const D = k.phase(10, 13);
    k.in(k.tile(D, 1400, 380, 620, 120, 'Goal-style prompt', { size: 36, weight: 700, color: C.navy }), 10, 0.5);
    k.in(k.pill(D, 1400, 510, 440, 'Default for open work', { fill: C.blue }), 10, 1.0);
    k.in(k.tile(D, 520, 380, 620, 120, 'Instruction-style prompt', { size: 36, weight: 700, color: C.navy }), 10, 0.5);
    k.in(k.pill(D, 520, 510, 540, 'Mandatory order or policy', { fill: C.navy }), 11, 0.2);
    const scl = k.g(D);
    h.line('M360,750 L1560,750', { w: 10, color: C.tint3, parent: scl });
    k.text(scl, 'Fragile and fixed', 440, 815, { size: 30, weight: 700, color: C.navy });
    k.text(scl, 'Open and variable', 1480, 815, { size: 30, weight: 700, color: C.navy });
    k.text(scl, 'Match specificity to the task', 960, 680, { size: 34, weight: 700, color: C.navy });
    k.in(scl, 12, 0);
    const mk = h.circle(960, 750, 30, { fill: C.navy, parent: D });
    k.act(() => {
      const p = h.seg(12, 0.4, 0.6), a = h.seg(12, 1.0, 0.8), b = h.seg(12, 2.0, 1.0);
      h.set(mk, { o: p, x: -500 * a + 1000 * b });
    });

    // the example
    const E = k.phase(13, 20);
    k.in(k.tile(E, 960, 235, 640, 80, 'Prior authorisation summary', { size: 32, weight: 700, color: C.navy, fill: C.tint1 }), 13, 0.5);
    const L = k.g(E);
    k.text(L, 'Instruction-style prompt', 420, 350, { size: 32, weight: 700, color: C.navy });
    k.in(L, 14, 0);
    ['Extract the diagnosis', 'List prior treatments', 'Fill a template'].forEach((s, j) => {
      const t = k.g(E);
      k.tile(t, 420, 470 + 130 * j, 500, 96, '');
      h.circle(220, 470 + 130 * j, 28, { fill: C.blue, parent: t });
      k.text(t, String(j + 1), 220, 471 + 130 * j, { size: 28, weight: 700, color: C.white });
      k.text(t, s, 450, 470 + 130 * j, { size: 30 });
      k.in(t, j === 0 ? 14 : 15, j === 0 ? 0.6 : 0.2 + (j - 1) * 1.1);
    });
    const R = k.g(E);
    k.text(R, 'Goal-style prompt', 1330, 350, { size: 32, weight: 700, color: C.navy });
    k.text(R, 'For', 1370, 420, { size: 30, weight: 700, color: C.blue });
    k.text(R, 'Against', 1570, 420, { size: 30, weight: 700, color: C.blue });
    k.in(R, 16, 0);
    for (let j = 0; j < 5; j++) {
      const y = 495 + 70 * j;
      const lab = k.text(E, 'Criterion ' + (j + 1), 1140, y, { size: 28 });
      k.in(lab, 17, 0.1 + 0.25 * j);
      const cells = k.g(E);
      k.tile(cells, 1370, y, 160, 54, 'page cited', { size: 22, fill: C.tint1, r: 12, shadow: false });
      k.tile(cells, 1570, y, 160, 54, 'page cited', { size: 22, fill: C.tint1, r: 12, shadow: false });
      k.in(cells, 17, 0.5 + 0.25 * j);
      k.in(k.badge(E, 1710, y, 'ok', 22), 19, 0.2 + 0.25 * j);
    }
    k.in(k.pill(E, 960, 900, 700, 'Mandatory: verify every citation', { fill: C.navy, h: 70, size: 30 }), 18, 0.4);
    k.in(k.text(E, 'Then release', 1490, 900, { size: 30, weight: 700, color: C.green }), 19, 1.6);

    // no ranking
    const G = k.phase(20, 21);
    k.in(k.tile(G, 500, 540, 560, 200, 'Instruction-style prompt', { size: 34, weight: 700, color: C.navy }), 20, 0.5);
    k.in(k.tile(G, 1420, 540, 560, 200, 'Goal-style prompt', { size: 34, weight: 700, color: C.navy }), 20, 0.6);
    const ln = k.g(G);
    h.line('M790,540 L1130,540', { w: 8, color: C.tint3, parent: ln });
    k.text(ln, 'No study ranks them', 960, 400, { size: 38, weight: 700, color: C.navy });
    k.in(ln, 20, 1.0);
    // more detail
    const M = k.phase(21, 23);
    const det = k.g(M);
    k.text(det, 'Prompt detail', 520, 260, { size: 34, weight: 700, color: C.navy });
    k.in(det, 21, 0.5);
    for (let j = 0; j < 8; j++)
      k.in(k.bar(M, 330, 810 - j * 66, 380, 44, j < 3 ? C.tint3 : C.blue), j < 3 ? 21 : 22, j < 3 ? 0.7 + 0.3 * j : (j - 3) * 0.25);
    const res = k.g(M);
    h.line('M1180,855 L1500,855', { w: 5, color: C.tint3, parent: res });
    const rb = k.bar(res, 1270, 400, 140, 450, C.navy);
    k.text(res, 'Results, some models', 1340, 900, { size: 30, weight: 700, color: C.navy });
    k.act(() => { const q = h.seg(22, 0.6, 1.6); rb.setAttribute('y', 400 + 230 * q); rb.setAttribute('height', 450 - 230 * q); });
    k.in(res, 21, 1.2, 0);
    // the paper
    const P = k.phase(23, 26);
    const paper = k.g(P);
    h.card(960, 285, 800, 150, { parent: paper, fill: C.tint1 });
    k.text(paper, 'What Prompts Don’t Say', 960, 262, { size: 38, weight: 700, color: C.navy });
    k.text(paper, 'Paper, 2025', 960, 318, { size: 28, color: C.grey });
    k.in(paper, 23, 0.5);
    const perf = k.g(P);
    h.line('M1120,860 L1480,860', { w: 5, color: C.tint3, parent: perf });
    const pb = k.bar(perf, 1230, 450, 140, 405, C.navy);
    k.text(perf, 'Software task performance', 1300, 905, { size: 30, weight: 700, color: C.navy });
    k.act(() => { const q = 0.35 * h.seg(24, 0.6, 1.0) + 0.65 * h.seg(25, 0.3, 1.2); pb.setAttribute('y', 450 + 200 * q); pb.setAttribute('height', 405 - 200 * q); });
    k.in(perf, 24, 0, 0);
    for (let j = 0; j < 5; j++)
      k.in(k.tile(P, 540, 820 - 90 * j, 320, 70, 'Requirement', { size: 28, fill: C.tint1 }), 25, 0.1 + 0.3 * j);
    // the question
    const Q = k.phase(26);
    const q = k.g(Q);
    h.circle(400, 540, 22, { fill: C.navy, parent: q });
    ['M430,535 C700,300 1100,300 1340,500', 'M430,540 L1330,540', 'M430,545 C700,780 1100,780 1340,580']
      .forEach(d => h.dotted(d, { w: 9, color: C.blue, parent: q }));
    k.text(q, 'Route stays open', 880, 800, { size: 34, weight: 700, color: C.navy });
    k.in(q, 26, 0.5, 0);
    const fx = k.g(Q);
    h.card(1500, 540, 260, 220, { parent: fx, stroke: C.navy, sw: 6 });
    k.text(fx, '?', 1500, 520, { size: 100, weight: 700, color: C.navy });
    k.text(fx, 'Fix what?', 1500, 615, { size: 28, weight: 700, color: C.navy });
    k.in(fx, 26, 1.2);

    k.text(undefined, 'Source for over-specific guidance: OpenAI Developers blog, 11 September 2026', 960, 992, { size: 22, color: C.grey });
  });

  /* ------------------------------------------------------------------ 5. delegation */
  SCENES.s05 = scene((h, k) => {
    const A = k.phase(0, 5);
    const ol = k.g(A);
    k.tile(ol, 420, 540, 300, 120, 'Outcome', { size: 36, weight: 700, color: C.navy, fill: C.tint1 });
    k.tile(ol, 1500, 540, 300, 120, 'Limits', { size: 36, weight: 700, color: C.navy, fill: C.tint1 });
    k.in(ol, 0, 0);
    const paths = k.g(A);
    ['M590,530 C800,430 1100,430 1330,530', 'M590,540 L1330,540', 'M590,550 C800,640 1100,640 1330,550']
      .forEach(d => h.dotted(d, { w: 8, color: C.blue, parent: paths }));
    k.in(paths, 1, 0.2, 0);
    k.in(k.text(A, 'Delegation', 960, 265, { size: 72, weight: 700, color: C.navy }), 2, 0.1);
    k.in(k.text(A, 'Outcome and limits, not keystrokes', 960, 350, { size: 32, color: C.ink }), 2, 0.7);
    const col = k.g(A);
    k.person(col, 420, 750, 1.0, 'Colleague without context');
    k.in(col, 3, 0.2);
    const rq = k.g(A);
    k.page(rq, 960, 770, 220, 180, [0.6, 0.9, 0.7, 0.8]);
    k.in(rq, 3, 0.8);
    k.in(k.text(A, '?', 570, 740, { size: 90, weight: 700, color: C.blue }), 3, 1.8);
    k.in(k.bot(A, 1500, 750, 1.0, 'Model'), 4, 0);
    k.in(k.text(A, '?', 1340, 740, { size: 90, weight: 700, color: C.blue }), 4, 0.9);

    const B = k.phase(5, 14);
    k.in(k.person(B, 220, 540, 1.1, 'Us'), 5, 0.5);
    k.in(k.tile(B, 900, 580, 780, 610, ''), 5, 0.7);
    k.in(k.bot(B, 1640, 540, 1.2, 'Agent'), 5, 0.9);
    k.in(h.dotted('M320,540 L490,540', { w: 8, color: C.blue, parent: B }), 5, 1.0, 0);
    k.in(h.dotted('M1310,540 L1540,540', { w: 8, color: C.blue, parent: B }), 5, 1.2, 0);
    const names = ['Decision to inform', 'Reader', 'Sources', 'Forbidden actions', 'When to come back'];
    const lines = [6, 8, 9, 10, 11];
    names.forEach((s, j) => {
      const y = 340 + 120 * j;
      const num = k.g(B);
      h.circle(565, y, 28, { fill: C.tint2, parent: num });
      k.text(num, String(j + 1), 565, y + 1, { size: 28, weight: 700, color: C.navy });
      k.in(num, 5, 0.9 + 0.2 * j);
      k.in(k.text(B, s, 615, y, { size: 30, weight: 700, color: C.navy, anchor: 'start' }), lines[j], 0.2, 0);
    });
    const tag = (j, s, i, off) => k.in(k.text(B, s, 1265, 340 + 120 * j, { size: 23, color: C.blue, anchor: 'end' }), i, off, 0);
    tag(0, 'sets relevance', 7, 0.2); tag(1, 'terms and depth', 8, 1.3); tag(2, 'traceable claims', 9, 1.5);
    const ret = k.g(B);
    h.dotted('M1640,665 C1640,975 220,975 220,720', { w: 8, color: C.navy, parent: ret });
    k.text(ret, 'Stop and come back', 900, 955, { size: 28, weight: 700, color: C.navy });
    k.in(ret, 12, 0.2, 0);
    const so = k.g(B);
    ['M1600,450 C1520,380 1700,350 1610,280', 'M1680,450 C1780,390 1560,340 1690,280'].forEach(d => h.dotted(d, { w: 7, color: C.blue, parent: so }));
    k.text(so, 'Search order open', 1640, 245, { size: 30, weight: 700, color: C.navy });
    k.in(so, 13, 0, 0);

    const Cm = k.phase(14, 16);
    const chart = (p, cx, title, hs, hd) => {
      const g = k.g(p);
      k.text(g, title, cx, 270, { size: 32, weight: 700, color: C.navy });
      h.line(`M${cx - 300},830 L${cx + 300},830`, { w: 5, color: C.tint3, parent: g });
      k.bar(g, cx - 210, 830 - hs, 160, hs - 4, C.tint3);
      k.bar(g, cx + 50, 830 - hd, 160, hd - 4, C.navy);
      k.text(g, 'Script', cx - 130, 875, { size: 30 });
      k.text(g, 'Delegation', cx + 130, 875, { size: 30, weight: 700, color: C.navy });
      return g;
    };
    k.in(chart(Cm, 520, 'Precision on outcome and limits', 220, 470), 14, 0.5);
    k.in(chart(Cm, 1400, 'Precision on the path', 470, 130), 15, 0.4);

    const I = k.phase(16, 22);
    k.in(k.text(I, 'For the insurer', 960, 248, { size: 40, weight: 700, color: C.navy }), 16, 0.5);
    k.in(k.tile(I, 960, 610, 1400, 630, ''), 16, 0.6);
    const vals = ['Decision', 'Reader', 'Sources', 'Limits', 'Come back'];
    vals.forEach((s, j) => {
      const y = 360 + 125 * j;
      k.in(k.text(I, s, 330, y, { size: 30, weight: 700, color: C.blue, anchor: 'start' }), 16, 0.9 + 0.15 * j, 0);
      k.in(h.line(`M330,${y + 58} L1590,${y + 58}`, { w: 2, color: C.tint2, parent: I }), 16, 0.9, 0);
    });
    const v = (x, j, s, i, off, o = {}) => k.in(k.tile(I, x, 360 + 125 * j, o.w || 640, 74, s, { size: 28, fill: C.tint1, shadow: false }), i, off);
    v(900, 0, 'The reviewer’s authorisation decision', 17, 0.3);
    v(900, 1, 'The clinical reviewer', 18, 0.3);
    v(710, 2, 'Request', 19, 0.6, { w: 260 });
    v(1010, 2, 'Clinical notes', 20, 0, { w: 300 });
    v(1350, 2, 'Coverage policy', 20, 0.7, { w: 340 });
    k.in(k.text(I, 'Missing evidence marked', 1430, 485, { size: 28, weight: 700, color: C.navy }), 20, 1.7);
    v(900, 4, 'Ask before querying patient records', 21, 0.2);
    v(900, 3, 'Drafts only', 21, 1.6);

    const E = k.phase(22, 25);
    const note = k.g(E);
    k.page(note, 420, 500, 320, 230, [0, 0, 0.8, 0.6]);
    k.text(note, 'Written limit', 420, 455, { size: 32, weight: 700, color: C.navy });
    k.in(note, 22, 0.5);
    const db = k.g(E);
    h.server(1500, 500, 220, { parent: db });
    k.text(db, 'Patient records', 1500, 620, { size: 30, weight: 700, color: C.navy });
    k.in(db, 22, 0.8);
    k.in(h.dotted('M590,500 L1370,500', { w: 9, color: C.blue, parent: E }), 22, 1.4, 0);
    const gate = k.g(E);
    k.bar(gate, 945, 390, 30, 220, C.navy);
    k.text(gate, 'Application enforces permissions', 960, 340, { size: 34, weight: 700, color: C.navy });
    k.badge(gate, 960, 500, 'stop', 40);
    k.in(gate, 23, 0, -30);
    const cl = k.g(E);
    k.person(cl, 960, 755, 1.0, '');
    k.text(cl, 'Client keeps the decision', 960, 890, { size: 34, weight: 700, color: C.navy });
    k.in(cl, 24, 0.1);

    const F = k.phase(25);
    const em = k.g(F);
    for (let j = 0; j < 5; j++) {
      const y = 320 + 130 * j;
      k.slot(em, 700, y, 560, 90);
      k.text(em, names[j], 700, y, { size: 30, color: C.grey });
    }
    k.in(em, 25, 0.5);
    k.in(k.bot(F, 1400, 560, 1.6, 'Agent'), 25, 0.7);
    k.in(k.text(F, '?', 1400, 340, { size: 130, weight: 700, color: C.blue }), 25, 1.4);
  });

  /* ------------------------------------------------------------------ 6. vague request */
  SCENES.s06 = scene((h, k) => {
    const src = (p, s) => k.text(p, s, 960, 992, { size: 22, color: C.grey });
    const A = k.phase(0, 2);
    const rq = k.g(A);
    h.card(400, 540, 420, 360, { parent: rq });
    k.text(rq, 'Our request', 400, 410, { size: 32, weight: 700, color: C.navy });
    k.bar(rq, 240, 480, 320, 18); k.slot(rq, 320, 556, 160, 46); k.bar(rq, 430, 548, 130, 18);
    k.bar(rq, 240, 620, 110, 18); k.slot(rq, 470, 628, 180, 46);
    k.in(rq, 0, 0);
    k.in(k.bot(A, 960, 540, 1.5, 'Model'), 0, 0.3);
    k.in(k.bar(A, 245, 538, 150, 36, C.blue), 0, 1.2, 0);
    k.in(k.bar(A, 385, 610, 170, 36, C.blue), 0, 1.7, 0);
    const out = k.g(A);
    k.page(out, 1510, 540, 320, 380, [0.6, 0.9, 0.8, 0.9, 0.7, 0.85, 0.75]);
    k.text(out, 'Output', 1510, 775, { size: 32, weight: 700, color: C.navy });
    k.text(out, 'Which parts were assumed?', 1510, 310, { size: 30, weight: 700, color: C.blue });
    k.in(out, 1, 0.1);

    const B = k.phase(2, 4);
    k.in(k.tile(B, 960, 330, 640, 110, 'Summarise this request', { size: 38, weight: 700, color: C.navy }), 2, 0.5);
    ['Target', 'Measure', 'Stopping rule'].forEach((s, j) => {
      const g = k.g(B), x = 440 + 520 * j;
      h.dotted(`M960,395 C960,500 ${x},480 ${x},600`, { w: 7, parent: g });
      k.slot(g, x, 690, 400, 160);
      k.text(g, s, x, 690, { size: 36, weight: 700, color: C.navy });
      k.in(g, 3, 0.1 + 0.8 * j);
    });

    const Cp = k.phase(4, 9);
    k.in(k.tile(Cp, 350, 560, 440, 120, 'Summarise this request', { size: 30, weight: 700, color: C.navy }), 4, 0.5);
    const file = k.g(Cp);
    k.page(file, 366, 764, 170, 160, []);
    k.page(file, 350, 780, 170, 160, [0.6, 0.9, 0.8, 0.9]);
    k.text(file, 'Prior authorisation file', 350, 900, { size: 30, weight: 700, color: C.navy });
    k.in(file, 4, 1.0);
    const reads = ['Clinical history', 'Criteria evidence', 'Missing documents'];
    const pages = [[0.5, 0.9, 0.9, 0.9, 0.9], [0.5, 0.45, 0.45, 0.45, 0.45], [0.5, 0.3, 0.6, 0.3, 0.6]];
    reads.forEach((s, j) => {
      const y = 330 + 230 * j, g = k.g(Cp);
      h.dotted(`M575,560 C700,560 700,${y} 830,${y}`, { w: 8, color: C.blue, parent: g });
      k.tile(g, 1030, y, 400, 100, s, { size: 32, fill: C.tint1 });
      k.in(g, 5 + j, 0.2, 0);
      const pg = k.g(Cp);
      h.line(`M1245,${y} L1390,${y}`, { w: 6, color: C.tint3, parent: pg });
      k.page(pg, 1520, y, 230, 190, pages[j]);
      k.in(pg, 8, 0.2 + 0.4 * j);
    });

    const Me = k.phase(9, 11);
    k.in(k.text(Me, 'Measure', 960, 250, { size: 46, weight: 700, color: C.navy }), 9, 0.5);
    const b1 = k.g(Me);
    k.page(b1, 440, 470, 320, 180, [0.6, 0.9, 0.5]);
    k.text(b1, 'Brevity', 440, 790, { size: 34, weight: 700, color: C.navy });
    k.in(b1, 9, 0.6);
    const b2 = k.g(Me);
    k.page(b2, 960, 540, 320, 380, [0.6, 0.9, 0.95, 0.9, 0.85, 0.95, 0.9, 0.8]);
    k.text(b2, 'Completeness', 960, 790, { size: 34, weight: 700, color: C.navy });
    k.in(b2, 10, 0);
    const b3 = k.g(Me);
    k.page(b3, 1380, 540, 260, 380, [0.6, 0.8, 0.7, 0.8, 0.7]);
    k.page(b3, 1700, 540, 180, 260, [0.6, 0.8, 0.7, 0.8]);
    [470, 540, 610].forEach(y => h.dotted(`M1490,${y} L1620,${y}`, { w: 7, color: C.navy, parent: b3 }));
    k.text(b3, 'Traceability', 1500, 790, { size: 34, weight: 700, color: C.navy });
    k.in(b3, 10, 1.2);

    const St = k.phase(11, 13);
    k.in(k.text(St, 'Stopping rule', 960, 250, { size: 46, weight: 700, color: C.navy }), 11, 0.5);
    k.in(k.bot(St, 260, 560, 1.2, 'Agent'), 11, 0.5);
    const d1 = k.g(St);
    h.line('M360,560 L760,560', { w: 9, parent: d1 });
    k.page(d1, 884, 546, 200, 220, []);
    k.page(d1, 870, 560, 200, 220, [0.6, 0.9, 0.8, 0.9, 0.7]);
    k.text(d1, 'Attached documents', 870, 730, { size: 30, weight: 700, color: C.navy });
    k.badge(d1, 970, 440, 'stop', 32);
    k.in(d1, 11, 0.9);
    const d2 = k.g(St);
    h.dotted('M1000,560 L1420,560', { w: 11, color: C.blue, parent: d2 });
    h.server(1560, 560, 220, { parent: d2 });
    k.text(d2, 'Patient record system', 1560, 730, { size: 30, weight: 700, color: C.navy });
    k.in(d2, 12, 0.2);

    const Ch = k.phase(13, 15);
    const cards = reads.map((s, j) => k.tile(Ch, 480 + 480 * j, 380, 400, 130, s, { size: 32, weight: 700, color: C.navy }));
    cards.forEach(c => k.in(c, 13, 0.5));
    const pick = k.g(Ch);
    k.ring(pick, 960, 380, 424, 154, C.navy);
    h.line('M960,620 L960,475', { w: 9, color: C.navy, parent: pick });
    k.in(pick, 13, 1.4);
    k.in(k.bot(Ch, 960, 710, 1.2, 'Agent'), 13, 0.7);
    const nf = k.g(Ch);
    h.line('M1330,620 L1330,800', { w: 8, color: C.grey, parent: nf });
    k.slot(nf, 1435, 655, 190, 70);
    k.text(nf, 'No flag raised', 1420, 850, { size: 32, weight: 700, color: C.navy });
    k.in(nf, 14, 0.3);

    const G = k.phase(15, 20);
    k.in(k.text(G, 'Benchmark of data-science agents', 960, 248, { size: 40, weight: 700, color: C.navy }), 15, 0.5);
    k.in(k.text(G, 'May 2026', 960, 305, { size: 30, color: C.grey }), 15, 0.8);
    const tg = (x, s, i) => {
      k.in(k.tile(G, x, 470, 420, 150, ''), 15, 1.0 + (x > 600 ? 0.3 : 0));
      const name = k.text(G, s, x, 470, { size: 32, weight: 700, color: C.navy });
      k.act(() => h.set(name, { o: h.seg(15, 1.0, 0.6) * (1 - h.seg(i, 0.6, 0.3)) }));
      const cov = k.g(G);
      k.tile(cov, x, 470, 430, 160, 'Obscured', { fill: C.tint3, stroke: C.tint3, size: 32, weight: 700, color: C.navy });
      k.in(cov, i, 0.95, -20);
      k.in(k.text(G, s, x, 590, { size: 28, weight: 700, color: C.navy }), i, 1.0, 0);
    };
    tg(400, 'Prediction target', 16);
    tg(900, 'Evaluation objective', 17);
    const pf = k.g(G);
    h.line('M1420,640 L1760,640', { w: 5, color: C.tint3, parent: pf });
    const pb = k.bar(pf, 1520, 390, 140, 245, C.navy);
    k.text(pf, 'Performance', 1590, 682, { size: 30, weight: 700, color: C.navy });
    k.act(() => { const q = h.seg(17, 1.2, 1.2); pb.setAttribute('y', 390 + 130 * q); pb.setAttribute('height', 245 - 130 * q); });
    k.in(pf, 15, 1.6, 0);
    const num = (x, n, s, i, off) => {
      const g = k.g(G);
      const t = k.text(g, String(n), x, 790, { size: 100, weight: 700, color: C.blue });
      k.text(g, s, x, 880, { size: 30, weight: 700, color: C.navy });
      k.in(g, i, off);
      k.act(() => { t.textContent = String(Math.round(n * h.seg(i, off, 0.9))); });
    };
    num(400, 51, 'target tasks', 18, 0.1);
    num(900, 61, 'objective tasks', 19, 0.1);
    num(1590, 5, 'agents', 19, 1.6);
    src(G, 'Source: arXiv, 10 May 2026');

    const H = k.phase(20, 23);
    k.in(k.text(H, 'Benchmark of software tasks', 960, 248, { size: 40, weight: 700, color: C.navy }), 20, 0.5);
    const code = k.g(H);
    h.card(500, 580, 500, 440, { parent: code });
    k.text(code, 'Underspecified task', 500, 410, { size: 32, weight: 700, color: C.navy });
    k.bar(code, 300, 480, 320, 18); k.bar(code, 340, 540, 260, 18); k.slot(code, 500, 630, 380, 70);
    k.bar(code, 340, 710, 300, 18); k.bar(code, 300, 760, 220, 18);
    k.in(code, 20, 0.7);
    k.in(k.text(H, 'Revised February 2026', 960, 305, { size: 30, color: C.grey }), 21, 0.3);
    k.in(k.bot(H, 1200, 620, 1.6, 'Model'), 21, 0.6);
    const qm = k.g(H);
    h.circle(1430, 460, 70, { fill: C.tint1, stroke: C.blue, sw: 5, parent: qm });
    k.text(qm, '?', 1430, 463, { size: 80, weight: 700, color: C.blue });
    k.act(() => h.set(qm, { o: 0.25 * h.seg(22, 0.2, 0.6) + 0.75 * h.seg(22, 2.2, 0.6) }));
    k.in(k.text(H, 'Rarely asks unprompted', 1200, 870, { size: 34, weight: 700, color: C.navy }), 22, 0.8);
    k.in(k.pill(H, 1640, 620, 280, 'When prompted', { fill: C.blue }), 22, 2.0);
    src(H, 'Source: arXiv, 21 February 2026');

    const J = k.phase(23, 25);
    k.in(k.tile(J, 960, 310, 700, 110, '“Ask clarifying questions”', { size: 36, weight: 700, color: C.navy, fill: C.tint1 }), 23, 0.5);
    k.in(k.text(J, 'No complete remedy', 960, 430, { size: 32, weight: 700, color: C.blue }), 23, 1.2);
    const run = k.g(J);
    h.line('M330,660 L1600,660', { w: 9, color: C.tint3, parent: run });
    h.circle(330, 660, 22, { fill: C.navy, parent: run });
    k.text(run, 'Agent run', 420, 730, { size: 30, color: C.grey });
    k.slot(run, 640, 660, 130, 110);
    k.text(run, 'Useful moment', 640, 560, { size: 30, color: C.grey });
    k.in(run, 24, 0);
    const late = k.g(J);
    h.circle(1360, 660, 55, { fill: C.navy, parent: late });
    k.text(late, '?', 1360, 663, { size: 64, weight: 700, color: C.white });
    k.text(late, 'Mistimed question', 1360, 780, { size: 32, weight: 700, color: C.navy });
    k.in(late, 24, 0.9);
    src(J, 'Source: arXiv, 10 May 2026');

    const K = k.phase(25, 27);
    const marker = k.g(K);
    h.el('line', { x1: 1050, y1: 290, x2: 1050, y2: 720, stroke: C.ink, 'stroke-width': 4, 'stroke-dasharray': '12 12' }, marker);
    k.text(marker, 'Work complete', 1050, 250, { size: 30, weight: 700, color: C.navy });
    k.in(marker, 25, 0.5);
    const early = k.g(K);
    k.draw(h.line('M340,400 L720,400', { w: 16, parent: early }), 25, 0.9, 0.9);
    k.badge(early, 720, 400, 'warn', 34);
    k.text(early, 'Stops early', 340, 345, { size: 34, weight: 700, color: C.navy, anchor: 'start' });
    k.in(early, 25, 0.8, 0);
    const over = k.g(K);
    k.draw(h.line('M340,620 L1600,620', { w: 16, color: C.navy, parent: over }), 25, 2.0, 1.2);
    k.in(k.badge(over, 1620, 620, 'warn', 34), 25, 3.0);
    k.text(over, 'Overruns', 340, 565, { size: 34, weight: 700, color: C.navy, anchor: 'start' });
    k.in(over, 25, 1.9, 0);
    k.in(k.pill(K, 960, 840, 520, 'Other causes, both cases', { fill: C.blue, h: 72, size: 30 }), 26, 0.2);

    const Z = k.phase(27);
    k.in(k.person(Z, 300, 450, 1.3, 'Us'), 27, 0.5);
    ['Target', 'Measure', 'Stopping rule'].forEach((s, j) => {
      const g = k.g(Z), y = 330 + 180 * j;
      k.tile(g, 960, y, 520, 130, s, { size: 38, weight: 700, color: C.navy, fill: C.tint1 });
      k.badge(g, 1220, y - 60, 'ok', 28);
      k.in(g, 27, 0.7 + 0.5 * j);
    });
    k.in(k.bot(Z, 1620, 490, 1.4, 'Agent'), 27, 2.2);
    k.in(h.dotted('M1250,510 L1500,510', { w: 9, color: C.blue, parent: Z }), 27, 2.4, 0);
  });

  /* ------------------------------------------------------------------ 7. summary */
  SCENES.s07 = scene((h, k) => {
    const names = ['Milestone and baseline', 'Steps against goals', 'Precise outcome and limits', 'Target, measure, stopping rule'];
    const Y = [300, 450, 600, 750], at = [0, 4, 6, 9];
    names.forEach((n, j) => {
      const g = k.g();
      k.tile(g, 1390, Y[j], 760, 110, '');
      h.circle(1062, Y[j], 30, { fill: C.navy, parent: g });
      k.text(g, String(j + 1), 1062, Y[j] + 1, { size: 30, weight: 700, color: C.white });
      k.text(g, n, 1420, Y[j], { size: 32, weight: 700, color: C.navy });
      k.in(g, at[j], j === 0 ? 0.5 : 0.1);
      k.in(k.ring(undefined, 1390, Y[j], 772, 122, C.blue), 14, 0.2 * j, 0);
    });

    // milestone and baseline
    const A = k.phase(0, 3);
    k.page(A, 340, 500, 300, 320, [0.6, 0.9, 0.8, 0.9, 0.7]);
    k.text(A, 'One-page summary', 340, 710, { size: 30, weight: 700, color: C.navy });
    k.in(k.flag(A, 340, 230, 'Baseline'), 0, 0.6);
    const ms = k.g(A);
    k.badge(ms, 490, 345, 'ok', 34);
    k.bar(ms, 660, 460, 46, 200, C.navy);
    k.bar(ms, 720, 540, 46, 120, C.tint3);
    k.text(ms, 'Measure against', 720, 710, { size: 28, weight: 700, color: C.navy });
    k.in(ms, 1, 0.1);
    k.in(k.tile(A, 340, 830, 420, 74, 'Still unproven', { size: 30, stroke: C.yellow, sw: 5 }), 2, 0.2);

    // steps against goals
    const B = k.phase(3, 6);
    const from = k.g(B);
    k.flag(from, 110, 390, 'Baseline');
    h.line('M330,460 L470,460', { w: 9, parent: from });
    h.el('path', { d: 'M500,460 L466,440 L466,480 Z', fill: C.blue }, from);
    k.in(from, 3, 0.4);
    const goal = k.g(B);
    h.circle(690, 400, 70, { fill: C.tint2, parent: goal });
    h.circle(690, 400, 42, { fill: C.blue, parent: goal });
    h.circle(690, 400, 15, { fill: C.white, parent: goal });
    k.text(goal, 'End state', 690, 515, { size: 30, weight: 700, color: C.navy });
    k.in(goal, 4, 0.2);
    const lim = k.g(B);
    k.slot(lim, 690, 420, 300, 290);
    k.text(lim, 'Constraints', 690, 245, { size: 30, weight: 700, color: C.navy });
    k.in(lim, 4, 1.4, 0);
    const chain = k.g(B);
    h.line('M260,730 L720,730', { w: 9, color: C.tint3, parent: chain });
    [260, 490, 720].forEach((x, j) => {
      h.circle(x, 730, 40, { fill: C.navy, parent: chain });
      k.text(chain, String(j + 1), x, 732, { size: 32, weight: 700, color: C.white });
    });
    k.text(chain, 'Mandatory steps', 490, 830, { size: 32, weight: 700, color: C.navy });
    k.in(chain, 5, 0.3);

    // delegation
    const D = k.phase(6, 9);
    k.in(k.person(D, 180, 360, 1.0, 'Us'), 6, 0.5);
    const doc = k.g(D);
    k.page(doc, 480, 370, 220, 190, [0.6, 0.9, 0.8, 0.9]);
    k.text(doc, 'Outcome and limits', 480, 510, { size: 28, weight: 700, color: C.navy });
    h.dotted('M255,370 L355,370', { w: 8, color: C.blue, parent: doc });
    h.dotted('M605,370 L690,370', { w: 8, color: C.blue, parent: doc });
    k.in(doc, 6, 0.7);
    k.in(k.bot(D, 780, 370, 1.0, 'Agent'), 6, 0.9);
    const app = k.g(D);
    k.tile(app, 480, 640, 600, 90, 'Application enforces permissions', { size: 28, weight: 700, color: C.white, fill: C.navy, stroke: C.navy });
    k.badge(app, 790, 600, 'stop', 30);
    k.in(app, 7, 0.2);
    const cl = k.g(D);
    k.person(cl, 250, 800, 0.9, '');
    k.text(cl, 'Client keeps the decision', 580, 810, { size: 32, weight: 700, color: C.navy });
    k.in(cl, 8, 0.2);

    // vague request
    const V = k.phase(9, 11);
    k.in(k.tile(V, 240, 500, 270, 150, 'Vague request', { size: 30, weight: 700, color: C.navy }), 9, 0.5);
    k.in(k.bot(V, 820, 500, 1.2, 'Agent'), 9, 0.7);
    [['Target', 9, 1.1], ['Measure', 10, 0], ['Stopping rule', 10, 0.8]].forEach((t, j) => {
      const y = 340 + 160 * j, g = k.g(V);
      h.dotted(`M385,500 C420,500 400,${y} 430,${y}`, { w: 7, color: C.blue, parent: g });
      k.tile(g, 560, y, 250, 80, t[0], { size: 28, fill: C.tint1 });
      h.dotted(`M695,${y} C730,${y} 710,500 735,500`, { w: 7, color: C.blue, parent: g });
      k.in(g, t[1], t[2], 0);
    });

    // the tip, then the hand-off
    const T = k.phase(11);
    const note = k.g(T);
    k.tile(note, 490, 400, 800, 300, '');
    ['Target', 'Measure', 'Stopping rule'].forEach((n, j) => {
      const y = 315 + 85 * j;
      k.text(note, n, 120, y, { size: 30, weight: 700, color: C.navy, anchor: 'start' });
      k.draw(h.line(`M390,${y + 14} L840,${y + 14}`, { w: 6, color: C.tint3, parent: note }), 11, 0.9 + 0.7 * j, 0.7);
    });
    k.in(note, 11, 0.5);
    const col = k.g(T);
    k.person(col, 180, 740, 1.0, 'Colleague');
    k.badge(col, 270, 680, 'ok', 28);
    k.in(col, 12, 0.3);
    const nxt = k.g(T);
    k.tile(nxt, 660, 760, 440, 200, '', { fill: C.tint1 });
    k.text(nxt, 'Goal-style prompt', 660, 705, { size: 32, weight: 700, color: C.navy });
    [540, 660, 780].forEach(x => k.slot(nxt, x, 795, 96, 74));
    h.line('M660,560 L660,625', { w: 9, parent: nxt });
    h.el('path', { d: 'M660,655 L640,622 L680,622 Z', fill: C.blue }, nxt);
    k.in(nxt, 13, 0.3);
  });
})();
