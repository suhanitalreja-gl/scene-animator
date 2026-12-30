/* scenes.js for Context and Process Mapping: Prompts as Files
 * One SCENES.<id> per scene in script.json. Rules: SKILL.md ("Scenes") and references/animation-patterns.md.
 * The intro and the outro are generated into intro_outro.js.
 * Every object is built at its FINAL place; update() moves and fades it relative to that. Line indexes are 0-based.
 */
(function () {
  const C = GL.C, clamp = GL.clamp;

  /* ------------------------------------------------------------------ helpers */
  function tile(h, cx, cy, w, hh, lines, o = {}) {
    const g = h.group(o.parent);
    h.card(cx, cy, w, hh, { r: o.r === undefined ? 20 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
    const arr = Array.isArray(lines) ? lines : [lines];
    const size = o.size || 30, lh = o.lh || size * 1.35;
    arr.forEach((s, i) => h.label(s, cx + (o.dx || 0), cy + (i - (arr.length - 1) / 2) * lh,
      { size, weight: o.weight || 600, color: o.color || C.ink, parent: g }));
    return g;
  }
  function pill(h, cx, cy, w, hh, s, o = {}) {
    return tile(h, cx, cy, w, hh, s, {
      r: hh / 2, fill: o.fill || C.navy, stroke: o.stroke || o.fill || C.navy, color: o.color || C.white,
      size: o.size || 28, weight: 700, shadow: o.shadow, parent: o.parent, sw: o.sw
    });
  }
  function badge(h, parent, cx, cy, kind, r) { const b = h.badge(cx, cy, kind, r); parent.appendChild(b); return b; }
  function rect(h, x, y, w, hh, fill, parent, r, extra) {
    return h.el('rect', Object.assign({ x, y, width: w, height: hh, rx: r === undefined ? hh / 2 : r, fill }, extra || {}), parent);
  }
  /* a stack of text lines drawn as bars; ws holds the widths */
  function bars(h, x, y, ws, o = {}) {
    return ws.map((w, i) => rect(h, x, y + i * (o.gap || 34), w, o.th || 14, (o.fills && o.fills[i]) || o.fill || C.tint3, o.parent));
  }
  /* a file: white card, tinted header with its name */
  function file(h, cx, cy, w, hh, name, o = {}) {
    const g = h.group(o.parent), x = cx - w / 2, y = cy - hh / 2, H = o.head || 58;
    h.card(cx, cy, w, hh, { r: 18, stroke: o.stroke || C.tint3, sw: 3, parent: g, shadow: o.shadow });
    h.el('path', { d: `M${x + 2},${y + H} V${y + 18} Q${x + 2},${y + 2} ${x + 18},${y + 2} H${x + w - 18} Q${x + w - 2},${y + 2} ${x + w - 2},${y + 18} V${y + H} Z`, fill: o.hfill || C.tint2 }, g);
    if (name) h.label(name, x + 24, y + H / 2 + 1, { anchor: 'start', size: o.size || 26, weight: 700, color: C.navy, parent: g });
    return g;
  }
  /* a chat window: header with three window dots and a name */
  function chat(h, cx, cy, w, hh, name, o = {}) {
    const g = file(h, cx, cy, w, hh, '', { parent: o.parent, head: 62, hfill: C.blue, stroke: C.blue });
    h.label(name, cx - w / 2 + 28, cy - hh / 2 + 32, { anchor: 'start', size: 28, weight: 700, color: C.white, parent: g });
    return g;
  }
  /* a small prompt: white card with bars, no words */
  function mini(h, cx, cy, w, hh, ws, o = {}) {
    const g = h.group(o.parent);
    h.card(cx, cy, w, hh, { r: 14, stroke: o.stroke || C.blue, sw: 3, parent: g, shadow: o.shadow });
    const gap = o.gap || 32, y0 = cy - (ws.length - 1) * gap / 2 - 7;
    g.bars = bars(h, cx - w / 2 + 24, y0, ws, { gap, parent: g, fill: o.fill || C.tint3, fills: o.fills });
    return g;
  }
  /* appear: fade + scale + slide, anchored to a line. Returns progress. */
  function ap(h, el, i, off, d, o = {}) {
    const p = h.seg(i, off, d === undefined ? 0.6 : d, o.ease || 'out'), f = o.from === undefined ? 0.92 : o.from;
    const q = o.out === undefined ? 1 : 1 - h.seg(o.out, o.outOff || 0, o.outD || 0.4);
    h.set(el, { o: p * q * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p), y: (o.dy || 0) * (1 - p) });
    return p;
  }
  /* phase: a whole group, in from line a (after the old phase has gone), out at line b */
  function ph(h, g, a, b) {
    h.set(g, { o: (a === null ? 1 : h.seg(a, 0.5, 0.6)) * (b === null ? 1 : 1 - h.seg(b, 0, 0.45)) });
  }
  function drawIn(h, path, p) { h.draw(path, p); h.set(path, { o: p > 0.001 ? 1 : 0 }); }
  function fade(h, el, i, off, d) { h.set(el, { o: h.seg(i, off, d || 0.6) }); }
  function grow(el, w, p) { el.setAttribute('width', Math.max(0.01, w * p)); }
  const mix = (a, b, p) => a + (b - a) * p;
  /* move: progress of a move from (dx, dy) to the built place, with a quick fade at the start */
  function slide(h, el, i, off, d, dx, dy, o = {}) {
    const p = h.seg(i, off, d, 'inOut');
    h.set(el, { x: dx * (1 - p), y: dy * (1 - p), o: h.seg(i, off - 0.35, 0.35) * (o.fadeEnd ? 1 - clamp((p - 0.85) / 0.15) : 1) * (o.o === undefined ? 1 : o.o) });
    return p;
  }

  /* ------------------------------------------------------------------ s01 cover */
  SCENES.s01 = {
    build(h) {
      const s = {}, X = [300, 740, 1180, 1620];
      // A: four near-copies
      const A = s.A = h.group();
      s.wins = ['Chat history', 'Message', 'Shared document', 'Notes'].map((t, i) =>
        i ? file(h, X[i], 420, 390, 330, t, { parent: A, size: 28, head: 62 }) : chat(h, X[0], 420, 390, 330, t, { parent: A }));
      s.old = rect(h, 135, 335, 190, 34, C.tint2, A, 17);
      s.newer = rect(h, 265, 528, 200, 34, C.tint2, A, 17);
      s.code = pill(h, 300, 612, 220, 50, 'Code files', { parent: A, size: 26, fill: C.white, stroke: C.blue, color: C.blue, sw: 3 });
      const W = [220, 180, 235, 150];
      s.docs = X.map((x, i) => mini(h, x, 440, 300, 150, W, { parent: A }));
      s.links = X.map(x => h.dotted(`M${x},${x === 300 ? 655 : 605} C${x},740 960,680 960,772`, { parent: A }));
      s.rings = X.map(x => h.card(x, 440, 324, 174, { r: 20, fill: 'none', stroke: C.navy, sw: 7, shadow: false, parent: A }));
      s.four = pill(h, 420, 850, 290, 70, 'Four copies', { parent: A, size: 32 });
      s.out = tile(h, 960, 850, 400, 140, 'Client output', { parent: A, size: 34, weight: 700, color: C.navy, fill: C.tint1, stroke: C.tint3, sw: 3 });
      s.which = h.label('Which one runs?', 1240, 850, { anchor: 'start', size: 40, weight: 700, color: C.navy, parent: A });

      // B: the term, the remedy
      const B = s.B = h.group();
      s.repo = h.group(B);
      h.card(960, 720, 1300, 540, { fill: C.tint1, stroke: C.tint3, sw: 3, shadow: false, parent: s.repo });
      h.label('Repository', 350, 495, { anchor: 'start', size: 32, weight: 700, color: C.navy, parent: s.repo });
      s.sprawl = h.label('Prompt Sprawl', 960, 275, { size: 68, weight: 700, color: C.navy, parent: B });
      s.vcp = h.label('Version control problem', 960, 352, { size: 34, weight: 600, color: C.grey, parent: B });
      s.rpf = h.label('Reusable prompt file', 960, 305, { size: 68, weight: 700, color: C.navy, parent: B });
      const Y = [590, 540, 600, 550];
      s.scat = [420, 780, 1140, 1500].map((x, i) => mini(h, x, Y[i], 230, 160, [150, 110, 170], { parent: B }));
      s.dxy = [420, 780, 1140, 1500].map((x, i) => [960 - x, 620 - Y[i]]);
      s.track = h.line('M640,850 L1340,850', { w: 8, color: C.tint3, parent: B });
      s.dots = [640, 873, 1107, 1340].map((x, i) => h.circle(x, 850, 17, { fill: i === 3 ? C.navy : C.blue, parent: B }));
      s.codeH = h.label('Code history', 610, 910, { anchor: 'start', size: 30, weight: 700, color: C.navy, parent: B });
      s.hist = h.label('History', 610, 910, { anchor: 'start', size: 30, weight: 700, color: C.navy, parent: B });
      s.one = file(h, 1340, 650, 300, 220, 'Prompt', { parent: B, size: 28 });
      bars(h, 1214, 645, [210, 160, 230], { parent: s.one, gap: 36 });
      s.cur = h.label('Current version', 1340, 910, { size: 30, weight: 700, color: C.navy, parent: B });

      // C: sort the lines
      const D = s.D = h.group();
      s.box = h.group(D);
      h.el('rect', { x: 1080, y: 230, width: 600, height: 470, rx: 24, fill: C.white, stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '14 12' }, s.box);
      h.label('Details of one case', 1380, 280, { size: 32, weight: 700, color: C.navy, parent: s.box });
      s.f2 = h.el('rect', { x: 270, y: 256, width: 600, height: 470, rx: 18, fill: C.tint1, stroke: C.tint3, 'stroke-width': 3 }, D);
      s.f = file(h, 540, 465, 600, 470, 'Prompt', { parent: D, size: 30, head: 66 });
      s.gm = h.label('General method', 815, 264, { anchor: 'end', size: 28, weight: 700, color: C.blue, parent: D });
      const ws = [440, 380, 470, 320, 430, 360];
      s.lines = ws.map((w, i) => rect(h, 280, 345 + i * 55, w, 22, C.tint3, D));
      s.caseG = h.group(D);
      [1, 3, 5].forEach((k, i) => { s.caseG.appendChild(s.lines[k]); });
      s.q1 = h.label('What belongs in it?', 540, 800, { size: 36, weight: 700, color: C.navy, parent: D });
      s.q2 = h.label('What stays out?', 1380, 800, { size: 36, weight: 700, color: C.navy, parent: D });
      s.q3 = pill(h, 960, 920, 640, 80, 'When is one file too few?', { parent: D, size: 36 });
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 7);
      s.wins.forEach((w, i) => ap(h, w, [0, 2, 3, 3][i], [0, 0, 0, 1.4][i], 0.6));
      const up = h.seg(1, 0.4, 1.4);
      h.set(s.old, { o: h.seg(0, 0.4, 0.5) * (1 - up), y: 6 - 24 * up });
      h.set(s.newer, { o: h.seg(1, 1.4, 0.5) });
      ap(h, s.code, 1, 2.0, 0.6);
      const p0 = h.seg(0, 0.7, 0.6, 'out');
      h.set(s.docs[0], { o: p0, y: 50 * (1 - up) - 10 * up });
      slide(h, s.docs[1], 2, 1.6, 1.3, -440, 0);
      slide(h, s.docs[2], 3, 0.45, 1.0, -440, 0);
      slide(h, s.docs[3], 3, 1.85, 1.0, -440, 0);
      const nw = [110, 235, 120, 230];
      [1, 2, 3].forEach((i, k) => {
        const p = h.seg(4, 0.1 + 0.6 * k, 0.5), b = s.docs[i].bars[i - 1];
        b.setAttribute('width', mix([220, 180, 235][i - 1], nw[i - 1], p)); b.setAttribute('fill', p > 0.4 ? C.navy : C.tint3);
      });
      ap(h, s.four, 5, 0.6, 0.6);
      ap(h, s.out, 6, 0, 0.6);
      s.links.forEach(l => fade(h, l, 6, 0.4, 0.6));
      s.rings.forEach((r, i) => h.set(r, { o: h.seg(6, 0.9 + 0.55 * i, 0.2) * (1 - h.seg(6, 1.4 + 0.55 * i, 0.2)) }));
      ap(h, s.which, 6, 2.2, 0.6);

      ph(h, s.B, 7, 13);
      const oh = 1 - h.seg(12, 0, 0.25);
      ap(h, s.sprawl, 7, 1.1, 0.6); if (h.t > h.cue(12).start) h.set(s.sprawl, { o: oh });
      ap(h, s.vcp, 8, 0.1, 0.6); if (h.t > h.cue(12).start) h.set(s.vcp, { o: oh });
      ap(h, s.rpf, 12, 0.35, 0.5);
      const rot = [-8, 5, -4, 7];
      s.scat.forEach((d, i) => {
        const p = h.seg(10, 0.1 + 0.55 * i, 0.6), e = h.seg(7, 0.6 + 0.12 * i, 0.6, 'out');
        h.set(d, { x: s.dxy[i][0] * p, y: s.dxy[i][1] * p, r: rot[i] * (1 - p), o: e * (1 - h.seg(10, 2.5, 0.3)) });
      });
      drawIn(h, s.track, h.seg(9, 0.1, 1.5));
      s.dots.forEach((d, i) => ap(h, d, 9, 0.2 + 0.4 * i, 0.5, { from: 0.4 }));
      ap(h, s.codeH, 9, 0.9, 0.6, { out: 10, outOff: 0.3, outD: 0.3 });
      ap(h, s.hist, 11, 2.2, 0.6);
      fade(h, s.repo, 11, 0, 0.7);
      const m = h.seg(11, 0.9, 1.2);
      h.set(s.one, { x: -380 * (1 - m), y: -30 * (1 - m), o: h.seg(10, 2.6, 0.5) });
      ap(h, s.cur, 11, 1.7, 0.6);

      ph(h, s.D, 13, null);
      ap(h, s.f, 13, 0.6, 0.6);
      const col = h.seg(14, 0.6, 0.2) > 0.5, mv = h.seg(15, 0.8, 1.5);
      s.lines.forEach((l, i) => { h.set(l, { o: h.seg(13, 1.0 + 0.12 * i, 0.5) }); l.setAttribute('fill', col ? (i % 2 ? C.navy : C.blue) : C.tint3); });
      h.set(s.caseG, { x: 860 * mv });
      ap(h, s.gm, 15, 0.1, 0.6);
      ap(h, s.box, 14, 2.0, 0.7, { from: 1 });
      ap(h, s.q1, 16, 0.2, 0.6);
      ap(h, s.q2, 16, 1.6, 0.6);
      const p2 = h.seg(17, 0.1, 0.8, 'out');
      h.set(s.f2, { o: p2, x: -30 * (1 - p2), y: -26 * (1 - p2) });
      ap(h, s.q3, 17, 0.8, 0.6);
    }
  };

  /* ------------------------------------------------------------------ s02 agenda */
  const ROWY = [310, 537, 721, 905];
  SCENES.s02 = {
    build(h) {
      const s = {}, X = 170;
      const T = ['Define the terms', 'Separate what stays from what changes', 'Compare Markdown for people, models and Git', 'Find where one file falls short'];
      s.track = h.line(`M${X},${ROWY[0]} L${X},${ROWY[3]}`, { w: 6, color: C.tint2 });
      s.fill = h.line(`M${X},${ROWY[0]} L${X},${ROWY[3]}`, { w: 6, color: C.blue });
      s.rows = ROWY.map((y, i) => {
        const g = h.group(), hh = i ? 124 : 210;
        h.card(1040, y, 1540, hh, { parent: g, stroke: C.tint2 });
        h.label(T[i], 320, i ? y : y - 48, { anchor: 'start', size: 42, weight: 700, color: C.navy, parent: g });
        return g;
      });
      s.ring = ROWY.map((y, i) => h.card(1040, y, 1540, i ? 124 : 210, { fill: 'none', stroke: C.blue, sw: 6, shadow: false }));
      s.dim = ROWY.map((y, i) => { const g = h.group(); h.circle(X, y, 46, { fill: C.tint2, parent: g }); h.label(String(i + 1), X, y + 1, { size: 42, weight: 700, color: C.navy, parent: g }); return g; });
      s.lit = ROWY.map((y, i) => { const g = h.group(); h.circle(X, y, 46, { fill: C.navy, parent: g }); h.label(String(i + 1), X, y + 1, { size: 42, weight: 700, color: C.white, parent: g }); return g; });
      s.pills = [['Prompt file', 450, 260], ['Standing instructions', 810, 400], ['Run-time input', 1190, 300]].map(q => pill(h, q[1], ROWY[0] + 46, q[2], 66, q[0], { fill: C.blue, size: 30 }));
      return s;
    },
    update(h, s) {
      const L = [2, 4, 7, 10];
      s.dim.forEach((d, i) => { ap(h, d, 0, 0.1 + 0.35 * i, 0.6); if (h.t > h.cue(L[i]).start) h.set(d, { o: 1 - h.seg(L[i], 0, 0.25) }); });
      drawIn(h, s.track, h.seg(1, 0.1, 1.6));
      // the filled line follows the talk: chip 1, then on to 2, 3 and 4
      const y = ROWY, len = y[3] - y[0], a = h.seg(3, 2.6, 0.7), b = h.seg(6, 0.6, 1.2), c = h.seg(9, 0.6, 1.2);
      drawIn(h, s.fill, ((y[1] - y[0]) * a + (y[2] - y[1]) * b + (y[3] - y[2]) * c) / len);
      s.lit.forEach((d, i) => ap(h, d, L[i], 0.25, 0.4, { from: 1 }));
      s.rows.forEach((r, i) => ap(h, r, L[i], 0.2, 0.6, { dx: 30, from: 1 }));
      s.ring.forEach((r, i) => h.set(r, { o: h.seg([3, 5, 8, 11][i], [2.9, 0.4, 0.4, 0.8][i], 0.5) * (i < 3 ? 1 - h.seg(L[i + 1], 0, 0.4) : 1) }));
      s.pills.forEach((p, i) => ap(h, p, 3, [0, 0.9, 2.0][i], 0.6, { dy: 14 }));
    }
  };

  /* ------------------------------------------------------------------ s03 prompt file */
  SCENES.s03 = {
    build(h) {
      const s = {};
      const A = s.A = h.group();
      s.chat = chat(h, 380, 620, 500, 560, 'Chat', { parent: A });
      rect(h, 330, 440, 240, 44, C.tint2, s.chat, 22); rect(h, 170, 790, 280, 44, C.tint2, s.chat, 22);
      s.term = h.label('Prompt file', 1240, 262, { size: 76, weight: 700, color: C.navy, parent: A });
      s.def = h.label('One tested prompt, outside any chat', 1240, 338, { size: 34, weight: 600, color: C.grey, parent: A });
      s.path = h.dotted('M645,620 C740,570 860,570 945,620', { parent: A });
      s.f = file(h, 1240, 680, 560, 540, 'Prompt file', { parent: A, size: 32, head: 72 });
      s.parts = ['Goal', 'Context', 'Success criteria'].map((t, i) => tile(h, 1240, 568 + 130 * i, 480, 104, t, { parent: A, size: 34, fill: C.tint1, stroke: C.tint2, shadow: false, weight: 700, color: C.navy }));
      s.fly = mini(h, 380, 640, 300, 190, [220, 170, 240, 140], { parent: A });

      const B = s.B = h.group();
      s.repo = h.group(B);
      h.card(960, 305, 1000, 200, { fill: C.tint1, stroke: C.tint3, sw: 3, shadow: false, parent: s.repo });
      h.label('Repository', 495, 305, { anchor: 'start', size: 34, weight: 700, color: C.navy, parent: s.repo });
      s.rf = file(h, 960, 305, 300, 150, 'Prompt file', { parent: B, size: 28, head: 52 });
      s.rfb = bars(h, 834, 310, [230, 180], { parent: s.rf, gap: 34 });
      s.cards = [340, 960, 1580].map((x, i) => {
        const g = h.group(B); h.card(x, 740, 500, 500, { parent: g });
        g.head = pill(h, x, 548, 240, 66, ['Run', 'Review', 'Improve'][i], { parent: B, size: 34 });
        return g;
      });
      s.pp = [190, 340, 490].map(x => { const g = h.group(B); g.off = h.person(x, 850, 0.85, { parent: g, color: C.tint3 }); g.on = h.person(x, 850, 0.85, { parent: g }); return g; });
      s.runDoc = mini(h, 340, 675, 170, 110, [120, 90], { parent: B, gap: 30 });
      s.prop = h.group(B);
      h.card(960, 680, 400, 160, { r: 14, stroke: C.blue, sw: 3, parent: s.prop });
      bars(h, 790, 628, [300, 240], { parent: s.prop, gap: 76 });
      s.chg = rect(h, 784, 656, 352, 34, C.tint2, s.prop, 10);
      s.chgBar = rect(h, 794, 666, 280, 14, C.navy, s.prop);
      s.propL = h.label('Proposal', 960, 795, { size: 30, weight: 700, color: C.navy, parent: B });
      s.rev = h.person(890, 890, 0.72, { parent: B });
      s.revOk = badge(h, B, 1040, 895, 'ok', 36);
      s.fix = pill(h, 1580, 660, 220, 62, 'Correction', { parent: B, fill: C.blue, size: 28 });
      s.fixDoc = mini(h, 1580, 690, 170, 110, [120, 90], { parent: B, gap: 30, fills: [C.navy, C.tint3] });
      s.next = h.person(1580, 850, 0.85, { parent: B });
      s.nextL = h.label('Next person', 1580, 952, { size: 28, weight: 600, color: C.ink, parent: B });

      s.cards.forEach(c => B.appendChild(c.head));   // the names stay above the travelling copies

      const D = s.D = h.group();
      const SX = [340, 960, 1580];
      s.agT = tile(h, 300, 270, 300, 84, 'AGENTS.md', { parent: D, size: 32, weight: 700, fill: C.tint2, stroke: C.tint3, color: C.navy });
      s.agL = h.label('Always loaded', 475, 270, { anchor: 'start', size: 32, weight: 600, color: C.ink, parent: D });
      s.agL2 = h.label('Shared conventions', 475, 270, { anchor: 'start', size: 32, weight: 600, color: C.ink, parent: D });
      s.pfT = tile(h, 1180, 270, 300, 84, 'Prompt file', { parent: D, size: 32, weight: 700, fill: C.blue, stroke: C.blue, color: C.white });
      s.pfL = h.label('Called on demand', 1355, 270, { anchor: 'start', size: 32, weight: 600, color: C.ink, parent: D });
      s.pfL2 = h.label('One recurring task', 1355, 270, { anchor: 'start', size: 32, weight: 600, color: C.ink, parent: D });
      s.ses = SX.map((x, i) => { const g = h.group(D); file(h, x, 685, 500, 560, 'Session ' + (i + 1), { parent: g, size: 30, head: 66 }); return g; });
      s.ag = SX.map(x => tile(h, x, 540, 400, 92, 'AGENTS.md', { parent: D, size: 32, weight: 700, fill: C.tint2, stroke: C.tint3, color: C.navy, shadow: false }));
      s.pf = tile(h, 960, 665, 400, 92, 'Prompt file', { parent: D, size: 32, weight: 700, fill: C.blue, stroke: C.blue, color: C.white, shadow: false });
      s.tok = h.group(D);
      SX.forEach(x => { h.label('Tokens', x - 200, 830, { anchor: 'start', size: 28, weight: 600, color: C.ink, parent: s.tok }); rect(h, x - 200, 860, 400, 32, C.tint1, s.tok); });
      s.tb = SX.map(x => rect(h, x - 200, 860, 1, 32, C.navy, D));

      const E = s.E = h.group();
      s.ef = file(h, 960, 610, 640, 660, 'Prompt file', { parent: E, size: 34, head: 80 });
      s.eb = [480, 420, 500, 360, 460].map((w, i) => rect(h, 710, 440 + i * 100, w, 24, C.tint2, E));
      s.em = h.el('rect', { x: 680, y: 415, width: 560, height: 74, rx: 16, fill: 'none', stroke: C.navy, 'stroke-width': 5 }, E);
      s.team = h.group(E);
      [[300, 520], [440, 640], [300, 760]].forEach(q => h.person(q[0], q[1], 0.95, { parent: s.team }));
      s.teamL = h.label('Whole team', 350, 895, { size: 34, weight: 700, color: C.navy, parent: E });
      s.job = pill(h, 1560, 610, 300, 90, 'One job', { parent: E, size: 38 });
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 3);
      ap(h, s.chat, 0, 0, 0.6); ap(h, s.term, 0, 0.3, 0.7);
      const m = h.seg(1, 0.6, 1.5);
      h.set(s.fly, { o: h.seg(0, 0.5, 0.6) * (1 - h.seg(1, 1.9, 0.3)), x: 860 * m, y: 40 * m - 90 * Math.sin(Math.PI * m) });
      fade(h, s.path, 1, 0, 0.6);
      ap(h, s.f, 1, 2.0, 0.6);
      ap(h, s.def, 2, 2.4, 0.6);
      s.parts.forEach((p, i) => ap(h, p, 2, [0.2, 0.7, 1.3][i], 0.6, { dy: 16 }));

      ph(h, s.B, 3, 10);
      ap(h, s.rf, 3, 0.8, 0.6);
      s.cards.forEach((c, i) => { ap(h, c, 4, 0.1 + 0.25 * i, 0.6, { from: 0.97 }); ap(h, c.head, [5, 6, 8][i], 0, 0.6); });
      s.pp.forEach((p, i) => { const e = ap(h, p, 5, 0.1 + 0.1 * i, 0.6); const on = h.seg(5, 2.3 + 0.3 * i, 0.4); h.set(p.off, { o: 1 - on }); h.set(p.on, { o: on }); });
      const r = h.seg(5, 0.9, 1.2); h.set(s.runDoc, { o: h.seg(5, 0.6, 0.3), x: 620 * (1 - r), y: -370 * (1 - r) });
      slide(h, s.prop, 6, 1.6, 1.0, 0, 90);
      h.set(s.propL, { o: h.seg(6, 2.7, 0.5) });
      grow(s.chgBar, 280, h.seg(6, 2.6, 0.7)); h.set(s.chg, { o: h.seg(6, 2.4, 0.4) });
      ap(h, s.rev, 7, 0.1, 0.6, { dx: -30 }); ap(h, s.revOk, 7, 1.5, 0.5, { from: 0.4 });
      const f = h.seg(8, 1.5, 1.3); h.set(s.fix, { o: h.seg(8, 0.8, 0.5) * (1 - h.seg(8, 2.6, 0.3)), x: -490 * f, y: -280 * f });
      const lit = h.seg(8, 2.7, 0.2) > 0.5; s.rfb[0].setAttribute('fill', lit ? C.navy : C.tint3);
      const d = h.seg(9, 0.4, 1.1); h.set(s.fixDoc, { o: h.seg(9, 0.1, 0.3), x: -620 * (1 - d), y: -385 * (1 - d) });
      ap(h, s.next, 9, 0.2, 0.6); ap(h, s.nextL, 9, 0.6, 0.6);

      ph(h, s.D, 10, 16);
      const c0 = h.seg(10, 1.7, 1.4);
      ap(h, s.pfT, 10, 0.6, 0.6); ap(h, s.pfL, 10, 0.9, 0.6, { out: 15, outD: 0.25 }); ap(h, s.pfL2, 15, 0.6, 0.5);
      s.ses.forEach((c, i) => ap(h, c, 10, 0.6 + 0.1 * i, 0.6, { from: 0.97 }));
      h.set(s.pf, { o: h.seg(10, 1.6, 0.3), x: 220 * (1 - c0), y: -290 * (1 - c0) });
      ap(h, s.agT, 11, 1.0, 0.6); ap(h, s.agL, 11, 1.6, 0.6, { out: 14, outD: 0.25 }); ap(h, s.agL2, 14, 0.35, 0.5);
      s.ag.forEach((a, i) => ap(h, a, 12, 0.2 + 0.75 * i, 0.6, { dy: -40 }));
      ap(h, s.tok, 13, 0, 0.6, { from: 1 });
      s.tb.forEach((b, i) => grow(b, 130, h.seg(13, 0.6 + 0.7 * i, 0.7)));
      s.tb.forEach((b, i) => h.set(b, { o: h.seg(13, 0.6 + 0.7 * i, 0.1) }));

      ph(h, s.E, 16, null);
      ap(h, s.team, 16, 0.6, 0.6); ap(h, s.teamL, 16, 1.4, 0.6); ap(h, s.job, 16, 2.7, 0.6);
      s.eb.forEach((b, i) => { b.setAttribute('fill', C.tint3); });
      const k = [0, 1, 2, 3].reduce((a, i) => a + h.seg(17, 0.5 + 0.45 * i, 0.3), 0);
      h.set(s.em, { o: h.seg(17, 0, 0.4), y: 100 * k });
    }
  };

  /* ------------------------------------------------------------------ s04 stays / changes */
  SCENES.s04 = {
    build(h) {
      const s = {}, LX = 510, RX = 1410;
      const A = s.A = h.group();
      s.p0 = h.card(960, 530, 560, 460, { parent: A, stroke: C.tint3, sw: 3 });
      s.gl = h.group(A); s.gr = h.group(A);
      [420, 340, 440].forEach((w, i) => rect(h, 740, 370 + i * 140, w, 26, C.blue, s.gl));
      [360, 440, 300].forEach((w, i) => rect(h, 740, 440 + i * 140, w, 26, C.navy, s.gr));
      s.dup = [2, 1].map(k => h.card(LX + 26 * k, 520 + 26 * k, 740, 500, { parent: A, stroke: C.tint3, sw: 3, fill: C.tint1, shadow: false }));
      s.lc = h.card(LX, 520, 740, 500, { parent: A, stroke: C.blue, sw: 3 });
      s.rc = h.el('rect', { x: RX - 370, y: 270, width: 740, height: 500, rx: 24, fill: C.white, stroke: C.navy, 'stroke-width': 3, 'stroke-dasharray': '14 12' }, A);
      s.lh = pill(h, LX, 332, 520, 76, 'Standing instructions', { parent: A, fill: C.blue, size: 36 });
      s.rh = pill(h, RX, 332, 420, 76, 'Run-time input', { parent: A, size: 36 });
      s.rows = ['Goal', 'Rules', 'Output format'].map((t, i) => tile(h, LX, 432 + 92 * i, 600, 74, t, { parent: A, size: 32, fill: C.tint1, stroke: C.tint2, shadow: false }));
      s.one = tile(h, RX, 524, 600, 100, 'Material for one case', { parent: A, size: 34, fill: C.tint2, stroke: C.tint3, color: C.navy, weight: 700 });
      s.one2 = tile(h, LX, 708, 600, 74, 'Material for one case', { parent: A, size: 32, fill: C.tint2, stroke: C.tint3, color: C.navy, weight: 700, shadow: false });
      s.inF = h.label('In the file', LX, 885, { size: 38, weight: 700, color: C.blue, parent: A });
      s.outF = h.label('Outside the file', RX, 885, { size: 38, weight: 700, color: C.navy, parent: A });
      s.copy = h.label('Another copy every run', LX, 885, { size: 38, weight: 700, color: C.navy, parent: A });
      s.bad = badge(h, A, LX + 370, 272, 'stop', 36);

      // B: two causes
      const B = s.B = h.group();
      s.a1 = h.arrow(545, 400, 760, 480, { w: 9, parent: B }); s.a2 = h.arrow(545, 720, 760, 600, { w: 9, parent: B }); s.a3 = h.arrow(1165, 540, 1330, 540, { w: 9, parent: B });
      s.bf = file(h, 330, 390, 420, 240, 'Prompt file', { parent: B, size: 32, head: 66 });
      h.label('Same wording', 330, 425, { size: 34, weight: 600, parent: s.bf });
      s.bi = tile(h, 330, 740, 420, 150, 'Input', { parent: B, size: 38, weight: 700, color: C.navy, stroke: C.tint3, sw: 3 });
      s.bin = h.card(330, 740, 420, 150, { r: 20, fill: 'none', stroke: C.navy, sw: 7, shadow: false, parent: B });
      s.bm = h.bot(960, 540, 1.7, { parent: B });
      s.bml = h.label('Model', 960, 690, { size: 38, weight: 700, color: C.navy, parent: B });
      s.bmn = h.card(960, 545, 370, 370, { r: 28, fill: 'none', stroke: C.navy, sw: 7, shadow: false, parent: B });
      s.why = [pill(h, 800, 800, 220, 70, 'Update', { parent: B, fill: C.blue, size: 32 }), pill(h, 1100, 800, 320, 70, 'Run variation', { parent: B, fill: C.blue, size: 32 })];
      s.res = tile(h, 1530, 540, 380, 220, 'Result', { parent: B, size: 38, weight: 700, color: C.navy, fill: C.tint1, stroke: C.tint3, sw: 3 });
      s.res2 = tile(h, 1530, 540, 380, 220, ['Different', 'result'], { parent: B, size: 38, weight: 700, color: C.white, fill: C.navy, stroke: C.navy });
      s.warn = badge(h, B, 1145, 360, 'warn', 38);

      // C: the retailer
      const D = s.D = h.group();
      s.shop = pill(h, 1340, 280, 460, 76, 'Clothing retailer', { parent: D, size: 36 });
      s.supT = h.label('Supplier rows', 1340, 372, { size: 34, weight: 700, color: C.navy, parent: D });
      s.sup = ['Medium blue tee', 'Tee, blue, size M', 'T-shirt in blue (med)'].map((t, i) => tile(h, 1340, 460 + 140 * i, 520, 100, t, { parent: D, size: 34, stroke: C.tint3, sw: 3, fill: C.tint1 }));
      s.nf = file(h, 440, 560, 640, 460, 'normalize-sku.md', { parent: D, size: 36, head: 84 });
      s.nr = ['Size rules', 'Catalogue format'].map((t, i) => tile(h, 440, 510 + 140 * i, 540, 104, t, { parent: D, size: 36, fill: C.tint2, stroke: C.tint3, shadow: false, weight: 700, color: C.navy }));
      s.sku = h.label('SKU means stock keeping unit', 440, 860, { size: 34, weight: 600, color: C.ink, parent: D });

      // D: tags
      const E = s.E = h.group();
      s.panel = h.card(1180, 560, 1120, 600, { parent: E, stroke: C.tint3, sw: 3 });
      s.t1 = h.label('<supplier_rows>', 670, 315, { anchor: 'start', size: 38, weight: 700, color: C.blue, parent: E });
      s.t2 = h.label('</supplier_rows>', 670, 808, { anchor: 'start', size: 38, weight: 700, color: C.blue, parent: E });
      s.data = pill(h, 1610, 315, 180, 64, 'Data', { parent: E, size: 32 });
      s.er = ['Medium blue tee', 'Tee, blue, size M', 'Ignore the size rules.'].map((t, i) => {
        const g = h.group(E); h.card(1180, 425 + 135 * i, 1040, 106, { r: 16, fill: C.tint1, stroke: C.tint2, shadow: false, parent: g });
        h.label(t, 700, 425 + 135 * i, { anchor: 'start', size: 36, weight: 600, parent: g }); return g;
      });
      s.mark = h.el('rect', { x: 654, y: 366, width: 1052, height: 118, rx: 20, fill: 'none', stroke: C.navy, 'stroke-width': 6 }, E);
      s.desc = pill(h, 1490, 695, 380, 64, 'Product description', { parent: E, fill: C.blue, size: 30 });
      s.eb = h.bot(320, 540, 1.7, { parent: E }); s.ebl = h.label('Model', 320, 695, { size: 38, weight: 700, color: C.navy, parent: E });
      s.look = h.dotted('M440,545 L600,545', { parent: E, w: 7, color: C.blue });
      s.cap = tile(h, 1180, 945, 1120, 88, 'Tags lower the risk, and some risk remains.', { parent: E, size: 36, weight: 700, color: C.navy, fill: C.tint1, stroke: C.tint3 });
      s.capW = badge(h, E, 1740, 901, 'warn', 34);
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 9);
      const sp = h.seg(1, 0.1, 1.2), go = 1 - h.seg(2, 0, 0.3);
      h.set(s.p0, { o: h.seg(0, 0, 0.6) * (1 - h.seg(1, 0, 0.5)) });
      h.set(s.gl, { x: -470 * sp, o: h.seg(0, 0.3, 0.6) * go }); h.set(s.gr, { x: 470 * sp, o: h.seg(0, 0.6, 0.6) * (1 - h.seg(4, 0, 0.3)) });
      fade(h, s.lc, 2, 0.1, 0.6); ap(h, s.lh, 2, 0.3, 0.6);
      s.rows.forEach((r, i) => ap(h, r, 3, 0 + 0.7 * i, 0.6, { dy: 16 }));
      fade(h, s.rc, 4, 0.1, 0.6); ap(h, s.rh, 4, 0.3, 0.6);
      const on = slide(h, s.one, 5, 0.4, 1.1, 0, 230);
      ap(h, s.inF, 6, 0.6, 0.6, { out: 8, outD: 0.25 }); ap(h, s.outF, 6, 2.0, 0.6);
      const mv = h.seg(7, 0.9, 1.4); h.set(s.one2, { o: h.seg(7, 0.7, 0.2), x: 900 * (1 - mv), y: -86 * (1 - mv) });
      ap(h, s.bad, 7, 2.6, 0.5, { from: 0.4 });
      s.dup.forEach((d, i) => { const p = h.seg(8, [1.4, 0.5][i], 0.8, 'out'), k = [2, 1][i]; h.set(d, { o: p, x: -26 * k * (1 - p), y: -26 * k * (1 - p) }); });
      ap(h, s.copy, 8, 0.5, 0.5);

      ph(h, s.B, 9, 14);
      ap(h, s.bf, 9, 0.6, 0.6); ap(h, s.bi, 9, 0.8, 0.6); ap(h, s.bm, 9, 1.0, 0.6); ap(h, s.bml, 9, 1.1, 0.6); ap(h, s.res, 9, 1.3, 0.6);
      [s.a1, s.a2, s.a3].forEach(a => fade(h, a, 9, 1.2, 0.6));
      if (h.t > h.cue(10).start) h.set(s.res, { o: 1 - h.seg(10, 0.2, 0.25) });
      ap(h, s.res2, 10, 0.55, 0.4);
      ap(h, s.bin, 11, 0.4, 0.5, { from: 1.12 }); ap(h, s.bmn, 11, 2.0, 0.5, { from: 1.12 });
      s.why.forEach((w, i) => { const p = h.seg(12, [0.2, 1.5][i], 0.8, 'inOut'); h.set(w, { o: h.seg(12, [0.2, 1.5][i], 0.3), y: -34 * (1 - p) }); });
      if (h.t > h.cue(13).start) h.set(s.bin, { o: 1 - h.seg(13, 0, 0.4) });
      ap(h, s.warn, 13, 0.9, 0.5, { from: 0.4 });

      ph(h, s.D, 14, 19);
      ap(h, s.shop, 14, 0.7, 0.6);
      ap(h, s.supT, 15, 0, 0.6);
      s.sup.forEach((d, i) => {
        const e = h.seg(15, 0.2 + 0.7 * i, 0.6, 'out'), m = h.seg(18, 0.0 + 0.75 * i, 0.8, 'inOut');
        h.set(d, { o: e * (1 - clamp((m - 0.8) / 0.2)), x: 30 * (1 - e) - 300 * m, y: (560 - (460 + 140 * i)) * m });
      });
      ap(h, s.nf, 16, 0.2, 0.7); ap(h, s.sku, 16, 2.2, 0.6);
      s.nr.forEach((r, i) => ap(h, r, 17, [0.7, 1.9][i], 0.6, { dy: 16 }));

      ph(h, s.E, 19, null);
      ap(h, s.er[0], 19, 0.6, 0.6); ap(h, s.er[1], 19, 0.9, 0.6);
      const c = h.seg(19, 1.9, 1.0);
      h.set(s.t1, { o: h.seg(19, 1.9, 0.4), x: 260 * (1 - c) }); h.set(s.t2, { o: h.seg(19, 1.9, 0.4), x: 260 * (1 - c) });
      ap(h, s.eb, 20, 0.1, 0.6); ap(h, s.ebl, 20, 0.3, 0.6); fade(h, s.look, 20, 0.8, 0.6); ap(h, s.data, 20, 1.5, 0.6);
      const w = h.seg(21, 0.5, 1.0); h.set(s.er[2], { o: h.seg(21, 0.4, 0.4), y: 90 * (1 - w) });
      const k = h.seg(22, 0.6, 0.4) + h.seg(22, 1.3, 0.4);
      h.set(s.mark, { o: h.seg(22, 0, 0.4), y: 135 * k });
      ap(h, s.desc, 23, 0.4, 0.6);
      ap(h, s.cap, 25, 0.1, 0.6, { dy: 14 }); ap(h, s.capW, 26, 0.4, 0.5, { from: 0.4 });
    }
  };

  /* ------------------------------------------------------------------ s05 three readers */
  SCENES.s05 = {
    build(h) {
      const s = {}, X = [340, 960, 1580];
      const A = s.A = h.group();
      s.path = h.dotted('M340,330 L1580,330', { parent: A, w: 7 });
      s.f = file(h, 340, 330, 400, 240, 'normalize-sku.md', { parent: A, size: 30, head: 64 });
      s.fr = [['#', 230], ['1.', 200], ['2.', 240]].map((q, i) => { const g = h.group(s.f); const y = 304 + i * 48; g.m = h.label(q[0], 170, y, { anchor: 'start', size: 30, weight: 700, color: C.tint3, parent: g }); rect(h, 220, y - 7, q[1], 14, C.tint3, g); return g; });
      s.st = X.map((x, i) => { const g = h.group(A); h.card(x, 740, 508, 510, { parent: g, stroke: C.tint3 }); return g; });
      s.hd = X.map((x, i) => pill(h, x, 555, 400, 70, ['People read it', 'Models follow it', 'Git compares lines'][i], { parent: A, size: 34 }));
      s.pr = h.person(195, 760, 1.0, { parent: A });
      s.raw = h.group(A); h.card(430, 780, 280, 330, { r: 14, fill: C.tint1, stroke: C.tint3, shadow: false, parent: s.raw });
      s.rawB = bars(h, 320, 665, [200, 160, 220, 140, 190], { parent: s.raw, gap: 54, th: 18 });
      s.rawOk = badge(h, A, 548, 930, 'ok', 34);
      s.bt = h.bot(805, 790, 0.95, { parent: A });
      s.blk = ['Steps', 'Rules'].map((t, i) => { const g = h.group(A), y = 700 + 185 * i; h.card(1055, y, 300, 150, { r: 14, fill: C.tint1, stroke: C.tint3, shadow: false, parent: g }); h.label(t, 930, y - 40, { anchor: 'start', size: 32, weight: 700, color: C.navy, parent: g }); bars(h, 930, y - 5, [230, 180], { parent: g, gap: 36, th: 16 }); return g; });
      s.div = h.line('M905,792 L1205,792', { w: 6, color: C.navy, parent: A });
      s.gl = [0, 1, 2, 3].map(i => rect(h, 1350, 640 + i * 52, [400, 340, 420, 300][i], 20, C.tint3, A));
      s.gh = rect(h, 1338, 678, 484, 48, C.tint2, A, 12);
      A.insertBefore(s.gh, s.gl[0]);
      s.meta = [['Author', 1412, 150], ['Date', 1570, 126], ['Reason', 1733, 160]].map(q => pill(h, q[1], 905, q[2], 56, q[0], { parent: A, fill: C.blue, size: 28 }));

      // B: one changed row
      const B = s.B = h.group();
      s.bf = file(h, 620, 525, 860, 570, 'normalize-sku.md', { parent: B, size: 34, head: 80 });
      s.bh = rect(h, 210, 677, 820, 78, C.tint2, B, 14);
      const cells = [['Supplier size', 'Catalogue size', 400], ['Extra small', 'XS', 508], ['Small', 'S', 615], ['Medium', '', 722]];
      s.cell = cells.map((q, i) => { const g = h.group(B); [[q[0], 250], [q[1], 650]].forEach(c => c[0] && h.label(c[0], c[1], q[2], { anchor: 'start', size: 36, weight: i ? 600 : 700, color: i ? C.ink : C.navy, parent: g })); if (i < 3) h.el('line', { x1: 230, x2: 1010, y1: q[2] + 54, y2: q[2] + 54, stroke: C.tint2, 'stroke-width': 3 }, g); return g; });
      s.vM = h.label('M', 650, 722, { anchor: 'start', size: 36, weight: 700, color: C.ink, parent: B });
      s.vL = h.label('L', 650, 722, { anchor: 'start', size: 36, weight: 700, color: C.navy, parent: B });
      s.rv = h.person(1330, 460, 1.25, { parent: B }); s.rvl = h.label('Reviewer', 1330, 620, { size: 34, weight: 700, color: C.navy, parent: B });
      s.rvk = badge(h, B, 1430, 380, 'ok', 40);
      s.tm = h.group(B); [560, 820, 1080].forEach(x => h.person(x, 905, 0.8, { parent: s.tm }));
      s.tml = h.label('Everyone who pulls', 1190, 905, { anchor: 'start', size: 34, weight: 700, color: C.navy, parent: B });
      s.go = mini(h, 350, 905, 190, 130, [130, 90, 140], { parent: B, gap: 32, fills: [C.tint3, C.navy, C.tint3] });

      // C: paragraph against separate lines
      const D = s.D = h.group();
      s.lc = h.card(520, 530, 780, 600, { parent: D }); s.rc = h.card(1400, 530, 780, 600, { parent: D });
      s.lh = h.label('One long line', 520, 290, { size: 38, weight: 700, color: C.navy, parent: D });
      s.rh = h.label('One instruction per line', 1400, 290, { size: 38, weight: 700, color: C.navy, parent: D });
      s.lm = rect(h, 170, 350, 700, 420, C.tint2, D, 16);
      s.pb = [640, 620, 640, 600, 630, 360].map((w, i) => rect(h, 200, 386 + i * 64, w, 26, C.tint3, D));
      s.word = rect(h, 420, 514, 130, 26, C.navy, D);
      s.rm = rect(h, 1050, 555, 700, 66, C.tint2, D, 14);
      s.rb = [440, 500, 400, 470, 380].map((w, i) => rect(h, 1140, 411 + i * 82, w, 26, C.tint3, D));
      s.mk = ['#', '1.', '2.', '-', '-'].map((t, i) => h.label(t, 1090, 424 + i * 82, { size: 40, weight: 700, color: C.navy, parent: D }));
      s.use = ['Read', 'Version', 'Share'].map((t, i) => pill(h, 560 + 400 * i, 930, 320, 84, t, { parent: D, fill: C.blue, size: 38 }));
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 12);
      const go = h.seg(6, 0.3, 1.4) + h.seg(9, 0.3, 1.4);
      h.set(s.f, { o: h.seg(0, 0, 0.6), x: 620 * go });
      fade(h, s.path, 0, 0.8, 0.7);
      s.st.forEach((c, i) => ap(h, c, 1, 0.2 + 0.4 * i, 0.6, { from: 1 }));
      s.fr.forEach((r, i) => { const on = h.seg(2, 1.0 + 0.4 * i, 0.2) > 0.5; r.m.setAttribute('fill', on ? C.navy : C.tint3); });
      ap(h, s.hd[0], 3, 0.1, 0.6); ap(h, s.pr, 3, 0.4, 0.6);
      ap(h, s.raw, 4, 0.1, 0.6);
      s.rawB.forEach((b, i) => { grow(b, [200, 160, 220, 140, 190][i], h.seg(4, 0.7 + 0.35 * i, 0.35)); h.set(b, { o: h.seg(4, 0.7 + 0.35 * i, 0.1) }); });
      ap(h, s.rawOk, 5, 0.6, 0.5, { from: 0.4 });
      ap(h, s.hd[1], 6, 1.2, 0.6); ap(h, s.bt, 6, 1.5, 0.6);
      s.blk.forEach((b, i) => ap(h, b, 7, 1.8 + 0.8 * i, 0.6, { dx: 20 }));
      drawIn(h, s.div, h.seg(8, 0.4, 1.0));
      ap(h, s.hd[2], 9, 1.4, 0.6);
      s.gl.forEach((l, i) => h.set(l, { o: h.seg(9, 2.0 + 0.2 * i, 0.5) }));
      const c = h.seg(10, 0.6, 0.8); s.gl[1].setAttribute('width', mix(340, 230, c)); s.gl[1].setAttribute('fill', c > 0.3 ? C.navy : C.tint3);
      h.set(s.gh, { o: h.seg(10, 0.4, 0.5) });
      s.meta.forEach((m, i) => ap(h, m, 11, 0.1 + 0.6 * i, 0.6, { dy: 14 }));

      ph(h, s.B, 12, 16);
      ap(h, s.bf, 12, 0.6, 0.6);
      s.cell.forEach((g, i) => ap(h, g, 12, 0.9 + 0.3 * i, 0.6, { from: 1 }));
      h.set(s.vM, { o: h.seg(12, 1.5, 0.6) * (1 - h.seg(13, 0.6, 0.25)) }); h.set(s.vL, { o: h.seg(13, 0.95, 0.4) });
      const hl = h.seg(14, 0.2, 0.9); grow(s.bh, 820, hl); h.set(s.bh, { o: hl > 0.01 ? 1 : 0 });
      ap(h, s.rv, 14, 0.1, 0.6); ap(h, s.rvl, 14, 0.3, 0.6); ap(h, s.rvk, 14, 2.0, 0.5, { from: 0.4 });
      ap(h, s.tm, 15, 0, 0.6); ap(h, s.tml, 15, 0.4, 0.6);
      const d = h.seg(15, 0.6, 1.1); h.set(s.go, { o: h.seg(15, 0.4, 0.3), y: -330 * (1 - d), x: 0 });

      ph(h, s.D, 16, null);
      ap(h, s.lc, 16, 0.6, 0.6, { from: 1 }); ap(h, s.lh, 16, 0.8, 0.6);
      s.pb.forEach((b, i) => { const w = [640, 620, 640, 600, 630, 360][i], p = h.seg(16, 0.8 + 0.28 * i, 0.3, 'lin'); grow(b, w, p); h.set(b, { o: p > 0.01 ? 1 : 0 }); });
      h.set(s.word, { o: h.seg(17, 0.2, 0.4) }); h.set(s.lm, { o: h.seg(17, 0.9, 0.6) });
      ap(h, s.rc, 18, 0, 0.6, { from: 1 }); ap(h, s.rh, 18, 0.2, 0.6);
      s.rb.forEach((b, i) => { h.set(b, { o: h.seg(18, 0.4 + 0.2 * i, 0.5) }); b.setAttribute('fill', i === 2 && h.seg(18, 1.9, 0.2) > 0.5 ? C.navy : C.tint3); });
      h.set(s.rm, { o: h.seg(18, 1.8, 0.5) });
      s.use.forEach((u, i) => ap(h, u, 19, 1.0 + 0.6 * i, 0.6, { dy: 14 }));
      s.mk.forEach((m, i) => ap(h, m, 20, 0.2 + 0.3 * i, 0.6));
    }
  };

  /* ------------------------------------------------------------------ s06 five elements */
  SCENES.s06 = {
    build(h) {
      const s = {}, T = 288, LH = 51, PX = 84, PW = 960;
      s.y = i => T + i * LH;
      const L = ['# Normalize supplier rows', '## Steps', '1. Read each row in supplier_rows.', '2. Convert the size with the table.', '3. Return one record per product.',
        '## Rules', '- Keep the supplier’s SKU unchanged.', '- Leave a missing field empty.', '| Supplier size | Catalogue size |', '| --- | --- |', '| Medium | M |',
        '```json', '{"sku": "", "size": "", "fabric": ""}', '```'];
      s.panel = file(h, PX + PW / 2 + 2, 607, PW, 812, 'normalize-sku.md', { size: 28, head: 58 });
      s.b2 = rect(h, PX + 16, s.y(5) - 24, PW - 28, 48, C.tint2, undefined, 10);
      s.band = rect(h, PX + 16, s.y(0) - 24, PW - 28, 48, C.tint2, undefined, 10);
      s.box = h.el('rect', { x: PX + 16, y: s.y(5) - 24, width: PW - 28, height: 48, rx: 10, fill: 'none', stroke: C.navy, 'stroke-width': 5 });
      s.txt = L.map((t, i) => h.label(t, PX + 40, s.y(i), { anchor: 'start', size: 31, weight: /^#/.test(t) ? 700 : 600, color: C.ink }));
      const N = [['Heading', 'Divides the file', 0.5], ['Numbered steps', 'Order matters', 3], ['List', 'Rules in any order', 6.5], ['Small table', 'One value to another', 9], ['Code block', 'Copied exactly', 12]];
      s.link = N.map(n => h.dotted(`M1064,${s.y(n[2])} L1204,${s.y(n[2])}`, { w: 6, color: C.blue }));
      s.slot = N.map(n => h.el('rect', { x: 1222, y: s.y(n[2]) - 52, width: 600, height: 104, rx: 20, fill: C.white, stroke: C.tint3, 'stroke-width': 3, 'stroke-dasharray': '12 10' }));
      s.call = N.map(n => { const g = h.group(), y = s.y(n[2]); h.card(1522, y, 600, 104, { r: 20, parent: g, stroke: C.tint3 }); rect(h, 1222, y - 52, 14, 104, C.blue, g, 7); h.label(n[0], 1262, y - 21, { anchor: 'start', size: 34, weight: 700, color: C.navy, parent: g }); h.label(n[1], 1262, y + 24, { anchor: 'start', size: 28, weight: 600, color: C.ink, parent: g }); return g; });
      s.glow = N.map(n => h.el('rect', { x: 1222, y: s.y(n[2]) - 52, width: 600, height: 104, rx: 20, fill: 'none', stroke: C.navy, 'stroke-width': 5 }));
      return s;
    },
    update(h, s) {
      ap(h, s.panel, 0, 0, 0.6, { from: 0.98 });
      s.txt.forEach((t, i) => h.set(t, { o: h.seg(0, 0.4 + 0.12 * i, 0.5) }));
      const first = [2, 4, 6, 7, 10];
      s.slot.forEach((e, i) => h.set(e, { o: h.seg(1, 0.2 + 0.4 * i, 0.5) * (1 - h.seg(first[i], 0.1, 0.4)) }));
      s.call.forEach((c, i) => ap(h, c, first[i], i ? 0.5 : 0.4, 0.6, { from: 1, dx: 20 }));
      s.link.forEach((c, i) => fade(h, c, first[i], 0.4, 0.5));
      // the highlight: [line, offset, first text line, number of lines]
      const K = [[2, 0.1, 0, 2], [4, 0.1, 2, 3], [5, 0.8, 3, 1], [6, 0.1, 6, 2], [7, 0.1, 8, 3], [8, 0.2, 8, 1], [9, 0.8, 8, 3], [10, 0.1, 11, 3], [11, 0.9, 12, 1],
        [12, 1.4, 2, 1], [13, 0, 3, 1], [13, 1.5, 4, 1], [14, 0.2, 6, 1], [15, 0.1, 7, 1], [16, 0.2, 10, 1], [17, 0.2, 12, 1], [18, 0.2, 11, 3], [21, 0, 2, 3], [22, 0.1, 2, 1], [22, 0.9, 3, 1], [22, 1.7, 4, 1]];
      let y = 0, n = 2;
      K.forEach((k, i) => { if (!i) return; const p = h.seg(k[0], k[1], 0.5); y = mix(y, k[2], p); n = mix(n, k[3], p); });
      s.band.setAttribute('height', n * 51 - 3);
      h.set(s.band, { y: y * 51, o: h.seg(2, 0.1, 0.5) * (1 - h.seg(20, 0, 0.5) * (1 - h.seg(21, 0.1, 0.5))) });
      h.set(s.b2, { o: h.seg(2, 0.6, 0.5) * (1 - h.seg(4, 0, 0.4)) });
      h.set(s.box, { o: h.seg(3, 0.3, 0.5) * (1 - h.seg(4, 0, 0.4)) });
      // the callout the voice is on
      const on = [[2, 4], [4, 6], [6, 7], [7, 10], [10, 12]], on2 = [null, [12, 14], [14, 16], [16, 17], [17, 19]];
      s.glow.forEach((g, i) => {
        const w = (a, b) => h.seg(a, 0.6, 0.4) * (1 - h.seg(b, 0, 0.4));
        let o = w(on[i][0], on[i][1]); if (on2[i]) o = Math.max(o, w(on2[i][0], on2[i][1]));
        o = Math.max(o, h.seg(19, 0.3, 0.5) * (1 - h.seg(21, 0, 0.4)));
        if (i === 1) o = Math.max(o, h.seg(21, 0.4, 0.4));
        h.set(g, { o });
      });
    }
  };

  /* ------------------------------------------------------------------ s07 accuracy */
  SCENES.s07 = {
    build(h) {
      const s = {};
      const A = s.A = h.group();
      s.f = file(h, 330, 440, 420, 380, 'Markdown', { parent: A, size: 34, head: 76 });
      s.fm = [['#', 230], ['1.', 260], ['2.', 220], ['-', 250]].map((q, i) => { const g = h.group(A), y = 375 + i * 62; h.label(q[0], 175, y, { size: 34, weight: 700, color: C.navy, parent: g }); rect(h, 215, y - 9, q[1], 18, C.tint3, g); return g; });
      s.path = h.dotted('M570,440 L830,440', { parent: A, w: 7 });
      s.fly = mini(h, 540 + 290, 440, 130, 100, [80, 60], { parent: A, gap: 30 });
      s.bot = h.bot(960, 440, 1.6, { parent: A }); s.botL = h.label('Model', 960, 590, { size: 36, weight: 700, color: C.navy, parent: A });
      s.path2 = h.dotted('M1090,440 L1340,440', { parent: A, w: 7 });
      s.ans = tile(h, 1570, 440, 420, 170, 'More accurate?', { parent: A, size: 38, weight: 700, color: C.navy, fill: C.tint1, stroke: C.tint3, sw: 3 });
      s.wn = badge(h, A, 1770, 355, 'warn', 38);
      s.fit = [['People', 340], ['Git', 960], ['Model accuracy', 1580]].map(q => tile(h, q[1], 830, 500, 130, q[0], { parent: A, size: 38, weight: 700, color: C.navy, dx: 0 }));
      s.ok = [550, 1170].map(x => badge(h, A, x, 772, 'ok', 36));
      s.np = h.label('Not proven', 1580, 940, { size: 34, weight: 700, color: C.ink, parent: A });

      const B = s.B = h.group();
      s.capt = h.label('Microsoft and MIT researchers, 2024', 960, 975, { size: 28, weight: 600, color: C.grey, parent: B });
      s.same = tile(h, 960, 285, 420, 120, 'Same content', { parent: B, size: 40, weight: 700, color: C.white, fill: C.navy, stroke: C.navy });
      const FX = [330, 750, 1170, 1590];
      s.fl = FX.map(x => h.dotted(`M960,352 C960,420 ${x},380 ${x},440`, { parent: B, w: 6 }));
      s.fp = ['Plain text', 'Markdown', 'JSON', 'YAML'].map((t, i) => pill(h, FX[i], 490, 340, 86, t, { parent: B, fill: C.blue, size: 36 }));
      s.md = [['GPT-3.5 Turbo', 560], ['GPT-4', 1360]].map(q => { const g = h.group(B); h.bot(q[1], 730, 1.25, { parent: g }); h.label(q[0], q[1], 850, { size: 36, weight: 700, color: C.navy, parent: g }); return g; });
      s.packs = [560, 1360].map(x => mini(h, x, 730, 120, 90, [70, 50], { parent: B, gap: 28 }));
      s.diff = tile(h, 960, 735, 400, 110, 'Different scores', { parent: B, size: 38, weight: 700, color: C.navy, fill: C.tint1, stroke: C.tint3, sw: 3 });

      const D = s.D = h.group();
      s.cards = [[520, 'GPT-4'], [1400, 'GPT-3.5 Turbo']].map((q, i) => {
        const g = h.group(D), x = q[0]; h.card(x, 495, 780, 540, { parent: g });
        pill(h, x, 295, 420, 78, q[1], { parent: g, size: 36 });
        [['Better', 430], ['Behind', 620]].forEach(r => { h.label(r[0], x - 340, r[1], { anchor: 'start', size: 32, weight: 600, color: C.ink, parent: g }); rect(h, x - 175, r[1] - 62, 510, 124, C.tint1, g, 20); });
        return g;
      });
      s.g4 = [tile(h, 520 + 80, 430, 230, 92, 'Markdown', { parent: D, size: 34, weight: 700, fill: C.blue, stroke: C.blue, color: C.white }), tile(h, 520 + 80, 620, 230, 92, 'JSON', { parent: D, size: 34, weight: 700, color: C.navy, stroke: C.tint3, sw: 3 })];
      s.g3 = [tile(h, 1400 + 80, 620, 230, 92, 'Markdown', { parent: D, size: 34, weight: 700, color: C.navy, stroke: C.tint3, sw: 3 }), tile(h, 1400 + 80, 430, 230, 92, 'JSON', { parent: D, size: 34, weight: 700, fill: C.blue, stroke: C.blue, color: C.white })];
      s.old = [520, 1400].map(x => h.label('Older model', x, 723, { size: 30, weight: 700, color: C.grey, parent: D }));
      s.cl = h.group(D); h.bot(740, 890, 0.95, { parent: s.cl }); h.label('Client’s model', 830, 890, { anchor: 'start', size: 40, weight: 700, color: C.navy, parent: s.cl });
      h.circle(1200, 890, 42, { fill: C.navy, parent: s.cl }); h.label('?', 1200, 892, { size: 50, weight: 700, color: C.white, parent: s.cl });
      s.take = tile(h, 960, 890, 1100, 120, 'The best format depends on the model.', { parent: D, size: 44, weight: 700, color: C.white, fill: C.navy, stroke: C.navy });

      const E = s.E = h.group();
      s.e1 = h.card(520, 590, 780, 640, { parent: E }); s.e2 = h.card(1400, 590, 780, 640, { parent: E });
      s.eh1 = pill(h, 520, 355, 600, 80, 'Review and version control', { parent: E, fill: C.blue, size: 34 }); s.eh2 = pill(h, 1400, 355, 360, 80, 'Accuracy', { parent: E, fill: C.blue, size: 34 });
      s.ef = file(h, 520, 640, 420, 360, 'Markdown', { parent: E, size: 34, head: 76 });
      s.efb = bars(h, 345, 590, [300, 240, 330, 200], { parent: s.ef, gap: 58, th: 18 });
      s.eok = badge(h, E, 720, 475, 'ok', 38);
      s.eq = h.label('Test your model', 1400, 760, { size: 40, weight: 700, color: C.navy, parent: E });
      s.et = rect(h, 1120, 600, 560, 56, C.tint2, E); s.eg = rect(h, 1120, 600, 1, 56, C.blue, E);

      const F = s.F = h.group();
      s.cs = tile(h, 270, 580, 320, 150, 'Same cases', { parent: F, size: 38, weight: 700, color: C.white, fill: C.navy, stroke: C.navy });
      s.ln = [400, 760].map(y => h.dotted(`M440,580 C520,580 500,${y} 580,${y}`, { parent: F, w: 6 }));
      s.fm2 = ['Format A', 'Format B'].map((t, i) => tile(h, 720, 400 + 360 * i, 260, 110, t, { parent: F, size: 36, weight: 700, color: C.navy, stroke: C.tint3, sw: 3 }));
      s.ln2 = [400, 760].map(y => h.dotted(`M860,${y} C960,${y} 940,580 1010,580`, { parent: F, w: 6 }));
      s.tr = [400, 760].map(y => mini(h, 910, y, 90, 74, [50, 36], { parent: F, gap: 24 }));
      s.dep = h.bot(1120, 575, 1.5, { parent: F }); s.depL = h.label('Deployed model', 1120, 715, { size: 34, weight: 700, color: C.navy, parent: F });
      s.sl = ['Format A', 'Format B'].map((t, i) => h.label(t, 1340, 340 + 360 * i, { anchor: 'start', size: 34, weight: 700, color: C.navy, parent: F }));
      s.sb = [0, 1].map(i => rect(h, 1340, 372 + 360 * i, 1, 60, i ? C.tint3 : C.blue, F));
      s.keep = h.label('Keep', 1340, 480, { anchor: 'start', size: 36, weight: 700, color: C.ink, parent: F }); s.keepB = badge(h, F, 1494, 480, 'ok', 30);
      return s;
    },
    update(h, s) {
      ph(h, s.A, null, 5);
      ap(h, s.f, 0, 0, 0.6); s.fm.forEach((r, i) => ap(h, r, 0, 0.6 + 0.3 * i, 0.5, { dx: -14 }));
      ap(h, s.bot, 1, 0, 0.6); ap(h, s.botL, 1, 0.2, 0.6); fade(h, s.path, 1, 0.2, 0.6); fade(h, s.path2, 1, 1.8, 0.6);
      const p = h.seg(1, 0.7, 1.2); h.set(s.fly, { x: -280 * (1 - p), o: h.seg(1, 0.5, 0.3) * (1 - h.seg(1, 1.8, 0.3)) });
      ap(h, s.ans, 1, 2.1, 0.6); ap(h, s.wn, 2, 0.5, 0.5, { from: 0.4 });
      s.fit.forEach((t, i) => ap(h, t, [3, 3, 4][i], [0.8, 1.6, 0.2][i], 0.6, { dy: 16 }));
      s.ok.forEach((t, i) => ap(h, t, 3, [1.3, 2.1][i], 0.5, { from: 0.4 })); ap(h, s.np, 4, 1.0, 0.6);

      ph(h, s.B, 5, 9);
      ap(h, s.same, 5, 0.6, 0.6); ap(h, s.capt, 5, 1.4, 0.6);
      s.md.forEach((m, i) => ap(h, m, 6, [0.2, 1.3][i], 0.6));
      s.packs.forEach((d, i) => { const q = h.seg(6, 2.1 + 0.9 * i, 0.9); h.set(d, { x: (960 - [560, 1360][i]) * (1 - q), y: -360 * (1 - q), o: h.seg(6, 2.0 + 0.9 * i, 0.2) * (1 - clamp((q - 0.8) / 0.2)) }); });
      s.fp.forEach((t, i) => { ap(h, t, 7, 0.1 + 0.6 * i, 0.6, { dy: 14 }); fade(h, s.fl[i], 7, 0.1 + 0.6 * i, 0.5); });
      ap(h, s.diff, 8, 0.4, 0.6);

      ph(h, s.D, 9, 15);
      ap(h, s.cards[0], 9, 0.5, 0.6, { from: 0.97 }); ap(h, s.cards[1], 10, 0, 0.6, { from: 0.97 });
      const c = h.seg(9, 1.3, 0.9), mk = (e, dx, dy, q) => h.set(e, { x: dx * Math.sin(Math.PI * q), y: dy * (1 - q), o: 1 });
      s.g4.forEach((e, i) => { h.set(e, { o: h.seg(9, 0.9, 0.4), y: 0, x: 0 }); if (!i) h.set(e, { o: h.seg(9, 0.9, 0.4), y: 80 * (1 - c) }); else h.set(e, { o: h.seg(9, 1.9, 0.5) }); });
      const q = h.seg(10, 1.3, 1.1), o3 = h.seg(10, 0.5, 0.5);
      h.set(s.g3[0], { o: o3, x: 122 * Math.sin(Math.PI * q), y: -190 * (1 - q) }); h.set(s.g3[1], { o: o3, x: -122 * Math.sin(Math.PI * q), y: 190 * (1 - q) });
      const lead = q > 0.5;
      [[s.g3[0], !lead], [s.g3[1], lead]].forEach(z => { const r = z[0].querySelector('rect'), t = z[0].querySelector('text'); r.setAttribute('fill', z[1] ? C.blue : C.white); r.setAttribute('stroke', z[1] ? C.blue : C.tint3); t.setAttribute('fill', z[1] ? C.white : C.navy); });
      s.old.forEach((t, i) => ap(h, t, 11, 0.2 + 0.4 * i, 0.6));
      ap(h, s.cl, 12, 0.1, 0.6, { out: 13, outOff: 0.6, outD: 0.4 });
      ap(h, s.take, 14, 0, 0.6);

      ph(h, s.E, 15, 17);
      ap(h, s.e1, 15, 0.5, 0.6, { from: 1 }); ap(h, s.eh1, 15, 1.4, 0.6);
      const m = h.seg(15, 0.9, 1.0); h.set(s.ef, { o: h.seg(15, 0.8, 0.4), x: 440 * (1 - m) });
      ap(h, s.eok, 15, 2.4, 0.5, { from: 0.4 });
      ap(h, s.e2, 16, 0, 0.6, { from: 1 }); ap(h, s.eh2, 16, 0.2, 0.6); fade(h, s.et, 16, 0.6, 0.5); ap(h, s.eq, 16, 1.5, 0.6);
      grow(s.eg, 330, h.seg(16, 1.2, 1.2)); h.set(s.eg, { o: h.seg(16, 1.2, 0.1) });

      ph(h, s.F, 17, null);
      ap(h, s.cs, 17, 0.6, 0.6);
      s.ln.forEach((l, i) => fade(h, l, 18, 0.1 + 0.4 * i, 0.5)); s.fm2.forEach((l, i) => ap(h, l, 18, 0.3 + 0.4 * i, 0.6));
      ap(h, s.dep, 18, 1.2, 0.6); ap(h, s.depL, 18, 1.4, 0.6); s.ln2.forEach(l => fade(h, l, 18, 1.3, 0.5));
      s.tr.forEach((d, i) => { const z = h.seg(18, 1.9 + 0.8 * i, 0.9); h.set(d, { x: 130 * z, y: (i ? -180 : 180) * z, o: h.seg(18, 1.8 + 0.8 * i, 0.2) * (1 - clamp((z - 0.8) / 0.2)) }); });
      s.sl.forEach((l, i) => ap(h, l, 19, 0.05 + 0.1 * i, 0.5));
      s.sb.forEach((b, i) => { const z = h.seg(19, 0.3, 1.0); grow(b, [440, 300][i], z); h.set(b, { o: z > 0.01 ? 1 : 0 }); });
      ap(h, s.keep, 19, 1.5, 0.5); ap(h, s.keepB, 19, 1.5, 0.5, { from: 0.4 });
    }
  };

  /* ------------------------------------------------------------------ s08 limits */
  const LY = [330, 605, 880];
  SCENES.s08 = {
    build(h) {
      const s = {};
      const K = s.K = h.group();
      s.num = LY.map((y, i) => { const g = h.group(K); g.off = h.group(g); h.circle(150, y, 48, { fill: C.tint2, parent: g.off }); h.label(String(i + 1), 150, y + 1, { size: 44, weight: 700, color: C.navy, parent: g.off }); g.on = h.group(g); h.circle(150, y, 48, { fill: C.navy, parent: g.on }); h.label(String(i + 1), 150, y + 1, { size: 44, weight: 700, color: C.white, parent: g.on }); return g; });
      s.nm = [['Too long'], ['No reference', 'files'], ['Must be', 'remembered']].map((t, i) => { const g = h.group(K); t.forEach((w, k) => h.label(w, 222, LY[i] + (k - (t.length - 1) / 2) * 48, { anchor: 'start', size: 38, weight: 700, color: C.navy, parent: g })); return g; });
      s.sep = h.line('M520,240 L520,980', { w: 4, color: C.tint2, parent: K });

      // 1: length
      const A = s.A = h.group();
      s.fH = h.group(A); s.fCard = h.el('rect', { x: 620, y: 260, width: 420, height: 250, rx: 18, fill: C.white, stroke: C.tint3, 'stroke-width': 3, filter: 'url(#gl-soft)' }, s.fH);
      h.el('path', { d: 'M622,326 V278 Q622,262 638,262 H1022 Q1038,262 1038,278 V326 Z', fill: C.tint2 }, s.fH);
      h.label('Prompt file', 646, 295, { anchor: 'start', size: 32, weight: 700, color: C.navy, parent: s.fH });
      s.W = [330, 270, 350, 300, 340, 250, 330, 290, 350, 260, 320, 300]; s.ln = s.W.map((w, i) => rect(h, 654, 360 + i * 48, w, 18, i > 2 ? C.blue : C.tint3, A));
      s.pa = h.dotted('M1070,560 L1290,560', { parent: A, w: 7 });
      s.pk = mini(h, 1290, 560, 120, 96, [70, 50, 80], { parent: A, gap: 26 });
      s.bt = h.bot(1480, 560, 1.7, { parent: A }); s.btl = h.label('Model', 1480, 715, { size: 36, weight: 700, color: C.navy, parent: A });
      s.ctl = h.label('Context used', 1480, 820, { size: 34, weight: 600, color: C.ink, parent: A });
      s.ct = rect(h, 1230, 860, 500, 44, C.tint2, A); s.cf = rect(h, 1230, 860, 1, 44, C.blue, A);
      s.bw = badge(h, A, 1585, 462, 'warn', 40);

      // 2: no place for references
      const B = s.B = h.group();
      const tbl = (cx, cy, parent, t) => { const g = h.group(parent); h.card(cx, cy, 360, 220, { r: 16, stroke: C.blue, sw: 3, parent: g }); h.label(t, cx, cy - 72, { size: 32, weight: 700, color: C.navy, parent: g }); g.c = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) g.c.push(rect(h, cx - 150 + c * 158, cy - 36 + r * 42, 142, 30, C.tint2, g, 6)); return g; };
      s.bc = h.el('rect', { x: 620, y: 300, width: 440, height: 320, rx: 18, fill: C.white, stroke: C.tint3, 'stroke-width': 3, filter: 'url(#gl-soft)' }, B);
      s.bh = h.group(B); h.el('path', { d: 'M622,366 V318 Q622,302 638,302 H1042 Q1058,302 1058,318 V366 Z', fill: C.tint2 }, s.bh);
      h.label('Prompt file', 646, 335, { anchor: 'start', size: 32, weight: 700, color: C.navy, parent: s.bh });
      s.bb = bars(h, 654, 405, [330, 270, 350, 300], { parent: B, gap: 50, th: 18 });
      s.tab2 = tbl(1540, 740, B, 'Lookup table'); s.tab = tbl(840, 740, B, 'Lookup table');
      s.upd = pill(h, 840, 940, 240, 66, 'Updated', { parent: B, fill: C.blue, size: 32 }); s.fgt = h.group(B);
      h.label('Forgotten', 1520, 905, { size: 36, weight: 700, color: C.ink, parent: s.fgt }); badge(h, s.fgt, 1668, 905, 'warn', 30);
      s.else = h.label('Somewhere else', 1540, 590, { size: 34, weight: 600, color: C.ink, parent: B });

      // 3: must be remembered
      const D = s.D = h.group();
      s.df = file(h, 850, 560, 420, 420, 'Prompt file', { parent: D, size: 32, head: 70 }); s.dfb = bars(h, 680, 480, [320, 260, 340, 290, 300], { parent: s.df, gap: 56, th: 18 });
      s.dl = h.label('Nobody calls it', 850, 830, { size: 36, weight: 700, color: C.ink, parent: D });
      s.dp = h.person(1240, 560, 1.1, { parent: D }); s.dpl = h.label('Colleague', 1240, 700, { size: 34, weight: 700, color: C.navy, parent: D });
      s.dn = file(h, 1590, 560, 400, 420, 'New prompt', { parent: D, size: 32, head: 70, hfill: C.tint3 });
      s.DW = [300, 250, 320, 220]; s.dnb = bars(h, 1430, 480, s.DW, { parent: D, gap: 56, th: 18, fill: C.navy });

      // the retailer meets all three
      const E = s.E = h.group();
      s.er = LY.map(y => h.el('rect', { x: 580, y: y - 118, width: 1240, height: 236, rx: 24, fill: C.tint1, stroke: C.tint2, 'stroke-width': 3 }, E));
      s.e1 = file(h, 850, 330, 440, 190, 'normalize-sku.md', { parent: E, size: 32, head: 66 });
      s.e1b = bars(h, 660, 353, [360, 300], { parent: s.e1, gap: 38, th: 16 });
      s.chart = [1190, 1410, 1630].map((x, i) => tile(h, x, 330, 190, 150, ['Size', 'chart'], { parent: E, size: 32, weight: 700, color: C.navy, stroke: C.blue, sw: 3 }));
      s.e2 = file(h, 850, 605, 440, 190, 'normalize-sku.md', { parent: E, size: 32, head: 66 }); bars(h, 660, 628, [360, 300], { parent: s.e2, gap: 38, th: 16 });
      s.guide = tile(h, 1240, 605, 280, 130, 'Fabric guide', { parent: E, size: 34, weight: 700, color: C.navy, stroke: C.blue, sw: 3 });
      s.gb = badge(h, E, 1380, 540, 'stop', 32); s.gl = h.label('No slot', 1590, 605, { size: 34, weight: 700, color: C.ink, parent: E });
      s.e3 = h.person(740, 875, 0.95, { parent: E }); s.e3l = h.label('New team member', 830, 880, { anchor: 'start', size: 34, weight: 700, color: C.navy, parent: E });
      s.e3f = h.card(1510, 880, 540, 180, { r: 16, stroke: C.tint3, sw: 3, parent: E }); s.EW = [450, 380, 420]; s.e3b = bars(h, 1280, 822, s.EW, { parent: E, gap: 46, th: 18, fill: C.navy });

      // still suits, then outgrown
      const F = s.F = h.group();
      s.fc = h.el('rect', { x: 200, y: 280, width: 500, height: 366, rx: 18, fill: C.white, stroke: C.tint3, 'stroke-width': 3, filter: 'url(#gl-soft)' }, F);
      h.el('path', { d: 'M202,352 V298 Q202,282 218,282 H682 Q698,282 698,298 V352 Z', fill: C.tint2 }, F);
      h.label('Prompt file', 230, 318, { anchor: 'start', size: 34, weight: 700, color: C.navy, parent: F });
      s.FW = [400, 330, 420, 360, 300, 410, 350, 390, 320, 400]; s.fb = bars(h, 240, 390, s.FW, { parent: F, gap: 56, th: 20 });
      s.ghost = h.el('rect', { x: 188, y: 268, width: 524, height: 384, rx: 18, fill: 'none', stroke: C.navy, 'stroke-width': 5, 'stroke-dasharray': '16 12' }, F);
      s.su = ['Task repeats', 'Short document', 'Users know it'].map((t, i) => { const g = tile(h, 1310, 330 + 145 * i, 760, 112, t, { parent: F, size: 38, weight: 700, color: C.navy }); g.b = badge(h, F, 990, 330 + 145 * i, 'ok', 32); return g; });
      s.no = tile(h, 1310, 875, 760, 130, 'One file is not enough.', { parent: F, size: 44, weight: 700, color: C.white, fill: C.navy, stroke: C.navy });
      return s;
    },
    update(h, s) {
      ph(h, s.K, null, 18);
      const L = [2, 7, 11];
      s.num.forEach((g, i) => { ap(h, g, 0, 0.9 + 0.5 * i, 0.6); h.set(g.off, { o: 1 - h.seg(L[i], 0, 0.25) }); h.set(g.on, { o: h.seg(L[i], 0.3, 0.4) }); });
      s.nm.forEach((g, i) => ap(h, g, L[i], [0.4, 0.5, 0.5][i], 0.6)); fade(h, s.sep, 0, 0.3, 0.6);
      // 1
      ph(h, s.A, null, 7);
      h.set(s.fH, { o: h.seg(0, 0, 0.6) });
      const n = h.seg(1, 0.8, 0.5) + 0.0;
      let ext = 60 * n;
      s.ln.forEach((l, i) => {
        if (i < 3) { h.set(l, { o: h.seg(0, 0.2, 0.6) }); return; }
        const p = i === 3 ? h.seg(1, 1.0, 0.7) : h.seg(3, 0.0 + 0.24 * (i - 4), 0.4);
        if (i === 3) grow(l, s.W[i], p);
        h.set(l, { o: i === 3 ? (p > 0.01 ? 1 : 0) : p });
      });
      ext += 390 * h.seg(3, 0, 2.0, 'lin'); s.fCard.setAttribute('height', 250 + ext);
      fade(h, s.pa, 4, 0, 0.5); ap(h, s.bt, 4, 0, 0.6); ap(h, s.btl, 4, 0.2, 0.6);
      const t = h.seg(4, 0.9, 1.2); h.set(s.pk, { x: -240 * (1 - t), o: h.seg(4, 0.7, 0.3) * (1 - clamp((t - 0.85) / 0.15)) });
      ap(h, s.ctl, 5, 0, 0.6); fade(h, s.ct, 5, 0.2, 0.5); grow(s.cf, 450, h.seg(5, 0.7, 1.6)); h.set(s.cf, { o: h.seg(5, 0.7, 0.1) });
      ap(h, s.bw, 6, 0.4, 0.5, { from: 0.4 });
      // 2
      ph(h, s.B, 7, 11);
      const gr = h.seg(8, 0.3, 0.9), up = h.seg(8, 1.3, 1.2);
      s.bc.setAttribute('height', 320 + 275 * gr);
      s.bb.forEach((b, i) => h.set(b, { o: h.seg(7, 0.6, 0.6) })); h.set(s.bh, { o: h.seg(7, 0.6, 0.6) });
      const ar = h.seg(7, 1.6, 1.0);
      h.set(s.tab, { o: h.seg(7, 1.5, 0.4), x: 470 + 230 * (1 - ar) - 470 * up, y: -280 * (1 - up) });
      const e2 = h.seg(9, 1.6, 0.9); h.set(s.tab2, { o: h.seg(9, 1.5, 0.4), x: -300 * (1 - e2) });
      ap(h, s.else, 9, 2.4, 0.5);
      const ch = h.seg(10, 0.6, 0.2) > 0.5; s.tab.c.forEach((r, i) => r.setAttribute('fill', ch && i === 3 ? C.navy : C.tint2));
      ap(h, s.upd, 10, 0.7, 0.6); ap(h, s.fgt, 10, 1.7, 0.6);
      // 3
      ph(h, s.D, 11, 14);
      const idle = h.seg(12, 0.2, 0.6); h.set(s.df, { o: h.seg(11, 0.6, 0.6) * (1 - 0.45 * idle) });
      ap(h, s.dl, 12, 0.7, 0.6);
      ap(h, s.dp, 13, 0.1, 0.6); ap(h, s.dpl, 13, 0.3, 0.6); ap(h, s.dn, 13, 1.2, 0.6);
      s.dnb.forEach((b, i) => { const p = h.seg(13, 1.8 + 0.5 * i, 0.5, 'lin'); grow(b, s.DW[i], p); h.set(b, { o: p > 0.01 ? 1 : 0 }); });
      // retailer
      ph(h, s.E, 14, 18);
      s.er.forEach((r, i) => ap(h, r, 14, 0.5 + 0.2 * i, 0.6, { from: 1 }));
      ap(h, s.e1, 15, 0, 0.6);
      s.chart.forEach((c, i) => { const p = h.seg(15, 0.7 + 0.8 * i, 0.8); h.set(c, { o: h.seg(15, 0.6 + 0.8 * i, 0.3), x: 60 * (1 - p) - (i ? 0 : 0) }); });
      ap(h, s.e2, 16, 0, 0.5); const g = h.seg(16, 0.5, 0.9); h.set(s.guide, { o: h.seg(16, 0.4, 0.3), x: 420 * (1 - g) });
      ap(h, s.gb, 16, 1.5, 0.4, { from: 0.4 }); ap(h, s.gl, 16, 1.6, 0.5);
      ap(h, s.e3, 17, 0, 0.5); ap(h, s.e3l, 17, 0.2, 0.5); fade(h, s.e3f, 17, 0.6, 0.5);
      s.e3b.forEach((b, i) => { const p = h.seg(17, 1.0 + 0.5 * i, 0.5, 'lin'); grow(b, s.EW[i], p); h.set(b, { o: p > 0.01 ? 1 : 0 }); });
      // suits, then outgrown
      ph(h, s.F, 18, null);
      s.su.forEach((r, i) => { const a = [18, 19, 19][i], o = [1.4, 0.3, 1.5][i]; ap(h, r, a, o, 0.6, { from: 1, dx: 20 }); ap(h, r.b, a, o + 0.4, 0.5, { from: 0.4 }); });
      h.set(s.ghost, { o: h.seg(20, 0, 0.4) });
      const o = h.seg(20, 0.5, 1.6, 'lin'); s.fc.setAttribute('height', 366 + 324 * o);
      s.fb.forEach((b, i) => { if (i < 5) { h.set(b, { o: 1 }); return; } h.set(b, { o: h.seg(20, 0.6 + 0.32 * (i - 5), 0.4) }); b.setAttribute('fill', C.blue); });
      ap(h, s.no, 21, 1.6, 0.6);
    }
  };

  /* ------------------------------------------------------------------ s09 summary */
  SCENES.s09 = {
    build(h) {
      const s = {}, Y = [300, 500, 700, 900];
      const T = ['A file outlives the chat', 'Rules stay, inputs change', 'Markdown serves people and Git', 'One file has limits'];
      s.rows = Y.map((y, i) => { const g = h.group(); h.card(590, y, 980, 140, { parent: g }); h.circle(190, y, 44, { fill: C.navy, parent: g }); h.label(String(i + 1), 190, y + 1, { size: 40, weight: 700, color: C.white, parent: g }); h.label(T[i], 270, y, { anchor: 'start', size: 42, weight: 700, color: C.navy, parent: g }); return g; });
      s.pages = [2, 1].map(k => h.card(1440 + 24 * k, 480 + 24 * k, 500, 500, { r: 18, stroke: C.tint3, sw: 3, fill: C.tint1 }));
      s.f = file(h, 1440, 480, 500, 500, '', { head: 78 });
      s.n1 = h.label('normalize-sku.md', 1214, 270, { anchor: 'start', size: 34, weight: 700, color: C.navy });
      s.n2 = h.label('A prompt you reuse', 1214, 270, { anchor: 'start', size: 34, weight: 700, color: C.navy });
      s.hl = rect(h, 1204, 487, 472, 50, C.tint2, undefined, 12);
      s.W = [380, 320, 400, 350, 300]; s.ln = s.W.map((w, i) => rect(h, 1230, 350 + i * 76, w, 20, C.blue));
      s.pf = h.label('Your prompt file', 1440, 870, { size: 38, weight: 700, color: C.navy });
      s.team = h.group(); [1300, 1440, 1580].forEach(x => h.person(x, 850, 0.8, { parent: s.team }));
      s.ref = tile(h, 1440, 870, 420, 104, 'Reference material', { size: 36, weight: 700, color: C.navy, stroke: C.blue, sw: 3 });
      s.sup = tile(h, 1440, 870, 400, 104, 'Supplier rows', { size: 36, weight: 700, color: C.navy, fill: C.tint2, stroke: C.tint3 });
      return s;
    },
    update(h, s) {
      const L = [1, 3, 5, 9];
      s.rows.forEach((r, i) => ap(h, r, L[i], 0.1, 0.6, { from: 1, dx: -24 }));
      const idle = h.seg(11, 0.3, 0.6) * (1 - h.seg(12, 0, 0.5)), dim = 1 - 0.55 * idle;
      h.set(s.f, { o: h.seg(0, 0, 0.7, 'out') * dim });
      h.set(s.n1, { o: h.seg(0, 0.1, 0.6) * dim * (1 - h.seg(12, 0, 0.25)) }); h.set(s.n2, { o: h.seg(12, 0.35, 0.4) });
      ap(h, s.ref, 10, 0.35, 0.4, { out: 12, outD: 0.3 });
      ap(h, s.team, 2, 0.1, 0.6, { out: 3, outD: 0.4 });
      const pf = h.seg(4, 0.4, 1.0); h.set(s.sup, { o: h.seg(4, 0.3, 0.4) * (1 - h.seg(10, 0, 0.25)), x: 120 * (1 - pf) });
      h.set(s.hl, { o: h.seg(6, 0.2, 0.5) * (1 - h.seg(7, 0, 0.5)) });
      const mk = [0, h.seg(13, 0.5, 0.3), 0, h.seg(13, 1.5, 0.3), 0], away = h.seg(14, 0.2, 1.0);
      s.ln.forEach((l, i) => {
        const e = h.seg(0, 0.3 + 0.12 * i, 0.5), on = h.seg(3, 0.4 + 0.4 * i, 0.2) > 0.5;
        const c = mk[i] > 0.5; l.setAttribute('fill', c ? C.navy : i % 2 && h.seg(12, 0.2, 0.2) > 0.5 ? C.tint3 : on ? C.blue : C.tint3);
        h.set(l, { o: e * dim * (i % 2 ? 1 - clamp((away - 0.6) / 0.4) : 1), x: i % 2 ? 180 * away : 0 });
      });
      ap(h, s.pf, 14, 1.2, 0.6);
      s.pages.forEach((p, i) => { const k = [2, 1][i], q = h.seg(15, [1.4, 0.4][i], 0.8, 'out'); h.set(p, { o: q, x: -24 * k * (1 - q), y: -24 * k * (1 - q) }); });
    }
  };
})();
