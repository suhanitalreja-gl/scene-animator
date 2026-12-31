/* scenes.js for Context and Process Mapping: Work That Fits Skills
 * One SCENES.<id> per scene in script.json. Line indexes in h.seg are 0-based.
 */
(function () {
  const C = GL.C, clamp = GL.clamp;

  /* ------------------------------------------------------------------ helpers */
  function tile(h, cx, cy, w, hh, lines, o = {}) {
    const g = h.group(o.parent);
    h.card(cx, cy, w, hh, { r: o.r === undefined ? 22 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
    const arr = Array.isArray(lines) ? lines : [lines];
    const size = o.size || 30, lh = o.lh || size * 1.35;
    arr.forEach((s, i) => h.label(s, cx + (o.dx || 0), cy + (i - (arr.length - 1) / 2) * lh + (o.dy || 0),
      { size, weight: o.weight || 600, color: o.color || C.ink, parent: g }));
    return g;
  }
  function pill(h, cx, cy, w, hh, s, o = {}) {
    return tile(h, cx, cy, w, hh, s, {
      r: hh / 2, fill: o.fill || C.navy, stroke: o.stroke || o.fill || C.navy, color: o.color || C.white,
      size: o.size || 28, weight: 700, shadow: false, parent: o.parent
    });
  }
  function text(h, s, x, y, o = {}) {
    return h.label(s, x, y, { size: o.size || 30, weight: o.weight || 700, color: o.color || C.navy, anchor: o.anchor, parent: o.parent });
  }
  function ap(h, el, i, off, d, o = {}) {
    const p = h.seg(i, off, d === undefined ? 0.6 : d, 'out');
    const f = o.from === undefined ? 0.9 : o.from;
    h.set(el, { o: p * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p), y: (o.dy || 0) * (1 - p) });
    return p;
  }
  /* opacity of a phase that starts on line a (null = scene start) and ends when line b starts (null = never) */
  function ph(h, g, a, b) {
    const i = a === null ? 1 : h.seg(a, 0.45, 0.6);
    const o = b === null ? 1 : 1 - h.seg(b, 0, 0.4);
    h.set(g, { o: i * o });
  }
  function ring(h, cx, cy, w, hh, o = {}) {
    return h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: o.r === undefined ? 22 : o.r,
      fill: 'none', stroke: o.color || C.blue, 'stroke-width': o.sw || 5, 'stroke-dasharray': o.dash || null }, o.parent || h.g);
  }
  function bar(h, x, y, w, hh, fill, parent) {
    return h.el('rect', { x, y, width: w, height: hh, rx: 6, fill }, parent || h.g);
  }
  function into(p, el) { p.appendChild(el); return el; }
  function badge(h, p, x, y, kind, r) { return into(p, h.badge(x, y, kind, r)); }

  /* ------------------------------------------------------------------ intro is generated */

  /* ------------------------------------------------------------------ 1. cover */
  SCENES.s01 = {
    build(h) {
      const s = {};
      const A = s.A = h.group();
      s.client = h.group(A);
      h.person(200, 500, 1.3, { parent: s.client });
      text(h, 'Client', 200, 650, { parent: s.client });
      s.skill = h.group(A);
      h.card(1500, 390, 580, 290, { parent: s.skill });
      text(h, 'Agent Skill', 1500, 285, { parent: s.skill, size: 34 });
      s.wf = h.group(A);
      h.card(1500, 740, 580, 290, { parent: s.wf });
      text(h, 'Workflow in code', 1500, 635, { parent: s.wf, size: 34 });
      s.page = h.group(A);
      h.doc(1330, 385, 100, 80, { parent: s.page });
      text(h, 'Task instructions', 1545, 385, { parent: s.page, size: 28, color: C.ink });
      // the long list
      s.cards = [];
      for (let k = 0; k < 8; k++) {
        const x = 500 + 270 * (k % 2), y = 340 + 100 * Math.floor(k / 2);
        const g = h.group(A);
        h.card(x, y, 240, 72, { r: 14, parent: g });
        bar(h, x - 98, y - 18, 110, 11, C.blue, g);
        bar(h, x - 98, y + 8, 180, 10, C.tint2, g);
        const hi = ring(h, x, y, 240, 72, { r: 14, sw: 4, parent: g });
        s.cards.push({ g, hi, x, y });
      }
      s.listLab = text(h, 'A long list', 635, 750, { parent: A });
      // destinations of the cards
      s.dest = { 1: [1370, 480], 2: [1530, 480], 5: [1690 - 30, 480], 0: [1370, 715], 3: [1530, 715], 4: [1660, 715], 6: [1450, 815], 7: [1610, 815] };
      s.term = pill(h, 1050, 540, 320, 70, 'One-shot execution', { parent: A });
      s.track = h.dotted('M430,880 L1190,880', { w: 8, parent: A });
      s.t0 = text(h, 'Start', 350, 880, { parent: A, size: 28 });
      s.t1 = text(h, 'Finish', 1280, 880, { parent: A, size: 28 });
      s.dot = h.circle(430, 880, 18, { fill: C.navy, parent: A });
      s.ok = badge(h, A, 1190, 880, 'ok', 24);

      // wrong choices
      const B = s.B = h.group();
      s.bHead = pill(h, 960, 255, 560, 68, 'A wrong choice costs', { parent: B });
      s.bl = h.group(B);
      h.card(520, 630, 800, 600, { parent: s.bl });
      text(h, 'Skill, wrong process', 520, 385, { parent: s.bl, size: 34 });
      h.bot(250, 600, 1.1, { parent: s.bl });
      s.docs = [0, 1, 2].map(k => {
        const g = h.group(B), x = 490 + 150 * k;
        h.doc(x, 600, 120, 140, { parent: g });
        const e = badge(h, g, x + 50, 535, 'stop', 22);
        return { g, e };
      });
      s.uncaught = text(h, 'Errors go uncaught', 520, 820, { parent: B, color: C.ink });
      s.br = h.group(B);
      h.card(1400, 630, 800, 600, { parent: s.br });
      text(h, 'Workflow, simple draft', 1400, 385, { parent: s.br, size: 34 });
      s.draft = h.group(B);
      h.doc(1400, 500, 120, 100, { parent: s.draft });
      s.vl = text(h, 'Task value', 1060, 640, { parent: B, anchor: 'start', size: 28, color: C.ink });
      s.vb = bar(h, 1310, 620, 120, 40, C.tint3, B);
      s.el = text(h, 'Engineering time', 1060, 740, { parent: B, anchor: 'start', size: 28, color: C.ink });
      s.eb = bar(h, 1340, 720, 0, 40, C.navy, B);

      // review can cost more than it saves
      const R = s.R = h.group();
      text(h, 'A process that suits a Skill', 960, 290, { parent: R, size: 40 });
      s.rdoc = h.group(R);
      h.doc(500, 450, 150, 120, { parent: s.rdoc });
      text(h, 'Draft', 500, 550, { parent: s.rdoc, size: 28 });
      s.rper = h.group(R);
      h.person(1420, 440, 1, { parent: s.rper });
      text(h, 'Reviewer', 1420, 565, { parent: s.rper, size: 28 });
      s.rpath = h.dotted('M600,450 L1330,450', { w: 8, parent: R });
      s.rdot = h.circle(600, 450, 16, { fill: C.navy, parent: R });
      s.sl = text(h, 'Saving', 330, 700, { parent: R, anchor: 'start', color: C.ink });
      s.sb = bar(h, 660, 675, 0, 50, C.green, R);
      s.cl = text(h, 'Review cost', 330, 830, { parent: R, anchor: 'start', color: C.ink });
      s.cb = bar(h, 660, 805, 0, 50, C.red, R);

      // the question
      const Q = s.Q = h.group();
      s.q1 = pill(h, 960, 330, 620, 110, 'Which ones fit?', { parent: Q, size: 50 });
      s.qa = tile(h, 520, 570, 560, 160, 'Agent Skill', { parent: Q, size: 40, color: C.navy });
      s.qb = tile(h, 1400, 570, 560, 160, 'Workflow in code', { parent: Q, size: 40, color: C.navy });
      s.q2 = pill(h, 960, 850, 720, 100, 'Does each one pay?', { parent: Q, size: 44, fill: C.blue });
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 7);
      ap(h, s.client, -1, 0.1, 0.6);
      s.cards.forEach((c, k) => {
        const p = h.seg(0, 0.5 + 0.22 * k, 0.6, 'out');
        const goSkill = k === 1 || k === 2 || k === 5;
        const m = goSkill ? h.seg(2, 0.7 + 0.7 * [1, 2, 5].indexOf(k), 0.9) : h.seg(4, 0.2 + 0.5 * [0, 3, 4, 6, 7].indexOf(k), 0.8);
        const d = s.dest[k];
        h.set(c.g, { o: p, x: (d[0] - c.x) * m, y: (d[1] - c.y) * m + 30 * (1 - p), s: 1 - 0.45 * m });
        h.set(c.hi, { o: h.seg(1, 0.2, 0.6) * (1 - h.seg(2, 0.2, 0.4)) });
      });
      h.set(s.listLab, { o: h.seg(0, 1.2, 0.6) * (1 - h.seg(2, 0.3, 0.5)) });
      ap(h, s.skill, 2, 0, 0.6);
      const pg = h.seg(3, 0.3, 1.1);
      h.set(s.page, { o: h.seg(3, 0.3, 0.6), x: 0, y: 20 * (1 - pg), s: 0.9 + 0.1 * pg });
      ap(h, s.wf, 4, 0, 0.6);
      ap(h, s.term, 5, 0.6, 0.7);
      h.set(s.track, { o: h.seg(6, 0, 0.5) });
      h.set(s.t0, { o: h.seg(6, 0, 0.5) });
      h.set(s.t1, { o: h.seg(6, 0.2, 0.5) });
      h.set(s.dot, { o: h.seg(6, 0.2, 0.4) * (1 - h.seg(6, 2.6, 0.3)), x: 760 * h.seg(6, 0.6, 1.9) });
      ap(h, s.ok, 6, 2.6, 0.5, { from: 0.4 });

      ph(h, s.B, 7, 11);
      ap(h, s.bHead, 7, 0.6, 0.6);
      ap(h, s.bl, 7, 0.9, 0.6); ap(h, s.br, 7, 1.3, 0.6);
      s.docs.forEach((d, k) => {
        const p = h.seg(8, 0.6 + 0.4 * k, 0.9);
        h.set(d.g, { o: h.seg(8, 0.6 + 0.4 * k, 0.4), x: -130 * (1 - p) });
        h.set(d.e, { o: h.seg(8, 2.2 + 0.25 * k, 0.4) });
      });
      h.set(s.uncaught, { o: h.seg(8, 2.6, 0.5) });
      ap(h, s.draft, 9, 0.6, 0.6);
      h.set(s.vl, { o: h.seg(9, 1.4, 0.5) });
      h.set(s.vb, { o: h.seg(9, 1.4, 0.5) });
      h.set(s.el, { o: h.seg(10, 0, 0.5) });
      s.eb.setAttribute('width', 400 * h.seg(10, 0.3, 1.8));
      h.set(s.eb, { o: h.seg(10, 0.3, 0.2) });

      ph(h, s.R, 11, 13);
      ap(h, s.rdoc, 11, 0.6, 0.6); ap(h, s.rper, 11, 0.9, 0.6);
      h.set(s.rpath, { o: h.seg(11, 1.1, 0.5) });
      h.set(s.rdot, { o: h.seg(11, 1.1, 0.3) * (1 - h.seg(12, 0.6, 0.3)), x: 730 * h.seg(11, 1.3, 1.6) });
      h.set(s.sl, { o: h.seg(12, 0, 0.4) });
      s.sb.setAttribute('width', 420 * h.seg(12, 0.1, 0.8)); h.set(s.sb, { o: h.seg(12, 0.1, 0.2) });
      h.set(s.cl, { o: h.seg(12, 0.7, 0.4) });
      s.cb.setAttribute('width', 700 * h.seg(12, 0.9, 1.3)); h.set(s.cb, { o: h.seg(12, 0.9, 0.2) });

      ph(h, s.Q, 13, null);
      ap(h, s.q1, 13, 0.6, 0.7);
      ap(h, s.qa, 13, 1.0, 0.6); ap(h, s.qb, 13, 1.3, 0.6);
      ap(h, s.q2, 14, 0.4, 0.7);
    }
  };

  /* ------------------------------------------------------------------ 2. agenda */
  SCENES.s02 = {
    build(h) {
      const s = {};
      const A = s.A = h.group();
      s.fit = tile(h, 600, 560, 420, 200, 'Fit', { parent: A, size: 64, color: C.navy });
      s.cost = tile(h, 1320, 560, 420, 200, 'Cost', { parent: A, size: 64, color: C.navy });
      s.path = h.dotted('M830,560 L1090,560', { w: 10, parent: A });
      s.glow = ring(h, 600, 560, 420, 200, { parent: A });
      const items = ['Define one-shot execution', 'Check four signs of a good fit', 'Compare claims, contracts and proposals',
        'Spot three signs of a poor fit', 'Weigh build, buy and cost per task'];
      s.rows = items.map((t, i) => {
        const y = 300 + 150 * i, g = h.group();
        h.circle(160, y, 40, { fill: C.navy, parent: g });
        h.label(String(i + 1), 160, y + 1, { size: 34, weight: 700, color: C.white, parent: g });
        text(h, t, 240, y, { parent: g, anchor: 'start', size: 38 });
        return g;
      });
      s.p1 = pill(h, 1290, 300, 340, 62, 'One-shot execution', { fill: C.blue, size: 26 });
      s.p1b = pill(h, 1650, 300, 340, 62, 'One-shot prompting', { fill: C.tint1, stroke: C.tint3, color: C.navy, size: 26 });
      s.docs = [0, 1, 2].map(k => h.doc(1270 + 160 * k, 600, 120, 96));
      s.p4 = pill(h, 1350, 750, 320, 62, 'Fixed workflow', { fill: C.blue, size: 26 });
      s.p5 = pill(h, 1350, 900, 320, 62, 'Cost per task', { fill: C.blue, size: 26 });
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 2);
      ap(h, s.fit, -1, 0.1, 0.6);
      h.set(s.path, { o: h.seg(0, 0.9, 0.5) });
      ap(h, s.cost, 0, 1.3, 0.6);
      h.set(s.glow, { o: h.seg(1, 0.2, 0.5) });
      const at = [[2, 0.6], [4, 0], [5, 0], [7, 0], [9, 0]];
      s.rows.forEach((r, i) => ap(h, r, at[i][0], at[i][1], 0.6, { dx: -30 }));
      ap(h, s.p1, 2, 1.4, 0.6); ap(h, s.p1b, 3, 0.4, 0.6);
      s.docs.forEach((d, k) => ap(h, d, 6, 0.3 + 0.5 * k, 0.6, { dy: 20 }));
      ap(h, s.p4, 8, 0.6, 0.6); ap(h, s.p5, 10, 0.4, 0.6);
    }
  };

  /* ------------------------------------------------------------------ 3. prompting vs execution */
  SCENES.s03 = {
    build(h) {
      const s = {};
      const A = s.A = h.group();
      s.left = h.group(A);
      h.card(480, 610, 760, 760, { parent: s.left });
      text(h, 'One-shot prompting', 480, 295, { parent: s.left, size: 38 });
      s.prompt = h.group(A);
      h.card(480, 600, 540, 420, { fill: C.tint1, parent: s.prompt, shadow: false });
      text(h, 'Prompt', 480, 432, { parent: s.prompt });
      bar(h, 270, 480, 420, 14, C.tint3, s.prompt);
      bar(h, 270, 510, 300, 14, C.tint3, s.prompt);
      s.ex = h.group(A);
      h.doc(480, 640, 260, 150, { parent: s.ex });
      s.exLab = text(h, 'One example', 480, 870, { parent: A, size: 34 });
      s.right = h.group(A);
      h.card(1365, 610, 910, 760, { parent: s.right });
      text(h, 'One-shot execution', 1365, 295, { parent: s.right, size: 38 });
      s.io = h.group(A);
      h.doc(1040, 500, 130, 120, { parent: s.io });
      text(h, 'Input', 1040, 605, { parent: s.io, size: 28 });
      h.doc(1690, 500, 130, 120, { parent: s.io });
      text(h, 'Output', 1690, 605, { parent: s.io, size: 28 });
      h.dotted('M1125,500 L1605,500', { w: 8, parent: s.io });
      s.dot = h.circle(1125, 500, 18, { fill: C.navy, parent: A });
      s.no = [['Approval', 1240], ['Waiting', 1490]].map(([t, x]) => {
        const g = h.group(A);
        pill(h, x, 400, 210, 60, t, { parent: g, fill: C.tint1, stroke: C.tint3, color: C.ink, size: 26 });
        badge(h, g, x + 105, 374, 'stop', 20);
        return g;
      });
      s.calls = text(h, 'Several model calls', 1365, 875, { parent: A, color: C.ink });
      s.steps = [['Load Skill', 1210, 700], ['Read file', 1520, 700], ['Run script', 1210, 795], ['Draft', 1520, 795]].map(([t, x, y]) => {
        const g = h.group(A);
        tile(h, x, y, 280, 70, t, { parent: g, size: 28, shadow: false, fill: C.tint1 });
        const r = ring(h, x, y, 280, 70, { parent: g, sw: 4 });
        return { g, r };
      });
      s.one = ring(h, 1365, 750, 660, 196, { parent: A, sw: 4, dash: '10 9' });
      s.oneLab = text(h, 'One run', 1365, 930, { parent: A, size: 34 });
      s.ok = badge(h, A, 1760, 440, 'ok', 28);

      const B = s.B = h.group();
      s.in = h.group(B);
      h.doc(200, 450, 140, 130, { parent: s.in });
      text(h, 'Run', 200, 565, { parent: s.in });
      s.tr = h.dotted('M300,450 L700,450', { w: 8, parent: B });
      s.d2 = h.circle(300, 450, 18, { fill: C.navy, parent: B });
      s.stopLab = text(h, 'Stops partway', 560, 540, { parent: B, color: C.ink });
      s.gate = tile(h, 560, 310, 440, 90, 'Approval or reply', { parent: B, size: 32, color: C.navy });
      s.sw = h.group(B);
      h.card(1330, 560, 860, 650, { parent: s.sw });
      text(h, 'Other software', 1330, 300, { parent: s.sw, size: 38 });
      s.jobs = [['Store progress', 430], ['Resume later', 570], ['Handle no reply', 710]].map(([t, y]) =>
        tile(h, 1270, y, 560, 100, t, { parent: B, size: 34, fill: C.tint1, shadow: false }));
      s.folder = h.group(B);
      h.el('rect', { x: 300, y: 690, width: 150, height: 46, rx: 14, fill: C.tint3 }, s.folder);
      h.card(460, 800, 320, 190, { fill: C.tint1, stroke: C.blue, sw: 4, parent: s.folder });
      text(h, 'Skill folder', 460, 800, { parent: s.folder, size: 34 });
      s.x = [430, 570, 710].map(y => badge(h, B, 1630, y, 'stop', 30));

      const D = s.D = h.group();
      s.head = pill(h, 960, 270, 380, 70, 'First check', { parent: D, size: 34 });
      s.tray = h.group(D);
      h.card(640, 700, 900, 340, { fill: C.tint1, parent: s.tray, shadow: false });
      text(h, 'Available when it starts', 640, 830, { parent: s.tray, size: 34 });
      s.in3 = [['Input', 360], ['Reference', 640], ['Rules', 920]].map(([t, x]) => {
        const g = h.group(D);
        tile(h, x, 660, 250, 150, t, { parent: g, size: 32, color: C.navy });
        return g;
      });
      s.p3 = h.dotted('M1100,700 L1450,700', { w: 10, parent: D });
      s.d3 = h.circle(1100, 700, 20, { fill: C.navy, parent: D });
      s.out = h.group(D);
      h.doc(1590, 700, 180, 170, { parent: s.out });
      text(h, 'Finished output', 1590, 830, { parent: s.out });
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 9);
      ap(h, s.left, -1, 0.1, 0.6);
      ap(h, s.prompt, 0, 0.8, 0.6);
      const e = h.seg(1, 0.7, 1.1);
      h.set(s.ex, { o: h.seg(1, 0.7, 0.4), y: -110 * (1 - e) });
      h.set(s.exLab, { o: h.seg(1, 1.6, 0.5) });
      ap(h, s.right, 2, 0, 0.6);
      ap(h, s.io, 2, 0.8, 0.6);
      h.set(s.dot, { o: h.seg(3, 0, 0.4) * (1 - h.seg(5, 0, 0.3)), x: 480 * h.seg(3, 0.5, 2.0) });
      s.no.forEach((g, i) => ap(h, g, 4, 0.3 + 1.4 * i, 0.6, { dy: -16 }));
      h.set(s.calls, { o: h.seg(5, 0.3, 0.6) * (1 - h.seg(7, 2.2, 0.3)) });
      const lit = [[6, 0.8], [6, 2.0], [6, 3.3], [7, 0.3]];
      s.steps.forEach((st, i) => {
        ap(h, st.g, 5, 0.4 + 0.25 * i, 0.6);
        h.set(st.r, { o: h.seg(lit[i][0], lit[i][1], 0.4) });
      });
      h.set(s.one, { o: h.seg(7, 2.6, 0.6) });
      h.set(s.oneLab, { o: h.seg(7, 2.8, 0.6) });
      ap(h, s.ok, 8, 0.6, 0.6, { from: 0.4 });

      ph(h, s.B, 9, 15);
      ap(h, s.in, 9, 0.6, 0.6);
      h.set(s.tr, { o: h.seg(9, 0.8, 0.5) });
      h.set(s.d2, { o: h.seg(9, 1.1, 0.3), x: 260 * h.seg(9, 1.4, 1.2) });
      h.set(s.stopLab, { o: h.seg(9, 2.5, 0.5) });
      ap(h, s.gate, 10, 0.2, 0.6, { dy: -20 });
      ap(h, s.sw, 10, 1.8, 0.7, { dx: 30 });
      ap(h, s.jobs[0], 11, 0.4, 0.6, { dx: 30 });
      ap(h, s.jobs[1], 11, 2.0, 0.6, { dx: 30 });
      ap(h, s.jobs[2], 12, 0.4, 0.6, { dx: 30 });
      ap(h, s.folder, 13, 0.2, 0.7, { dy: 24 });
      s.x.forEach((b, i) => ap(h, b, 14, 0.3 + 0.45 * i, 0.5, { from: 0.4 }));

      ph(h, s.D, 15, null);
      ap(h, s.head, 15, 0.6, 0.6);
      ap(h, s.tray, 15, 1.0, 0.6);
      s.in3.forEach((g, i) => {
        const p = h.seg(16, 0.1 + 0.4 * i, 0.8);
        h.set(g, { o: h.seg(16, 0.1 + 0.4 * i, 0.4), y: -200 * (1 - p) });
      });
      h.set(s.p3, { o: h.seg(16, 1.5, 0.4) });
      h.set(s.d3, { o: h.seg(16, 1.7, 0.3) * (1 - h.seg(16, 3.0, 0.3)), x: 350 * h.seg(16, 1.8, 1.2) });
      ap(h, s.out, 16, 2.9, 0.6);
    }
  };

  /* ------------------------------------------------------------------ 4. four signs */
  SCENES.s04 = {
    build(h) {
      const s = {};
      const X = s.X = [300, 740, 1180, 1620];
      s.track = h.dotted('M130,550 L1790,550', { w: 8 });
      const names = [['Clear input', 'and output'], ['Known', 'steps'], ['Judgment', 'written down'], ['A person', 'reviews']];
      s.gates = names.map((n, i) => {
        const g = h.group();
        h.card(X[i], 345, 390, 180, { parent: g });
        h.circle(X[i], 296, 28, { fill: C.navy, parent: g });
        h.label(String(i + 1), X[i], 297, { size: 28, weight: 700, color: C.white, parent: g });
        n.forEach((t, k) => text(h, t, X[i], 356 + 44 * k, { parent: g, size: 34 }));
        const lit = ring(h, X[i], 345, 390, 180, { r: 24, sw: 6 });
        return { g, lit };
      });
      s.walk = h.circle(130, 550, 19, { fill: C.navy });
      // reasons, one under each gate
      const R = s.R = h.group();
      s.r1 = h.group(R);
      h.doc(220, 710, 130, 140, { parent: s.r1 });
      text(h, 'Input', 220, 825, { parent: s.r1, size: 28 });
      s.gap = h.group(R);
      h.el('rect', { x: 166, y: 692, width: 108, height: 24, rx: 4, fill: C.white, stroke: C.yellow, 'stroke-width': 4, 'stroke-dasharray': '8 6' }, s.gap);
      s.r1b = h.group(R);
      h.doc(390, 710, 130, 140, { parent: s.r1b });
      text(h, 'Output', 390, 825, { parent: s.r1b, size: 28 });
      s.qm = h.group(R);
      h.circle(445, 645, 28, { fill: C.yellow, parent: s.qm });
      h.label('?', 445, 646, { size: 34, weight: 700, color: C.ink, parent: s.qm });
      s.und = ring(h, 390, 710, 158, 168, { parent: R, color: C.yellow, dash: '10 9', r: 18 });
      s.r2 = [0, 1, 2].map(k => {
        const g = h.group(R), y = 665 + 75 * k;
        h.card(740, y, 280, 58, { r: 14, parent: g });
        h.circle(630, y, 16, { fill: C.blue, parent: g });
        bar(h, 665, y - 6, 170, 12, C.tint3, g);
        return g;
      });
      s.miss = badge(h, R, 880, 815, 'warn', 26);
      s.exp = h.group(R);
      h.person(1080, 690, 0.8, { parent: s.exp });
      text(h, 'Expert', 1080, 800, { parent: s.exp, size: 28 });
      s.mod = h.group(R);
      h.bot(1290, 700, 0.8, { parent: s.mod });
      text(h, 'Model', 1290, 800, { parent: s.mod, size: 28 });
      s.rule = tile(h, 1080, 900, 170, 62, 'Rule', { parent: R, size: 28, fill: C.tint1, shadow: false });
      s.rev = h.group(R);
      h.person(1520, 700, 0.85, { parent: s.rev });
      text(h, 'Reviewer', 1520, 815, { parent: s.rev, size: 28 });
      s.rdoc = h.group(R);
      h.doc(1715, 705, 130, 140, { parent: s.rdoc });
      s.err = badge(h, R, 1760, 645, 'stop', 24);
      s.own = badge(h, R, 1580, 645, 'ok', 24);
      // the legal team example
      const E = s.E = h.group();
      s.cap = [['Contract in,', 'list out'], ['Review steps', 'are known'], ['Accepted terms', 'written as rules'], ['A lawyer reads', 'every draft']].map((t, i) =>
        tile(h, X[i], 720, 390, 130, t, { parent: E, size: 28, fill: C.tint1, shadow: false }));
      s.std = tile(h, 300, 890, 390, 80, '25-clause standard', { parent: E, size: 28, color: C.navy });
      s.doc = h.group(E);
      h.doc(150, 550, 100, 110, { parent: s.doc, accent: C.navy });
      s.docLab = text(h, 'Supplier contract', 150 + 130, 620, { parent: E, size: 26 });
      s.ok = X.map(x => badge(h, E, x + 170, 262, 'ok', 26));
      s.brk = h.group();
      h.line('M110,850 L110,875 L1370,875 L1370,850', { w: 6, parent: s.brk });
      text(h, 'A useful draft', 740, 930, { parent: s.brk, size: 36 });
      s.safe = h.group();
      h.line('M1430,850 L1430,875 L1810,875 L1810,850', { w: 6, parent: s.safe });
      text(h, 'Safe to use', 1620, 930, { parent: s.safe, size: 36 });
      return s;
    },
    update(h, s) {
      const gl = [2, 6, 8, 10];
      h.set(s.track, { o: h.seg(0, 0.4, 0.6) });
      s.gates.forEach((g, i) => {
        const p = h.seg(0, 1.2 + 0.6 * i, 0.6, 'out');
        const dim = 0.45 + 0.55 * h.seg(gl[i], 0, 0.6);
        h.set(g.g, { o: p * dim, s: 0.9 + 0.1 * p });
        const next = i < 3 ? h.seg(gl[i + 1], 0, 0.4) : h.seg(13, 0, 0.4);
        const flash = h.seg(1, 0.2 + 0.5 * i, 0.3) * (1 - h.seg(1, 0.8 + 0.5 * i, 0.3));
        h.set(g.lit, { o: h.seg(gl[i], 0.2, 0.5) * (1 - next) + flash });
      });
      let wx = 0, from = 130;
      [1, 2, 3, 4].forEach((n, i) => { wx += (s.X[i] - from) * h.seg(gl[i], 0, 1.4); from = s.X[i]; });
      h.set(s.walk, { x: wx, o: h.seg(2, 0, 0.3) * (1 - h.seg(13, 0, 0.4)) });
      h.set(s.R, { o: 1 - h.seg(13, 0, 0.4) });
      ap(h, s.r1, 2, 0.8, 0.6); ap(h, s.r1b, 2, 1.6, 0.6);
      h.set(s.gap, { o: h.seg(3, 0.8, 0.6) });
      ap(h, s.qm, 4, 1.0, 0.6, { from: 0.4 });
      h.set(s.und, { o: h.seg(5, 0.3, 0.6) });
      s.r2.forEach((g, i) => ap(h, g, 6, 0.6 + 0.6 * i, 0.6, { dx: -24 }));
      ap(h, s.miss, 7, 0.8, 0.5, { from: 0.4 });
      ap(h, s.exp, 8, 0.6, 0.6); ap(h, s.rule, 8, 1.8, 0.6, { dy: -20 });
      ap(h, s.mod, 9, 0.4, 0.6);
      h.set(s.rule, { o: h.seg(8, 1.8, 0.6), x: 60 * h.seg(9, 1.4, 0.8) - 60 * h.seg(9, 2.6, 0.8) });
      ap(h, s.rev, 10, 0.6, 0.6); ap(h, s.rdoc, 10, 1.4, 0.6);
      ap(h, s.err, 11, 0.8, 0.5, { from: 0.4 });
      ap(h, s.own, 12, 0.7, 0.5, { from: 0.4 });

      h.set(s.E, { o: 1 });
      const stops = [[15, 0.7], [16, 0.4], [17, 0.3], [18, 0.6]];
      let x = 0, prev = 150;
      stops.forEach(([ln, off], i) => {
        const tx = s.X[i] - (i === 0 ? 40 : 0);
        x += (tx - prev) * h.seg(ln, off, 1.3);
        prev = tx;
      });
      const dp = h.seg(13, 0.8, 0.6, 'out');
      h.set(s.doc, { o: dp, x, y: 20 * (1 - dp) });
      h.set(s.docLab, { o: h.seg(13, 1.2, 0.5) * (1 - h.seg(15, 0.4, 0.4)) });
      ap(h, s.std, 14, 0.5, 0.6, { dy: 20 });
      h.set(s.std, { o: h.seg(14, 0.5, 0.6) * (1 - h.seg(20, 0, 0.4)) });
      s.cap.forEach((c, i) => ap(h, c, stops[i][0], stops[i][1] + 0.9, 0.6, { dy: 20 }));
      s.ok.forEach((b, i) => ap(h, b, stops[i][0], stops[i][1] + 1.2, 0.5, { from: 0.4 }));
      s.gates.forEach((g, i) => {
        if (h.seg(19, 0, 0.1) > 0) h.set(g.lit, { o: h.seg(19, 0.2 + 0.25 * i, 0.5) * (i < 3 ? 1 - 0.0 : 1) });
      });
      ap(h, s.brk, 20, 0.4, 0.7);
      ap(h, s.safe, 21, 0.4, 0.7);
    }
  };

  /* ------------------------------------------------------------------ 5. one pattern, three kinds */
  const V = [
    { at: -1, doc: 'Document', ref: 'Reference', out: 'Draft', who: 'Person decides' },
    { at: 7, doc: 'Claim', ref: 'Checklist', out: 'Met and missing', who: 'Adjuster', ind: 'Insurance' },
    { at: 11, doc: 'Contract', ref: 'Clause standard', out: 'Deviations', who: 'Lawyer', ind: 'Legal team' },
    { at: 15, doc: 'Requirements', ref: 'Past proposals', out: 'First draft', who: 'Account lead', ind: 'Sales' }
  ];
  /* visibility of variant k: in after the previous one has left */
  function vis(h, k, first) {
    const inn = k === 0 ? first : h.seg(V[k].at, 0.35, 0.4);
    const out = k < V.length - 1 ? 1 - h.seg(V[k + 1].at, 0, 0.25) : 1;
    return inn * out;
  }
  SCENES.s05 = {
    build(h) {
      const s = {};
      s.p1 = h.dotted('M320,430 C500,430 520,575 620,575', { w: 8 });
      s.p2 = h.dotted('M320,720 C500,720 520,575 620,575', { w: 8 });
      s.p3 = h.dotted('M820,575 L970,575', { w: 8 });
      s.p4 = h.dotted('M1300,575 L1460,575', { w: 8 });
      s.doc = h.group(); h.doc(220, 430, 170, 130, { parent: s.doc });
      s.ref = h.group(); h.doc(220, 710, 170, 130, { parent: s.ref, accent: C.navy });
      s.bot = h.group();
      h.bot(720, 575, 1.2, { parent: s.bot });
      text(h, 'One run', 720, 720, { parent: s.bot });
      s.out = h.group(); h.card(1135, 565, 300, 230, { parent: s.out });
      s.who = h.group(); h.person(1620, 560, 1.15, { parent: s.who });
      s.lab = V.map(v => ({
        doc: text(h, v.doc, 220, 535, {}),
        ref: text(h, v.ref, 220, 815, {}),
        out: text(h, v.out, 1135, 725, {}),
        who: text(h, v.who, 1620, 700, {}),
        ind: v.ind ? pill(h, 960, 270, 320, 66, v.ind, { size: 32 }) : null
      }));
      // what the draft holds, per case
      s.gen = h.group();
      [0, 1, 2, 3].forEach(k => bar(h, 1025, 495 + 42 * k, k === 3 ? 130 : 220, 16, C.tint3, s.gen));
      s.ins = [0, 1, 2].map(k => {
        const g = h.group(), y = 505 + 62 * k;
        bar(h, 1020, y - 8, 160, 16, C.tint3, g);
        badge(h, g, 1240, y, k === 1 ? 'stop' : 'ok', 20);
        return g;
      });
      s.leg = ['p. 3', 'p. 8', 'p. 12'].map((t, k) => {
        const g = h.group(), y = 505 + 62 * k;
        bar(h, 1020, y - 8, 160, 16, C.tint3, g);
        h.label(t, 1270, y, { size: 26, weight: 700, color: C.navy, anchor: 'end', parent: g });
        return g;
      });
      s.sal = h.group();
      [0, 1, 2, 3].forEach(k => bar(h, 1025, 495 + 42 * k, k === 3 ? 130 : 220, 16, C.tint3, s.sal));
      s.edit = h.line('M1025,560 L1215,560', { w: 8, color: C.navy });
      s.dot = [0, 1].map(() => h.circle(320, 430, 15, { fill: C.navy }));
      s.dot3 = h.circle(820, 575, 15, { fill: C.navy });
      s.glowD = ring(h, 220, 430, 200, 160);
      s.glowR = ring(h, 220, 710, 200, 160);
      s.glowW = ring(h, 1620, 570, 220, 200);
      s.end = ring(h, 1135, 565, 330, 262, { color: C.navy, sw: 7 });
      s.div = h.dotted('M520,860 L1800,860', { w: 7 });
      s.sep = text(h, 'Separate step', 330, 940, {});
      s.acts = ['Pay the claim', 'Sign the contract', 'Submit the proposal'].map((t, i) =>
        tile(h, 750 + 405 * i, 940, 370, 84, t, { size: 28, fill: C.tint1, shadow: false }));
      s.hand = badge(h, h.g, 1780, 900, 'ok', 24);
      return s;
    },
    update(h, s) {
      ap(h, s.doc, 1, 0.3, 0.6);
      ap(h, s.ref, 2, 0.8, 0.6);
      h.set(s.p1, { o: h.seg(3, 0.3, 0.5) }); h.set(s.p2, { o: h.seg(3, 0.8, 0.5) });
      ap(h, s.bot, 0, 0.3, 0.7);
      h.set(s.p3, { o: h.seg(4, 0.9, 0.4) });
      ap(h, s.out, 4, 1.8, 0.6);
      h.set(s.p4, { o: h.seg(4, 2.4, 0.4) });
      ap(h, s.who, 4, 2.6, 0.6);
      // travellers: the generic run, then one per case
      const runs = [[4, 0.1], [7, 1.0], [12, 0.4], [16, 0.2]];
      let a = 0, b = 0, ao = 0, bo = 0;
      runs.forEach(([ln, off]) => {
        const p = h.seg(ln, off, 1.1), q = h.seg(ln, off + 1.1, 0.6);
        if (p > 0 && p < 1) { a = p; ao = 1; }
        if (q > 0 && q < 1) { b = q; bo = 1; }
      });
      s.dot.forEach((d, i) => {
        const pt = h.along(i ? s.p2 : s.p1, a);
        h.set(d, { o: ao, x: pt.x - 320, y: pt.y - 430 });
      });
      h.set(s.dot3, { o: bo, x: 150 * b });
      s.lab.forEach((l, k) => {
        h.set(l.doc, { o: vis(h, k, h.seg(1, 0.6, 0.5)) });
        h.set(l.ref, { o: vis(h, k, h.seg(2, 1.2, 0.5)) });
        h.set(l.out, { o: vis(h, k, h.seg(4, 2.0, 0.5)) });
        h.set(l.who, { o: vis(h, k, h.seg(4, 2.8, 0.5)) });
        if (l.ind) h.set(l.ind, { o: vis(h, k, 0) });
      });
      h.set(s.gen, { o: vis(h, 0, h.seg(4, 2.1, 0.5)) });
      h.set(s.glowD, { o: h.seg(5, 0.1, 0.4) * (1 - h.seg(7, 0, 0.3)) });
      h.set(s.glowR, { o: h.seg(6, 0.1, 0.4) * (1 - h.seg(7, 0, 0.3)) });
      h.set(s.glowW, { o: h.seg(6, 1.4, 0.4) * (1 - h.seg(7, 0, 0.3)) + h.seg(10, 0.2, 0.4) * (1 - h.seg(11, 0, 0.3)) + h.seg(14, 0.2, 0.4) * (1 - h.seg(15, 0, 0.3)) + h.seg(17, 0.2, 0.4) * (1 - h.seg(18, 0, 0.3)) });
      const k1 = 1 - h.seg(11, 0, 0.25), k2 = 1 - h.seg(15, 0, 0.25);
      s.ins.forEach((g, i) => h.set(g, { o: h.seg(8, 0.5 + 0.3 * i, 0.5) * k1 }));
      s.leg.forEach((g, i) => h.set(g, { o: h.seg(13, 0.3 + 0.5 * i, 0.5) * k2 }));
      h.set(s.sal, { o: h.seg(16, 1.2, 0.6) });
      const e = h.seg(17, 0.8, 0.9);
      h.draw(s.edit, e); h.set(s.edit, { o: e > 0.001 ? 1 - h.seg(18, 0, 0.4) : 0 });
      h.set(s.end, { o: h.seg(18, 0.4, 0.5) });
      h.set(s.div, { o: h.seg(19, 0, 0.5) });
      h.set(s.sep, { o: h.seg(19, 0.2, 0.5) });
      ap(h, s.acts[0], 19, 0.3, 0.6, { dy: 20 });
      ap(h, s.acts[1], 19, 1.3, 0.6, { dy: 20 });
      ap(h, s.acts[2], 20, 0.3, 0.6, { dy: 20 });
      ap(h, s.hand, 21, 0.5, 0.6, { from: 0.4 });
    }
  };

  /* ------------------------------------------------------------------ 6. poor fit */
  SCENES.s06 = {
    build(h) {
      const s = {};
      const A = s.A = h.group();
      // the premise
      s.i = h.group(A);
      s.ib = h.group(s.i);
      h.bot(560, 500, 1.3, { parent: s.ib });
      text(h, 'Model run', 560, 660, { parent: s.ib, size: 34 });
      s.ig = h.group(s.i);
      h.card(1330, 500, 460, 200, { parent: s.ig });
      text(h, 'Guarantee', 1330, 500, { parent: s.ig, size: 44 });
      s.ix = badge(h, s.i, 945, 500, 'stop', 38);
      // sign 1: nobody checks
      s.one = h.group(A);
      h.bot(230, 470, 1.2, { parent: s.one });
      text(h, 'Model', 230, 610, { parent: s.one });
      h.person(1650, 450, 1.1, { parent: s.one });
      text(h, 'Client', 1650, 590, { parent: s.one });
      h.dotted('M340,470 L1540,470', { w: 8, parent: s.one });
      s.seat = h.group(A);
      h.el('rect', { x: 830, y: 230, width: 260, height: 150, rx: 24, fill: 'none', stroke: C.grey, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, s.seat);
      text(h, 'No reviewer', 960, 305, { parent: s.seat, color: C.grey });
      s.d1 = h.group(A);
      h.doc(400, 470, 110, 120, { parent: s.d1 });
      s.d1e = badge(h, s.d1, 445, 415, 'stop', 22);
      s.not = pill(h, 960, 650, 320, 76, 'Not a Skill', { parent: A, size: 34, fill: C.red });
      s.pile = [0, 1, 2, 3].map(k => {
        const g = h.group(A), x = 1100 + 120 * k;
        h.doc(x, 750, 100, 110, { parent: g });
        badge(h, g, x + 40, 698, 'stop', 20);
        return g;
      });
      s.more = text(h, 'More tasks, more damage', 620, 750, { parent: A, color: C.ink });
      // sign 2: identical every time
      s.two = h.group(A);
      s.in = h.group(s.two);
      h.doc(220, 500, 150, 150, { parent: s.in });
      text(h, 'Same input', 220, 625, { parent: s.in });
      const orders = [[220, 150, 100], [110, 230, 170], [180, 90, 220]];
      s.runs = orders.map((o, k) => {
        const g = h.group(s.two), y = 310 + 190 * k;
        h.dotted(`M320,500 C440,500 440,${y} 540,${y}`, { w: 7, parent: g });
        h.card(720, y, 320, 150, { parent: g });
        o.forEach((w, j) => bar(h, 590, y - 42 + 34 * j, w, 16, C.tint3, g));
        return g;
      });
      s.warn = [0, 1, 2].map(k => badge(h, s.two, 880, 245 + 190 * k, 'warn', 24));
      s.code = tile(h, 1200, 500, 250, 150, 'Code', { parent: s.two, size: 40, color: C.navy });
      s.same = [0, 1, 2].map(k => {
        const g = h.group(s.two), y = 310 + 190 * k;
        h.dotted(`M1340,500 C1420,500 1420,${y} 1470,${y}`, { w: 7, parent: g });
        h.card(1650, y, 300, 150, { fill: C.tint1, parent: g });
        [200, 150, 110].forEach((w, j) => bar(h, 1545, y - 42 + 34 * j, w, 16, C.blue, g));
        return g;
      });
      // sign 3: many systems
      s.three = h.group(A);
      const SX = [330, 750, 1170, 1590];
      s.upPath = h.dotted('M330,500 L1590,500', { w: 8, parent: s.three });
      s.srv = SX.map(x => h.server(x, 500, 170, { parent: s.three }));
      SX.forEach(x => text(h, 'System', x, 605, { parent: s.three, size: 28 }));
      s.upd = pill(h, 330, 360, 210, 66, 'Update', { parent: s.three, size: 30, fill: C.blue });
      s.fail = badge(h, s.three, 1270, 430, 'stop', 32);
      s.retry = h.group(s.three);
      h.line('M1170,660 C1170,780 870,780 870,680', { w: 8, parent: s.retry, color: C.navy });
      h.el('path', { d: 'M870,655 L850,695 L890,695 Z', fill: C.navy }, s.retry);
      text(h, 'Retry or undo', 1020, 800, { parent: s.retry });
      // the fixed workflow
      s.four = h.group(A);
      text(h, 'Code fixes the order', 960, 330, { parent: s.four, size: 40 });
      h.dotted('M330,520 L1590,520', { w: 9, parent: s.four });
      s.steps = ['Extract', 'Check', 'Update', 'Record'].map((t, k) => {
        const g = h.group(s.four);
        tile(h, SX[k], 520, 320, 120, t, { parent: g, size: 34, color: C.navy });
        const b = badge(h, g, SX[k] + 145, 455, 'ok', 26);
        return { g, b };
      });
      s.token = h.circle(330, 610, 20, { fill: C.navy, parent: s.four });
      // the three signs
      s.slots = [420, 960, 1500].map(x => {
        const g = h.group(A);
        h.el('rect', { x: x - 240, y: 910, width: 480, height: 86, rx: 22, fill: 'none', stroke: C.tint3, 'stroke-width': 3, 'stroke-dasharray': '10 9' }, g);
        return g;
      });
      s.chips = ['No reviewer', 'Identical every time', 'Many systems'].map((t, i) =>
        tile(h, 420 + 540 * i, 953, 480, 86, t, { parent: A, size: 32, color: C.navy }));
      s.to = pill(h, 960, 862, 380, 60, 'Fixed workflow', { parent: A, size: 30 });

      // the legal team example
      const B = s.B = h.group();
      s.box = h.group(B);
      h.card(500, 570, 700, 640, { parent: s.box });
      text(h, 'Legal team’s Skill', 500, 315, { parent: s.box, size: 36 });
      s.rev = tile(h, 500, 440, 440, 90, 'Review contract', { parent: B, size: 32, fill: C.tint1, shadow: false });
      s.revOk = badge(h, B, 770, 440, 'ok', 28);
      s.law = h.group(B);
      h.person(1150, 360, 1, { parent: s.law });
      s.lawLab = text(h, 'Lawyer', 1150, 485, { parent: B });
      s.noLab = text(h, 'No lawyer', 1150, 485, { parent: B, color: C.red });
      s.fin = h.group(B);
      h.server(1600, 370, 160, { parent: s.fin });
      s.finLab = text(h, 'Finance', 1600, 485, { parent: B });
      s.trace = text(h, 'No trace', 1600, 485, { parent: B, color: C.red });
      s.signed = h.group(B);
      h.doc(1375, 620, 160, 130, { parent: s.signed, accent: C.navy });
      text(h, 'Signed contract', 1375, 730, { parent: s.signed, size: 28 });
      s.wfl = text(h, 'Workflow', 1600, 875, { parent: B });
      s.lwl = text(h, 'Lawyer decides', 1150, 875, { parent: B });
      s.apv = tile(h, 500, 600, 420, 90, 'Approve contract', { parent: B, size: 30, color: C.navy });
      s.upd2 = tile(h, 500, 760, 420, 90, 'Update payments', { parent: B, size: 30, color: C.navy });
      s.updX = badge(h, B, 760, 760, 'stop', 28);
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 15);
      // premise
      ph(h, s.i, null, 2);
      ap(h, s.ib, 0, 0.4, 0.6); ap(h, s.ig, 0, 1.4, 0.6); ap(h, s.ix, 1, 0.3, 0.6, { from: 0.4 });
      s.slots.forEach((g, i) => ap(h, g, 1, 1.6 + 0.4 * i, 0.5));
      const at = [[2, 0.5], [7, 0.6], [10, 0.6]];
      s.chips.forEach((c, i) => ap(h, c, at[i][0], at[i][1], 0.6, { dy: -20 }));
      ap(h, s.to, 13, 0.6, 0.6);
      // 1
      ph(h, s.one, 2, 7); ph(h, s.seat, 2, 7); ph(h, s.d1, 3, 7);
      const q = 500 * h.seg(3, 0.8, 1.6) + 650 * h.seg(4, 0.5, 1.4);
      h.set(s.d1, { o: h.seg(3, 0.5, 0.4) * (1 - h.seg(7, 0, 0.4)), x: q });
      h.set(s.d1e, { o: h.seg(3, 1.6, 0.4) });
      h.set(s.not, { o: h.seg(5, 0.8, 0.6) * (1 - h.seg(7, 0, 0.4)), s: 0.9 + 0.1 * h.seg(5, 0.8, 0.6) });
      s.pile.forEach((g, i) => h.set(g, { o: h.seg(6, 0.4 + 0.5 * i, 0.5) * (1 - h.seg(7, 0, 0.4)), y: -30 * (1 - h.seg(6, 0.4 + 0.5 * i, 0.5)) }));
      h.set(s.more, { o: h.seg(6, 1.4, 0.6) * (1 - h.seg(7, 0, 0.4)) });
      // 2
      ph(h, s.two, 7, 10);
      ap(h, s.in, 7, 0.6, 0.6);
      s.runs.forEach((g, i) => ap(h, g, 7, 1.2 + 0.5 * i, 0.6, { dx: -20 }));
      s.warn.forEach((b, i) => ap(h, b, 8, 0.6 + 0.4 * i, 0.5, { from: 0.4 }));
      ap(h, s.code, 9, 0.2, 0.6);
      s.same.forEach((g, i) => ap(h, g, 9, 0.9 + 0.45 * i, 0.6, { dx: -20 }));
      // 3
      ph(h, s.three, 10, 13);
      const u = 840 * h.seg(10, 1.0, 1.8);
      h.set(s.upd, { o: h.seg(10, 0.7, 0.4), x: u });
      ap(h, s.fail, 11, 0.5, 0.5, { from: 0.4 });
      h.set(s.srv[2], { o: 1 - 0.45 * h.seg(11, 0.7, 0.5) });
      ap(h, s.retry, 12, 0.4, 0.7);
      // workflow
      ph(h, s.four, 13, 15);
      s.steps.forEach((st, i) => {
        ap(h, st.g, 13, 0.6 + 0.35 * i, 0.6);
        ap(h, st.b, 14, 0.5 + 0.6 * i, 0.4, { from: 0.4 });
      });

      h.set(s.token, { o: h.seg(14, 0, 0.3), x: 420 * (h.seg(14, 0.2, 0.8) + h.seg(14, 1.3, 0.8) + h.seg(14, 2.4, 0.8)) });

      // the legal team
      ph(h, s.B, 15, null);
      ap(h, s.box, 15, 0.6, 0.6);
      ap(h, s.rev, 15, 1.1, 0.6, { dx: -20 });
      ap(h, s.law, 15, 1.4, 0.6);
      ap(h, s.fin, 16, 0.8, 0.6);
      const gone = h.seg(17, 0.4, 0.6);
      h.set(s.law, { o: h.seg(15, 1.4, 0.6) * (1 - 0.75 * gone + 0.75 * h.seg(20, 0.4, 0.6)) });
      h.set(s.lawLab, { o: h.seg(15, 1.6, 0.5) * (1 - h.seg(17, 0.4, 0.25)) + h.seg(20, 0.6, 0.4) });
      h.set(s.noLab, { o: h.seg(17, 0.75, 0.4) * (1 - h.seg(20, 0, 0.4)) });
      h.set(s.finLab, { o: h.seg(16, 1.0, 0.5) * (1 - h.seg(19, 0.1, 0.25)) + h.seg(20, 0.6, 0.4) });
      h.set(s.trace, { o: h.seg(19, 0.45, 0.4) * (1 - h.seg(20, 0, 0.4)) });
      h.set(s.fin, { o: h.seg(16, 0.8, 0.6) * (1 - 0.6 * h.seg(19, 0.3, 0.6) + 0.6 * h.seg(20, 0.4, 0.6)) });
      const sg = h.seg(17, 1.2, 1.0);
      h.set(s.signed, { o: h.seg(17, 1.2, 0.5) * (1 - h.seg(20, 0, 0.4)), y: -40 * (1 - sg) });
      // approve and update tiles
      // each tile leaves the Skill (fade out), then arrives at its new owner (fade in)
      const swap = (el, ln, av, dx, dy) => {
        const out = h.seg(ln, 0.3, 0.25), inn = h.seg(ln, 0.65, 0.4), moved = out >= 1;
        h.set(el, { o: av * (moved ? inn : 1 - out), x: moved ? dx : 0, y: moved ? dy + 24 * (1 - inn) : 0 });
      };
      swap(s.apv, 21, h.seg(15, 2.0, 0.6, 'out'), 650, 180);
      swap(s.upd2, 22, h.seg(16, 0.3, 0.6, 'out'), 1100, 20);
      h.set(s.updX, { o: h.seg(18, 0.5, 0.5) * (1 - h.seg(20, 0, 0.4)) });
      ap(h, s.revOk, 20, 0.6, 0.6, { from: 0.4 });
      h.set(s.lwl, { o: h.seg(21, 1.3, 0.5) });
      h.set(s.wfl, { o: h.seg(22, 1.3, 0.5) });
    }
  };

  /* ------------------------------------------------------------------ 7. build or buy */
  SCENES.s07 = {
    build(h) {
      const s = {};
      const I = s.I = h.group();
      s.proc = h.group(I);
      h.card(560, 560, 520, 300, { parent: s.proc });
      h.doc(560, 520, 180, 130, { parent: s.proc });
      text(h, 'Fits a Skill', 560, 650, { parent: s.proc, size: 36 });
      s.pok = badge(h, I, 800, 430, 'ok', 36);
      s.prod = h.group(I);
      h.card(1360, 560, 520, 300, { fill: C.tint1, parent: s.prod });
      text(h, 'Ready product?', 1360, 560, { parent: s.prod, size: 40 });
      s.ip = h.dotted('M840,560 L1080,560', { w: 10, parent: I });

      const A = s.A = h.group();
      s.buy = h.group(A);
      h.card(520, 605, 830, 770, { parent: s.buy });
      text(h, 'Buy a ready product', 520, 285, { parent: s.buy, size: 38 });
      s.build_ = h.group(A);
      h.card(1400, 605, 830, 770, { parent: s.build_ });
      text(h, 'Build for the client', 1400, 285, { parent: s.build_, size: 38 });
      s.std = pill(h, 520, 370, 340, 66, 'Standard need', { parent: A, fill: C.blue });
      s.own = pill(h, 1400, 370, 340, 66, 'Client’s own rules', { parent: A, fill: C.blue });
      s.orgs = [260, 520, 780].map(x => {
        const g = h.group(A);
        h.person(x, 480, 0.75, { parent: g });
        text(h, 'Organisation', x, 578, { parent: g, size: 24 });
        return g;
      });
      s.links = [260, 520, 780].map(x => h.dotted(`M520,740 C520,660 ${x},690 ${x},610`, { w: 7, parent: A }));
      s.one = tile(h, 520, 800, 360, 110, 'Vendor product', { parent: A, size: 32, color: C.navy });
      s.share = [260, 520, 780].map(() => h.circle(520, 740, 15, { fill: C.navy, parent: A }));
      s.up = text(h, 'Shared upkeep', 520, 920, { parent: A, color: C.ink });
      s.rules = h.group(A);
      h.doc(1400, 510, 190, 150, { parent: s.rules, accent: C.navy });
      s.gen = h.group(A);
      h.card(1400, 780, 420, 220, { fill: C.tint1, parent: s.gen });
      text(h, 'General product', 1400, 720, { parent: s.gen, size: 30 });
      h.el('rect', { x: 1280, y: 760, width: 240, height: 90, rx: 14, fill: 'none', stroke: C.grey, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, s.gen);
      text(h, 'No rules', 1400, 805, { parent: s.gen, size: 28, color: C.grey });

      const B = s.B = h.group();
      s.head = text(h, 'One solution, both choices', 960, 270, { parent: B, size: 40 });
      s.p1 = h.dotted('M300,500 L520,500', { w: 8, parent: B });
      s.p2 = h.dotted('M880,500 L1330,500', { w: 8, parent: B });
      s.contract = h.group(B);
      h.doc(200, 500, 150, 150, { parent: s.contract });
      text(h, 'Contract', 200, 620, { parent: s.contract });
      s.store = h.group(B);
      h.card(700, 500, 380, 240, { parent: s.store });
      text(h, 'Bought product', 700, 455, { parent: s.store, size: 34 });
      text(h, 'Store and extract', 700, 535, { parent: s.store, size: 28, color: C.ink });
      s.d4 = h.circle(880, 500, 18, { fill: C.navy, parent: B });
      s.txt = tile(h, 1100, 500, 200, 80, 'Text', { parent: B, size: 30, fill: C.tint1, shadow: false });
      s.skill = h.group(B);
      h.card(1520, 500, 380, 240, { stroke: C.blue, sw: 4, parent: s.skill });
      text(h, 'Review Skill', 1520, 500, { parent: s.skill, size: 36 });
      s.d5 = h.circle(1200, 500, 18, { fill: C.navy, parent: B });
      s.std2 = tile(h, 1300, 830, 390, 120, 'Clause standard', { parent: B, size: 32, color: C.navy });
      s.acc = tile(h, 1720 - 20, 830, 250, 120, ['Accepted', 'terms'], { parent: B, size: 30, color: C.navy });
      s.f1 = h.dotted('M1300,765 C1300,700 1480,720 1490,630', { w: 8, parent: B });
      s.f2 = h.dotted('M1700,765 C1700,700 1560,720 1550,630', { w: 8, parent: B });
      s.none = h.group(B);
      h.el('rect', { x: 510, y: 780, width: 380, height: 110, rx: 22, fill: 'none', stroke: C.grey, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, s.none);
      text(h, 'Not in the product', 700, 835, { parent: s.none, size: 28, color: C.grey });

      const D = s.D = h.group();
      s.client = h.group(D);
      h.card(470, 590, 620, 640, { parent: s.client });
      text(h, 'The client owns', 470, 335, { parent: s.client, size: 38 });
      s.r1 = tile(h, 470, 500, 420, 120, 'Its rules', { parent: D, size: 34, fill: C.tint1, shadow: false });
      s.r2 = tile(h, 470, 700, 420, 120, 'Its test cases', { parent: D, size: 34, fill: C.tint1, shadow: false });
      s.vA = tile(h, 1450, 590, 500, 280, 'Vendor software', { parent: D, size: 36, color: C.navy });
      s.vB = tile(h, 1450, 590, 500, 280, 'New vendor', { parent: D, size: 36, color: C.navy, stroke: C.blue, sw: 4 });
      s.tp = h.dotted('M790,700 C950,700 1000,590 1180,590', { w: 8, parent: D });
      s.d6 = h.circle(790, 590, 16, { fill: C.blue, parent: D });
      s.test = h.group(D);
      h.doc(790, 700, 110, 90, { parent: s.test });
      s.tok = badge(h, D, 1700, 450, 'ok', 36);
      s.tok2 = text(h, 'Tested', 1450, 790, { parent: D });
      s.keep = text(h, 'Same standard', 470, 850, { parent: D });
      return s;
    },
    update(h, s) {
      ph(h, s.I, null, 2);
      ap(h, s.proc, -1, 0.1, 0.6);
      ap(h, s.pok, 0, 0.7, 0.6, { from: 0.4 });
      h.set(s.ip, { o: h.seg(1, 0.3, 0.5) });
      ap(h, s.prod, 1, 1.0, 0.7, { dx: 40 });

      ph(h, s.A, 2, 10);
      ap(h, s.buy, 2, 1.8, 0.6, { dy: 24 });
      ap(h, s.build_, 3, 1.0, 0.6, { dy: 24 });
      ap(h, s.std, 4, 0.3, 0.6);
      s.orgs.forEach((g, i) => ap(h, g, 5, 0.3 + 0.45 * i, 0.6, { dy: 20 }));
      ap(h, s.one, 6, 0.3, 0.6);
      s.links.forEach((l, i) => h.set(l, { o: h.seg(6, 0.9 + 0.2 * i, 0.5) }));
      s.share.forEach((d, i) => {
        const p = h.seg(7, 0.2 + 0.8 * i, 0.8), pt = h.along(s.links[i], p);
        h.set(d, { x: pt.x - 520, y: pt.y - 740, o: p > 0 && p < 1 ? 1 : 0 });
      });
      h.set(s.up, { o: h.seg(7, 1.0, 0.5) });
      ap(h, s.own, 8, 0.3, 0.6); ap(h, s.rules, 8, 1.2, 0.7, { dy: -20 });
      ap(h, s.gen, 9, 0.4, 0.7, { dy: 24 });

      // one contract's text is followed from the bought product into the Skill
      const g1 = h.seg(12, 1.4, 1.2), g2 = h.seg(15, 1.2, 1.4);
      h.set(s.d4, { x: 450 * g1, o: g1 > 0 && g1 < 1 ? 1 : 0 });
      h.set(s.d5, { x: 130 * g2, o: g2 > 0 && g2 < 1 ? 1 : 0 });
      const c1 = h.seg(19, 1.3, 1.3);
      h.set(s.d6, { x: 390 * c1, o: c1 > 0 && c1 < 1 ? 1 : 0 });
      ph(h, s.B, 10, 16);
      h.set(s.head, { o: h.seg(10, 0.6, 0.5) });
      h.set(s.p1, { o: h.seg(11, 0.6, 0.4) });
      ap(h, s.store, 11, 0.8, 0.6);
      h.set(s.contract, { o: h.seg(10, 1.2, 0.6), x: 90 * h.seg(11, 1.0, 1.3) });
      h.set(s.p2, { o: h.seg(12, 0.2, 0.4) });
      const tp = h.seg(12, 0.4, 0.9);
      h.set(s.txt, { o: h.seg(12, 0.4, 0.5), x: -110 * (1 - tp) });
      ap(h, s.std2, 13, 0.4, 0.6, { dy: 20 }); ap(h, s.acc, 13, 1.7, 0.6, { dy: 20 });
      ap(h, s.none, 14, 0.4, 0.6);
      ap(h, s.skill, 15, 0.2, 0.6);
      h.set(s.f1, { o: h.seg(15, 0.8, 0.5) }); h.set(s.f2, { o: h.seg(15, 1.0, 0.5) });

      ph(h, s.D, 16, null);
      ap(h, s.client, 16, 0.6, 0.6);
      ap(h, s.r1, 16, 1.2, 0.6, { dx: -20 }); ap(h, s.r2, 16, 2.0, 0.6, { dx: -20 });
      const sw = h.seg(19, 0.3, 0.25), sw2 = h.seg(19, 0.65, 0.4);
      h.set(s.vA, { o: h.seg(17, 0.4, 0.6) * (1 - sw) });
      h.set(s.vB, { o: sw2 });
      h.set(s.tp, { o: h.seg(18, 0.3, 0.4) });
      const p = h.seg(18, 0.6, 1.4), pt = h.along(s.tp, p);
      h.set(s.test, { o: h.seg(18, 0.3, 0.4) * (1 - clamp((p - 0.85) / 0.15)), x: pt.x - 790, y: pt.y - 700 });
      h.set(s.tok, { o: h.seg(18, 2.1, 0.4) * (1 - h.seg(19, 0.3, 0.25)) });
      h.set(s.tok2, { o: h.seg(18, 2.2, 0.4) * (1 - h.seg(19, 0.3, 0.25)) });
      h.set(s.keep, { o: h.seg(19, 1.4, 0.5) });
    }
  };

  /* ------------------------------------------------------------------ 8. cost per task */
  SCENES.s08 = {
    build(h) {
      const s = {};
      const A = s.A = h.group();
      s.head = pill(h, 960, 260, 420, 72, 'Cost per task', { parent: A, size: 36 });
      s.outg = h.group(A);
      h.doc(960, 410, 150, 130, { parent: s.outg });
      text(h, 'One approved output', 960, 520, { parent: s.outg });
      s.outOk = badge(h, A, 1035, 352, 'ok', 30);
      const X = [330, 750, 1170, 1590], names = ['Model', 'Review', 'Build', 'Upkeep'];
      s.cards = X.map((x, i) => {
        const g = h.group(A);
        h.card(x, 770, 380, 360, { parent: g });
        const lab = text(h, names[i], x, 635, { parent: g, size: 36 });
        const fill = h.group(A);
        return { g, lab, fill, x };
      });
      const F = s.cards;
      h.bot(330, 760, 0.8, { parent: F[0].fill });
      s.call = [0, 1, 2, 3, 4].map(k => h.circle(250 + 40 * k, 835, 12, { fill: C.navy, parent: F[0].fill }));
      text(h, 'Calls and retries', 330, 885, { parent: F[0].fill, size: 26, color: C.ink });
      h.person(690, 750, 0.75, { parent: F[1].fill });
      h.doc(830, 760, 90, 100, { parent: F[1].fill });
      s.scan = h.el('rect', { x: 790, y: 718, width: 80, height: 14, rx: 6, fill: C.yellow, 'fill-opacity': 0.7 }, F[1].fill);
      text(h, 'Checking time', 750, 885, { parent: F[1].fill, size: 26, color: C.ink });
      s.sq = [];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++)
        s.sq.push(bar(h, 1062 + 46 * c, 700 + 46 * r, 32, 32, C.blue, F[2].fill));
      text(h, 'Across all tasks', 1170, 885, { parent: F[2].fill, size: 26, color: C.ink });
      s.cal = [];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++)
        s.cal.push(bar(h, 1482 + 46 * c, 700 + 46 * r, 32, 32, C.tint3, F[3].fill));
      text(h, 'Across each month', 1590, 885, { parent: F[3].fill, size: 26, color: C.ink });
      s.cheap = ring(h, 330, 770, 380, 360, { parent: A, sw: 6, color: C.yellow });

      const B = s.B = h.group();
      const BASE = 860, K = 13;
      h.line(`M180,${BASE} L1180,${BASE}`, { w: 4, color: C.tint3, parent: B });
      s.cn1 = text(h, 'By hand', 360, 905, { parent: B, size: 32 });
      s.cn2 = text(h, 'With the Skill', 800, 905, { parent: B, size: 32 });
      s.rate = pill(h, 360, 250, 300, 62, '$60 an hour', { parent: B, fill: C.blue });
      s.illus = pill(h, 800, 250, 380, 62, 'Illustrative figures', { parent: B, fill: C.tint1, stroke: C.tint3, color: C.navy });
      s.hand = bar(h, 260, BASE, 200, 0, C.grey, B);
      s.handV = text(h, '$40', 360, BASE - 40 * K - 34, { parent: B, size: 44 });
      s.handM = text(h, '40 minutes', 360, 600, { parent: B, size: 28, color: C.white });
      const seg = (v0, v, fill) => ({ y: BASE - (v0 + v) * K, hh: v * K, el: bar(h, 700, BASE, 200, 0, fill, B) });
      s.sReview = seg(0, 12, C.blue);
      s.sBuild = seg(12, 5, C.navy);
      s.sUp = seg(17, 2, C.tint3);
      s.sModel = { y: BASE - 19 * K - 7, hh: 6, el: bar(h, 700, BASE, 200, 6, C.ink, B) };
      s.lReview = text(h, 'Review $12', 925, BASE - 6 * K, { parent: B, anchor: 'start', size: 28 });
      s.lBuild = text(h, 'Build $5', 925, BASE - 14.5 * K, { parent: B, anchor: 'start', size: 28 });
      s.lUp = text(h, 'Upkeep $2', 925, BASE - 18 * K, { parent: B, anchor: 'start', size: 28 });
      s.lModel = text(h, 'Model about 9¢', 925, BASE - 22 * K, { parent: B, anchor: 'start', size: 28, color: C.ink });
      s.total = text(h, 'About $19', 800, BASE - 25.5 * K, { parent: B, size: 44 });
      s.min = tile(h, 1520, 340, 500, 80, '12 minutes of review', { parent: B, size: 30, color: C.navy, fill: C.tint1, shadow: false });
      const calc = (y, a, b) => {
        const g = h.group(B);
        h.card(1520, y, 500, 130, { parent: g });
        const l1 = text(h, a, 1520, y - 26, { parent: g, size: 32 });
        const l2 = text(h, b, 1520, y + 28, { parent: g, size: 28, color: C.ink });
        return { g, l1, l2 };
      };
      s.build_ = calc(490, '$9,000 to build', 'over 1,800 contracts');
      s.upk = calc(645, '$300 a month', 'over 150 contracts');
      s.calls = calc(800, '5 calls, 10% retries', 'Claude Sonnet 5.6');
      s.date = text(h, 'December 2026 list price', 1520, 905, { parent: B, size: 28 });
      s.five = [0, 1, 2, 3, 4].map(k => h.circle(1420 + 50 * k, 905, 14, { fill: C.navy, parent: B }));
      s.fly5 = h.circle(1260, 490, 15, { fill: C.navy, parent: B });
      s.fly2 = h.circle(1260, 645, 15, { fill: C.blue, parent: B });
      s.sliver = ring(h, 800, BASE - 19 * K - 4, 230, 30, { parent: B, color: C.yellow, r: 10 });
      s.handRing = ring(h, 360, BASE - 40 * K - 34, 150, 66, { parent: B, sw: 4 });
      s.note = h.label('Note: Model prices change. Nine cents uses December 2026 list prices.', 960, 985, { size: 24, weight: 600, color: C.blue });
      return s;
    },
    update(h, s) {
      h.set(s.note, { o: h.seg(-1, 0.1, 0.5) });
      ph(h, s.A, null, 9);
      ap(h, s.head, 0, 0.4, 0.6);
      ap(h, s.outg, 1, 0.8, 0.6);
      ap(h, s.outOk, 2, 1.2, 0.6, { from: 0.4 });
      s.cards.forEach((c, i) => {
        ap(h, c.g, 3, 0.2 + 0.35 * i, 0.6, { dy: 24 });
        h.set(c.g, { o: h.seg(3, 0.2 + 0.35 * i, 0.6) * (i ? 1 - 0.65 * h.seg(8, 0.5, 0.6) : 1) });
        const p = h.seg(4 + i, 0.3, 0.7, 'out');
        h.set(c.fill, { o: p * (i ? 1 - 0.65 * h.seg(8, 0.5, 0.6) : 1), s: 0.9 + 0.1 * p });
      });
      s.call.forEach((d, k) => {
        const p = h.seg(4, 1.0 + 0.45 * k, 0.4);
        h.set(d, { o: p, y: -26 * Math.sin(Math.PI * p) });
      });
      h.set(s.scan, { o: h.seg(5, 1.0, 0.3) * (1 - h.seg(5, 4.2, 0.3)), y: 68 * h.seg(5, 1.2, 3.0, 'lin') });
      s.sq.forEach((q, i) => h.set(q, { o: h.seg(6, 0.9 + 0.08 * i, 0.3) }));
      s.cal.forEach((q, i) => h.set(q, { o: h.seg(7, 0.9 + 0.08 * i, 0.3) }));
      h.set(s.cheap, { o: h.seg(8, 0.8, 0.6) });

      ph(h, s.B, 9, null);
      h.set(s.illus, { o: h.seg(9, 0.6, 0.5) });
      h.set(s.cn1, { o: h.seg(9, 0.9, 0.5) }); h.set(s.cn2, { o: h.seg(9, 1.3, 0.5) });
      ap(h, s.rate, 10, 0.2, 0.6);
      const hp = h.seg(11, 0.8, 1.6);
      s.hand.setAttribute('height', 520 * hp); s.hand.setAttribute('y', 860 - 520 * hp);
      h.set(s.hand, { o: hp > 0 ? 1 : 0 });
      h.set(s.handM, { o: h.seg(11, 1.6, 0.5) }); h.set(s.handV, { o: h.seg(11, 2.6, 0.5) });
      const grow = (b, ln, off) => {
        const p = h.seg(ln, off, 0.9);
        b.el.setAttribute('height', b.hh * p); b.el.setAttribute('y', b.y + b.hh * (1 - p));
        h.set(b.el, { o: p > 0 ? 1 : 0 });
      };
      ap(h, s.min, 12, 0.3, 0.6);
      grow(s.sReview, 12, 0.9);
      h.set(s.lReview, { o: h.seg(12, 2.0, 0.5) });
      ap(h, s.build_.g, 13, 0.4, 0.6, { dx: 30 });
      h.set(s.build_.l2, { o: h.seg(14, 0.3, 0.5) });
      grow(s.sBuild, 15, 0.3); h.set(s.lBuild, { o: h.seg(15, 0.9, 0.5) });
      ap(h, s.upk.g, 16, 0.4, 0.6, { dx: 30 });
      h.set(s.upk.l2, { o: h.seg(17, 0.3, 0.5) });
      grow(s.sUp, 18, 0.2); h.set(s.lUp, { o: h.seg(18, 0.7, 0.5) });
      const mp = h.seg(19, 0.4, 0.8);
      h.set(s.sModel.el, { o: mp, y: (s.sModel.y - 860) - 40 * (1 - mp) });
      h.set(s.lModel, { o: h.seg(19, 1.0, 0.5) });
      ap(h, s.calls.g, 20, 0.3, 0.6, { dx: 30 });
      h.set(s.calls.l2, { o: h.seg(21, 1.8, 0.5) });
      s.five.forEach((d, k) => {
        const p = h.seg(20, 1.4 + 0.6 * k, 0.5);
        h.set(d, { o: p * (1 - h.seg(21, 0, 0.25)), y: -28 * Math.sin(Math.PI * p) });
      });
      s.total.textContent = 'About $' + Math.round(19 * h.seg(22, 0.8, 1.6, 'out'));
      h.set(s.date, { o: h.seg(21, 0.3, 0.5), y: 16 * (1 - h.seg(21, 0.3, 0.7)) });
      const f5 = h.seg(15, 0, 1.0), f2 = h.seg(18, 0, 0.9);
      h.set(s.fly5, { x: -460 * f5, y: 190 * f5, o: f5 > 0 && f5 < 1 ? 1 : 0 });
      h.set(s.fly2, { x: -460 * f2, y: -9 * f2, o: f2 > 0 && f2 < 1 ? 1 : 0 });
      ap(h, s.total, 22, 0.8, 0.6, { from: 0.8 });
      h.set(s.handRing, { o: h.seg(23, 0.4, 0.5) * (1 - h.seg(24, 0, 0.4)) });
      h.set(s.sliver, { o: h.seg(24, 0.5, 0.6) });
    }
  };

  /* ------------------------------------------------------------------ 9. where the saving goes */
  SCENES.s09 = {
    build(h) {
      const s = {};
      const X0 = 400, K = 30;
      s.n1 = text(h, 'By hand', 370, 370, { anchor: 'end', size: 34 });
      s.n2 = text(h, 'With the Skill', 370, 530, { anchor: 'end', size: 34 });
      s.hand = bar(h, X0, 330, 40 * K, 80, C.grey);
      s.handV = text(h, '$40', X0 + 40 * K + 30, 370, { anchor: 'start', size: 36 });
      s.fixed = bar(h, X0, 490, 7 * K, 80, C.navy);
      s.fixedV = text(h, 'About $7', X0 + 105, 530, { size: 28, color: C.white });
      s.rev = bar(h, X0 + 7 * K, 490, 0, 80, C.blue);
      s.r12 = text(h, 'Review 12 min', X0 + 7 * K + 180, 530, { size: 30, color: C.white });
      s.r20 = text(h, 'Review 20 min', X0 + 7 * K + 300, 530, { size: 30, color: C.white });
      s.r33 = text(h, 'Review about 33 min', X0 + 7 * K + 495, 530, { size: 30, color: C.white });
      s.limit = h.el('line', { x1: X0 + 40 * K, y1: 310, x2: X0 + 40 * K, y2: 600, stroke: C.navy, 'stroke-width': 4, 'stroke-dasharray': '10 9' });
      s.gap = h.el('rect', { x: X0, y: 490, width: 0, height: 80, rx: 8, fill: 'none', stroke: C.green, 'stroke-width': 5, 'stroke-dasharray': '12 9' });
      s.s21 = text(h, 'Saving $21', 1400, 625, { size: 34, color: C.green });
      s.s13 = text(h, 'Saving $13', 1480, 625, { size: 34, color: C.green });
      s.gone = text(h, 'Saving gone', 1620, 640, { size: 40, color: C.red });
      s.rate = pill(h, 1400, 250, 520, 62, 'One minute adds one dollar', { fill: C.blue });
      s.big = text(h, '33 minutes', 660, 260, { size: 76 });
      s.lit = ring(h, X0 + 7 * K + 180, 530, 366, 88, { color: C.yellow, r: 10 });
      s.fx = ring(h, X0 + 105, 530, 218, 88, { color: C.yellow, r: 10 });

      const P = s.P = h.group();
      s.t1 = tile(h, 620, 820, 480, 190, ['About 33 minutes', 'with the Skill'], { parent: P, size: 36, color: C.navy });
      s.t2 = tile(h, 1300, 820, 480, 190, ['40 minutes', 'by hand'], { parent: P, size: 36, color: C.navy });
      const Q = s.Q = h.group();
      s.law = h.group(Q);
      h.person(420, 790, 1.1, { parent: s.law });
      text(h, 'Lawyer', 420, 935, { parent: s.law });
      s.doc = h.group(Q);
      h.card(1100, 830, 760, 300, { parent: s.doc });
      for (let k = 0; k < 7; k++) bar(h, 760, 712 + 36 * k, k === 6 ? 380 : 640, 16, C.tint2, s.doc);
      s.read = h.el('rect', { x: 745, y: 704, width: 690, height: 32, rx: 8, fill: C.blue, 'fill-opacity': 0.25 }, Q);
      s.full = text(h, 'Read again', 1665, 830, { parent: Q, color: C.ink });
      const R = s.R = h.group();
      s.c1 = text(h, 'Cheaper model saves', 700, 760, { parent: R, anchor: 'end', size: 34, color: C.ink });
      s.c1b = bar(h, 730, 736, 9, 48, C.ink, R);
      s.c1v = text(h, 'at most 9¢', 770, 760, { parent: R, anchor: 'start', size: 34 });
      s.c2 = text(h, 'One minute less saves', 700, 880, { parent: R, anchor: 'end', size: 34, color: C.ink });
      s.c2b = bar(h, 730, 856, 0, 48, C.green, R);
      s.c2v = text(h, '$1', 1300, 880, { parent: R, anchor: 'start', size: 40 });
      return s;
    },
    update(h, s) {
      const X0 = 400, K = 30;
      h.set(s.n1, { o: h.seg(0, 0.2, 0.5) }); h.set(s.hand, { o: h.seg(0, 0.4, 0.6) }); h.set(s.handV, { o: h.seg(0, 0.8, 0.5) });
      h.set(s.n2, { o: h.seg(0, 1.2, 0.5) });
      const m = 12 * h.seg(1, 0.4, 1.2) + 8 * h.seg(5, 0.2, 1.0) + 12.91 * h.seg(6, 0.3, 1.8);
      s.rev.setAttribute('width', Math.max(0, m * K)); h.set(s.rev, { o: m > 0.01 ? 1 : 0 });
      h.set(s.fixed, { o: h.seg(1, 0.1, 0.5) });
      h.set(s.fixedV, { o: h.seg(3, 0.6, 0.6) });
      h.set(s.r12, { o: h.seg(1, 1.5, 0.5) * (1 - h.seg(5, 0.2, 0.25)) });
      h.set(s.r20, { o: h.seg(5, 1.2, 0.4) * (1 - h.seg(6, 0.3, 0.25)) });
      h.set(s.r33, { o: h.seg(6, 2.0, 0.4) });
      h.set(s.lit, { o: h.seg(1, 2.0, 0.4) * (1 - h.seg(2, 2.4, 0.4)) });
      h.set(s.rate, { o: h.seg(2, 0.3, 0.6), s: 0.9 + 0.1 * h.seg(2, 0.3, 0.6) });
      h.set(s.fx, { o: h.seg(3, 0.8, 0.4) * (1 - h.seg(4, 0, 0.4)) + h.seg(9, 0.3, 0.5) * (1 - h.seg(10, 0, 0.4)) });
      h.set(s.limit, { o: h.seg(4, 0.3, 0.5) });
      const end = X0 + (7 + m) * K, gw = Math.max(0, X0 + 40 * K - end);
      s.gap.setAttribute('x', end + 6); s.gap.setAttribute('width', Math.max(0, gw - 10));
      h.set(s.gap, { o: gw > 14 ? h.seg(4, 0.8, 0.5) : 0 });
      h.set(s.s21, { o: h.seg(4, 1.4, 0.5) * (1 - h.seg(5, 0.1, 0.25)) });
      h.set(s.s13, { o: h.seg(5, 1.3, 0.4) * (1 - h.seg(6, 0.2, 0.25)) });
      h.set(s.big, { o: h.seg(6, 1.6, 0.6), s: 0.8 + 0.2 * h.seg(6, 1.6, 0.6) });
      h.set(s.gone, { o: h.seg(7, 1.0, 0.6) });

      ph(h, s.P, 8, 10);
      ap(h, s.t1, 8, 0.6, 0.6, { dy: 20 }); ap(h, s.t2, 8, 1.8, 0.6, { dy: 20 });
      ph(h, s.Q, 10, 12);
      ap(h, s.law, 10, 0.6, 0.6); ap(h, s.doc, 10, 1.0, 0.6);
      h.set(s.read, { o: h.seg(10, 1.9, 0.4), y: 216 * h.seg(11, 0.2, 2.4, 'lin') });
      h.set(s.full, { o: h.seg(11, 0.3, 0.5) });
      ph(h, s.R, 12, null);
      h.set(s.c1, { o: h.seg(12, 0.6, 0.5) }); h.set(s.c1b, { o: h.seg(12, 1.0, 0.5) }); h.set(s.c1v, { o: h.seg(12, 1.4, 0.5) });
      h.set(s.c2, { o: h.seg(13, 0.2, 0.5) });
      s.c2b.setAttribute('width', 540 * h.seg(13, 0.6, 1.1)); h.set(s.c2b, { o: h.seg(13, 0.6, 0.2) });
      h.set(s.c2v, { o: h.seg(13, 1.5, 0.5) });
    }
  };

  /* ------------------------------------------------------------------ 10. summary */
  SCENES.s10 = {
    build(h) {
      const s = {};
      const items = ['One run, no pauses', 'Four signs of fit', 'A reviewer is required', 'Buy standard, build specific', 'Review time sets the saving'];
      s.rows = items.map((t, i) => {
        const y = 290 + 148 * i, g = h.group();
        h.card(640, y, 1000, 112, { parent: g });
        h.circle(205, y, 32, { fill: C.navy, parent: g });
        h.label(String(i + 1), 205, y + 1, { size: 30, weight: 700, color: C.white, parent: g });
        text(h, t, 270, y, { parent: g, anchor: 'start', size: 38 });
        const lit = ring(h, 640, y, 1000, 112, { sw: 5 });
        return { g, lit };
      });
      s.doc = h.group();
      h.doc(1430, 420, 220, 250, { parent: s.doc, accent: C.navy });
      s.docLab = text(h, 'Supplier contract', 1430, 585, {});
      s.rev = h.group();
      h.person(1430, 760, 1.05, { parent: s.rev });
      text(h, 'Reviewer', 1430, 895, { parent: s.rev });
      s.page = h.doc(1430, 420, 90, 100);
      s.timer = h.group();
      h.circle(1700, 760, 74, { fill: C.tint1, stroke: C.blue, sw: 7, parent: s.timer });
      bar(h, 1688, 662, 24, 20, C.blue, s.timer);
      s.hand = h.el('line', { x1: 1700, y1: 760, x2: 1700, y2: 706, stroke: C.navy, 'stroke-width': 8, 'stroke-linecap': 'round' });
      s.next = h.dotted('M1565,360 C1700,330 1730,300 1735,240', { w: 9, color: C.blue });
      s.head = h.el('path', { d: 'M1736,200 L1712,244 L1758,246 Z', fill: C.blue });
      return s;
    },
    update(h, s) {
      ap(h, s.doc, 0, 0.2, 0.6);
      h.set(s.docLab, { o: h.seg(0, 0.5, 0.5) });
      const at = [[1, 0.2], [2, 0.3], [3, 0.6], [5, 0.3], [7, 0.3]];
      const all = h.seg(11, 0.3, 0.6);
      s.rows.forEach((r, i) => {
        ap(h, r.g, at[i][0], at[i][1], 0.6, { dx: -30 });
        const next = i < 4 ? h.seg(at[i + 1][0], at[i + 1][1], 0.4) : 0;
        h.set(r.lit, { o: h.seg(at[i][0], at[i][1] + 0.4, 0.4) * (1 - next) + all });
      });
      ap(h, s.rev, 4, 0.5, 0.6, { dy: 20 });
      const p = h.seg(9, 0.3, 1.4);
      h.set(s.page, { o: h.seg(8, 0.6, 0.5) * (1 - h.seg(9, 1.8, 0.4)), x: -180 * h.seg(8, 0.9, 0.9) + 60 * p, y: 290 * p });
      ap(h, s.timer, 9, 1.8, 0.6, { from: 0.6 });
      const a = 2 * Math.PI * h.seg(10, 0.3, 2.4, 'lin');
      s.hand.setAttribute('x2', 1700 + 54 * Math.sin(a)); s.hand.setAttribute('y2', 760 - 54 * Math.cos(a));
      h.set(s.hand, { o: h.seg(9, 2.0, 0.4) });
      h.set(s.next, { o: h.seg(12, 0.3, 0.7) });
      h.set(s.head, { o: h.seg(12, 1.0, 0.5) });
    }
  };
})();
