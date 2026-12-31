/* scenes.js for Prompting, Discovery and Evaluations: The Agent Loop
 * One SCENES.<id> per scene in script.json. Line indexes in h.seg are 0-based.
 */
(function () {
  const C = GL.C;

  /* ------------------------------------------------------------------ helpers */
  function tile(h, cx, cy, w, hh, lines, o = {}) {
    const g = h.group(o.parent);
    h.card(cx, cy, w, hh, { r: o.r === undefined ? 22 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
    const arr = Array.isArray(lines) ? lines : [lines];
    const size = o.size || 30, lh = o.lh || size * 1.35;
    arr.forEach((s, i) => h.label(s, cx + (o.dx || 0), cy + (i - (arr.length - 1) / 2) * lh,
      { size, weight: o.weight || 600, color: o.color || C.ink, parent: g }));
    return g;
  }
  function pill(h, cx, cy, w, hh, s, o = {}) {
    return tile(h, cx, cy, w, hh, s, {
      r: hh / 2, fill: o.fill || C.navy, stroke: o.stroke || o.fill || C.navy, color: o.color || C.white,
      size: o.size || 28, weight: 700, shadow: o.shadow, parent: o.parent
    });
  }
  const soft = (h, cx, cy, w, hh, s, o = {}) =>
    pill(h, cx, cy, w, hh, s, Object.assign({ fill: C.tint1, stroke: C.tint3, color: C.navy, shadow: false }, o));
  const text = (h, s, x, y, o = {}) => h.label(s, x, y, Object.assign({ size: 30, weight: 700, color: C.navy }, o));
  /* appear: fade + small scale + slide, anchored to a line. */
  function ap(h, el, i, off = 0, d = 0.6, o = {}) {
    const p = h.seg(i, off, d, 'out'), f = o.from === undefined ? 0.92 : o.from;
    h.set(el, { o: p * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p), y: (o.dy || 0) * (1 - p) });
    return p;
  }
  const fade = (h, el, i, off = 0, d = 0.6, max = 1) => { const p = h.seg(i, off, d); h.set(el, { o: p * max }); return p; };
  /* opacity of a phase group: in on line a (null = from the start), out on line b (null = stays) */
  function phase(h, g, a, b) {
    const inn = a === null ? 1 : h.seg(a, 0.45, 0.6);
    const out = b === null ? 0 : h.seg(b, 0, 0.45);
    h.set(g, { o: inn * (1 - out) });
  }
  function head(h, x, y, ang, parent, col) {      // arrow head with its tip at (x, y)
    const a = ang * Math.PI / 180, L = 26, W = 16;
    const bx = x - Math.cos(a) * L, by = y - Math.sin(a) * L, nx = -Math.sin(a) * W, ny = Math.cos(a) * W;
    return h.el('path', { d: `M${x},${y} L${bx + nx},${by + ny} L${bx - nx},${by - ny} Z`, fill: col || C.blue }, parent);
  }
  function conn(h, d, parent, o = {}) {           // solid path with an arrow head at its end
    const g = h.group(parent);
    const p = h.line(d, { w: o.w || 7, color: o.color || C.tint3, parent: g });
    const e = h.along(p, 1), b = h.along(p, 0.96);
    head(h, e.x, e.y, Math.atan2(e.y - b.y, e.x - b.x) * 180 / Math.PI, g, o.color || C.tint3);
    return g;
  }
  function ring(h, cx, cy, w, hh, parent, col) {  // highlight outline
    return h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: Math.min(28, hh / 2), fill: 'none', stroke: col || C.blue, 'stroke-width': 6 }, parent);
  }
  function knife(h, cx, cy, sc, parent) {
    const g = h.group(parent);
    h.el('path', { d: `M${cx - 8 * sc},${cy - 12 * sc} L${cx + 66 * sc},${cy - 12 * sc} Q${cx + 58 * sc},${cy + 14 * sc} ${cx - 8 * sc},${cy + 10 * sc} Z`, fill: C.tint3, stroke: C.navy, 'stroke-width': 3 }, g);
    h.el('rect', { x: cx - 70 * sc, y: cy - 11 * sc, width: 62 * sc, height: 20 * sc, rx: 9 * sc, fill: C.navy }, g);
    return g;
  }
  function counter(h, cx, cy, w, parent) {        // a kitchen countertop, top edge at cy
    const g = h.group(parent);
    h.el('rect', { x: cx - w / 2, y: cy, width: w, height: 30, rx: 10, fill: C.blue }, g);
    h.el('rect', { x: cx - w / 2 + 24, y: cy + 30, width: 22, height: 90, rx: 6, fill: C.tint3 }, g);
    h.el('rect', { x: cx + w / 2 - 46, y: cy + 30, width: 22, height: 90, rx: 6, fill: C.tint3 }, g);
    return g;
  }
  function cabinet(h, cx, cy, sc, parent) {       // a closed two-door cabinet
    const g = h.group(parent), w = 220 * sc, hh = 260 * sc;
    h.card(cx, cy, w, hh, { r: 14, fill: C.tint1, stroke: C.blue, sw: 5, parent: g });
    h.el('line', { x1: cx, y1: cy - hh / 2 + 10, x2: cx, y2: cy + hh / 2 - 10, stroke: C.blue, 'stroke-width': 4 }, g);
    for (const dx of [-18, 18]) h.el('rect', { x: cx + dx * sc - 5, y: cy - 30 * sc, width: 10, height: 60 * sc, rx: 5, fill: C.navy }, g);
    return g;
  }
  function mug(h, cx, cy, parent) {
    const g = h.group(parent);
    h.el('path', { d: `M${cx + 30},${cy - 18} q36,0 30,24 q-6,20 -32,18`, fill: 'none', stroke: C.blue, 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
    h.el('rect', { x: cx - 38, y: cy - 36, width: 72, height: 78, rx: 14, fill: C.blue }, g);
    h.el('rect', { x: cx - 38, y: cy - 36, width: 72, height: 14, rx: 7, fill: C.tint3 }, g);
    return g;
  }
  function lens(h, cx, cy, parent) {
    const g = h.group(parent);
    h.el('circle', { cx, cy, r: 34, fill: 'rgba(213,228,248,0.5)', stroke: C.navy, 'stroke-width': 8 }, g);
    h.el('line', { x1: cx + 25, y1: cy + 25, x2: cx + 56, y2: cy + 56, stroke: C.navy, 'stroke-width': 12, 'stroke-linecap': 'round' }, g);
    return g;
  }
  /* the four-step run chain used by the cover and the summary */
  const STEPS = ['Read', 'Search', 'Read', 'Search'];

  /* ------------------------------------------------------------------ s01 cover */
  SCENES.s01 = {
    build(h) {
      const s = {};
      s.a = h.group();
      s.bot = h.group(s.a); h.bot(230, 500, 1.5, { parent: s.bot }); text(h, 'Agent', 230, 660, { parent: s.bot });
      s.path = h.dotted('M350,500 L1320,500', { w: 8, parent: s.a });
      s.steps = STEPS.map((t, i) => {
        const g = h.group(s.a), x = 470 + 240 * i;
        h.circle(x, 500, 46, { fill: C.blue, shadow: true, parent: g });
        h.circle(x, 500, 14, { fill: C.white, parent: g });
        text(h, t, x, 590, { parent: g });
        return g;
      });
      s.gap = h.group(s.a);
      h.circle(1420, 500, 54, { fill: C.white, stroke: C.tint3, sw: 6, parent: s.gap });
      text(h, '?', 1420, 502, { size: 60, parent: s.gap });
      s.out = h.group(s.a); h.doc(1660, 500, 160, 130, { parent: s.out }); text(h, 'Output', 1660, 610, { parent: s.out });
      s.tags = [['Goal met?', 1040], ['Limit reached?', 1420], ['Failed?', 1750]].map(([t, x], i) =>
        soft(h, x, 330, [260, 330, 170][i], 70, t, { parent: s.a }));

      s.b = h.group();
      s.title = pill(h, 960, 270, 360, 80, 'Agent loop', { size: 36, parent: s.b });
      s.model = tile(h, 420, 560, 420, 130, 'Model inference', { size: 34, color: C.navy, parent: s.b });
      s.toolc = tile(h, 1080, 560, 420, 130, 'Tool execution', { size: 34, color: C.navy, parent: s.b });
      s.arcTop = conn(h, 'M520,488 C640,380 860,380 980,488', s.b);
      s.arcBot = conn(h, 'M980,632 C860,740 640,740 520,632', s.b);
      s.marker = h.circle(520, 488, 14, { fill: C.navy, parent: s.b });
      s.mpath = h.el('path', { d: 'M520,488 C640,380 860,380 980,488 L980,632 C860,740 640,740 520,632 Z', fill: 'none', stroke: 'none' }, s.b);
      s.exit = conn(h, 'M1300,560 L1450,560', s.b);
      s.term = tile(h, 1640, 560, 330, 150, ['Termination', 'condition'], { size: 32, color: C.navy, fill: C.tint1, parent: s.b });
      s.next = pill(h, 750, 860, 320, 76, 'Next action', { fill: C.blue, parent: s.b });
      s.stopl = pill(h, 1640, 750, 300, 76, 'Stop logic', { fill: C.navy, parent: s.b });
      s.insA = ring(h, 750, 860, 344, 100, s.b);
      s.insB = ring(h, 1640, 750, 324, 100, s.b);

      s.c = h.group();
      h.bot(370, 520, 1.1, { parent: s.c });
      h.dotted('M460,520 L1490,520', { w: 8, parent: s.c });
      STEPS.forEach((t, i) => { const x = 620 + 220 * i; h.circle(x, 520, 36, { parent: s.c }); text(h, t, x, 595, { size: 28, parent: s.c }); });
      h.circle(1540, 520, 46, { fill: C.white, stroke: C.tint3, sw: 6, parent: s.c });
      text(h, '?', 1540, 522, { size: 50, parent: s.c });
      s.q1 = pill(h, 620, 320, 520, 92, 'What drives each step?', { size: 32, parent: s.c });
      s.q2 = pill(h, 1340, 760, 480, 92, 'What ends the run?', { size: 32, parent: s.c });
      return s;
    },
    update(h, s) {
      phase(h, s.a, null, 6);
      ap(h, s.bot, 0, -0.3, 0.6);
      fade(h, s.path, 0, 0.5);
      ap(h, s.gap, 1, 0.2);
      ap(h, s.steps[0], 2, 0.1); ap(h, s.steps[1], 2, 1.1);
      ap(h, s.steps[2], 3, 0.1); ap(h, s.steps[3], 3, 1.0);
      ap(h, s.out, 3, 2.0, 0.6, { dx: -30 });
      ap(h, s.tags[0], 4, 1.6, 0.6, { dy: 16 });
      ap(h, s.tags[1], 5, 0.1, 0.6, { dy: 16 });
      ap(h, s.tags[2], 5, 1.1, 0.6, { dy: 16 });

      phase(h, s.b, 6, 12);
      ap(h, s.title, 6, 1.4);
      ap(h, s.model, 7, 0.6); ap(h, s.toolc, 7, 1.6);
      fade(h, s.arcTop, 7, 2.1); fade(h, s.arcBot, 7, 2.5);
      const c = h.cue(7).start + 2.9, on = h.t > c && h.t < h.cue(8).start;
      const pt = h.along(s.mpath, on ? ((h.t - c) / 2.4) % 1 : 0);
      h.set(s.marker, { x: pt.x - 520, y: pt.y - 488, o: on ? 1 : 0 });
      fade(h, s.exit, 8, 0.2); ap(h, s.term, 8, 0.6);
      ap(h, s.next, 9, 0.5);
      ap(h, s.stopl, 10, 0.5);
      fade(h, s.insA, 11, 0.2); fade(h, s.insB, 11, 1.1);

      phase(h, s.c, 12, null);
      ap(h, s.q1, 12, 0.9, 0.6, { dy: -16 });
      ap(h, s.q2, 12, 2.3, 0.6, { dy: 16 });
    }
  };

  /* ------------------------------------------------------------------ s02 agenda */
  SCENES.s02 = {
    build(h) {
      const s = {};
      const Y = [320, 590, 820];
      s.spine = h.line('M190,320 L190,820', { w: 6, color: C.tint3 });
      s.num = Y.map((y, i) => {
        const g = h.group();
        h.circle(190, y, 46, { fill: C.navy, shadow: true, parent: g });
        text(h, String(i + 1), 190, y + 2, { size: 36, color: C.white, parent: g });
        return g;
      });
      const item = (t, y) => text(h, t, 290, y, { size: 40, anchor: 'start' });
      s.t1 = item('Define three terms', Y[0]);
      s.pills = ['observation', 'stopping condition', 'trace'].map((t, i) =>
        soft(h, [430, 810, 1120][i], 420, [270, 390, 160][i], 68, t));
      s.lit = [0, 1, 2].map(i => ring(h, [430, 810, 1120][i], 420, [286, 406, 176][i], 84));
      s.t2 = item('Follow one run step by step', Y[1]);
      s.chain = h.group();
      ['Action', 'Result', 'Action'].forEach((t, i) => {
        soft(h, 1160 + 250 * i, Y[1], 180, 68, t, { parent: s.chain });
        if (i < 2) conn(h, `M${1254 + 250 * i},${Y[1]} L${1316 + 250 * i},${Y[1]}`, s.chain);
      });
      s.t3 = item('Compare exits and failures', Y[2]);
      const dots = (x, y, lab) => {
        const g = h.group();
        for (let k = 0; k < 4; k++) h.circle(x + 54 * k, y, 19, { fill: k < 4 && lab === 'Four exits' ? C.blue : C.tint3, parent: g });
        text(h, lab, x + 81, y + 58, { size: 28, parent: g });
        return g;
      };
      s.exits = dots(1070, Y[2] - 20, 'Four exits');
      s.fails = dots(1400, Y[2] - 20, 'Four failures');
      s.same = h.group();
      [1100, 1490].forEach(x => { h.doc(x, 955, 120, 90, { parent: s.same }); });
      text(h, 'look alike', 1295, 955, { size: 28, color: C.grey, parent: s.same });
      s.intro = h.group();
      s.voc = tile(h, 960, 310, 460, 100, 'Precise vocabulary', { size: 36, color: C.navy, stroke: C.blue, sw: 4, parent: s.intro });
      s.run = h.group(s.intro);
      h.el('rect', { x: 380, y: 450, width: 1160, height: 290, rx: 40, fill: C.tint1, stroke: C.tint3, 'stroke-width': 4 }, s.run);
      text(h, 'Inside a run', 960, 505, { size: 34, parent: s.run });
      ['Action', 'Result', 'Next action'].forEach((t, i) => {
        tile(h, 600 + 360 * i, 620, 260, 90, t, { size: 30, color: C.navy, parent: s.run });
        if (i < 2) conn(h, `M${740 + 360 * i},620 L${816 + 360 * i},620`, s.run);
      });
      s.seq = [0, 1, 2].map(i => ring(h, 600 + 360 * i, 620, 280, 110, s.intro));
      s.order = h.group(s.intro);
      conn(h, 'M470,830 L1450,830', s.order, { color: C.blue, w: 10 });
      text(h, 'The order the loop uses', 960, 890, { size: 32, parent: s.order });
      return s;
    },
    update(h, s) {
      h.set(s.intro, { o: 1 - h.seg(3, 0, 0.45) });
      ap(h, s.voc, 0, 0.1);
      ap(h, s.run, 1, 0.1);
      fade(h, s.order, 2, 0.2);
      s.seq.forEach((r, i) => h.set(r, { o: h.seg(2, 0.5 + 0.7 * i, 0.4) }));
      s.num.forEach((n, i) => ap(h, n, 3 + 2 * i, 0.5, 0.6, { from: 0.6 }));
      fade(h, s.spine, 7, 0.5, 0.8);
      ap(h, s.t1, 3, 0.6, 0.6, { dx: -20, from: 1 });
      [1.2, 1.9, 3.0].forEach((t, i) => ap(h, s.pills[i], 3, t, 0.5));
      s.lit.forEach((r, i) => h.set(r, { o: h.seg(4, 0.2 + 0.8 * i, 0.4) * (1 - h.seg(5, 0, 0.4)) }));
      ap(h, s.t2, 5, 0.1, 0.6, { dx: -20, from: 1 });
      ap(h, s.chain, 6, 0.2, 0.7);
      ap(h, s.t3, 7, 0.1, 0.6, { dx: -20, from: 1 });
      ap(h, s.exits, 7, 1.4);
      ap(h, s.fails, 8, 0.2);
      ap(h, s.same, 8, 2.2);
    }
  };

  /* ------------------------------------------------------------------ s03 the four operations */
  SCENES.s03 = {
    build(h) {
      const s = {};
      const N = [[960, 340], [1300, 580], [960, 820], [620, 580]];
      s.slots = h.group();
      h.el('ellipse', { cx: 960, cy: 580, rx: 340, ry: 240, fill: 'none', stroke: C.tint3, 'stroke-width': 7, 'stroke-dasharray': '2 18', 'stroke-linecap': 'round' }, s.slots);
      s.nums = N.map(([x, y], i) => soft(h, x, y, 250, 96, String(i + 1), { size: 40, parent: s.slots }));
      s.pass = h.group();
      text(h, 'One pass', 960, 550, { size: 40, parent: s.pass });
      text(h, 'four operations', 960, 610, { size: 30, color: C.grey, parent: s.pass });
      s.tour = h.circle(960, 340, 16, { fill: C.blue });
      s.tpath = h.el('path', { d: 'M960,340 A340,240 0 0 1 1300,580 A340,240 0 0 1 960,820 A340,240 0 0 1 620,580 A340,240 0 0 1 960,340', fill: 'none', stroke: 'none' });
      s.fork = h.group();
      conn(h, 'M490,580 L370,580', s.fork, { color: C.blue });
      soft(h, 255, 580, 210, 84, 'Stop', { size: 32, parent: s.fork });
      conn(h, 'M620,526 Q630,350 828,340', s.fork, { color: C.blue });
      text(h, 'Repeat', 625, 355, { size: 32, parent: s.fork });
      s.four = ring(h, 620, 580, 274, 118);
      s.arcs = [
        conn(h, 'M1092,340 Q1290,350 1300,526', h.g),
        conn(h, 'M1300,634 Q1290,812 1092,820', h.g),
        conn(h, 'M828,820 Q630,812 620,634', h.g),
        conn(h, 'M620,526 Q630,350 828,340', h.g)
      ];
      s.marker = h.circle(1092, 340, 14, { fill: C.navy });
      s.nodes = ['Reason', 'Act', 'Observe', 'Decide'].map((t, i) => pill(h, N[i][0], N[i][1], 250, 96, t, { size: 34 }));
      s.lit = N.map(([x, y]) => ring(h, x, y, 274, 118));
      s.mpath = h.el('path', { d: 'M1092,340 Q1290,350 1300,526 L1300,634 Q1290,812 1092,820 L828,820 Q630,812 620,634 L620,526 Q630,350 828,340 L1092,340', fill: 'none', stroke: 'none' });
      s.call = soft(h, 960, 580, 260, 76, 'Tool call');
      s.obs = text(h, 'Observation', 960, 910, { size: 32 });
      s.results = ['File contents', 'Search hits', 'Error'].map((t, i) => soft(h, 960, 490 + 90 * i, 290, 70, t));
      s.stopArrow = conn(h, 'M490,580 L370,580', h.g);
      s.stop = pill(h, 255, 580, 210, 84, 'Stop', { fill: C.blue, size: 32 });
      s.repeat = text(h, 'Repeat', 625, 355, { size: 32 });

      s.react = h.group();
      text(h, 'ReAct', 960, 550, { size: 56, parent: s.react });
      text(h, 'October 2022', 960, 620, { size: 30, color: C.grey, parent: s.react });

      s.model = h.group();
      h.bot(960, 545, 0.9, { parent: s.model });
      text(h, 'Model', 960, 640, { size: 28, parent: s.model });
      s.req = soft(h, 1130, 455, 220, 60, 'Call request', { size: 24 });
      s.ctrl = h.group();
      h.el('rect', { x: 430, y: 240, width: 1070, height: 700, rx: 40, fill: 'none', stroke: C.navy, 'stroke-width': 5 }, s.ctrl);
      pill(h, 1360, 240, 230, 66, 'Controller', { parent: s.ctrl });
      s.tag1 = tile(h, 1672, 510, 290, 90, 'Runs the tool', { size: 28, color: C.navy });
      s.tag2 = tile(h, 1672, 660, 290, 90, 'Sets the exits', { size: 28, color: C.navy });
      s.res = soft(h, 1130, 705, 160, 60, 'Result', { size: 24 });
      s.expl = h.group();
      text(h, 'Explanatory', 960, 555, { size: 34, parent: s.expl });
      text(h, 'model', 960, 600, { size: 34, parent: s.expl });
      s.short = h.group();
      conn(h, 'M915,395 Q880,545 755,578', s.short, { color: C.blue });
      text(h, 'No tool call', 960, 590, { size: 32, parent: s.short });

      s.run = h.group();
      text(h, 'Published ReAct run', 960, 540, { size: 34, parent: s.run });
      text(h, 'ALFWorld simulator', 960, 590, { size: 28, color: C.grey, parent: s.run });
      s.task = h.group();
      tile(h, 320, 310, 380, 120, ['Put a clean knife', 'on a countertop'], { size: 30, fill: C.tint1, parent: s.task });
      text(h, 'Task', 320, 220, { size: 28, parent: s.task });
      s.cap = [[1320, 270, 'Find a knife'], [1640, 580, 'Check countertop 1'], [1290, 915, 'No knife there'], [500, 710, 'Try countertop 2']]
        .map(([x, y, t], i) => tile(h, x, y, [300, 350, 300, 340][i], 78, t, { size: 28, color: C.navy, stroke: C.blue, sw: 3 }));
      return s;
    },
    update(h, s) {
      fade(h, s.slots, 0, -0.3);
      h.set(s.pass, { o: h.seg(0, 0.4, 0.6) * (1 - h.seg(2, 0, 0.4)) });
      const tc = h.cue(0).start + 0.8, ton = h.t > tc && h.t < h.cue(2).start;
      const tp = h.along(s.tpath, ton ? ((h.t - tc) / 3.2) % 1 : 0);
      h.set(s.tour, { x: tp.x - 960, y: tp.y - 340, o: ton ? 1 : 0 });
      h.set(s.fork, { o: h.seg(1, 0.3, 0.6) * (1 - h.seg(6, 0, 0.4)) });
      h.set(s.four, { o: h.seg(1, 0.1, 0.4) * (1 - h.seg(2, 0, 0.4)) });
      const at = [2, 3, 4, 6];
      s.nums.forEach((n, i) => h.set(n, { o: 1 - h.seg(at[i], 0, 0.3) }));
      s.nodes.forEach((n, i) => ap(h, n, at[i], 0.35));
      [[3, 0], [4, 0], [6, 0], [6, 0.9]].forEach((a, i) => fade(h, s.arcs[i], a[0], a[1]));
      h.set(s.call, { o: h.seg(3, 1.0, 0.5) * (1 - h.seg(5, 0, 0.4)) });
      ap(h, s.obs, 4, 1.0);
      s.results.forEach((r, i) => h.set(r, { o: h.seg(5, 0.5 + 0.8 * i, 0.5) * (1 - h.seg(6, 0, 0.4)) }));
      fade(h, s.stopArrow, 6, 1.4); ap(h, s.stop, 6, 1.6); ap(h, s.repeat, 6, 0.9);

      const c = h.cue(6).start + 1.8, on = h.t > c && h.t < h.cue(9).start;
      const pt = h.along(s.mpath, on ? ((h.t - c) / 4.5) % 1 : 0);
      h.set(s.marker, { x: pt.x - 1092, y: pt.y - 340, o: on ? 1 : 0 });

      phase(h, s.react, 7, 9);
      const turn = h.t > h.cue(8).start && h.t < h.cue(9).start ? Math.floor((h.t - h.cue(8).start) / 0.9) % 2 : -1;
      s.lit.forEach((r, i) => {
        let o = 0;
        if (i < 2 && turn === i) o = 1;
        const cap = [[16, 0.2], [17, 0.9], [18, 0.1], [18, 2.2]][i];
        o = Math.max(o, h.seg(cap[0], cap[1], 0.5));
        h.set(r, { o });
      });

      phase(h, s.model, 9, 12);
      ap(h, s.req, 9, 1.0, 0.6, { dx: -60 });
      h.set(s.req, { o: h.seg(9, 1.0, 0.6) * (1 - h.seg(12, 0, 0.45)), x: 70 * h.seg(10, 1.2, 0.8) });
      h.set(s.ctrl, { o: h.seg(10, 0.1, 0.7) * (1 - h.seg(14, 0, 0.45)) });
      h.set(s.tag1, { o: h.seg(10, 2.2, 0.6) * (1 - h.seg(14, 0, 0.45)) });
      h.set(s.res, { o: h.seg(11, 0.2, 0.6) * (1 - h.seg(12, 0, 0.45)), x: -20 * h.seg(11, 0.4, 0.8) });
      h.set(s.tag2, { o: h.seg(11, 1.6, 0.6) * (1 - h.seg(14, 0, 0.45)) });
      phase(h, s.expl, 12, 13);
      phase(h, s.short, 13, 14);

      phase(h, s.run, 14, null);
      ap(h, s.task, 15, 0.3, 0.6, { dy: 16 });
      [[16, 0.2], [17, 0.9], [18, 0.1], [18, 2.2]].forEach((a, i) => ap(h, s.cap[i], a[0], a[1], 0.6, { dy: 14 }));
    }
  };

  /* ------------------------------------------------------------------ s04 observations steer */
  SCENES.s04 = {
    build(h) {
      const s = {};
      s.a = h.group();
      s.bot = h.group(s.a); h.bot(260, 500, 1.4, { parent: s.bot }); text(h, 'Model', 260, 645, { parent: s.bot });
      s.sim = h.group(s.a); h.server(900, 500, 200, { parent: s.sim }); text(h, 'Simulator', 900, 610, { parent: s.sim });
      s.simRing = ring(h, 900, 500, 236, 150, s.a);
      h.dotted('M370,470 L770,470', { w: 7, parent: s.a });
      s.act = soft(h, 500, 390, 340, 72, 'Go to countertop 2', { parent: s.a });
      s.stack = h.group(s.a);
      h.card(1550, 540, 460, 540, { fill: C.tint1, stroke: C.tint3, shadow: false, parent: s.stack });
      text(h, 'Context', 1550, 320, { size: 34, parent: s.stack });
      tile(h, 1550, 410, 380, 80, 'Task', { size: 28, parent: s.stack });
      tile(h, 1550, 510, 380, 80, 'Earlier steps', { size: 28, parent: s.stack });
      s.obs = tile(h, 1550, 610, 380, 80, 'Observation', { size: 28, color: C.navy, stroke: C.blue, sw: 4, parent: s.a });
      s.back = conn(h, 'M1310,740 C900,860 520,840 290,690', s.a, { color: C.blue });
      s.dec = pill(h, 260, 300, 320, 76, 'Next decision', { fill: C.blue, parent: s.a });
      s.newRing = ring(h, 1550, 610, 404, 104, s.a, C.navy);
      s.newLab = text(h, 'New information', 1550, 720, { size: 30, parent: s.a });

      s.b = h.group();
      s.one = tile(h, 960, 310, 360, 96, 'Observation', { size: 34, color: C.navy, stroke: C.blue, sw: 4, parent: s.b });
      s.br = h.group(s.b);
      conn(h, 'M860,370 Q600,400 540,500', s.br);
      conn(h, 'M1060,370 Q1320,400 1380,500', s.br);
      s.hit = h.group(s.b);
      h.card(520, 700, 620, 370, { parent: s.hit });
      text(h, 'Search hit', 520, 560, { size: 34, parent: s.hit });
      h.doc(520, 690, 200, 150, { parent: s.hit });
      s.lead = pill(h, 520, 830, 300, 68, 'Hit is a lead', { parent: s.b });
      s.lens = lens(h, 470, 660, s.b);
      s.empty = h.group(s.b);
      h.card(1400, 700, 620, 370, { parent: s.empty });
      text(h, 'Empty result', 1400, 560, { size: 34, parent: s.empty });
      s.places = h.group(s.b);
      [0, 1, 2, 3].forEach(k => h.el('rect', { x: 1150 + 130 * k, y: 620, width: 110, height: 110, rx: 18, fill: k === 0 ? C.white : C.tint2, stroke: C.blue, 'stroke-width': 4 }, s.places));
      text(h, 'Empty', 1205, 760, { size: 24, parent: s.places });
      text(h, 'Not searched', 1530, 760, { size: 24, color: C.grey, parent: s.places });
      s.proves = pill(h, 1400, 830, 430, 68, 'Empty proves nothing', { parent: s.b });

      s.c = h.group();
      s.cab = h.group(s.c);
      cabinet(h, 320, 640, 1, s.cab);
      text(h, 'Closed cabinet', 320, 810, { parent: s.cab });
      s.unk = h.group(s.c);
      h.circle(320, 640, 56, { fill: C.white, stroke: C.navy, sw: 5, parent: s.unk });
      text(h, '?', 320, 643, { size: 56, parent: s.unk });
      text(h, 'Contents unknown', 320, 870, { size: 28, color: C.grey, parent: s.unk });
      s.ct = h.group(s.c);
      counter(h, 930, 660, 420, s.ct);
      knife(h, 930, 640, 1.4, s.ct);
      text(h, 'Countertop 2', 930, 830, { parent: s.ct });
      s.ctx = h.group(s.c);
      h.card(1590, 620, 420, 360, { fill: C.tint1, stroke: C.tint3, shadow: false, parent: s.ctx });
      text(h, 'Context', 1590, 480, { size: 34, parent: s.ctx });
      tile(h, 1590, 565, 340, 76, 'Task', { size: 28, parent: s.ctx });
      s.kn = tile(h, 1590, 670, 340, 76, 'Knife found', { size: 28, color: C.navy, stroke: C.blue, sw: 4, parent: s.c });
      s.q1 = pill(h, 930, 320, 460, 90, 'Where is a knife?', { size: 34, fill: C.blue, parent: s.c });
      s.q2 = pill(h, 930, 320, 460, 90, 'How to clean it?', { size: 34, parent: s.c });
      s.plan = h.group(s.c);
      conn(h, 'M930,372 L930,440', s.plan);
      tile(h, 930, 490, 380, 80, 'Go to the sink', { size: 30, color: C.navy, parent: s.plan });
      s.still = ring(h, 320, 640, 260, 300, s.c, C.navy);
      return s;
    },
    update(h, s) {
      phase(h, s.a, null, 6);
      ap(h, s.bot, 0, -0.3); ap(h, s.sim, 0, 0.2); ap(h, s.stack, 0, 0.5, 0.6, { from: 1 });
      h.set(s.act, { o: h.seg(0, 1.4, 0.6), x: 210 * h.seg(1, 0.2, 1.2) });
      fade(h, s.simRing, 1, 1.3, 0.4);
      ap(h, s.obs, 2, 0.8, 0.7, { dx: -120 });
      fade(h, s.back, 3, 0.3, 0.8);
      ap(h, s.dec, 4, 0.5, 0.6, { dy: 16 });
      fade(h, s.newRing, 5, 0.2); ap(h, s.newLab, 5, 0.8);

      phase(h, s.b, 6, 12);
      ap(h, s.one, 6, 0.9);
      fade(h, s.br, 7, 0.4);
      ap(h, s.hit, 8, 0.1); ap(h, s.lead, 8, 1.2);
      h.set(s.lens, { o: h.seg(9, 0.2, 0.5), x: 110 * h.seg(9, 0.8, 1.8), y: 40 * h.seg(9, 0.8, 1.8) });
      ap(h, s.empty, 10, 0.1);
      ap(h, s.places, 11, 0.1);
      ap(h, s.proves, 11, 1.1);

      phase(h, s.c, 12, null);
      ap(h, s.cab, 12, 1.0, 0.7);
      ap(h, s.unk, 13, 0.3);
      ap(h, s.q1, 14, 0.1); // the open question before the knife turns up
      ap(h, s.ct, 14, 0.5, 0.7);
      ap(h, s.ctx, 14, 1.2, 0.6, { from: 1 });
      ap(h, s.kn, 15, 0.3, 0.8, { dx: -140 });
      h.set(s.q1, { o: h.seg(14, 0.6, 0.6) * (1 - h.seg(16, 1.2, 0.4)) });
      ap(h, s.q2, 16, 1.7);
      fade(h, s.plan, 17, 1.0);
      fade(h, s.still, 18, 0.1);
    }
  };

  /* ------------------------------------------------------------------ s05 four exits */
  SCENES.s05 = {
    build(h) {
      const s = {};
      /* A: the loop and its exits */
      s.a = h.group();
      const lp = h.group(s.a);
      h.el('ellipse', { cx: 340, cy: 560, rx: 160, ry: 130, fill: 'none', stroke: C.tint3, 'stroke-width': 10 }, lp);
      head(h, 362, 430, 0, lp, C.blue);
      [[340, 430], [500, 560], [340, 690], [180, 560]].forEach(([x, y]) => h.circle(x, y, 28, { fill: C.navy, shadow: true, parent: lp }));
      s.lp = lp;
      s.cont = text(h, 'Continue or end', 340, 330, { size: 32, parent: s.a });
      s.term = pill(h, 340, 830, 440, 84, 'Stopping condition', { size: 32, parent: s.a });
      const Y = [300, 480, 660, 840];
      s.arrows = Y.map(y => conn(h, `M540,560 C820,560 840,${y} 1140,${y}`, s.a));
      s.slots = h.group(s.a);
      Y.forEach(y => h.el('rect', { x: 1170, y: y - 55, width: 480, height: 110, rx: 30, fill: 'none', stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '10 12' }, s.slots));
      s.ex = [['Goal met', C.green, C.white], ['Limit reached', C.yellow, C.ink], ['Error', C.red, C.white], ['Needs a person', C.navy, C.white]]
        .map(([t, f, c], i) => tile(h, 1410, Y[i], 480, 110, t, { size: 36, fill: f, stroke: f, color: c, parent: s.a }));

      /* B: limits live in the controller */
      s.b = h.group();
      s.ctrl = h.group(s.b);
      h.el('rect', { x: 640, y: 260, width: 1140, height: 340, rx: 40, fill: C.tint1, stroke: C.navy, 'stroke-width': 5 }, s.ctrl);
      pill(h, 860, 260, 300, 70, 'Controller code', { parent: s.ctrl });
      tile(h, 930, 440, 420, 200, '', { parent: s.ctrl });
      text(h, 'Step count', 930, 390, { parent: s.ctrl });
      tile(h, 1470, 440, 420, 200, '', { parent: s.ctrl });
      text(h, 'Budget', 1470, 390, { parent: s.ctrl });
      s.count = text(h, '4', 930, 480, { size: 70, parent: s.ctrl });
      h.el('rect', { x: 1310, y: 460, width: 320, height: 36, rx: 18, fill: C.tint2 }, s.ctrl);
      h.el('rect', { x: 1310, y: 460, width: 190, height: 36, rx: 18, fill: C.blue }, s.ctrl);
      s.bot = h.group(s.b);
      h.bot(270, 440, 1.2, { parent: s.bot });
      s.botLab = text(h, 'Model', 270, 645, { parent: s.b });
      s.stuck = h.group(s.b);
      h.el('path', { d: 'M370,390 A130,130 0 1 1 170,390', fill: 'none', stroke: C.blue, 'stroke-width': 8, 'stroke-linecap': 'round' }, s.stuck);
      head(h, 176, 382, -55, s.stuck);
      s.stuckLab = text(h, 'Stuck model', 270, 645, { parent: s.b });
      s.steps = h.group(s.b);
      ['Step 1', 'Step 2', 'Step 3'].forEach((t, i) => {
        soft(h, 560 + 380 * i, 750, 300, 80, t, { parent: s.steps });
        h.circle(750 + 380 * i, 750, 20, { fill: C.navy, parent: s.steps });
      });
      text(h, 'Budget check', 750, 690, { size: 26, parent: s.steps });
      s.spend = h.group(s.b);
      h.el('rect', { x: 410, y: 850, width: 1100, height: 46, rx: 23, fill: C.tint2 }, s.spend);
      s.fill = h.el('rect', { x: 410, y: 850, width: 0, height: 46, rx: 23, fill: C.blue }, s.spend);
      h.line('M1120,830 L1120,915', { w: 8, color: C.navy, parent: s.spend });
      text(h, 'Budget', 1120, 945, { size: 28, parent: s.spend });
      s.over = h.group(s.b);
      h.el('rect', { x: 1124, y: 850, width: 216, height: 46, rx: 12, fill: C.yellow }, s.over);
      text(h, 'Overshoot', 1300, 945, { size: 28, parent: s.over });

      /* C: the knife run's exits */
      s.c = h.group();
      s.g = h.group(s.c);
      counter(h, 340, 560, 340, s.g); knife(h, 340, 540, 1.3, s.g);
      pill(h, 340, 800, 340, 90, 'Goal met', { fill: C.green, size: 34, parent: s.g });
      s.g.appendChild(h.badge(470, 430, 'ok', 36));
      s.e = h.group(s.c);
      h.server(960, 520, 240, { parent: s.e });
      text(h, 'No response', 960, 660, { color: C.grey, parent: s.e });
      pill(h, 960, 800, 340, 90, 'Error', { fill: C.red, size: 34, parent: s.e });
      s.p = h.group(s.c);
      h.person(1580, 520, 1.3, { parent: s.p });
      tile(h, 1580, 330, 340, 80, 'Which knife?', { size: 30, color: C.navy, parent: s.p });
      knife(h, 1500, 670, 0.8, s.p); knife(h, 1670, 670, 0.8, s.p);
      pill(h, 1580, 800, 360, 90, 'Needs a person', { size: 34, parent: s.p });

      /* D: the illustrative cap */
      s.d = h.group();
      s.capLab = text(h, 'Cap of 10 actions, illustrative', 798, 300, { size: 38, parent: s.d });
      const X = i => 170 + 130 * i + (i > 5 ? 30 : 0) + (i > 8 ? 30 : 0);
      s.slotsD = h.group(s.d);
      s.acts = [];
      for (let i = 0; i < 10; i++) {
        h.el('rect', { x: X(i) - 55, y: 455, width: 110, height: 130, rx: 20, fill: 'none', stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '10 10' }, s.slotsD);
        const g = h.group(s.d);
        h.el('rect', { x: X(i) - 55, y: 455, width: 110, height: 130, rx: 20, fill: C.blue }, g);
        text(h, String(i + 1), X(i), 520, { size: 36, color: C.white, parent: g });
        s.acts.push(g);
      }
      s.grp = [['6 cabinets', (X(0) + X(5)) / 2], ['3 drawers', (X(6) + X(8)) / 2], ['1 countertop', X(9)]]
        .map(([t, x]) => text(h, t, x, 640, { parent: s.d }));
      s.halt = h.group(s.d);
      h.el('rect', { x: X(9) + 72, y: 410, width: 18, height: 220, rx: 9, fill: C.yellow }, s.halt);
      text(h, 'Run halts', X(9) + 81, 370, { parent: s.halt });
      s.unseen = h.group(s.d);
      counter(h, 1665, 530, 230, s.unseen); knife(h, 1665, 510, 0.9, s.unseen);
      text(h, 'Knife not seen', 1660, 710, { color: C.grey, parent: s.unseen });

      /* E: exit reason stored with the result */
      s.f = h.group();
      s.bind = h.el('rect', { x: 130, y: 290, width: 860, height: 520, rx: 36, fill: C.tint1, stroke: C.navy, 'stroke-width': 5 }, s.f);
      s.bindLab = pill(h, 560, 290, 360, 70, 'Stored together', { parent: s.f });
      s.res = h.group(s.f);
      h.card(560, 470, 520, 220, { parent: s.res });
      text(h, 'Result', 560, 400, { size: 34, parent: s.res });
      h.el('rect', { x: 380, y: 455, width: 360, height: 16, rx: 8, fill: C.tint2 }, s.res);
      h.el('rect', { x: 380, y: 495, width: 250, height: 16, rx: 8, fill: C.tint2 }, s.res);
      s.reason = h.group(s.f);
      pill(h, 360, 670, 340, 90, 'Limit reached', { fill: C.yellow, color: C.ink, parent: s.reason });
      text(h, 'Exit reason', 360, 750, { size: 28, parent: s.reason });
      s.passed = tile(h, 770, 670, 340, 90, 'Task passed?', { size: 30, color: C.navy, stroke: C.navy, sw: 4, parent: s.f });
      s.fde = h.group(s.f);
      h.person(1270, 540, 1.3, { parent: s.fde });
      text(h, 'Forward Deployed', 1270, 690, { size: 28, parent: s.fde });
      text(h, 'Engineer', 1270, 730, { size: 28, parent: s.fde });
      s.cli = h.group(s.f);
      h.person(1690, 540, 1.3, { parent: s.cli, color: C.navy });
      text(h, 'Client', 1690, 690, { size: 28, parent: s.cli });
      s.partial = h.group(s.f);
      conn(h, 'M1020,540 L1160,540', s.partial);
      s.hold = h.group(s.f);
      h.el('rect', { x: 1465, y: 420, width: 18, height: 240, rx: 9, fill: C.yellow }, s.hold);
      text(h, 'Partial, not finished', 1475, 370, { size: 30, parent: s.hold });
      return s;
    },
    update(h, s) {
      phase(h, s.a, null, 7);
      ap(h, s.lp, 0, -0.3); ap(h, s.cont, 0, 1.6);
      ap(h, s.term, 1, 0.3, 0.6, { dy: 16 });
      fade(h, s.slots, 2, 0.1);
      s.ex.forEach((e, i) => { ap(h, e, 3 + i, 0.2); fade(h, s.arrows[i], 3 + i, 0); });

      phase(h, s.b, 7, 11);
      ap(h, s.ctrl, 7, 0.9);
      ap(h, s.bot, 7, 2.6);
      h.set(s.botLab, { o: h.seg(7, 2.6, 0.6) * (1 - h.seg(8, 0, 0.3)) });
      fade(h, s.stuck, 8, 0.2); fade(h, s.stuckLab, 8, 0.4);
      s.count.textContent = String(4 + Math.floor(5 * h.seg(8, 0.6, 2.2, 'lin')));
      ap(h, s.steps, 9, 0.1);
      fade(h, s.spend, 9, 0.6);
      s.fill.setAttribute('width', 330 * h.seg(9, 0.9, 1.2) + 380 * h.seg(10, 0.2, 1.1));
      fade(h, s.over, 10, 1.1);

      phase(h, s.c, 11, 14);
      ap(h, s.g, 11, 0.9); ap(h, s.e, 12, 0.2); ap(h, s.p, 13, 0.2);

      phase(h, s.d, 14, 17);
      ap(h, s.capLab, 14, 0.8); fade(h, s.slotsD, 14, 1.0);
      s.acts.forEach((a, i) => {
        const t = i < 6 ? 0.1 + 0.2 * i : i < 9 ? 1.5 + 0.25 * (i - 6) : 2.8;
        ap(h, a, 15, t, 0.4);
      });
      ap(h, s.grp[0], 15, 0.3); ap(h, s.grp[1], 15, 1.6); ap(h, s.grp[2], 15, 2.9);
      ap(h, s.halt, 16, 0.2, 0.6, { dy: -20 });
      ap(h, s.unseen, 16, 1.2);

      phase(h, s.f, 17, null);
      ap(h, s.res, 17, 0.5); ap(h, s.reason, 17, 1.3, 0.6, { dy: 16 });
      ap(h, s.passed, 18, 0.2);
      fade(h, s.bind, 19, 0.2); ap(h, s.bindLab, 19, 0.5);
      ap(h, s.fde, 20, 0.2); fade(h, s.partial, 20, 2.0); ap(h, s.cli, 20, 2.6);
      ap(h, s.hold, 21, 0.3, 0.6, { dy: -20 });
    }
  };

  /* ------------------------------------------------------------------ s06 four failures */
  SCENES.s06 = {
    build(h) {
      const s = {};
      const X = i => 230 + 230 * i, Y = 400;
      s.path = h.dotted(`M${X(0)},${Y} L1620,${Y}`, { w: 8 });
      s.flag = h.group();
      h.el('rect', { x: 1660, y: Y - 110, width: 12, height: 170, rx: 6, fill: C.navy }, s.flag);
      h.el('path', { d: `M1672,${Y - 108} L1790,${Y - 72} L1672,${Y - 36} Z`, fill: C.blue }, s.flag);
      text(h, 'Goal', 1700, Y + 92, { parent: s.flag });
      s.steps = [0, 1, 2, 3, 4, 5].map(i => {
        const g = h.group();
        h.circle(X(i), Y, 42, { fill: C.blue, shadow: true, parent: g });
        const tint = h.circle(X(i), Y, 42, { fill: C.yellow, parent: g });
        h.el('path', { d: `M${X(i) - 16},${Y} L${X(i) - 4},${Y + 13} L${X(i) + 18},${Y - 13}`, fill: 'none', stroke: C.white, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
        return { g, tint };
      });
      s.marks = [1, 2, 3, 4].map(k => {
        const g = h.group();
        h.circle(560 + 270 * (k - 1), 720, 46, { fill: C.tint1, stroke: C.blue, sw: 4, parent: g });
        text(h, String(k), 560 + 270 * (k - 1), 722, { size: 36, parent: g });
        return g;
      });

      /* 1 repeated call */
      s.r = h.group();
      h.el('path', { d: `M${X(2) + 40},${Y - 52} C${X(2) + 110},${Y - 190} ${X(2) - 110},${Y - 190} ${X(2) - 42},${Y - 56}`, fill: 'none', stroke: C.navy, 'stroke-width': 8, 'stroke-linecap': 'round' }, s.r);
      head(h, X(2) - 38, Y - 49, 62, s.r, C.navy);
      text(h, 'Repeated calls', X(2), Y - 185, { size: 32, parent: s.r });
      s.orbit = h.el('path', { d: `M${X(2) + 40},${Y - 52} C${X(2) + 110},${Y - 190} ${X(2) - 110},${Y - 190} ${X(2) - 42},${Y - 56}`, fill: 'none', stroke: 'none' });
      s.dot = h.circle(X(2) + 40, Y - 52, 13, { fill: C.blue });
      s.noprog = text(h, 'No progress', X(4), Y + 92, { color: C.grey });
      s.cab = h.group();
      cabinet(h, X(2), 710, 0.8, s.cab);
      text(h, 'Closed cabinet', X(2), 850, { parent: s.cab });
      s.again = [0, 1, 2].map(k => {
        const g = h.group();
        conn(h, `M${X(2) - 260},${640 + 70 * k} L${X(2) - 115},${640 + 70 * k}`, g, { color: C.blue });
        return g;
      });

      /* 2 goal drift */
      s.drift = h.group();
      s.veer = conn(h, `M${X(3)},${Y} C${X(4)},${Y} ${X(4)},700 1480,780`, s.drift, { color: C.navy, w: 9 });
      text(h, 'Goal drift', 1110, 650, { size: 32, parent: s.drift });
      s.orig = text(h, 'Original objective', 1380, Y - 90, { size: 28, color: C.grey });
      s.var = h.group();
      h.dotted(`M${X(3)},${Y} C${X(4)},${Y} 1400,520 1560,560`, { w: 7, parent: s.var });
      h.dotted(`M${X(3)},${Y} C${X(3) + 120},${Y} ${X(3) + 100},880 1150,900`, { w: 7, parent: s.var });
      text(h, 'Varies by model', 1680, 590, { size: 28, parent: s.var });
      s.mug = h.group(); mug(h, 1580, 800, s.mug);
      s.shuffle = h.group();
      conn(h, 'M1520,735 Q1590,690 1660,735', s.shuffle, { color: C.blue });
      text(h, 'Rearranging the mug', 1580, 900, { size: 28, parent: s.shuffle });

      /* 3 early wrong conclusion */
      s.early = text(h, 'Early wrong conclusion', X(1) + 40, Y - 140, { size: 32 });
      s.cab2 = h.group();
      cabinet(h, X(1), 650, 0.7, s.cab2);
      s.assumed = tile(h, X(1), 800, 300, 76, 'Assumed empty', { size: 30, color: C.navy, stroke: C.yellow, sw: 6 });
      s.report = tile(h, 1320, 650, 400, 100, 'No knife exists', { size: 32, color: C.navy });
      s.orig2 = h.group();
      tile(h, 800, 700, 340, 100, 'Cabinet closed', { size: 30, color: C.navy, stroke: C.blue, sw: 5, parent: s.orig2 });
      text(h, 'Original observation', 800, 790, { size: 28, color: C.grey, parent: s.orig2 });
      s.backTo = conn(h, `M${X(4)},${Y + 60} C${X(4)},600 1100,590 960,660`, h.g, { color: C.blue });

      /* 4 context exhaustion */
      s.ctx = h.group();
      h.el('rect', { x: 180, y: 620, width: 1400, height: 150, rx: 30, fill: C.tint1, stroke: C.tint3, 'stroke-width': 4 }, s.ctx);
      text(h, 'Context filling', 310, 580, { size: 32, parent: s.ctx });
      s.task = soft(h, 290, 695, 180, 90, 'Task', { fill: C.white });
      s.detail = soft(h, 495, 695, 200, 90, 'Key detail', { fill: C.white, size: 26 });
      s.outs = [0, 1, 2, 3, 4, 5].map(i => {
        const g = h.group();
        h.el('rect', { x: 620 + 158 * i, y: 640, width: 142, height: 110, rx: 14, fill: C.tint2, stroke: C.blue, 'stroke-width': 3 }, g);
        for (let k = 0; k < 3; k++) h.el('rect', { x: 640 + 158 * i, y: 662 + 26 * k, width: k === 2 ? 60 : 100, height: 10, rx: 5, fill: C.blue }, g);
        return g;
      });
      s.full = h.group();
      h.line('M1580,590 L1580,800', { w: 10, color: C.navy, parent: s.full });
      text(h, 'Finite window', 1590, 830, { size: 28, parent: s.full });
      s.claim = tile(h, 1640, 225, 320, 70, 'Task complete', { size: 30, color: C.navy, stroke: C.navy, sw: 4 });
      s.check = h.group();
      h.el('rect', { x: 1330, y: 195, width: 60, height: 60, rx: 12, fill: C.white, stroke: C.navy, 'stroke-width': 5 }, s.check);
      text(h, 'Not verified', 1360, 290, { size: 28, parent: s.check });
      s.take = tile(h, 960, 930, 900, 90, 'Activity alone is no evidence of progress.', { size: 32, color: C.navy, fill: C.tint1 });
      return s;
    },
    update(h, s) {
      const out = (i, off = 0) => 1 - h.seg(i, off, 0.45);
      fade(h, s.path, 0, -0.3);
      ap(h, s.flag, 0, 0.2);
      s.steps.forEach((st, i) => {
        let o = h.seg(0, 0.3 + 0.35 * i, 0.5, 'out');
        if (i > 2) o *= 1 - 0.65 * h.seg(3, 0.3, 0.6) * out(5);
        if (i > 3) o *= 1 - h.seg(5, 0, 0.45) * out(10, 0.2);
        h.set(st.g, { o });
        let t = 0;
        if (i === 1) t = h.seg(10, 0.6, 0.6);
        if (i === 2) t = h.seg(11, 0.3, 0.6) * out(16, 0.3);
        if (i > 2) t = h.seg(13, 0.2 + 0.4 * (i - 3), 0.5) * out(16, 0.3 + 0.3 * (i - 3));
        h.set(st.tint, { o: t * out(17) });
      });
      s.marks.forEach((m, i) => h.set(m, { o: h.seg(1, 0.2 + 0.4 * i, 0.5) * out(2) }));

      h.set(s.r, { o: h.seg(2, 1.0, 0.6) * out(5) });
      const c = h.cue(2).start + 1.6, on = h.t > c && h.t < h.cue(5).start;
      const pt = h.along(s.orbit, on ? ((h.t - c) / 1.5) % 1 : 0);
      h.set(s.dot, { x: pt.x - (230 + 460 + 40), y: pt.y - 348, o: on ? 1 : 0 });
      h.set(s.noprog, { o: h.seg(3, 1.0, 0.5) * out(4) });
      h.set(s.cab, { o: h.seg(4, 0.3, 0.6) * out(5) });
      s.again.forEach((a, k) => h.set(a, { o: h.seg(4, 1.1 + 0.6 * k, 0.4) * out(5) }));

      h.set(s.drift, { o: h.seg(5, 0.5, 0.7) * out(10) });
      h.set(s.orig, { o: h.seg(6, 0.6, 0.6) * out(10) });
      h.set(s.var, { o: h.seg(7, 0.3, 0.6) * out(8) });
      h.set(s.mug, { o: h.seg(8, 0.6, 0.6) * out(10), x: 34 * Math.sin(Math.PI * 2 * h.seg(9, 0.2, 1.4, 'lin')) });
      h.set(s.shuffle, { o: h.seg(9, 0, 0.5) * out(10) });

      h.set(s.early, { o: h.seg(10, 1.2, 0.6) * out(17) });
      h.set(s.cab2, { o: h.seg(12, 0.2, 0.6) * out(17) });
      h.set(s.assumed, { o: h.seg(12, 1.5, 0.6) * (1 - 0.65 * h.seg(16, 0.3, 0.5)) * out(17) });
      h.set(s.report, { o: h.seg(14, 1.4, 0.6) * out(15) });
      h.set(s.backTo, { o: h.seg(15, 0.5, 0.6) * out(17) });
      h.set(s.orig2, { o: h.seg(15, 0.9, 0.6) * out(17) });

      h.set(s.ctx, { o: h.seg(17, 0.55, 0.6) });
      h.set(s.task, { o: h.seg(17, 0.7, 0.6) * (1 - 0.75 * h.seg(19, 1.0, 0.6)), x: -90 * h.seg(19, 0.8, 0.9) });
      h.set(s.detail, { o: h.seg(17, 0.7, 0.6) * (1 - 0.75 * h.seg(19, 1.6, 0.6)), x: -60 * h.seg(19, 1.4, 0.9) });
      s.outs.forEach((g, i) => {
        const p = i < 4 ? h.seg(17, 1.1 + 0.5 * i, 0.6, 'out') : h.seg(19, 0.2 + 0.7 * (i - 4), 0.6, 'out');
        h.set(g, { o: p, y: -60 * (1 - p) });
      });
      h.set(s.full, { o: h.seg(18, 0.2, 0.6) });
      ap(h, s.claim, 20, 0.6);
      ap(h, s.check, 21, 0.4);
      ap(h, s.take, 22, 0.3, 0.6, { dy: 16 });
    }
  };

  /* ------------------------------------------------------------------ s07 the trace */
  SCENES.s07 = {
    build(h) {
      const s = {};
      /* A: what a trace is */
      s.a = h.group();
      s.fails = ['Repeated calls', 'Goal drift', 'Wrong conclusion', 'Full context'].map((t, i) => soft(h, 370, 350 + 120 * i, 420, 80, t, { parent: s.a }));
      s.log = h.group(s.a);
      h.card(1230, 560, 940, 660, { parent: s.log });
      text(h, 'Trace', 1230, 290, { size: 42, parent: s.log });
      s.entries = [0, 1, 2, 3].map(i => {
        const g = h.group(s.a), y = 390 + 130 * i;
        h.circle(850, y, 32, { fill: C.navy, parent: g });
        text(h, String(i + 1), 850, y + 2, { size: 30, color: C.white, parent: g });
        h.el('rect', { x: 910, y: y - 40, width: 720, height: 80, rx: 18, fill: C.tint1, stroke: C.tint3, 'stroke-width': 3 }, g);
        return g;
      });
      s.split = [0, 1, 2, 3].map(i => {
        const g = h.group(s.a), y = 390 + 130 * i;
        pill(h, 1085, y, 320, 60, 'Action', { fill: C.blue, parent: g });
        soft(h, 1450, y, 320, 60, 'Observation', { fill: C.white, parent: g });
        return g;
      });

      /* B: the panel */
      s.b = h.group();
      s.panel = h.group(s.b);
      h.card(700, 605, 1200, 810, { parent: s.panel });
      s.task = text(h, 'Put a clean knife on a countertop', 140, 250, { size: 30, anchor: 'start', parent: s.b });
      const rows = [
        'Visit cabinets 1 to 6 and drawers 1 to 3',
        'A bowl, a glass bottle, a mug',
        'Go to countertop 1', 'No knife there',
        'Go to countertop 2', 'A knife is there',
        'Take the knife', 'Pickup confirmed',
        'Clean it at the sink', 'Cleaning confirmed',
        'Put it on countertop 1', 'The task is satisfied'
      ];
      const Y = i => 312 + 58 * i + 6 * Math.floor(i / 2);
      s.ghost = h.group(s.b);
      s.rows = rows.map((t, i) => {
        const y = Y(i), act = i % 2 === 0;
        h.el('rect', { x: 140, y: y - 24, width: 1120, height: 48, rx: 12, fill: 'none', stroke: C.tint2, 'stroke-width': 2 }, s.ghost);
        const g = h.group(s.b);
        h.el('rect', { x: 140, y: y - 24, width: 1120, height: 48, rx: 12, fill: act ? C.white : C.tint1, stroke: C.tint2, 'stroke-width': 2 }, g);
        h.el('rect', { x: 154, y: y - 16, width: 10, height: 32, rx: 5, fill: act ? C.blue : C.navy }, g);
        text(h, act ? 'Action' : 'Observed', 186, y, { size: 22, anchor: 'start', color: act ? C.blue : C.navy, parent: g });
        const lab = text(h, t, 340, y, { size: 26, weight: 600, anchor: 'start', color: C.ink, parent: g });
        const lit = h.el('rect', { x: 140, y: y - 24, width: 1120, height: 48, rx: 12, fill: 'none', stroke: C.blue, 'stroke-width': 5 }, g);
        return { g, lab, lit, y };
      });
      s.closed = text(h, ', the rest closed', 0, Y(1), { size: 26, weight: 600, anchor: 'start', color: C.ink, parent: s.rows[1].g });
      s.closed.setAttribute('x', 340 + s.rows[1].lab.getComputedTextLength());
      s.notes = [0, 1, 2, 3, 4].map(k => soft(h, 1130, Y(2 * k + 1), 220, 36, 'Reasoning note', { size: 22, fill: C.white, parent: s.b }));
      s.noteLab = h.group(s.b);
      conn(h, `M1430,${Y(3)} L1256,${Y(3)}`, s.noteLab);
      tile(h, 1600, Y(3), 340, 100, ['Shows the', 'reasoning step'], { size: 28, color: C.navy, parent: s.noteLab });
      s.calls = ['Closed, no evidence', 'Not here', 'A lead', 'Pickup confirmed', 'Cleaned', 'Run ends'].map((t, i) =>
        tile(h, 1580, (Y(2 * i) + Y(2 * i + 1)) / 2, 440, 84, t, { size: 30, color: C.navy, fill: C.tint1, parent: s.b }));
      s.cap = h.group(s.b);
      text(h, 'Paraphrased replay of a', 1580, 230, { size: 24, weight: 500, color: C.grey, parent: s.cap });
      text(h, 'published simulator run.', 1580, 262, { size: 24, weight: 500, color: C.grey, parent: s.cap });
      s.q = tile(h, 1580, 600, 440, 140, ['If it had', 'failed?'], { size: 40, color: C.navy, stroke: C.navy, sw: 5, parent: s.b });

      /* C: any run */
      s.c = h.group();
      h.dotted('M300,620 L1620,620', { w: 8, parent: s.c });
      s.any = [0, 1, 2, 3, 4].map(i => {
        const g = h.group(s.c), x = 340 + 310 * i;
        h.circle(x, 620, 48, { fill: C.blue, shadow: true, parent: g });
        const q = h.group(s.c);
        h.circle(x, 500, 36, { fill: C.white, stroke: C.navy, sw: 5, parent: q });
        text(h, '?', x, 502, { size: 40, parent: q });
        return q;
      });
      text(h, 'Any agent run', 960, 730, { size: 34, parent: s.c });
      pill(h, 960, 330, 480, 100, 'If it had failed?', { size: 38, parent: s.c });
      return s;
    },
    update(h, s) {
      const out = (i, off = 0) => 1 - h.seg(i, off, 0.45);
      phase(h, s.a, null, 4);
      s.fails.forEach((f, i) => ap(h, f, 0, 0.1 + 0.4 * i, 0.5));
      ap(h, s.log, 1, 0.2);
      s.entries.forEach((e, i) => ap(h, e, 2, 0.3 + 0.45 * i, 0.5, { dy: 16 }));
      s.split.forEach((e, i) => ap(h, e, 3, 0.2 + 0.5 * i, 0.5));

      h.set(s.b, { o: h.seg(4, 0.5, 0.6) * out(20) });
      ap(h, s.task, 5, 0.3);
      fade(h, s.ghost, 4, 0.8);
      const at = [[8, 0.2], [9, 0.3], [12, 0.1], [12, 0.9], [13, 0.1], [13, 0.8], [13, 2.0], [14, 0.4], [15, 0.2], [15, 2.2], [16, 0.3], [17, 0.2]];
      s.rows.forEach((r, i) => {
        const act = i % 2 === 0, [line, off] = at[i];
        const named = h.seg(line, off, 0.5, 'out');
        let lit = 0;
        if (act) {          // every action is listed with "the whole knife run", then brightens when told
          const p = h.seg(4, 0.9 + 0.3 * (i / 2), 0.5, 'out');
          h.set(r.g, { o: p * (0.5 + 0.5 * named), x: -20 * (1 - p) });
          lit = h.seg(line, off, 0.3) * (1 - h.seg(line + 1, off, 0.4));
        } else {
          h.set(r.g, { o: named, x: -20 * (1 - named) });
          lit = h.seg(18, 0.2 + 0.4 * ((i - 1) / 2), 0.3) * (1 - h.seg(19, 0, 0.4));
        }
        h.set(r.lit, { o: lit });
      });
      fade(h, s.closed, 10, 0.6);
      s.notes.forEach((n, k) => {
        const p = h.seg(6, 0.3 + 0.4 * k, 0.5);
        h.set(n, { o: p, s: 1 + 0.12 * Math.sin(Math.PI * h.seg(7, 0.2 + 0.2 * k, 0.8, 'lin')) });
      });
      h.set(s.noteLab, { o: h.seg(7, 0.2, 0.6) * out(8) });
      const cat = [[11, 0.2], [12, 1.5], [13, 1.4], [14, 1.0], [15, 2.8], [17, 0.8]];
      s.calls.forEach((c, i) => {
        const p = h.seg(cat[i][0], cat[i][1], 0.6, 'out');
        h.set(c, { o: p * out(19), x: 24 * (1 - p) });
      });
      h.set(s.cap, { o: h.seg(5, 0.9, 0.6) });
      ap(h, s.q, 19, 0.6);
      phase(h, s.c, 20, null);
      s.any.forEach((q, i) => ap(h, q, 20, 1.0 + 0.4 * i, 0.5));
    }
  };

  /* ------------------------------------------------------------------ s08 summary */
  SCENES.s08 = {
    build(h) {
      const s = {};
      const Y = [290, 430, 570, 710, 850];
      s.rows = ['Reason, act, observe, decide, repeat', 'Each observation informs the next step', 'Four exits, and the reason is stored',
        'Four failures can resemble progress', 'Read a trace one observation at a time'].map((t, i) => {
          const g = h.group();
          h.card(620, Y[i], 1040, 108, { parent: g });
          h.circle(165, Y[i], 30, { fill: C.navy, parent: g });
          text(h, String(i + 1), 165, Y[i] + 2, { size: 28, color: C.white, parent: g });
          text(h, t, 225, Y[i], { size: 34, weight: 600, anchor: 'start', color: C.ink, parent: g });
          return { g, lit: ring(h, 620, Y[i], 1040, 108) };
        });
      /* the cover's chain, returned small and upright */
      const SY = [360, 500, 640, 780], x = 1480;
      s.line = h.dotted(`M${x},${SY[0]} L${x},${SY[3]}`, { w: 7 });
      s.steps = STEPS.map((t, i) => {
        const g = h.group();
        h.circle(x, SY[i], 34, { fill: C.blue, shadow: true, parent: g });
        text(h, t, x - 100, SY[i], { size: 28, parent: g });
        return g;
      });
      s.pulse = SY.map(y => h.el('circle', { cx: x, cy: y, r: 48, fill: 'none', stroke: C.navy, 'stroke-width': 5 }));
      s.ctrl = h.group();
      h.el('rect', { x: 1305, y: 295, width: 260, height: 550, rx: 40, fill: 'none', stroke: C.navy, 'stroke-width': 4 }, s.ctrl);
      s.ctrlLab = text(h, 'Controller', 1435, 260, { size: 28 });
      s.knife = h.group();
      knife(h, 1700, 640, 1, s.knife);
      text(h, 'Knife found', 1700, 690, { size: 26, parent: s.knife });
      s.clean = h.group();
      conn(h, 'M1700,718 L1700,752', s.clean);
      tile(h, 1700, 800, 240, 80, 'Clean it', { size: 28, color: C.navy, parent: s.clean });
      s.exits = h.group();
      [C.green, C.yellow, C.red, C.navy].forEach((c, i) => h.circle(1370 + 75 * i, 920, 22, { fill: c, parent: s.exits }));
      s.lim = ring(h, 1445, 920, 62, 62, h.g, C.navy);
      s.reason = h.group();
      conn(h, 'M1520,780 L1590,780', s.reason);
      tile(h, 1710, 780, 230, 80, 'Exit reason', { size: 28, color: C.ink, fill: C.yellow, stroke: C.yellow, parent: s.reason });
      s.instr = h.group();
      tile(h, 1700, 360, 250, 90, 'Instruction', { size: 30, color: C.navy, stroke: C.blue, sw: 4, parent: s.instr });
      conn(h, 'M1570,360 L1525,360', s.instr, { color: C.blue });
      s.ilit = ring(h, 1700, 360, 272, 112, h.g);
      return s;
    },
    update(h, s) {
      fade(h, s.line, 0, 0);
      s.steps.forEach((st, i) => ap(h, st, 0, 0.1 + 0.3 * i, 0.5));
      s.pulse.forEach((p, i) => h.set(p, { o: h.seg(1, 0.2 + 0.6 * i, 0.3) * (1 - h.seg(1, 0.8 + 0.6 * i, 0.3)) }));
      const at = [2, 4, 6, 8, 9];
      s.rows.forEach((r, i) => {
        const p = h.seg(at[i], 0.2, 0.6, 'out');
        h.set(r.g, { o: p, y: 20 * (1 - p) });
        h.set(r.lit, { o: h.seg(10, 0.1, 0.6) });
      });
      h.set(s.ctrl, { o: h.seg(3, 0.3, 0.6) * (1 - h.seg(4, 0, 0.45)) });
      h.set(s.ctrlLab, { o: h.seg(3, 0.3, 0.6) * (1 - h.seg(4, 0, 0.45)) });
      h.set(s.knife, { o: h.seg(5, 0.6, 0.6) * (1 - h.seg(6, 0, 0.45)) });
      h.set(s.clean, { o: h.seg(5, 2.4, 0.6) * (1 - h.seg(6, 0, 0.45)) });
      h.set(s.exits, { o: h.seg(6, 0.8, 0.6) * (1 - h.seg(10, 0, 0.45)) });
      h.set(s.lim, { o: h.seg(7, 0.3, 0.6) * (1 - h.seg(10, 0, 0.45)) });
      ap(h, s.reason, 11, 0.5);
      ap(h, s.instr, 12, 1.0);
      fade(h, s.ilit, 13, 0.3);
    }
  };
})();
