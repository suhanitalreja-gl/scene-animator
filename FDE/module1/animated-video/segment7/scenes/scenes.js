/* scenes.js for Prompting, Discovery and Evaluations: Discovery as Meta-Prompting
 * One SCENES.<id> per scene in script.json. SCENES.intro and SCENES.outro are generated (intro_outro.js).
 * Line indexes in h.seg are 0-based.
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
      size: o.size || 28, weight: 700, shadow: o.shadow, parent: o.parent
    });
  }
  const soft = (h, cx, cy, w, hh, s, o = {}) => pill(h, cx, cy, w, hh, s, Object.assign({ fill: C.tint1, stroke: C.tint3, color: C.navy, shadow: false }, o));
  const warn = (h, cx, cy, w, hh, s, o = {}) => pill(h, cx, cy, w, hh, s, Object.assign({ fill: C.yellow, color: C.ink, shadow: false }, o));
  const name = (h, s, x, y, o = {}) => h.label(s, x, y, Object.assign({ size: 30, weight: 700, color: C.navy }, o));
  const small = (h, s, x, y, o = {}) => h.label(s, x, y, Object.assign({ size: 26, weight: 600, color: C.grey }, o));
  function bubble(h, cx, cy, w, hh, lines, o = {}) {
    const g = h.group(o.parent);
    h.el('path', { d: `M${cx - 60},${cy + hh / 2 - 4} L${cx - 90},${cy + hh / 2 + 36} L${cx - 10},${cy + hh / 2 - 4} Z`, fill: C.white, stroke: C.tint3, 'stroke-width': 3 }, g);
    tile(h, cx, cy, w, hh, lines, Object.assign({ stroke: C.tint3, sw: 3, r: 30, parent: g }, o, { parent: g }));
    return g;
  }
  function into(parent, el) { parent.appendChild(el); return el; }
  function ap(h, el, i, off, d, o = {}) {
    const p = h.seg(i, off, d === undefined ? 0.55 : d, 'out');
    const f = o.from === undefined ? 0.92 : o.from;
    h.set(el, { o: p * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p), y: (o.dy || 0) * (1 - p) });
    return p;
  }
  const fade = (h, el, i, off, d) => h.set(el, { o: h.seg(i, off || 0, d || 0.55) });
  /* phase group k is visible from line starts[k] until line starts[k+1] */
  function phases(h, groups, starts) {
    groups.forEach((g, k) => {
      const inn = k === 0 ? 1 : h.seg(starts[k], 0.5, 0.55);
      const out = k + 1 < starts.length ? 1 - h.seg(starts[k + 1], 0, 0.45) : 1;
      h.set(g, { o: inn * out });
    });
  }
  const caption = (h, s) => h.label(s, 960, 1002, { size: 22, weight: 600, color: C.grey });

  /* ------------------------------------------------------------------ 1. cover */
  SCENES.s01 = {
    build(h) {
      const s = { A: h.group(), B: h.group(), D: h.group() };
      const A = s.A;
      s.bub = bubble(h, 420, 480, 420, 130, 'It’s too slow.', { size: 40, weight: 700, color: C.navy, parent: A });
      s.sym = warn(h, 420, 660, 230, 62, 'Symptom', { parent: A });
      s.cause = warn(h, 420, 660, 440, 62, 'Treated as the cause', { parent: A });
      const names = ['Models', 'Platforms', 'Vendors'], Y = [300, 500, 700];
      s.links = Y.map(y => h.dotted(`M650,480 C850,480 950,${y} 1150,${y}`, { parent: A, w: 7 }));
      s.tools = names.map((t, i) => tile(h, 1360, Y[i], 380, 130, t, { size: 38, weight: 700, color: C.navy, parent: A }));

      const B = s.B;
      s.sol = tile(h, 430, 430, 460, 170, 'Solution', { size: 40, weight: 700, color: C.navy, parent: B });
      s.arrow = h.arrow(690, 430, 1150, 430, { w: 12, parent: B });
      s.wrong = tile(h, 1400, 430, 460, 170, 'Wrong cause', { size: 40, weight: 700, color: C.navy, parent: B, stroke: C.yellow, sw: 6 });
      s.eng = h.group(B);
      into(s.eng, h.badge(626, 362, 'ok', 30));
      h.label('Well engineered', 430, 560, { size: 30, weight: 700, color: C.navy, parent: s.eng });
      s.delay = h.group(B);
      name(h, 'Delay', 260, 760, { parent: s.delay, anchor: 'end', size: 36 });
      h.el('rect', { x: 290, y: 730, width: 1340, height: 60, rx: 30, fill: C.tint2 }, s.delay);
      s.delayFill = h.el('rect', { x: 290, y: 730, width: 1340, height: 60, rx: 30, fill: C.blue }, s.delay);
      s.stays = small(h, 'The delay stays in place', 960, 850, { parent: B, size: 34, color: C.navy, weight: 700 });

      const D = s.D;
      s.disc = pill(h, 800, 320, 420, 100, 'Discovery', { size: 46, parent: D });
      s.dlink = h.dotted('M1020,320 L1190,320', { parent: D, w: 7 });
      s.bot = h.bot(1290, 325, 1.0, { parent: D });
      s.botLab = name(h, 'Language model', 1480, 320, { parent: D, size: 28 });
      s.bub2 = bubble(h, 310, 620, 340, 120, 'It’s too slow.', { size: 34, weight: 700, color: C.navy, parent: D });
      s.path = h.dotted('M500,620 L780,660', { parent: D, w: 8 });
      s.doc = h.group(D);
      h.doc(960, 670, 300, 240, { parent: s.doc });
      h.circle(1095, 570, 40, { fill: C.navy, parent: s.doc });
      h.label('?', 1095, 572, { size: 46, weight: 700, color: C.white, parent: s.doc });
      name(h, 'Cause', 960, 840, { parent: s.doc, size: 36 });
      s.toP = h.arrow(1150, 670, 1390, 670, { w: 12, parent: D });
      s.prompt = h.group(D);
      h.doc(1550, 670, 260, 200, { parent: s.prompt, accent: C.navy });
      name(h, 'Prompt', 1550, 840, { parent: s.prompt, size: 36 });
      return s;
    },
    update(h, s) {
      phases(h, [s.A, s.B, s.D], [0, 5, 7]);
      ap(h, s.bub, 0, 0, 0.6, { dy: 20 });
      ap(h, s.links[0], 1, 0.3, 0.5, { from: 1 }); ap(h, s.tools[0], 1, 0.6, 0.55, { dx: -30 });
      [1, 2].forEach((k, i) => { ap(h, s.links[k], 2, i * 0.4, 0.5, { from: 1 }); ap(h, s.tools[k], 2, 0.2 + i * 0.4, 0.55, { dx: -30 }); });
      const swap = h.seg(4, 0, 0.3);
      const p = h.seg(3, 0.1, 0.55);
      h.set(s.sym, { o: p * (1 - swap) });
      h.set(s.cause, { o: h.seg(4, 0.35, 0.55) });
      s.links.forEach((l, k) => { l.setAttribute('stroke', h.seg(4, 0.5, 0.2) > 0.5 ? C.blue : C.tint3); });
      ap(h, s.sol, 5, 0.6, 0.55, { dx: -30 });
      ap(h, s.arrow, 5, 1.0, 0.5, { from: 1, dx: -40 });
      ap(h, s.wrong, 5, 1.4, 0.55);
      ap(h, s.delay, 5, 1.9, 0.55, { from: 1 });
      ap(h, s.eng, 6, 0.1, 0.55, { from: 1 });
      ap(h, s.stays, 6, 0.9, 0.55, { from: 1 });
      ap(h, s.disc, 7, 0.6, 0.6, { from: 0.8 });
      ap(h, s.dlink, 8, 0.1, 0.5, { from: 1 }); ap(h, s.bot, 8, 0.3, 0.55, { dx: 30 }); ap(h, s.botLab, 8, 0.7, 0.5);
      ap(h, s.bub2, 9, 0.1, 0.55); ap(h, s.path, 9, 0.6, 0.55, { from: 1 }); ap(h, s.doc, 9, 0.9, 0.6);
      ap(h, s.toP, 10, 0.9, 0.5, { from: 1, dx: -30 }); ap(h, s.prompt, 10, 1.3, 0.6);
    }
  };

  /* ------------------------------------------------------------------ 2. agenda */
  SCENES.s02 = {
    build(h) {
      const s = {};
      const Y = [260, 460, 590, 720, 850];
      s.Q = h.group();
      s.ques = tile(h, 960, 340, 760, 110, 'What is causing the problem?', { size: 38, weight: 700, color: C.navy, parent: s.Q, stroke: C.blue, sw: 4 });
      s.blocks = [0, 1, 2, 3, 4].map(i => tile(h, 320 + 320 * i, 620, 220, 130, 'Piece ' + (i + 1), { size: 34, weight: 700, color: C.navy, parent: s.Q, fill: C.tint1 }));
      s.feeds = [0, 1, 2, 3].map(i => h.arrow(434 + 320 * i, 620, 526 + 320 * i, 620, { w: 10, parent: s.Q, color: C.blue }));
      s.feedLab = small(h, 'Each one supplies input to the next', 960, 760, { parent: s.Q, size: 32, color: C.navy });
      s.path = [0, 1, 2, 3].map(i => h.dotted(`M250,${Y[i] + 44} L250,${Y[i + 1] - 44}`, { w: 7 }));
      s.nums = Y.map((y, i) => {
        const g = h.group();
        h.circle(250, y, 38, { fill: C.navy, parent: g });
        h.label(String(i + 1), 250, y + 1, { size: 34, weight: 700, color: C.white, parent: g });
        return g;
      });
      s.rings = Y.map(y => h.circle(250, y, 50, { fill: 'none', stroke: C.blue, sw: 5 }));
      const T = ['Define the terms this video uses', 'Separate a client’s symptom from competing causes',
        'Structure interview questions by stakeholder and evidence', 'Map the answers to Goal, Context and Success',
        'Use a model to draft questions, find gaps'];
      s.txt = T.map((t, i) => h.label(t, 330, Y[i], { anchor: 'start', size: 36, weight: 700, color: C.ink }));
      const terms = [['Discovery', 220], ['Symptom', 200], ['Root cause', 220], ['Five Whys', 210], ['KPI', 120], ['Meta-prompting', 280]];
      let x = 330;
      s.pills = terms.map(([t, w]) => { const g = soft(h, x + w / 2, 350, w, 58, t, { size: 26 }); x += w + 20; return g; });
      return s;
    },
    update(h, s) {
      h.set(s.Q, { o: 1 - h.seg(2, 0, 0.45) });
      ap(h, s.ques, 0, 0, 0.55);
      s.blocks.forEach((b, i) => ap(h, b, 0, 0.6 + 0.25 * i, 0.5));
      s.feeds.forEach((a, i) => ap(h, a, 1, 0.1 + 0.4 * i, 0.45, { from: 1, dx: -16 }));
      ap(h, s.feedLab, 1, 1.6, 0.55, { from: 1 });
      const at = [2, 4, 6, 8, 9];
      s.nums.forEach((n, i) => ap(h, n, at[i], i ? 0 : 0.5, 0.55));
      s.path.forEach((p, i) => ap(h, p, at[i + 1], 0, 0.5, { from: 1 }));
      s.txt.forEach((t, i) => ap(h, t, at[i], 0.1, 0.55, { from: 1, dx: -24 }));
      const P = [[2, 0.6], [2, 1.2], [2, 1.8], [2, 2.6], [3, 0.6], [3, 1.6]];
      s.pills.forEach((p, i) => ap(h, p, P[i][0], P[i][1], 0.5));
      const cur = [[2, 4], [5, 6], [7, 8], [8, 9], [9, null]];
      s.rings.forEach((r, i) => h.set(r, { o: h.seg(cur[i][0], 0.1, 0.5) * (cur[i][1] ? 1 - h.seg(cur[i][1], 0, 0.4) : 1) }));
    }
  };

  /* ------------------------------------------------------------------ 3. definition */
  SCENES.s03 = {
    build(h) {
      const s = { A: h.group(), B: h.group(), D: h.group(), E: h.group(), F: h.group() };
      const A = s.A;
      s.pdoc = h.group(A);
      h.doc(960, 390, 320, 230, { parent: s.pdoc });
      name(h, 'Problem definition', 960, 545, { parent: s.pdoc, size: 36 });
      s.first = pill(h, 960, 260, 440, 60, 'Our first responsibility', { parent: A, fill: C.blue });
      s.bar = h.group(A);
      h.el('rect', { x: 460, y: 700, width: 1000, height: 64, rx: 32, fill: C.tint2 }, s.bar);
      name(h, 'Engagement', 960, 732, { parent: s.bar, size: 34 });
      s.cl = h.group(A);
      h.person(340, 720, 0.8, { parent: s.cl });
      name(h, 'One client', 340, 840, { parent: s.cl });
      s.per = small(h, 'The period of work with one client', 960, 820, { parent: A, size: 32 });

      const B = s.B;
      s.fde = h.group(B);
      h.person(360, 420, 1.35, { parent: s.fde, color: C.navy });
      name(h, 'Forward Deployed Engineer', 360, 580, { parent: s.fde, size: 32 });
      s.teams = h.group(B);
      h.person(920, 420, 0.95, { parent: s.teams }); h.person(1010, 420, 0.95, { parent: s.teams });
      name(h, 'Client teams', 965, 580, { parent: s.teams });
      s.spec = h.group(B);
      h.person(1500, 420, 1.1, { parent: s.spec });
      name(h, 'Specialists', 1500, 580, { parent: s.spec });
      s.link = h.dotted('M520,430 L790,430', { parent: B, w: 7 });
      s.stated = tile(h, 1400, 800, 440, 130, 'Stated problem', { size: 36, parent: B, fill: C.tint1, shadow: false });
      s.under = tile(h, 760, 800, 500, 130, 'Underlying problem', { size: 36, weight: 700, color: C.navy, parent: B, stroke: C.blue, sw: 5 });
      s.reach = h.dotted('M360,620 C360,780 420,800 500,800', { parent: B, w: 8, color: C.blue });
      s.may = small(h, 'may differ', 1095, 800, { parent: B });

      const D = s.D;
      s.term = name(h, 'Discovery', 960, 330, { parent: D, size: 92 });
      s.def = tile(h, 960, 470, 1100, 90, 'Establishing what is true before building', { size: 36, parent: D, fill: C.tint1, shadow: false });
      s.acts = ['Question assumptions', 'Observe the process', 'Test explanations']
        .map((t, i) => tile(h, 400 + 560 * i, 700, 500, 130, t, { size: 34, weight: 700, color: C.navy, parent: D }));

      const E = s.E;
      s.eng = h.group(E);
      h.person(420, 430, 1.3, { parent: s.eng, color: C.navy });
      name(h, 'FDE', 420, 590, { parent: s.eng, size: 36 });
      small(h, 'Investigates and builds', 420, 640, { parent: s.eng, size: 30 });
      s.own = h.group(E);
      h.person(1420, 430, 1.3, { parent: s.own });
      name(h, 'Process owner', 1420, 590, { parent: s.own, size: 36 });
      s.acc = small(h, 'Accountable for how the work runs', 1420, 640, { parent: E, size: 30 });
      s.badge = pill(h, 1420, 260, 360, 70, 'Business decision', { parent: E });
      s.proc = tile(h, 1420, 850, 420, 110, 'The process', { size: 34, weight: 700, color: C.navy, parent: E, fill: C.tint1 });
      s.own2 = h.dotted('M1420,680 L1420,785', { parent: E, w: 8, color: C.blue });
      s.stays = small(h, 'Stays after the engineer leaves', 800, 850, { parent: E, size: 32 });

      const F = s.F;
      s.sc = h.group(F);
      [['Employer A', 440], ['Employer B', 260], ['Employer C', 360]].forEach(([t, w], i) => {
        const g = h.group(s.sc), x = 400 + 560 * i;
        h.card(x, 560, 500, 260, { parent: g });
        name(h, t, x, 485, { parent: g, size: 32 });
        h.el('rect', { x: x - 220, y: 560, width: 440, height: 40, rx: 20, fill: C.tint2 }, g);
        h.el('rect', { x: x - 220, y: 560, width: w, height: 40, rx: 20, fill: C.blue }, g);
        small(h, 'FDE role scope', x, 645, { parent: g });
      });
      s.which = pill(h, 960, 310, 520, 72, 'Which version applies?', { parent: F, size: 34 });
      s.q = ['Who owns the client?', 'Build or advise?', 'On site or remote?'].map((t, i) => {
        const y = 340 + 220 * i;
        const slot = h.group(F), txt = h.group(F);
        h.card(960, y, 940, 150, { parent: slot });
        h.circle(570, y, 40, { fill: C.navy, parent: slot });
        h.label(String(i + 1), 570, y + 1, { size: 34, weight: 700, color: C.white, parent: slot });
        h.label(t, 1000, y, { size: 44, weight: 700, color: C.navy, parent: txt });
        return { slot, txt };
      });
      return s;
    },
    update(h, s) {
      phases(h, [s.A, s.B, s.D, s.E, s.F], [0, 3, 6, 9, 14]);
      ap(h, s.pdoc, 0, 0.1, 0.6, { dy: 20 });
      ap(h, s.first, 1, 0.3, 0.55); ap(h, s.bar, 1, 1.8, 0.6, { from: 1 });
      ap(h, s.cl, 2, 0, 0.55, { dx: -30 }); ap(h, s.per, 2, 0.6, 0.55, { from: 1 });
      ap(h, s.fde, 3, 0.6, 0.6);
      ap(h, s.link, 4, 0, 0.5, { from: 1 }); ap(h, s.teams, 4, 0.3, 0.6, { dx: 40 }); ap(h, s.spec, 4, 1.5, 0.6, { dx: 40 });
      ap(h, s.under, 5, 0.2, 0.55); ap(h, s.reach, 5, 0.8, 0.55, { from: 1 }); ap(h, s.may, 5, 2.0, 0.5); ap(h, s.stated, 5, 2.3, 0.55);
      ap(h, s.term, 6, 0.6, 0.6); ap(h, s.def, 6, 1.4, 0.6, { dy: 14 });
      ap(h, s.acts[0], 7, 0.1, 0.55, { dy: 24 });
      ap(h, s.acts[1], 8, 0.1, 0.55, { dy: 24 }); ap(h, s.acts[2], 8, 1.5, 0.55, { dy: 24 });
      ap(h, s.eng, 9, 0.6, 0.55);
      h.set(s.eng, { o: h.seg(9, 0.6, 0.55) * (1 - h.seg(13, 0.8, 0.8)), x: -120 * h.seg(13, 0.8, 0.8) });
      ap(h, s.own, 9, 1.8, 0.55);
      ap(h, s.acc, 10, 0.1, 0.55, { from: 1 });
      ap(h, s.badge, 11, 0.1, 0.6, { dy: -30 });
      ap(h, s.proc, 12, 0.1, 0.55); ap(h, s.own2, 12, 0.7, 0.5, { from: 1 });
      ap(h, s.stays, 13, 1.4, 0.55, { from: 1 });
      h.set(s.sc, { o: h.seg(14, 0.6, 0.55) * (1 - h.seg(16, 0, 0.4)) });
      h.set(s.which, { o: h.seg(15, 0.1, 0.5) * (1 - h.seg(16, 0, 0.4)) });
      [[16, 0.5], [16, 1.9], [17, 1.2]].forEach(([l, off], i) => { ap(h, s.q[i].slot, l, off, 0.5); fade(h, s.q[i].txt, l, off); });
    }
  };

  /* ------------------------------------------------------------------ 4. symptom and cause */
  SCENES.s04 = {
    build(h) {
      const s = {};
      const G = () => h.group();
      s.A = G(); s.B = G(); s.C = G(); s.W = G(); s.T = G(); s.P = G();
      caption(h, 'Source on Five Whys limits: BMJ Quality and Safety, September 2016, on health care incidents.');

      // A: the two ideas
      const A = s.A;
      s.merged = h.group(A);
      h.card(960, 540, 900, 420, { parent: s.merged });
      name(h, 'One problem statement', 960, 410, { parent: s.merged, size: 40 });
      s.m1 = soft(h, 750, 550, 360, 80, 'What people notice', { parent: s.merged });
      s.m2 = soft(h, 1170, 550, 360, 80, 'What produces it', { parent: s.merged });
      s.join = h.group(s.merged);
      h.el('rect', { x: 545, y: 490, width: 830, height: 120, rx: 60, fill: 'none', stroke: C.yellow, 'stroke-width': 7 }, s.join);
      name(h, 'Two things, merged', 960, 680, { parent: s.join, size: 32, color: C.ink });
      s.stmt = h.group(A);
      h.doc(960, 290, 170, 120, { parent: s.stmt });
      name(h, 'Problem statement', 960, 385, { parent: s.stmt, size: 28 });
      s.sl = [h.dotted('M860,300 C640,300 520,340 520,425', { parent: A, w: 7 }), h.dotted('M1060,300 C1280,300 1400,340 1400,425', { parent: A, w: 7 })];
      s.cards = [520, 1400].map(x => { const g = h.group(A); h.card(x, 625, 700, 370, { parent: g }); return g; });
      s.sym = h.group(A);
      name(h, 'Symptom', 520, 500, { parent: s.sym, size: 44 });
      small(h, 'The effect people report', 520, 570, { parent: s.sym, size: 30 });
      s.root = h.group(A);
      name(h, 'Root cause', 1400, 500, { parent: s.root, size: 44 });
      small(h, 'A condition that produces it', 1400, 570, { parent: s.root, size: 30 });
      s.prod = h.arrow(1045, 610, 875, 610, { w: 14, parent: A, color: C.blue });
      s.many = [0, 1, 2].map(i => soft(h, 1350, 645 + 58 * i, 360, 46, 'Candidate cause', { parent: A, size: 26 }));
      s.hy = [0, 1, 2].map(i => warn(h, 1630, 645 + 58 * i, 170, 40, 'Hypothesis', { parent: A, size: 22 }));

      // B: the insurer case
      const B = s.B;
      s.ins = h.group(B);
      h.person(330, 450, 1.3, { parent: s.ins, color: C.navy });
      name(h, 'Insurer’s COO', 330, 610, { parent: s.ins, size: 34 });
      small(h, 'Mid-size general insurer', 330, 655, { parent: s.ins });
      s.say = bubble(h, 700, 320, 460, 130, 'Claims are “too slow”.', { size: 34, weight: 700, color: C.navy, parent: B });
      s.cmp = tile(h, 1000, 640, 380, 160, ['Complaints', 'are rising'], { size: 34, parent: B });
      s.reg = tile(h, 1420, 640, 380, 160, ['Regulator is', 'asking questions'], { size: 32, parent: B });
      s.brd = tile(h, 1210, 850, 800, 110, 'Board wants AI this quarter', { size: 34, weight: 700, color: C.navy, parent: B, fill: C.tint1 });

      // C: two competing explanations
      const Cg = s.C;
      s.c0 = tile(h, 420, 560, 500, 180, ['Complaints', 'are rising'], { size: 38, weight: 700, color: C.navy, parent: Cg });
      s.h1 = h.group(Cg);
      tile(h, 1360, 390, 680, 180, 'Waiting for documents', { size: 38, parent: s.h1 });
      warn(h, 1360, 300, 220, 48, 'Hypothesis', { parent: s.h1, size: 24 });
      s.h2 = h.group(Cg);
      tile(h, 1360, 750, 680, 180, 'Poor status updates', { size: 38, parent: s.h2 });
      warn(h, 1360, 660, 220, 48, 'Hypothesis', { parent: s.h2, size: 24 });
      s.l1 = h.dotted('M680,540 C850,500 850,390 1010,390', { parent: Cg, w: 7 });
      s.l2 = h.dotted('M680,580 C850,620 850,750 1010,750', { parent: Cg, w: 7 });

      // W: Five Whys
      const W = s.W;
      s.wt = pill(h, 960, 250, 300, 70, 'Five Whys', { parent: W, size: 34 });
      s.wfrom = small(h, 'A root-cause technique from manufacturing', 960, 320, { parent: W });
      const xs = [270, 730, 1190, 1650];
      s.start = tile(h, xs[0], 540, 300, 140, ['Claims are', 'slow'], { size: 32, weight: 700, color: C.navy, parent: W });
      s.ans = [1, 2, 3].map(k => tile(h, xs[k], 540, 300, 140, 'Answer ' + k, { size: 32, parent: W, fill: C.tint1 }));
      s.why = [0, 1, 2].map(k => {
        const g = h.group(W);
        h.arrow(xs[k] + 160, 540, xs[k + 1] - 160, 540, { w: 10, parent: g });
        name(h, 'Why?', (xs[k] + xs[k + 1]) / 2, 495, { parent: g, size: 30 });
        return g;
      });
      s.ahy = [1, 2, 3].map(k => warn(h, xs[k], 655, 220, 48, 'Hypothesis', { parent: W, size: 24 }));
      s.count = small(h, 'Five is never a required count', 1190, 730, { parent: W, size: 30 });
      s.miss = h.group(W);
      h.dotted(`M${xs[0]},615 C${xs[0]},840 420,850 560,850`, { parent: s.miss, w: 7 });
      h.el('rect', { x: 570, y: 800, width: 560, height: 100, rx: 22, fill: C.white, stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, s.miss);
      name(h, 'A cause the chain missed', 850, 850, { parent: s.miss, size: 30 });

      // T: walkthrough of one claim
      const T = s.T;
      const X = d => 340 + (d / 21) * 1400;
      s.tit = h.group(T);
      name(h, 'One claim walked through', 960, 240, { parent: s.tit, size: 38 });
      s.path = h.dotted(`M${X(0)},560 L${X(21)},560`, { parent: T, w: 9 });
      s.pathHidden = h.el('path', { d: `M${X(0)},560 L${X(21)},560`, fill: 'none', stroke: 'none' }, T);
      s.first = small(h, 'First notice', X(0), 630, { parent: T });
      s.dec = small(h, 'Decision', X(21), 630, { parent: T, anchor: 'end' });
      s.claim = h.group(T);
      h.doc(X(0), 470, 110, 90, { parent: s.claim });
      s.ill = small(h, 'Delayed file, illustrative', 960, 310, { parent: T, size: 30 });
      s.docBar = h.group(T);
      h.el('rect', { x: X(0), y: 536, width: X(3) - X(0), height: 48, rx: 12, fill: C.blue }, s.docBar);
      name(h, 'Documents complete, day 3', X(0) - 30, 680, { parent: s.docBar, anchor: 'start', size: 26 });
      s.d21 = h.group(T);
      h.circle(X(21), 560, 24, { fill: C.navy, parent: s.d21 });
      name(h, 'Day 21', X(21), 505, { parent: s.d21, size: 30 });
      s.gap = h.group(T);
      h.el('rect', { x: X(4), y: 536, width: X(18) - X(4), height: 48, rx: 12, fill: C.yellow }, s.gap);
      name(h, 'No update, days 4 to 18', (X(4) + X(18)) / 2, 505, { parent: s.gap, size: 30, color: C.ink });
      s.ord = h.group(T);
      name(h, 'Ordinary file, 7 days', X(0) - 30, 775, { parent: s.ord, anchor: 'start', size: 30 });
      h.el('rect', { x: X(0), y: 816, width: X(7) - X(0), height: 40, rx: 20, fill: C.tint3 }, s.ord);
      s.msgs = [1.5, 3.8, 6.1].map(d => h.circle(X(d), 836, 16, { fill: C.navy, parent: T }));
      s.msgLab = small(h, 'Three status messages', X(7) + 40, 836, { parent: T, anchor: 'start' });
      s.not = h.group(T);
      into(s.not, h.badge(X(1.5), 455, 'stop', 26));
      name(h, 'Documents do not explain it', X(1.5) + 45, 455, { parent: s.not, anchor: 'start', size: 30, color: C.ink });
      s.brk = h.group(T);
      h.line(`M${X(3)},715 L${X(3)},745 L${X(21)},745 L${X(21)},715`, { parent: s.brk, w: 6 });
      name(h, 'The wait follows day 3', (X(3) + X(21)) / 2, 785, { parent: s.brk, size: 30 });
      s.pins = [['Wait', 12], ['Silence', 16]].map(([t, d], i) => {
        const g = h.group(T), x = i ? X(14) : X(9);
        h.line(`M${x},405 L${x},470`, { parent: g, w: 6, color: C.navy });
        pill(h, x, 385, 180, 54, t, { parent: g });
        return g;
      });

      // P: pain points, then many claims and a baseline
      const P = s.P;
      s.pm = G(); s.mm = G(); P.appendChild(s.pm); P.appendChild(s.mm);
      name(h, 'Pain-point mapping', 960, 250, { parent: s.pm, size: 38 });
      h.dotted('M260,580 L1660,580', { parent: s.pm, w: 9 });
      ['First notice', 'Documents', 'Review', 'Decision'].forEach((t, i) => tile(h, 260 + 466.6 * i, 580, 300, 100, t, { size: 30, parent: s.pm }));
      s.pp = [[726, 'Claimants struggle'], [1193, 'Staff struggle']].map(([x, t]) => {
        const g = h.group(s.pm);
        into(g, h.badge(x, 470, 'warn', 30));
        name(h, t, x, 400, { parent: g });
        return g;
      });
      s.leads = [726, 1193].map(x => pill(h, x, 710, 190, 56, 'Lead', { parent: s.pm }));
      s.all = h.group(s.mm);
      name(h, 'All claims', 560, 250, { parent: s.all, size: 38 });
      const docs = [];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) docs.push(h.doc(220 + 170 * c, 390 + 190 * r, 120, 130, { parent: s.all }));
      s.hi = [[0, 1], [7, 8], [10, 11]].map(([a, b]) => {
        const g = h.group(s.mm);
        const c = a % 5, r = Math.floor(a / 5);
        h.el('rect', { x: 150 + 170 * c, y: 310 + 190 * r, width: 310, height: 160, rx: 22, fill: 'none', stroke: C.blue, 'stroke-width': 6 }, g);
        return g;
      });
      s.cmpl = name(h, 'Comparable cases', 560, 910, { parent: s.mm });
      s.base = h.group(s.mm);
      name(h, 'Baseline', 1400, 330, { parent: s.base, size: 44 });
      h.el('rect', { x: 1280, y: 400, width: 240, height: 420, rx: 20, fill: C.tint2 }, s.base);
      h.el('rect', { x: 1280, y: 560, width: 240, height: 260, rx: 20, fill: C.blue }, s.base);
      s.meas = small(h, 'Performance before any change', 1400, 875, { parent: s.mm, size: 30, color: C.navy });
      return s;
    },
    update(h, s) {
      phases(h, [s.A, s.B, s.C, s.W, s.T, s.P], [0, 6, 10, 12, 16, 26]);
      // A
      h.set(s.merged, { o: 1 - h.seg(2, 0, 0.45) });
      ap(h, s.m1, 0, 0.4, 0.55); ap(h, s.m2, 0, 1.1, 0.55);
      ap(h, s.join, 1, 0.3, 0.55, { from: 1 });
      ap(h, s.stmt, 2, 0.5, 0.55, { dy: -20 });
      ap(h, s.sl[0], 2, 0.8, 0.5, { from: 1 }); ap(h, s.cards[0], 2, 0.8, 0.55); ap(h, s.sym, 2, 1.0, 0.55);
      ap(h, s.sl[1], 3, 0, 0.5, { from: 1 }); ap(h, s.cards[1], 3, 0, 0.55); ap(h, s.root, 3, 0.3, 0.55); ap(h, s.prod, 3, 1.3, 0.5, { from: 1, dx: 30 });
      s.many.forEach((m, i) => ap(h, m, 4, 0.1 + 0.35 * i, 0.5, { dx: 30 }));
      s.hy.forEach((m, i) => ap(h, m, 5, 0.3 + 0.3 * i, 0.5));
      // B
      ap(h, s.ins, 6, 0.6, 0.6); ap(h, s.say, 7, 0.2, 0.6);
      ap(h, s.cmp, 8, 0.1, 0.55, { dy: 24 }); ap(h, s.reg, 8, 1.5, 0.55, { dy: 24 }); ap(h, s.brd, 9, 0.2, 0.55, { dy: 24 });
      // C
      ap(h, s.c0, 10, 0.6, 0.55); ap(h, s.l1, 10, 1.1, 0.5, { from: 1 }); ap(h, s.h1, 10, 1.4, 0.55, { dx: 30 });
      ap(h, s.l2, 11, 0.1, 0.5, { from: 1 }); ap(h, s.h2, 11, 0.4, 0.55, { dx: 30 });
      // W
      ap(h, s.wt, 12, 0.6, 0.55); ap(h, s.start, 12, 1.0, 0.55); ap(h, s.wfrom, 12, 2.4, 0.55, { from: 1 });
      [0, 1, 2].forEach(k => {
        ap(h, s.why[k], 13, 0.1 + 1.1 * k, 0.5, { from: 1 });
        ap(h, s.ans[k], 13, 0.6 + 1.1 * k, 0.55);
      });
      s.ahy.forEach((m, i) => ap(h, m, 14, 0.2 + 0.3 * i, 0.5));
      ap(h, s.count, 14, 2.0, 0.55, { from: 1 });
      ap(h, s.miss, 15, 0.4, 0.6, { from: 1 });
      // T
      ap(h, s.tit, 16, 0.6, 0.55, { from: 1 });
      ap(h, s.claim, 16, 0.9, 0.55, { from: 1 });
      ap(h, s.path, 17, 0, 0.6, { from: 1 }); ap(h, s.first, 17, 0, 0.55, { from: 1 }); ap(h, s.dec, 17, 1.0, 0.55, { from: 1 });
      const go = h.seg(17, 0.1, 1.8), back = h.seg(18, 0, 0.4);
      if (go > 0) { const pt = h.along(s.pathHidden, go); h.set(s.claim, { x: pt.x - 340, o: 1 - back }); }
      ap(h, s.ill, 18, 0.2, 0.55, { from: 1 }); ap(h, s.docBar, 18, 1.6, 0.6, { from: 1 });
      ap(h, s.d21, 19, 0.2, 0.55, { from: 1 });
      ap(h, s.gap, 20, 0.2, 0.7, { from: 1 });
      ap(h, s.ord, 21, 0.2, 0.55, { from: 1, dy: 16 });
      s.msgs.forEach((m, i) => ap(h, m, 22, 0.1 + 0.35 * i, 0.45, { from: 1 }));
      ap(h, s.msgLab, 22, 0.8, 0.5, { from: 1 });
      h.set(s.ord, { o: h.seg(21, 0.2, 0.55) * (1 - h.seg(24, 0, 0.4)) });
      s.msgs.forEach((m, i) => h.set(m, { o: h.seg(22, 0.1 + 0.35 * i, 0.45) * (1 - h.seg(24, 0, 0.4)) }));
      h.set(s.msgLab, { o: h.seg(22, 0.8, 0.5) * (1 - h.seg(24, 0, 0.4)) });
      h.set(s.not, { o: h.seg(23, 0.3, 0.55) * (1 - h.seg(25, 0, 0.4)) });
      ap(h, s.brk, 24, 0.5, 0.55, { from: 1 });
      s.pins.forEach((p, i) => ap(h, p, 25, 0.5 + 0.7 * i, 0.55, { from: 1, dy: -20 }));
      // P
      h.set(s.pm, { o: 1 - h.seg(28, 0, 0.45) });
      s.pp.forEach((p, i) => ap(h, p, 26, 1.2 + 1.2 * i, 0.55, { from: 1, dy: -16 }));
      s.leads.forEach((l, i) => ap(h, l, 27, 0.1 + 0.3 * i, 0.5));
      h.set(s.mm, { o: h.seg(28, 0.5, 0.55) });
      ap(h, s.all, 28, 0.6, 0.6, { from: 1 });
      s.hi.forEach((g, i) => ap(h, g, 29, 0.1 + 0.3 * i, 0.5, { from: 1 }));
      ap(h, s.cmpl, 29, 0.5, 0.5, { from: 1 });
      ap(h, s.base, 29, 2.0, 0.55, { from: 1, dy: 20 });
      ap(h, s.meas, 30, 0.2, 0.55, { from: 1 });
    }
  };

  /* ------------------------------------------------------------------ 5. interview */
  SCENES.s05 = {
    build(h) {
      const s = { A: h.group(), B: h.group(), L: h.group() };
      caption(h, 'Source: IIBA, BABOK Guide version 3 elicitation task cards, copyright 2025, as summarised.');
      const A = s.A;
      s.hyp = ['Waiting for documents', 'Poor status updates'].map((t, i) => {
        const g = h.group(A), y = 290 + 0, x = i ? 1400 : 520;
        tile(h, x, y, 520, 90, t, { size: 32, parent: g, stroke: C.yellow, sw: 5 });
        return g;
      });
      s.plan = h.group(A);
      h.doc(960, 290, 180, 130, { parent: s.plan });
      name(h, 'Interview plan', 960, 390, { parent: s.plan, size: 28 });
      const X = [360, 960, 1560];
      s.path = h.dotted(`M360,520 L1560,520`, { parent: A, w: 9 });
      s.st = ['Prepare', 'Conduct', 'Confirm'].map((t, i) => tile(h, X[i], 520, 380, 110, t, { size: 40, weight: 700, color: C.navy, parent: A }));
      s.on = X.map(x => h.el('rect', { x: x - 196, y: 457, width: 392, height: 126, rx: 28, fill: 'none', stroke: C.blue, 'stroke-width': 8 }, A));
      s.prep = ['Objective', 'Participants', 'Process documents'].map((t, i) => soft(h, X[0], 640 + 80 * i, 380, 60, t, { parent: A }));
      s.cond = ['Neutral', 'Open', 'Specific cases'].map((t, i) => soft(h, X[1], 640 + 80 * i, 380, 60, t, { parent: A }));
      s.rec = bubble(h, X[1], 910, 540, 76, '“Where is that recorded?”', { size: 30, weight: 700, color: C.navy, parent: A });
      s.conf = h.group(A);
      h.person(X[2] - 70, 700, 0.75, { parent: s.conf }); h.person(X[2] + 70, 700, 0.75, { parent: s.conf });
      name(h, 'Check our understanding', X[2], 815, { parent: s.conf, size: 28 });
      s.back = h.arrow(X[2], 590, X[2], 650, { w: 10, parent: A, color: C.blue });

      const B = s.B;
      s.strip = ['Prepare', 'Conduct', 'Confirm'].map((t, i) => soft(h, 660 + 300 * i, 222, 260, 52, t, { parent: B, size: 26 }));
      const roles = [
        ['COO or sponsor', ['Which decision is due', 'this quarter?']],
        ['Claims handler', ['Can you walk through', 'the last slow claim?']],
        ['Operations lead', ['Which events start', 'and stop the clock?']],
        ['Complaints team', ['Late payments, or', 'missing updates?']],
        ['Data owner', ['Which systems hold', 'those events?']],
        ['Compliance', ['What did the', 'regulator ask?']]];
      s.roles = roles.map(([r, q], i) => {
        const x = 380 + 580 * (i % 3), y = i < 3 ? 450 : 780;
        const card = h.group(B), ask = h.group(B);
        h.card(x, y, 520, 280, { parent: card });
        h.person(x - 190, y - 80, 0.55, { parent: card });
        name(h, r, x - 120, y - 80, { parent: card, anchor: 'start', size: 30 });
        const hl = h.el('rect', { x: x - 260, y: y - 140, width: 520, height: 280, rx: 24, fill: 'none', stroke: C.blue, 'stroke-width': 6 }, B);
        q.forEach((l, k) => h.label(l, x, y + 30 + 46 * k, { size: 30, weight: 600, color: C.ink, parent: ask }));
        return { card, ask, hl };
      });

      const L = s.L;
      s.lead = h.group(L);
      tile(h, 500, 520, 700, 220, ['“How much time', 'would AI save?”'], { size: 42, weight: 700, color: C.navy, parent: s.lead, stroke: C.yellow, sw: 7 });
      warn(h, 500, 410, 320, 60, 'Leading question', { parent: s.lead });
      s.ass = ['Assumes a solution', 'Assumes a benefit'].map((t, i) => soft(h, 500, 720 + 90 * i, 420, 64, t, { parent: L }));
      s.neu = h.group(L);
      h.card(1400, 520, 760, 300, { parent: s.neu, stroke: C.blue, sw: 5 });
      pill(h, 1400, 370, 320, 60, 'Neutral rewrite', { parent: s.neu });
      h.label('What would change', 1400, 450, { size: 40, weight: 700, color: C.navy, parent: s.neu });
      h.label('a decision?', 1400, 502, { size: 40, weight: 700, color: C.navy, parent: s.neu });
      s.neu2 = h.group(L);
      h.label('How would we measure it?', 1400, 595, { size: 34, weight: 600, color: C.ink, parent: s.neu2 });
      s.arr = h.arrow(875, 520, 995, 520, { w: 14, parent: L });
      return s;
    },
    update(h, s) {
      phases(h, [s.A, s.B, s.L], [0, 8, 15]);
      s.hyp.forEach((g, i) => ap(h, g, 0, 0.1 + 0.3 * i, 0.55));
      ap(h, s.plan, 0, 1.6, 0.6);
      ap(h, s.path, 1, 0, 0.55, { from: 1 });
      s.st.forEach((c, i) => ap(h, c, 1, 0.2 + 0.4 * i, 0.55));
      const win = [[2, 4], [4, 7], [7, null]];
      s.on.forEach((c, i) => h.set(c, { o: h.seg(win[i][0], 0.1, 0.5) * (win[i][1] ? 1 - h.seg(win[i][1], 0, 0.4) : 1) }));
      ap(h, s.prep[0], 2, 0.8, 0.5); ap(h, s.prep[1], 3, 0.1, 0.5); ap(h, s.prep[2], 3, 1.6, 0.5);
      ap(h, s.cond[0], 4, 0.8, 0.5); ap(h, s.cond[1], 5, 0.1, 0.5); ap(h, s.cond[2], 5, 1.4, 0.5);
      ap(h, s.rec, 6, 0.2, 0.55);
      ap(h, s.back, 7, 0.4, 0.5, { from: 1 }); ap(h, s.conf, 7, 0.9, 0.6);
      s.strip.forEach((p, i) => ap(h, p, 8, 0.6 + 0.15 * i, 0.5));
      s.roles.forEach((r, i) => {
        ap(h, r.card, 8, 0.9 + 0.2 * i, 0.5);
        fade(h, r.ask, 9 + i, 0.1);
        h.set(r.hl, { o: h.seg(9 + i, 0.1, 0.4) * (i < 5 ? 1 - h.seg(10 + i, 0, 0.35) : 1) });
      });
      ap(h, s.lead, 15, 0.6, 0.6);
      s.ass.forEach((a, i) => ap(h, a, 16, 0.2 + 0.9 * i, 0.5));
      ap(h, s.arr, 17, 0.1, 0.5, { from: 1, dx: -20 }); ap(h, s.neu, 17, 0.4, 0.6, { dx: 30 });
      ap(h, s.neu2, 18, 0.2, 0.55, { from: 1 });
    }
  };

  /* ------------------------------------------------------------------ 6. answers to a prompt */
  SCENES.s06 = {
    build(h) {
      const s = { A: h.group(), T: h.group(), K: h.group() };
      const A = s.A;
      const Y = [360, 600, 840], names = ['Goal', 'Context', 'Success'];
      s.ans = h.group(A);
      [0, 1, 2].forEach(i => h.doc(300 + 26 * i, 560 + 26 * i, 190, 190, { parent: s.ans }));
      name(h, 'Interview answers', 330, 760, { parent: s.ans });
      s.arr = h.arrow(520, 590, 760, 590, { w: 14, parent: A });
      s.spec = h.group(A);
      h.doc(980, 590, 290, 300, { parent: s.spec, accent: C.navy });
      name(h, 'Specification', 980, 790, { parent: s.spec });
      s.goals = h.group(A);
      s.gc = names.map((t, i) => tile(h, 1500, Y[i], 420, 160, t, { size: 44, weight: 700, color: C.navy, parent: s.goals }));
      const src = [['Root cause'], ['Environment', 'and constraints'], ['Client KPIs']];
      s.src = src.map((t, i) => {
        const g = h.group(A);
        tile(h, 420, Y[i], 460, 130, t, { size: 34, parent: g, fill: C.tint1 });
        return g;
      });
      s.link = Y.map(y => h.arrow(670, y, 1270, y, { w: 12, parent: A }));
      s.test = warn(h, 970, Y[0] - 45, 320, 56, 'Something to test', { parent: A });
      s.chips = ['Systems', 'Rules', 'People', 'Limits'].map((t, i) => soft(h, 760 + 150 * i, Y[1] - 55, 136, 56, t, { parent: A, size: 26 }));
      s.biz = small(h, 'Business measure', 420, Y[2] + 100, { parent: A, size: 30 });

      const T = s.T;
      const RY = [300, 470, 650, 830];
      const rep = [['“We suspect a queue', 'after documents arrive.”'], ['“The service standard defines the', 'intended route, and complaints', 'come from escalated cases.”'],
        ['“We care about time from', 'complete file to decision.”'], ['“We have not agreed', 'who signs off.”']];
      s.head = [small(h, 'Hypothetical reply', 430, 205, { parent: T }), small(h, 'Prompt fragment', 1350, 205, { parent: T })];
      s.slots = RY.map(y => { const g = h.group(T); h.card(1350, y, 920, 145, { parent: g, fill: C.tint1, shadow: false }); return g; });
      s.rep = rep.map((t, i) => tile(h, 430, RY[i], 660, 145, t, { size: 28, lh: 36, parent: T }));
      s.ar = RY.map(y => h.arrow(770, y, 880, y, { w: 10, parent: T, color: C.blue }));
      s.tag = ['Goal', 'Context', 'Success', 'Success'].map((t, i) => pill(h, 980, RY[i], 160, 52, t, { parent: T, size: 26 }));
      const fr = (i, txt, dy) => h.label(txt, 1090, RY[i] + dy, { anchor: 'start', size: 26, weight: 600, color: C.ink, parent: T });
      s.f1a = fr(0, 'Test whether waiting after receipt', -20);
      s.f1b = fr(0, 'coincides with delayed updates.', 20);
      s.f2a = fr(1, 'Separate designed steps from', -48);
      s.f2a2 = fr(1, 'reported experience.', -17);
      s.f2b = fr(1, 'Escalated complaint rate does', 17);
      s.f2c = fr(1, 'not apply to all claims.', 48);
      s.f3a = fr(2, 'Name both events, cohort and source.', -20);
      s.f3b = fr(2, 'A missing timestamp stays unknown.', 22);
      s.f4 = fr(3, 'Who owns the review? (open)', 0);
      s.hl = h.el('rect', { x: 884, y: RY[0] - 74, width: 930, height: 148, rx: 22, fill: 'none', stroke: C.yellow, 'stroke-width': 6 }, T);
      s.hyp = warn(h, 1690, RY[0] - 72, 230, 52, 'Hypothesis', { parent: T });

      const K = s.K;
      s.kpi = h.group(K);
      h.card(520, 540, 700, 520, { parent: s.kpi });
      name(h, 'KPI', 520, 340, { parent: s.kpi, size: 46 });
      small(h, 'Time from complete file to decision', 520, 410, { parent: s.kpi, size: 28 });
      h.el('rect', { x: 250, y: 560, width: 540, height: 44, rx: 22, fill: C.blue }, s.kpi);
      s.same = small(h, 'Claims are no faster yet', 520, 660, { parent: K, size: 30, color: C.navy });
      s.qt = h.group(K);
      h.card(1400, 540, 700, 520, { parent: s.qt });
      name(h, 'Quality test', 1400, 340, { parent: s.qt, size: 46 });
      small(h, 'Is the written memo good?', 1400, 410, { parent: s.qt, size: 28 });
      s.memo = h.group(K);
      h.doc(1400, 570, 180, 210, { parent: s.memo });
      name(h, 'Memo', 1400, 720, { parent: s.memo });
      s.pass = h.group(K);
      into(s.pass, h.badge(1500, 485, 'ok', 36));
      s.ask = pill(h, 960, 890, 1000, 84, 'Success states which of the two it checks', { parent: K, size: 32 });
      return s;
    },
    update(h, s) {
      phases(h, [s.A, s.T, s.K], [0, 7, 23]);
      const early = 1 - h.seg(2, 0, 0.45);
      const pa = h.seg(0, 0.1, 0.55);
      h.set(s.ans, { o: pa * early });
      h.set(s.arr, { o: h.seg(0, 1.0, 0.55) * early });
      h.set(s.spec, { o: h.seg(0, 1.5, 0.55) * early });
      h.set(s.goals, { o: h.seg(1, 1.2, 0.6) });
      h.set(s.ans, { o: pa * (1 - h.seg(1, 0.7, 0.45)) });
      h.set(s.arr, { o: h.seg(0, 1.0, 0.55) * (1 - h.seg(1, 0.7, 0.45)) });
      h.set(s.spec, { o: h.seg(0, 1.5, 0.55) * (1 - h.seg(1, 0.7, 0.45)) });
      const feed = [2, 4, 6];
      s.src.forEach((g, i) => ap(h, g, feed[i], 0.1, 0.55, { dx: -24 }));
      s.link.forEach((l, i) => ap(h, l, feed[i], 0.6, 0.5, { from: 1 }));
      ap(h, s.test, 3, 0.1, 0.5);
      s.chips.forEach((c, i) => ap(h, c, i < 2 ? 4 : 5, i < 2 ? 1.6 + 0.6 * i : 0.2 + 0.5 * (i - 2), 0.5));
      ap(h, s.biz, 6, 1.1, 0.5, { from: 1 });
      // table
      ap(h, s.head[0], 7, 0.6, 0.5, { from: 1 });
      ap(h, s.head[1], 8, 2.4, 0.5, { from: 1 });
      const arrAt = [[8, 2.4], [12, 1.6], [16, 2.4], [20, 0.1]];
      s.rep.forEach((r, i) => ap(h, r, 7, 0.7 + 0.35 * i, 0.55));
      s.slots.forEach((g, i) => ap(h, g, arrAt[i][0], arrAt[i][1] + 0.3, 0.5, { from: 1 }));
      s.ar.forEach((r, i) => ap(h, r, arrAt[i][0], arrAt[i][1], 0.45, { from: 1 }));
      s.tag.forEach((r, i) => ap(h, r, arrAt[i][0], arrAt[i][1] + 0.3, 0.5));
      const F = (el, i, off) => fade(h, el, i, off);
      F(s.f1a, 9, 0.1); F(s.f1b, 10, 0.1);
      F(s.f2a, 13, 0.1); F(s.f2a2, 13, 0.1); F(s.f2b, 14, 0.2); F(s.f2c, 15, 0.1);
      F(s.f3a, 17, 0.1); F(s.f3b, 18, 0.2);
      F(s.f4, 20, 0.7);
      ap(h, s.hyp, 21, 0.2, 0.55);
      fade(h, s.hl, 22, 0.1);
      // KPI against quality test
      ap(h, s.kpi, 23, 0.6, 0.6, { dx: -20 }); ap(h, s.qt, 23, 1.2, 0.6, { dx: 20 });
      ap(h, s.memo, 24, 0.1, 0.55);
      ap(h, s.pass, 25, 0.3, 0.5, { from: 0.6 }); ap(h, s.same, 25, 1.4, 0.55, { from: 1 });
      ap(h, s.ask, 26, 0.1, 0.55, { dy: 20 });
    }
  };

  /* ------------------------------------------------------------------ 7. meta-prompting */
  SCENES.s07 = {
    build(h) {
      const s = { A: h.group(), L: h.group(), G: h.group(), P: h.group(), Q: h.group() };
      caption(h, 'Source: ReqElicitGym benchmark (Jin and co-authors), arXiv, February 2026.');
      const A = s.A;
      s.bot = h.group(A);
      h.bot(520, 560, 1.6, { parent: s.bot });
      name(h, 'Model', 520, 720, { parent: s.bot, size: 34 });
      s.doc = h.group(A);
      h.doc(1400, 560, 280, 280, { parent: s.doc, accent: C.navy });
      name(h, 'Prompt', 1400, 750, { parent: s.doc, size: 34 });
      s.help = h.arrow(660, 560, 1230, 560, { w: 14, parent: A });
      s.term = name(h, 'Meta-prompting', 960, 290, { parent: A, size: 76 });
      s.def = tile(h, 960, 880, 1100, 90, 'Using a model to draft or improve a prompt', { size: 34, parent: A, fill: C.tint1, shadow: false });
      s.dr = name(h, 'Draft or improve', 945, 515, { parent: A });

      const L = s.L;
      const nodes = [['Draft questions', 960, 290], ['Check and edit', 1500, 490], ['Ask the client', 1300, 800], ['Find gaps', 620, 800], ['Refine prompt', 420, 490]];
      const D = 'M960,290 C1250,290 1500,360 1500,490 C1500,620 1440,800 1300,800 L620,800 C480,800 420,620 420,490 C420,360 670,290 960,290 Z';
      s.track = h.dotted(D, { parent: L, w: 8 });
      s.trackH = h.el('path', { d: D, fill: 'none', stroke: 'none' }, L);
      s.dot = h.circle(960, 290, 18, { fill: C.blue, parent: L });
      s.nodes = nodes.map(([t, x, y]) => tile(h, x, y, 380, 130, t, { size: 34, dy: -16, weight: 700, color: C.navy, parent: L }));
      s.who = [['Model', 960, 320], ['We review', 1500, 520], ['We ask', 1300, 830], ['Model', 620, 830], ['Model', 420, 520]]
        .map(([t, x, y]) => small(h, t, x, y, { parent: L }));
      s.mid = name(h, 'Meta-prompting loop', 960, 545, { parent: L, size: 34 });

      const G = s.G;
      s.lim = name(h, 'Coverage has limits', 960, 240, { parent: G, size: 44 });
      s.bn = small(h, 'ReqElicitGym benchmark, February 2026', 960, 310, { parent: G, size: 32 });
      s.seven = h.group(G);
      for (let k = 0; k < 7; k++) h.bot(230 + 100 * k, 500, 0.55, { parent: s.seven });
      name(h, 'Seven models', 530, 600, { parent: s.seven });
      s.cli = h.group(G);
      h.person(1550, 480, 1.0, { parent: s.cli });
      name(h, 'Simulated website client', 1550, 600, { parent: s.cli });
      s.q = h.dotted('M920,500 L1440,500', { parent: G, w: 8 });
      s.bar = h.group(G);
      h.el('rect', { x: 360, y: 710, width: 1200, height: 56, rx: 28, fill: C.tint2 }, s.bar);
      s.fill = h.el('rect', { x: 360, y: 710, width: 0, height: 56, rx: 28, fill: C.blue }, s.bar);
      h.line('M960,690 L960,786', { parent: s.bar, w: 6, color: C.navy });
      name(h, 'Half', 960, 665, { parent: s.bar, size: 28 });
      s.few = name(h, 'Fewer than half of unstated requirements found', 960, 825, { parent: G, size: 34 });

      const P = s.P;
      s.sc = tile(h, 500, 500, 560, 220, ['101 simulated', 'scenarios'], { size: 44, weight: 700, color: C.navy, parent: P });
      s.coo = h.group(P);
      h.person(1400, 470, 1.2, { parent: s.coo, color: C.navy });
      name(h, 'A real COO interview', 1400, 620, { parent: s.coo, size: 32 });
      s.no = h.group(P);
      h.dotted('M800,500 L1200,500', { parent: s.no, w: 8 });
      h.circle(1000, 500, 46, { fill: C.navy, parent: s.no });
      h.label('?', 1000, 502, { size: 52, weight: 700, color: C.white, parent: s.no });
      small(h, 'No prediction', 1000, 590, { parent: s.no, size: 30 });
      s.drafts = h.group(P);
      [0, 1, 2].forEach(i => h.doc(760 + 200 * i, 820, 160, 140, { parent: s.drafts }));
      warn(h, 960, 830, 420, 64, 'Questions are drafts', { parent: s.drafts });

      const Q = s.Q;
      s.pr = h.group(Q); s.ex = h.group(Q); s.end = h.group(Q);
      h.card(960, 500, 1400, 420, { parent: s.pr, stroke: C.blue, sw: 4 });
      pill(h, 960, 290, 360, 60, 'Practical instruction', { parent: s.pr });
      s.i1 = h.label('“Read these de-identified notes.', 960, 420, { size: 44, weight: 600, color: C.ink, parent: s.pr });
      s.i2 = h.group(s.pr);
      h.label('List unresolved terms, and', 960, 510, { size: 44, weight: 600, color: C.ink, parent: s.i2 });
      h.label('propose a neutral probe for each.”', 960, 580, { size: 44, weight: 600, color: C.ink, parent: s.i2 });
      s.m = h.group(s.ex);
      h.bot(300, 370, 0.9, { parent: s.m });
      name(h, 'Model proposes', 300, 480, { parent: s.m, size: 28 });
      tile(h, 1100, 370, 1100, 130, '“Why is the team late?”', { size: 40, parent: s.m, fill: C.tint1 });
      s.r = h.group(s.ex);
      h.person(300, 650, 0.9, { parent: s.r });
      name(h, 'We rewrite', 300, 760, { parent: s.r, size: 28 });
      tile(h, 1100, 650, 1100, 130, '“When did this file first wait, if at all?”', { size: 40, weight: 700, color: C.navy, parent: s.r, stroke: C.blue, sw: 5 });
      s.pres = ['No fault presumed', 'No delay presumed'].map((t, i) => soft(h, 850 + 500 * i, 820, 420, 64, t, { parent: s.ex }));
      // closing checks
      s.chk = h.group(s.end); s.meas = h.group(s.end); s.conf = h.group(s.end);
      h.doc(420, 380, 190, 170, { parent: s.chk });
      name(h, 'Draft questions', 420, 505, { parent: s.chk, size: 28 });
      warn(h, 960, 330, 520, 68, 'Check for leading questions', { parent: s.chk });
      h.el('circle', { cx: 1540, cy: 370, r: 70, fill: 'none', stroke: C.tint3, 'stroke-width': 6, 'stroke-dasharray': '12 10' }, s.chk);
      name(h, 'Missing stakeholder?', 1540, 505, { parent: s.chk, size: 28 });
      h.bot(420, 760, 1.0, { parent: s.meas });
      tile(h, 850, 760, 420, 120, 'Proposed measure', { size: 32, parent: s.meas, fill: C.tint1 });
      h.arrow(1085, 760, 1330, 760, { w: 12, parent: s.conf });
      h.person(1480, 740, 1.0, { parent: s.conf, color: C.navy });
      name(h, 'Client confirms', 1480, 880, { parent: s.conf, size: 32 });
      return s;
    },
    update(h, s) {
      phases(h, [s.A, s.L, s.G, s.P, s.Q], [0, 3, 9, 13, 16]);
      ap(h, s.bot, 0, 0.1, 0.55); ap(h, s.help, 0, 0.8, 0.5, { from: 1, dx: -20 }); ap(h, s.doc, 0, 1.2, 0.55);
      ap(h, s.term, 1, 0.3, 0.6, { dy: -20 });
      ap(h, s.def, 2, 0.1, 0.55, { dy: 14 }); ap(h, s.dr, 2, 1.6, 0.55, { from: 1 });
      const at = [[3, 0.7], [5, 1.4], [6, 0.2], [7, 0.2], [8, 0.2]];
      s.nodes.forEach((n, i) => { ap(h, n, at[i][0], at[i][1], 0.55); fade(h, s.who[i], at[i][0], at[i][1] + 0.3); });
      ap(h, s.track, 4, 0.4, 0.8, { from: 1 });
      ap(h, s.mid, 4, 1.6, 0.55, { from: 1 });
      const q = h.seg(8, 1.0, 2.4);
      const pt = h.along(s.trackH, q);
      h.set(s.dot, { x: pt.x - 960, y: pt.y - 290, o: h.seg(8, 0.9, 0.3) * (1 - h.seg(8, 3.1, 0.3)) });
      ap(h, s.lim, 9, 0.6, 0.55);
      ap(h, s.bn, 10, 0.1, 0.55, { from: 1 });
      ap(h, s.seven, 11, 0.1, 0.55, { from: 1 }); ap(h, s.q, 11, 0.9, 0.5, { from: 1 }); ap(h, s.cli, 11, 1.3, 0.55);
      ap(h, s.bar, 12, 0, 0.55, { from: 1 });
      const f = h.seg(12, 0.5, 1.2);
      s.fill.setAttribute('width', 540 * f); h.set(s.fill, { o: f > 0 ? 1 : 0 });
      ap(h, s.few, 12, 1.4, 0.55, { from: 1 });
      ap(h, s.sc, 13, 0.6, 0.55);
      ap(h, s.coo, 14, 0.1, 0.55); ap(h, s.no, 14, 1.0, 0.55, { from: 1 });
      ap(h, s.drafts, 15, 0.3, 0.6, { dy: 24 });
      h.set(s.pr, { o: h.seg(16, 0.6, 0.55) * (1 - h.seg(18, 0, 0.45)) });
      fade(h, s.i1, 16, 0.9); fade(h, s.i2, 17, 0.1);
      h.set(s.ex, { o: 1 - h.seg(21, 0, 0.45) });
      ap(h, s.m, 18, 0.55, 0.55);
      ap(h, s.r, 19, 0.2, 0.55, { dy: 20 });
      s.pres.forEach((p, i) => ap(h, p, 20, 0.2 + 0.8 * i, 0.5));
      ap(h, s.chk, 21, 0.55, 0.55, { from: 1 });
      ap(h, s.meas, 22, 0.1, 0.55, { from: 1, dx: -20 });
      ap(h, s.conf, 23, 0.4, 0.6, { from: 1 });
    }
  };

  /* ------------------------------------------------------------------ 8. summary */
  SCENES.s08 = {
    build(h) {
      const s = { A: h.group(), E: h.group(), O: h.group() };
      const T = ['Discovery finds what is true first', 'One symptom can have several causes', 'Neutral questions ask for real cases',
        'Cause, constraints and KPIs fill the prompt', 'A model drafts, and the client confirms'];
      const Y = [270, 420, 570, 720, 870];
      s.pts = T.map((t, i) => {
        const g = h.group(), on = h.group();
        h.card(610, Y[i], 1000, 120, { parent: g });
        h.card(610, Y[i], 1000, 120, { parent: on, fill: 'none', stroke: C.blue, sw: 5, shadow: false });
        h.circle(180, Y[i], 36, { fill: C.navy, parent: g });
        h.label(String(i + 1), 180, Y[i] + 1, { size: 32, weight: 700, color: C.white, parent: g });
        h.label(t, 245, Y[i], { anchor: 'start', size: 34, weight: 700, color: C.navy, parent: g });
        return { g, on };
      });
      const A = s.A;
      tile(h, 1500, 560, 520, 240, ['“Claims are', 'too slow”'], { size: 40, weight: 700, color: C.navy, parent: A, stroke: C.tint3, sw: 4 });
      warn(h, 1500, 440, 260, 60, 'Symptom', { parent: A });
      // points three to five each get their own picture
      s.N = h.group(); s.M = h.group(); s.K = h.group();
      tile(h, 1500, 560, 560, 240, ['“What would change', 'a decision?”'], { size: 38, weight: 700, color: C.navy, parent: s.N, stroke: C.blue, sw: 4 });
      pill(h, 1500, 440, 320, 60, 'Neutral question', { parent: s.N });
      s.map = [['Cause', 'Goal'], ['Constraints', 'Context'], ['KPIs', 'Success']].map(([a, b], i) => {
        const g = h.group(s.M), y = 380 + 170 * i;
        tile(h, 1325, y, 250, 100, a, { size: 28, parent: g, fill: C.tint1 });
        h.arrow(1460, y, 1550, y, { w: 10, parent: g, color: C.blue });
        tile(h, 1685, y, 250, 100, b, { size: 32, weight: 700, color: C.navy, parent: g });
        return g;
      });
      s.draft = h.group(s.K); s.okay = h.group(s.K);
      h.bot(1360, 420, 0.9, { parent: s.draft });
      h.doc(1640, 420, 190, 150, { parent: s.draft });
      name(h, 'Model drafts', 1500, 540, { parent: s.draft });
      h.arrow(1500, 590, 1500, 680, { w: 12, parent: s.okay });
      h.person(1500, 760, 0.9, { parent: s.okay, color: C.navy });
      name(h, 'Client confirms', 1500, 885, { parent: s.okay });
      const E = s.E;
      s.e1 = h.group(E); s.e2 = h.group(E);
      tile(h, 1500, 420, 520, 160, 'An answer', { size: 36, parent: s.e1 });
      pill(h, 1500, 510, 340, 60, 'With evidence', { parent: s.e1 });
      tile(h, 1500, 700, 520, 160, 'An answer', { size: 36, parent: s.e2 });
      warn(h, 1500, 790, 340, 60, 'Confidence only', { parent: s.e2 });
      const O = s.O;
      s.m = h.group(O); s.f = h.group(O);
      h.bot(1500, 340, 1.0, { parent: s.m });
      name(h, 'Model output', 1500, 450, { parent: s.m });
      s.eq = [1360, 1640].map(x => h.doc(x, 560, 220, 130, { parent: s.m }));
      s.arr = h.arrow(1500, 645, 1500, 755, { w: 12, parent: s.f });
      tile(h, 1500, 840, 460, 130, 'Known facts', { size: 38, weight: 700, color: C.navy, parent: s.f, fill: C.tint1 });
      return s;
    },
    update(h, s) {
      const dimAt = [2, 4, 6, 8, 10];
      s.pts.forEach((p, i) => {
        ap(h, p.g, 2 * i, 0.1, 0.55, { dx: -24 });
        const lit = h.seg(2 * i + 1, 0.1, 0.5) * (1 - h.seg(dimAt[i], 0, 0.4));
        h.set(p.on, { o: clamp(lit + h.seg(13, 0.6, 0.6)) });
      });
      h.set(s.A, { o: h.seg(0, 0.6, 0.6) * (1 - h.seg(4, 0, 0.45)) });
      h.set(s.N, { o: h.seg(4, 0.5, 0.55) * (1 - h.seg(6, 0, 0.45)) });
      h.set(s.M, { o: 1 - h.seg(8, 0, 0.45) });
      ap(h, s.map[0], 6, 0.55, 0.5); ap(h, s.map[1], 7, 0.1, 0.5); ap(h, s.map[2], 7, 1.8, 0.5);
      h.set(s.K, { o: 1 - h.seg(10, 0, 0.45) });
      ap(h, s.draft, 8, 0.55, 0.55);
      ap(h, s.okay, 9, 0.1, 0.55, { dy: 16 });
      h.set(s.E, { o: 1 - h.seg(12, 0, 0.45) });
      ap(h, s.e1, 10, 0.55, 0.55, { dx: 30 }); ap(h, s.e2, 11, 0.1, 0.55, { dx: 30 });
      ap(h, s.m, 12, 0.55, 0.55);
      ap(h, s.f, 13, 0.2, 0.6, { dy: 20 });
    }
  };
})();
