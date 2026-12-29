/* scenes.js for Prompting, Discovery and Evaluations: Goal, Context, Success
 * One SCENES.<id> per scene in script.json. Line indexes are 0-based.
 * Every element is registered with the line it enters on (and, for a phase, the line it leaves on).
 */
(function () {
  const C = GL.C;

  /* ------------------------------------------------------------------ kit */
  function scene(make) {
    return {
      build(h) {
        const items = [], fx = [];
        make(h, kit(h, items, fx));
        return { items, fx };
      },
      update(h, s) {
        for (const it of s.items) {
          const p = h.seg(it.line, it.off, it.dur, 'out');
          let o = it.out === undefined ? p : p * (1 - h.seg(it.out, 0, 0.45));
          for (const d of it.dim) o *= 1 - (1 - d[1]) * h.seg(d[0], d[2] || 0, 0.5);
          h.set(it.el, { o, x: it.dx * (1 - p), y: it.dy * (1 - p) });
        }
        s.fx.forEach(f => f());
      }
    };
  }

  function kit(h, items, fx) {
    const k = {};
    /* enter element on (line, off); opts: out (line), dx, dy, dur, dim [[line, level, off]] */
    k.on = (el, line, off = 0, o = {}) => {
      items.push({ el, line, off, dur: o.dur || 0.6, out: o.out, dx: o.dx || 0, dy: o.dy === undefined ? 18 : o.dy, dim: o.dim || [] });
      return el;
    };
    k.fx = f => fx.push(f);
    k.g = parts => { const g = h.group(); (parts || []).forEach(p => g.appendChild(p)); return g; };
    k.text = (s, x, y, o = {}) => h.label(s, x, y, { size: o.size || 30, weight: o.weight || 600, color: o.color || C.ink, anchor: o.anchor, parent: o.parent });
    k.box = (cx, cy, w, hh, lines, o = {}) => {
      const g = h.group(o.parent);
      h.card(cx, cy, w, hh, { r: o.r === undefined ? 20 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
      const arr = Array.isArray(lines) ? lines : [lines];
      const size = o.size || 30, lh = o.lh || size * 1.35;
      arr.forEach((s, i) => h.label(s, cx + (o.tx || 0), cy + (i - (arr.length - 1) / 2) * lh, { size, weight: o.weight || 600, color: o.color || C.ink, parent: g }));
      return g;
    };
    k.pill = (cx, cy, w, hh, s, o = {}) => k.box(cx, cy, w, hh, s, {
      r: hh / 2, fill: o.fill || C.navy, stroke: o.fill || C.navy, color: o.color || C.white, size: o.size || 28, weight: 700, shadow: false, parent: o.parent
    });
    k.slot = (cx, cy, w, hh, s, o = {}) => {
      const g = h.group(o.parent);
      h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: 18, fill: C.white, stroke: o.stroke || C.tint3, 'stroke-width': 3, 'stroke-dasharray': '12 10' }, g);
      if (s) h.label(s, cx, cy, { size: o.size || 28, weight: 600, color: o.color || C.grey, parent: g });
      return g;
    };
    k.doc = (cx, cy, w, hh, s, o = {}) => {
      const g = h.group(o.parent);
      h.card(cx, cy, w, hh, { r: 16, stroke: o.stroke, sw: o.sw, parent: g });
      h.el('rect', { x: cx - w / 2 + 16, y: cy - hh / 2 + 16, width: 10, height: hh - 32, rx: 5, fill: o.accent || C.blue }, g);
      const arr = Array.isArray(s) ? s : [s], size = o.size || 28;
      arr.forEach((t, i) => h.label(t, cx + 12, cy + (i - (arr.length - 1) / 2) * size * 1.35, { size, weight: o.weight || 600, color: o.color || C.ink, parent: g }));
      return g;
    };
    k.badge = (cx, cy, kind, r = 26) => h.badge(cx, cy, kind, r);
    k.person = (cx, cy, sc, name, o = {}) => {
      const g = k.g([h.person(cx, cy, sc)]);
      if (name) k.text(name, cx, cy + 88 * sc + 36, { size: o.size || 30, weight: 700, color: C.navy, parent: g });
      return g;
    };
    k.bot = (cx, cy, sc, name) => {
      const g = k.g([h.bot(cx, cy, sc)]);
      if (name) k.text(name, cx, cy + 60 * sc + 40, { size: 30, weight: 700, color: C.navy, parent: g });
      return g;
    };
    k.server = (x, y) => h.server(x, y, 170);
    k.arrow = (x1, y1, x2, y2, o = {}) => h.arrow(x1, y1, x2, y2, { w: o.w || 9, color: o.color });
    k.dots = (d, o = {}) => h.dotted(d, { w: o.w || 6, color: o.color });
    k.caption = s => k.on(k.text(s, 960, 1000, { size: 23, weight: 500, color: C.grey }), -1, 0.2, { dy: 0 });
    return k;
  }

  /* ------------------------------------------------------------------ 1. cover */
  SCENES.s01 = scene((h, k) => {
    // phase A: the rejected result (lines 0-3)
    const A = { out: 4 };
    k.on(k.person(300, 560, 1.3, 'Requester'), 0, 0, A);
    k.on(k.bot(1620, 560, 1.4, 'Agent'), 0, 0.1, A);
    k.on(k.dots('M430,590 L1500,590'), 0, 0.4, A);
    const res = k.on(k.doc(960, 480, 400, 110, 'Result', { size: 36 }), 0, 0.9, { out: 4, dx: 300, dy: 0, dur: 1.0 });
    k.on(k.pill(850, 650, 180, 56, 'Fluent', { fill: C.blue }), 0, 2.0, A);
    k.on(k.pill(1090, 650, 240, 56, 'Structured', { fill: C.blue }), 0, 2.5, A);
    k.on(k.g([k.badge(1165, 425, 'stop', 32), k.text('Result rejected', 960, 370, { size: 36, weight: 700, color: C.red })]), 1, 1.2, A);
    k.on(k.doc(600, 320, 340, 100, 'Request', { size: 34 }), 2, 0, A);
    k.on(k.text('Which part was missing?', 600, 232, { size: 34, weight: 700, color: C.navy }), 2, 1.2, A);
    k.on(k.slot(600, 800, 440, 90, 'Acceptance criteria', { stroke: C.red, color: C.ink }), 3, 0.6, A);
    k.on(k.dots('M600,372 L600,752'), 3, 0.4, A);
    // phase B: assumptions (lines 4-6)
    const B = { out: 7 };
    k.on(k.bot(380, 560, 1.6, 'Agent'), 4, 0.55, B);
    const rows = ['Objective', 'Permitted sources', 'Required evidence', 'Stopping point'];
    const ys = [350, 500, 650, 800], at = [[5, 0], [5, 0.9], [6, 0], [6, 1.3]];
    rows.forEach((r, i) => {
      k.on(k.g([k.box(940, ys[i], 520, 104, r, { size: 32 }), k.slot(1420, ys[i], 320, 104, '')]), 4, 0.8 + 0.25 * i, B);
      k.on(k.box(1420, ys[i], 320, 104, 'Assumed', { fill: C.tint1, stroke: C.yellow, sw: 5, size: 32, weight: 700 }), at[i][0], at[i][1], { out: 7, dy: 0 });
    });
    // phase C: wording satisfied, purpose missed (lines 7-9)
    const Cc = { out: 10 };
    k.on(k.doc(440, 520, 380, 150, 'Output', { size: 38 }), 7, 0.55, Cc);
    k.on(k.arrow(650, 520, 800, 450), 7, 0.8, Cc);
    k.on(k.g([k.box(1060, 420, 460, 110, 'Wording', { size: 36, tx: -40 }), k.badge(1220, 420, 'ok', 30)]), 7, 1.2, Cc);
    k.on(k.arrow(650, 540, 800, 620), 8, 0, Cc);
    k.on(k.g([k.box(1060, 650, 460, 110, 'Purpose', { size: 36, tx: -40 }), k.badge(1220, 650, 'stop', 30)]), 8, 0.4, Cc);
    k.on(k.box(1600, 420, 340, 110, 'Rework', { fill: C.tint1, size: 34 }), 9, 0.8, Cc);
    k.on(k.box(1600, 650, 340, 110, 'Poor decision', { fill: C.tint1, size: 34 }), 9, 1.7, Cc);
    // phase D: explicit decisions, reviewed (lines 10-11)
    const D = { out: 12 };
    k.on(k.box(560, 580, 620, 540, [], {}), 10, 0.55, D);
    k.on(k.text('Goal-style prompt', 560, 368, { size: 36, weight: 700, color: C.navy }), 10, 0.6, D);
    ['Objective', 'Sources', 'Evidence', 'Stopping point'].forEach((r, i) => {
      k.on(k.g([k.box(560, 465 + 100 * i, 540, 76, r, { fill: C.tint1, shadow: false, size: 30 }), k.badge(780, 465 + 100 * i, 'ok', 22)]), 10, 1.0 + 0.45 * i, D);
    });
    k.on(k.doc(1180, 580, 300, 140, 'Output', { size: 36 }), 11, 0, D);
    k.on(k.dots('M880,580 L1020,580'), 11, 0.3, D);
    k.on(k.person(1600, 560, 1.3, 'Reviewer'), 11, 0.5, D);
    k.on(k.dots('M1340,580 L1500,580'), 11, 0.8, D);
    k.on(k.badge(1330, 510, 'ok', 32), 11, 2.0, D);
    // phase E: the design question (lines 12-14)
    k.on(k.text('What must a request hold?', 960, 310, { size: 52, weight: 700, color: C.navy }), 13, 0, { dy: 18 });
    k.on(k.g([k.doc(420, 600, 380, 170, 'Request', { size: 38 }), h.circle(600, 525, 36, { fill: C.blue }), k.text('?', 600, 528, { size: 42, weight: 700, color: C.white })]), 12, 0.55);
    k.on(k.arrow(640, 600, 810, 600), 14, 0);
    k.on(k.doc(1030, 600, 380, 170, 'Result', { size: 38 }), 14, 0.3);
    k.on(k.dots('M1240,600 L1470,600'), 14, 0.9);
    k.on(k.person(1590, 580, 1.3, 'Reviewer'), 14, 1.2);
  });

  /* ------------------------------------------------------------------ 2. agenda */
  SCENES.s02 = scene((h, k) => {
    const chip = (n, y, lines, line, off) => {
      const g = k.g([h.circle(150, y, 40, { fill: C.navy })]);
      k.text(String(n), 150, y + 1, { size: 38, weight: 700, color: C.white, parent: g });
      lines.forEach((s, i) => k.text(s, 225, y + (i - (lines.length - 1) / 2) * 46, { size: 34, weight: 700, color: C.navy, anchor: 'start', parent: g }));
      k.on(g, line, off, { dx: -30, dy: 0 });
    };
    chip(1, 340, ['Define Goal, Context and Success'], 2, 0.55);
    chip(2, 620, ['Rewrite a weak KYC memo request'], 4, 0);
    chip(3, 850, ['Trace a weak result to its', 'missing part'], 6, 0);
    ['Goal', 'Context', 'Success'].forEach((t, i) => k.on(k.pill(310 + 210 * i, 440, 190, 58, t, { fill: C.blue }), 2, 1.0 + 0.6 * i));

    // right: one request with three parts
    const CX = 1360, ys = [400, 560, 720];
    k.on(k.box(CX, 550, 560, 580, []), 0, 0);
    k.on(k.text('Request', CX, 300, { size: 36, weight: 700, color: C.navy }), 0, 0.2, { out: 4 });
    k.on(k.text('KYC memo request', CX, 300, { size: 36, weight: 700, color: C.navy }), 4, 0.6);
    ys.forEach((y, i) => {
      k.on(k.slot(CX - 40, y, 400, 120, ''), 0, 0.8 + 0.35 * i);
      const q = ['For which decision?', 'From which sources?', 'When is it done?'][i];
      k.on(k.box(720, y, 460, 110, q, { size: 34, fill: C.white }), 1, 0.3 + 0.7 * i, { out: 2 });
      k.on(k.dots(`M960,${y} L1110,${y}`), 1, 0.6 + 0.7 * i, { out: 2, dy: 0 });
      const name = ['Goal', 'Context', 'Success'][i];
      k.on(k.box(CX - 40, y, 400, 120, name, { size: 36, fill: C.tint1, shadow: false }), 2, 1.0 + 0.6 * i, { dy: 0 });
      k.on(h.el('rect', { x: CX - 240, y: y - 60, width: 400, height: 120, rx: 20, fill: 'none', stroke: C.blue, 'stroke-width': 5 }), 3, 0.3 + 0.4 * i, { out: 4, dy: 0 });
    });
    k.on(k.person(250, 540, 1.3, 'Reviewer'), 0, 0.3, { out: 2 });
    k.on(k.text('Three parts to hold', 720, 270, { size: 40, weight: 700, color: C.navy }), 0, 0.6, { out: 2 });
    ys.forEach((y, i) => k.on(k.dots(`M360,560 C440,560 440,${y} 480,${y}`), 0, 0.9 + 0.3 * i, { out: 1, dy: 0 }));
    ys.forEach((y, i) => k.on(k.slot(720, y, 460, 110, ['First part', 'Second part', 'Third part'][i], { color: C.ink, size: 32 }), 0, 0.9 + 0.3 * i, { out: 1 }));
    k.on(k.dots(`M1100,340 L1100,780`, { color: C.blue, w: 8 }), 5, 0.3, { dy: 0, out: 6 });
    k.on(k.g([k.doc(860, 850, 300, 100, 'Weak result', { size: 30, accent: C.yellow })]), 6, 0.8, { dx: -30 });
    k.on(k.dots('M1010,840 C1090,810 1060,560 1110,560', { color: C.yellow, w: 8 }), 7, 0.2, { dy: 0 });
    k.on(k.badge(1540, 505, 'warn', 30), 7, 1.0);
  });

  /* ------------------------------------------------------------------ 3. Goal */
  SCENES.s03 = scene((h, k) => {
    // phase A: everything depends on the purpose (0-1)
    const A = { out: 2 };
    [['Sources', 350], ['Depth', 960], ['Reader', 1570]].forEach(([t, x], i) => {
      k.on(k.g([k.dots(`M${x},400 L${960 + (x - 960) * 0.3},600`), k.box(x, 350, 340, 100, t, { size: 34 })]), 0, 0.4 + 0.5 * i, A);
    });
    k.on(k.box(960, 670, 720, 140, 'Purpose of the work', { size: 44, weight: 700, color: C.navy }), 0, 0, A);
    k.on(k.pill(960, 830, 260, 70, 'Fix first', { size: 34 }), 1, 0, A);
    // phase B: the term (2-3)
    const B = { out: 4 };
    k.on(k.text('Goal', 960, 420, { size: 150, weight: 700, color: C.navy }), 2, 0.55, B);
    k.on(k.box(620, 680, 560, 130, 'One outcome', { size: 42, fill: C.tint1 }), 2, 1.2, B);
    k.on(k.arrow(920, 680, 1050, 680), 3, 0.2, B);
    k.on(k.box(1360, 680, 560, 130, 'One decision', { size: 42, fill: C.tint1 }), 3, 0.5, B);
    // phase C: two objectives, then the decision (4-7)
    k.on(k.bot(330, 560, 1.6, 'Agent'), 4, 0.55, { out: 8 });
    const C1 = { out: 6 };
    const o1 = k.on(k.box(1100, 420, 480, 130, 'First objective', { size: 34 }), 4, 1.0, { out: 6, dim: [[5, 0.3, 0.4]] });
    k.on(k.box(1100, 700, 480, 130, 'Second objective', { size: 34 }), 4, 1.6, C1);
    k.on(k.arrow(480, 540, 830, 430), 4, 1.3, { out: 6, dim: [[5, 0.3, 0.4]] });
    k.on(k.arrow(480, 580, 830, 690, { color: C.blue, w: 12 }), 5, 0.3, C1);
    k.on(k.box(1620, 560, 340, 130, ['Trade not', 'reported'], { size: 34, fill: C.tint1, stroke: C.yellow, sw: 5 }), 5, 2.0, C1);
    const C2 = { out: 8 };
    k.on(k.box(800, 560, 360, 140, 'Decision', { size: 40, weight: 700, color: C.navy }), 6, 0.55, C2);
    k.on(k.arrow(610, 560, 450, 560), 6, 0.9, C2);
    k.on(k.box(1420, 360, 520, 120, 'What is relevant', { size: 34, fill: C.tint1 }), 6, 1.6, C2);
    k.on(k.box(1420, 560, 520, 120, 'Enough depth', { size: 34, fill: C.tint1 }), 7, 0.1, C2);
    k.on(k.box(1420, 760, 520, 120, 'What readers act on', { size: 34, fill: C.tint1 }), 7, 1.6, C2);
    [360, 560, 760].forEach((y, i) => k.on(k.dots(`M990,560 L1150,${y}`), i === 0 ? 6 : 7, i === 0 ? 1.4 : (i - 1) * 1.5, C2));
    // phase D: the case (8-13)
    k.on(k.server(360, 520), 8, 0.6, { out: 10 });
    k.on(k.text('Bank', 360, 650, { size: 34, weight: 700, color: C.navy }), 8, 0.6, { out: 10 });
    k.on(k.doc(1100, 520, 520, 180, 'Periodic review', { size: 40 }), 8, 1.3, { out: 10 });
    k.on(k.dots('M470,520 L820,520'), 8, 1.0, { out: 10 });
    k.on(k.pill(1100, 730, 760, 90, 'Know Your Customer (KYC)', { size: 36 }), 9, 0.3, { out: 10 });
    const E = { out: 14 };
    k.on(k.person(300, 540, 1.3, 'Business customer'), 10, 0.55, E);
    k.on(k.pill(300, 820, 340, 60, 'Illustrative case', { fill: C.tint2, color: C.ink }), 10, 0.55, E);
    k.on(k.text('Monthly turnover', 1150, 300, { size: 36, weight: 700, color: C.navy }), 10, 1.2, E);
    const bar = (y, w, col, label, value, line, off, lLine, lOff) => {
      k.on(k.text(label, 600, y - 70, { size: 30, anchor: 'start', weight: 600 }), lLine, lOff, E);
      k.on(h.el('rect', { x: 600, y: y - 32, width: 1100, height: 64, rx: 14, fill: C.tint1 }), lLine, lOff, E);
      const r = h.el('rect', { x: 600, y: y - 32, width: 0, height: 64, rx: 14, fill: col });
      k.on(r, line, off, E);
      k.fx(() => r.setAttribute('width', w * h.seg(line, off, 1.2, 'out')));
      k.on(k.text(value, 600 + w + 24, y, { size: 38, weight: 700, anchor: 'start' }), line, off + 0.9, E);
    };
    bar(480, 360, C.blue, 'Declared at onboarding', '$200,000', 11, 0.6, 10, 2.0);
    bar(700, 900, C.navy, 'Averaged over the last six months', '$500,000', 13, 0.6, 12, 0);
    // phase E: the request splits (14-17)
    const F = { out: 18 };
    k.on(k.person(230, 540, 1.2, 'Analyst'), 14, 0.55, F);
    k.on(k.bot(1700, 560, 1.3, 'Agent'), 14, 0.8, { out: 16 });
    k.on(k.dots('M340,570 L1580,570'), 14, 1.1, { out: 16 });
    k.on(k.text('Before', 690, 430, { size: 32, weight: 700, color: C.grey }), 15, 0, F);
    k.on(k.box(690, 560, 560, 150, ['“review this customer and', 'fix our onboarding checks”'], { size: 30 }), 15, 0, { out: 18, dx: -200, dy: 0, dur: 1.0 });
    k.on(k.arrow(990, 530, 1140, 400), 16, 0.4, F);
    k.on(k.box(1470, 380, 600, 150, ['Review this customer', 'a judgement about one customer'], { size: 28 }), 16, 0.8, F);
    k.on(k.arrow(990, 590, 1140, 720), 17, 0, F);
    k.on(k.box(1470, 740, 600, 150, ['Fix onboarding checks', 'a change to a process'], { size: 28 }), 17, 0.3, F);
    k.on(k.pill(1470, 500, 480, 56, 'Own evidence, own owner', { fill: C.blue, size: 26 }), 17, 2.0, F);
    k.on(k.pill(1470, 860, 480, 56, 'Own evidence, own owner', { fill: C.blue, size: 26 }), 17, 2.3, F);
    // phase F: the restated Goal (18-21)
    k.on(k.text('After', 560, 300, { size: 32, weight: 700, color: C.navy }), 18, 0.55);
    k.on(k.doc(560, 450, 640, 200, ['Prepare a one-page', 'review memo'], { size: 38, stroke: C.blue, sw: 4 }), 18, 0.55);
    k.on(k.arrow(910, 450, 1390, 450, { color: C.blue }), 19, 0);
    k.on(k.pill(1140, 385, 320, 64, 'Escalate or not', { size: 30 }), 19, 1.6);
    k.on(k.person(1560, 420, 1.3, 'Compliance officer'), 19, 0.3);
    k.on(k.slot(360, 800, 520, 110, 'What should it read?', { color: C.ink, size: 32 }), 20, 0.8);
    k.on(k.slot(940, 800, 520, 110, 'Written for whom?', { color: C.ink, size: 32 }), 21, 0);
  });

  /* ------------------------------------------------------------------ 4. Context */
  SCENES.s04 = scene((h, k) => {
    // phase A (0-1)
    const A = { out: 2 };
    k.on(k.box(300, 330, 420, 150, ['Goal', 'Escalate or not'], { size: 32, fill: C.tint1 }), 0, 0, A);
    k.on(k.bot(960, 580, 1.8, 'Agent'), 1, 0, A);
    k.on(k.box(360, 620, 420, 130, 'Information', { size: 38 }), 1, 0.7, { out: 2, dx: -80, dy: 0 });
    k.on(k.arrow(600, 610, 820, 590), 1, 1.1, A);
    k.on(k.box(1560, 620, 420, 130, 'Limits', { size: 38 }), 1, 1.8, { out: 2, dx: 80, dy: 0 });
    k.on(k.arrow(1320, 610, 1100, 590), 1, 2.2, A);
    // phase B: the term and its facets (2-5)
    const B = { out: 6 };
    k.on(k.text('Context', 960, 360, { size: 130, weight: 700, color: C.navy }), 2, 0.55, B);
    [['Know', 2, 1.3], ['Use', 3, 0], ['Trust', 3, 0.5]].forEach(([t, l, o], i) => k.on(k.box(560 + 400 * i, 540, 340, 110, t, { size: 40, fill: C.tint1 }), l, o, B));
    [['Background', 4, 0.3], ['Reader', 4, 1.1], ['Scope', 4, 1.8], ['Format', 4, 2.5], ['Tone', 4, 3.2], ['Avoid', 5, 0.1]].forEach(([t, l, o], i) =>
      k.on(k.pill(235 + 290 * i, 720, 260, 76, t, { fill: C.blue, size: 30 }), l, o, B));
    k.on(k.slot(960, 880, 620, 100, 'Unstated: an assumption', { stroke: C.yellow, color: C.ink, size: 32 }), 5, 1.8, B);
    // phase C: a constraint with its reason (6-7)
    const Cc = { out: 8 };
    k.on(k.box(400, 420, 440, 130, 'Constraint', { size: 40 }), 6, 0.55, Cc);
    k.on(k.dots('M400,495 L400,655'), 6, 1.2, Cc);
    k.on(k.box(400, 730, 440, 130, 'Its reason', { size: 40, fill: C.tint1 }), 6, 1.5, Cc);
    k.on(k.bot(980, 560, 1.6, 'Model'), 7, 0, Cc);
    k.on(k.arrow(640, 560, 850, 560), 7, 0.3, Cc);
    k.on(k.arrow(1120, 560, 1300, 560), 7, 1.3, Cc);
    k.on(k.g([k.slot(1570, 560, 460, 150, 'Unlisted case', { color: C.ink, size: 36 }), k.badge(1800, 485, 'ok', 30)]), 7, 1.7, Cc);
    // phase D: sources and roles (8-14)
    const D = { out: 15 };
    const X = [420, 960, 1500];
    const files = ['Onboarding file', 'Transaction export', 'KYC policy'];
    const roles = ['Declared profile', 'Recorded activity', 'Required checks'];
    X.forEach((x, i) => {
      k.on(k.doc(x, 440, 440, 190, 'Source', { size: 34, color: C.grey }), 8, 0.55 + 0.3 * i, { out: 11 + i });
      k.on(k.doc(x, 440, 440, 190, files[i], { size: 34 }), 11 + i, 0.3, { out: 15, dy: 0 });
      k.on(k.slot(x, 660, 440, 100, 'Role'), 8, 1.2 + 0.3 * i, { out: 9 });
      k.on(k.dots(`M${x},545 L${x},605`), 9, 0.4 + 0.4 * i, D);
      k.on(k.slot(x, 660, 440, 100, 'One kind of fact', { color: C.ink }), 9, 0.6 + 0.4 * i, { out: 11 + i, dy: 0 });
      k.on(k.box(x, 660, 440, 100, roles[i], { size: 34, weight: 700, fill: C.tint1, stroke: C.blue, sw: 3 }), 11 + i, 1.3, { out: 15, dy: 0 });
    });
    k.on(k.pill(960, 270, 340, 70, 'KYC review', { size: 34 }), 10, 0, D);
    k.on(k.g([k.badge(1500, 790, 'stop', 30), k.text('Policy is not proof', 1500, 860, { size: 32, weight: 700, color: C.navy })]), 14, 0.5, D);
    // phase E: order (15-16)
    const E = { out: 17 };
    k.on(k.box(960, 600, 800, 640, []), 15, 0.55, E);
    ['Long document', 'Long document', 'Long document'].forEach((t, i) => k.on(k.doc(960, 365 + 140 * i, 700, 120, t, { size: 32 }), 15, 0.9 + 0.5 * i, E));
    k.on(k.box(960, 820, 700, 120, 'The instruction', { size: 34, weight: 700, fill: C.navy, color: C.white }), 16, 0.3, E);
    k.on(k.arrow(1450, 320, 1450, 850, { color: C.blue, w: 10 }), 16, 1.0, E);
    // phase F: settled and open (17-18)
    const tick = (x, t, line, off) => k.on(k.g([k.box(x, 560, 460, 240, t, { size: 36 }), k.badge(x, 440, 'ok', 36)]), line, off);
    tick(420, 'What to read', 17, 0.55);
    tick(960, ['How far to', 'trust it'], 17, 1.6);
    k.on(k.g([k.slot(1500, 560, 460, 240, 'When is it done?', { stroke: C.yellow, color: C.ink, size: 36 }), k.badge(1500, 440, 'warn', 36)]), 18, 0.2);
  });

  /* ------------------------------------------------------------------ 5. Success */
  SCENES.s05 = scene((h, k) => {
    k.caption('Source: Anthropic documentation, December 2026');
    // phase A: the loop needs an exit (0-2)
    const A = { out: 3 };
    const loop = k.on(h.el('ellipse', { cx: 460, cy: 560, rx: 250, ry: 210, fill: 'none', stroke: C.blue, 'stroke-width': 8 }), 0, 0.2, { out: 3, dy: 0 });
    k.on(k.bot(460, 550, 1.4, 'Agent'), 0, 0, A);
    const dot = k.on(h.circle(460, 350, 18, { fill: C.navy }), 0, 0.5, { out: 3, dy: 0 });
    k.fx(() => { const a = -Math.PI / 2 + h.t * 1.6; h.set(dot, { x: 250 * Math.cos(a), y: 560 + 210 * Math.sin(a) - 350, o: h.seg(0, 0.5, 0.4) * (1 - h.seg(3, 0, 0.45)) }); });
    k.on(k.arrow(730, 560, 960, 560, { color: C.blue }), 1, 0.2, A);
    k.on(k.box(1200, 560, 440, 160, ['Testable end', 'condition'], { size: 36, stroke: C.blue, sw: 4 }), 1, 0.6, A);
    k.on(k.person(1680, 540, 1.2, 'Reviewer'), 2, 0, A);
    k.on(k.dots('M1430,560 L1590,560'), 2, 0.4, A);
    // phase B: what the criteria specify (3-6)
    const B = { out: 7 };
    k.on(k.text('Success', 500, 400, { size: 120, weight: 700, color: C.navy }), 3, 0.55, B);
    k.on(k.text('What a reviewer inspects', 500, 510, { size: 36 }), 4, 0, B);
    k.on(k.doc(500, 720, 420, 150, 'Finished result', { size: 34 }), 4, 1.2, B);
    [['Required content', 5, 0.2], ['Evidence per claim', 5, 1.8], ['Unknowns handled', 6, 0.1], ['Stopping point', 6, 1.4]].forEach(([t, l, o], i) =>
      k.on(k.box(1350, 340 + 160 * i, 660, 120, t, { size: 38, fill: C.tint1 }), l, o, { out: 7, dx: 40, dy: 0 }));
    // phase C: criteria before the prompt (7-9)
    const Cc = { out: 10 };
    k.on(k.box(430, 420, 440, 120, 'Write criteria', { size: 36, stroke: C.blue, sw: 4 }), 7, 0.55, Cc);
    k.on(k.arrow(670, 420, 840, 420, { color: C.blue }), 7, 1.2, Cc);
    k.on(k.box(1080, 420, 440, 120, 'Test the prompt', { size: 36 }), 7, 1.5, Cc);
    k.on(k.box(430, 720, 440, 120, 'Read the output', { size: 36 }), 8, 0.3, Cc);
    k.on(k.arrow(670, 720, 840, 720), 8, 0.9, Cc);
    k.on(k.box(1080, 720, 440, 120, 'Criteria written after', { size: 32 }), 8, 1.2, Cc);
    k.on(k.dots('M1080,790 C1080,900 560,900 440,800', { color: C.yellow, w: 8 }), 9, 0, Cc);
    k.on(k.g([k.badge(1420, 720, 'warn', 34), k.text('Bent to fit', 1470, 720, { size: 36, weight: 700, color: C.navy, anchor: 'start' })]), 9, 0.5, Cc);
    // phase D: automated and human (10-11)
    const D = { out: 12 };
    k.on(k.text('The criteria set', 960, 340, { size: 40, weight: 700, color: C.navy }), 10, 0.55, D);
    k.on(h.el('rect', { x: 260, y: 420, width: 1400, height: 130, rx: 24, fill: C.tint1, stroke: C.tint3, 'stroke-width': 3 }), 10, 0.55, D);
    k.on(k.box(610, 485, 700, 130, 'Automated checks', { size: 40, fill: C.blue, color: C.white, stroke: C.blue }), 10, 1.0, D);
    k.on(k.server(610, 720), 10, 1.4, D);
    k.on(k.box(1310, 485, 700, 130, 'Human judgement', { size: 40, fill: C.navy, color: C.white, stroke: C.navy }), 11, 0.1, D);
    k.on(k.person(1310, 710, 1.1), 11, 0.5, D);
    // phase E: what a format check can show (12-13)
    const E = { out: 14 };
    k.on(k.doc(420, 420, 460, 150, ['A claim with', 'a citation'], { size: 34 }), 12, 0.55, E);
    k.on(k.arrow(680, 420, 860, 420), 12, 0.9, E);
    k.on(k.box(1100, 420, 440, 120, 'Format check', { size: 36 }), 12, 1.1, E);
    k.on(k.g([k.badge(1420, 420, 'ok', 32), k.text('Citation exists', 1470, 420, { size: 32, weight: 700, color: C.navy, anchor: 'start' })]), 12, 2.0, E);
    k.on(k.dots('M420,510 L420,670', { color: C.yellow, w: 8 }), 13, 0.3, E);
    k.on(k.doc(420, 750, 460, 130, 'Cited passage', { size: 34 }), 13, 0.6, E);
    k.on(k.g([k.badge(720, 600, 'warn', 34), k.text('Does it support the claim?', 775, 600, { size: 36, weight: 700, color: C.navy, anchor: 'start' })]), 13, 1.6, E);
    // phase F: an untestable instruction (14-15)
    const F = { out: 16 };
    k.on(k.box(700, 540, 720, 180, 'Make the memo accurate', { size: 40, fill: C.tint2, color: C.ink }), 14, 0.55, F);
    k.on(k.person(1450, 520, 1.3, 'Reviewer'), 15, 0, F);
    k.on(k.dots('M1080,540 L1350,540'), 15, 0.3, F);
    k.on(k.g([h.circle(1560, 370, 46, { fill: C.blue }), k.text('?', 1560, 373, { size: 52, weight: 700, color: C.white })]), 15, 0.8, F);
    // phase G: the four checks (16-23)
    k.on(k.box(440, 565, 700, 650, []), 16, 0.55);
    k.on(k.text('Draft memo', 440, 285, { size: 36, weight: 700, color: C.navy }), 16, 0.6);
    const fact = (y, t, line, off, o) => k.on(k.box(440, y, 620, 84, t, { size: 28, fill: C.tint1, shadow: false }), line, off, o);
    fact(370, 'Customer fact', 16, 1.0);
    k.on(k.pill(330, 465, 160, 52, 'Page', { fill: C.blue, size: 26 }), 18, 0.2);
    k.on(k.pill(550, 465, 160, 52, 'Row', { fill: C.blue, size: 26 }), 18, 0.8);
    [565, 690].forEach((y, i) => {
      k.on(k.box(440, y, 620, 108, [], { fill: C.tint1, shadow: false }), 19, 0.3 + 0.3 * i);
      k.on(k.text(['Explanation A of the gap', 'Explanation B of the gap'][i], 440, y + 26, { size: 28 }), 19, 0.3 + 0.3 * i);
      k.on(k.pill(250, y - 24, 190, 40, 'Hypothesis', { size: 22 }), 19, 1.6 + 0.4 * i);
      k.on(k.pill(610, y - 24, 260, 40, 'Evidence against', { fill: C.blue, size: 22 }), 20, 0.4 + 0.5 * i);
    });
    k.on(k.slot(440, 810, 620, 84, 'Unresolved figure unknown', { stroke: C.yellow, color: C.ink }), 21, 0.8);
    const checks = [['Document and locator', 17, 0.3], ['Hypotheses labelled', 19, 0.3], ['Evidence against', 20, 0.2], ['Unknowns left unknown', 21, 0.3]];
    checks.forEach(([t, l, o], i) => {
      const y = 340 + 130 * i;
      k.on(k.slot(1300, y, 840, 104, ''), 16, 0.9 + 0.25 * i, { out: l });
      k.on(k.g([k.box(1300, y, 840, 104, [], {}), k.text(t, 920, y, { size: 34, anchor: 'start' })]), l, o, { dy: 0 });
      k.on(k.slot(1640, y, 100, 64, ''), 23, 0.3 + 0.35 * i, { dy: 0 });
      k.on(k.badge(1640, y, 'ok', 24), 23, 0.8 + 0.35 * i, { dy: 0 });
    });
    k.on(k.box(1300, 865, 840, 100, 'Stop after supplied documents', { size: 34, weight: 700, fill: C.navy, color: C.white }), 22, 0.3);
    k.on(k.text('Yes or no', 1640, 255, { size: 28, weight: 700, color: C.navy }), 23, 0.3);
  });

  /* ------------------------------------------------------------------ 6. template and rewrite */
  SCENES.s06 = scene((h, k) => {
    // phase A: the template (0-9)
    const A = { out: 10 };
    const ys = [400, 610, 820], names = ['Goal', 'Context', 'Success'];
    names.forEach((n, i) => {
      // three blocks stack into the template rows
      const g = k.g([k.box(300, ys[i], 340, 150, n, { size: 40, weight: 700, fill: C.navy, color: C.white })]);
      k.on(g, 0, 0.3 + 0.4 * i, { out: 10, dx: [500, 900, 200][i], dy: 0, dur: 1.0 });
      k.on(k.slot(1150, ys[i], 1300, 150, ''), 0, 1.5 + 0.2 * i, A);
    });
    k.on(k.pill(820, 265, 220, 58, 'Versioned', { fill: C.blue }), 1, 0.1, { out: 8 });
    k.on(k.pill(1070, 265, 220, 58, 'Tested', { fill: C.blue }), 1, 1.0, { out: 8 });
    const part = (y, t, line, off) => k.on(k.text(t, 560, y, { size: 36, anchor: 'start' }), line, off, { out: 10, dx: 30, dy: 0 });
    part(378, 'Prepare this deliverable', 2, 0.2);
    part(428, 'so this person can decide this question', 3, 0);
    part(588, 'For this reader,', 4, 0.2);
    part(638, 'these sources, in these roles, within these limits', 5, 0);
    part(798, 'Include these elements,', 6, 0.2);
    part(848, 'check locators, mark unknowns, stop at this point', 7, 0);
    k.on(k.text('GCS: Goal, Context, Success', 960, 265, { size: 48, weight: 700, color: C.navy }), 8, 0.3, A);
    ys.forEach((y, i) => k.on(h.el('rect', { x: 500, y: y - 75, width: 1300, height: 150, rx: 18, fill: 'none', stroke: C.blue, 'stroke-width': 7 }), 9, 0.2 + 0.7 * i, { out: i < 2 ? 9 : 10, dy: 0, dim: i < 2 ? [] : [] }));
    // phase B: before and after (10-23)
    k.on(k.text('Before', 330, 250, { size: 36, weight: 700, color: C.grey }), 10, 0.55);
    k.on(k.box(330, 590, 460, 600, []), 10, 0.55);
    k.on(k.box(330, 470, 400, 180, ['“Analyse these', 'documents and tell', 'me what’s wrong.”'], { size: 30, fill: C.tint1, shadow: false }), 11, 0);
    k.on(k.slot(330, 650, 400, 90, 'No decision', { stroke: C.red, color: C.ink }), 12, 0.2);
    k.on(k.slot(330, 770, 400, 90, 'No standard of proof', { stroke: C.red, color: C.ink }), 12, 1.4);
    k.on(k.text('After', 1270, 250, { size: 36, weight: 700, color: C.navy }), 13, 0);
    k.on(k.box(1270, 590, 1100, 600, []), 13, 0);
    const DX = [925, 1270, 1615];
    DX.forEach((x, i) => {
      k.on(k.doc(x, 355, 310, 80, ['Onboarding file', 'Transaction export', 'KYC policy'][i], { size: 23 }), 13, 0.5 + 0.4 * i);
      k.on(k.pill(x, 428, 250, 40, ['Declared', 'Recorded', 'Required checks'][i], { fill: C.blue, size: 23 }), 16, 1.6 + 0.4 * i);
    });
    const row = (y, hh, name, line) => k.on(k.g([k.box(1270, y, 1040, hh, [], { fill: C.tint1, shadow: false }), k.text(name, 775, y, { size: 30, weight: 700, color: C.navy, anchor: 'start' })]), line, 0);
    const item = (y, t, line, off) => k.on(k.text(t, 955, y, { size: 27, anchor: 'start' }), line, off, { dx: 20, dy: 0 });
    row(515, 108, 'Goal', 14);
    item(495, 'A one-page review memo', 14, 0.3);
    item(537, 'for the officer’s decision: escalate or not', 15, 0.2);
    row(645, 128, 'Context', 16);
    item(618, 'Officer as reader, three source roles', 16, 0.3);
    item(668, 'No inferred intent from missing data', 17, 0.2);
    row(802, 160, 'Success', 18);
    item(757, 'A likely explanation', 18, 0.3);
    item(802, 'A credible alternative; what disproves each', 19, 0.2);
    item(847, 'A locator for every fact', 20, 0.2);
    k.on(k.badge(1800, 295, 'warn', 30), 21, 0.5);
    k.on(k.g([k.dots('M330,895 L330,945 L1270,945 L1270,895', { color: C.blue, w: 8 }), k.pill(700, 945, 340, 60, 'Same evidence', { size: 28 })]), 22, 0.8, { dy: 0 });
    k.on(k.pill(1060, 945, 300, 60, 'Same checks', { size: 28 }), 23, 0);
    k.on(k.text('Improvement not yet shown', 1270, 1000, { size: 26, weight: 700, color: C.navy }), 23, 1.0, { dy: 0 });
  });

  /* ------------------------------------------------------------------ 7. diagnose */
  SCENES.s07 = scene((h, k) => {
    k.caption('Source: agent memory simulation, Anthropic, 6 November 2026');
    // phase A: the tempting rewrite (0-1)
    const A = { out: 2 };
    k.on(k.doc(360, 540, 420, 190, 'Complete request', { size: 34 }), 0, 0, A);
    k.on(k.arrow(590, 540, 760, 540), 0, 0.5, A);
    k.on(k.bot(960, 540, 1.5, 'Agent'), 0, 0.7, A);
    k.on(k.arrow(1100, 540, 1300, 540), 0, 1.1, A);
    k.on(k.g([k.doc(1540, 540, 380, 190, 'Weak result', { size: 34, accent: C.yellow }), k.badge(1720, 455, 'warn', 32)]), 0, 1.4, A);
    k.on(k.g([h.line('M180,460 L540,620', { color: C.red, w: 12 }), h.line('M540,460 L180,620', { color: C.red, w: 12 }),
      k.text('Rewrite the whole prompt?', 360, 340, { size: 34, weight: 700, color: C.navy })]), 1, 0.6, A);
    // phase B: trace the failed check to a part (2-7)
    const B = { out: 8 };
    k.on(k.g([k.doc(380, 500, 420, 180, 'Weak draft', { size: 36, accent: C.yellow })]), 2, 0.55, B);
    k.on(k.g([k.badge(230, 660, 'stop', 28), k.text('Failed check', 275, 660, { size: 32, weight: 700, color: C.navy, anchor: 'start' })]), 2, 1.5, B);
    const P = ['Goal', 'Context', 'Success'], Y = [330, 560, 790];
    P.forEach((p, i) => k.on(k.box(1600, Y[i], 380, 140, p, { size: 42, weight: 700, color: C.navy }), 2, 1.0 + 0.3 * i, B));
    const tags = ['Wrong decision target', 'Wrong source or audience', 'Untestable ending'];
    tags.forEach((t, i) => {
      k.on(k.dots(`M600,500 C720,500 720,${Y[i]} 800,${Y[i]} L1400,${Y[i]}`, { color: C.blue }), 3 + i, 0.2, { out: 8, dy: 0 });
      k.on(k.box(1070, Y[i], 500, 92, t, { size: 30, fill: C.tint1 }), 3 + i, 0.5, { out: 8, dx: -200, dy: 0, dur: 1.0 });
    });
    k.on(k.pill(380, 340, 420, 64, 'Where to look first', { size: 30 }), 6, 0.4, B);
    k.on(k.text('Several causes possible', 380, 790, { size: 30, weight: 700, color: C.navy }), 7, 0.4, B);
    [0, 1, 2].forEach(i => k.on(h.el('rect', { x: 1410, y: Y[i] - 70, width: 380, height: 140, rx: 20, fill: 'none', stroke: C.yellow, 'stroke-width': 7 }), 7, 0.6 + 0.3 * i, { out: 8, dy: 0 }));
    // phase C: the draft and the loop (8-12)
    const Cc = { out: 13 };
    k.on(k.box(430, 560, 620, 520, []), 8, 0.55, Cc);
    k.on(k.text('Draft memo', 430, 355, { size: 36, weight: 700, color: C.navy }), 8, 0.6, Cc);
    k.on(k.box(430, 490, 540, 130, 'New onboarding controls', { size: 32, fill: C.tint1, shadow: false }), 8, 1.2, Cc);
    k.on(k.g([k.slot(430, 680, 540, 120, 'Escalation', { stroke: C.red, color: C.ink, size: 34 }), k.badge(700, 620, 'stop', 28)]), 9, 0.2, Cc);
    k.on(k.box(1320, 340, 460, 110, 'Restore the Goal', { size: 34, stroke: C.blue, sw: 4 }), 10, 0, { out: 12 });
    k.on(k.box(1320, 340, 460, 110, 'Change one thing', { size: 34, stroke: C.blue, sw: 4 }), 12, 0.2, { out: 13, dy: 0 });
    k.on(k.arrow(1470, 420, 1580, 620, { color: C.blue }), 10, 1.0, Cc);
    k.on(k.box(1560, 720, 440, 110, 'Rerun same cases', { size: 34 }), 10, 1.3, Cc);
    k.on(k.arrow(1310, 720, 1270, 720, { color: C.blue }), 11, 0, Cc);
    k.on(k.box(1030, 720, 440, 140, ['Inspect new', 'failures'], { size: 34 }), 11, 0.3, Cc);
    k.on(k.arrow(1020, 630, 1130, 420, { color: C.blue }), 11, 1.0, Cc);
    const m = k.on(h.circle(1320, 440, 18, { fill: C.navy }), 12, 0.5, { out: 13, dy: 0 });
    k.fx(() => {
      const pts = [[1320, 440], [1540, 630], [1290, 720], [1090, 610], [1320, 440]];
      const q = h.seg(12, 0.6, 2.6, 'lin') * 4, j = Math.min(3, Math.floor(q)), f = q - j;
      h.set(m, { x: pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f - 1320, y: pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f - 440, o: h.seg(12, 0.5, 0.3) * (1 - h.seg(13, 0, 0.45)) });
    });
    // several changes, one gain (13)
    const G = { out: 14 };
    ['Change 1', 'Change 2', 'Change 3'].forEach((t, i) => {
      k.on(k.box(500, 360 + 200 * i, 400, 110, ['First change', 'Second change', 'Third change'][i], { size: 34 }), 13, 0.55 + 0.2 * i, G);
      k.on(k.arrow(730, 360 + 200 * i, 1090, 560 + 60 * (i - 1)), 13, 1.0 + 0.2 * i, G);
    });
    k.on(k.g([k.box(1330, 560, 420, 200, 'Gain', { size: 48, weight: 700, color: C.navy }), k.badge(1540, 460, 'warn', 36)]), 13, 1.5, G);
    // phase E: the documented simulation (14-18)
    const E = { out: 19 };
    k.on(k.text('Anthropic simulation of agent memory, November 2026', 960, 290, { size: 36, weight: 700, color: C.navy }), 14, 0.55, E);
    k.on(k.text('Graded facts captured', 960, 355, { size: 30, color: C.grey }), 14, 1.6, E);
    const bar = (y, n, col, name, line, off) => {
      k.on(k.text(name, 560, y, { size: 32, anchor: 'end' }), line, off, E);
      k.on(h.el('rect', { x: 600, y: y - 34, width: 912, height: 68, rx: 14, fill: C.tint1 }), line, off, E);
      const r = k.on(h.el('rect', { x: 600, y: y - 34, width: 0, height: 68, rx: 14, fill: col }), line, off, E);
      const t = k.on(k.text('', 1545, y, { size: 38, weight: 700, anchor: 'start' }), line, off, E);
      k.fx(() => { const p = h.seg(line, off + 0.2, 1.6, 'out'); r.setAttribute('width', 16 * n * p); t.textContent = Math.round(n * p) + ' of 57'; });
    };
    bar(450, 41, C.blue, 'First version', 15, 0);
    bar(560, 57, C.navy, 'Revised version', 16, 0);
    k.on(k.box(690, 730, 420, 110, 'Storage design', { size: 34, fill: C.tint1 }), 17, 0.2, E);
    k.on(k.box(1230, 730, 420, 110, 'Instructions', { size: 34, fill: C.tint1 }), 17, 1.0, E);
    k.on(k.dots('M910,730 L1010,730', { color: C.blue, w: 9 }), 17, 1.8, { out: 19, dy: 0 });
    k.on(k.box(960, 880, 620, 100, 'Changed together: no credit', { size: 32, fill: C.white, stroke: C.yellow, sw: 6 }), 18, 0.3, E);
    // phase F: check the inputs (19-21)
    k.on(k.text('Check the inputs', 960, 270, { size: 40, weight: 700, color: C.navy }), 19, 0.55);
    k.on(k.doc(440, 520, 500, 170, 'Relevant passage', { size: 36 }), 19, 0.55);
    k.on(k.arrow(720, 520, 960, 520), 19, 1.0);
    k.on(k.bot(1130, 520, 1.4, 'Agent'), 19, 1.2);
    ['Absent', 'Truncated', 'Overlooked'].forEach((t, i) =>
      k.on(k.box(230 + 210 * i, 700, 195, 90, t, { size: 28, fill: C.white, stroke: C.yellow, sw: 5 }), 20, 0.6 + 0.8 * i));
    k.on(k.box(1600, 440, 380, 120, 'Rewritten Goal', { size: 34, fill: C.tint1 }), 21, 0);
    k.on(k.arrow(1390, 460, 1260, 500), 21, 0.5);
    k.on(k.g([k.badge(1420, 720, 'warn', 32), k.text('Likely little gain', 1470, 720, { size: 32, weight: 700, color: C.navy, anchor: 'start' })]), 21, 1.4);
  });

  /* ------------------------------------------------------------------ 8. summary */
  SCENES.s08 = scene((h, k) => {
    k.on(k.doc(300, 480, 360, 170, 'Request', { size: 38 }), 0, 0);
    k.on(k.person(300, 700, 1.0, 'Reviewer'), 0, 0.6);
    const Y = [305, 480, 655, 830];
    Y.slice(0, 3).forEach((y, i) => k.on(k.slot(1180, y, 1120, 145, ''), 1, 0.2 + 0.25 * i, { out: [2, 3, 5][i] }));
    const tile = (i, name, line) => k.on(k.g([k.box(1180, Y[i], 1120, 145, [], {}), k.text(name, 660, Y[i], { size: 38, weight: 700, color: C.navy, anchor: 'start' })]), line, 0.2, { dy: 0 });
    const sub = (i, t, line, off, dy = 0) => k.on(k.text(t, 930, Y[i] + dy, { size: 30, anchor: 'start' }), line, off, { dx: 20, dy: 0 });
    tile(0, 'Goal', 2);
    sub(0, 'One outcome, one decision', 2, 0.9);
    tile(1, 'Context', 3);
    sub(1, 'Reader named', 3, 0.7, -25);
    sub(1, 'Each source limited to what it shows', 4, 0.3, 25);
    tile(2, 'Success', 5);
    sub(2, '“Done” becomes criteria', 5, 0.9, -25);
    sub(2, 'Unknowns and stopping point', 6, 0.3, 25);
    tile(3, 'Diagnose', 7);
    sub(3, 'Trace the failed check to one part', 7, 1.0, -25);
    sub(3, 'Change one thing at a time', 8, 0.2, 25);
    k.on(k.pill(300, 300, 420, 70, 'Rerun the same cases', { size: 28 }), 9, 0.6);
    k.on(k.dots('M300,340 L300,390', { color: C.blue, w: 8 }), 9, 1.0, { dy: 0 });
    Y.forEach((y, i) => k.on(h.el('rect', { x: 620, y: y - 72, width: 1120, height: 145, rx: 20, fill: 'none', stroke: C.blue, 'stroke-width': 5 }), 10, 0.2 + 0.3 * i, { dy: 0 }));
    k.on(k.g([h.circle(480, 395, 40, { fill: C.blue }), k.text('?', 480, 398, { size: 46, weight: 700, color: C.white })]), 11, 0.8);
  });
})();
