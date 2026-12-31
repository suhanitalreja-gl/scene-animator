/* scenes.js for Prompting, Discovery and Evaluations: When a Prompt Suffices.
 * Every element is registered with the subtitle line it enters on and (optionally) the line it leaves on.
 * The intro and outro scenes come from intro_outro.js. Line indexes are 0-based.
 */
(function () {
  const C = GL.C;

  /* ------------------------------------------------------------------ kit */
  function kit(h) {
    const k = { items: [], fx: [] };
    // enter on line a (offset off), leave as line b starts
    k.on = (el, a, off = 0, b = null, dy = 18) => { k.items.push({ el, a, off, b, dy }); return el; };
    k.grp = () => h.group();
    k.label = (t, x, y, o = {}) => h.label(t, x, y, { size: 30, weight: 700, color: C.navy, ...o });
    k.tile = (x, y, w, hh, lines, o = {}) => {
      const g = h.group(o.parent);
      h.card(x, y, w, hh, { r: o.r ?? 22, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
      const arr = [].concat(lines), size = o.size || 30, lh = o.lh || size * 1.35;
      arr.forEach((s, i) => h.label(s, x, y + (i - (arr.length - 1) / 2) * lh,
        { size, weight: o.weight || 700, color: o.color || C.navy, parent: g }));
      return g;
    };
    k.pill = (x, y, w, t, o = {}) => k.tile(x, y, w, o.h || 62, t,
      { r: (o.h || 62) / 2, fill: o.fill || C.navy, stroke: o.stroke || o.fill || C.navy, color: o.color || C.white, size: o.size || 27, shadow: false, parent: o.parent, sw: o.sw });
    k.soft = (x, y, w, t, o = {}) => k.pill(x, y, w, t, { fill: C.tint1, stroke: C.tint3, color: C.navy, ...o });
    k.ring = (x, y, w, hh, a, off = 0, b = null) => k.on(h.el('rect', { x: x - w / 2, y: y - hh / 2, width: w, height: hh, rx: 24, fill: 'none', stroke: C.blue, 'stroke-width': 6 }), a, off, b, 0);
    k.arrow = (x1, y1, x2, y2, o = {}) => h.arrow(x1, y1, x2, y2, { w: 9, ...o });
    k.caption = t => k.on(h.label(t, 960, 1004, { size: 22, weight: 500, color: C.grey }), 0, 0, null, 0);
    // a labelled document: page icon with its name underneath
    k.doc = (x, y, t, o = {}) => {
      const g = h.group(o.parent), w = o.w || 110, hh = o.h || 130;
      h.doc(x, y, w, hh, { parent: g });
      if (t) h.label(t, x, y + hh / 2 + 30, { size: o.size || 27, weight: 700, color: C.navy, parent: g });
      return g;
    };
    k.update = () => {
      k.items.forEach(it => {
        const p = h.seg(it.a, it.off, 0.6, 'out');
        const out = it.b === null ? 0 : h.seg(it.b, 0, 0.45);
        h.set(it.el, { o: p * (1 - out), y: it.dy * (1 - p) });
      });
      k.fx.forEach(f => f());
    };
    return k;
  }
  function scene(make) {
    return {
      build(h) { const k = kit(h); make(h, k); return k; },
      update(h, k) { k.update(); }
    };
  }
  // phase change: the old picture leaves first, the new one enters after it
  const IN = 0.55;

  /* ------------------------------------------------------------------ 1. cover */
  SCENES.s01 = scene((h, k) => {
    // request and unmeasured problem
    k.on(k.doc(330, 440, 'One-line request', { w: 190, h: 220, size: 32 }), 0, 0.1, 6);
    k.on(k.tile(330, 255, 340, 76, '“An AI solution”', { fill: C.tint1, size: 32 }), 0, 1.2, 6);
    k.on(k.doc(1330, 440, 'Unmeasured problem', { w: 190, h: 220, size: 32 }), 1, 0.2, 6);
    ['How slow', 'Where it waits', 'Who owns it'].forEach((t, i) =>
      k.on(k.soft(1685, 340 + 100 * i, 290, t + '?', { h: 68, size: 28 }), 2, 0.2 + 0.8 * i, 6));
    k.on(h.dotted('M460,440 L1200,440', { w: 8 }), 3, 0.1, 6, 0);
    const fde = k.grp();
    h.person(830, 405, 1.0, { parent: fde });
    h.label('Forward Deployed Engineer', 830, 530, { size: 30, weight: 700, color: C.navy, parent: fde });
    k.on(fde, 3, 0.3, 6);
    k.on(k.pill(830, 640, 440, 'How much to build?', { h: 80, size: 34 }), 4, 0.4, 6);
    [['Prompt alone', 460], ['GenAI workflow', 860], ['Agentic workflow', 1260]].forEach(([t, x], i) =>
      k.on(k.tile(x, 830, 360, 100, t, { size: 32 }), 5, 0.2 + 0.9 * i, 6));
    // under-built against over-built
    const under = k.grp();
    h.card(470, 575, 620, 620, { parent: under });
    h.label('Under-built', 470, 320, { size: 40, weight: 700, color: C.navy, parent: under });
    h.card(470, 760, 320, 80, { fill: C.tint2, shadow: false, parent: under });
    k.on(under, 6, IN);
    k.on(h.badge(630, 720, 'stop', 34), 6, 1.4);
    k.on(k.label('Fails to deliver', 470, 500, { size: 34 }), 6, 1.5);
    const over = k.grp();
    h.card(1450, 575, 620, 620, { parent: over });
    h.label('Over-built', 1450, 320, { size: 40, weight: 700, color: C.navy, parent: over });
    k.on(over, 7, 0);
    for (let i = 0; i < 5; i++)
      k.on(h.card(1310, 810 - 90 * i, 250, 72, { fill: C.tint2, shadow: false }), 7, 0.2 + 0.2 * i);
    k.on(k.pill(1610, 450, 220, 'Cost'), 7, 0.9);
    k.on(k.pill(1610, 560, 220, 'Latency'), 8, 0.1);
    k.on(k.pill(1610, 670, 220, 'Failure modes', { size: 24 }), 8, 0.9);
    const cl = k.grp();
    h.person(1610, 770, 0.6, { parent: cl });
    h.label('Client operates', 1610, 850, { size: 24, weight: 700, color: C.navy, parent: cl });
    k.on(cl, 8, 2.0);
    k.on(k.pill(960, 950, 520, 'How much to build?', { h: 84, size: 36 }), 9, 0.2);
  });

  /* ------------------------------------------------------------------ 2. agenda */
  SCENES.s02 = scene((h, k) => {
    // lines 1-2: the three choices, then a problem assessed against them
    k.on(k.label('Start with the options', 1300, 280, { size: 40 }), 0, 0.1, 2);
    ['Prompt alone', 'GenAI workflow', 'Agentic workflow'].forEach((t, i) =>
      k.on(k.tile(1300, 420 + 190 * i, 520, 120, t, { size: 36 }), 0, 0.3 + 0.5 * i, 2));
    k.on(k.doc(420, 590, 'A problem', { w: 190, h: 220, size: 32 }), 1, 0.2, 2);
    [420, 610, 800].forEach((y, i) => k.on(k.arrow(580, 570 + 30 * i, 1010, y, { w: 8 }), 1, 0.8 + 0.3 * i, 2, 0));
    k.on(k.label('In this video we will:', 150, 260, { anchor: 'start', size: 38 }), 2, IN);
    const Y = [360, 500, 640, 770, 900];
    const rows = ['Define prompt alone beside both workflows', 'Judge a problem on five criteria',
      'Name the work a prompt handles alone', 'Recognise the signals a prompt is outgrown', 'Count the cost of building what nobody needed'];
    const at = [2, 4, 5, 7, 8];
    Y.forEach((y, i) => {
      const g = k.grp();
      h.circle(190, y, 38, { fill: C.navy, parent: g });
      h.label(String(i + 1), 190, y + 1, { size: 34, weight: 700, color: C.white, parent: g });
      k.on(g, at[i], i ? 0.1 : IN);
      k.on(k.label(rows[i], 270, y, { anchor: 'start', size: 36, color: C.ink, weight: 600 }), at[i], i ? 0.1 : IN);
    });
    k.on(k.pill(1320, 360, 260, 'Prompt alone'), 2, 1.1);
    k.on(k.soft(1650, 325, 330, 'GenAI workflow'), 3, 0.3);
    k.on(k.soft(1650, 405, 330, 'Agentic workflow'), 3, 1.2);
    k.ring(1320, 360, 284, 86, 6, 0.1, 7);
  });

  /* ------------------------------------------------------------------ 3. three ways to build */
  SCENES.s03 = scene((h, k) => {
    k.caption('Source for lowest level first: Microsoft Azure Architecture Center, 12 February 2026');
    const X = [330, 960, 1590], names = ['Prompt alone', 'GenAI workflow', 'Agentic workflow'];
    // phase A: the three levels
    k.on(h.dotted('M330,330 L1590,330', { w: 8 }), 0, 0.3, 10, 0);
    X.forEach((x, i) => {
      k.on(h.circle(x, 330, 20, { fill: C.navy }), 0, 0.4 + 0.35 * i, 10, 0);
      k.on(k.tile(x, 420, 440, 90, names[i], { size: 34 }), 0, 0.6 + 0.35 * i, 10);
    });
    k.on(h.line('M780,285 L780,255 L1770,255 L1770,285', { w: 5 }), 1, 0.2, 10, 0);
    k.on(k.label('Workflows', 1275, 222, { size: 32 }), 1, 0.5, 10);
    // GenAI: fixed order
    ['1', '2', '3'].forEach((n, i) => {
      const x = 850 + 110 * i, g = k.grp();
      h.circle(x, 555, 34, { fill: C.blue, parent: g });
      h.label(n, x, 556, { size: 30, weight: 700, color: C.white, parent: g });
      if (i < 2) k.arrow(x + 40, 555, x + 72, 555, { w: 6, parent: g });
      k.on(g, 2, 0.5 + 0.55 * i, 10);
    });
    k.on(k.label('Code fixes the order', 960, 635, { size: 30 }), 2, 2.0, 10);
    // Agentic: model chooses
    k.on(h.bot(1500, 585, 0.8), 3, 0.3, 10);
    k.on(k.label('Model chooses some steps', 1590, 690, { size: 28 }), 3, 1.4, 10);
    k.on(k.arrow(1560, 580, 1660, 580, { w: 7 }), 4, 0.2, 10, 0);
    k.on(h.server(1730, 600, 100), 4, 0.6, 10);
    k.on(k.label('Tool calls', 1730, 500, { size: 26 }), 4, 0.8, 10);
    // Prompt alone
    k.ring(330, 420, 464, 114, 5, 0.3, 10);
    k.on(h.person(170, 590, 0.75), 6, 0.2, 10);
    k.on(k.arrow(230, 600, 300, 600, { w: 7 }), 6, 0.9, 10, 0);
    k.on(k.doc(380, 600, 'One prompt', { w: 120, h: 130 }), 6, 1.1, 10);
    k.on(k.label('Person prompts, reviews', 330, 790, { size: 30 }), 7, 0.2, 10);
    k.on(k.arrow(330, 735, 170, 735, { w: 7 }), 7, 0.4, 10, 0);
    const mark = k.grp();
    h.circle(330, 330, 28, { fill: 'none', stroke: C.blue, sw: 8, parent: mark });
    k.on(mark, 8, 0.2, 10, 0);
    // five gates waiting on the climb
    const gx = [260, 610, 960, 1310, 1660];
    gx.forEach((x, i) => k.on(h.card(x, 900, 310, 70, { fill: C.tint1, stroke: C.tint3, r: 35, shadow: false }), 9, 0.2 + 0.2 * i, 10, 0));
    // gate row, phases B and C
    const gates = ['Frequency', 'Volume', 'Integrations', 'Need for determinism', 'Risk'];
    const gat = [10, 12, 14, 15, 18];
    gx.forEach((x, i) => {
      k.on(k.soft(x, 260, 330, '', { h: 70 }), 10, IN, 22);
      k.on(k.pill(x, 260, 330, gates[i], { h: 70, size: 24 }), gat[i], i ? 0.15 : 0.9, 22, 0);
    });
    // frequency: a calendar with one day marked, then cost against saving
    for (let i = 0; i < 20; i++) {
      const x = 300 + (i % 5) * 100, y = 450 + Math.floor(i / 5) * 90;
      k.on(h.card(x, y, 84, 74, { r: 12, fill: i === 7 ? C.blue : C.tint1, shadow: false }), 10, IN + 0.02 * i, 12, 0);
    }
    k.on(k.label('Occasional task', 500, 830), 10, 1.0, 12);
    k.on(h.card(1180, 640, 180, 380, { fill: C.navy, r: 16 }), 11, 0.4, 12);
    k.on(k.label('Automation cost', 1180, 870, { size: 28 }), 11, 0.6, 12);
    k.on(h.card(1490, 795, 180, 70, { fill: C.tint3, r: 16 }), 11, 1.5, 12);
    k.on(k.label('Time saved', 1490, 870, { size: 28 }), 11, 1.7, 12);
    // volume: one reviewer, a handful, then thousands
    k.on(h.person(360, 600, 1.3), 12, IN, 14);
    k.on(k.label('One reviewer', 360, 760), 12, IN, 14);
    for (let i = 0; i < 4; i++) k.on(h.doc(620 + 110 * i, 600, 86, 104), 12, 1.0 + 0.3 * i, 14);
    k.on(k.label('A handful', 785, 760), 12, 2.0, 14);
    for (let i = 0; i < 40; i++)
      k.on(h.doc(1130 + (i % 8) * 84, 420 + Math.floor(i / 8) * 90, 64, 76), 13, 0.1 + 0.035 * i, 14, 0);
    k.on(k.label('Thousands of outputs', 1424, 880), 13, 0.8, 14);
    k.on(h.badge(1790, 390, 'warn', 30), 13, 1.8, 14, 0);
    // integrations
    const win = k.grp();
    h.card(620, 600, 640, 380, { fill: C.tint1, stroke: C.blue, sw: 4, parent: win });
    h.label('The prompt', 620, 450, { size: 34, weight: 700, color: C.navy, parent: win });
    k.on(win, 14, IN, 15);
    k.on(k.doc(520, 590, 'Supplied', { w: 110, h: 130 }), 14, 1.0, 15);
    k.on(k.doc(720, 590, 'context', { w: 110, h: 130 }), 14, 1.2, 15);
    k.on(h.dotted('M960,600 L1330,600', { w: 8 }), 14, 1.9, 15, 0);
    k.on(h.badge(1145, 600, 'stop', 32), 14, 2.4, 15, 0);
    k.on(h.server(1450, 600, 200), 14, 1.7, 15);
    k.on(k.label('Unseen systems', 1450, 720), 14, 1.9, 15);
    // determinism
    k.on(k.tile(330, 520, 320, 100, 'Same prompt', { fill: C.tint1 }), 15, IN, 18);
    [['First run', 440], ['Second run', 620]].forEach(([t, y], i) => {
      k.on(k.arrow(505, 490 + 60 * i, 670, y, { w: 7 }), 16, 0.2 + 0.7 * i, 18, 0);
      const g = k.grp();
      h.card(850, y, 340, 140, { parent: g });
      h.label(t, 850, y - 40, { size: 24, weight: 700, color: C.navy, parent: g });
      (i ? [230, 280, 150] : [280, 180, 250]).forEach((w, j) =>
        h.el('rect', { x: 710, y: y - 12 + 22 * j, width: w, height: 11, rx: 5, fill: C.tint3 }, g));
      k.on(g, 16, 0.4 + 0.7 * i, 18);
    });
    k.on(k.label('Output varies', 850, 750), 16, 1.8, 18);
    k.on(k.tile(1260, 520, 220, 100, 'Code', { fill: C.navy, color: C.white }), 17, 0.2, 18);
    [440, 620].forEach((y, i) => {
      k.on(k.arrow(1380, 490 + 60 * i, 1470, y, { w: 7 }), 17, 0.6, 18, 0);
      const g = k.grp();
      h.card(1630, y, 290, 140, { parent: g });
      [220, 150, 190].forEach((w, j) => h.el('rect', { x: 1520, y: y - 32 + 26 * j, width: w, height: 11, rx: 5, fill: C.blue }, g));
      k.on(g, 17, 0.9, 18);
    });
    k.on(k.label('Exact repeat', 1630, 750), 17, 1.2, 18);
    // risk
    k.on(k.tile(600, 500, 440, 100, 'Low-risk action', { fill: C.tint1 }), 18, IN, 19);
    k.on(k.tile(1320, 500, 440, 100, 'High-risk action', { fill: C.tint1, stroke: C.navy, sw: 5 }), 18, 0.9, 19);
    k.on(k.pill(600, 640, 300, 'One control'), 18, 1.4, 19);
    ['Check', 'Approval', 'Audit record'].forEach((t, i) => k.on(k.pill(1320, 640 + 85 * i, 300, t), 18, 1.7 + 0.35 * i, 19));
    // phase C: no threshold, lowest level
    k.on(k.label('No fixed threshold', 960, 370, { size: 40 }), 19, 0.3, 22);
    const steps = [[510, 800, 'Prompt alone'], [960, 700, 'GenAI workflow'], [1410, 600, 'Agentic workflow']];
    steps.forEach(([x, y, t], i) => k.on(k.tile(x, y, 420, 110, t, { size: 32 }), 20, 0.2 + 0.4 * i, 22));
    k.on(h.dotted('M510,720 C640,560 850,520 960,620', { w: 7 }), 20, 1.6, 22, 0);
    k.ring(510, 800, 446, 136, 21, 0.2, 22);
    k.on(h.circle(510, 705, 22, { fill: C.blue }), 21, 0.2, 22, 0);
    k.on(k.label('Lowest level that works', 510, 920), 21, 0.6, 22);
    // phase D: the utility
    const u = k.grp();
    h.card(960, 320, 520, 120, { fill: C.tint1, parent: u });
    h.server(775, 320, 90, { parent: u });
    h.label('Energy utility', 1010, 320, { size: 36, weight: 700, color: C.navy, parent: u });
    k.on(u, 22, IN);
    k.on(k.label('Illustrative case', 960, 420, { size: 24, weight: 500, color: C.grey }), 22, 0.9);
    k.on(k.doc(660, 600, 'Outage reports', { w: 180, h: 210, size: 32 }), 23, 0.2, 24);
    k.on(k.doc(1260, 600, 'Maintenance logs', { w: 180, h: 210, size: 32 }), 23, 1.0, 24);
    k.on(k.tile(300, 570, 360, 110, 'Outage start', { fill: C.white }), 24, IN);
    k.on(k.tile(300, 790, 360, 110, 'Power restored'), 24, 1.2);
    k.on(k.label('Two validated timestamps', 300, 900, { size: 28 }), 24, 1.7);
    k.on(k.arrow(500, 570, 700, 660), 25, 0.3, null, 0);
    k.on(k.arrow(500, 790, 700, 700), 25, 0.3, null, 0);
    k.on(k.tile(900, 680, 360, 150, ['Ordinary code', 'agreed rule'], { fill: C.navy, color: C.white, lh: 46 }), 25, 0.5);
    k.on(k.arrow(1095, 680, 1220, 680), 25, 1.6, null, 0);
    k.on(k.tile(1380, 680, 290, 100, 'Duration', { size: 36 }), 25, 1.9);
    k.on(h.bot(1680, 650, 0.9), 26, 0.1);
    k.on(h.badge(1745, 575, 'stop', 26), 26, 0.6);
    k.on(k.label('Model adds nothing', 1660, 790, { size: 26 }), 26, 0.6);
  });

  /* ------------------------------------------------------------------ 4. prompt-sized problems */
  SCENES.s04 = scene((h, k) => {
    k.caption('Source for common workplace uses: OpenAI, 22 January 2026');
    // test a single prompt first
    k.on(k.doc(560, 560, 'Single prompt', { w: 190, h: 220, size: 32 }), 0, 0.3, 2);
    k.on(k.arrow(720, 560, 880, 560), 0, 1.0, 2, 0);
    k.on(h.bot(1040, 560, 1.4), 0, 1.3, 2);
    k.on(k.label('Test this first', 1040, 710, { size: 32 }), 0, 2.0, 2);
    k.on(k.pill(1500, 560, 420, 'Which work fits?', { h: 84, size: 34 }), 1, 0.3, 2);
    // definition
    k.on(k.label('Enough for a prompt', 960, 270, { size: 56 }), 2, IN, 9);
    k.on(k.soft(960, 365, 640, 'Bounded, supplied, reviewed', { h: 70, size: 32 }), 3, 0.4, 9);
    const col = [360, 960, 1560], heads = ['Bounded', 'Supplied', 'Reviewed'], hat = [4, 5, 7];
    col.forEach((x, i) => {
      k.on(h.card(x, 700, 520, 480), hat[i], 0.1, 9);
      k.on(k.label(heads[i], x, 515, { size: 36 }), hat[i], 0.3, 9);
    });
    k.on(k.doc(220, 660, 'Task', { w: 100, h: 120 }), 4, 0.6, 9);
    k.on(k.arrow(290, 660, 420, 660), 4, 1.1, 9, 0);
    k.on(k.doc(500, 660, 'Result', { w: 100, h: 120 }), 4, 1.5, 9);
    k.on(k.label('One pass', 360, 850, { size: 30 }), 4, 1.9, 9);
    k.on(k.doc(800, 660, 'Material', { w: 100, h: 120 }), 5, 0.7, 9);
    k.on(h.server(1100, 660, 110), 5, 1.4, 9);
    k.on(k.label('No retrieval', 960, 850, { size: 30 }), 5, 2.0, 9);
    k.on(h.badge(960, 660, 'stop', 28), 6, 0.1, 9, 0);
    k.on(k.label('No integration', 960, 900, { size: 30 }), 6, 0.3, 9);
    k.on(h.person(1440, 640, 1.0), 7, 0.6, 9);
    k.on(k.doc(1650, 650, 'Output', { w: 100, h: 120 }), 7, 0.9, 9);
    k.on(h.badge(1700, 590, 'ok', 26), 7, 1.8, 9, 0);
    k.on(k.label('Verified in time', 1560, 850, { size: 30 }), 8, 0.4, 9);
    k.on(h.circle(1560, 610, 44, { fill: C.white, stroke: C.blue, sw: 6 }), 8, 0.6, 9, 0);
    k.on(h.line('M1560,582 L1560,610 L1582,624', { w: 6 }), 8, 0.7, 9, 0);
    // five kinds of work
    k.on(k.label('Five kinds of work', 960, 260, { size: 44 }), 9, IN, 14);
    const P = [[420, 390, 'Research memos'], [960, 390, 'Summaries and comparisons'], [1500, 390, 'Drafted communications'],
      [650, 530, 'One-off data analysis'], [1270, 530, 'Policy answers, meeting notes']];
    P.forEach(([x, y], i) => k.on(h.card(x, y, 500, 96, { fill: C.tint1, stroke: C.tint3, r: 48, shadow: false }), 9, IN + 0.15 * i, 14, 0));
    P.forEach(([x, y, t], i) => {
      const g = k.pill(x, y, 500, t, { h: 96, size: 28 });
      const a = i < 3 ? 10 : 11, off = i < 3 ? 0.2 + 1.1 * i : 0.2 + 1.3 * (i - 3);
      k.fx.push(() => h.set(g, { o: h.seg(a, off, 0.6) * (1 - 0.6 * h.seg(12, 0.2, 0.6)) * (1 - h.seg(14, 0, 0.45)) }));
    });
    k.on(k.label('Category alone is not enough', 960, 650, { size: 32 }), 12, 0.6, 14);
    ['Bounded', 'Supplied', 'Reviewed'].forEach((t, i) => {
      k.on(k.tile(col[i], 800, 400, 110, t, { size: 36 }), 13, 0.1 + 0.35 * i, 14);
      k.on(h.badge(col[i] + 190, 750, 'ok', 26), 13, 0.5 + 0.35 * i, 14, 0);
    });
    // the utility's fault note
    k.on(h.person(1700, 320, 0.75), 14, IN, 20);
    k.on(k.label('Operations manager', 1640, 420, { size: 28 }), 14, IN, 20);
    k.on(k.tile(1380, 500, 280, 150, 'Fault note', { fill: C.tint1, stroke: C.tint3, size: 32 }), 15, 0.6);
    k.on(k.arrow(1600, 455, 1540, 490, { w: 7 }), 15, 1.0, 20, 0);
    k.on(k.label('One feeder fault', 1380, 610, { size: 28 }), 15, 1.6);
    const docs = [['Outage report', 16, 0.2, 300], ['Maintenance log', 17, 0.1, 500], ['Inspection standard', 17, 1.3, 700]];
    docs.forEach(([t, a, off, y]) => k.on(k.doc(250, y, t, { w: 96, h: 112 }), a, off));
    k.on(k.label('Supplied documents', 250, 880, { size: 28, color: C.grey }), 17, 2.0);
    [[320, 460], [500, 500], [680, 540]].forEach(([y1, y2], i) => k.on(k.arrow(400, y1, 530, y2, { w: 7 }), 18, 0.2 + 0.3 * i, null, 0));
    k.on(k.tile(700, 500, 300, 160, ['One', 'prompt'], { size: 34, lh: 46 }), 18, 0.8);
    k.on(k.label('Goal, context, success', 700, 620, { size: 28 }), 19, 0.1);
    k.on(k.arrow(865, 500, 940, 500), 19, 1.0, null, 0);
    k.on(h.bot(1040, 500, 0.95), 19, 1.2);
    k.on(k.arrow(1125, 500, 1225, 500), 19, 1.8, null, 0);
    k.on(h.doc(1380, 500, 200, 120), 19, 2.2, null, 0);
    k.on(k.label('Fault note', 1380, 410, { size: 30 }), 19, 2.2);
    const eng = k.grp();
    h.person(1700, 480, 0.9, { parent: eng });
    h.label('Engineer checks', 1690, 600, { size: 28, weight: 700, color: C.navy, parent: eng });
    k.on(eng, 20, 0.6);
    k.on(k.arrow(1630, 490, 1500, 500, { w: 7 }), 20, 0.9, null, 0);
    k.on(h.dotted('M1380,650 C1330,800 700,720 330,720', { w: 7, color: C.blue }), 20, 1.6, null, 0);
    k.on(k.label('each statement, its passage', 920, 790, { size: 26, color: C.grey }), 20, 2.4);
    // boundary
    [[720, 'Fresh computation', 21], [1200, 'Another system', 22]].forEach(([x, t, a]) => {
      k.on(k.tile(x, 900, 420, 90, t, { stroke: C.yellow, sw: 5, size: 30 }), a, 0.3);
      k.on(h.badge(x - 210, 860, 'warn', 26), a, 0.5, null, 0);
    });
    k.on(k.pill(1600, 900, 260, 'Reassess', { h: 80, size: 32 }), 22, 2.0);
  });

  /* ------------------------------------------------------------------ 5. outgrowing a prompt */
  SCENES.s05 = scene((h, k) => {
    k.caption('Sources: Microsoft Learn guidance, 2025 and 2026; OpenAI guide to building agents, undated');
    // phase A: the prompt, then four signals
    const wk = k.grp();
    h.circle(220, 290, 92, { fill: C.tint1, stroke: C.blue, sw: 6, parent: wk });
    h.label('Weekly', 220, 270, { size: 32, weight: 700, color: C.navy, parent: wk });
    h.label('prompt', 220, 312, { size: 32, weight: 700, color: C.navy, parent: wk });
    k.on(wk, 0, 0.1, 19);
    [90, 140, 210, 300, 420].forEach((hh, i) =>
      k.on(h.card(640 + 160 * i, 820 - hh / 2, 110, hh, { r: 12, fill: i < 3 ? C.tint3 : C.blue, shadow: false }), 0, 1.0 + 0.45 * i, 2, 0));
    k.on(k.label('Usage grows', 960, 870, { size: 32 }), 0, 2.4, 2);
    const sx = [520, 880, 1240, 1610], sig = ['Repeated runs', 'Many systems', 'Audit trail', 'Service levels'], sat = [2, 5, 7, 10];
    k.on(h.dotted('M320,290 L1610,290', { w: 8 }), 1, 0.1, 19, 0);
    sx.forEach((x, i) => {
      k.on(k.soft(x, 290, 320, '', { h: 80 }), 1, 0.3 + 0.3 * i, 19);
      const g = k.pill(x, 290, 320, sig[i], { h: 80, size: 30 });
      k.fx.push(() => h.set(g, { o: h.seg(sat[i], 0.2, 0.6) * (1 - 0.65 * h.seg(13, 0, 0.6)) * (1 - h.seg(19, 0, 0.45)) }));
    });
    // repeated runs
    ['Week one', 'Week two', 'Week three', 'Week four'].forEach((t, i) => {
      const x = 480 + 320 * i;
      k.on(k.doc(x, 560, t, { w: 120, h: 140 }), 3, 0.2 + 0.55 * i, 5);
    });
    k.on(k.label('Same task', 960, 430, { size: 34 }), 3, 0.2, 5);
    k.on(h.person(960, 800, 0.9), 4, 0.2, 5);
    [0, 1, 2, 3].forEach(i => k.on(k.arrow(480 + 320 * i, 690, 910 + 34 * i, 750, { w: 6 }), 4, 0.5 + 0.2 * i, 5, 0));
    k.on(k.label('Manual pasting', 1170, 830, { size: 30 }), 4, 1.3, 5);
    // many systems
    k.on(k.tile(520, 640, 300, 130, 'The task', { fill: C.tint1, size: 34 }), 5, 0.8, 7);
    [480, 640, 800].forEach((y, i) => k.on(h.server(1400, y, 180), 5, 1.0 + 0.3 * i, 7));
    k.on(k.label('Live state', 1400, 385, { size: 30 }), 6, 0.2, 7);
    [480, 640, 800].forEach((y, i) => {
      k.on(k.arrow(1270, y - 16, 690, 624 + (i - 1) * 40, { w: 6 }), 6, 0.5 + 0.2 * i, 7, 0);
      k.on(k.arrow(690, 660 + (i - 1) * 40, 1270, y + 18, { w: 6, color: C.blue }), 6, 1.3 + 0.2 * i, 7, 0);
    });
    k.on(k.label('Read and write', 960, 885, { size: 30 }), 6, 2.0, 7);
    // audit trail
    const rec = k.grp();
    h.card(560, 650, 520, 420, { parent: rec });
    h.label('Durable record', 560, 490, { size: 34, weight: 700, color: C.navy, parent: rec });
    k.on(rec, 7, 0.6, 10);
    ['Who decided', 'What', 'Why'].forEach((t, i) => k.on(k.soft(560, 590 + 100 * i, 380, t, { h: 70, size: 30 }), 8, 0.3 + 0.8 * i, 10));
    [[1330, 500, 460], [1420, 610, 340], [1300, 720, 400], [1400, 830, 380]].forEach(([x, y, w], i) =>
      k.on(h.card(x, y, w, 80, { r: 40, fill: C.tint2, shadow: false }), 9, 0.2 + 0.25 * i, 10));
    k.on(k.label('Chat history', 1360, 420, { size: 34 }), 9, 0.2, 10);
    k.on(h.badge(1600, 440, 'warn', 30), 9, 1.4, 10, 0);
    // service levels
    k.on(h.line('M360,760 L1560,760', { w: 6, color: C.tint3 }), 10, 0.7, 13, 0);
    k.on(h.line('M1180,500 L1180,800', { w: 7, color: C.navy }), 11, 0.3, 13, 0);
    k.on(k.label('Committed response time', 1180, 450, { size: 32 }), 11, 0.4, 13);
    k.on(h.card(680, 560, 640, 60, { r: 14, fill: C.blue, shadow: false }), 11, 1.2, 13, 0);
    k.on(k.label('Measured', 680, 500, { size: 28 }), 11, 1.4, 13);
    k.on(h.card(940, 690, 1160, 60, { r: 14, fill: C.red, shadow: false }), 12, 0.4, 13, 0);
    k.on(k.label('Ad hoc prompting', 620, 835, { size: 30 }), 12, 0.6, 13);
    k.on(h.badge(1580, 690, 'stop', 30), 12, 1.2, 13, 0);
    // phase B: defect-log acknowledgements
    k.on(k.doc(320, 570, 'Defect log', { w: 150, h: 180, size: 32 }), 13, IN, 15);
    k.on(k.arrow(450, 570, 1010, 570), 13, 1.2, 15, 0);
    k.on(h.person(1170, 540, 1.3), 13, 1.5, 15);
    k.on(k.label('Engineer acknowledges', 1170, 710, { size: 32 }), 13, 2.0, 15);
    k.on(k.pill(730, 500, 420, 'Within two working days', { h: 74, size: 27 }), 14, 0.4, 15);
    k.on(k.label('Every logged defect needs a timely engineer’s acknowledgement.', 960, 420, { size: 34 }), 14, 1.2, 19);
    for (let i = 0; i < 40; i++)
      k.on(h.doc(360 + (i % 10) * 92, 535 + Math.floor(i / 10) * 100, 66, 82), 15, IN + 0.04 * i, 19, 0);
    k.on(k.label('About 40 logs a week', 774, 930, { size: 32 }), 15, 1.6, 19);
    k.on(k.arrow(1270, 680, 1390, 680), 16, 0.3, 19, 0);
    k.on(k.doc(1540, 670, 'Weekly summary', { w: 170, h: 200, size: 32 }), 16, 0.6, 19);
    for (let i = 0; i < 40; i++) {
      const x = 390 + (i % 10) * 92, y = 505 + Math.floor(i / 10) * 100;
      const g = k.grp();
      h.circle(x, y, 18, { fill: C.yellow, parent: g });
      h.label('?', x, y + 1, { size: 24, weight: 700, color: C.ink, parent: g });
      k.on(g, 17, 0.3 + 0.035 * i, 19, 0);
    }
    k.on(k.label('On time? Unknown', 1540, 880, { size: 30 }), 17, 1.8, 19);
    k.on(k.pill(1540, 500, 340, 'Replace with?', { h: 90, size: 34 }), 18, 0.2, 19);
    // the record and the fixed workflow
    const HX = [520, 960, 1400], HT = ['Receipt', 'Acknowledgement', 'Exceptions'];
    HX.forEach((x, i) => {
      k.on(k.tile(x, 300, 420, 90, HT[i], { fill: C.navy, color: C.white, size: 30 }), 19, IN + 0.6 * i, 21);
      [0, 1, 2].forEach(r => {
        k.on(h.card(x, 420 + 95 * r, 420, 76, { r: 14, shadow: false }), 19, IN + 0.6 * i + 0.1 * r, 21, 0);
        const kind = i === 2 ? (r === 1 ? 'warn' : null) : (i === 1 && r === 1 ? 'warn' : 'ok');
        if (kind) k.on(h.badge(x, 420 + 95 * r, kind, 24), 19, 2.4 + 0.15 * r, 21, 0);
      });
    });
    k.on(k.label('Each log on record', 960, 710, { size: 28, color: C.grey }), 19, 2.6, 21);
    ['Receive', 'Acknowledge', 'Flag exceptions'].forEach((t, i) => {
      k.on(k.soft(HX[i], 800, 340, t, { h: 74, size: 28 }), 20, 0.2 + 0.5 * i, 21);
      if (i < 2) k.on(k.arrow(HX[i] + 185, 800, HX[i] + 255, 800, { w: 7 }), 20, 0.5 + 0.5 * i, 21, 0);
    });
    k.on(k.pill(960, 915, 520, 'Fixed workflow or code', { h: 78, size: 32 }), 20, 2.2, 21);
    // phase C: two exits
    const wk2 = k.grp();
    h.circle(220, 560, 100, { fill: C.tint1, stroke: C.blue, sw: 6, parent: wk2 });
    h.label('Weekly', 220, 540, { size: 32, weight: 700, color: C.navy, parent: wk2 });
    h.label('prompt', 220, 582, { size: 32, weight: 700, color: C.navy, parent: wk2 });
    k.on(wk2, 21, IN);
    k.on(h.dotted('M300,490 C480,350 560,320 700,320', { w: 8, color: C.blue }), 21, 0.8, null, 0);
    k.on(k.soft(910, 320, 380, 'Predictability', { h: 76, size: 30 }), 21, 1.1);
    k.on(k.soft(910, 420, 380, 'Auditability', { h: 76, size: 30 }), 22, 0.2);
    k.on(k.arrow(1115, 370, 1235, 370), 22, 0.7, null, 0);
    k.on(k.tile(1500, 370, 500, 170, ['Fixed workflow', 'or code'], { size: 36, lh: 48 }), 22, 0.9);
    k.on(h.dotted('M300,630 C480,760 560,740 700,740', { w: 8, color: C.blue }), 23, 0.2, null, 0);
    k.on(k.tile(930, 740, 420, 130, 'Agentic branch', { size: 36, stroke: C.blue, sw: 5 }), 23, 0.6);
    k.on(k.label('Open-ended across systems', 930, 850, { size: 28 }), 24, 0.3);
    k.on(k.label('Repeat fault', 1490, 560, { size: 34 }), 25, 0.1);
    [['Lookup', 1270, 700], ['Next lookup', 1490, 790], ['Then another', 1710, 880]].forEach(([t, x, y], i) => {
      k.on(k.soft(x, y, 210, t, { h: 66, size: 23 }), 25, 0.5 + 1.1 * i);
      if (i < 2) k.on(k.arrow(x + 40, y + 36, x + 120, y + 80, { w: 6 }), 25, 1.2 + 1.1 * i, null, 0);
    });
  });

  /* ------------------------------------------------------------------ 6. cost of extra layers */
  SCENES.s06 = scene((h, k) => {
    // phase A: three costs
    const lc = k.grp();
    h.card(410, 600, 560, 700, { parent: lc });
    h.label('Extra layers', 410, 300, { size: 40, weight: 700, color: C.navy, parent: lc });
    k.on(lc, 0, 0.1, 6);
    for (let i = 0; i < 3; i++) k.on(k.tile(410, 420 + 110 * i, 360, 86, 'Added layer', { fill: C.tint2, size: 28, shadow: false }), 0, 0.5 + 0.35 * i, 6);
    k.on(k.tile(410, 800, 360, 110, 'What work needs', { fill: C.navy, color: C.white, size: 28 }), 0, 1.6, 6);
    k.on(k.label('Three costs', 410, 910, { size: 30 }), 0, 2.1, 6);
    const RY = [330, 580, 830], RT = ['Cost', 'Delay', 'Failure modes'], rat = [1, 3, 4];
    RY.forEach((y, i) => {
      k.on(h.card(1280, y, 980, 190), rat[i], 0.1, 6);
      k.on(k.label(RT[i], 830, y, { anchor: 'start', size: 36 }), rat[i], 0.2, 6);
    });
    [1180, 1380, 1580].forEach((x, i) => {
      k.on(h.bot(x, 340, 0.6), 1, 0.5 + 0.4 * i, 6);
      const g = k.grp();
      h.circle(x + 62, 295, 24, { fill: C.blue, parent: g });
      h.label('+', x + 62, 294, { size: 32, weight: 700, color: C.white, parent: g });
      k.on(g, 2, 0.2 + 0.5 * i, 6);
    });
    [1180, 1400, 1620].forEach((x, i) => {
      k.on(k.soft(x, 580, 150, 'Stage', { h: 70 }), 3, 0.2 + 0.8 * i, 6);
      if (i < 2) k.on(k.arrow(x + 82, 580, x + 140, 580, { w: 7 }), 3, 0.8 + 0.8 * i, 6, 0);
    });
    [1180, 1400, 1620].forEach((x, i) => {
      k.on(k.soft(x, 830, 150, 'Stage', { h: 70 }), 4, 0.4 + 0.2 * i, 6);
      if (i < 2) k.on(k.arrow(x + 82, 830, x + 140, 830, { w: 7 }), 4, 0.8, 6, 0);
      k.on(h.circle(x + 60, 790, 12 + 10 * i, { fill: C.red }), 5, 0.3 + 0.8 * i, 6, 0);
    });
    // phase B: the context reset account
    k.on(k.label('A layer outliving its purpose', 960, 250, { size: 38 }), 6, IN, 15);
    k.on(h.card(960, 600, 440, 440, { fill: 'none', stroke: C.tint3, sw: 8, shadow: false }), 6, 0.8, 15, 0);
    k.on(h.bot(960, 610, 1.3), 6, 1.0, 9);
    k.on(k.pill(330, 250, 280, 'April 2026'), 7, 0.2, 15);
    k.on(k.label('Anthropic engineering', 330, 330, { size: 28 }), 8, 0.2, 15);
    k.on(k.pill(960, 370, 300, 'Context reset', { h: 70, size: 30 }), 8, 1.4, 12);
    // full window empties into a fresh one
    const full = k.grp();
    h.card(500, 640, 320, 340, { parent: full });
    for (let j = 0; j < 8; j++) h.el('rect', { x: 370, y: 500 + 34 * j, width: j % 3 ? 260 : 200, height: 18, rx: 8, fill: C.tint3 }, full);
    k.on(full, 9, 0.2, 10);
    k.on(k.label('Full window', 500, 850, { size: 28 }), 9, 0.3, 10);
    k.on(k.arrow(690, 640, 850, 640), 9, 1.0, 10, 0);
    k.on(h.bot(960, 610, 1.3), 9, 0, 10, 0);
    k.on(k.arrow(1070, 640, 1230, 640), 9, 1.4, 10, 0);
    k.on(h.card(1420, 640, 320, 340, { stroke: C.blue, sw: 4 }), 9, 1.6, 10);
    k.on(k.label('Fresh context window', 1420, 850, { size: 28 }), 9, 1.8, 10);
    // early stop, then a later model
    const barGroup = (y, a, off, b, w, col, name, note, kind) => {
      k.on(h.card(960, y, 320, 60, { r: 14, fill: C.tint2, shadow: false }), a, off, b, 0);
      k.on(h.card(800 + w / 2, y, w, 60, { r: 14, fill: col, shadow: false }), a, off + 0.4, b, 0);
      k.on(k.label(name, 700, y, { anchor: 'end', size: 28 }), a, off, b);
      k.on(k.label(note, 1220, y, { anchor: 'start', size: 28 }), a, off + 1.0, b);
      k.on(h.badge(1160, y, kind, 24), a, off + 1.1, b, 0);
    };
    barGroup(600, 10, IN, 13, 170, C.blue, 'Earlier model', 'Ends tasks early', 'warn');
    barGroup(720, 11, 0.3, 13, 320, C.blue, 'Later model', 'Finishes the task', 'ok');
    k.on(k.pill(960, 370, 440, 'Reset has no function', { h: 70, size: 28, fill: C.grey }), 12, 0.4, 15);
    k.on(k.label('Overhead', 960, 470, { size: 34, color: C.grey }), 12, 1.0, 13);
    k.on(k.tile(960, 640, 340, 130, 'One system', { fill: C.tint1, size: 36 }), 13, IN, 15);
    k.on(k.label('One documented account, one system.', 960, 900, { size: 32 }), 13, 0.9, 15);
    k.on(k.tile(1560, 640, 420, 170, ['General figure:', 'none'], { stroke: C.tint3, sw: 4, size: 32, lh: 48 }), 14, 0.6, 15);
    // phase C: measured check of separate agents against one summary
    k.on(k.pill(960, 300, 420, 'Measured check', { h: 82, size: 34 }), 15, IN);
    k.on(k.label('Each stage proves value', 960, 385, { size: 26, color: C.grey }), 15, 1.6);
    const sc = k.grp();
    h.card(330, 600, 480, 480, { parent: sc });
    h.label('Separate agents', 330, 410, { size: 34, weight: 700, color: C.navy, parent: sc });
    k.on(sc, 16, 0.4);
    ['Outage reports', 'Maintenance logs', 'Inspection records'].forEach((t, i) => {
      const y = 510 + 120 * i, g = k.grp();
      h.bot(170, y + 6, 0.55, { parent: g });
      h.label(t, 235, y + 6, { anchor: 'start', size: 27, weight: 700, color: C.ink, parent: g });
      k.on(g, 17, 0.2 + 0.8 * i);
    });
    const sm = k.grp();
    h.card(1590, 600, 480, 480, { parent: sm });
    h.label('One reviewed summary', 1590, 410, { size: 31, weight: 700, color: C.navy, parent: sm });
    k.on(sm, 18, 0.2);
    k.on(k.doc(1500, 610, '', { w: 160, h: 200 }), 18, 0.7);
    k.on(h.person(1710, 600, 0.8), 18, 1.0);
    k.on(h.badge(1578, 520, 'ok', 26), 18, 1.4, null, 0);
    const M = ['Fact coverage', 'Unsupported statements', 'Time', 'Cost'], mat = [19, 20, 20, 20], mo = [1.4, 0.1, 1.0, 1.6];
    M.forEach((t, i) => k.on(k.soft(960, 470 + 95 * i, 440, t, { h: 74, size: 28 }), mat[i], mo[i]));
    M.forEach((t, i) => k.ring(960, 470 + 95 * i, 456, 86, 22, 0.1 + 0.25 * i, 23));
    const storm = k.grp();
    [[1540, 250, 36], [1590, 238, 46], [1640, 254, 32]].forEach(([x, y, r]) => h.circle(x, y, r, { fill: C.grey, parent: storm }));
    h.label('Storm season', 1590, 320, { size: 28, weight: 700, color: C.navy, parent: storm });
    k.on(storm, 21, 0.2);
    k.on(k.arrow(1430, 270, 1200, 290, { w: 10, color: C.grey }), 21, 0.9, null, 0);
    [0, 1, 2, 3].forEach(i => {
      const x = 180 + 100 * i, g = k.grp();
      h.card(x, 920, 84, 74, { r: 12, fill: C.tint1, shadow: false, parent: g });
      h.label('×', x, 920, { size: 40, weight: 700, color: C.red, parent: g });
      k.on(g, 22, 1.4 + 0.3 * i, 23);
    });
    k.on(k.label('Weeks lost', 670, 920, { size: 30 }), 22, 2.4, 23);
    k.ring(330, 600, 492, 492, 23, 0.2);
    k.ring(1590, 600, 492, 492, 23, 0.2);
    k.on(k.tile(600, 920, 760, 84, 'Keep for gain or control', { fill: C.navy, color: C.white, size: 34 }), 23, IN);
    const mr = k.grp();
    h.card(1400, 920, 600, 90, { stroke: C.blue, sw: 4, parent: mr });
    h.person(1165, 915, 0.45, { parent: mr });
    h.label('Mandatory review stays', 1435, 920, { size: 30, weight: 700, color: C.navy, parent: mr });
    k.on(mr, 24, 0.3);
  });

  /* ------------------------------------------------------------------ 7. summary */
  SCENES.s07 = scene((h, k) => {
    const Y = [265, 440, 615, 790], T = ['Start at the lowest level that works.', 'A prompt fits supplied, reviewed draft work.',
      'Outgrown prompts point to workflows before agents.', 'Extra stages need a gain or a control.'];
    const at = [0, 4, 8, 10];
    const row = (i, a, off) => {
      const g = k.grp();
      h.card(700, Y[i], 1200, 150, { parent: g });
      h.circle(170, Y[i] - 26, 30, { fill: C.navy, parent: g });
      h.label(String(i + 1), 170, Y[i] - 25, { size: 30, weight: 700, color: C.white, parent: g });
      h.label(T[i], 230, Y[i] - 26, { anchor: 'start', size: 33, weight: 700, color: C.navy, parent: g });
      k.on(g, a, off);
    };
    row(0, 0, 0.1);
    row(1, 4, 0.1);
    // third row carries the signals first, its conclusion after
    const g3 = k.grp();
    h.card(700, Y[2], 1200, 150, { parent: g3 });
    h.circle(170, Y[2] - 26, 30, { fill: C.navy, parent: g3 });
    h.label('3', 170, Y[2] - 25, { size: 30, weight: 700, color: C.white, parent: g3 });
    k.on(g3, 6, 0.1);
    k.on(k.label('Signals a prompt is outgrown', 230, Y[2] - 26, { anchor: 'start', size: 33 }), 6, 0.3, 8);
    k.on(k.label(T[2], 230, Y[2] - 26, { anchor: 'start', size: 33 }), 8, IN);
    row(3, 10, 0.1);
    k.ring(700, Y[0], 1200, 150, 1, 0.1, 2);
    ['Frequency', 'Volume', 'Integrations', 'Determinism', 'Risk'].forEach((t, i) =>
      k.on(k.soft(330 + 210 * i, Y[0] + 34, 196, t, { h: 50, size: 22 }), i < 3 ? 2 : 3, 0.3 + 0.5 * (i < 3 ? i : i - 3)));
    ['Bounded', 'Supplied', 'Reviewed'].forEach((t, i) => k.on(k.soft(330 + 210 * i, Y[1] + 34, 196, t, { h: 50, size: 22 }), 4, 0.9 + 0.3 * i));
    k.ring(700, Y[1], 1200, 150, 5, 0.1, 6);
    ['Repeated runs', 'Many systems', 'Audit needs', 'Service levels'].forEach((t, i) =>
      k.on(k.soft(350 + 250 * i, Y[2] + 34, 236, t, { h: 50, size: 22 }), i < 3 ? 6 : 7, i < 3 ? 0.4 + 0.6 * i : 0.2));
    k.ring(700, Y[2], 1200, 150, 9, 0.1, 10);
    ['Measured gain', 'Required control'].forEach((t, i) => k.on(k.soft(370 + 290 * i, Y[3] + 34, 270, t, { h: 50, size: 22 }), i ? 11 : 10, i ? 0.2 : 1.0));
    Y.forEach(y => k.ring(700, y, 1200, 150, 15, 0.1));
    // anchor: the request from the cover
    k.on(k.doc(1580, 320, 'One-line request', { w: 130, h: 160, size: 28 }), 0, 0.3);
    const rec = k.grp();
    h.card(1580, 660, 420, 420, { fill: C.tint1, parent: rec });
    h.label('Before proposing', 1580, 495, { size: 30, weight: 700, color: C.navy, parent: rec });
    k.on(rec, 12, 0.2, 15);
    ['Frequency', 'Volume', 'Integrations', 'Determinism', 'Risk'].forEach((t, i) =>
      k.on(k.label(t, 1580, 560 + 55 * i, { size: 27, color: C.ink, weight: 600 }), 13, 0.2 + 0.6 * i, 15));
    k.on(k.pill(1580, 930, 340, 'Ship the prompt', { h: 76, size: 30 }), 14, 0.6, 15);
    k.on(h.dotted('M1580,450 L1580,640', { w: 9, color: C.blue }), 16, 0.1, null, 0);
    k.on(k.tile(1580, 720, 380, 120, 'The real problem', { size: 32, stroke: C.blue, sw: 5 }), 16, 0.6);
  });
})();
