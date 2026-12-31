/* scenes.js for Context and Process Mapping: Writing Down Know-How */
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
      r: hh / 2, fill: o.fill || C.navy, stroke: o.fill || C.navy, color: o.color || C.white,
      size: o.size || 28, weight: 700, shadow: o.shadow, parent: o.parent
    });
  }
  function docCard(h, cx, cy, w, hh, s, o = {}) {
    const g = h.group(o.parent);
    h.card(cx, cy, w, hh, { r: 16, fill: o.fill, stroke: o.stroke, shadow: o.shadow, parent: g });
    h.el('rect', { x: cx - w / 2 + 16, y: cy - hh / 2 + 14, width: 10, height: hh - 28, rx: 5, fill: o.accent || C.blue }, g);
    h.label(s, cx + 12, cy, { size: o.size || 26, weight: 600, color: o.color || C.ink, parent: g });
    return g;
  }
  function folder(h, cx, cy, w, hh, name, parent) {
    const g = h.group(parent);
    h.el('rect', { x: cx - w / 2, y: cy - hh / 2 - 34, width: w * 0.4, height: 60, rx: 16, fill: C.tint3 }, g);
    h.card(cx, cy, w, hh, { r: 24, fill: C.tint1, stroke: C.tint3, sw: 3, parent: g });
    if (name) h.label(name, cx, cy + hh / 2 - 34, { size: 32, weight: 700, color: C.navy, parent: g });
    return g;
  }
  function slot(h, cx, cy, w, hh, parent) {
    return h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: 20, fill: 'none', stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '14 12' }, parent || h.g);
  }
  function mon(h, s) {
    return h.label(s, 960, 996, { size: 24, weight: 600, color: C.blue });
  }
  function ap(h, el, i, off, d, o = {}) {
    const p = h.seg(i, off, d === undefined ? 0.55 : d, o.ease || 'out');
    const f = o.from === undefined ? 0.9 : o.from;
    h.set(el, { o: p * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p), y: (o.dy || 0) * (1 - p) });
    return p;
  }
  /* visibility of a phase: in at line `from` (null = from the start), out at line `to` (null = stays) */
  function phase(h, g, from, to) {
    const a = from === null ? 1 : h.seg(from, 0.4, 0.5);
    const b = to === null || to === undefined ? 0 : h.seg(to, 0, 0.38);
    h.set(g, { o: a * (1 - b) });
  }
  const lit = (h, i, off = 0, d = 0.5) => h.seg(i, off, d);
  /* move el (built at point a) to point b */
  function glide(p, a, b) { return { x: (b[0] - a[0]) * p, y: (b[1] - a[1]) * p }; }
  function ring(h, cx, cy, w, hh, parent, col) {
    return h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: 24, fill: 'none', stroke: col || C.blue, 'stroke-width': 6 }, parent || h.g);
  }

  /* ------------------------------------------------------------------ s01 cover */
  SCENES.s01 = {
    build(h) {
      const s = {};
      s.mod = pill(h, 330, 235, 470, 58, 'Context and Process Mapping', { size: 24, fill: C.tint1, color: C.navy });
      s.drive = h.group();
      for (let k = 0; k < 4; k++) h.doc(300 + k * 26, 500 + k * 26, 220, 160, { parent: s.drive });
      s.driveLab = h.label('Whole shared drive', 340, 710, { size: 32, weight: 700, color: C.navy });
      s.fold = folder(h, 920, 540, 420, 300, 'Skill');
      s.ring = ring(h, 920, 540, 440, 320);
      s.inside = h.group();
      [[820, 480], [960, 470], [880, 550], [1020, 545]].forEach(p => h.doc(p[0], p[1], 120, 90, { parent: s.inside }));
      s.fly = ['Policy', 'Old draft', 'Meeting note'].map(n => docCard(h, 340, 560, 250, 70, n));
      s.right = h.group();
      s.bot = h.bot(1500, 430, 1.3, { parent: s.right });
      s.clear = tile(h, 1500, 660, 380, 100, 'Clear reply', { parent: s.right, size: 34 });
      s.bad = h.group(s.right);
      h.card(1500, 690, 400, 170, { parent: s.bad, stroke: C.yellow, sw: 4 });
      h.el('path', { d: 'M1350,648 q30,-22 60,0 t60,0 t60,0 t60,0 t60,0', fill: 'none', stroke: C.grey, 'stroke-width': 7, 'stroke-linecap': 'round' }, s.bad);
      h.el('path', { d: 'M1350,690 q30,22 60,0 t60,0 t60,0', fill: 'none', stroke: C.grey, 'stroke-width': 7, 'stroke-linecap': 'round' }, s.bad);
      h.label('Worse answers', 1500, 738, { size: 32, weight: 700, color: C.ink, parent: s.bad });
      s.lines = [480, 505, 535, 565].map((y, k) => h.dotted(`M1140,${y} C1260,${y - 30 + k * 20} 1340,${430 + k * 8} 1420,${420 + k * 12}`, { color: C.blue, w: 6 }));
      s.curation = pill(h, 920, 320, 420, 68, 'Context Curation', { size: 32 });
      s.exp = h.group();
      h.person(1500, 640, 1.4, { color: C.navy, parent: s.exp });
      h.label('Expert', 1500, 800, { size: 30, weight: 700, color: C.navy, parent: s.exp });
      s.judg = tile(h, 1500, 430, 330, 90, 'Unwritten judgment', { fill: C.tint1, stroke: C.blue, size: 28 });
      s.gap = h.group();
      slot(h, 340, 830, 280, 90, s.gap);
      h.label('Not written down', 340, 830, { size: 28, color: C.grey, parent: s.gap });
      s.q = pill(h, 920, 320, 520, 68, 'What belongs in a Skill?', { size: 30, fill: C.blue });
      s.path = h.dotted('M1320,430 C1220,370 1120,400 1040,455', { color: C.blue, w: 6 });
      s.attn = [0, 1, 2, 3].map(() => h.circle(1140, 500, 11, { fill: C.navy }));
      s.qm = h.group();
      h.circle(1320, 430, 28, { parent: s.qm, fill: C.navy });
      h.label('?', 1320, 431, { size: 34, weight: 700, color: C.white, parent: s.qm });
      return s;
    },
    update(h, s) {
      ap(h, s.mod, 0, 0, 0.6);
      ap(h, s.drive, 0, 0.1, 0.7);
      ap(h, s.driveLab, 0, 0.4, 0.6);
      ap(h, s.fold, 1, 0, 0.6);
      h.set(s.ring, { o: lit(h, 5) * (1 - h.seg(7, 0, 0.5)) });
      const ip = h.seg(1, 0.4, 1.4);
      h.set(s.inside, { x: -560 * (1 - ip), o: h.seg(1, 0.4, 0.3) });
      const at = [[2, 0.1], [3, 0.1], [3, 1.2]];
      s.fly.forEach((d, k) => {
        const p = h.seg(at[k][0], at[k][1] + 0.3, 1.2);
        h.set(d, Object.assign(glide(p, [340, 560], [920, 560]), { o: h.seg(at[k][0], at[k][1], 0.35) * (1 - h.clamp((p - 0.75) / 0.25)) }));
      });
      const gone = 1 - h.seg(9, 0, 0.4);
      h.set(s.right, { o: h.seg(1, 1.2, 0.6) * gone });
      h.set(s.clear, { o: 1 - h.seg(4, 0, 0.25) });
      ap(h, s.bad, 4, 0.3, 0.5);
      s.lines.forEach((l, k) => h.set(l, { o: h.seg(6, 0.3 + k * 0.45, 0.5) * gone }));
      h.set(s.curation, { o: h.seg(8, 0.2, 0.5) * (1 - h.seg(12, 0, 0.35)) });
      ap(h, s.exp, 9, 0.4, 0.7, { dx: 60 });
      const jp = h.seg(13, 0.3, 1.4);
      ap(h, s.judg, 10, 0.2, 0.6, { dy: 30 });
      ap(h, s.gap, 11, 0.2, 0.6);
      ap(h, s.q, 12, 0.45, 0.55);
      h.set(s.path, { o: h.seg(13, 0, 0.5) });
      const a = h.along(s.path, jp * 0.55);
      h.set(s.qm, { x: a.x - 1320, y: a.y - 430, o: h.seg(13, 0.2, 0.4) });
      const t1 = h.seg(6, 1.4, 1.8), t2 = h.seg(7, 0.2, 1.6);
      s.attn.forEach((d, k) => {
        const q = k < 2 ? t1 : t2, pt = h.along(s.lines[k], q), y0 = [480, 505, 535, 565][k];
        h.set(d, { x: pt.x - 1140, y: pt.y - 500, o: q > 0.01 && q < 0.99 ? 1 : 0 });
      });
      pulse(h, s.fold, 5, 0.3, 0.05); pulse(h, s.curation, 8, 1.2); pulse(h, s.judg, 11, 1.2); pulse(h, s.gap, 11, 1.8);
    }
  };

  /* ------------------------------------------------------------------ s02 agenda */
  SCENES.s02 = {
    build(h) {
      const s = {};
      const items = ['Define context curation and tacit knowledge', 'Decide what to exclude', 'Turn expert judgment into rules',
        'Map goal, context and success to a Skill', 'Decide how much freedom to leave'];
      s.rows = items.map((t, i) => {
        const g = h.group(), y = 290 + i * 150;
        h.circle(190, y, 40, { parent: g, fill: C.navy });
        h.label(String(i + 1), 190, y + 1, { size: 34, weight: 700, color: C.white, parent: g });
        h.label(t, 260, y, { size: 34, weight: 600, anchor: 'start', parent: g });
        return g;
      });
      s.order = h.group();
      s.o1 = tile(h, 1500, 340, 420, 90, 'Choose the files', { parent: s.order, size: 30 });
      s.o2 = tile(h, 1500, 560, 420, 90, 'Careful rule', { parent: s.order, size: 30 });
      s.o3 = tile(h, 1500, 780, 420, 90, 'Opposite file', { parent: s.order, size: 30, stroke: C.red, sw: 4 });
      s.stop = h.badge(1710, 735, 'stop', 28); s.order.appendChild(s.stop);
      s.t1 = pill(h, 1430, 250, 370, 64, 'Context curation', { fill: C.tint1, color: C.navy });
      s.t2 = pill(h, 1430, 330, 370, 64, 'Tacit knowledge', { fill: C.tint1, color: C.navy });
      s.who = pill(h, 1430, 740, 250, 62, 'Who checks', { fill: C.tint1, color: C.navy });
      return s;
    },
    update(h, s) {
      const at = [3, 5, 6, 7, 9];
      s.rows.forEach((r, i) => ap(h, r, at[i], 0.1, 0.6, { dx: -30, from: 1 }));
      h.set(s.order, { o: 1 - h.seg(3, 0, 0.4) });
      ap(h, s.o1, 0, 0, 0.6);
      const p2 = h.seg(1, 0.1, 0.6);
      h.set(s.o2, { o: p2 * (1 - 0.55 * h.seg(2, 0.8, 0.5)), y: 20 * (1 - p2) });
      ap(h, s.o3, 2, 0, 0.6, { dy: 40 });
      ap(h, s.stop, 2, 0.7, 0.5, { from: 0.5 });
      ap(h, s.t1, 3, 0.5, 0.55);
      ap(h, s.t2, 3, 1.2, 0.55);
      h.set(s.t1, { o: h.seg(3, 0.5, 0.55), s: 1 + 0.05 * (h.seg(4, 0, 0.3) - h.seg(4, 0.5, 0.3)) });
      h.set(s.t2, { o: h.seg(3, 1.2, 0.55), s: 1 + 0.05 * (h.seg(4, 0.8, 0.3) - h.seg(4, 1.3, 0.3)) });
      ap(h, s.who, 8, 0.1, 0.55);
      pulse(h, s.rows[3], 8, 1.0, 0.03); pulse(h, s.rows[4], 10, 0.2, 0.04); pulse(h, s.rows[4], 10, 1.8, 0.03);
    }
  };

  /* ------------------------------------------------------------------ s03 definition */
  SCENES.s03 = {
    build(h) {
      const s = {};
      s.a = h.group();
      s.term = h.label('Context curation', 960, 290, { size: 66, weight: 700, color: C.navy, parent: s.a });
      s.def = h.label('Choosing what an agent reads', 960, 370, { size: 34, color: C.grey, parent: s.a });
      s.bot = h.bot(1400, 640, 1.4, { parent: s.a });
      s.read = docCard(h, 560, 590, 260, 80, 'Needed file', { parent: s.a });
      s.never = docCard(h, 560, 760, 260, 80, 'Other file', { parent: s.a, accent: C.grey, color: C.grey });
      s.wall = h.el('rect', { x: 800, y: 710, width: 16, height: 110, rx: 8, fill: C.red }, s.a);
      s.frame = ring(h, 1285, 630, 520, 290, s.a);
      s.b = h.group();
      h.label('Context curation', 960, 225, { size: 36, weight: 700, color: C.navy, parent: s.b });
      const xs = [340, 960, 1580];
      s.slots = xs.map(x => slot(h, x, 450, 500, 320, s.b));
      const names = ['Instructions', 'Reference files', 'Worked examples'];
      s.parts = xs.map((x, i) => {
        const g = h.group(s.b);
        h.card(x, 450, 500, 320, { parent: g });
        h.label(names[i], x, 335, { size: 34, weight: 700, color: C.navy, parent: g });
        return g;
      });
      s.in = ['Steps', 'Rules', 'Limits'].map((t, k) => tile(h, 340, 415 + k * 68, 300, 54, t, { parent: s.parts[0], fill: C.tint1, shadow: false, size: 26 }));
      s.ref = ['Policy', 'Price list'].map((t, k) => docCard(h, 960, 430 + k * 100, 300, 74, t, { parent: s.parts[1] }));
      s.dot = h.circle(960, 690, 18, { parent: s.b, fill: C.blue });
      s.look = h.bot(960, 790, 0.9, { parent: s.b });
      s.ex1 = tile(h, 1485, 450, 170, 90, 'Input', { parent: s.parts[2], fill: C.tint1, shadow: false, size: 26 });
      s.arr = h.arrow(1580, 450, 1620, 450, { parent: s.parts[2], w: 8, color: C.blue });
      s.ex2 = tile(h, 1710, 450, 170, 90, ['Good', 'output'], { parent: s.parts[2], fill: C.tint1, shadow: false, size: 26 });
      s.good = ring(h, 1710, 450, 186, 106, s.parts[2], C.green);
      s.chart = h.group(s.b);
      h.line('M700,665 L700,900 L1300,900', { parent: s.chart, color: C.tint3, w: 5 });
      h.label('Accuracy', 670, 690, { size: 26, anchor: 'end', color: C.grey, parent: s.chart });
      h.label('Examples', 1240, 935, { size: 26, color: C.grey, parent: s.chart });
      s.curve = h.line('M705,890 C760,760 830,715 930,710 C1010,708 1050,712 1090,720', { parent: s.chart, w: 8 });
      s.fall = h.line('M1090,720 C1170,740 1220,790 1280,830', { parent: s.chart, w: 8, color: C.navy });
      s.c = h.group();
      h.label('Software company support desk', 960, 225, { size: 36, weight: 700, color: C.navy, parent: s.c });
      s.cslots = xs.map(x => slot(h, x, 540, 500, 420, s.c));
      s.cp = xs.map((x, i) => {
        const g = h.group(s.c);
        h.card(x, 540, 500, 420, { parent: g });
        h.label(names[i], x, 380, { size: 34, weight: 700, color: C.navy, parent: g });
        return g;
      });
      docCard(h, 340, 540, 420, 100, 'How to handle tickets', { parent: s.cp[0] });
      docCard(h, 960, 540, 420, 100, 'Current refund policy', { parent: s.cp[1] });
      s.tix = ['Routine question', 'Billing dispute', 'Complaint to manager'].map((t, k) => {
        const g = h.group(s.cp[2]), y = 462 + k * 108;
        h.card(1580, y, 440, 92, { parent: g, fill: C.tint1, shadow: false });
        h.label(t, 1580, y - 14, { size: 27, parent: g });
        h.el('rect', { x: 1480, y: y + 18, width: 200, height: 12, rx: 6, fill: C.tint3 }, g);
        return g;
      });
      s.ticket = tile(h, 960, 290, 220, 58, 'Ticket', { parent: s.c, fill: C.tint1, size: 26 });
      s.agent = h.bot(1580, 870, 0.75, { parent: s.c });
      s.set = h.el('rect', { x: 72 + 16, y: 325, width: 1744, height: 440, rx: 30, fill: 'none', stroke: C.navy, 'stroke-width': 5 }, s.c);
      s.out = h.group(s.c);
      docCard(h, 620, 860, 280, 80, 'Other files', { parent: s.out, accent: C.grey, color: C.grey });
      h.badge(780, 825, 'stop', 24).setAttribute('data-x', '1');
      s.out.appendChild(h.g.lastChild);
      return s;
    },
    update(h, s) {
      phase(h, s.a, null, 3);
      ap(h, s.term, 0, 0.1, 0.6);
      ap(h, s.bot, 0, 0.3, 0.6);
      ap(h, s.def, 0, 1.2, 0.6);
      const p = h.seg(1, 0.3, 1.2);
      h.set(s.read, Object.assign(glide(p, [560, 590], [1160, 640]), { o: h.seg(0, 0.9, 0.5) }));
      ap(h, s.never, 0, 1.2, 0.5);
      ap(h, s.wall, 1, 1.3, 0.5);
      h.set(s.frame, { o: h.seg(2, 0.3, 0.6) });
      phase(h, s.b, 3, 11);
      s.slots.forEach((e, i) => ap(h, e, 3, 0.6 + i * 0.25, 0.55));
      [4, 5, 7].forEach((ln, i) => ap(h, s.parts[i], ln, 0.1, 0.6, { dy: 25 }));
      s.in.forEach((t, k) => ap(h, t, 4, 0.7 + k * 0.6, 0.55));
      s.ref.forEach((t, k) => ap(h, t, 5, 1.0 + k * 0.7, 0.55));
      ap(h, s.look, 6, 0, 0.5);
      h.set(s.look, { o: h.seg(6, 0, 0.5) * (1 - h.seg(9, 0, 0.35)) });
      const q = h.seg(6, 0.6, 1.4);
      h.set(s.dot, { y: -75 * q, o: h.seg(6, 0.5, 0.3) * (1 - h.seg(9, 0, 0.35)) });
      ap(h, s.ex1, 7, 0.7, 0.55);
      ap(h, s.arr, 7, 1.3, 0.55);
      ap(h, s.ex2, 7, 1.8, 0.55);
      h.set(s.good, { o: lit(h, 8, 0.2) });
      h.set(s.chart, { o: h.seg(9, 0.4, 0.5) });
      drawIn(h, s.curve, h.seg(9, 0.8, 2.0));
      drawIn(h, s.fall, h.seg(10, 0.6, 1.4));
      phase(h, s.c, 11, null);
      ap(h, s.ticket, 12, 0.1, 0.5);
      const t = h.seg(12, 0.9, 1.3);
      h.set(s.ticket, Object.assign(glide(t, [960, 290], [1580, 810]), { o: h.seg(12, 0.1, 0.5) * (1 - h.seg(12, 1.9, 0.3)) }));
      ap(h, s.agent, 12, 0, 0.5);
      h.set(s.agent, { o: h.seg(12, 0, 0.5) * (1 - h.seg(18, 0, 0.35)) });
      ap(h, s.cp[0], 13, 0.1, 0.6, { dy: 25 });
      ap(h, s.cp[1], 14, 0.1, 0.6, { dy: 25 });
      ap(h, s.cp[2], 15, 0.1, 0.6, { dy: 25 });
      const when = [[16, 0.1], [16, 1.3], [17, 0.2]];
      s.tix.forEach((g, k) => ap(h, g, when[k][0], when[k][1], 0.55));
      h.set(s.set, { o: h.seg(18, 0.2, 0.6) });
      ap(h, s.out, 18, 1.0, 0.6, { dy: 30 });
      pulse(h, s.term, 0, 2.6); pulse(h, s.frame, 2, 1.6); pulse(h, s.parts[0], 4, 2.6, 0.014); pulse(h, s.parts[1], 6, 2.2, 0.014);
      pulse(h, s.parts[2], 8, 1.4, 0.014); pulse(h, s.cp[0], 13, 1.6, 0.014); pulse(h, s.cp[1], 14, 1.6, 0.014); pulse(h, s.out, 18, 2.2, 0.03);
    }
  };
  /* one short swell: the object the voice is talking about reacts once. Call after h.set / ap. */
  function pulse(h, el, i, off, amp = 0.07, d = 1.1) {
    const p = h.seg(i, off, d, 'lin');
    if (p <= 0 || p >= 1) return;
    const k = 1 + amp * Math.sin(Math.PI * p);
    el.style.transform = el.style.transform.replace(/scale\(([^)]*)\)/, (m, v) => `scale(${v * k})`);
  }
  function drawIn(h, path, p) { h.draw(path, p); h.set(path, { o: p > 0.001 ? 1 : 0 }); }

  /* ------------------------------------------------------------------ s04 process: exclude */
  SCENES.s04 = {
    build(h) {
      const s = {};
      s.a = h.group();
      s.bot = h.bot(220, 560, 1.2, { parent: s.a });
      h.label('Model', 220, 690, { size: 28, color: C.navy, weight: 700, parent: s.a });
      const hts = [150, 130, 100, 55, 45, 60, 95, 140];
      s.blocks = []; s.bars = [];
      for (let k = 0; k < 8; k++) {
        const x = 420 + k * 130;
        const b = h.group(s.a);
        h.card(x, 620, 112, 110, { r: 14, parent: b });
        for (let j = 0; j < 3; j++) h.el('rect', { x: x - 38, y: 592 + j * 24, width: j === 2 ? 46 : 76, height: 9, rx: 4, fill: C.tint2 }, b);
        s.blocks.push(b);
        s.bars.push(h.el('rect', { x: x - 30, y: 540 - hts[k], width: 60, height: hts[k], rx: 10, fill: C.blue }, s.a));
      }
      s.dist = [2, 5, 6].map(k => {
        const x = 420 + k * 130;
        return tile(h, x, 620, 112, 110, '?', { parent: s.a, fill: '#FFF4CC', stroke: C.yellow, sw: 4, size: 46 });
      });
      s.att = h.label('Attention', 420, 350, { size: 28, color: C.grey, parent: s.a });
      s.src = h.label('Chroma, July 2025, 18 models tested', 1400, 245, { size: 30, color: C.navy, weight: 700, parent: s.a });
      s.rel = h.group(s.a);
      h.label('Reliability', 420, 800, { size: 30, weight: 700, parent: s.rel });
      h.el('rect', { x: 560, y: 780, width: 900, height: 40, rx: 20, fill: C.tint1 }, s.rel);
      s.relbar = h.el('rect', { x: 560, y: 780, width: 900, height: 40, rx: 20, fill: C.blue }, s.rel);
      s.fact = tile(h, 940, 620, 112, 110, 'Fact', { parent: s.a, fill: C.navy, stroke: C.navy, color: C.white, size: 30 });
      s.lost = pill(h, 940, 880, 420, 64, 'Lost in the Middle', { parent: s.a });

      s.b = h.group();
      s.fold = folder(h, 1590, 400, 340, 230, 'Skill', s.b);
      h.el('rect', { x: 930, y: 280, width: 18, height: 240, rx: 9, fill: C.navy }, s.b);
      const names = ['Outdated', 'Duplicate', 'Conflicting', 'Sensitive'];
      s.docs = names.map((n, i) => {
        const g = h.group(s.b);
        h.card(240, 400, 170, 150, { parent: g });
        if (i === 0) { h.label('Old policy', 240, 378, { size: 26, parent: g }); h.label('Refunds', 240, 422, { size: 24, color: C.grey, parent: g }); }
        if (i === 1) { h.label('Price list', 240, 378, { size: 26, parent: g }); h.label('Copy', 240, 422, { size: 24, color: C.grey, parent: g }); }
        if (i === 2) { s.yes = tile(h, 240, 368, 140, 46, 'Allow', { parent: g, size: 24, fill: C.tint1, shadow: false }); s.no = tile(h, 240, 432, 140, 46, 'Refuse', { parent: g, size: 24, fill: C.tint1, shadow: false }); }
        if (i === 3) { h.label('Customer', 240, 378, { size: 26, parent: g }); h.label('data', 240, 418, { size: 26, parent: g }); }
        return g;
      });
      const rx = [300, 690, 1080, 1470];
      s.rx = rx;
      s.labs = names.map((n, i) => {
        const g = h.group(s.b);
        h.label(n, rx[i], 850, { size: 32, weight: 700, color: C.navy, parent: g });
        const bd = h.badge(rx[i] + 100, 655, 'stop', 24); g.appendChild(bd);
        return g;
      });
      s.pick = ring(h, 690, 700, 150, 56, s.b, C.navy);
      s.exp = h.label('No expiry date in the text', 300, 910, { size: 24, color: C.grey, parent: s.b });
      s.copies = [0, 1, 2].map(k => {
        const g = h.group(s.b);
        folder(h, 1590, 400, 170, 110, '', g);
        h.circle(1575, 400, 16, { parent: g, fill: C.yellow });
        h.el('rect', { x: 1588, y: 395, width: 46, height: 10, rx: 5, fill: C.yellow }, g);
        return g;
      });

      s.c = h.group();
      folder(h, 1180, 540, 560, 480, 'Skill', s.c);
      s.keep = ['How to handle tickets', 'Current refund policy', 'Three past tickets'].map((t, k) => docCard(h, 1180, 400 + k * 110, 460, 86, t, { parent: s.c }));
      s.drop = ['Old refund policy', 'Second price list', 'Other team’s rules', 'Customer accounts'].map((t, k) => docCard(h, 420, 320 + k * 130, 420, 86, t, { parent: s.c, accent: C.grey }));
      s.glow = ring(h, 1180, 540, 590, 510, s.c);
      s.cap = pill(h, 1180, 870, 520, 62, 'Short, current, consistent', { parent: s.c });
      s.gap = slot(h, 420, 440, 420, 100, s.c);
      s.gl = h.label('Missing know-how', 420, 440, { size: 30, color: C.grey, parent: s.c });
      s.person = h.person(420, 680, 1.4, { color: C.navy, parent: s.c });
      return s;
    },
    update(h, s) {
      phase(h, s.a, null, 7);
      ap(h, s.bot, 0, 0, 0.6);
      s.blocks.forEach((b, k) => {
        if (k < 5) ap(h, b, 0, 0.3 + k * 0.12, 0.5);
        else ap(h, b, 3, 0.3 + (k - 5) * 0.35, 0.55, { dx: 40 });
      });
      h.set(s.att, { o: h.seg(1, 0, 0.5) });
      s.bars.forEach((b, k) => {
        const p = k < 5 ? h.seg(1, 0.3 + k * 0.2, 0.7) : h.seg(3, 0.8 + (k - 5) * 0.35, 0.6);
        const miss = k === 4 ? h.seg(5, 0.5, 0.8) : 0;
        h.set(b, { o: p * (1 - miss), y: 20 * (1 - p) });
      });
      h.set(s.src, { o: h.seg(2, 0.2, 0.6) * (1 - h.seg(5, 0, 0.4)) });
      h.set(s.rel, { o: h.seg(2, 0.8, 0.5) * (1 - h.seg(5, 0, 0.4)) });
      s.relbar.setAttribute('width', 900 - 250 * h.seg(3, 0.6, 1.2) - 250 * h.seg(4, 0.5, 1.0));
      s.dist.forEach((d, k) => ap(h, d, 4, 0.1 + k * 0.3, 0.55));
      ap(h, s.fact, 5, 0.3, 0.6);
      ap(h, s.lost, 6, 0.3, 0.6, { dy: 20 });

      phase(h, s.b, 7, 17);
      const start = [8, 11, 12, 14];
      const q = [760, 570, 380, 190];
      s.docs.forEach((d, i) => {
        const a = h.seg(start[i], 0.1, 0.8), b = h.seg(start[i], 1.05, 0.8);
        const qx = q[i];
        const x = a > 0 ? (qx + (820 - qx) * a) + (s.rx[i] - 820) * b : qx;
        const y = 400 + 300 * Math.min(1, b * 1.6);
        h.set(d, { x: x - 240, y: y - 400, o: h.seg(7, 0.4 + i * 0.2, 0.5) });
      });
      s.labs.forEach((l, i) => ap(h, l, start[i], 1.7, 0.55, i === 0 ? {} : {}));
      h.set(s.exp, { o: h.seg(9, 0.2, 0.5) * (1 - h.seg(11, 0, 0.4)) });
      const k = h.seg(13, 0.4, 0.4) - h.seg(13, 1.4, 0.4);
      h.set(s.pick, { o: h.seg(13, 0, 0.4) * (1 - h.seg(14, 0, 0.3)), x: s.rx[2] - 690, y: -32 + 64 * k });
      s.copies.forEach((c, j) => {
        const p = h.seg(j === 0 ? 15 : 16, j === 0 ? 0.3 : (j - 1) * 0.7 + 0.2, 1.1);
        const tx = [1080, 1270, 1730][j] - 1590, ty = [0, 0, 240][j];
        h.set(c, { x: tx * p, y: ty * p, o: p > 0.01 ? Math.min(1, p * 4) * (1 - h.seg(17, 0, 0.3)) : 0 });
      });

      phase(h, s.c, 17, null);
      s.keep.forEach((d, k2) => ap(h, d, 17, 0.6 + k2 * 0.15, 0.5));
      s.drop.forEach((d, i) => {
        const ln = i < 2 ? 18 : 19, off = 0.5 + (i % 2) * 1.0;
        const p = h.seg(ln, off + 0.4, 0.7);
        h.set(d, { o: h.seg(17, 0.6 + i * 0.15, 0.5) * (1 - p), y: 50 * p });
      });
      h.set(s.glow, { o: h.seg(20, 0.2, 0.6) });
      ap(h, s.cap, 20, 0.5, 0.55);
      ap(h, s.gap, 21, 0.1, 0.55);
      h.set(s.gl, { o: h.seg(21, 0.3, 0.55) });
      ap(h, s.person, 22, 0.2, 0.7, { dy: 40 });
      pulse(h, s.labs[0], 10, 0.3, 0.09); pulse(h, s.bot, 2, 0.5); pulse(h, s.lost, 6, 1.4);
      pulse(h, s.cap, 20, 1.6); pulse(h, s.gap, 21, 1.2);
    }
  };

  /* ------------------------------------------------------------------ s05 definition: tacit knowledge */
  SCENES.s05 = {
    build(h) {
      const s = {};
      s.term = h.label('Tacit knowledge', 960, 240, { size: 54, weight: 700, color: C.navy });
      s.a = h.group();
      h.label('Decisions experts seldom put into words', 960, 320, { size: 32, color: C.grey, parent: s.a });
      h.person(520, 620, 1.8, { color: C.navy, parent: s.a });
      h.label('Expert', 520, 815, { size: 30, weight: 700, color: C.navy, parent: s.a });
      s.cues = [[350, 470], [695, 500], [330, 640], [710, 680]].map(p => {
        const g = h.group(s.a); h.circle(p[0], p[1], 42, { parent: g, fill: C.tint2 });
        h.label('Cue', p[0], p[1], { size: 24, weight: 700, color: C.navy, parent: g }); return g;
      });
      s.sign = tile(h, 170, 470, 150, 70, 'Sign', { parent: s.a, size: 26, fill: C.tint1 });
      s.ask = pill(h, 960, 470, 340, 66, 'Describe the job', { parent: s.a, fill: C.tint1, color: C.navy });
      s.steps = h.group(s.a);
      h.card(1420, 640, 400, 300, { parent: s.steps });
      h.label('Official steps', 1420, 535, { size: 30, weight: 700, parent: s.steps });
      for (let k = 0; k < 3; k++) h.el('rect', { x: 1270, y: 600 + k * 60, width: 300, height: 18, rx: 9, fill: C.tint2 }, s.steps);

      s.b = h.group();
      s.meth = h.label('Critical decision method, 1989', 960, 325, { size: 32, color: C.grey, parent: s.b });
      h.person(250, 560, 1.1, { parent: s.b }); h.label('Interviewer', 250, 680, { size: 28, parent: s.b });
      h.person(1670, 560, 1.1, { color: C.navy, parent: s.b }); h.label('Expert', 1670, 680, { size: 28, parent: s.b });
      s.case = h.group(s.b);
      h.line('M520,500 L1400,500', { parent: s.case, color: C.tint3, w: 10 });
      h.label('Last hard case', 960, 420, { size: 34, weight: 700, color: C.navy, parent: s.case });
      [640, 960, 1280].forEach(x => h.circle(x, 500, 20, { parent: s.case, fill: C.white, stroke: C.blue, sw: 6 }));
      s.mark = h.circle(520, 500, 24, { parent: s.b, fill: C.navy });
      s.q = [['Noticed', 640], ['Rejected', 960], ['Would change it', 1280]].map(q => pill(h, q[1], 590, 290, 62, q[0], { parent: s.b, fill: C.tint1, color: C.navy, size: 26 }));
      s.rule = h.group(s.b);
      h.card(960, 830, 720, 210, { parent: s.rule, stroke: C.blue, sw: 3 });
      h.label('Written rule', 960, 765, { size: 32, weight: 700, color: C.navy, parent: s.rule });
      s.r1 = tile(h, 960, 835, 620, 52, 'Cue and action', { parent: s.rule, fill: C.tint1, shadow: false, size: 26 });
      s.r2 = tile(h, 960, 898, 620, 52, 'Exception', { parent: s.rule, fill: C.tint1, shadow: false, size: 26 });
      s.fly = h.group(s.b); h.circle(1540, 500, 40, { parent: s.fly, fill: C.tint2 });
      h.label('Cue', 1540, 500, { size: 24, weight: 700, color: C.navy, parent: s.fly });

      s.c = h.group();
      s.spk = h.group(s.c);
      h.person(230, 500, 1.1, { color: C.navy, parent: s.spk });
      h.label('Senior specialist', 230, 625, { size: 28, parent: s.spk });
      s.quote = tile(h, 265, 720, 340, 70, '“I know when to escalate.”', { parent: s.c, size: 23, fill: C.tint1 });
      s.mgr = h.group(s.c);
      h.person(1690, 500, 1.0, { parent: s.mgr }); h.label('Manager', 1690, 620, { size: 28, parent: s.mgr });
      s.tk = tile(h, 560, 500, 180, 70, 'Ticket', { parent: s.c, fill: C.tint1, size: 28 });
      s.hard = ['Last hard ticket', 'Ticket two', 'Ticket three'].map((t, k) => docCard(h, 620, 420 + k * 120, 330, 90, t, { parent: s.c }));
      s.rows = [0, 1, 2].map(k => slot(h, 1100, 420 + k * 120, 540, 96, s.c));
      s.cond = ['Lawyer or regulator', 'Billing dispute over $500', 'Third unresolved return'].map((t, k) => tile(h, 1100, 420 + k * 120, 540, 96, t, { parent: s.c, size: 30, stroke: C.blue, sw: 3 }));
      s.exc = tile(h, 1100, 810, 640, 110, ['Exception: approved refund,', 'duplicate invoice stays with the desk'], { parent: s.c, size: 25, fill: C.tint1 });
      s.desk = h.group(s.c);
      h.card(230, 870, 260, 90, { parent: s.desk }); h.label('Support desk', 230, 870, { size: 28, parent: s.desk });
      s.dup = tile(h, 620, 810, 330, 80, 'Duplicate invoice', { parent: s.c, size: 26, stroke: C.tint3 });

      s.d = h.group();
      h.person(300, 480, 1.2, { color: C.navy, parent: s.d }); h.label('Senior specialist', 300, 610, { size: 28, parent: s.d });
      h.person(300, 770, 1.2, { color: C.blue, parent: s.d }); h.label('Second specialist', 300, 900, { size: 28, parent: s.d });
      s.ra = tile(h, 700, 500, 300, 80, 'One rule', { parent: s.d, size: 28, fill: C.tint1 });
      s.rb = tile(h, 700, 780, 300, 80, 'Different rule', { parent: s.d, size: 28, stroke: C.yellow, sw: 4 });
      s.m2 = h.group(s.d);
      h.person(1090, 620, 1.3, { parent: s.m2 }); h.label('Accountable manager', 1090, 765, { size: 28, weight: 700, parent: s.m2 });
      folder(h, 1600, 640, 320, 260, 'Skill', s.d);
      s.win = tile(h, 700, 500, 260, 70, 'Confirmed rule', { parent: s.d, size: 26, fill: C.navy, stroke: C.navy, color: C.white });
      return s;
    },
    update(h, s) {
      h.set(s.term, { o: h.seg(0, 0.1, 0.6) * (1 - h.seg(12, 0, 0.4)) });
      phase(h, s.a, null, 5);
      s.cues.forEach((c, k) => {
        const on = h.seg(2, 1.0 + k * 0.25, 0.4);
        h.set(c, { o: h.seg(0, 0.6 + k * 0.2, 0.5) * (0.45 + 0.55 * on) * (1 - 0.55 * h.seg(4, 0.8, 0.6)), s: 1 + 0.08 * (on - h.seg(2, 2.0 + k * 0.25, 0.4)) });
      });
      const sg = h.seg(2, 0.4, 0.9);
      h.set(s.sign, { x: 60 * sg, o: h.seg(2, 0, 0.4) * (1 - h.seg(3, 0, 0.4)) });
      ap(h, s.ask, 3, 0.2, 0.6);
      const st = h.seg(4, 0.3, 1.1);
      h.set(s.steps, { x: -560 * (1 - st), o: h.seg(4, 0.3, 0.6) });

      phase(h, s.b, 5, 12);
      ap(h, s.meth, 5, 0.6, 0.6);
      ap(h, s.case, 6, 0.3, 0.7);
      const m = h.seg(7, 0.2, 0.6) + h.seg(8, 0.2, 0.6) + h.seg(9, 0.3, 0.6) + h.seg(9, 1.8, 0.6);
      h.set(s.mark, { x: 120 * Math.min(m, 1) + 320 * clamp(m - 2) + 320 * clamp(m - 3), o: h.seg(6, 1.0, 0.4) });
      ap(h, s.q[0], 8, 0.3, 0.55);
      ap(h, s.q[1], 9, 0.3, 0.55);
      ap(h, s.q[2], 9, 1.8, 0.55);
      const f = h.seg(10, 0.4, 0.8), f2 = h.seg(11, 0.3, 1.0);
      h.set(s.fly, { x: -270 * f2, y: 330 * f, o: h.seg(10, 0.2, 0.4) * (1 - h.seg(11, 1.2, 0.3)) });
      ap(h, s.rule, 11, 0, 0.55);
      ap(h, s.r1, 11, 1.2, 0.55);
      ap(h, s.r2, 11, 1.9, 0.55);

      phase(h, s.c, 12, 21);
      ap(h, s.spk, 12, 0.6, 0.6);
      ap(h, s.quote, 13, 0.1, 0.55);
      ap(h, s.mgr, 13, 0.7, 0.55);
      const tp = h.seg(13, 1.5, 1.4);
      h.set(s.tk, { x: 940 * tp, o: h.seg(13, 1.2, 0.4) * (1 - h.seg(14, 0, 0.35)) });
      ap(h, s.hard[0], 14, 0.4, 0.55, { dx: -30 });
      ap(h, s.hard[1], 15, 0.1, 0.55, { dx: -30 });
      ap(h, s.hard[2], 15, 0.5, 0.55, { dx: -30 });
      s.rows.forEach((r, k) => h.set(r, { o: h.seg(15, 1.2 + k * 0.2, 0.5) * (1 - h.seg(16 + k, 0.2, 0.3)) }));
      s.cond.forEach((c, k) => ap(h, c, 16 + k, 0.3, 0.55));
      ap(h, s.desk, 19, 1.0, 0.55);
      const d = h.seg(20, 0.6, 1.2);
      h.set(s.dup, { x: -100 * d, y: 60 * d, o: h.seg(19, 0.4, 0.5) * (1 - h.seg(20, 1.7, 0.3)) });
      ap(h, s.exc, 19, 1.4, 0.6);
      h.set(s.hard[2], { o: h.seg(15, 0.5, 0.55) * (1 - h.seg(19, 0, 0.35)) });

      phase(h, s.d, 21, null);
      ap(h, s.ra, 21, 0.6, 0.55);
      h.set(s.ra, { o: h.seg(21, 0.6, 0.55) * (1 - h.seg(22, 1.0, 0.3)) });
      ap(h, s.rb, 21, 1.2, 0.55);
      ap(h, s.m2, 22, 0.2, 0.6);
      const w = h.seg(23, 0.4, 1.3);
      h.set(s.win, { x: 900 * w, y: 110 * w, o: h.seg(22, 1.4, 0.4) });
      h.set(s.rb, { o: h.seg(21, 1.2, 0.55) * (1 - 0.6 * h.seg(22, 1.4, 0.5)) });
      s.cues.forEach((c, k) => pulse(h, c, 1, 0.2 + k * 0.5, 0.18, 0.8));
      pulse(h, s.case, 6, 1.4, 0.03); pulse(h, s.r2, 11, 3.0, 0.05); pulse(h, s.cond[0], 16, 1.2, 0.05); pulse(h, s.cond[1], 17, 1.2, 0.05);
      pulse(h, s.cond[2], 18, 1.2, 0.05); pulse(h, s.win, 23, 1.9, 0.08);
    }
  };

  /* ------------------------------------------------------------------ s06 comparison: said to written */
  SCENES.s06 = {
    build(h) {
      const s = {};
      s.h1 = h.label('Said', 610, 225, { size: 34, weight: 700, color: C.navy });
      s.h2 = h.label('Written', 1290, 225, { size: 34, weight: 700, color: C.navy });
      const ys = [380, 610, 840];
      const fields = ['Contract review', 'Customer support', 'Sales proposals'];
      const kinds = ['Categories', 'When to act', 'Style'];
      s.slots = ys.map(y => { const g = h.group(); slot(h, 610, y, 480, 190, g); slot(h, 1290, y, 700, 190, g); return g; });
      s.field = ys.map((y, i) => {
        const g = h.group();
        h.label(fields[i], 218, y - 20, { size: 27, weight: 700, color: C.navy, parent: g });
        h.label(kinds[i], 218, y + 24, { size: 25, color: C.grey, parent: g });
        return g;
      });
      const quotes = [['A reviewer says', '“This clause feels risky.”'], ['A specialist says', '“I know when to escalate.”'], ['A sales lead says', '“A good proposal sounds like us.”']];
      s.said = ys.map((y, i) => {
        const g = h.group();
        h.card(610, y, 480, 190, { parent: g, fill: C.tint1 });
        h.label(quotes[i][0], 610, y - 30, { size: 24, color: C.grey, parent: g });
        h.label(quotes[i][1], 610, y + 22, { size: i === 2 ? 25 : 28, parent: g });
        return g;
      });
      s.card = ys.map(y => h.card(1290, y, 700, 190, { stroke: C.blue, sw: 3 }));
      s.why = h.label('Reason for each', 1495, 308, { size: 26, weight: 700, color: C.grey });
      s.acc = ['Accept', 'Negotiate', 'Reject'].map((t, k) => tile(h, 1090, 325 + k * 55, 250, 46, t, { size: 26, fill: C.tint1, shadow: false }));
      s.bars = [342, 386].map(y => h.el('rect', { x: 1370, y: y - 6, width: 250, height: 12, rx: 6, fill: C.tint2 }));
      s.bar3 = h.el('rect', { x: 1370, y: 429, width: 250, height: 12, rx: 6, fill: C.tint2 });
      s.rej = ring(h, 1090, 435, 262, 54, h.g, C.red);
      s.unc = h.label('Uncapped liability', 1450, 420, { size: 27, weight: 700 });
      s.cost = h.label('Claim can exceed contract value', 1430, 456, { size: 23, color: C.grey });
      s.newc = tile(h, 1760, 260, 150, 56, 'New clause', { size: 22, fill: C.tint1 });
      s.c1 = tile(h, 1200, 610, 420, 80, 'Escalation conditions', { size: 30, fill: C.tint1, shadow: false });
      s.arrow = h.arrow(1425, 610, 1495, 610, { w: 8, color: C.blue });
      s.mg = tile(h, 1565, 610, 130, 80, 'Manager', { size: 23, fill: C.tint1, shadow: false });
      s.tk = tile(h, 1200, 670, 110, 40, 'Ticket', { size: 22, fill: C.navy, stroke: C.navy, color: C.white });
      s.few = [tile(h, 1110, 800, 280, 66, 'A few rules', { size: 27, fill: C.tint1, shadow: false }), tile(h, 1430, 800, 280, 66, 'Examples', { size: 27, fill: C.tint1, shadow: false })];
      s.st = tile(h, 1110, 800, 300, 66, 'Standard structure', { size: 27, fill: C.tint1, shadow: false });
      s.tone = tile(h, 1110, 885, 300, 66, 'Tone rules', { size: 27, fill: C.tint1, shadow: false });
      s.p1 = docCard(h, 1455, 800, 300, 66, 'Past proposal', { size: 25 });
      s.p2 = docCard(h, 1455, 885, 300, 66, 'Past proposal', { size: 25 });
      s.tok = [0, 1, 2].map(i => h.circle(850, ys[i], 20, { fill: C.navy }));
      s.col = h.group();
      h.person(1745, 560, 0.95, { color: C.navy, parent: s.col });
      h.label('New', 1745, 668, { size: 25, weight: 700, parent: s.col }); h.label('colleague', 1745, 698, { size: 25, weight: 700, parent: s.col });
      s.ok = h.badge(1745, 755, 'ok', 30);
      s.fold = folder(h, 1745, 610, 180, 150, 'Skill');
      s.lit = ys.map(y => ring(h, 1290, y, 716, 206));
      return s;
    },
    update(h, s) {
      h.set(s.h1, { o: h.seg(0, 0.2, 0.6) }); h.set(s.h2, { o: h.seg(0, 0.7, 0.6) });
      s.slots.forEach((g, i) => h.set(g, { o: h.seg(1, 0.2 + i * 0.3, 0.5) }));
      [2, 9, 12].forEach((ln, i) => ap(h, s.field[i], ln, 0.3, 0.55));
      ap(h, s.card[0], 3, 0, 0.55, { from: 1 });
      ap(h, s.why, 3, 0.5, 0.55);
      s.bars.concat(s.bar3).forEach((b, k) => h.set(b, { o: h.seg(3, 0.9 + k * 0.2, 0.5) * (k === 2 ? 1 - h.seg(7, 0, 0.3) : 1) }));
      s.bars.concat(s.bar3).forEach((b, k) => b.setAttribute('width', 250 * h.seg(3, 1.0 + k * 0.7, 0.65)));
      const nc = h.seg(4, 0.3, 1.2);
      h.set(s.newc, { x: -60 * nc, y: 120 * nc, o: h.seg(4, 0.1, 0.4) * (1 - h.seg(5, 0, 0.35)) });
      ap(h, s.said[0], 5, 0.2, 0.55);
      const tokAt = [[6, 0.1], [10, 1.4], [15, 0.4]];
      s.tok.forEach((t, i) => {
        const p = h.seg(tokAt[i][0], tokAt[i][1], 0.9);
        h.set(t, { x: 90 * p, o: h.seg(tokAt[i][0], tokAt[i][1], 0.2) * (1 - clamp((p - 0.8) / 0.2)) });
      });
      s.acc.forEach((t, k) => ap(h, t, 6, 0.6 + k * 0.45, 0.55));
      h.set(s.rej, { o: h.seg(7, 0.2, 0.5) * (1 - h.seg(9, 0, 0.4)) });
      ap(h, s.unc, 7, 0.8, 0.55);
      ap(h, s.cost, 8, 0.3, 0.55);
      ap(h, s.said[1], 10, 0.2, 0.55);
      ap(h, s.card[1], 10, 1.6, 0.55, { from: 1 });
      ap(h, s.c1, 10, 2.0, 0.55);
      ap(h, s.arrow, 11, 0, 0.5); ap(h, s.mg, 11, 0.2, 0.5);
      const tp = h.seg(11, 0.7, 1.0);
      h.set(s.tk, { x: 365 * tp, o: h.seg(11, 0.4, 0.4) });
      ap(h, s.card[2], 13, 0, 0.55, { from: 1 });
      s.few.forEach((t, k) => h.set(t, { o: h.seg(13, 0.5 + k * 0.6, 0.55) * (1 - h.seg(15, 0, 0.3)) }));
      ap(h, s.said[2], 14, 0.2, 0.55);
      ap(h, s.st, 15, 1.0, 0.55);
      ap(h, s.tone, 16, 0.1, 0.55);
      ap(h, s.p1, 16, 0.9, 0.55); ap(h, s.p2, 16, 1.4, 0.55);
      h.set(s.col, { o: h.seg(17, 0.3, 0.6) * (1 - h.seg(19, 0, 0.4)) });
      s.lit.forEach((r, i) => h.set(r, { o: h.seg(18, 0.2 + i * 0.6, 0.4) * (1 - h.seg(19, 0, 0.4)) }));
      h.set(s.ok, { o: h.seg(18, 2.0, 0.4) * (1 - h.seg(19, 0, 0.4)) });
      ap(h, s.fold, 19, 0.5, 0.6);
      s.field.forEach((f, i) => pulse(h, f, [2, 9, 12][i], 1.2, 0.05));
      s.acc.forEach((t, k) => pulse(h, t, 6, 1.9 + k * 0.45, 0.08, 0.8));
      pulse(h, s.acc[2], 7, 0.6, 0.12); pulse(h, s.unc, 7, 1.8); pulse(h, s.cost, 8, 1.4); pulse(h, s.said[1], 10, 0.9, 0.04);
      pulse(h, s.mg, 11, 1.9, 0.1); pulse(h, s.st, 15, 2.0, 0.05); pulse(h, s.tone, 16, 0.8, 0.05); pulse(h, s.p1, 16, 2.1, 0.05); pulse(h, s.p2, 16, 2.6, 0.05);
      s.card.forEach((c, i) => c.setAttribute('stroke-width', 3 + 5 * (h.seg(18, 0.2 + i * 0.6, 0.4) - h.seg(18, 1.4 + i * 0.6, 0.5))));
      pulse(h, s.ok, 18, 2.5, 0.2);
    }
  };

  /* ------------------------------------------------------------------ s07 comparison: GCS to Skill */
  SCENES.s07 = {
    build(h) {
      const s = {};
      s.left = h.group();
      h.card(380, 600, 500, 680, { parent: s.left, fill: C.tint1 });
      s.lh = h.label('Prompt', 380, 305, { size: 36, weight: 700, color: C.navy, parent: s.left });
      s.gcs = h.label('GCS', 380, 355, { size: 30, weight: 700, color: C.blue });
      const ys = [430, 620, 810], names = ['Goal', 'Context', 'Success'];
      s.rows = ys.map((y, i) => tile(h, 380, y, 380, 110, names[i], { size: 34 }));
      s.right = h.group();
      h.card(1400, 600, 800, 680, { parent: s.right });
      h.label('Skill', 1400, 305, { size: 36, weight: 700, color: C.navy, parent: s.right });
      const slotNames = ['Description', 'Instructions and reference files', 'Final checks'];
      s.places = ys.map((y, i) => { const g = h.group(); slot(h, 1400, y, 720, 160, g); return g; });
      s.pl = ys.map((y, i) => h.label(slotNames[i], 1400, y - 45, { size: 28, weight: 700, color: C.navy }));
      s.fly = ys.map((y, i) => tile(h, 690, y, 180, 70, names[i], { size: 28, fill: C.navy, stroke: C.navy, color: C.white }));
      s.purpose = tile(h, 1400, 445, 500, 66, 'Purpose of the Skill', { size: 26, fill: C.tint1, shadow: false });
      s.instr = tile(h, 1230, 635, 300, 66, 'Instructions', { size: 26, fill: C.tint1, shadow: false });
      s.refs = tile(h, 1570, 635, 300, 66, 'Reference files', { size: 26, fill: C.tint1, shadow: false });
      s.chk = tile(h, 1400, 825, 560, 66, 'Every result passes first', { size: 26, fill: C.tint1, shadow: false });
      s.bot = h.bot(830, 290, 0.8);
      s.ok = h.badge(890, 240, 'ok', 24);
      s.unused = h.label('Skill may go unused', 830, 370, { size: 26, weight: 700 });
      s.d1 = tile(h, 1400, 445, 680, 72, 'Drafts ticket replies, decides escalation', { size: 26, fill: C.tint1, shadow: false });
      s.d2 = tile(h, 1230, 635, 330, 72, ['Three conditions,', 'one exception'], { size: 24, fill: C.tint1, shadow: false, lh: 30 });
      s.d3 = docCard(h, 1570, 635, 320, 72, 'Refund policy', { size: 25 });
      s.d4 = tile(h, 1400, 804, 660, 46, 'Reply carries its ticket number', { size: 25, fill: C.tint1, shadow: false });
      s.d5 = tile(h, 1400, 854, 660, 46, 'Manager cases reach a manager', { size: 25, fill: C.tint1, shadow: false });
      s.who = pill(h, 830, 810, 320, 68, 'Who checks?', { size: 30 });
      s.lit = ring(h, 1400, 810, 740, 176);
      return s;
    },
    update(h, s) {
      ap(h, s.left, 0, 0.1, 0.6, { from: 1, dx: -30 });
      s.rows.forEach((r, i) => ap(h, r, 1, 0.2 + i * 0.8, 0.55));
      h.set(s.gcs, { o: h.seg(2, 0.3, 0.5) });
      ap(h, s.right, 2, 1.2, 0.6, { from: 1, dx: 30 });
      s.places.forEach((p, i) => h.set(p, { o: h.seg(2, 1.8 + i * 0.2, 0.5) }));
      const at = [3, 8, 9];
      s.fly.forEach((f, i) => {
        const p = h.seg(at[i], 0.4, 1.3);
        h.set(f, { x: (1400 - 690) * p, y: -45 * p, o: h.seg(at[i], 0.1, 0.3) * (1 - h.seg(at[i], 1.5, 0.3)) });
      });
      s.pl.forEach((l, i) => h.set(l, { o: h.seg(at[i], 1.6, 0.4) }));
      const d = h.seg(11, 0, 0.3);
      h.set(s.purpose, { o: h.seg(4, 0.3, 0.55) * (1 - h.seg(7, 0, 0.3) + h.seg(8, 0, 0.3)) * (1 - d) });
      h.set(s.bot, { o: h.seg(5, 0.1, 0.5) * (1 - h.seg(8, 0, 0.4)), x: 40 * h.seg(5, 0.6, 0.8) - 90 * h.seg(7, 0.9, 1.0) });
      h.set(s.ok, { o: h.seg(6, 0.8, 0.4) * (1 - h.seg(7, 0, 0.3)), x: 40 });
      h.set(s.unused, { o: h.seg(7, 1.2, 0.5) * (1 - h.seg(8, 0, 0.4)) });
      ap(h, s.instr, 8, 1.8, 0.5); ap(h, s.refs, 8, 2.2, 0.5);
      h.set(s.instr, { o: h.seg(8, 1.8, 0.5) * (1 - d) });
      h.set(s.refs, { o: h.seg(8, 2.2, 0.5) * (1 - d) });
      h.set(s.chk, { o: h.seg(10, 0.3, 0.55) * (1 - d) });
      ap(h, s.d1, 12, 0.2, 0.55);
      ap(h, s.d2, 13, 0.3, 0.55);
      ap(h, s.d3, 14, 0.3, 0.55, { dx: -30 });
      ap(h, s.d4, 15, 0.3, 0.55);
      ap(h, s.d5, 16, 0.3, 0.55);
      h.set(s.lit, { o: h.seg(17, 0.2, 0.5) });
      ap(h, s.who, 18, 0.3, 0.55, { dy: 20 });
      s.rows.forEach((t, i) => pulse(h, t, 1, 0.9 + i * 0.8, 0.06, 0.8));
      pulse(h, s.gcs, 2, 0.9, 0.2); pulse(h, s.purpose, 4, 1.0); pulse(h, s.bot, 6, 1.4, 0.1); pulse(h, s.instr, 8, 2.8); pulse(h, s.chk, 10, 1.2, 0.05);
      pulse(h, s.d1, 12, 1.4, 0.04); pulse(h, s.d2, 13, 1.4, 0.07); pulse(h, s.d3, 14, 1.4, 0.07); pulse(h, s.d4, 15, 1.4, 0.05); pulse(h, s.d5, 16, 1.4, 0.05);
      pulse(h, s.d4, 17, 0.3, 0.05); pulse(h, s.d5, 17, 1.0, 0.05); pulse(h, s.who, 18, 1.4, 0.08);
    }
  };

  /* ------------------------------------------------------------------ s08 number: who checks */
  SCENES.s08 = {
    build(h) {
      const s = {};
      s.note = mon(h, 'Note: the detection range comes from one 2026 preprint, so exact figures may change.');
      s.a = h.group();
      h.bot(300, 520, 1.4, { parent: s.a });
      h.label('Model', 300, 670, { size: 30, weight: 700, color: C.navy, parent: s.a });
      s.sheet = h.group(s.a);
      h.card(720, 520, 400, 340, { parent: s.sheet });
      h.label('Its own reasoning', 720, 390, { size: 28, weight: 700, parent: s.sheet });
      for (let k = 0; k < 4; k++) if (k !== 2) h.el('rect', { x: 570, y: 440 + k * 62, width: 300, height: 18, rx: 9, fill: C.tint2 }, s.sheet);
      s.self = h.badge(880, 660, 'warn', 32);
      s.paper = h.label('“The Self-Correction Illusion”, a 2026 preprint', 960, 232, { size: 30, weight: 700, color: C.navy });
      s.wrong = tile(h, 720, 573, 320, 52, 'Wrong claim', { size: 26, stroke: C.red, sw: 4, shadow: false });
      s.mag = h.group();
      h.circle(620, 440, 44, { parent: s.mag, fill: 'none', stroke: C.navy, sw: 10 });
      h.line('M652,472 L690,510', { parent: s.mag, color: C.navy, w: 12 });
      s.num = h.group();
      h.label('None to three quarters', 1380, 400, { size: 60, weight: 700, color: C.navy, parent: s.num });
      h.label('Share of planted errors caught', 1380, 475, { size: 30, color: C.grey, parent: s.num });
      h.el('rect', { x: 1050, y: 540, width: 660, height: 44, rx: 22, fill: C.tint1 }, s.num);
      s.bar = h.el('rect', { x: 1050, y: 540, width: 0, height: 44, rx: 22, fill: C.blue }, s.num);
      h.line('M1545,525 L1545,600', { parent: s.num, color: C.navy, w: 5 });
      s.lo = h.label('None', 1070, 625, { size: 26, parent: s.num });
      h.label('Three quarters', 1545, 625, { size: 26, parent: s.num });
      s.outl = h.label('Same claim from outside', 1380, 720, { size: 28, weight: 700 });
      s.outb = h.el('rect', { x: 1050, y: 760, width: 0, height: 44, rx: 22, fill: C.navy });
      s.more = h.label('Caught far more often', 1380, 850, { size: 28, color: C.grey });

      s.c = h.group();
      h.bot(300, 560, 1.4, { parent: s.c });
      h.label('Model', 300, 710, { size: 30, weight: 700, color: C.navy, parent: s.c });
      h.line('M560,230 L560,940', { parent: s.c, color: C.tint3, w: 5 });
      s.outlab = h.label('Outside the model', 960, 235, { size: 30, weight: 700, color: C.navy, parent: s.c });
      s.scr = h.group(s.c);
      h.card(1240, 400, 900, 230, { parent: s.scr });
      h.label('Script', 900, 345, { size: 34, weight: 700, color: C.navy, anchor: 'start', parent: s.scr });
      s.c1 = tile(h, 1120, 440, 420, 72, 'Ticket number present', { size: 26, fill: C.tint1, shadow: false });
      s.c2 = tile(h, 1510, 440, 310, 72, 'Amount over limit', { size: 26, fill: C.tint1, shadow: false });
      s.k1 = h.badge(1320, 395, 'ok', 24); s.k2 = h.badge(1655, 395, 'ok', 24);
      s.per = h.group(s.c);
      h.card(1240, 750, 900, 260, { parent: s.per });
      h.person(940, 750, 1.0, { color: C.navy, parent: s.per });
      h.label('Person', 940, 858, { size: 28, weight: 700, parent: s.per });
      s.angry = tile(h, 1360, 710, 420, 72, 'Angry message', { size: 28, fill: C.tint1, shadow: false });
      s.legal = tile(h, 1360, 805, 420, 72, 'Legal threat?', { size: 28, stroke: C.yellow, sw: 4, shadow: false });
      s.rep = tile(h, 420, 420, 170, 70, 'Reply', { size: 28, fill: C.navy, stroke: C.navy, color: C.white });
      return s;
    },
    update(h, s) {
      ap(h, s.note, 0, 0, 0.6, { from: 1 });
      h.set(s.note, { o: h.seg(0, 0, 0.6), s: 1 + 0.03 * (h.seg(10, 0.3, 0.5) - h.seg(10, 1.5, 0.5)) });
      phase(h, s.a, null, 12);
      const off = 1 - h.seg(12, 0, 0.38);
      ap(h, s.sheet, 0, 0.6, 0.6);
      const sp = h.seg(1, 0.8, 0.5);
      h.set(s.self, { o: sp * (1 - h.seg(2, 0, 0.4)), s: 0.6 + 0.4 * sp });
      h.set(s.paper, { o: h.seg(2, 0.2, 0.6) * off });
      const w = h.seg(3, 0.4, 0.9), out = h.seg(7, 0.5, 1.2), back = h.seg(9, 0.3, 1.0);
      h.set(s.wrong, { y: -120 * (1 - w) + 190 * (out - back), x: 0, o: h.seg(3, 0.4, 0.5) * off });
      const m = h.seg(4, 0.2, 1.6);
      h.set(s.mag, { y: 150 * m, x: 160 * Math.sin(m * Math.PI), o: h.seg(4, 0, 0.3) * (1 - h.seg(7, 0, 0.3)) });
      h.set(s.num, { o: h.seg(5, 0.2, 0.6) * off });
      s.bar.setAttribute('width', 495 * h.seg(6, 0.2, 1.5));
      h.set(s.outl, { o: h.seg(7, 0.8, 0.5) * off });
      s.outb.setAttribute('width', 600 * h.seg(8, 0.3, 1.4));
      h.set(s.outb, { o: h.seg(8, 0.2, 0.3) * off });
      h.set(s.more, { o: h.seg(8, 1.2, 0.5) * off });

      phase(h, s.c, 12, null);
      ap(h, s.scr, 12, 0.8, 0.6, { from: 1, dx: 30 });
      ap(h, s.per, 12, 1.4, 0.6, { from: 1, dx: 30 });
      const a = h.seg(13, 0.3, 1.1), b = h.seg(16, 0.3, 1.1), back2 = h.seg(16, 0, 0.3);
      h.set(s.rep, { x: 280 * a * (1 - back2) + 320 * b, y: -0 * a + 330 * b, o: h.seg(13, 0, 0.3) * (1 - h.seg(16, 1.3, 0.3)) });
      ap(h, s.c1, 14, 0.2, 0.55); ap(h, s.k1, 14, 1.3, 0.4, { from: 0.5 });
      ap(h, s.c2, 15, 0.2, 0.55); ap(h, s.k2, 15, 1.3, 0.4, { from: 0.5 });
      ap(h, s.angry, 17, 0.2, 0.55);
      ap(h, s.legal, 17, 1.4, 0.55);
      s.bar.setAttribute('height', 44 + 12 * (h.seg(10, 0.3, 0.6) - h.seg(10, 1.3, 0.6)));
      pulse(h, s.sheet, 9, 1.4, 0.03); pulse(h, s.sheet, 2, 1.8, 0.05); pulse(h, s.note, 11, 0.3, 0.03); pulse(h, s.scr, 12, 2.0, 0.03); pulse(h, s.legal, 17, 2.4, 0.07);
    }
  };

  /* ------------------------------------------------------------------ s09 process: when to package */
  SCENES.s09 = {
    build(h) {
      const s = {};
      const xs = [340, 960, 1580], names = ['Task repeats', 'Few people know', 'Mistakes cost'];
      s.eff = ['Interviews', 'Rules', 'Outside checks'].map((t, i) => tile(h, xs[i], 640, 360, 90, t, { size: 30, fill: C.tint1 }));
      s.off = xs.map((x, i) => {
        const g = h.group();
        h.circle(x, 300, 52, { parent: g, fill: C.white, stroke: C.tint3, sw: 6 });
        h.label(String(i + 1), x, 301, { size: 36, weight: 700, color: C.tint3, parent: g });
        return g;
      });
      s.on = xs.map((x, i) => {
        const g = h.group();
        h.circle(x, 300, 52, { parent: g, fill: C.navy });
        h.label(String(i + 1), x, 301, { size: 36, weight: 700, color: C.white, parent: g });
        return g;
      });
      s.lab = xs.map((x, i) => h.label(names[i], x, 390, { size: 34, weight: 700, color: C.navy }));
      s.a = h.group();
      s.once = tile(h, 340, 500, 300, 74, 'Written once', { parent: s.a, size: 27 });
      s.cl = h.label('Cost per use', 340, 590, { size: 26, color: C.grey, parent: s.a });
      s.cb = h.el('rect', { x: 180, y: 620, width: 320, height: 36, rx: 18, fill: C.blue }, s.a);
      s.ex = h.person(960, 520, 0.8, { color: C.navy, parent: s.a });
      s.team = [830, 960, 1090].map(x => h.person(x, 680, 0.55, { parent: s.a }));
      s.judg = h.circle(960, 520, 18, { parent: s.a, fill: C.blue, stroke: C.white, sw: 4 });
      s.risk = h.group(s.a);
      h.card(1580, 560, 340, 180, { parent: s.risk });
      h.label('Costly mistake', 1580, 590, { size: 28, parent: s.risk });
      const wb = h.badge(1580, 525, 'warn', 30); s.risk.appendChild(wb);
      s.b = h.group();
      s.f1 = tile(h, 340, 560, 420, 96, 'Tickets every day', { parent: s.b, size: 30, fill: C.tint1 });
      s.f2 = tile(h, 960, 560, 420, 96, 'Two specialists', { parent: s.b, size: 30, fill: C.tint1 });
      s.f3 = tile(h, 1580, 560, 420, 96, 'Missed legal complaint', { parent: s.b, size: 29, fill: C.tint1 });
      s.day = [0, 1, 2].map(() => h.circle(180, 650, 14, { fill: C.blue }));
      s.links = xs.map(x => h.dotted(`M${x},690 C${x},770 960,720 960,780`, { color: C.blue, w: 6 }));
      s.pkg = pill(h, 960, 830, 440, 80, 'Worth packaging', { size: 34 });
      s.one = tile(h, 340, 900, 440, 80, 'One-time summary', { size: 28, fill: C.white });
      s.single = tile(h, 1010, 930, 360, 70, 'Single prompt', { size: 28, fill: C.tint1 });
      s.arr = h.arrow(580, 910, 800, 925, { w: 8, color: C.blue });
      s.free = pill(h, 1580, 830, 380, 72, 'How much freedom?', { size: 28, fill: C.blue });
      s.support = h.label('Support desk', 960, 225, { size: 30, color: C.grey });
      return s;
    },
    update(h, s) {
      s.eff.forEach((e, i) => h.set(e, { o: h.seg(0, 0.2 + i * 0.7, 0.55) * (1 - h.seg(2, 0, 0.35)) }));
      const at = [2, 5, 8];
      s.off.forEach((o, i) => h.set(o, { o: h.seg(1, 0.2 + i * 0.3, 0.5) * (1 - h.seg(at[i], 0.3, 0.4)) }));
      s.on.forEach((o, i) => { const p = h.seg(at[i], 0.75, 0.45); h.set(o, { o: p, s: 0.8 + 0.2 * p }); });
      s.lab.forEach((l, i) => ap(h, l, at[i], 0.4, 0.55));
      h.set(s.a, { o: 1 - h.seg(11, 0, 0.4) });
      ap(h, s.once, 3, 0.2, 0.55);
      h.set(s.cl, { o: h.seg(4, 0, 0.5) }); h.set(s.cb, { o: h.seg(4, 0, 0.5) });
      s.cb.setAttribute('width', 320 - 240 * h.seg(4, 0.7, 1.8));
      ap(h, s.ex, 5, 0.6, 0.55);
      h.set(s.ex, { o: h.seg(5, 0.6, 0.55) * (1 - 0.75 * h.seg(7, 0.6, 0.8)) });
      s.team.forEach((t, i) => ap(h, t, 5, 1.2 + i * 0.2, 0.5));
      const j = h.seg(6, 0.4, 1.3);
      h.set(s.judg, { y: 140 * j, o: h.seg(6, 0, 0.4) });
      ap(h, s.risk, 8, 0.8, 0.6);
      s.links.forEach((l, i) => h.set(l, { o: h.seg(9, 0.3 + i * 0.25, 0.5) }));
      const pk = h.seg(9, 1.0, 0.6);
      h.set(s.pkg, { o: pk * (1 - 0.55 * (h.seg(10, 0.2, 0.5) - h.seg(11, 0, 0.5))), s: 0.9 + 0.1 * pk + 0.05 * (h.seg(16, 0.3, 0.5) - h.seg(16, 1.3, 0.5)) });
      h.set(s.b, { o: h.seg(11, 0.45, 0.4) });
      h.set(s.support, { o: h.seg(11, 0.3, 0.5) });
      ap(h, s.f1, 12, 0.1, 0.55); ap(h, s.f2, 12, 1.6, 0.55); ap(h, s.f3, 13, 0.3, 0.55);
      const out = 1 - h.seg(16, 0, 0.4);
      h.set(s.one, { o: h.seg(14, 0.2, 0.55) * out });
      h.set(s.arr, { o: h.seg(15, 0.1, 0.4) * out });
      h.set(s.single, { o: h.seg(15, 0.5, 0.5) * out });
      ap(h, s.free, 17, 0.4, 0.6, { dx: -40 });
      s.day.forEach((d, k) => {
        const q = h.seg(12, 0.4 + k * 0.45, 0.9);
        h.set(d, { x: 320 * q, o: q > 0.01 && q < 0.99 ? 1 : 0 });
      });
      pulse(h, s.once, 3, 1.0, 0.05); s.team.forEach((t, i) => pulse(h, t, 6, 1.9, 0.15, 0.8));
      pulse(h, s.on[1], 7, 0.4, 0.1); pulse(h, s.judg, 7, 1.2, 0.5); pulse(h, s.risk, 8, 1.8, 0.05); pulse(h, s.f2, 12, 2.4, 0.05); pulse(h, s.f3, 13, 1.2, 0.05);
      pulse(h, s.single, 15, 1.4, 0.06);
    }
  };

  /* ------------------------------------------------------------------ s10 process: room to decide */
  SCENES.s10 = {
    build(h) {
      const s = {};
      s.a = h.group();
      s.al = h.label('Full procedure', 960, 330, { size: 34, weight: 700, color: C.navy, parent: s.a });
      s.steps = [];
      for (let k = 0; k < 9; k++) {
        const x = 180 + k * 195;
        const g = h.group(s.a);
        h.card(x, 540, 130, 110, { r: 16, parent: g });
        h.el('rect', { x: x - 40, y: 520, width: 80, height: 12, rx: 6, fill: C.tint3 }, g);
        h.el('rect', { x: x - 40, y: 550, width: 55, height: 12, rx: 6, fill: C.tint2 }, g);
        if (k) h.line(`M${x - 122},540 L${x - 72},540`, { parent: g, color: C.tint3, w: 8 });
        s.steps.push(g);
      }
      s.case = tile(h, 180, 700, 150, 70, 'Case', { parent: s.a, size: 28, fill: C.navy, stroke: C.navy, color: C.white });
      s.nom = h.group(s.a);
      h.label('No step matches', 960, 800, { size: 32, weight: 700, parent: s.nom });
      const nb = h.badge(1090, 700, 'warn', 34); s.nom.appendChild(nb);

      s.r = h.group();
      const P = ['M230,560 C450,330 600,330 760,560 C920,330 1140,330 1300,560 C1420,370 1500,420 1560,560',
        'M230,560 L760,560 L1300,560 L1560,560',
        'M230,560 C450,790 600,790 760,560 C920,790 1140,790 1300,560 C1420,750 1500,700 1560,560'];
      s.paths = P.map(d => h.dotted(d, { parent: s.r, color: C.blue, w: 7 }));
      h.circle(1700, 560, 62, { parent: s.r, fill: C.navy });
      h.label('Goal', 1700, 560, { size: 28, weight: 700, color: C.white, parent: s.r });
      s.gates = [760, 1300].map(x => {
        const g = h.group(s.r);
        h.el('rect', { x: x - 14, y: 450, width: 28, height: 220, rx: 14, fill: C.navy }, g);
        return g;
      });
      s.glab = h.label('Fixed steps', 1030, 245, { size: 30, weight: 700, color: C.navy, parent: s.r });
      s.room = h.label('Room to decide', 1030, 865, { size: 30, color: C.grey, parent: s.r });
      s.n1 = h.label('Compare three conditions', 760, 812, { size: 28, weight: 700, parent: s.r });
      s.n2 = h.label('Outside check', 1300, 812, { size: 28, weight: 700, parent: s.r });
      s.ch = [['Which question first', 430], ['When to open policy', 1030], ['How to word reply', 1520]].map(c => pill(h, c[1], 930, 390, 60, c[0], { parent: s.r, fill: C.tint1, color: C.navy, size: 25 }));
      s.tk = tile(h, 230, 560, 130, 66, 'Ticket', { parent: s.r, size: 26, fill: C.white, stroke: C.blue, sw: 4 });
      s.tk2 = tile(h, 230, 560, 130, 66, 'Ticket', { parent: s.r, size: 26, fill: C.white, stroke: C.blue, sw: 4 });

      s.c = h.group();
      h.label('Cost of a wrong step', 960, 250, { size: 36, weight: 700, color: C.navy, parent: s.c });
      h.arrow(420, 320, 1500, 320, { parent: s.c, w: 10, color: C.tint3 });
      h.label('Low', 330, 320, { size: 30, parent: s.c });
      h.label('High', 1590, 320, { size: 30, parent: s.c });
      s.low = h.group(s.c);
      h.card(520, 640, 760, 460, { parent: s.low });
      h.label('Several valid routes', 520, 470, { size: 30, weight: 700, parent: s.low });
      s.lp = ['M220,660 C380,540 620,540 800,660', 'M220,660 L800,660', 'M220,660 C380,780 620,780 800,660'].map(d => h.dotted(d, { parent: s.low, color: C.blue, w: 7 }));
      h.circle(820, 660, 40, { parent: s.low, fill: C.navy });
      h.label('Goal', 820, 730, { size: 26, parent: s.low });
      s.req = h.circle(220, 660, 24, { parent: s.low, fill: C.blue });
      s.high = h.group(s.c);
      h.card(1400, 640, 760, 460, { parent: s.high });
      h.label('Fragile or costly step', 1400, 470, { size: 30, weight: 700, parent: s.high });
      s.exact = tile(h, 1400, 590, 460, 90, 'Exact instruction', { parent: s.high, size: 30, fill: C.tint1, shadow: false });
      s.sa = h.arrow(1400, 650, 1400, 720, { parent: s.high, w: 8, color: C.blue });
      s.scr = tile(h, 1400, 775, 300, 80, 'Script', { parent: s.high, size: 30, fill: C.navy, stroke: C.navy, color: C.white });
      return s;
    },
    update(h, s) {
      const oa = (1 - h.seg(2, 0, 0.38)) + h.seg(4, 0.4, 0.5) * (1 - h.seg(6, 0, 0.38));
      h.set(s.a, { o: oa });
      h.set(s.al, { o: h.seg(0, 0.2, 0.6) });
      s.steps.forEach((g, k) => ap(h, g, k < 5 ? 0 : 1, (k < 5 ? 0.6 + k * 0.45 : 0.1 + (k - 5) * 0.35), 0.5));
      const c = h.seg(4, 1.0, 1.4), c2 = h.seg(5, 0.2, 1.0);
      h.set(s.case, { x: 585 * c + 195 * c2, o: h.seg(4, 0.6, 0.5) });
      ap(h, s.nom, 5, 1.3, 0.55);
      const rv = h.seg(2, 0.4, 0.5) * (1 - h.seg(4, 0, 0.38)) + h.seg(11, 0.4, 0.5);
      h.set(s.r, { o: rv });
      s.paths.forEach((p, k) => h.set(p, { o: h.seg(2, 0.6 + k * 0.5, 0.5) }));
      s.gates.forEach((g, k) => {
        const p = h.seg(3, 0.5 + k * 0.6, 0.55);
        const on = (h.seg(13, 0.3 + k * 0.5, 0.4) - h.seg(14, 0, 0.4)) + (k === 0 ? h.seg(15, 0.8, 0.4) : h.seg(16, 0.8, 0.4));
        h.set(g, { o: p, s: 1 + 0.1 * clamp(on) });
      });
      h.set(s.glab, { o: h.seg(3, 1.0, 0.5) });
      h.set(s.room, { o: h.seg(2, 1.5, 0.5) * (1 - h.seg(11, 0, 0.3)) });
      h.set(s.n1, { o: h.seg(15, 0.2, 0.5) }); h.set(s.n2, { o: h.seg(16, 0.2, 0.5) });
      h.set(s.ch[0], { o: h.seg(11, 1.4, 0.5) });
      h.set(s.ch[1], { o: h.seg(12, 0.2, 0.5) });
      h.set(s.ch[2], { o: h.seg(12, 1.6, 0.5) });
      const a = h.seg(11, 1.0, 1.2) * 0.22 + h.seg(12, 0.6, 2.2) * 0.78;
      const pa = h.along(s.paths[0], a);
      h.set(s.tk, { x: pa.x - 230, y: pa.y - 560, o: h.seg(11, 0.6, 0.5) * (1 - h.seg(14, 0, 0.35)) });
      const b = h.seg(14, 0.6, 0.8) * 0.18 + h.seg(15, 0.3, 1.4) * 0.3 + h.seg(16, 0.3, 1.8) * 0.52;
      const pb = h.along(s.paths[2], b);
      h.set(s.tk2, { x: pb.x - 230, y: pb.y - 560, o: h.seg(14, 0.3, 0.4) * (1 - clamp((b - 0.9) / 0.1)) });

      phase(h, s.c, 6, 11);
      ap(h, s.low, 7, 0.1, 0.6, { from: 1, dy: 20 });
      s.lp.forEach((p, k) => h.set(p, { o: h.seg(7, 0.6 + k * 0.3, 0.5) }));
      const q = h.seg(8, 0.5, 1.6), qp = h.along(s.lp[0], q);
      h.set(s.req, { x: qp.x - 220, y: qp.y - 660, o: h.seg(8, 0.2, 0.4) });
      ap(h, s.high, 9, 0.1, 0.6, { from: 1, dy: 20 });
      ap(h, s.exact, 9, 1.8, 0.55);
      ap(h, s.sa, 10, 0.1, 0.5); ap(h, s.scr, 10, 0.5, 0.6, { dy: -30 });
      pulse(h, s.al, 1, 2.2); pulse(h, s.glab, 3, 2.0); pulse(h, s.nom, 5, 2.2, 0.05); pulse(h, s.low, 7, 1.8, 0.03); pulse(h, s.exact, 9, 2.8, 0.05);
      pulse(h, s.scr, 10, 1.6, 0.08); pulse(h, s.n2, 16, 2.0);
    }
  };

  /* ------------------------------------------------------------------ s11 summary */
  SCENES.s11 = {
    build(h) {
      const s = {};
      const pts = ['Small context, chosen', 'Conflicts stay out', 'Cases reveal judgment', 'Checks come from outside', 'Fix only essential steps'];
      s.rows = pts.map((t, i) => {
        const g = h.group(), y = 290 + i * 145;
        h.card(640, y, 900, 108, { parent: g });
        h.circle(260, y, 30, { parent: g, fill: C.navy });
        h.label(String(i + 1), 260, y + 1, { size: 28, weight: 700, color: C.white, parent: g });
        h.label(t, 320, y, { size: 36, anchor: 'start', parent: g });
        return g;
      });
      s.lit = pts.map((t, i) => ring(h, 640, 290 + i * 145, 914, 122));
      s.tk = tile(h, 1500, 360, 320, 100, 'Support ticket', { size: 32, fill: C.tint1 });
      s.ok = h.badge(1665, 310, 'ok', 30);
      s.ex = h.group();
      h.person(1310, 580, 0.95, { color: C.navy, parent: s.ex });
      h.label('Expert', 1310, 690, { size: 28, weight: 700, parent: s.ex });
      s.written = slot(h, 1620, 580, 300, 100);
      s.cue = tile(h, 1500, 360, 220, 76, 'Cue', { size: 32, fill: C.navy, stroke: C.navy, color: C.white });
      s.fold = folder(h, 1500, 840, 250, 160, 'Skill');
      s.copies = [0, 1].map(k => folder(h, 1500, 840, 160, 110, ''));
      return s;
    },
    update(h, s) {
      const at = [0, 2, 3, 6, 10];
      s.rows.forEach((r, i) => ap(h, r, at[i], 0.2, 0.6, { from: 1, dx: -40 }));
      s.lit.forEach((r, i) => h.set(r, { o: h.seg(14, 0.3 + i * 0.2, 0.4) }));
      ap(h, s.tk, 0, 0.8, 0.6);
      h.set(s.tk, { o: h.seg(0, 0.8, 0.6), s: 1 + 0.06 * (h.seg(4, 0.2, 0.4) - h.seg(4, 1.0, 0.4)) });
      ap(h, s.ok, 7, 0.6, 0.45, { from: 0.5 });
      ap(h, s.ex, 11, 0.4, 0.6);
      h.set(s.written, { o: h.seg(12, 0, 0.5) });
      const p = h.seg(12, 0.6, 1.1), intro = h.seg(5, 0.5, 0.5), q = h.seg(11, 0.1, 0.8);
      h.set(s.cue, { x: -190 * q + 310 * p, y: 100 * intro * (1 - q) + 420 * q - 200 * p, o: intro });
      h.set(s.ok, { o: h.seg(7, 0.6, 0.45) });
      ap(h, s.fold, 13, 0.1, 0.6);
      s.copies.forEach((c, k) => {
        const m = h.seg(13, 1.2 + k * 0.3, 1.0);
        h.set(c, { x: (k ? 250 : -250) * m, y: 20 * m, o: Math.min(1, m * 4) });
      });
      pulse(h, s.tk, 2, 1.2); pulse(h, s.rows[1], 2, 1.4, 0.03); pulse(h, s.rows[2], 4, 1.0, 0.03);
      pulse(h, s.rows[3], 7, 1.8, 0.03); pulse(h, s.rows[0], 8, 0.4, 0.03); pulse(h, s.tk, 8, 1.6); pulse(h, s.rows[1], 9, 0.4, 0.03);
      pulse(h, s.rows[2], 9, 1.6, 0.03); pulse(h, s.rows[4], 10, 1.6, 0.03); pulse(h, s.cue, 12, 2.2, 0.12);
    }
  };
})();
