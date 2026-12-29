/* scenes.js for Prompting, Discovery and Evaluations: How Models Behave.
 * One SCENES.<id> per scene in script.json (intro and outro come from intro_outro.js).
 * Line indexes are 0-based. Elements fade and slide in place; nothing is CSS-scaled.
 */
(function () {
  const C = GL.C, clamp = GL.clamp;

  /* ------------------------------------------------------------------ helpers */
  function tile(h, cx, cy, w, hh, lines, o = {}) {
    const g = h.group(o.parent);
    h.card(cx, cy, w, hh, { r: o.r === undefined ? 20 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
    const arr = Array.isArray(lines) ? lines : [lines];
    const size = o.size || 30, lh = o.lh || size * 1.35;
    arr.forEach((s, i) => h.label(s, cx, cy + (i - (arr.length - 1) / 2) * lh,
      { size, weight: o.weight || 600, color: o.color || C.ink, parent: g }));
    return g;
  }
  function pill(h, cx, cy, w, hh, s, o = {}) {
    return tile(h, cx, cy, w, hh, s, {
      r: hh / 2, fill: o.fill || C.navy, stroke: o.stroke || o.fill || C.navy, color: o.color || C.white,
      size: o.size || 28, weight: 700, shadow: o.shadow, parent: o.parent
    });
  }
  const soft = (h, cx, cy, w, hh, s, o = {}) => pill(h, cx, cy, w, hh, s, Object.assign({ fill: C.tint1, stroke: C.tint3, color: C.navy }, o));
  function ring(h, cx, cy, w, hh, o = {}) {
    return h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: o.r === undefined ? 24 : o.r, fill: 'none',
      stroke: o.color || C.blue, 'stroke-width': o.sw || 6, 'stroke-dasharray': o.dash || null }, o.parent);
  }
  /* arrow that returns its group */
  const arrow = (h, x1, y1, x2, y2, o = {}) => h.arrow(x1, y1, x2, y2, Object.assign({ w: 10 }, o));
  /* fade and slide, anchored to a line */
  function ap(h, el, i, off = 0, d = 0.6, o = {}) {
    const p = h.seg(i, off, d, 'out');
    h.set(el, { o: p * (o.max === undefined ? 1 : o.max), x: (o.dx || 0) * (1 - p), y: (o.dy === undefined ? 20 : o.dy) * (1 - p) });
    return p;
  }
  /* visible from line a (optionally until line b) */
  function show(h, el, a, off = 0, b, max = 1) {
    let o = h.seg(a, off, 0.6);
    if (b !== undefined) o *= 1 - h.seg(b, 0, 0.5);
    h.set(el, { o: o * max });
    return o;
  }
  const out = (h, el, b) => h.set(el, { o: 1 - h.seg(b, 0, 0.5) });
  const phaseIn = (h, el, i) => h.set(el, { o: h.seg(i, 0.55, 0.7) });
  /* 1 while line a..b is being spoken, faded at both ends */
  const during = (h, a, b) => h.seg(a, 0, 0.5) * (1 - h.seg(b + 1, 0, 0.4));

  /* ------------------------------------------------------------------ 1. cover */
  SCENES.s01 = {
    build(h) {
      const s = {};
      s.person = h.person(230, 500, 1.3);
      s.personLab = h.label('Team', 230, 660, { size: 34, weight: 700, color: C.navy });
      s.bot = h.bot(830, 500, 1.3);
      s.botLab = h.label('Language model', 830, 630, { size: 30, weight: 700, color: C.navy });
      s.req = tile(h, 520, 340, 340, 84, 'Identical request', { fill: C.tint1, stroke: C.tint3 });
      s.path = h.dotted('M340,500 L730,500', { w: 7 });
      s.fly = [0, 1].map(() => h.doc(370, 500, 80, 64));
      s.link = h.dotted('M930,500 C1010,500 1040,340 1130,340 M930,500 C1010,500 1040,660 1130,660', { w: 6 });
      const resp = (cy, name, widths) => {
        const g = h.group();
        h.card(1420, cy, 560, 220, { parent: g });
        h.label(name, 1420, cy - 68, { size: 34, weight: 700, color: C.navy, parent: g });
        widths.forEach((w, i) => h.el('rect', { x: 1190, y: cy - 30 + i * 26, width: w, height: 12, rx: 6, fill: C.tint2 }, g));
        return g;
      };
      s.r1 = resp(340, 'Response one', [430, 360]);
      s.r2 = resp(660, 'Response two', [300, 450]);
      s.c1 = pill(h, 1420, 404, 300, 54, 'High confidence', { size: 26, fill: C.blue });
      s.c2 = pill(h, 1420, 724, 300, 54, 'High confidence', { size: 26, fill: C.blue });
      s.n1 = tile(h, 1420, 486, 280, 48, 'No evidence', { size: 26, fill: C.white, stroke: C.grey, color: C.grey, shadow: false });
      s.n2 = tile(h, 1420, 806, 280, 48, 'No evidence', { size: 26, fill: C.white, stroke: C.grey, color: C.grey, shadow: false });
      s.o1 = ring(h, 1420, 340, 576, 236);
      s.o2 = ring(h, 1420, 660, 576, 236);
      s.infer = h.el('circle', { cx: 830, cy: 500, r: 112, fill: 'none', stroke: C.blue, 'stroke-width': 7 });
      s.p1 = soft(h, 510, 730, 420, 66, 'Next-token prediction');
      s.pa = arrow(h, 740, 730, 830, 730);
      s.p2 = soft(h, 950, 730, 220, 66, 'Sampling');
      s.q = [['What it returns', 420], ['How far to trust', 880], ['What it costs', 1340]].map(([t, x]) => pill(h, x, 940, 400, 76, t, { size: 30 }));
      return s;
    },
    update(h, s) {
      ap(h, s.person, 0, 0); ap(h, s.personLab, 0, 0.3);
      ap(h, s.bot, 0, 1.0); ap(h, s.botLab, 0, 1.3);
      ap(h, s.req, 1, 0);
      show(h, s.path, 1);
      s.fly.forEach((f, i) => {
        const p = h.seg(1, 0.2 + 1.2 * i, 1.0);
        h.set(f, { x: 360 * p, o: p > 0 && p < 1 ? 1 : 0 });
      });
      show(h, s.link, 1, 1.1);
      ap(h, s.r1, 1, 1.2); ap(h, s.r2, 1, 2.4);
      ap(h, s.c1, 2, 0); ap(h, s.c2, 2, 0.6);
      ap(h, s.n1, 3, 0); ap(h, s.n2, 3, 0.7);
      const o = during(h, 4, 5);
      h.set(s.o1, { o }); h.set(s.o2, { o: during(h, 4, 5) });
      show(h, s.infer, 6, 0);
      ap(h, s.p1, 7, 0); show(h, s.pa, 7, 0.6); ap(h, s.p2, 7, 1.0);
      ap(h, s.q[0], 8, 0.4); ap(h, s.q[1], 9, 0); ap(h, s.q[2], 9, 1.4);
    }
  };

  /* ------------------------------------------------------------------ 2. agenda */
  SCENES.s02 = {
    build(h) {
      const s = {};
      const Y = [290, 540, 710, 880];
      s.empty = Y.map(y => h.circle(170, y, 40, { fill: C.tint2 }));
      s.dot = Y.map((y, i) => {
        const g = h.group();
        h.circle(170, y, 40, { fill: C.navy, parent: g });
        h.label(String(i + 1), 170, y + 1, { size: 34, weight: 700, color: C.white, parent: g });
        return g;
      });
      s.txt = ['Define next-token prediction, token and context window', 'Compare direct, reasoning and hybrid models',
        'Explain why an identical prompt gives different outputs', 'Estimate a call’s cost and latency']
        .map((t, i) => h.label(t, 250, Y[i], { size: 40, weight: 700, color: C.ink, anchor: 'start' }));
      s.pills = [['Next-token prediction', 450, 400], ['Token', 750, 160], ['Context window', 1070, 320]]
        .map(([t, x, w]) => soft(h, x, 390, w, 62, t));
      s.lit = [[450, 400], [750, 160], [1070, 320]].map(([x, w]) => ring(h, x, 390, w + 12, 74, { r: 37, sw: 5 }));
      return s;
    },
    update(h, s) {
      ap(h, s.dot[0], 0, 0); show(h, s.empty[0], 0, 0, undefined, 0);
      for (let i = 1; i < 4; i++) show(h, s.empty[i], 1, 0.25 * (i - 1));
      const at = [2, 5, 6, 7];
      for (let i = 1; i < 4; i++) ap(h, s.dot[i], at[i], 0, 0.6, { dy: 0 });
      s.txt.forEach((t, i) => ap(h, t, at[i], 0.1, 0.6, { dy: 0, dx: 30 }));
      s.pills.forEach((p, i) => ap(h, p, 2, 1.0 + 0.8 * i));
      h.set(s.lit[0], { o: during(h, 3, 3) });
      h.set(s.lit[1], { o: during(h, 4, 4) });
      h.set(s.lit[2], { o: during(h, 4, 4) });
    }
  };

  /* ------------------------------------------------------------------ 3. objectives */
  SCENES.s03 = {
    build(h) {
      const s = {};
      const Y = [270, 390, 510, 630, 750, 870];
      s.empty = Y.map((y, i) => {
        const g = h.group();
        h.circle(150, y, 34, { fill: C.tint2, parent: g });
        h.label(String(i + 1), 150, y + 1, { size: 28, weight: 700, color: C.navy, parent: g });
        return g;
      });
      s.full = Y.map((y, i) => {
        const g = h.group();
        h.circle(150, y, 34, { fill: C.navy, parent: g });
        h.label(String(i + 1), 150, y + 1, { size: 28, weight: 700, color: C.white, parent: g });
        return g;
      });
      s.txt = ['Explain how language models behave', 'Describe what an agent is and adds', 'Walk through the agent loop',
        'Choose goals over scripted steps, using GCS', 'Judge when a prompt is enough, and run discovery', 'Evaluate outputs and detect hallucinations']
        .map((t, i) => h.label(t, 220, Y[i], { size: 32, weight: 700, color: C.ink, anchor: 'start' }));
      s.agent = tile(h, 1530, 390, 540, 120, ['Agent: a model that plans', 'and acts through tools'], { size: 28, fill: C.tint1, stroke: C.tint3 });
      s.agentRing = ring(h, 1530, 390, 552, 132);
      s.gcs = tile(h, 1530, 630, 540, 90, 'GCS: Goal, Context, Success', { size: 28, fill: C.tint1, stroke: C.tint3 });
      s.disc = tile(h, 1530, 810, 540, 120, ['Discovery: establish the', 'client’s actual problem'], { size: 28, fill: C.tint1, stroke: C.tint3 });
      s.discRing = ring(h, 1530, 810, 552, 132);
      return s;
    },
    update(h, s) {
      const at = [2, 3, 6, 7, 8, 11];
      s.full.forEach((e, i) => h.set(e, { o: h.seg(at[i], i === 0 ? 1.0 : 0, 0.5) }));
      /* line 1: the numbers light in order, then settle */
      s.empty.forEach((e, i) => {
        const p = h.seg(1, 0.25 * i, 0.3) * (1 - h.seg(1, 0.25 * i + 0.4, 0.3));
        h.set(e, { o: h.seg(0, 0.12 * i, 0.6) * (h.seg(at[i], i === 0 ? 1.0 : 0, 0.5) > 0 ? 0 : 1), y: -8 * p });
      });
      s.txt.forEach((t, i) => ap(h, t, at[i], i === 0 ? 1.0 : 0.1, 0.6, { dy: 0, dx: 30 }));
      ap(h, s.agent, 4, 0);
      h.set(s.agentRing, { o: during(h, 5, 5) });
      ap(h, s.gcs, 7, 1.2);
      ap(h, s.disc, 9, 0);
      h.set(s.discRing, { o: during(h, 10, 10) });
    }
  };

  /* ------------------------------------------------------------------ 4. next-token prediction */
  SCENES.s04 = {
    build(h) {
      const s = {};
      /* phase A: the mechanism */
      const A = h.group(); s.A = A;
      s.term = h.label('Next-token prediction', 960, 250, { size: 56, weight: 700, color: C.navy, parent: A });
      s.def = h.label('Predict the likeliest next text', 960, 320, { size: 32, weight: 600, color: C.ink, parent: A });
      s.seqLab = h.label('Sequence so far', 390, 480, { size: 28, weight: 700, color: C.grey, parent: A });
      const seq = h.group(A); s.seq = seq;
      [0, 1, 2].forEach(i => h.card(230 + i * 160, 560, 140, 80, { r: 14, fill: C.tint1, parent: seq }));
      [0, 1, 2].forEach(i => h.el('rect', { x: 190 + i * 160, y: 554, width: 80, height: 12, rx: 6, fill: C.tint3 }, seq));
      s.newTok = h.group(A);
      h.card(710, 560, 140, 80, { r: 14, fill: C.blue, parent: s.newTok });
      h.el('rect', { x: 670, y: 554, width: 80, height: 12, rx: 6, fill: C.white }, s.newTok);
      s.in = arrow(h, 800, 560, 880, 560, { parent: A });
      s.bot = h.bot(970, 560, 1.15, { parent: A });
      s.outA = arrow(h, 1060, 560, 1150, 560, { parent: A });
      s.bars = h.group(A);
      h.label('Candidate tokens', 1450, 430, { size: 28, weight: 700, color: C.grey, parent: s.bars });
      s.bar = [360, 220, 130].map((w, i) => h.el('rect', { x: 1220, y: 478 + i * 68, width: w, height: 40, rx: 12, fill: C.tint3 }, s.bars));
      s.pick = ring(h, 1400, 498, 384, 58, { r: 16, sw: 5, parent: A });
      s.loop = h.dotted('M1400,680 C1400,770 550,780 550,620', { w: 7, color: C.blue, parent: A });
      s.loopHead = h.el('path', { d: 'M536,640 L550,610 L566,638', fill: 'none', stroke: C.blue, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, A);
      s.mover = h.circle(0, 0, 14, { fill: C.blue }); A.appendChild(s.mover);
      s.path = h.el('path', { d: 'M1400,680 C1400,770 550,780 550,620', fill: 'none', stroke: 'none' }, A);
      s.t1 = soft(h, 560, 860, 500, 66, 'Training rewards likelihood', { parent: A });
      s.t2 = soft(h, 1340, 860, 500, 66, 'Accuracy not guaranteed', { parent: A });
      s.f1 = pill(h, 560, 860, 300, 66, 'Fluent', { parent: A, fill: C.blue });
      s.f2 = pill(h, 1340, 860, 300, 66, 'Unverified', { parent: A });
      s.f1r = ring(h, 560, 860, 316, 82, { r: 41, parent: A });
      s.sor = h.group(A);
      h.server(1700, 800, 140, { parent: s.sor });
      h.label('System of record', 1690, 900, { size: 28, weight: 700, color: C.navy, parent: s.sor });
      h.label('No link', 1600, 720, { size: 28, weight: 700, color: C.grey, parent: s.sor });
      s.fals = tile(h, 960, 960, 520, 74, 'False claims can pass', { fill: C.white, stroke: C.yellow, sw: 4, parent: A });

      /* phase B: the case */
      const B = h.group(); s.B = B;
      s.ill = pill(h, 960, 240, 380, 62, 'Illustrative case', { parent: B });
      s.coo = h.person(300, 560, 1.2, { parent: B });
      s.cooLab = h.label('Chief operating officer', 300, 700, { size: 30, weight: 700, color: C.navy, parent: B });
      s.insurer = h.label('Mid-size general insurer', 300, 746, { size: 26, weight: 600, color: C.grey, parent: B });
      s.says = tile(h, 300, 390, 420, 84, 'Claims are too slow', { fill: C.tint1, stroke: C.tint3, parent: B, size: 32 });
      s.pr = [['Complaints rising', 300], ['Regulator asking', 660], ['AI wanted this quarter', 1070]]
        .map(([t, x], i) => soft(h, x, 870, i === 2 ? 410 : 320, 68, t, { parent: B }));
      s.fde = h.person(960, 560, 1.2, { parent: B, color: C.navy });
      s.fdeLab = h.label('Forward Deployed Engineer', 960, 700, { size: 30, weight: 700, color: C.navy, parent: B });
      s.work = h.dotted('M420,570 L850,570', { w: 7, parent: B });
      s.workLab = h.label('Builds alongside', 640, 535, { size: 26, weight: 700, color: C.grey, parent: B });
      s.ask = arrow(h, 1080, 570, 1480, 570, { parent: B });
      s.assist = h.bot(1600, 570, 1.2, { parent: B });
      s.assistLab = h.label('Assistant', 1600, 700, { size: 30, weight: 700, color: C.navy, parent: B });
      s.q = tile(h, 1360, 390, 500, 84, '“Why are claims slow?”', { parent: B, size: 32 });

      /* phase C: the completion */
      const D = h.group(); s.D = D;
      s.ill2 = pill(h, 960, 240, 380, 62, 'Illustrative case', { parent: D });
      s.stem = tile(h, 500, 480, 800, 120, '', { parent: D });
      s.stemText = h.label('Claims are slow because', 430, 480, { size: 36, weight: 700, color: C.navy, parent: D });
      s.blank = h.el('rect', { x: 700, y: 502, width: 160, height: 5, rx: 2, fill: C.tint3 }, D);
      s.stem2 = h.label('staffing', 780, 480, { size: 36, weight: 700, color: C.blue, parent: D });
      s.cands = ['staffing', 'volume', 'weather'].map((t, i) => soft(h, 1430, 350 + 130 * i, 320, 80, t, { parent: D, size: 32 }));
      s.candRing = ring(h, 1430, 350, 336, 96, { r: 48, parent: D });
      s.choose = arrow(h, 1255, 350, 890, 460, { parent: D, color: C.blue });
      s.rec = tile(h, 500, 720, 740, 100, 'No case record links staffing', { fill: C.white, stroke: C.grey, color: C.grey, parent: D, size: 30 });
      s.sure = pill(h, 500, 340, 360, 66, 'Sounds confident', { parent: D, fill: C.blue });
      const wg = h.group(D); s.warn = wg;
      h.card(960, 900, 620, 100, { stroke: C.yellow, sw: 5, parent: wg });
      wg.appendChild(h.badge(720, 900, 'warn', 30));
      h.label('No supporting evidence', 990, 900, { size: 34, weight: 700, color: C.ink, parent: wg });
      return s;
    },
    update(h, s) {
      out(h, s.A, 11);
      h.set(s.B, { o: h.seg(11, 0.55, 0.7) * (1 - h.seg(19, 0, 0.5)) });
      phaseIn(h, s.D, 19);
      ap(h, s.bot, 0, 0); ap(h, s.outA, 3, 0, 0.5, { dy: 0 });
      ap(h, s.def, 1, 0.2);
      ap(h, s.seq, 1, 0); ap(h, s.seqLab, 1, 0.2); ap(h, s.in, 1, 0.8, 0.5, { dy: 0 });
      ap(h, s.term, 2, 0);
      ap(h, s.bars, 3, 0.4);
      s.bar.forEach((b, i) => b.setAttribute('width', Math.max(1, [360, 220, 130][i] * h.seg(3, 0.8 + 0.25 * i, 0.8))));
      show(h, s.pick, 4);
      s.bar[0].setAttribute('fill', h.seg(4, 0, 0.3) > 0.5 ? C.blue : C.tint3);
      show(h, s.loop, 4, 0.6); show(h, s.loopHead, 4, 1.4);
      const m = h.seg(4, 0.6, 1.4);
      const pt = h.along(s.path, m);
      h.set(s.mover, { x: pt.x, y: pt.y, o: m > 0 && m < 1 ? 1 : 0 });
      ap(h, s.newTok, 4, 1.9);
      show(h, s.t1, 5, 0, 7); show(h, s.t2, 6, 0, 7);
      show(h, s.f1, 7, 0.55); show(h, s.f2, 7, 1.0);
      h.set(s.f1r, { o: during(h, 8, 8) });
      ap(h, s.sor, 9, 0);
      ap(h, s.fals, 10, 0);

      ap(h, s.ill, 11, 0.7);
      ap(h, s.coo, 12, 0); ap(h, s.cooLab, 12, 0.2); ap(h, s.insurer, 12, 1.4);
      ap(h, s.says, 13, 0);
      ap(h, s.pr[0], 14, 0); ap(h, s.pr[1], 14, 1.2); ap(h, s.pr[2], 15, 0);
      ap(h, s.fde, 16, 0); ap(h, s.fdeLab, 16, 0.2);
      show(h, s.work, 17); show(h, s.workLab, 17, 0.3);
      ap(h, s.assist, 18, 0); ap(h, s.assistLab, 18, 0.1); show(h, s.ask, 18, 0.4); ap(h, s.q, 18, 0.8);

      ap(h, s.ill2, 19, 0.7, 0.6, { dy: 0 });
      ap(h, s.stem, 19, 0.6);
      s.cands.forEach((c, i) => ap(h, c, 19, 1.8 + 0.5 * i));
      const filled = h.seg(20, 2.0, 0.4);
      const filledIn = h.seg(20, 2.45, 0.5);
      h.set(s.stemText, { o: h.seg(19, 0.6, 0.6) });
      h.set(s.blank, { o: h.seg(19, 0.9, 0.6) * (1 - filled) });
      h.set(s.stem2, { o: filledIn });
      show(h, s.candRing, 20, 1.0); show(h, s.choose, 20, 1.4);
      ap(h, s.rec, 21, 0);
      ap(h, s.sure, 22, 0);
      ap(h, s.warn, 23, 0);
    }
  };

  /* ------------------------------------------------------------------ 5. token */
  SCENES.s05 = {
    build(h) {
      const s = {};
      const A = h.group(); s.A = A;
      s.bot = h.bot(380, 330, 1.0, { parent: A });
      s.one = arrow(h, 480, 330, 600, 330, { parent: A });
      s.tok = soft(h, 710, 330, 170, 80, 'token', { parent: A, size: 34 });
      s.term = h.label('Token', 1270, 300, { size: 80, weight: 700, color: C.navy, parent: A });
      s.def = h.label('A piece of text the model reads', 1270, 390, { size: 34, weight: 600, parent: A });
      s.k = [['Word', 260, 220], ['Part of word', 560, 300], ['Punctuation', 890, 290], ['Space + fragment', 1260, 370], ['Digit group', 1630, 290]]
        .map(([t, x, w]) => soft(h, x, 580, w, 74, t, { parent: A }));
      s.enc = tile(h, 620, 780, 480, 96, 'Encoding: text to tokens', { parent: A, fill: C.navy, color: C.white, size: 30 });
      s.enc2 = tile(h, 1300, 780, 480, 96, 'Another model family', { parent: A, size: 30 });

      const B = h.group(); s.B = B;
      s.same = tile(h, 960, 270, 420, 110, '2 + 2 = 4', { parent: B, size: 52, weight: 700, color: C.navy });
      s.sameLab = h.label('Identical text', 960, 360, { size: 28, weight: 700, color: C.grey, parent: B });
      s.sameRing = ring(h, 960, 270, 436, 126, { parent: B });
      const cells = (y, arr, x0) => arr.map((t, i) => {
        const g = h.group(B), cx = x0 + i * 130;
        const space = t.startsWith('_'), txt = space ? t.slice(1) : t;
        h.card(cx, y, 116, 100, { r: 16, parent: g });
        if (space) h.el('path', { d: `M${cx - (txt ? 40 : 22)},${y + 14} v14 h${txt ? 28 : 44} v-14`, fill: 'none', stroke: C.blue, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
        if (txt) h.label(txt, cx + (space ? 14 : 0), y, { size: 46, weight: 700, color: C.navy, parent: g });
        const hi = ring(h, cx, y, 124, 108, { r: 18, parent: B });
        return { g, hi, space: space, digit: /\d/.test(t) };
      });
      s.e1 = h.el('rect', { x: 372, y: 446, width: 916, height: 118, rx: 20, fill: 'none', stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '10 10' }, B);
      s.e2 = h.el('rect', { x: 372, y: 646, width: 916, height: 118, rx: 20, fill: 'none', stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '10 10' }, B);
      s.r1 = cells(505, ['2', '_+', '_2', '_=', '_4'], 440);
      s.r2 = cells(705, ['2', '_+', '_', '2', '_=', '_', '4'], 440);
      s.l1 = h.label('Five tokens', 1520, 505, { size: 40, weight: 700, color: C.navy, parent: B });
      s.l2 = h.label('Seven tokens', 1520, 705, { size: 40, weight: 700, color: C.navy, parent: B });
      s.two = h.label('Two encodings', 250, 605, { size: 30, weight: 700, color: C.grey, parent: B });
      s.g1 = ring(h, 700, 505, 670, 132, { parent: B });
      s.g2 = ring(h, 830, 705, 930, 132, { parent: B });
      s.take = tile(h, 960, 910, 1180, 90, 'Count tokens with the deployed model’s encoding.', { parent: B, fill: C.navy, color: C.white, size: 34, weight: 700 });
      s.under = h.el('rect', { x: 370, y: 968, width: 1180, height: 8, rx: 4, fill: C.blue }, B);
      s.cap = ring(h, 960, 610, 1730, 410, { parent: B, sw: 7 });

      // the claim-number illustration (lines 12 to 18)
      const K = h.group(); s.K = K;
      s.kLab = h.label('Claim number (illustrative)', 960, 255, { size: 30, weight: 700, color: C.grey, parent: K });
      s.kNum = tile(h, 960, 345, 420, 110, '12345', { parent: K, size: 56, weight: 700, color: C.navy });
      s.kRing = ring(h, 960, 345, 436, 126, { parent: K });
      s.kFrom = soft(h, 960, 455, 440, 66, 'From the claims export', { parent: K });
      const cell = (cx, cy, w, t) => tile(h, cx, cy, w, 100, t, { parent: K, size: 46, weight: 700, color: C.navy, r: 16, stroke: C.tint3 });
      s.ka = [cell(850, 590, 260, '123'), cell(1100, 590, 200, '45')];
      s.kaL = h.label('One encoding', 390, 590, { size: 30, weight: 700, color: C.grey, parent: K });
      s.kaR = h.label('Two tokens', 1520, 590, { size: 40, weight: 700, color: C.navy, parent: K });
      s.kb = ['1', '2', '3', '4', '5'].map((t, i) => cell(700 + i * 130, 735, 116, t));
      s.kbL = h.label('Another encoding', 390, 735, { size: 30, weight: 700, color: C.grey, parent: K });
      s.kbR = h.label('Five tokens', 1520, 735, { size: 40, weight: 700, color: C.navy, parent: K });
      s.kEff = tile(h, 960, 890, 1000, 90, 'Digit grouping changed addition accuracy', { parent: K, fill: C.navy, color: C.white, size: 34, weight: 700 });
      s.kSrc = h.label('Singh and Strouse, 2024, in the models they tested', 960, 975, { size: 24, weight: 500, color: C.grey, parent: K });
      return s;
    },
    update(h, s) {
      out(h, s.A, 6);
      // the sum gives way to the claim number, then returns for the takeaway
      h.set(s.B, { o: h.seg(6, 0.45, 0.5) * (1 - h.seg(11, 0, 0.4)) + h.seg(18, 0.45, 0.5) });
      h.set(s.K, { o: h.seg(11, 0.45, 0.5) * (1 - h.seg(18, 0, 0.4)) });
      ap(h, s.kLab, 11, 0.5); ap(h, s.kNum, 11, 0.7);
      h.set(s.kRing, { o: during(h, 12, 12) });
      ap(h, s.kFrom, 13, 0);
      ap(h, s.kaL, 14, 0); s.ka.forEach((c, i) => ap(h, c, 14, 0.3 + 0.3 * i)); ap(h, s.kaR, 14, 1.2);
      ap(h, s.kbL, 15, 0); s.kb.forEach((c, i) => ap(h, c, 15, 0.3 + 0.2 * i)); ap(h, s.kbR, 15, 1.4);
      ap(h, s.kEff, 17, 0); ap(h, s.kSrc, 17, 0.4);
      ap(h, s.bot, 0, 0); ap(h, s.one, 0, 0.5, 0.5, { dy: 0 }); ap(h, s.tok, 0, 0.9, 0.6, { dy: 0, dx: -60 });
      ap(h, s.term, 1, 0); ap(h, s.def, 1, 0.6);
      const at = [[2, 0], [2, 1.0], [2, 2.0], [3, 0], [3, 1.4]];
      s.k.forEach((k, i) => ap(h, k, at[i][0], at[i][1]));
      ap(h, s.enc, 4, 0); ap(h, s.enc2, 5, 0);

      ap(h, s.same, 6, 0.7); ap(h, s.sameLab, 6, 1.0);
      show(h, s.e1, 7, 0, 9); show(h, s.e2, 7, 0.4, 9);
      h.set(s.sameRing, { o: during(h, 8, 8) });
      s.r1.forEach((c, i) => ap(h, c.g, 9, 0.5 + 0.2 * i));
      s.r2.forEach((c, i) => ap(h, c.g, 9, 2.0 + 0.2 * i));
      ap(h, s.l1, 9, 1.5); ap(h, s.two, 9, 2.0); ap(h, s.l2, 9, 3.4);
      const spaceHi = during(h, 10, 10), digitHi = 0;
      s.r1.forEach(c => h.set(c.hi, { o: Math.max(c.space ? spaceHi : 0, c.digit ? digitHi : 0) }));
      s.r2.forEach(c => h.set(c.hi, { o: Math.max(c.space ? spaceHi : 0, c.digit ? digitHi : 0) }));
      h.set(s.g1, { o: 0 });
      h.set(s.g2, { o: 0 });
      ap(h, s.take, 18, 0.4);
      h.set(s.under, { o: during(h, 19, 19) });
      show(h, s.cap, 20, 0.2);
    }
  };

  /* ------------------------------------------------------------------ 6. context window */
  SCENES.s06 = {
    build(h) {
      const s = {};
      s.frame = h.el('rect', { x: 500, y: 290, width: 800, height: 720, rx: 30, fill: C.tint1, stroke: C.navy, 'stroke-width': 6 });
      s.lit = h.el('rect', { x: 500, y: 290, width: 800, height: 720, rx: 30, fill: 'none', stroke: C.blue, 'stroke-width': 14 });
      s.def = h.label('The text one call can hold', 900, 240, { size: 36, weight: 700, color: C.navy });
      const names = ['Instructions', 'History', 'Claims export', 'Question', 'Output'];
      s.blocks = names.map((t, i) => tile(h, 900, 370 + 140 * i, 700, 112, t, { size: 34, weight: 700, color: C.navy }));
      s.rings = names.map((t, i) => ring(h, 900, 370 + 140 * i, 714, 126, { r: 26 }));
      s.old = tile(h, 1570, 880, 420, 112, 'Older history', { size: 34, fill: C.white, stroke: C.grey, color: C.grey, shadow: false });
      s.fall = h.dotted('M1310,330 C1500,340 1570,560 1570,790', { w: 7, color: C.grey });
      s.back = h.dotted('M1570,810 C1560,620 1450,510 1270,510', { w: 7, color: C.blue });
      s.backHead = h.el('path', { d: 'M1296,492 L1262,510 L1296,530', fill: 'none', stroke: C.blue, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      s.marks = ['Start', 'Middle', 'End'].map((t, i) => {
        const g = h.group(), y = 370 + 280 * i;
        h.label(t, 300, y, { size: 34, weight: 700, color: C.navy, parent: g });
        g.appendChild(arrow(h, 380, y, 488, y));
        return g;
      });
      s.sent = h.el('rect', { x: 620, y: 684, width: 560, height: 14, rx: 8, fill: C.yellow });
      s.gap = h.el('rect', { x: 610, y: 678, width: 580, height: 26, rx: 13, fill: 'none', stroke: C.grey, 'stroke-width': 3, 'stroke-dasharray': '8 8' });
      return s;
    },
    update(h, s) {
      ap(h, s.frame, 0, 0, 0.7, { dy: 0 });
      ap(h, s.def, 1, 0);
      const at = [[2, 0.0], [2, 1.2], [2, 2.6], [3, 0.0], [3, 1.4]];
      /* history dims while the call is stateless, then is resent */
      const gone = h.seg(6, 0, 0.6) * (1 - h.seg(9, 0.9, 0.8));
      s.blocks.forEach((b, i) => {
        const p = h.seg(at[i][0], at[i][1], 0.6, 'out');
        let o = p;
        if (i === 1) o *= 1 - 0.85 * gone;
        if (i !== 0 && i !== 4) o *= 1 - 0.5 * during(h, 14, 14);
        if (i === 1) o *= 1 - 0.3 * during(h, 7, 7);
        h.set(b, { y: -50 * (1 - p), o });
      });
      h.set(s.lit, { o: Math.max(0.6 * during(h, 4, 4), 0.6 * during(h, 20, 20), 0.5 * during(h, 7, 7)) });
      const fp = h.seg(4, 1.4, 1.2, 'inOut');
      h.set(s.fall, { o: fp * (1 - h.seg(6, 0, 0.5)) });
      h.set(s.old, { x: -240 * (1 - fp), y: -500 * (1 - fp) * 0.2, o: h.seg(4, 1.6, 0.8) * (0.75 - 0.25 * h.seg(5, 1.2, 0.8)) });
      show(h, s.back, 9, 0, 11); show(h, s.backHead, 9, 0.4, 11);
      s.rings.forEach((r, i) => {
        let o = 0;
        if (i === 1) o = during(h, 8, 9);
        o = Math.max(o, during(h, 10, 10));
        if (i === 2) o = Math.max(o, during(h, 11, 11));
        if (i === 0) o = Math.max(o, during(h, 13, 14));
        if (i === 4) o = Math.max(o, during(h, 14, 14));
        o = Math.max(o, h.seg(21, 0.25 * i, 0.4));
        h.set(r, { o });
      });
      s.marks.forEach((m, i) => show(h, m, 12, 0.5 * i, 15));
      h.set(s.sent, { o: h.seg(15, 0.5, 0.6) * (1 - 0.6 * h.seg(17, 0.4, 1.0)) * (1 - h.seg(18, 0, 0.5)) });
      if (during(h, 16, 16) > 0) s.sent.setAttribute('height', 14 + 5 * during(h, 16, 16));
      else s.sent.setAttribute('height', 14);
      h.set(s.gap, { o: h.seg(18, 0.3, 0.5) * (1 - h.seg(20, 0, 0.5)) });
      s.gap.setAttribute('stroke', h.seg(19, 0, 0.3) > 0.5 ? C.navy : C.grey);
      s.gap.setAttribute('stroke-width', h.seg(19, 0, 0.3) > 0.5 ? 6 : 3);
    }
  };

  /* ------------------------------------------------------------------ 7. direct and reasoning */
  SCENES.s07 = {
    build(h) {
      const s = {};
      const L = 520, R = 1400;
      s.cl = h.card(L, 480, 820, 520);
      s.cr = h.card(R, 480, 820, 520);
      s.hl = h.label('Direct', L, 275, { size: 42, weight: 700, color: C.navy });
      s.hr = h.label('Reasoning', R, 275, { size: 42, weight: 700, color: C.navy });
      s.li = tile(h, 260, 430, 230, 90, 'Input', { fill: C.tint1, shadow: false });
      s.li2 = tile(h, 260, 430, 250, 110, ['Meeting', 'notes'], { fill: C.tint1, shadow: false });
      s.la = tile(h, 780, 430, 200, 90, 'Answer', { fill: C.tint1, shadow: false });
      s.lp = arrow(h, 395, 430, 665, 430);
      s.ri = tile(h, 1120, 430, 210, 90, 'Input', { fill: C.tint1, shadow: false, size: 30 });
      s.ri2 = tile(h, 1120, 430, 230, 140, ['Service', 'standard +', 'claims export'], { fill: C.tint1, shadow: false, size: 26 });
      s.ra = tile(h, 1700, 430, 160, 90, 'Answer', { fill: C.tint1, shadow: false });
      s.rp1 = arrow(h, 1248, 430, 1308, 430);
      s.rp2 = arrow(h, 1512, 430, 1610, 430);
      s.hid = h.el('circle', { cx: 1410, cy: 430, r: 92, fill: C.white, stroke: C.blue, 'stroke-width': 6, 'stroke-dasharray': '2 14', 'stroke-linecap': 'round' });
      s.hidLab = h.label('Reasoning tokens', 1410, 555, { size: 28, weight: 700, color: C.navy });
      s.dots = [0, 1, 2, 3, 4].map(() => h.circle(1410, 430, 10, { fill: C.blue }));
      s.cover = h.el('rect', { x: 1360, y: 405, width: 100, height: 50, rx: 14, fill: C.tint2 });
      s.ctx = soft(h, 1230, 630, 320, 56, 'In context window', { size: 24 });
      s.bill = soft(h, 1575, 630, 320, 56, 'Billed as output', { size: 24 });
      s.cost = pill(h, 1400, 700, 500, 60, 'More tokens, more latency', { size: 26 });
      s.capL = pill(h, L, 630, 420, 60, 'Find stated concern', { fill: C.blue });
      s.capR = pill(h, 1400, 630, 500, 60, 'Reconcile two start points', { fill: C.blue });
      s.gl = ring(h, L, 480, 832, 532, { r: 30 });
      s.gr = ring(h, R, 480, 832, 532, { r: 30 });

      /* hybrid badge */
      const H = h.group(); s.H = H;
      h.card(960, 885, 1000, 170, { fill: C.tint1, stroke: C.tint3, parent: H });
      pill(h, 660, 885, 260, 74, 'Hybrid', { parent: H, size: 34 });
      h.label('Mode', 920, 845, { size: 28, weight: 700, color: C.navy, parent: H });
      h.el('rect', { x: 870, y: 880, width: 100, height: 46, rx: 23, fill: C.tint3 }, H);
      s.knob = h.circle(893, 903, 19, { fill: C.navy, parent: H });
      h.label('Budget', 1230, 845, { size: 28, weight: 700, color: C.navy, parent: H });
      h.el('rect', { x: 1100, y: 892, width: 260, height: 22, rx: 11, fill: C.white }, H);
      s.budget = h.el('rect', { x: 1100, y: 892, width: 10, height: 22, rx: 11, fill: C.blue }, H);
      s.acc = tile(h, 960, 797, 760, 70, 'Accuracy gains depend on the task', { fill: C.navy, color: C.white, size: 32, weight: 700 });
      const find = (x, who) => {
        const g = h.group();
        h.card(x, 930, 820, 150, { parent: g });
        h.label(who, x, 885, { size: 28, weight: 600, parent: g });
        return g;
      };
      s.gema = find(520, 'Gema and colleagues, 2025');
      s.gemaT = h.label('Lower accuracy on some tasks', 520, 930, { size: 28, weight: 700, color: C.navy });
      s.gemaT2 = h.label('including counting with distractors', 520, 975, { size: 24, weight: 600, color: C.grey });
      s.zhou = find(1400, 'Zhou and colleagues, 2026');
      s.zhouT = h.label('Diminishing returns', 1400, 930, { size: 28, weight: 700, color: C.navy });
      s.zhouT2 = h.label('Some correct answers abandoned', 1400, 930, { size: 28, weight: 700, color: C.navy });
      s.gr1 = ring(h, 520, 930, 832, 162);
      return s;
    },
    update(h, s) {
      ap(h, s.cl, 0, 0); ap(h, s.cr, 0, 0.3);
      ap(h, s.hl, 1, 0); ap(h, s.hr, 1, 0.5);
      const swapL = h.seg(22, 0, 0.3), swapR = h.seg(24, 0, 0.3);
      h.set(s.li, { o: h.seg(2, 0, 0.6) * (1 - swapL) });
      h.set(s.li2, { o: h.seg(22, 0.35, 0.5) });
      show(h, s.lp, 2, 0.8); ap(h, s.la, 2, 1.6);
      h.set(s.ri, { o: h.seg(3, 0, 0.6) * (1 - swapR) });
      h.set(s.ri2, { o: h.seg(24, 0.35, 0.5) });
      show(h, s.rp1, 3, 0.5); ap(h, s.hid, 3, 0.9, 0.6, { dy: 0 }); ap(h, s.hidLab, 3, 1.4);
      show(h, s.rp2, 4, 1.2); ap(h, s.ra, 4, 1.7);
      const covered = h.seg(5, 0, 0.6);
      s.dots.forEach((d, i) => {
        const a = h.t * 1.6 + i * 1.2566;
        h.set(d, { x: 52 * Math.cos(a), y: 52 * Math.sin(a), o: h.seg(4, 0.1 * i, 0.4) * (1 - covered) });
      });
      h.set(s.cover, { o: covered });
      ap(h, s.ctx, 6, 0); ap(h, s.bill, 7, 0);
      /* hybrid: lines 8 to 14 */
      show(h, s.H, 8, 0, 14);
      const mode = h.seg(9, 0.6, 0.6) * (1 - h.seg(9, 1.8, 0.6)) + h.seg(9, 2.6, 0.6);
      h.set(s.knob, { x: 54 * clamp(mode) });
      s.budget.setAttribute('width', 10 + 180 * h.seg(10, 0.2, 1.2));
      const both = during(h, 11, 11);
      h.set(s.gl, { o: Math.max(both, during(h, 12, 12) * (1 - h.seg(12, 1.4, 0.4)), during(h, 23, 23)) });
      h.set(s.gr, { o: Math.max(both, h.seg(12, 1.4, 0.4) * (1 - h.seg(13, 0, 0.4)), during(h, 25, 26)) });
      h.set(s.cost, { o: h.seg(13, 0, 0.6) * (1 - h.seg(21, 0, 0.5)) });
      h.set(s.acc, { o: h.seg(14, 0.55, 0.6) * (1 - h.seg(21, 0, 0.5)) });
      const fadeF = 1 - h.seg(21, 0, 0.5);
      h.set(s.gema, { o: h.seg(15, 0, 0.6) * fadeF });
      h.set(s.gemaT, { o: h.seg(16, 0, 0.6) * fadeF });
      h.set(s.gemaT2, { o: h.seg(17, 0, 0.6) * fadeF });
      h.set(s.gr1, { o: during(h, 17, 17) * fadeF });
      h.set(s.zhou, { o: h.seg(18, 0, 0.6) * fadeF });
      h.set(s.zhouT, { o: h.seg(19, 0, 0.6) * (1 - h.seg(20, 0, 0.3)) });
      h.set(s.zhouT2, { o: h.seg(20, 0.35, 0.5) * fadeF });
      ap(h, s.capL, 23, 0); ap(h, s.capR, 25, 0);
      /* the reasoning captions replace the output tags */
      const tags = 1 - h.seg(21, 0, 0.5);
      h.set(s.ctx, { o: h.seg(6, 0, 0.6) * tags }); h.set(s.bill, { o: h.seg(7, 0, 0.6) * tags });
    }
  };

  /* ------------------------------------------------------------------ 8. same prompt, different outputs */
  SCENES.s08 = {
    build(h) {
      const s = {};
      s.prompt = tile(h, 340, 560, 440, 110, '“Why are claims slow?”', { size: 32, weight: 700, color: C.navy });
      const S = h.group(); s.slider = S;
      h.label('Temperature', 640, 260, { size: 32, weight: 700, color: C.navy, parent: S });
      h.el('rect', { x: 800, y: 250, width: 520, height: 20, rx: 10, fill: C.tint2 }, S);
      h.label('Zero', 800, 310, { size: 26, weight: 700, color: C.grey, parent: S });
      h.label('High', 1320, 310, { size: 26, weight: 700, color: C.grey, parent: S });
      s.knob = h.circle(1060, 260, 30, { fill: C.navy, shadow: true, parent: S });

      /* phase A: distribution */
      const A = h.group(); s.A = A;
      s.bars = [0, 1, 2, 3, 4].map(i => h.el('rect', { x: 760 + i * 150, y: 600, width: 110, height: 100, rx: 14, fill: C.tint3 }, A));
      s.barsLab = h.label('Probability of next token', 1115, 800, { size: 30, weight: 700, color: C.grey, parent: A });
      s.pick = h.el('path', { d: 'M815,400 L795,366 L835,366 Z', fill: C.navy }, A);
      s.fork = h.group(A);
      h.circle(815, 870, 18, { fill: C.navy, parent: s.fork });
      s.f1 = h.line('M835,870 C1000,870 1000,840 1180,840', { w: 7, parent: s.fork });
      s.f2 = h.line('M835,870 C1000,870 1000,960 1180,960', { w: 7, color: C.navy, parent: s.fork });
      s.fl1 = h.label('One response', 1340, 840, { size: 28, weight: 700, color: C.blue, parent: s.fork });
      s.fl2 = h.label('Another response', 1360, 960, { size: 28, weight: 700, color: C.navy, parent: s.fork });

      /* runs: answers */
      const R = h.group(); s.R = R;
      s.send = arrow(h, 575, 560, 760, 560, { parent: R });
      s.bot = h.bot(860, 560, 1.0, { parent: R });
      s.ans = ['Too few handlers', 'Old claims system', 'Rising volume'].map((t, i) =>
        tile(h, 1500, 420 + 150 * i, 480, 100, t, { parent: R, size: 32 }));
      s.ansL = [0, 1, 2].map(i => h.dotted(`M950,560 C1100,560 1100,${420 + 150 * i} 1248,${420 + 150 * i}`, { w: 6, parent: R }));

      /* temperature zero */
      const Z = h.group(); s.Z = Z;
      s.send2 = arrow(h, 575, 560, 760, 560, { parent: Z });
      s.bot2 = h.bot(860, 560, 1.0, { parent: Z });
      s.out = h.group(Z);
      h.card(1500, 560, 480, 110, { parent: s.out });
      h.label('One output', 1500, 560, { size: 34, weight: 700, color: C.navy, parent: s.out });
      s.outL = h.line('M950,560 L1245,560', { w: 7, parent: Z });
      s.crack = h.group(Z);
      h.el('path', { d: 'M1110,500 L1080,555 L1118,568 L1090,625', fill: 'none', stroke: C.navy, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, s.crack);
      h.label('Can break', 1100, 670, { size: 28, weight: 700, color: C.navy, parent: s.crack });

      /* experiment */
      const E = h.group(); s.E = E;
      s.doc = h.label('Documented experiment', 960, 375, { size: 34, weight: 700, color: C.grey, parent: E });
      s.who = h.label('Thinking Machines Lab, September 2025', 960, 425, { size: 28, weight: 600, color: C.grey, parent: E });
      s.n1 = h.label('1,000 requests', 420, 545, { size: 72, weight: 700, color: C.navy, parent: E });
      s.n2 = h.label('80 different completions', 1350, 545, { size: 60, weight: 700, color: C.blue, parent: E });
      s.atZero = h.label('Identical, at temperature zero', 420, 625, { size: 28, weight: 600, color: C.ink, parent: E });
      s.same = h.el('rect', { x: 300, y: 710, width: 900, height: 26, rx: 13, fill: C.tint3 }, E);
      s.sameLab = h.label('Same first 102 tokens', 750, 680, { size: 28, weight: 700, color: C.navy, parent: E });
      s.split = h.group(E);
      h.line('M1200,723 C1270,723 1280,690 1360,690 M1200,723 C1270,723 1280,756 1360,756', { w: 7, parent: s.split });
      h.label('First split at token 103', 1600, 723, { size: 28, weight: 700, color: C.navy, parent: s.split });
      s.load = pill(h, 960, 860, 560, 70, 'Server load and batching', { parent: E });
      s.loadR = ring(h, 960, 860, 576, 86, { r: 43, parent: E });
      s.splitR = ring(h, 1600, 723, 450, 70, { parent: E });

      /* close */
      const F = h.group(); s.F = F;
      s.take = tile(h, 960, 640, 1100, 110, 'Run each test case several times.', { parent: F, fill: C.navy, color: C.white, size: 40, weight: 700 });
      s.runs = ['Run', 'Run', 'Run'].map((t, i) => soft(h, 660 + 300 * i, 850, 220, 80, t, { parent: F, size: 32 }));
      s.spread = h.label('Evaluate the spread', 960, 960, { size: 34, weight: 700, color: C.navy, parent: F });
      return s;
    },
    update(h, s) {
      const gone = 1 - h.seg(16, 0, 0.5);
      h.set(s.prompt, { o: h.seg(0, 0, 0.6) * gone, y: 20 * (1 - h.seg(0, 0, 0.6)) });
      h.set(s.slider, { o: h.seg(1, 0, 0.6) * (1 - h.seg(26, 0, 0.5)) });
      /* temperature knob: 0.5 middle, 1 high, 0 zero */
      let t = 0.5;
      t += 0.5 * h.seg(5, 0.2, 1.2);
      t -= h.seg(6, 0.2, 1.2);
      t += h.seg(7, 0.2, 1.0);
      t -= h.seg(12, 0.2, 1.4);
      h.set(s.knob, { x: 520 * clamp(t) - 260 });
      /* distribution bars */
      h.set(s.A, { o: h.seg(2, 0, 0.6) * (1 - h.seg(9, 0, 0.5)) });
      const base = [300, 180, 120, 80, 50], flat = [200, 175, 160, 140, 120], sharp = [380, 70, 40, 25, 18];
      const up = h.seg(5, 0.2, 1.2), down = h.seg(6, 0.2, 1.2), back = h.seg(7, 0.2, 1.0);
      s.bars.forEach((b, i) => {
        let v = base[i] + (flat[i] - base[i]) * up;
        v += (sharp[i] - v) * down;
        v += (flat[i] - v) * back;
        v *= h.seg(2, 0.2 + 0.1 * i, 0.8);
        b.setAttribute('height', Math.max(1, v));
        b.setAttribute('y', 760 - Math.max(1, v));
        const chosen = (i === 2 && h.seg(7, 1.2, 0.3) > 0.5) || (i === 0 && h.seg(3, 0.2, 0.3) > 0.5 && h.seg(4, 0, 0.3) < 0.5);
        b.setAttribute('fill', chosen ? C.navy : C.tint3);
      });
      const second = h.seg(7, 1.2, 0.3) > 0.5;
      h.set(s.pick, { x: second ? 300 : 0, y: second ? 200 : 0, o: h.seg(3, 0.2, 0.5) * (1 - during(h, 4, 6)) * (1 - h.seg(7, 0.9, 0.2) * (1 - h.seg(7, 1.3, 0.3))) });
      h.set(s.fork, { o: h.seg(8, 0, 0.6) });
      show(h, s.R, 9, 0.55, 12);
      s.ans.forEach((a, i) => { const at = i === 0 ? [10, 0] : [11, i === 1 ? 0 : 1.2]; ap(h, a, at[0], at[1]); h.set(s.ansL[i], { o: h.seg(at[0], at[1], 0.6) }); });
      h.set(s.Z, { o: h.seg(12, 0.55, 0.7) * (1 - h.seg(16, 0, 0.5)) });
      show(h, s.outL, 14); ap(h, s.out, 14, 0.2);
      h.set(s.send2, { o: 1 });
      ap(h, s.crack, 15, 0);
      h.set(s.E, { o: h.seg(16, 0.55, 0.6) * (1 - h.seg(26, 0, 0.5)) * (1 - 0.55 * during(h, 25, 25)) });
      ap(h, s.doc, 16, 0.6); ap(h, s.who, 17, 0);
      ap(h, s.n1, 17, 0.8);
      ap(h, s.atZero, 18, 0);
      const c = h.seg(19, 0, 1.2, 'out');
      s.n2.textContent = `${Math.round(80 * c)} different completions`;
      h.set(s.n2, { o: h.seg(19, 0, 0.4) });
      h.set(s.same, { o: h.seg(20, 0, 0.3) });
      s.same.setAttribute('width', Math.max(1, 900 * h.seg(20, 0, 1.6)));
      ap(h, s.sameLab, 20, 0.4);
      ap(h, s.split, 21, 0);
      show(h, s.load, 22);
      h.set(s.loadR, { o: during(h, 23, 23) });
      h.set(s.splitR, { o: during(h, 24, 24) });
      h.set(s.F, { o: h.seg(26, 0.55, 0.6) });
      h.set(s.take, { o: h.seg(26, 0.55, 0.6) });
      s.runs.forEach((r, i) => ap(h, r, 26, 1.1 + 0.4 * i));
      ap(h, s.spread, 27, 0);
    }
  };

  /* ------------------------------------------------------------------ 9. cost and latency */
  SCENES.s09 = {
    build(h) {
      const s = {};
      const X = 170, IN = 96, OUT = 1494, Y = 420, H = 140;
      const RS = OUT * 1024 / 1186;
      s.frame = h.el('rect', { x: X - 10, y: Y - 10, width: IN + OUT + 20, height: H + 20, rx: 24, fill: C.tint1, stroke: C.tint2, 'stroke-width': 3 });
      s.call = h.label('One call', 960, 222, { size: 36, weight: 700, color: C.navy });
      s.inSeg = h.el('rect', { x: X, y: Y, width: IN, height: H, rx: 14, fill: C.navy });
      s.outLine = h.el('rect', { x: X + IN + 4, y: Y, width: OUT - 4, height: H, rx: 14, fill: 'none', stroke: C.blue, 'stroke-width': 4, 'stroke-dasharray': '10 10' });
      s.outSeg = h.el('rect', { x: X + IN + 4, y: Y, width: OUT - 4, height: H, rx: 14, fill: C.blue });
      s.reas = h.el('rect', { x: X + IN + OUT - RS, y: Y + 14, width: RS - 14, height: H - 28, rx: 12, fill: C.tint3 });
      const lab = (t, x, y, o = {}) => h.label(t, x, y, Object.assign({ size: 34, weight: 700, color: C.navy }, o));
      const inX = X + IN / 2, outX = X + IN + OUT / 2, rX = X + IN + OUT - RS / 2;
      s.inName = lab('Input', inX, 360);
      s.outName = lab('Output', outX, 360);
      s.inNum = lab('75 input', inX + 30, 360);
      s.outNum = lab('1,186 output', outX, 360);
      s.rName = lab('Reasoning', rX, Y + H / 2, { color: C.navy });
      s.rNum = lab('1,024 reasoning', rX, Y + H / 2);
      s.pre = lab('Prefill', inX, 610, { size: 28, color: C.grey });
      s.dec = lab('Decode, token by token', outX, 610, { size: 28, color: C.grey });
      s.pulse = ring(h, inX, Y + H / 2, IN + 14, H + 14, { r: 18, color: C.blue });
      s.clock = h.el('rect', { x: X, y: 648, width: IN + OUT, height: 16, rx: 8, fill: C.tint3 });
      s.latency = lab('Latency', 960, 700, { size: 28, color: C.grey });
      s.claims = soft(h, 960, 282, 420, 56, 'Claims question run', { size: 26 });
      s.rates = pill(h, 960, 812, 420, 62, 'Illustrative rates', { fill: C.blue });
      s.rIn = lab('$2 per million input', 470, 882, { size: 32 });
      s.rOut = lab('$10 per million output', 1450, 882, { size: 32 });
      s.formula = tile(h, 960, 885, 940, 76, 'Input × rate + output × rate', { size: 36, weight: 700, color: C.navy });
      s.result = lab('About 1.2 cents', 960, 956, { size: 44 });
      s.sIn = lab('About 1%', inX + 30, 742, { size: 30 });
      s.sR = lab('Reasoning: about 85%', rX, 742, { size: 30 });
      s.extra = h.group();
      h.el('rect', { x: rX - 400, y: 850, width: 800, height: 80, rx: 14, fill: C.tint1, stroke: C.navy, 'stroke-width': 4, 'stroke-dasharray': '10 10' }, s.extra);
      h.label('Reasoning added again', rX, 890, { size: 32, weight: 700, color: C.navy, parent: s.extra });
      s.double = lab('Total nearly doubles', 500, 890, { size: 36 });
      s.stop = h.badge(rX + 440, 890, 'stop', 30);
      s.whole = ring(h, X + (IN + OUT) / 2, Y + H / 2, IN + OUT + 34, H + 34, { r: 30 });
      s.rRing = ring(h, rX - 7, Y + H / 2, RS, H - 14, { r: 16, color: C.navy });
      s.oRing = ring(h, outX, Y + H / 2, OUT + 10, H + 14, { r: 18, color: C.navy });
      s.note = h.label('Source: cloud provider documentation, December 2026', 960, 1000, { size: 22, weight: 500, color: C.grey });
      return s;
    },
    update(h, s) {
      h.set(s.note, { o: 1 });
      ap(h, s.frame, 0, 0, 0.7, { dy: 0 });
      ap(h, s.call, 1, 0);
      ap(h, s.inSeg, 2, 0.2, 0.5, { dy: 0 });
      const n1 = h.seg(9, 0, 0.3), n2 = h.seg(10, 0, 0.3), n3 = h.seg(11, 0, 0.3);
      h.set(s.inName, { o: h.seg(2, 0.4, 0.6) * (1 - n1) });
      h.set(s.inNum, { o: h.seg(9, 0.35, 0.5) });
      h.set(s.outName, { o: h.seg(3, 0.3, 0.6) * (1 - n2) });
      h.set(s.outNum, { o: h.seg(10, 0.35, 0.5) });
      h.set(s.rName, { o: h.seg(4, 0.3, 0.6) * (1 - n3) });
      h.set(s.rNum, { o: h.seg(11, 0.35, 0.5) });
      /* output: outline at line 3, filled with reasoning at 4, re-grown token by token at 7 */
      const full = 1490;
      const shown = h.seg(4, 0, 0.6) * (1 - h.seg(7, 0, 0.3));
      const grow = h.seg(7, 0.4, 3.2, 'lin');
      const w = h.seg(7, 0.35, 0.05) > 0 ? full * (Math.round(grow * 30) / 30) : full;
      s.outSeg.setAttribute('width', Math.max(1, w));
      h.set(s.outSeg, { o: Math.max(shown, h.seg(7, 0.35, 0.2)) });
      h.set(s.outLine, { o: h.seg(3, 0, 0.6) });
      const RS = 1494 * 1024 / 1186, rStart = 170 + 96 + 1494 - RS, filledTo = 170 + 96 + 4 + w;
      s.reas.setAttribute('width', Math.max(1, Math.min(RS - 14, filledTo - rStart)));
      h.set(s.reas, { o: Math.max(shown, h.seg(7, 0.35, 0.2) * h.seg(7, 2.0, 0.4)) });
      ap(h, s.pre, 6, 0); h.set(s.pulse, { o: during(h, 6, 6) });
      ap(h, s.dec, 7, 0);
      const lat = h.seg(8, 0, 2.4);
      s.clock.setAttribute('width', Math.max(1, 1590 * lat));
      h.set(s.clock, { o: h.seg(8, 0, 0.2) * (1 - h.seg(12, 0, 0.5)) });
      h.set(s.latency, { o: h.seg(8, 0.4, 0.6) * (1 - h.seg(12, 0, 0.5)) });
      ap(h, s.claims, 12, 0);
      ap(h, s.rates, 13, 0);
      h.set(s.rIn, { o: h.seg(13, 0.4, 0.6) * (1 - h.seg(15, 0, 0.4)) });
      h.set(s.rOut, { o: h.seg(14, 0, 0.6) * (1 - h.seg(15, 0, 0.4)) });
      h.set(s.formula, { o: h.seg(15, 0.45, 0.6) * (1 - h.seg(19, 0, 0.4)) });
      h.set(s.result, { o: h.seg(16, 0, 0.6) * (1 - h.seg(19, 0, 0.4)) });
      ap(h, s.sIn, 17, 0); ap(h, s.sR, 18, 0);
      const ex = 1 - h.seg(22, 0, 0.5);
      h.set(s.extra, { o: h.seg(19, 0.45, 0.6) * ex, y: 20 * (1 - h.seg(19, 0.45, 0.6)) });
      h.set(s.double, { o: h.seg(20, 0, 0.6) * ex });
      h.set(s.stop, { o: h.seg(21, 0, 0.5) * ex });
      h.set(s.whole, { o: during(h, 22, 22) });
      h.set(s.rRing, { o: during(h, 23, 23) });
      h.set(s.oRing, { o: h.seg(24, 0, 0.5) });
    }
  };

  /* ------------------------------------------------------------------ 10. summary */
  SCENES.s10 = {
    build(h) {
      const s = {};
      const texts = ['Models generate probable text', 'Tokens and the context window bound each call',
        'Reasoning adds cost, only sometimes accuracy', 'Identical prompts can give different outputs', 'Providers bill input and output tokens'];
      const Y = [260, 385, 510, 635, 760];
      s.tiles = texts.map((t, i) => {
        const g = h.group();
        h.card(670, Y[i], 1100, 100, { parent: g });
        h.circle(180, Y[i], 30, { fill: C.navy, parent: g });
        h.label(String(i + 1), 180, Y[i] + 1, { size: 28, weight: 700, color: C.white, parent: g });
        h.label(t, 240, Y[i], { size: 34, weight: 700, color: C.ink, anchor: 'start', parent: g });
        return g;
      });
      s.rings = Y.map(y => ring(h, 670, y, 1112, 112));
      s.cards = [1, 2].map(i => {
        const g = h.group(), y = 330 + (i - 1) * 190;
        h.card(1570, y, 440, 160, { parent: g });
        h.label(i === 1 ? 'Response one' : 'Response two', 1570, y - 40, { size: 30, weight: 700, color: C.navy, parent: g });
        pill(h, 1570, y + 30, 300, 54, 'High confidence', { size: 26, fill: C.blue, parent: g });
        return g;
      });
      s.check = h.label('Check against a record', 1570, 645, { size: 30, weight: 700, color: C.navy });
      s.tip = tile(h, 960, 920, 1240, 100, 'Run the claims question at least three times.', { fill: C.navy, color: C.white, size: 38, weight: 700 });
      s.under = h.el('rect', { x: 340, y: 982, width: 1240, height: 8, rx: 4, fill: C.blue });
      return s;
    },
    update(h, s) {
      const at = [0, 3, 6, 8, 10];
      const all = h.seg(11, 0, 0.6) * (1 - h.seg(13, 0, 0.6));
      s.tiles.forEach((t, i) => ap(h, t, at[i], 0, 0.6, { dy: 0, dx: -30 }));
      s.rings.forEach((r, i) => {
        const own = [[1, 2], [4, 5], [7, 7], [9, 9], [10, 10]][i];
        h.set(r, { o: Math.max(during(h, own[0], own[1]), all) });
      });
      s.cards.forEach((c, i) => {
        const p = h.seg(1, 0.3 * i, 0.6);
        h.set(c, { o: p * (1 - 0.55 * during(h, 5, 5)) });
      });
      h.set(s.check, { o: h.seg(2, 0, 0.6) * (1 - h.seg(3, 0, 0.5)) });
      ap(h, s.tip, 11, 0.3);
      h.set(s.under, { o: Math.max(during(h, 12, 12), 0.6 * h.seg(14, 0, 0.5)) });
    }
  };
})();
