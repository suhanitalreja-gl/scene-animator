/* scenes.js for Context and Process Mapping: Sharing Skills Safely
 * One SCENES.<id> per scene in script.json. Every action is anchored to a subtitle line (0-based).
 * The intro and outro are animated by intro_outro.js (generated).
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
      r: hh / 2, fill: o.fill || C.navy, stroke: o.fill || C.navy, color: o.color || C.white,
      size: o.size || 28, weight: 700, shadow: o.shadow, parent: o.parent
    });
  }
  const text = (h, s, x, y, parent, o = {}) =>
    h.label(s, x, y, { size: o.size || 30, weight: o.weight || 700, color: o.color || C.navy, anchor: o.anchor, parent });
  function bdg(h, parent, x, y, kind, r) { const b = h.badge(x, y, kind, r); parent.appendChild(b); return b; }
  function qmark(h, parent, x, y, r = 30) {
    const g = h.group(parent);
    h.circle(x, y, r, { fill: C.yellow, parent: g });
    h.label('?', x, y + 1, { size: r * 1.2, weight: 700, color: C.ink, parent: g });
    return g;
  }
  function iconDoc(h, cx, cy, sc = 1, parent) {
    const g = h.group(parent), w = 40 * sc, hh = 52 * sc;
    h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: 7 * sc, fill: C.white, stroke: C.blue, 'stroke-width': 4 * sc }, g);
    for (let k = 0; k < 3; k++)
      h.el('rect', { x: cx - w / 2 + 9 * sc, y: cy - hh / 2 + 11 * sc + k * 11 * sc, width: (k === 2 ? 14 : 22) * sc, height: 5 * sc, rx: 2.5 * sc, fill: C.tint3 }, g);
    return g;
  }
  function iconKey(h, cx, cy, parent) {
    const g = h.group(parent);
    h.circle(cx - 26, cy, 22, { fill: C.white, stroke: C.blue, sw: 10, parent: g });
    h.line(`M${cx - 4},${cy} L${cx + 46},${cy} M${cx + 24},${cy} L${cx + 24},${cy + 20} M${cx + 44},${cy} L${cx + 44},${cy + 20}`, { w: 10, parent: g });
    return g;
  }
  function folder(h, cx, cy, w, hh, parent) {
    const g = h.group(parent);
    h.el('rect', { x: cx - w / 2, y: cy - hh / 2 - 22, width: w * 0.42, height: 44, rx: 12, fill: C.tint3 }, g);
    h.card(cx, cy, w, hh, { r: 16, fill: C.tint1, stroke: C.tint3, sw: 3, parent: g });
    return g;
  }
  function magnifier(h, cx, cy, parent) {
    const g = h.group(parent);
    h.circle(cx - 8, cy - 8, 30, { fill: 'none', stroke: C.navy, sw: 9, parent: g });
    h.line(`M${cx + 14},${cy + 14} L${cx + 40},${cy + 40}`, { w: 12, color: C.navy, parent: g });
    return g;
  }
  function flag(h, x, y, label, parent) {         // release tag on a pole, foot at (x, y)
    const g = h.group(parent);
    h.line(`M${x},${y} L${x},${y - 100}`, { w: 6, color: C.navy, parent: g });
    h.el('rect', { x, y: y - 112, width: 220, height: 56, rx: 10, fill: C.navy }, g);
    h.label(label, x + 110, y - 84, { size: 26, weight: 700, color: C.white, parent: g });
    return g;
  }
  function ap(h, el, i, off, d, o = {}) {
    const p = h.seg(i, off, d === undefined ? 0.6 : d, o.ease || 'out');
    const f = o.from === undefined ? 0.9 : o.from;
    h.set(el, { o: p * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p), y: (o.dy || 0) * (1 - p) });
    return p;
  }
  // visibility of a phase that starts at line a and ends when line b starts
  const phase = (h, el, a, b) => h.set(el, { o: (a <= 0 ? 1 : h.seg(a, 0.5, 0.6)) * (b === undefined ? 1 : 1 - h.seg(b, 0, 0.45)) });
  // move el (built at x0,y0) by (dx,dy) during line i
  function move(h, el, i, off, d, dx, dy, o = {}) {
    const p = h.seg(i, off, d, 'inOut');
    h.set(el, { x: dx * p, y: dy * p, o: h.seg(i, off - 0.5, 0.5) * (o.stay ? 1 : 1 - clamp((p - 0.85) / 0.15)) });
    return p;
  }

  /* ------------------------------------------------------------------ 1. cover */
  SCENES.s01 = {
    build(h) {
      const s = {};
      const X = [360, 960, 1560];
      s.p1 = h.group();
      s.msg = h.group(s.p1);
      h.card(960, 280, 520, 150, { fill: C.tint1, parent: s.msg });
      text(h, 'Chat message', 960, 236, s.msg, { size: 26, color: C.grey });
      s.zip = pill(h, 960, 305, 360, 66, 'Skill.zip', { parent: s.p1, size: 30 });
      s.fly = X.map(() => iconDoc(h, 960, 305, 1.3, s.p1));
      s.people = X.map(x => h.person(x, 885, 0.85, { parent: s.p1 }));
      s.copies = X.map((x, i) => {
        const g = h.group(s.p1);
        h.card(x, 605, 420, 330, { parent: g });
        text(h, 'team-skill', x, 478, g, { size: 30 });
        const bars = [0, 1, 2, 3].map(k => h.el('rect', { x: x - 160, y: 525 + k * 54, width: 320, height: 30, rx: 15, fill: C.tint2 }, g));
        return { g, bars };
      });
      s.gap = h.el('rect', { x: 800, y: 633, width: 320, height: 30, rx: 15, fill: 'none', stroke: C.red, 'stroke-width': 4, 'stroke-dasharray': '10 8' }, s.p1);
      s.three = text(h, 'Three copies', 360, 300, s.p1, { size: 36 });
      s.missing = text(h, 'One missing check', 960, 800, s.p1, { size: 30, color: C.red });
      s.ok = X.map(x => bdg(h, s.p1, x + 180, 470, 'ok', 26));
      s.q = X.map(x => qmark(h, s.p1, x + 180, 470, 30));

      s.p2 = h.group();
      s.skill = h.group(s.p2);
      h.card(960, 590, 400, 360, { parent: s.skill });
      text(h, 'Shared Skill', 960, 455, s.skill, { size: 34 });
      s.rows = [0, 1, 2].map(k => h.el('rect', { x: 820, y: 505 + k * 56, width: 280, height: 30, rx: 15, fill: C.tint2 }, s.skill));
      const slots = [[390, 420, 'Version control'], [1530, 420, 'Instructions'], [390, 780, 'Owner'], [1530, 780, 'Limits']];
      s.slotG = h.group(s.p2);
      s.empty = slots.map(a => h.el('rect', { x: a[0] - 220, y: a[1] - 48, width: 440, height: 96, rx: 48, fill: 'none', stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, s.slotG));
      s.full = slots.map(a => pill(h, a[0], a[1], 440, 96, a[2], { parent: s.slotG, size: 32 }));
      s.data = h.group(s.p2);
      h.doc(360, 590, 200, 150, { parent: s.data });
      text(h, 'Client data', 360, 705, s.data, { size: 30 });
      s.bot = h.group(s.p2);
      h.bot(1560, 590, 1.2, { parent: s.bot });
      text(h, 'Agent', 1560, 710, s.bot, { size: 30 });
      s.bad = h.el('rect', { x: 820, y: 673, width: 280, height: 40, rx: 20, fill: C.red }, s.p2);
      s.badLab = text(h, 'Unchecked edit', 960, 820, s.p2, { size: 30, color: C.red });
      s.read = h.circle(1140, 590, 16, { fill: C.navy, parent: s.p2 });

      s.p3 = h.group();
      s.q1 = h.group(s.p3);
      h.card(520, 600, 640, 480, { parent: s.q1 });
      [380, 520, 660].forEach(x => h.person(x, 540, 0.85, { parent: s.q1 }));
      text(h, 'Others depend on it', 520, 740, s.q1, { size: 36 });
      s.q2 = h.group(s.p3);
      h.card(1400, 600, 640, 480, { parent: s.q2 });
      iconDoc(h, 1250, 550, 2.4, s.q2);
      h.el('rect', { x: 1388, y: 450, width: 24, height: 200, rx: 12, fill: C.navy }, s.q2);
      h.server(1550, 550, 140, { parent: s.q2 });
      text(h, 'Only what we allow', 1400, 740, s.q2, { size: 36 });
      s.mark = qmark(h, s.p3, 960, 320, 44);
      return s;
    },
    update(h, s) {
      const dx = [-600, 0, 600];
      phase(h, s.p1, 0, 7);
      ap(h, s.msg, 0, 0, 0.6);
      const up = h.seg(1, 0.1, 0.8, 'inOut');
      h.set(s.zip, { o: h.seg(0, 0.6, 0.6), y: 0, s: 1 + 0.1 * up * (1 - h.seg(2, 0, 0.5)) });
      s.people.forEach((p, i) => ap(h, p, 1, 0.3 + 0.55 * i, 0.5));
      s.fly.forEach((f, i) => {
        const p = h.seg(2, 0.1 + 0.55 * i, 0.7, 'inOut');
        h.set(f, { x: dx[i] * p, y: 300 * p, o: h.seg(2, 0.55 * i, 0.3) * (1 - h.seg(2, 0.8 + 0.55 * i, 0.25)) });
      });
      s.copies.forEach((c, i) => {
        ap(h, c.g, 2, 0.9 + 0.55 * i, 0.5);
        const e = h.seg(3, 0.4 + 0.7 * i, 0.5);
        c.bars.forEach((b, k) => b.setAttribute('fill', k === [0, 3, 1][i] && e > 0.5 ? C.blue : C.tint2));
        if (i === 1) h.set(c.bars[2], { o: 1 - h.seg(4, 0.8, 0.7) });
        else h.set(c.bars[2], { o: 1 });
      });
      h.set(s.gap, { o: h.seg(4, 1.5, 0.5) });
      ap(h, s.missing, 4, 1.8, 0.6);
      ap(h, s.three, 2, 1.6, 0.6);
      s.ok.forEach((b, i) => h.set(b, { o: h.seg(5, 0.1 + 0.9 * i, 0.5) * (1 - h.seg(6, 0, 0.25)), s: 0.5 + 0.5 * h.seg(5, 0.1 + 0.9 * i, 0.5) }));
      s.q.forEach((b, i) => ap(h, b, 6, 0.35 + 0.35 * i, 0.5, { from: 0.4 }));

      phase(h, s.p2, 7, 13);
      ap(h, s.skill, 7, 0.6, 0.7, { from: 0.8, dy: 30 });
      h.set(s.slotG, { o: 1 - h.seg(10, 0, 0.45) });
      s.empty.forEach((e, i) => h.set(e, { o: h.seg(8, 0.2 + 0.3 * i, 0.5) * (1 - h.seg(9, 0.3 + 0.55 * i, 0.3)) }));
      s.full.forEach((e, i) => ap(h, e, 9, 0.6 + 0.55 * i, 0.5));
      const dp = h.seg(10, 1.2, 1.5, 'inOut');
      h.set(s.data, { o: h.seg(10, 0.5, 0.5) * (1 - 0.0 * dp), x: 210 * dp });
      ap(h, s.bot, 11, 0, 0.6);
      s.rows.forEach((r, k) => r.setAttribute('fill', h.seg(11, 0.8 + 0.6 * k, 0.3) > 0.5 ? C.blue : C.tint2));
      const bp = h.seg(12, 0.2, 0.7, 'out');
      h.set(s.bad, { o: bp, y: -90 * (1 - bp) });
      ap(h, s.badLab, 12, 0.7, 0.5);
      const rp = h.seg(12, 1.1, 1.1, 'inOut');
      h.set(s.read, { x: 340 * rp, o: h.seg(12, 1.0, 0.3) * (1 - clamp((rp - 0.85) / 0.15)) });

      phase(h, s.p3, 13);
      ap(h, s.q1, 13, 0.6, 0.7, { dy: 24 });
      ap(h, s.mark, 13, 1.6, 0.5, { from: 0.4 });
      ap(h, s.q2, 14, 0.2, 0.7, { dy: 24 });
    }
  };

  /* ------------------------------------------------------------------ 2. agenda */
  SCENES.s02 = {
    build(h) {
      const s = {};
      const Y = [310, 500, 670, 840];
      s.path = h.dotted('M190,350 L190,800', { w: 6 });
      s.num = Y.map((y, i) => {
        const g = h.group();
        h.circle(190, y, 40, { fill: C.navy, parent: g });
        h.label(String(i + 1), 190, y + 2, { size: 34, weight: 700, color: C.white, parent: g });
        return g;
      });
      const items = ['Define release tag, owner and enforced limit', 'Write instructions a teammate can follow',
        'Trace a change from request to update', 'Separate written rules from enforced limits'];
      s.items = items.map((t, i) => text(h, t, 270, Y[i], undefined, { size: 40, anchor: 'start', color: C.ink }));
      s.terms = [['Release tag', 400], ['Skill owner', 700], ['Enforced limit', 1000]].map(a =>
        pill(h, a[1], 395, 270, 62, a[0], { fill: C.tint1, color: C.navy, shadow: false, size: 28 }));
      s.trace = h.line('M1340,670 L1700,670', { w: 6, color: C.tint3 });
      s.dot = h.circle(1340, 670, 18, { fill: C.blue });
      s.mate = h.person(1650, 500, 0.6);
      s.ins = iconDoc(h, 1340, 500, 1.3);
      s.box = h.card(930, 840, 1360, 100, { fill: 'none', stroke: C.blue, sw: 4, shadow: false });
      return s;
    },
    update(h, s) {
      s.num.forEach((n, i) => ap(h, n, 0, 0.2 + 0.35 * i, 0.5, { from: 0.5 }));
      h.set(s.path, { o: h.seg(1, 0.2, 0.7) });
      s.num.forEach((n, i) => { if (i > 0) return; });
      ap(h, s.items[0], 2, 0, 0.6, { dx: 24, from: 1 });
      s.terms.forEach((t, i) => ap(h, t, 3, 0.1 + 0.7 * i, 0.5));
      ap(h, s.items[1], 4, 0, 0.6, { dx: 24, from: 1 });
      ap(h, s.mate, 4, 0.8, 0.6);
      const q = h.seg(5, 0.4, 2.0, 'inOut');
      h.set(s.ins, { x: 230 * q, o: h.seg(5, 0, 0.4) });
      ap(h, s.items[2], 6, 0, 0.6, { dx: 24, from: 1 });
      h.set(s.trace, { o: h.seg(6, 0.6, 0.6) });
      const p = h.seg(7, 0.2, 1.8, 'inOut');
      h.set(s.dot, { x: 360 * p, o: h.seg(6, 1.0, 0.5) });
      ap(h, s.items[3], 8, 0, 0.6, { dx: 24, from: 1 });
      h.set(s.box, { o: h.seg(10, 0.8, 0.6) });
    }
  };

  /* ------------------------------------------------------------------ 3. history */
  SCENES.s03 = {
    build(h) {
      const s = {};
      // a: a Skill is text files and scripts
      s.a = h.group();
      s.fold = folder(h, 520, 600, 420, 300, s.a);
      text(h, 'Skill folder', 520, 800, s.a);
      s.f1 = tile(h, 1250, 480, 420, 110, 'SKILL.md', { parent: s.a, size: 34 });
      s.f2 = tile(h, 1250, 710, 420, 110, 'check.py', { parent: s.a, size: 34 });
      // b: diff, commit message, later reader
      s.b = h.group();
      s.diff = h.group(s.b);
      h.card(740, 380, 900, 250, { parent: s.diff });
      text(h, 'Diff', 340, 290, s.diff, { anchor: 'start', size: 28, color: C.grey });
      s.old = tile(h, 740, 360, 780, 70, 'Check every field', { parent: s.b, fill: C.tint1, shadow: false, size: 30 });
      s.strike = h.line('M590,360 L890,360', { w: 5, color: C.red, parent: s.b });
      s.neu = tile(h, 740, 450, 780, 70, 'Check key fields', { parent: s.b, stroke: C.green, sw: 4, shadow: false, size: 30 });
      s.bot = h.group(s.b);
      h.bot(1550, 380, 1.1, { parent: s.bot });
      text(h, 'Behaviour', 1550, 495, s.bot, { size: 30 });
      s.bq = qmark(h, s.b, 1660, 300, 32);
      s.msg = h.group(s.b);
      h.card(740, 750, 900, 340, { parent: s.msg });
      text(h, 'Commit message', 340, 620, s.msg, { anchor: 'start', size: 28, color: C.grey });
      s.what = h.group(s.b);
      text(h, 'What changed', 340, 690, s.what, { anchor: 'start', size: 30 });
      text(h, 'Shorter field check', 640, 690, s.what, { anchor: 'start', size: 28, color: C.ink, weight: 600 });
      s.why = h.group(s.b);
      text(h, 'Why', 340, 775, s.why, { anchor: 'start', size: 30 });
      text(h, 'Fewer repeated warnings', 640, 775, s.why, { anchor: 'start', size: 28, color: C.ink, weight: 600 });
      s.case = tile(h, 740, 865, 780, 70, 'Prompted by a long list of warnings', { parent: s.b, fill: C.tint1, shadow: false, size: 28 });
      s.reader = h.group(s.b);
      h.person(1650, 750, 1, { parent: s.reader });
      text(h, 'Later reader', 1650, 870, s.reader, { size: 30 });
      // c: release tag and roll back
      s.c = h.group();
      s.hist = h.line('M300,620 L1620,620', { w: 8, color: C.tint3, parent: s.c });
      s.dots = [360, 660, 960].map(x => h.circle(x, 620, 26, { fill: C.blue, parent: s.c }));
      s.bad = h.circle(1360, 620, 26, { fill: C.blue, parent: s.c });
      s.tag = flag(h, 960, 594, 'Release tag', s.c);
      s.links = h.group(s.c);
      [660, 960, 1260].forEach(x => h.dotted(`M${x},800 L960,655`, { w: 6, parent: s.links }));
      s.mates = [660, 960, 1260].map(x => h.person(x, 860, 0.75, { parent: s.c }));
      s.use = pill(h, 1360, 720, 180, 56, 'In use', { parent: s.c, fill: C.blue });
      s.back = h.group(s.c);
      h.dotted('M1360,580 C1330,440 1230,440 1200,480', { w: 7, color: C.navy, parent: s.back });
      text(h, 'Roll back', 1360, 420, s.back, { size: 36 });
      s.look = magnifier(h, 1450, 540, s.c);
      s.author = h.group(s.c);
      h.person(1640, 470, 0.8, { parent: s.author });
      text(h, 'Author', 1640, 565, s.author, { size: 28 });
      // d: the hospital case
      s.d = h.group();
      s.skill = h.group(s.d);
      h.card(900, 390, 500, 230, { parent: s.skill });
      text(h, 'discharge-audit', 900, 320, s.skill, { size: 34 });
      text(h, 'Medication step', 900, 385, s.skill, { size: 26, color: C.grey, weight: 600 });
      h.el('rect', { x: 710, y: 420, width: 380, height: 30, rx: 15, fill: C.tint2 }, s.skill);
      s.step = h.el('rect', { x: 710, y: 420, width: 380, height: 30, rx: 15, fill: C.blue }, s.d);
      s.doc = h.group(s.d);
      h.doc(310, 370, 210, 150, { parent: s.doc });
      text(h, 'Draft summary', 310, 480, s.doc, { size: 28 });
      s.sign = h.group(s.d);
      h.person(1580, 380, 1, { parent: s.sign });
      text(h, 'Doctor signs', 1580, 500, s.sign, { size: 28 });
      s.gapFlag = pill(h, 900, 560, 420, 60, 'Missing detail flagged', { parent: s.d, fill: C.tint1, color: C.navy });
      s.doc2 = h.group(s.d);
      iconDoc(h, 560, 375, 2, s.doc2);
      s.dose = pill(h, 1580, 260, 300, 60, 'Dose missing', { parent: s.d, fill: C.red });
      s.line = h.group(s.d);
      h.line('M560,830 L1360,830', { w: 8, color: C.tint3, parent: s.line });
      s.v1 = h.group(s.d);
      h.circle(560, 830, 28, { fill: C.blue, parent: s.v1 });
      text(h, 'Version 1.1', 560, 895, s.v1);
      s.v2 = h.group(s.d);
      s.v2dot = h.circle(1360, 830, 28, { fill: C.blue, parent: s.v2 });
      text(h, 'Version 1.2', 1360, 895, s.v2);
      s.tag1 = flag(h, 560, 800, 'Release tag', s.d);
      s.ok1 = bdg(h, s.d, 488, 830, 'ok', 26);
      s.use2 = pill(h, 1360, 955, 170, 54, 'In use', { parent: s.d, fill: C.blue });
      s.repair = h.group(s.d);
      h.circle(1360, 830, 44, { fill: 'none', stroke: C.red, sw: 6, parent: s.repair });
      text(h, 'Line to repair', 1600, 830, s.repair, { size: 28, color: C.red });
      s.ret = h.circle(1360, 830, 17, { fill: C.navy, parent: s.d });
      s.glow = h.el('rect', { x: 552, y: 680, width: 236, height: 72, rx: 14, fill: 'none', stroke: C.yellow, 'stroke-width': 7 }, s.d);
      return s;
    },
    update(h, s) {
      phase(h, s.a, 0, 2);
      ap(h, s.fold, 0, 0.2, 0.7);
      [s.f1, s.f2].forEach((f, i) => {
        const p = h.seg(1, 0.3 + 0.8 * i, 0.9, 'inOut');
        h.set(f, { x: -480 * (1 - p), o: h.seg(1, 0.3 + 0.8 * i, 0.4), s: 0.6 + 0.4 * p });
      });
      phase(h, s.b, 2, 7);
      ap(h, s.diff, 2, 0.5, 0.5);
      ap(h, s.old, 2, 0.7, 0.5);
      drawIn(h, s.strike, h.seg(2, 1.2, 0.7));
      ap(h, s.neu, 2, 1.8, 0.5, { dy: 30 });
      ap(h, s.bot, 3, 0.2, 0.6);
      ap(h, s.bq, 3, 1.4, 0.5, { from: 0.4 });
      ap(h, s.msg, 4, 0, 0.6);
      ap(h, s.what, 4, 0.9, 0.6, { dx: -20 });
      ap(h, s.why, 4, 1.9, 0.6, { dx: -20 });
      ap(h, s.case, 5, 0.3, 0.7, { dy: 24 });
      const r = h.seg(6, 0.5, 1.4, 'inOut');
      h.set(s.reader, { o: h.seg(6, 0.1, 0.5), x: -270 * r });

      phase(h, s.c, 7, 12);
      s.dots.forEach((d, i) => ap(h, d, 7, 0.8 + 0.5 * i, 0.5, { from: 0.4 }));
      h.set(s.hist, { o: h.seg(7, 0.6, 0.6) });
      ap(h, s.tag, 7, 2.6, 0.7, { dy: -40 });
      s.mates.forEach((m, i) => ap(h, m, 8, 0.3 + 0.4 * i, 0.6));
      h.set(s.links, { o: h.seg(8, 1.6, 0.6) });
      ap(h, s.bad, 9, 0.2, 0.6, { from: 0.4 });
      s.bad.setAttribute('fill', h.seg(9, 1.4, 0.4) > 0.5 ? C.red : C.blue);
      const u = h.seg(10, 0.5, 1.6, 'inOut');
      h.set(s.use, { o: h.seg(9, 0.6, 0.5), x: -400 * u });
      h.set(s.back, { o: h.seg(10, 0.4, 0.6) });
      ap(h, s.author, 11, 0, 0.5);
      const lk = h.seg(11, 0.3, 1.0, 'inOut');
      h.set(s.look, { o: h.seg(11, 0.2, 0.4), x: -70 * lk, y: 50 * lk });

      phase(h, s.d, 12);
      ap(h, s.skill, 12, 0.6, 0.7);
      ap(h, s.sign, 14, 0.9, 0.6);
      const dp = h.seg(13, 0.4, 1.4, 'inOut');
      h.set(s.doc, { o: h.seg(13, 0, 0.5) * (1 - h.seg(17, 0, 0.4)), x: 190 * dp });
      ap(h, s.gapFlag, 14, 0.2, 0.6);
      h.set(s.gapFlag, { o: h.seg(14, 0.2, 0.6) * (1 - h.seg(16, 0, 0.4)) });
      ap(h, s.line, 15, 0, 0.5, { from: 1 });
      ap(h, s.v1, 15, 0.1, 0.6);
      ap(h, s.tag1, 15, 0.6, 0.6, { dy: -30 });
      ap(h, s.ok1, 15, 1.1, 0.5, { from: 0.4 });
      ap(h, s.v2, 16, 0.2, 0.6);
      s.step.setAttribute('width', 380 - 230 * h.seg(16, 1.2, 1.4));
      h.set(s.step, { o: h.seg(12, 1.0, 0.5) });
      const p2 = h.seg(17, 0.5, 2.0, 'inOut');
      h.set(s.doc2, { o: h.seg(17, 0.4, 0.3) * (1 - h.seg(18, 0, 0.4)), x: 860 * p2 });
      ap(h, s.dose, 17, 2.3, 0.6);
      h.set(s.dose, { o: h.seg(17, 2.3, 0.6) * (1 - h.seg(18, 0, 0.4)) });
      s.v2dot.setAttribute('fill', h.seg(17, 2.3, 0.4) > 0.5 ? C.red : C.blue);
      const back = h.seg(18, 0.4, 1.5, 'inOut');
      h.set(s.use2, { o: h.seg(16, 0.8, 0.5), x: -800 * back + 0, y: 0 });
      if (back > 0.99) h.set(s.ok1, { o: 1 });
      ap(h, s.repair, 19, 0.6, 0.6, { from: 0.8 });
      h.set(s.glow, { o: h.seg(20, 0.3, 0.6) });
      const rt = h.seg(21, 0.3, 1.8, 'inOut');
      h.set(s.ret, { x: -800 * rt, o: h.seg(21, 0, 0.3) * (1 - clamp((rt - 0.85) / 0.15)) });
    }
  };
  function drawIn(h, path, p) { h.draw(path, p); h.set(path, { o: p > 0.001 ? 1 : 0 }); }

  /* ------------------------------------------------------------------ 4. README */
  SCENES.s04 = {
    build(h) {
      const s = {};
      s.a = h.group();
      s.mate = h.group(s.a);
      h.person(560, 560, 1.4, { parent: s.mate });
      text(h, 'Teammate', 560, 730, s.mate);
      s.sk = h.group(s.a);
      h.card(920, 560, 330, 190, { parent: s.sk });
      text(h, 'discharge-audit', 920, 535, s.sk);
      pill(h, 920, 605, 210, 50, 'Tagged', { parent: s.sk, fill: C.tint1, color: C.navy, shadow: false, size: 26 });
      s.author = h.group(s.a);
      h.person(1300, 560, 1.4, { parent: s.author });
      text(h, 'Author', 1300, 730, s.author);

      s.b = h.group();
      h.card(617, 615, 1066, 760, { parent: s.b });
      pill(h, 1030, 285, 180, 54, 'README', { parent: s.b, size: 26 });
      const Y = i => 320 + 68 * i;
      s.hl = [[1, 2], [3, 2], [5, 2], [7, 3]].map(a =>
        h.el('rect', { x: 110, y: Y(a[0]) - 32, width: 1014, height: 68 * a[1] - 4, rx: 14, fill: C.tint1 }, s.b));
      const lines = ['# discharge-audit', '## When to use', 'On a draft discharge summary, before the doctor signs.',
        '## Inputs needed', 'The draft summary and the patient’s medication list.', '## Output to expect',
        'A list of missing details, each with its place in the draft.', '## Not covered',
        'No diagnoses and no clinical orders.', 'Nothing is sent outside the hospital.'];
      s.rows = lines.map((t, i) => {
        const head = t.startsWith('#');
        return text(h, t, 140, Y(i), s.b, { anchor: 'start', size: 28, weight: head ? 700 : 500, color: head ? C.navy : C.ink });
      });
      const CY = [388, 524, 660, 830];
      s.calls = h.group();
      s.call = ['When to use', 'Inputs needed', 'Output to expect', 'Not covered'].map((t, i) => {
        const g = h.group(s.calls);
        h.card(1500, CY[i], 540, 110, { parent: g });
        h.circle(1282, CY[i], 28, { fill: C.navy, parent: g });
        h.label(String(i + 1), 1282, CY[i] + 1, { size: 28, weight: 700, color: C.white, parent: g });
        text(h, t, 1330, CY[i], g, { anchor: 'start', size: 30 });
        return g;
      });
      s.work = iconDoc(h, 1860 - 190, 388, 1.3, s.calls);
      s.workStop = bdg(h, s.calls, 1735, 388, 'stop', 24);
      s.miss = h.el('rect', { x: 1648, y: 490, width: 46, height: 66, rx: 8, fill: 'none', stroke: C.red, 'stroke-width': 4, 'stroke-dasharray': '9 7' }, s.calls);
      s.ans = qmark(h, s.calls, 1735, 524, 24);
      s.run = bdg(h, s.calls, 1710, 660, 'warn', 30);
      s.ask = qmark(h, s.calls, 1665, 830, 26);
      s.stop = bdg(h, s.calls, 1725, 830, 'stop', 26);

      s.c = h.group();
      s.md = h.group(s.c);
      h.card(1500, 450, 520, 280, { parent: s.md });
      text(h, 'SKILL.md', 1500, 350, s.md, { size: 34 });
      s.ex = [tile(h, 1500, 440, 440, 70, 'No diagnoses or orders', { parent: s.c, fill: C.tint1, shadow: false, size: 28 }),
        tile(h, 1500, 530, 440, 70, 'Nothing sent outside', { parent: s.c, fill: C.tint1, shadow: false, size: 28 })];
      s.bot = h.group(s.c);
      h.bot(1500, 750, 1.1, { parent: s.bot });
      text(h, 'Agent reads it', 1500, 870, s.bot, { size: 30 });
      s.tm = h.group(s.c);
      h.person(1500, 750, 1.1, { parent: s.tm });
      text(h, 'Teammate', 1500, 880, s.tm, { size: 30 });
      s.tmok = bdg(h, s.tm, 1600, 700, 'ok', 30);
      return s;
    },
    update(h, s) {
      phase(h, s.a, 0, 2);
      ap(h, s.mate, 0, 0, 0.6);
      ap(h, s.sk, 0, 0.8, 0.6);
      const w = h.seg(1, 0.6, 2.2, 'inOut');
      h.set(s.author, { o: h.seg(0, 0.3, 0.5) * (1 - 0.8 * w), x: 420 * w });

      h.set(s.b, { o: h.seg(2, 0.5, 0.6) });
      h.set(s.calls, { o: 1 - h.seg(17, 0, 0.45) });
      ap(h, s.rows[0], 2, 1.0, 0.6, { from: 1, dx: -20 });
      const at = [3, 5, 7, 9];
      s.call.forEach((c, i) => ap(h, c, at[i], 0.1, 0.6, { dx: 30, from: 1 }));
      [1, 3, 5, 7].forEach((r, i) => ap(h, s.rows[r], at[i], 0.5, 0.6, { from: 1, dx: -20 }));
      // body rows fill with the worked case
      [[2, 12, 0.3], [4, 13, 0.3], [6, 14, 0.3], [8, 15, 0.3], [9, 16, 0.3]].forEach(a =>
        ap(h, s.rows[a[0]], a[1], a[2], 0.8, { from: 1, dx: -30 }));
      const act = [[3, 5, 12], [5, 7, 13], [7, 9, 14], [9, 12, 15]];
      s.hl.forEach((r, i) => {
        const [a, b, c] = act[i];
        const first = h.seg(a, 0.3, 0.5) * (1 - h.seg(b, 0, 0.4));
        const second = h.seg(c, 0, 0.4) * (1 - h.seg(i === 3 ? 17 : c + 1, 0, 0.4));
        h.set(r, { o: Math.max(first, second) });
      });
      const u = h.seg(4, 0.2, 1.2, 'inOut');
      h.set(s.work, { o: h.seg(4, 0.1, 0.4), x: 90 * (1 - u) });
      ap(h, s.workStop, 4, 1.4, 0.5, { from: 0.4 });
      ap(h, s.miss, 6, 0, 0.6);
      ap(h, s.ans, 6, 1.4, 0.5, { from: 0.4 });
      ap(h, s.run, 8, 0.6, 0.6, { from: 0.4 });
      ap(h, s.ask, 10, 0.5, 0.6, { from: 0.4 });
      ap(h, s.stop, 11, 0.4, 0.6, { from: 0.4 });

      h.set(s.c, { o: h.seg(17, 0.5, 0.6) });
      ap(h, s.md, 17, 0.5, 0.6);
      s.ex.forEach((e, i) => {
        const p = h.seg(17, 0.9 + 0.5 * i, 1.0, 'inOut');
        h.set(e, { o: h.seg(17, 0.9 + 0.5 * i, 0.4), x: -420 * (1 - p), y: (i === 0 ? 424 : 402) * (1 - p) });
      });
      h.set(s.bot, { o: h.seg(18, 0.2, 0.5) * (1 - h.seg(19, 0, 0.3)) });
      h.set(s.tm, { o: h.seg(19, 0.4, 0.5) });
      h.set(s.tmok, { o: h.seg(19, 1.6, 0.5), s: 0.5 + 0.5 * h.seg(19, 1.6, 0.5) });
    }
  };

  /* ------------------------------------------------------------------ 5. one owner */
  SCENES.s05 = {
    build(h) {
      const s = {};
      const X = [460, 960, 1460];
      // a: everyone edits
      s.a = h.group();
      s.one = tile(h, 960, 380, 300, 150, 'One Skill', { parent: s.a, size: 34 });
      s.users = X.map(x => h.person(x, 820, 1, { parent: s.a }));
      text(h, 'Daily users', 960, 950, s.a);
      s.edits = X.map(x => pill(h, x, 660, 180, 60, 'Edit', { parent: s.a, fill: C.blue }));
      s.copies = X.map((x, i) => {
        const g = h.group(s.a);
        h.card(x, 390, 330, 220, { parent: g });
        [0, 1, 2].forEach(k => h.el('rect', { x: x - 120, y: 320 + k * 56, width: [[240, 130, 200], [170, 240, 90], [240, 200, 240]][i][k], height: 28, rx: 14, fill: C.tint3 }, g));
        return g;
      });
      s.gate = pill(h, 960, 570, 440, 70, 'Who decides?', { parent: s.a, size: 32 });
      // b: the owner
      s.b = h.group();
      s.owner = h.group(s.b);
      h.person(440, 500, 1.6, { parent: s.owner });
      text(h, 'Skill owner', 440, 690, s.owner, { size: 36 });
      s.appr = tile(h, 1250, 340, 640, 100, 'Approves every change', { parent: s.b, size: 32 });
      s.ver = tile(h, 1250, 490, 640, 100, 'Answers for version in use', { parent: s.b, size: 32 });
      s.edit = h.group(s.b);
      h.card(1250, 750, 640, 190, { parent: s.edit });
      text(h, 'Proposed edit', 1250, 695, s.edit, { size: 28, color: C.grey });
      text(h, 'Skip the final check', 1250, 765, s.edit, { size: 32, color: C.ink });
      s.fmt = pill(h, 1100, 915, 270, 60, 'Format passes', { parent: s.b, fill: C.green });
      s.wrong = pill(h, 1420, 915, 270, 60, 'Wrong method', { parent: s.b, fill: C.red });
      s.look = magnifier(h, 800, 700, s.b);
      // c: the route
      s.c = h.group();
      const S = [260, 610, 960, 1310, 1660], Y = 520;
      s.path = h.dotted('M260,520 L1660,520', { w: 7, parent: s.c });
      s.st = ['Request', 'Owner review', 'Test', 'New tag', 'Users update'].map((t, i) => tile(h, S[i], Y, 280, 120, t, { parent: s.c, size: 30, weight: 700, color: C.navy }));
      s.glow = S.map(x => h.el('rect', { x: x - 140, y: 460, width: 280, height: 120, rx: 22, fill: 'none', stroke: C.blue, 'stroke-width': 7 }, s.c));
      s.who = h.group(s.c);
      h.person(260, 800, 0.9, { parent: s.who });
      text(h, 'Teammate', 260, 905, s.who, { size: 28 });
      s.req = h.group(s.c);
      iconDoc(h, 260, 660, 1.6, s.req);
      s.cs = text(h, 'Failing case', 260, 420, s.c, { size: 30 });
      s.ok = bdg(h, s.c, 730, 450, 'ok', 28);
      s.lock = h.group(s.c);
      h.el('path', { d: 'M580,785 v-30 a30,30 0 0 1 60,0 v30', fill: 'none', stroke: C.navy, 'stroke-width': 10 }, s.lock);
      h.el('rect', { x: 565, y: 780, width: 90, height: 70, rx: 12, fill: C.navy }, s.lock);
      text(h, 'CODEOWNERS rule', 610, 890, s.lock, { size: 30 });
      s.short = h.group(s.c);
      h.dotted('M260,455 C330,250 890,250 950,450', { w: 7, color: C.grey, parent: s.short });
      bdg(h, s.short, 610, 300, 'stop', 28);
      s.bar = h.el('rect', { x: 860, y: 595, width: 0, height: 18, rx: 9, fill: C.blue }, s.c);
      s.tok = bdg(h, s.c, 1080, 450, 'ok', 28);
      s.tag = flag(h, 1310, 450, 'New tag', s.c);
      // d: three ways to reach people
      s.d = h.group();
      s.rel = pill(h, 960, 330, 320, 80, 'New release', { parent: s.d, size: 32 });
      s.way = [['One repository', 'Pull the new tag', 400], ['Larger organisation', 'Install a plugin', 960], ['Managed platform', 'Platform delivers it', 1520]].map(a => {
        const g = h.group(s.d);
        h.card(a[2], 760, 460, 260, { parent: g });
        h.person(a[2] - 100, 720, 0.55, { parent: g });
        h.person(a[2], 720, 0.55, { parent: g });
        h.person(a[2] + 100, 720, 0.55, { parent: g });
        text(h, a[0], a[2], 800, g, { size: 30 });
        text(h, a[1], a[2], 850, g, { size: 26, color: C.grey, weight: 600 });
        return { g, x: a[2] };
      });
      s.send = s.way.map(() => iconDoc(h, 960, 420, 1.5, s.d));
      // e: the hospital
      s.e = h.group();
      s.ph = h.group(s.e);
      h.person(860, 420, 1.2, { parent: s.ph });
      text(h, 'Pharmacist, owner', 860, 560, s.ph);
      s.nurse = h.group(s.e);
      h.person(230, 420, 1.2, { parent: s.nurse });
      text(h, 'Nurse', 230, 560, s.nurse);
      s.al = pill(h, 230, 280, 280, 60, 'Allergy check', { parent: s.e, fill: C.blue });
      s.pok = bdg(h, s.e, 960, 350, 'ok', 32);
      const W = [460, 860, 1260];
      s.wards = W.map((x, i) => tile(h, x, 850, 300, 120, 'Ward ' + 'ABC'[i], { parent: s.e, size: 32 }));
      s.rels = W.map(() => iconDoc(h, 860, 640, 1.5, s.e));
      s.says = tile(h, 1560, 340, 440, 100, 'What it says', { parent: s.e, size: 32 });
      s.sok = bdg(h, s.e, 1760, 292, 'ok', 26);
      s.can = tile(h, 1560, 520, 440, 100, 'What it can do', { parent: s.e, size: 32 });
      s.cq = qmark(h, s.e, 1760, 472, 28);
      return s;
    },
    update(h, s) {
      phase(h, s.a, 0, 4);
      ap(h, s.one, 0, 0, 0.6);
      h.set(s.one, { o: h.seg(0, 0, 0.6) * (1 - h.seg(2, 0, 0.4)) });
      s.users.forEach((u, i) => ap(h, u, 0, 0.3 + 0.2 * i, 0.5));
      s.edits.forEach((e, i) => {
        const p = h.seg(1, 0.2 + 0.2 * i, 1.0, 'inOut'), dx = (i - 1) * -440;
        h.set(e, { o: h.seg(0, 1.2 + 0.3 * i, 0.4) * (1 - clamp((p - 0.8) / 0.2)), x: dx * p, y: -230 * p });
      });
      s.copies.forEach((c, i) => {
        const p = h.seg(2, 0.4, 0.9, 'inOut');
        h.set(c, { o: h.seg(2, 0.4, 0.4), x: (960 - [460, 960, 1460][i]) * (1 - p), y: 0 });
      });
      ap(h, s.gate, 3, 0.3, 0.6);

      phase(h, s.b, 4, 9);
      ap(h, s.owner, 4, 0.6, 0.6);
      ap(h, s.appr, 4, 1.9, 0.6, { dx: 30 });
      ap(h, s.ver, 5, 0.3, 0.6, { dx: 30 });
      ap(h, s.edit, 6, 0.2, 0.6, { dy: 20 });
      const lk = h.seg(6, 0.7, 1.4, 'inOut');
      h.set(s.look, { o: h.seg(6, 0.5, 0.4), x: 140 * lk, y: 30 * lk });
      ap(h, s.fmt, 7, 0.6, 0.6);
      ap(h, s.wrong, 8, 1.0, 0.6);

      phase(h, s.c, 9, 18);
      h.set(s.path, { o: h.seg(9, 0.7, 0.6) });
      s.st.forEach((t, i) => ap(h, t, 9, 0.6 + 0.25 * i, 0.5));
      ap(h, s.who, 10, 0, 0.5);
      const go = (i, off, d) => h.seg(i, off, d, 'inOut');
      // the request: leaves the teammate, then moves station by station
      const q0 = go(10, 0.5, 1.0), q1 = go(12, 0.2, 1.1), q2 = go(15, 0.2, 1.1), q3 = go(16, 0.3, 0.9), q4 = go(17, 0.2, 1.2);
      h.set(s.req, { o: h.seg(10, 0.3, 0.4), x: 350 * q1 + 350 * q2 + 350 * q3 + 350 * q4, y: 0 * q0 - 0 });
      h.set(s.cs, { o: h.seg(11, 0.2, 0.5) * (1 - h.seg(12, 0, 0.3)) });
      const at = [10, 12, 15, 16, 17], off = [0.5, 1.2, 1.2, 1.1, 1.3];
      s.glow.forEach((g, i) => h.set(g, { o: h.seg(at[i], off[i], 0.5) * (i < 4 ? 1 - h.seg(at[i + 1], 0.2, 0.4) : 1) }));
      ap(h, s.ok, 12, 1.6, 0.5, { from: 0.4 });
      ap(h, s.lock, 13, 0.3, 0.7, { dy: -30 });
      ap(h, s.short, 14, 0.4, 0.7, { from: 1 });
      h.set(s.short, { o: h.seg(14, 0.4, 0.7) * (1 - h.seg(15, 0, 0.4)) });
      const nudge = h.seg(14, 2.4, 0.5) * (1 - h.seg(14, 3.0, 0.6));
      h.set(s.lock, { o: h.seg(13, 0.3, 0.7), s: 1 + 0.14 * nudge });
      s.bar.setAttribute('width', 200 * h.seg(15, 1.4, 1.6));
      h.set(s.bar, { o: h.seg(15, 1.3, 0.3) });
      ap(h, s.tok, 16, 0.2, 0.5, { from: 0.4 });
      ap(h, s.tag, 16, 1.2, 0.6, { dy: -30 });

      phase(h, s.d, 18, 21);
      ap(h, s.rel, 18, 0.5, 0.6);
      const when = [[18, 1.2], [19, 0.6], [20, 0.1]];
      s.way.forEach((w, i) => {
        const [l, o] = when[i];
        ap(h, w.g, l, Math.max(0, o - 0.4), 0.6);
        const p = h.seg(l, o + 0.3, 1.2, 'inOut');
        h.set(s.send[i], { x: (w.x - 960) * p, y: 210 * p, o: h.seg(l, o + 0.2, 0.3) * (1 - clamp((p - 0.85) / 0.15)) });
      });

      phase(h, s.e, 21);
      ap(h, s.ph, 21, 0.6, 0.6);
      ap(h, s.nurse, 21, 2.2, 0.6);
      const a = h.seg(22, 0.6, 1.2, 'inOut');
      h.set(s.al, { o: h.seg(22, 0.3, 0.4), x: 630 * a });
      ap(h, s.pok, 23, 0.5, 0.5, { from: 0.4 });
      h.set(s.al, { o: h.seg(22, 0.3, 0.4) * (1 - h.seg(23, 1.2, 0.4)), x: 630 * a });
      s.wards.forEach((w, i) => ap(h, w, 23, 0.9 + 0.3 * i, 0.3, { from: 1 }));
      s.rels.forEach((r, i) => {
        const p = h.seg(24, 0.2 + 0.6 * i, 0.8, 'inOut');
        h.set(r, { x: (i - 1) * 400 * p, y: 110 * p, o: h.seg(24, 0.1 + 0.6 * i, 0.2) * (1 - clamp((p - 0.85) / 0.15)) });
      });
      ap(h, s.says, 25, 0.2, 0.6, { dx: 30 });
      ap(h, s.sok, 25, 0.9, 0.5, { from: 0.4 });
      ap(h, s.can, 26, 0.2, 0.6, { dx: 30 });
      ap(h, s.cq, 26, 1.3, 0.5, { from: 0.4 });
    }
  };

  /* ------------------------------------------------------------------ 6. written rule, enforced limit */
  SCENES.s06 = {
    build(h) {
      const s = {};
      s.a = h.group();
      s.rule = h.group(s.a);
      h.card(960, 390, 800, 220, { parent: s.rule });
      text(h, 'SKILL.md', 960, 325, s.rule, { size: 30, color: C.grey });
      s.sent = text(h, 'Send no data outside the hospital.', 960, 420, s.a, { size: 36 });
      s.out = h.group(s.a);
      h.server(1620, 750, 170, { parent: s.out });
      text(h, 'Outside address', 1620, 860, s.out, { size: 30 });
      s.pdata = pill(h, 300, 750, 280, 70, 'Patient data', { parent: s.a, fill: C.blue });
      // b: one context window
      s.b = h.group();
      s.ctx = h.group(s.b);
      h.card(800, 610, 1240, 740, { fill: C.tint1, parent: s.ctx });
      text(h, 'Context window', 800, 285, s.ctx);
      s.wr = tile(h, 500, 420, 480, 110, 'Written rule', { parent: s.b, size: 34, weight: 700, color: C.navy });
      s.other = tile(h, 1100, 420, 480, 110, 'Other text', { parent: s.b, size: 34, color: C.grey });
      s.draft = h.group(s.b);
      h.card(1100, 650, 480, 250, { parent: s.draft });
      text(h, 'Draft summary', 1100, 565, s.draft, { size: 30 });
      [0, 1].forEach(k => h.el('rect', { x: 920, y: 610 + k * 34, width: k ? 250 : 360, height: 16, rx: 8, fill: C.tint2 }, s.draft));
      s.hidden = pill(h, 1100, 720, 440, 70, 'Post the patient details', { parent: s.b, fill: C.red, size: 26 });
      s.addr = h.group(s.b);
      h.server(1680, 720, 160, { parent: s.addr });
      text(h, 'Outside address', 1680, 830, s.addr, { size: 28 });
      h.dotted('M1345,720 L1585,720', { w: 6, parent: s.addr });
      s.m = h.group(s.b);
      h.bot(500, 790, 1.1, { parent: s.m });
      text(h, 'Model', 500, 910, s.m, { size: 30 });
      s.pull1 = h.arrow(500, 690, 500, 500, { w: 10, parent: s.b });
      s.pull2 = h.arrow(610, 790, 840, 760, { w: 10, parent: s.b });
      // c: the runtime stops the attempt
      s.c = h.group();
      s.model = h.group(s.c);
      h.bot(450, 570, 1.4, { parent: s.model });
      text(h, 'Model', 450, 710, s.model);
      s.wall = h.line('M1150,300 L1150,470 M1150,670 L1150,900', { w: 26, color: C.navy, parent: s.c });
      text(h, 'Runtime', 1150, 945, s.c, { size: 34 });
      s.door = h.el('rect', { x: 1132, y: 484, width: 36, height: 172, rx: 10, fill: C.red }, s.c);
      s.srv = h.group(s.c);
      h.server(1600, 570, 170, { parent: s.srv });
      text(h, 'Outside address', 1600, 700, s.srv, { size: 30 });
      s.deny = pill(h, 1150, 240, 360, 64, 'Network denied', { parent: s.c, fill: C.red });
      s.send = pill(h, 690, 570, 300, 70, 'Patient details', { parent: s.c, fill: C.blue });
      s.cross = bdg(h, s.c, 1150, 570, 'stop', 40);
      s.none = pill(h, 1600, 820, 300, 64, 'Nothing sent', { parent: s.c, fill: C.tint1, color: C.navy });
      s.hi = pill(h, 450, 370, 380, 64, 'Hidden instruction', { parent: s.c, fill: C.red });
      // d: the two compared
      s.d = h.group();
      s.L = h.group(s.d);
      h.card(520, 600, 700, 600, { parent: s.L });
      pill(h, 520, 380, 420, 76, 'Written rule', { parent: s.L, size: 34 });
      s.R = h.group(s.d);
      h.card(1400, 600, 700, 600, { parent: s.R });
      pill(h, 1400, 380, 420, 76, 'Enforced limit', { parent: s.R, size: 34 });
      s.l1 = tile(h, 520, 520, 600, 100, 'Influences the attempt', { parent: s.d, fill: C.tint1, shadow: false, size: 32 });
      s.r1 = tile(h, 1400, 520, 600, 100, 'Decides the outcome', { parent: s.d, fill: C.tint1, shadow: false, size: 32 });
      s.l2 = tile(h, 520, 660, 600, 100, 'Improves ordinary runs', { parent: s.d, fill: C.tint1, shadow: false, size: 32 });
      s.r2 = tile(h, 1400, 660, 600, 100, 'Protects client data', { parent: s.d, fill: C.tint1, shadow: false, size: 32 });
      s.lok = bdg(h, s.d, 820, 380, 'ok', 30);
      s.glow = h.card(1400, 600, 700, 600, { fill: 'none', stroke: C.blue, sw: 7, shadow: false, parent: s.d });
      s.cd = h.group(s.d);
      h.doc(1400, 810, 150, 110, { parent: s.cd });
      return s;
    },
    update(h, s) {
      phase(h, s.a, 0, 3);
      ap(h, s.rule, 0, 0, 0.6);
      ap(h, s.sent, 1, 0.2, 0.7, { from: 1, dx: -30 });
      ap(h, s.out, 1, 1.6, 0.6);
      const p = h.seg(2, 0.4, 2.0, 'inOut');
      h.set(s.pdata, { o: h.seg(2, 0, 0.4), x: 1060 * p });

      phase(h, s.b, 3, 10);
      ap(h, s.wr, 3, 0.8, 0.7, { dy: -60 });
      ap(h, s.other, 4, 0.4, 0.7, { dx: 60 });
      ap(h, s.draft, 5, 0.3, 0.7, { dy: 60 });
      ap(h, s.hidden, 6, 0.9, 0.7, { from: 0.5 });
      ap(h, s.addr, 7, 0.8, 0.7, { from: 1, dx: 30 });
      ap(h, s.m, 8, 0.3, 0.6);
      ap(h, s.pull1, 8, 1.3, 0.6, { from: 1 });
      ap(h, s.pull2, 8, 2.1, 0.6, { from: 1 });
      const w = h.seg(9, 0.3, 2.2, 'lin');
      h.set(s.m, { o: h.seg(8, 0.3, 0.6), x: 45 * Math.sin(w * Math.PI * 4) });

      phase(h, s.c, 10, 15);
      ap(h, s.model, 10, 0.6, 0.6);
      h.set(s.wall, { o: h.seg(10, 1.2, 0.8) });
      ap(h, s.srv, 10, 0.9, 0.6);
      const d = h.seg(11, 0.8, 1.2, 'inOut');
      h.set(s.door, { o: h.seg(11, 0.4, 0.4), y: -170 * (1 - d) });
      ap(h, s.deny, 12, 0.6, 0.6);
      ap(h, s.hi, 12, 1.8, 0.6);
      const go = h.seg(13, 0.5, 1.8, 'inOut');
      h.set(s.send, { o: h.seg(13, 0.1, 0.4), x: 290 * go });
      ap(h, s.cross, 14, 0.3, 0.5, { from: 0.4 });
      ap(h, s.none, 14, 1.4, 0.6);

      phase(h, s.d, 15);
      ap(h, s.L, 15, 0.6, 0.6, { dx: -20 });
      ap(h, s.l1, 15, 1.3, 0.6);
      ap(h, s.R, 16, 0, 0.6, { dx: 20 });
      ap(h, s.r1, 16, 0.8, 0.6);
      ap(h, s.l2, 17, 0.5, 0.6);
      ap(h, s.lok, 17, 1.8, 0.5, { from: 0.4 });
      h.set(s.r1, { o: h.seg(16, 0.8, 0.6), s: 1 + 0.06 * h.seg(16, 2.2, 0.5) * (1 - h.seg(16, 2.9, 0.5)) });
      h.set(s.glow, { o: h.seg(18, 0.3, 0.6) });
      ap(h, s.r2, 18, 0.9, 0.6);
      ap(h, s.cd, 19, 0.3, 0.6, { dy: 30 });
    }
  };

  /* ------------------------------------------------------------------ 7. limits */
  SCENES.s07 = {
    build(h) {
      const s = {};
      s.a = h.group();   // the sandbox picture, lines 0 to 22
      s.bot = h.group(s.a);
      h.bot(980, 460, 1.3, { parent: s.bot });
      text(h, 'Agent', 980, 590, s.bot);
      s.three = h.group(s.a);
      s.e3 = [520, 960, 1400].map(x => h.el('rect', { x: x - 160, y: 720, width: 320, height: 80, rx: 40, fill: 'none', stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, s.three));
      s.p3 = [['Read files', 520], ['Run tools', 960], ['Send data', 1400]].map(a => pill(h, a[1], 760, 320, 80, a[0], { parent: s.three, size: 32 }));
      s.box = h.el('rect', { x: 620, y: 240, width: 720, height: 700, rx: 34, fill: 'none', stroke: C.navy, 'stroke-width': 8 }, s.a);
      s.boxLab = text(h, 'Sandbox', 980, 285, s.a, { size: 34 });
      s.wl = h.line('M620,300 L620,880', { w: 18, color: C.blue, parent: s.a });
      s.wr = h.line('M1340,300 L1340,880', { w: 18, color: C.blue, parent: s.a });
      // reading
      s.f1 = h.group(s.a);
      folder(h, 280, 380, 300, 170, s.f1);
      s.f1a = text(h, 'Approved folder', 280, 510, s.a, { size: 28 });
      s.f1b = text(h, 'Draft summaries, meds', 280, 510, s.a, { size: 28 });
      s.f2 = h.group(s.a);
      folder(h, 280, 690, 300, 170, s.f2);
      text(h, 'Credentials', 280, 820, s.f2, { size: 28 });
      s.lock = bdg(h, s.a, 280, 690, 'stop', 34);
      s.page = iconDoc(h, 280, 380, 1.8, s.a);
      s.ro = pill(h, 280, 270, 260, 52, 'Read only', { parent: s.a, fill: C.tint1, color: C.navy, size: 26 });
      // tools
      s.t = h.group(s.a);
      s.t1 = tile(h, 810, 760, 310, 110, 'Needed tool', { parent: s.t, size: 30 });
      s.t2 = tile(h, 1150, 760, 310, 110, 'Other tool', { parent: s.t, size: 30, color: C.grey });
      s.t1ok = bdg(h, s.t, 945, 708, 'ok', 26);
      s.t2q = h.group(s.t);
      h.person(1150, 860, 0.4, { parent: s.t2q });
      text(h, 'Ask a person', 1210, 880, s.t2q, { anchor: 'start', size: 24 });
      s.run = h.circle(980, 625, 18, { fill: C.blue, parent: s.t });
      // the allowed-tools field
      s.f = h.group(s.a);
      h.card(980, 760, 640, 270, { fill: C.tint1, parent: s.f });
      text(h, 'allowed-tools', 980, 670, s.f, { size: 32 });
      s.li = tile(h, 830, 770, 260, 80, 'Listed tool', { parent: s.f, size: 28 });
      s.un = tile(h, 1130, 770, 260, 80, 'Unlisted tool', { parent: s.f, size: 28, color: C.grey });
      s.d1 = h.circle(980, 625, 18, { fill: C.blue, parent: s.f });
      s.d2 = h.circle(980, 625, 18, { fill: C.navy, parent: s.f });
      s.nolim = pill(h, 980, 862, 260, 52, 'Not a limit', { parent: s.f, fill: C.red, size: 26 });
      s.script = h.group(s.a);
      tile(h, 980, 760, 400, 110, 'Validation script', { parent: s.script, size: 32 });
      bdg(h, s.script, 1170, 708, 'ok', 28);
      s.srun = h.circle(980, 625, 18, { fill: C.blue, parent: s.a });
      // sending
      s.out = h.group(s.a);
      h.server(1650, 430, 160, { parent: s.out });
      text(h, 'Outside address', 1650, 540, s.out, { size: 28 });
      h.dotted('M1070,430 L1550,430', { w: 6, parent: s.out });
      s.gate = h.el('rect', { x: 1318, y: 360, width: 44, height: 140, rx: 12, fill: C.red }, s.a);
      s.gl = text(h, 'No outbound traffic', 1600, 320, s.a, { size: 30, color: C.red });
      s.nn = text(h, 'No network for script', 1600, 640, s.a, { size: 30, color: C.red });
      s.msg = pill(h, 1130, 430, 190, 56, 'Send data', { parent: s.a, fill: C.blue, size: 24 });
      s.hid = pill(h, 280, 380, 310, 60, 'Hidden instruction', { parent: s.a, fill: C.red, size: 26 });
      s.det = pill(h, 1130, 370, 230, 56, 'Patient details', { parent: s.a, fill: C.blue, size: 24 });
      // who sets the limits
      s.b = h.group();
      s.team = h.group(s.b);
      h.person(330, 520, 1.3, { parent: s.team });
      h.person(520, 520, 1.3, { parent: s.team });
      text(h, 'Platform or security', 425, 690, s.team);
      s.set = ['Read access', 'Tool approval', 'Network access'].map((t, i) => {
        const y = 340 + 180 * i;
        tile(h, 1150, y, 620, 120, t, { parent: s.b, size: 32, dx: -80 });
        h.el('rect', { x: 1300, y: y - 30, width: 120, height: 60, rx: 30, fill: C.tint2 }, s.b);
        const on = h.el('rect', { x: 1300, y: y - 30, width: 120, height: 60, rx: 30, fill: C.navy }, s.b);
        const knob = h.circle(1330, y, 24, { fill: C.white, parent: s.b });
        return { on, knob };
      });
      s.inst = pill(h, 1150, 900, 480, 76, 'Agreed before install', { parent: s.b, size: 32 });
      return s;
    },
    update(h, s) {
      phase(h, s.a, 0, 23);
      ap(h, s.bot, 0, 0, 0.6);
      h.set(s.three, { o: 1 - h.seg(2, 0, 0.4) });
      s.e3.forEach((e, i) => h.set(e, { o: h.seg(0, 1.4 + 0.7 * i, 0.5) * (1 - h.seg(1, 0.3 + 0.8 * i, 0.3)) }));
      s.p3.forEach((p, i) => ap(h, p, 1, 0.5 + 0.8 * i, 0.5));
      const bp = h.seg(2, 0.6, 1.6, 'inOut');
      drawIn(h, s.box, bp);
      h.set(s.boxLab, { o: h.seg(2, 1.6, 0.5) });
      h.set(s.wl, { o: h.seg(3, 0.3, 0.6) * (1 - h.seg(5, 0, 0.5)) });
      h.set(s.wr, { o: h.seg(4, 0.3, 0.6) * (1 - h.seg(5, 0, 0.5)) });
      ap(h, s.f1, 5, 0.3, 0.6, { dx: -30 });
      ap(h, s.f2, 5, 1.0, 0.6, { dx: -30 });
      h.set(s.f1a, { o: h.seg(6, 0.2, 0.5) * (1 - h.seg(17, 0, 0.3)) });
      h.set(s.f1b, { o: h.seg(17, 0.4, 0.5) });
      h.set(s.ro, { o: h.seg(6, 0.5, 0.5) });
      const pg = h.seg(6, 0.9, 1.6, 'inOut'), pg2 = h.seg(17, 1.0, 1.6, 'inOut');
      const pp = h.t >= h.cue(17).start ? pg2 : pg;
      h.set(s.page, { x: 590 * pp, y: 40 * pp, o: h.t >= h.cue(17).start ? h.seg(17, 0.8, 0.3) * (1 - clamp((pg2 - 0.85) / 0.15)) : h.seg(6, 0.8, 0.3) * (1 - clamp((pg - 0.85) / 0.15)) });
      ap(h, s.lock, 6, 2.6, 0.5, { from: 0.4 });

      h.set(s.t, { o: h.seg(7, 0.1, 0.5) * (1 - h.seg(10, 0, 0.4)) });
      ap(h, s.t1ok, 8, 0.6, 0.5, { from: 0.4 });
      const rn = h.seg(8, 1.1, 1.0, 'inOut');
      h.set(s.run, { x: -170 * rn, y: 100 * rn, o: h.seg(8, 1.0, 0.3) * (1 - clamp((rn - 0.85) / 0.15)) });
      ap(h, s.t2q, 9, 1.1, 0.6);

      h.set(s.f, { o: h.seg(10, 0.5, 0.5) * (1 - h.seg(14, 0, 0.4)) });
      ap(h, s.li, 11, 0.2, 0.6);
      const a = h.seg(11, 0.9, 1.3, 'inOut');
      h.set(s.d1, { x: -150 * a, y: 95 * a, o: h.seg(11, 0.8, 0.3) });
      ap(h, s.un, 12, 0.2, 0.6);
      const b = h.seg(12, 0.9, 1.3, 'inOut');
      h.set(s.d2, { x: 150 * b, y: 95 * b, o: h.seg(12, 0.8, 0.3) });
      ap(h, s.nolim, 13, 0.4, 0.6);

      ap(h, s.out, 14, 0.1, 0.6, { from: 1, dx: 20 });
      const gd = h.seg(15, 0.5, 1.0, 'inOut');
      h.set(s.gate, { o: h.seg(15, 0.3, 0.4), y: -90 * (1 - gd) });
      h.set(s.gl, { o: h.seg(15, 1.4, 0.5) });
      const m = h.seg(16, 0.8, 1.6, 'inOut');
      h.set(s.msg, { x: 85 * m, o: h.seg(16, 0.3, 0.4) * (1 - h.seg(17, 0, 0.4)) });

      ap(h, s.script, 18, 0.6, 0.6);
      const sr = h.seg(18, 1.4, 1.1, 'inOut');
      h.set(s.srun, { y: 100 * sr, o: h.seg(18, 1.3, 0.3) * (1 - clamp((sr - 0.85) / 0.15)) });
      h.set(s.nn, { o: h.seg(19, 0.4, 0.6) });
      const hi = h.seg(20, 0.5, 1.6, 'inOut');
      h.set(s.hid, { x: 570 * hi, y: -40 * hi, o: h.seg(20, 0.2, 0.4) * (1 - clamp((hi - 0.85) / 0.15)) });
      const dt = h.seg(21, 0.3, 1.5, 'inOut');
      h.set(s.det, { x: 60 * dt, y: 60 * dt, o: h.seg(21, 0.2, 0.4) });
      const bump = h.seg(22, 0.4, 0.4) * (1 - h.seg(22, 1.0, 0.5));
      h.set(s.gate, { o: h.seg(15, 0.3, 0.4), y: -90 * (1 - gd), s: 1 + 0.18 * bump });

      phase(h, s.b, 23);
      ap(h, s.team, 23, 0.5, 0.6);
      s.set.forEach((t, i) => {
        const p = h.seg(24, 0.6 + 0.8 * i, 0.6, 'inOut');
        h.set(t.on, { o: p });
        h.set(t.knob, { x: 60 * p });
      });
      ap(h, s.inst, 25, 0.8, 0.7, { dy: 20 });
    }
  };

  /* ------------------------------------------------------------------ 8. shared files */
  SCENES.s08 = {
    build(h) {
      const s = {};
      s.note = text(h, 'Note: an automated detector flagged these weaknesses; a flag does not show intent to harm.', 960, 1000, undefined, { size: 24, color: C.blue, weight: 600 });
      // a: what we commit spreads and stays
      s.a = h.group();
      s.run = h.group(s.a);
      h.bot(300, 520, 1.2, { parent: s.run });
      h.line('M470,400 L470,660', { w: 20, color: C.navy, parent: s.run });
      text(h, 'Runtime limits', 340, 720, s.run, { size: 30 });
      s.repo = h.group(s.a);
      folder(h, 960, 500, 340, 230, s.repo);
      text(h, 'Shared repository', 960, 660, s.repo, { size: 30 });
      s.file = iconDoc(h, 960, 500, 2, s.a);
      s.histBox = h.group(s.a);
      h.card(960, 845, 420, 160, { fill: C.tint1, parent: s.histBox });
      text(h, 'Git history', 960, 895, s.histBox, { size: 28 });
      s.ghost = iconDoc(h, 960, 815, 1.3, s.a);
      const CY = [330, 560, 790];
      s.clones = CY.map(y => h.person(1600, y, 0.8, { parent: s.a }));
      s.cl = text(h, 'Every clone', 1600, 920, s.a, { size: 30 });
      s.cf = CY.map(() => iconDoc(h, 960, 500, 1.3, s.a));
      s.del = bdg(h, s.a, 960, 500, 'stop', 34);
      // b: the scan figure
      s.b = h.group();
      s.weak = h.group(s.b);
      iconDoc(h, 960, 500, 5, s.weak);
      h.line('M940,440 L985,490 L945,520 L975,570', { w: 8, color: C.red, parent: s.weak });
      s.paper = h.group(s.b);
      text(h, 'Agent Skills in the Wild', 960, 265, s.paper, { size: 36 });
      text(h, 'Preprint, January 2026', 960, 315, s.paper, { size: 28, color: C.grey, weight: 600 });
      s.count = text(h, '', 960, 395, s.b, { size: 40, color: C.ink });
      s.fig = text(h, '26.1%', 960, 525, s.b, { size: 130 });
      s.track = h.el('rect', { x: 460, y: 630, width: 1000, height: 46, rx: 23, fill: C.tint2 }, s.b);
      s.fill = h.el('rect', { x: 460, y: 630, width: 0, height: 46, rx: 23, fill: C.blue }, s.b);
      s.flab = text(h, 'At least one vulnerability', 960, 720, s.b, { size: 32 });
      s.det = h.group(s.b);
      magnifier(h, 480, 640, s.det);
      s.detL = text(h, 'Automated detector', 260, 650, s.b, { size: 28 });
      s.vuln = tile(h, 620, 850, 620, 100, 'Weakness: could be exploited', { parent: s.b, size: 30 });
      s.harm = tile(h, 1300, 850, 620, 100, 'Harmful intent: not proven', { parent: s.b, size: 30, color: C.grey });
      // c: three rules at the repository door
      s.c = h.group();
      s.small = pill(h, 250, 260, 300, 66, '26.1% flagged', { parent: s.c, size: 28 });
      s.door = h.group(s.c);
      h.card(1500, 600, 420, 660, { fill: C.tint1, stroke: C.navy, sw: 6, parent: s.door });
      text(h, 'Repository', 1500, 320, s.door, { size: 34 });
      const RY = [420, 610, 800];
      s.slot = RY.map(y => h.el('rect', { x: 130, y: y - 70, width: 1080, height: 140, rx: 24, fill: 'none', stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, s.c));
      s.lab = ['No client data', 'No keys', 'Exact versions'].map((t, i) => text(h, t, 170, RY[i], s.c, { anchor: 'start', size: 36 }));
      s.rec = h.group(s.c);
      h.doc(660, 420, 150, 110, { parent: s.rec });
      s.syn = text(h, 'Synthetic tests only', 1500, 420, s.c, { size: 28 });
      s.recStop = bdg(h, s.c, 1220, 420, 'stop', 34);
      s.key = iconKey(h, 660, 610, s.c);
      s.keyStop = bdg(h, s.c, 1220, 610, 'stop', 34);
      s.pin = tile(h, 700, 800, 360, 90, 'Package, pinned', { parent: s.c, size: 28 });
      s.un1 = tile(h, 1030, 800, 260, 90, 'Unpinned', { parent: s.c, size: 28 });
      s.un2 = tile(h, 1030, 800, 260, 90, 'Unpinned, changed', { parent: s.c, size: 23, stroke: C.red, sw: 5, color: C.red });
      // d: synthetic files and the scan
      s.d = h.group();
      s.rp = h.group(s.d);
      folder(h, 1560, 540, 380, 260, s.rp);
      text(h, 'discharge-audit repo', 1560, 350, s.rp, { size: 30 });
      s.inv = text(h, 'Invented patients only', 340, 720, s.d, { size: 30 });
      s.pts = [0, 1, 2].map(i => iconDoc(h, 340, 440 + 90 * i, 1.6, s.d));
      s.scan = h.group(s.d);
      h.line('M900,330 L900,750', { w: 14, color: C.navy, parent: s.scan });
      text(h, 'Commit scan', 900, 800, s.scan, { size: 30 });
      s.beam = h.el('rect', { x: 860, y: 340, width: 80, height: 22, rx: 11, fill: C.blue }, s.d);
      s.commit = pill(h, 560, 540, 190, 64, 'Commit', { parent: s.d, fill: C.blue });
      s.okc = bdg(h, s.d, 1000, 470, 'ok', 30);
      s.hist = tile(h, 1560, 870, 380, 90, 'History', { parent: s.d, size: 30 });
      return s;
    },
    update(h, s) {
      h.set(s.note, { o: h.seg(-1, 0.1, 0.5) });
      phase(h, s.a, 0, 4);
      ap(h, s.run, 0, 0, 0.6);
      ap(h, s.repo, 1, 0.3, 0.7, { dy: 30 });
      const PY = [330, 560, 790];
      const inn = h.seg(2, 0.1, 0.6, 'out');
      h.set(s.file, { o: inn * (1 - h.seg(3, 1.2, 0.5)), y: -120 * (1 - inn) });
      s.clones.forEach((c, i) => ap(h, c, 1, 1.0 + 0.5 * i, 0.5));
      ap(h, s.cl, 1, 2.4, 0.5);
      s.cf.forEach((f, i) => {
        const p = h.seg(2, 0.8 + 0.55 * i, 0.8, 'inOut');
        h.set(f, { x: 520 * p, y: (PY[i] - 500) * p, o: h.seg(2, 0.7 + 0.55 * i, 0.2) });
      });
      h.set(s.del, { o: h.seg(3, 1.0, 0.4) * (1 - h.seg(3, 2.2, 0.4)), s: 0.5 + 0.5 * h.seg(3, 1.0, 0.4) });
      ap(h, s.histBox, 3, 0.2, 0.6);
      ap(h, s.ghost, 3, 2.0, 0.6, { from: 0.6 });

      h.set(s.b, { o: h.seg(4, 0.5, 0.6) * (1 - h.seg(12, 0, 0.45)) });
      h.set(s.weak, { o: h.seg(4, 0.6, 0.6) * (1 - h.seg(5, 0, 0.4)), x: 0 });
      ap(h, s.paper, 5, 0.5, 0.7, { dy: -20 });
      const n = h.seg(6, 0.2, 2.0, 'out');
      s.count.textContent = Math.round(31132 * n).toLocaleString('en-US') + ' Skills scanned';
      h.set(s.count, { o: h.seg(6, 0, 0.4) });
      h.set(s.track, { o: h.seg(7, 0, 0.5) });
      h.set(s.flab, { o: h.seg(7, 0.6, 0.6) });
      const f = h.seg(8, 0.2, 1.8, 'out');
      s.fill.setAttribute('width', 261 * (0.15 * h.seg(7, 0.8, 1.2) + 0.85 * f));
      h.set(s.fill, { o: h.seg(7, 0.8, 0.3) });
      s.fig.textContent = (26.1 * f).toFixed(1) + '%';
      h.set(s.fig, { o: h.seg(8, 0.1, 0.4) });
      const sw = h.seg(9, 0.3, 1.8, 'inOut');
      h.set(s.det, { x: 250 * sw, o: h.seg(9, 0.1, 0.4) * (1 - h.seg(10, 0, 0.4)) });
      h.set(s.detL, { o: h.seg(9, 0.3, 0.5) });
      ap(h, s.vuln, 10, 0.2, 0.6, { dy: 20 });
      ap(h, s.harm, 11, 0.3, 0.6, { dy: 20 });

      h.set(s.c, { o: h.seg(12, 0.5, 0.6) * (1 - h.seg(19, 0, 0.45)) });
      const sm = h.seg(12, 0.6, 0.9, 'inOut');
      h.set(s.small, { o: h.seg(12, 0.5, 0.4), x: 260 * (1 - sm), s: 1.5 - 0.5 * sm, y: 0 });
      ap(h, s.door, 12, 1.2, 0.7, { dx: 40 });
      s.slot.forEach((e, i) => ap(h, e, 13, 0.1 + 0.35 * i, 0.5, { from: 1 }));
      ap(h, s.lab[0], 14, 0.2, 0.5);
      const r = h.seg(14, 0.6, 1.3, 'inOut');
      h.set(s.rec, { o: h.seg(14, 0.3, 0.4), x: 420 * r });
      ap(h, s.recStop, 14, 2.0, 0.5, { from: 0.4 });
      ap(h, s.syn, 14, 2.6, 0.5);
      ap(h, s.lab[1], 15, 0, 0.5);
      const k = h.seg(15, 0.5, 1.2, 'inOut');
      h.set(s.key, { o: h.seg(15, 0.2, 0.4), x: 460 * k });
      ap(h, s.keyStop, 16, 0.4, 0.5, { from: 0.4 });
      ap(h, s.lab[2], 17, 0.2, 0.5);
      ap(h, s.pin, 17, 1.0, 0.7, { dy: -40 });
      const ch = h.seg(18, 1.2, 0.35), ch2 = h.seg(18, 1.6, 0.4);
      h.set(s.un1, { o: h.seg(18, 0.1, 0.5) * (1 - ch) });
      h.set(s.un2, { o: ch2, s: 0.9 + 0.1 * ch2 });

      phase(h, s.d, 19);
      ap(h, s.rp, 19, 0.6, 0.6);
      ap(h, s.inv, 19, 1.0, 0.6);
      s.pts.forEach((d, i) => {
        const p = h.seg(19, 1.2 + 0.3 * i, 1.2, 'inOut');
        h.set(d, { x: 1220 * p, y: (540 - (440 + 90 * i)) * p, o: h.seg(19, 0.7, 0.4) * (1 - clamp((p - 0.85) / 0.15)) });
      });
      ap(h, s.scan, 20, 0, 0.6, { from: 1 });
      const c = h.seg(20, 0.7, 1.4, 'inOut');
      const c2 = h.seg(21, 0.3, 1.3, 'inOut');
      h.set(s.commit, { o: h.seg(20, 0.3, 0.4), x: 340 * c + 660 * c2, y: 230 * c2 * c2 });
      const sc = h.seg(20, 1.9, 1.4, 'inOut');
      h.set(s.beam, { o: h.seg(20, 1.7, 0.3) * (1 - h.seg(21, 0, 0.3)), y: 370 * sc });
      h.set(s.okc, { o: h.seg(21, 0.1, 0.4), s: 0.5 + 0.5 * h.seg(21, 0.1, 0.4) });
      ap(h, s.hist, 21, 0.2, 0.5);
    }
  };

  /* ------------------------------------------------------------------ 9. summary */
  SCENES.s09 = {
    build(h) {
      const s = {};
      const Y = [320, 480, 640, 800];
      const pts = ['Tags make rollback possible', 'Instructions replace the author', 'One owner approves changes', 'The runtime enforces limits'];
      s.pts = pts.map((t, i) => {
        const g = h.group();
        h.card(590, Y[i], 920, 120, { parent: g });
        h.circle(200, Y[i], 32, { fill: C.navy, parent: g });
        h.label(String(i + 1), 200, Y[i] + 1, { size: 30, weight: 700, color: C.white, parent: g });
        text(h, t, 260, Y[i], g, { anchor: 'start', size: 36 });
        return g;
      });
      s.an = h.group();
      h.card(1470, 420, 480, 300, { parent: s.an });
      text(h, 'discharge-audit', 1470, 315, s.an, { size: 34 });
      s.tag = pill(h, 1470, 385, 300, 56, 'Release tag', { fill: C.tint1, color: C.navy, shadow: false });
      s.read = pill(h, 1470, 455, 300, 56, 'README', { fill: C.tint1, color: C.navy, shadow: false });
      s.files = pill(h, 1470, 525, 300, 56, 'Shared files', { fill: C.tint1, color: C.navy, shadow: false });
      s.ring = h.el('rect', { x: 1212, y: 252, width: 516, height: 336, rx: 36, fill: 'none', stroke: C.navy, 'stroke-width': 7 });
      s.fok = h.badge(1650, 525, 'ok', 22);
      s.col = h.group();
      h.person(1470, 800, 1.1, { parent: s.col });
      text(h, 'One colleague', 1470, 935, s.col, { size: 30 });
      s.send = iconDoc(h, 1470, 630, 1.6);
      s.q = qmark(h, h.g, 1590, 730, 34);
      s.glow = Y.map(y => h.card(590, y, 920, 120, { fill: 'none', stroke: C.blue, sw: 6, shadow: false }));
      return s;
    },
    update(h, s) {
      ap(h, s.an, 0, 0, 0.6);
      [s.tag, s.read, s.files].forEach((t, i) => ap(h, t, 0, 0.5 + 0.2 * i, 0.5));
      ap(h, s.pts[0], 1, 0.2, 0.6, { dx: -30 });
      const lit = (el, i, off) => h.set(el, { o: 1, s: 1 + 0.1 * h.seg(i, off, 0.4) * (1 - h.seg(i, off + 0.9, 0.5)) });
      if (h.t > h.cue(2).start) lit(s.tag, 2, 0.4);
      ap(h, s.pts[1], 3, 0.1, 0.6, { dx: -30 });
      if (h.t > h.cue(4).start) lit(s.read, 4, 0.2);
      ap(h, s.pts[2], 5, 0.3, 0.6, { dx: -30 });
      ap(h, s.pts[3], 6, 0.3, 0.6, { dx: -30 });
      drawIn(h, s.ring, h.seg(7, 0.4, 1.4, 'inOut'));
      ap(h, s.fok, 8, 0.8, 0.5, { from: 0.4 });
      if (h.t > h.cue(9).start) lit(s.files, 9, 0.8);
      ap(h, s.col, 10, 0.5, 0.6, { dy: 20 });
      const again = h.t >= h.cue(15).start;
      const p = again ? h.seg(15, 0.4, 2.0, 'inOut') : h.seg(11, 0.5, 1.4, 'inOut');
      h.set(s.send, { y: 100 * p, o: (again ? h.seg(15, 0, 0.3) : h.seg(11, 0.1, 0.4)) * (1 - clamp((p - 0.85) / 0.15)) });
      const beat = h.seg(16, 0.3, 0.5) * (1 - h.seg(16, 1.0, 0.6));
      h.set(s.q, { o: h.seg(12, 0.2, 0.5), s: 0.5 + 0.5 * h.seg(12, 0.2, 0.5) + 0.35 * beat });
      if (h.t > h.cue(13).start) lit(s.read, 13, 0.8);
      s.glow.forEach((g, i) => h.set(g, { o: h.seg(14, 0.2 + 0.25 * i, 0.5) }));
    }
  };
})();
