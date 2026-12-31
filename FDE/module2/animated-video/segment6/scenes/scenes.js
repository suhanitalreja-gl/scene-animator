/* scenes.js for Context and Process Mapping: Ten Cases, One Skill
 * One SCENES.<id> per scene in script.json. Intro and outro live in intro_outro.js (generated).
 */
(function () {
  const C = GL.C, clamp = GL.clamp;

  /* ------------------------------------------------------------------ helpers */
  function tile(h, cx, cy, w, hh, lines, o = {}) {
    const g = h.group(o.parent);
    h.card(cx, cy, w, hh, { r: o.r === undefined ? 20 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
    const arr = Array.isArray(lines) ? lines : [lines];
    const size = o.size || 30, lh = o.lh || size * 1.3;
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
    return h.label(s, x, y, { size: o.size || 28, weight: o.weight || 700, color: o.color || C.navy, parent: o.parent, anchor: o.anchor });
  }
  function ring(h, cx, cy, w, hh, o = {}) {
    return h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: o.r === undefined ? 22 : o.r,
      fill: 'none', stroke: o.color || C.blue, 'stroke-width': o.sw || 6, 'stroke-dasharray': o.dash || null }, o.parent);
  }
  /* A Skill folder: back, two pages, and a front flap that can tip open. */
  function folder(h, cx, cy, sc = 1, parent) {
    const g = h.group(parent), w = 180 * sc, hh = 120 * sc;
    h.el('path', { d: `M${cx - w / 2},${cy - hh / 2} h${w * .36} l${16 * sc},${18 * sc} h${w * .64 - 16 * sc} v${hh - 18 * sc} h${-w} Z`, fill: C.tint3 }, g);
    h.el('rect', { x: cx - w / 2 + 22 * sc, y: cy - hh / 2 + 26 * sc, width: w - 44 * sc, height: 60 * sc, rx: 8 * sc, fill: C.white }, g);
    const front = h.group(g);
    h.el('rect', { x: cx - w / 2, y: cy - hh / 2 + 44 * sc, width: w, height: hh - 44 * sc, rx: 12 * sc, fill: C.blue }, front);
    h.label('Skill', cx, cy + 22 * sc, { size: Math.max(22, 30 * sc), weight: 700, color: C.white, parent: front });
    return { g, open(p) { h.set(front, { y: 16 * sc * p }); } };
  }
  /* a small case square with a check or a cross that can be shown */
  function square(h, cx, cy, s, parent) {
    const g = h.group(parent);
    h.card(cx, cy, s, s, { r: 14, fill: C.tint1, stroke: C.tint3, shadow: false, parent: g });
    const ok = h.group(g);
    h.el('rect', { x: cx - s / 2, y: cy - s / 2, width: s, height: s, rx: 14, fill: C.green }, ok);
    h.el('path', { d: `M${cx - s * .22},${cy} L${cx - s * .05},${cy + s * .17} L${cx + s * .24},${cy - s * .16}`, fill: 'none', stroke: C.white, 'stroke-width': s * .1, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, ok);
    const no = h.group(g);
    h.el('rect', { x: cx - s / 2, y: cy - s / 2, width: s, height: s, rx: 14, fill: C.red }, no);
    h.el('path', { d: `M${cx - s * .18},${cy - s * .18} L${cx + s * .18},${cy + s * .18} M${cx + s * .18},${cy - s * .18} L${cx - s * .18},${cy + s * .18}`, fill: 'none', stroke: C.white, 'stroke-width': s * .1, 'stroke-linecap': 'round' }, no);
    return { g, ok, no, set(pOk, pNo) { h.set(ok, { o: pOk }); h.set(no, { o: pNo || 0 }); } };
  }
  function ap(h, el, i, off, d, o = {}) {
    const p = h.seg(i, off, d === undefined ? 0.6 : d, o.ease || 'out');
    const f = o.from === undefined ? 0.9 : o.from;
    h.set(el, { o: p * (o.max === undefined ? 1 : o.max) * (o.keep === undefined ? 1 : o.keep), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p), y: (o.dy || 0) * (1 - p) });
    return p;
  }
  /* 1 until line j starts, then fades out */
  const until = (h, j) => 1 - h.seg(j, 0, 0.5);
  /* a short pulse 0..1..0 on line i */
  const pulse = (h, i, off, d = 1.2) => Math.sin(Math.PI * h.seg(i, off, d, 'lin'));
  /* move an element (built at point a) toward offset (dx, dy) */
  function move(h, el, p, dx, dy, o = 1, s = 1) { h.set(el, { x: dx * p, y: dy * p, o, s }); }
  /* visible only while travelling */
  const fly = p => (p > 0.001 && p < 0.999 ? Math.min(1, p * 8, (1 - p) * 8) : 0);

  /* ------------------------------------------------------------------ 1. cover */
  SCENES.s01 = {
    build(h) {
      const s = {};
      const a = s.a = h.group();
      s.author = h.group(a); h.person(260, 420, 1.2, { parent: s.author }); text(h, 'Author', 260, 560, { parent: s.author });
      s.bot = h.group(a); h.bot(960, 420, 1.3, { parent: s.bot });
      s.botRing = ring(h, 960, 405, 220, 220, { r: 110, parent: a });
      s.req = h.doc(410, 390, 110, 80, { parent: a });
      s.ok = h.group(a); h.doc(1190, 390, 110, 80, { parent: s.ok }); s.okB = h.badge(1250, 345, 'ok', 26); s.ok.appendChild(s.okB);
      s.works = pill(h, 400, 660, 340, 66, 'Works in the demo', { parent: a, fill: C.green });
      s.col = h.group(a); h.person(1660, 420, 1.2, { parent: s.col, color: C.navy }); text(h, 'Colleague', 1660, 560, { parent: s.col });
      s.folder = folder(h, 960, 800, 1.25, a);
      s.page = h.doc(960, 790, 80, 100, { parent: a });
      s.file = h.doc(700, 800, 80, 100, { parent: a });
      s.open = pill(h, 640, 800, 220, 66, 'Open', { parent: a, fill: C.tint1, stroke: C.blue, color: C.navy });
      s.carry = pill(h, 1310, 800, 300, 66, 'Carry on without', { parent: a, fill: C.tint1, stroke: C.blue, color: C.navy });
      s.openR = ring(h, 640, 800, 236, 82, { r: 41, parent: a });
      s.carryR = ring(h, 1310, 800, 316, 82, { r: 41, parent: a });
      s.req2 = h.doc(1510, 390, 110, 80, { parent: a, accent: C.navy });
      s.rep = h.doc(1110, 500, 110, 80, { parent: a, accent: C.navy });
      s.never = pill(h, 1510, 660, 300, 66, 'Never loads', { parent: a, fill: C.red });
      s.noerr = text(h, 'No error shown', 1510, 730, { parent: a, color: C.grey, size: 26, weight: 600 });

      const b = s.b = h.group();
      s.path = h.dotted('M420,560 L1500,560', { parent: b, w: 7 });
      s.nodes = [['Loads', 420], ['Follows steps', 960], ['Holds up', 1500]].map(([t, x]) => {
        const g = h.group(b); h.circle(x, 560, 64, { fill: C.tint1, stroke: C.blue, sw: 5, parent: g }); text(h, t, x, 676, { parent: g, size: 32 });
        return { g, r: h.circle(x, 560, 64, { fill: C.blue, parent: b }) };
      });
      s.dot = h.circle(420, 560, 22, { fill: C.navy, parent: b });

      const c = s.c = h.group();
      s.one = h.group(c); h.doc(380, 500, 220, 160, { parent: s.one }); text(h, 'One request', 380, 630, { parent: s.one });
      s.desc = h.group(c); h.doc(960, 500, 220, 160, { parent: s.desc, accent: C.navy }); text(h, 'Description', 960, 630, { parent: s.desc });
      s.who = h.group(c); h.person(670, 790, 0.9, { parent: s.who }); text(h, 'Same author', 670, 900, { parent: s.who, size: 26 });
      s.w1 = pill(h, 380, 500, 170, 52, 'same words', { parent: c, size: 22 });
      s.w2 = pill(h, 960, 500, 170, 52, 'same words', { parent: c, size: 22 });
      s.link = h.line('M510,500 L830,500', { w: 8, parent: c });
      s.folder2 = folder(h, 1520, 500, 1.3, c);
      s.arrow2 = h.arrow(1100, 500, 1380, 500, { parent: c, w: 10 });

      const d = s.d = h.group();
      s.cases = Array.from({ length: 10 }, (_, k) => square(h, 330 + 140 * k, 480, 108, d));
      s.q = tile(h, 960, 730, 380, 150, 'Score ? of 10', { size: 44, color: C.navy, fill: C.tint1, parent: d });
      return s;
    },
    update(h, s) {
      h.set(s.a, { o: until(h, 8) });
      ap(h, s.author, 0, 0, 0.6); ap(h, s.bot, 0, 0.3, 0.6);
      const r = h.seg(0, 1.0, 1.4);
      move(h, s.req, r, 380, 0, fly(r));
      ap(h, s.ok, 0, 2.3, 0.6); ap(h, s.works, 0, 2.8, 0.5);
      ap(h, s.col, 1, 0.3, 0.7, { dx: 60 });
      ap(h, s.folder.g, 2, 0, 0.7, { dy: 24 });
      const fl = h.seg(2, 1.4, 2.0);
      move(h, s.file, fl, 250, 0, fly(fl));
      const pg = h.seg(3, 0.6, 1.8);
      move(h, s.page, pg, 0, -310, fly(pg));
      h.set(s.botRing, { o: Math.max(pulse(h, 4, 0.3, 2.2), 0), s: 0.9 + 0.1 * h.seg(4, 0.3, 1) });
      s.folder.open(pulse(h, 5, 0, 1));
      const two = h.seg(5, 0, 0.5) * until(h, 6);
      h.set(s.open, { o: two }); h.set(s.carry, { o: two });
      h.set(s.openR, { o: h.seg(5, 0.2, 0.3) * (1 - h.seg(5, 1.2, 0.3)) });
      h.set(s.carryR, { o: h.seg(5, 1.3, 0.3) * until(h, 6) });
      const q = h.seg(6, 0, 1.3);
      move(h, s.req2, q, -400, 0, fly(q));
      const back = h.seg(6, 1.6, 1.4);
      move(h, s.rep, back, 400, -110, h.seg(6, 1.6, 0.3));
      ap(h, s.never, 6, 2.6, 0.5);
      ap(h, s.noerr, 7, 0.8, 0.6);

      h.set(s.b, { o: h.seg(8, 0.55, 0.6) * until(h, 11) });
      h.set(s.path, { o: h.seg(8, 0.8, 0.6) });
      s.nodes.forEach((n, i) => {
        h.set(n.g, { o: h.seg(8, 0.8 + 0.3 * i, 0.5) });
        h.set(n.r, { o: i === 0 ? h.seg(9, 0.6, 0.4) : i === 1 ? h.seg(9, 2.5, 0.4) : h.seg(10, 1.4, 0.4) });
      });
      h.set(s.dot, { x: 540 * h.seg(9, 1.3, 1.2) + 540 * h.seg(10, 0.2, 1.2), o: h.seg(9, 0, 0.4) });

      h.set(s.c, { o: h.seg(11, 0.5, 0.6) * until(h, 14) });
      ap(h, s.one, 11, 0.5, 0.6); ap(h, s.desc, 12, 0, 0.6); ap(h, s.who, 12, 0.8, 0.6);
      const w = h.seg(13, 0.4, 0.5);
      h.set(s.w1, { o: w, s: 0.8 + 0.2 * w }); h.set(s.w2, { o: w, s: 0.8 + 0.2 * w });
      drawIn(h, s.link, h.seg(13, 0.9, 0.9));
      h.set(s.arrow2, { o: h.seg(13, 2.2, 0.4) });
      h.set(s.folder2.g, { o: h.seg(11, 1.2, 0.6) });
      s.folder2.open(h.seg(13, 2.6, 0.9));

      h.set(s.d, { o: h.seg(14, 0.5, 0.5) });
      s.cases.forEach((c, i) => { ap(h, c.g, 14, 0.6 + 0.2 * i, 0.5); c.set(0, 0); });
      ap(h, s.q, 15, 0.2, 0.7, { dy: 30 });
    }
  };
  function drawIn(h, path, p) { h.draw(path, p); h.set(path, { o: p > 0.001 ? 1 : 0 }); }

  /* ------------------------------------------------------------------ 2. agenda */
  SCENES.s02 = {
    build(h) {
      const s = {};
      const ys = [270, 420, 560, 700, 840];
      const items = ['Define rubric and should-not-load case', 'Test loading, steps and consistency', 'Build a ten-case test set', 'Read what ten cases prove', 'Trace a failure to its file'];
      s.rows = items.map((t, i) => {
        const y = ys[i];
        const n = h.group(); h.circle(270, y, 38, { fill: C.navy, parent: n }); text(h, String(i + 1), 270, y + 1, { color: C.white, size: 34, parent: n });
        const l = text(h, t, 345, y, { anchor: 'start', size: 36, color: C.ink, weight: 600 });
        const r = ring(h, 270, y, 96, 96, { r: 48 });
        return { n, l, r };
      });
      s.p1 = pill(h, 495, 335, 160, 46, 'Rubric', { fill: C.blue, size: 24 });
      s.p2 = pill(h, 757, 335, 340, 46, 'Should-not-load case', { fill: C.blue, size: 24 });
      s.p3 = [['Loads', 480, 130], ['Steps', 626, 130], ['Consistency', 816, 220]].map(([n, x, w]) => pill(h, x, 485, w, 46, n, { fill: C.blue, size: 24 }));
      s.sq = Array.from({ length: 10 }, (_, k) => h.card(1090 + 62 * k, 560, 46, 46, { r: 10, fill: k < 5 ? C.blue : k < 8 ? C.tint3 : C.white, stroke: C.blue, shadow: false }));
      return s;
    },
    update(h, s) {
      const at = [[2, 0.2], [3, 0.2], [5, 0.2], [7, 0.2], [8, 0.3]];
      const chipAt = [[0, 0.3], [0, 1.4], [1, 0], [1, 1.0], [1, 2.0]];
      s.rows.forEach((r, i) => {
        ap(h, r.n, chipAt[i][0], chipAt[i][1], 0.5);
        const p = h.seg(at[i][0], at[i][1], 0.7, 'out');
        h.set(r.l, { o: p, x: 24 * (1 - p) });
        const next = i < 4 ? at[i + 1] : [9, 0];
        const lit = p * (1 - h.seg(next[0], next[1], 0.4));
        h.set(r.r, { o: Math.max(lit, h.seg(9, 0.3 + 0.45 * i, 0.4)) });
      });
      ap(h, s.p1, 2, 1.4, 0.5); ap(h, s.p2, 2, 2.2, 0.5);
      ap(h, s.p3[0], 3, 1.2, 0.5); ap(h, s.p3[1], 3, 2.8, 0.5); ap(h, s.p3[2], 4, 0.3, 0.5);
      s.sq.forEach((c, k) => ap(h, c, 6, 0.1 + 0.18 * k, 0.4));
    }
  };

  /* ------------------------------------------------------------------ 3. definition */
  SCENES.s03 = {
    build(h) {
      const s = {};
      const a = s.a = h.group();
      h.el('ellipse', { cx: 560, cy: 620, rx: 430, ry: 340, fill: C.tint1, stroke: C.blue, 'stroke-width': 6 }, a);
      s.ringLab = pill(h, 560, 282, 310, 62, 'Answer checks', { parent: a, size: 32 });
      s.card = h.group(a); h.card(560, 550, 300, 150, { parent: s.card }); text(h, 'Answer', 560, 510, { parent: s.card, size: 30 });
      s.facts = [0, 1, 2].map(k => h.card(480 + 80 * k, 578, 60, 40, { r: 8, fill: C.blue, stroke: C.blue, shadow: false, parent: a }));
      s.extra = h.card(560, 578, 60, 40, { r: 8, fill: C.red, stroke: C.red, shadow: false, parent: a });
      s.hole = ring(h, 640, 578, 60, 40, { r: 8, color: C.red, sw: 4, dash: '8 6', parent: a });
      s.gold = pill(h, 560, 390, 330, 64, 'Gold test set', { parent: a, fill: C.white, stroke: C.blue, color: C.navy });
      s.pr = pill(h, 560, 710, 390, 64, 'Precision and recall', { parent: a, fill: C.white, stroke: C.blue, color: C.navy });
      s.hal = pill(h, 560, 835, 400, 64, 'Hallucination check', { parent: a, fill: C.white, stroke: C.blue, color: C.navy });
      s.glow = [[390, 340], [710, 400], [835, 410]].map(([y, w]) => ring(h, 560, y, w + 14, 78, { r: 39, parent: a }));
      s.from = h.group(a); h.doc(250, 560, 100, 90, { parent: s.from }); text(h, 'Input', 250, 638, { parent: s.from, size: 26 });
      s.settled = h.doc(560, 390, 80, 66, { parent: a, accent: C.green });
      s.trace = h.circle(480, 578, 16, { fill: C.navy, parent: a });
      s.send = h.circle(1010, 550, 20, { fill: C.blue, parent: a });
      s.sk = folder(h, 1120, 550, 0.9, a);

      s.late = h.group();
      s.stop = h.badge(1190, 310, 'stop', 24); s.late.appendChild(s.stop);
      s.fold = folder(h, 1110, 350, 0.9, s.late);
      s.late.appendChild(s.stop);
      s.rub = h.group(s.late); h.card(1530, 450, 540, 330, { parent: s.rub }); text(h, 'Rubric', 1530, 320, { parent: s.rub, size: 36 });
      s.crit = ['Code has six digits', 'Followed the steps', 'Flagged the hazard'].map((t, k) => {
        const g = h.group(s.rub);
        text(h, t, 1300, 390 + 78 * k, { parent: g, anchor: 'start', size: 27, color: C.ink, weight: 600 });
        const b = h.badge(1750, 390 + 78 * k, k === 2 ? 'stop' : 'ok', 24); g.appendChild(b);
        return { g, b };
      });
      s.work = ring(h, 1530, 508, 508, 140, { parent: s.rub });
      s.ans = ring(h, 1530, 390, 508, 68, { parent: s.rub });
      s.snl = h.group(s.late); h.card(1530, 790, 540, 220, { parent: s.snl, fill: C.tint1, shadow: false }); text(h, 'Should-not-load case', 1530, 720, { parent: s.snl, size: 32 });
      s.fold2 = folder(h, 1660, 810, 0.8, s.snl);
      s.ask = h.doc(1340, 815, 110, 80, { parent: s.snl });
      s.ok = h.badge(1750, 750, 'ok', 26); s.snl.appendChild(s.ok);

      const c = s.c = h.group();
      s.bot = h.group(c); h.bot(330, 440, 1.2, { parent: s.bot }); text(h, 'Broker’s agent', 330, 560, { parent: s.bot });
      s.sk3 = folder(h, 330, 740, 1.2, c);
      s.boxes = [0, 1, 2, 3, 4, 5].map(k => h.card(760 + 80 * k, 440, 66, 84, { r: 10, stroke: C.blue, shadow: false, parent: c }));
      s.ink = [0, 1, 2, 3, 4, 5].map(k => h.card(760 + 80 * k, 440, 30, 40, { r: 6, fill: C.navy, stroke: C.navy, shadow: false, parent: c }));
      s.hs = text(h, 'HS code', 960, 540, { parent: c, size: 34 });
      s.inv = h.group(c); h.card(960, 760, 440, 250, { parent: s.inv }); text(h, 'Invoice items', 960, 668, { parent: s.inv });
      [0, 1, 2].forEach(k => h.card(960, 725 + 52 * k, 360, 34, { r: 8, fill: C.tint1, shadow: false, parent: s.inv }));
      s.hi = ring(h, 960, 725, 374, 44, { r: 10, parent: c });
      s.man = h.group(c); h.person(1620, 440, 1.2, { parent: s.man }); text(h, 'Licensed broker', 1620, 580, { parent: s.man });
      s.prop = h.doc(1270, 440, 90, 70, { parent: c });
      s.right = h.badge(1225, 385, 'ok', 28); c.appendChild(s.right);
      s.rightL = text(h, 'Is the code right?', 960, 330, { parent: c, size: 30 });
      s.qm = h.badge(450, 680, 'warn', 34); c.appendChild(s.qm);
      s.qL = text(h, 'Did the Skill take part?', 330, 870, { parent: c, size: 30 });
      s.first = ring(h, 330, 735, 280, 200, { parent: c });
      return s;
    },
    update(h, s) {
      h.set(s.a, { o: until(h, 16) });
      h.set(s.late, { o: until(h, 16) });
      ap(h, s.card, 0, 0.2, 0.6); ap(h, s.ringLab, 0, 0.6, 0.5);
      h.set(s.sk.g, { o: h.seg(1, 0, 0.4) * until(h, 2) });
      s.sk.open(h.seg(1, 0.4, 0.5));
      const sd = h.seg(1, 0.6, 1.0);
      h.set(s.send, { x: -300 * sd, o: fly(sd) });
      ap(h, s.gold, 2, 0.2, 0.6);
      const st = h.seg(3, 0.8, 1.4);
      move(h, s.settled, st, 0, 135, fly(st));
      ap(h, s.pr, 4, 0.2, 0.6);
      const lost = h.seg(5, 2.2, 0.6);
      s.facts.forEach((f, k) => ap(h, f, 4, 1.2 + 0.4 * k, 0.4, { keep: k === 2 ? 1 - lost : 1 }));
      // the invented fact arrives between the others, so the first two step aside to make room
      const ex = h.seg(5, 0.4, 0.6);
      h.set(s.facts[1], { o: h.seg(4, 1.6, 0.4) * (1 - ex) });
      h.set(s.extra, { o: ex, s: 1 + 0.3 * pulse(h, 5, 0.9, 1) });
      h.set(s.hole, { o: lost });
      ap(h, s.hal, 6, 0, 0.6);
      h.set(s.from, { o: h.seg(6, 0.4, 0.5) });
      const tr = h.seg(6, 1.2, 1.5);
      h.set(s.trace, { x: -180 * tr, y: -12 * tr, o: fly(tr) });
      s.glow.forEach((g, k) => h.set(g, { o: h.seg(7, 0.2 + 0.4 * k, 0.4) * until(h, 9) }));
      h.set(s.fold.g, { o: h.seg(8, 0.2, 0.6), y: 24 * (1 - h.seg(8, 0.2, 0.6)) });
      h.set(s.stop, { o: h.seg(9, 0.4, 0.4), s: 1 + 0.3 * pulse(h, 9, 0.8, 0.8) });
      ap(h, s.rub, 10, 0, 0.6, { dy: 20 });
      s.crit.forEach((c, k) => {
        h.set(c.g, { o: h.seg(11, 0.2 + 0.6 * k, 0.4) });
        ap(h, c.b, 11, 0.6 + 0.6 * k, 0.4, { from: 0.5 });
        if (h.t > h.cue(12).start + 2) h.set(c.b, { s: 1 + 0.35 * pulse(h, 12, 3.0 + 0.5 * k, 0.8) });
      });
      h.set(s.work, { o: h.seg(12, 0.2, 0.5) * until(h, 13) });
      h.set(s.ans, { o: h.seg(12, 1.9, 0.5) * until(h, 13) });
      ap(h, s.snl, 13, 0, 0.6, { dy: 20 });
      const q = h.seg(14, 0.2, 1.5);
      move(h, s.ask, q, 180, 0, h.seg(14, 0, 0.3));
      s.fold2.open(0);
      ap(h, s.ok, 15, 0.8, 0.5, { from: 0.4 });

      h.set(s.c, { o: h.seg(16, 0.55, 0.6) });
      ap(h, s.bot, 16, 0.6, 0.6);
      h.set(s.sk3.g, { o: h.seg(16, 1.2, 0.6) });
      s.sk3.open(pulse(h, 16, 2.0, 1.4));
      s.boxes.forEach((b, k) => ap(h, b, 17, 0.3 + 0.15 * k, 0.4));
      s.ink.forEach((b, k) => ap(h, b, 17, 1.4 + 0.3 * k, 0.3, { from: 0.4 }));
      ap(h, s.hs, 17, 3.0, 0.5);
      ap(h, s.inv, 18, 0, 0.6, { dy: 20 });
      h.set(s.hi, { y: 52 * (h.seg(18, 1.0, 0.5) + h.seg(18, 2.0, 0.5)), o: h.seg(18, 0.5, 0.4) * until(h, 19) });
      ap(h, s.man, 19, 0, 0.6);
      const pr = h.seg(19, 0.6, 1.3);
      move(h, s.prop, pr, 210, 0, fly(pr));
      ap(h, s.rightL, 20, 0, 0.5);
      ap(h, s.right, 20, 1.2, 0.5, { from: 0.4 });
      ap(h, s.qm, 21, 0.6, 0.5, { from: 0.4 });
      ap(h, s.qL, 21, 0.9, 0.5);
      h.set(s.first, { o: h.seg(22, 0.2, 0.5), s: 1 + 0.06 * pulse(h, 22, 0.7, 1) });
    }
  };

  /* ------------------------------------------------------------------ 4. process: three gates */
  SCENES.s04 = {
    build(h) {
      const s = {};
      const Y = 440, X = [560, 1000, 1440];
      s.path = h.dotted(`M200,${Y} L1620,${Y}`, { w: 7 });
      s.gates = X.map((x, i) => {
        const g = h.group();
        h.el('rect', { x: x - 10, y: Y - 130, width: 20, height: 60, rx: 8, fill: C.navy }, g);
        h.el('rect', { x: x - 10, y: Y + 70, width: 20, height: 60, rx: 8, fill: C.navy }, g);
        const bar = h.el('rect', { x: x - 9, y: Y - 70, width: 18, height: 140, rx: 8, fill: C.blue }, g);
        const red = h.el('rect', { x: x - 9, y: Y - 70, width: 18, height: 140, rx: 8, fill: C.red }, g);
        const lab = text(h, ['Did it load?', 'Were steps followed?', 'Does it hold up?'][i], x, Y - 170, { size: 32, parent: g });
        const q = h.badge(x, Y - 215, 'warn', 26);
        return { g, bar, red, lab, q };
      });
      s.ans = tile(h, 1690, Y, 200, 130, 'Answer', { size: 32, color: C.navy });
      s.ok = h.badge(1780, Y - 62, 'ok', 26);
      s.warn = h.badge(1780, Y - 62, 'warn', 26);
      s.inv = h.group(); h.doc(240, Y, 150, 110, { parent: s.inv }); text(h, 'Invoice', 240, Y + 92, { parent: s.inv, size: 26 });

      const d = s.d = h.group();
      s.tag = tile(h, 560, 640, 330, 66, 'Name and description', { parent: d, size: 24, fill: C.tint1, shadow: false });
      s.shut = folder(h, 620, 830, 0.9, d);
      s.reword = h.group(d); h.doc(250, 830, 130, 90, { parent: s.reword, accent: C.navy }); text(h, 'New wording', 250, 912, { parent: s.reword, size: 24 });
      s.stays = text(h, 'Stays closed', 620, 920, { parent: d, color: C.red, size: 28 });
      s.steps = [0, 1, 2].map(k => {
        const g = h.group(d);
        h.card(1000, 650 + 82 * k, 280, 64, { parent: g, r: 14, shadow: false });
        text(h, 'Step ' + (k + 1), 970, 650 + 82 * k, { parent: g, size: 26, color: C.ink, weight: 600 });
        const b = h.badge(1100, 650 + 82 * k, k === 1 ? 'stop' : 'ok', 20); g.appendChild(b);
        return g;
      });
      s.runs = [0, 1, 2].map(k => {
        const g = h.group(d), x = 1330 + 150 * k;
        h.person(x, 680, 0.65, { parent: g });
        const out = h.card(x, 830, 110, 80, { r: 12, fill: [C.tint1, C.tint3, C.blue][k], stroke: C.blue, shadow: false, parent: g });
        return { g, out };
      });

      const e = s.e = h.group();
      s.bat = h.group(e); h.card(1000, 690, 130, 80, { r: 14, fill: C.blue, stroke: C.blue, parent: s.bat });
      h.el('rect', { x: 1065, y: 672, width: 16, height: 36, rx: 5, fill: C.blue }, s.bat);
      text(h, 'Lithium battery', 1000, 768, { parent: s.bat, size: 26 });
      s.haz = pill(h, 1000, 840, 220, 58, 'Hazardous', { parent: e, fill: C.yellow, color: C.ink });
      s.clerk = h.group(e); h.person(230, 710, 0.9, { parent: s.clerk, color: C.navy }); text(h, 'Second clerk', 230, 820, { parent: s.clerk, size: 26 });
      s.copy = h.doc(400, 710, 120, 90, { parent: e, accent: C.navy });
      s.c1 = tile(h, 1310, 700, 220, 90, 'First code', { parent: e, size: 26, fill: C.tint1 });
      s.c2 = tile(h, 1610, 700, 220, 90, 'Second code', { parent: e, size: 26, fill: C.tint1 });
      s.same = text(h, 'Same code?', 1460, 800, { parent: e, size: 34 });
      s.set = [0, 1, 2, 3, 4].map(k => h.doc(760 + 100 * k, 930, 84, 90, { parent: e }));
      return s;
    },
    update(h, s) {
      h.set(s.path, { o: h.seg(0, 0.2, 0.6) });
      ap(h, s.inv, 0, 0, 0.6);
      ap(h, s.ans, 0, 0.6, 0.6);
      const reset = h.seg(12, 0, 0.4), back = h.seg(12, 0.55, 0.5);
      s.gates.forEach((g, i) => {
        ap(h, g.g, 0, 1.0 + 0.5 * i, 0.5);
        const first = [3, 6, 9][i];
        h.set(g.lab, { o: h.seg(first, 0.2, 0.5) });
        // phase 1: barrier lifts as the invoice arrives; phase 2: all close again, then lift in turn
        const lift1 = h.seg(first, 1.4, 0.6) * (1 - h.seg(12, 0.2, 0.6));
        const lift2 = i === 0 ? h.seg(13, 0.1, 0.6) : i === 1 ? h.seg(14, 0.8, 0.6) : h.seg(17, 0.8, 0.6);
        const lift = Math.max(lift1, lift2);
        g.bar.setAttribute('height', 140 - 80 * lift);   // retracts into the upper post, clear of the question above it
        h.set(g.bar, { y: -60 * lift, o: 1 - lift });
        h.set(g.red, { o: (i === 1 ? h.seg(1, 0.3, 0.4) : 0) * until(h, 3) });
        h.set(g.q, { o: h.seg(18, 0.2 + 0.6 * i, 0.5), s: 1 });
      });
      h.set(s.ok, { o: h.seg(2, 0.2, 0.5) * until(h, 3) });
      h.set(s.warn, { o: h.seg(8, 0.3, 0.5) * until(h, 9), s: 1 + 0.3 * pulse(h, 8, 0.8, 1) });
      // invoice position: 240 start, stops just short of each gate
      let x = 210 * h.seg(3, 0.4, 1.1) + 440 * h.seg(6, 0.4, 1.3) + 440 * h.seg(9, 0.4, 1.3);
      x *= (1 - reset > 0.01) ? 1 : 0;
      x += 440 * h.seg(13, 0.2, 1.0) * 1 + 440 * h.seg(14, 0.4, 1.4) + 230 * h.seg(17, 0.6, 1.4);
      const opacity = h.seg(0, 0, 0.4) * (1 - reset + back);
      h.set(s.inv, { x, o: opacity });

      h.set(s.d, { o: until(h, 12) });
      ap(h, s.tag, 4, 0.6, 0.5);
      h.set(s.shut.g, { o: h.seg(5, 0, 0.5) });
      ap(h, s.reword, 5, 0.2, 0.5);
      const bump = h.seg(5, 0.8, 1.0) - 0.5 * h.seg(5, 1.9, 0.6);
      h.set(s.reword, { o: h.seg(5, 0.2, 0.4), x: 190 * bump });
      ap(h, s.stays, 5, 2.0, 0.5);
      s.steps.forEach((g, k) => ap(h, g, 7, 0.2 + 0.7 * k, 0.5, { dy: 14 }));
      if (h.t > h.cue(7).start + 2.4) h.set(s.steps[1], { x: 30 * pulse(h, 7, 2.8, 1.4) });
      s.runs.forEach((r, k) => {
        ap(h, r.g, 10, 0.2 + 0.5 * k, 0.5);
        const v = pulse(h, 11, 0.3 + 0.7 * k, 1.1);
        h.set(r.out, { y: -22 * v, o: h.seg(11, 0.2 + 0.4 * k, 0.4) });
      });

      h.set(s.e, { o: h.seg(13, 0, 0.3) });
      ap(h, s.bat, 14, 1.4, 0.6);
      ap(h, s.haz, 15, 0.8, 0.5, { from: 0.6 });
      ap(h, s.clerk, 16, 0.2, 0.6);
      const cp = h.seg(16, 1.2, 1.4);
      h.set(s.clerk, { o: h.seg(16, 0.2, 0.5) });
      h.set(s.copy, { x: 140 * cp, o: h.seg(16, 1.0, 0.4) });
      ap(h, s.c1, 17, 0.2, 0.5); ap(h, s.c2, 17, 1.0, 0.5);
      ap(h, s.same, 17, 1.6, 0.5);
      s.set.forEach((c, k) => ap(h, c, 19, 0.4 + 0.45 * k, 0.5, { dy: -30 }));
    }
  };

  /* ------------------------------------------------------------------ 5. ten cases */
  SCENES.s05 = {
    build(h) {
      const s = {};
      const tx = [170, 300, 430, 560, 690, 860, 1075, 1290, 1530, 1680];
      s.cards = tx.map((x, k) => {
        const x0 = k < 5 ? x + 160 : k < 8 ? x + 140 : x + 50, g = h.group();
        h.card(x0, 450, 110, 140, { r: 14, parent: g });
        const tabs = h.el('rect', { x: x0 - 40, y: 394, width: 80, height: 14, rx: 7, fill: k < 5 ? C.blue : k < 8 ? C.navy : C.grey }, g);
        [0, 1, 2].forEach(j => h.el('rect', { x: x0 - 36, y: 432 + 24 * j, width: j === 2 ? 44 : 72, height: 9, rx: 4, fill: C.tint2 }, g));
        const lit = ring(h, x0, 450, 122, 152, { r: 18, parent: g });
        const red = ring(h, x0, 450, 122, 152, { r: 18, color: C.red, parent: g });
        return { g, tabs, lit, red, dx: x - x0 };
      });
      s.heads = [['Five typical', 430, 330], ['Three edge', 1075, 330], ['Two should-not-load', 1605, 400]].map(([t, x, w]) => pill(h, x, 290, w, 62, t, { size: 30 }));
      s.gap = ring(h, 860, 458, 66, 24, { r: 6, color: C.navy, sw: 4, dash: '8 6' });
      s.clash = text(h, '≠', 1075, 462, { size: 54 });
      s.mix = h.group(); [0, 1, 2].forEach(j => h.circle(1266 + 24 * j, 482, 10, { fill: [C.blue, C.navy, C.tint3][j], parent: s.mix }));
      s.edgeR = ring(h, 1075, 450, 580, 196);
      s.fold = folder(h, 1605, 700, 1.0);
      s.stop = h.badge(1710, 645, 'stop', 26);
      s.req = h.doc(1250, 700, 100, 76);
      s.kept = h.badge(1710, 645, 'ok', 26);
      s.loop = h.el('path', { d: 'M110,362 L1745,362 L1745,620 L110,620 Z', fill: 'none', stroke: C.tint3, 'stroke-width': 6, 'stroke-dasharray': '1 16', 'stroke-linecap': 'round' });
      s.dot = h.circle(110, 362, 18, { fill: C.navy });
      s.size = text(h, 'Ten is a starting size', 700, 690, { size: 34 });

      const r = s.run = h.group();
      h.card(690, 830, 940, 210, { parent: r, fill: C.tint1, shadow: false });
      h.doc(330, 830, 130, 110, { parent: r });
      s.tries = [0, 1, 2].map(k => {
        const g = h.group(r), x = 540 + 160 * k;
        h.card(x, 830, 110, 110, { parent: g, r: 18, shadow: false });
        text(h, 'Run ' + (k + 1), x, 912, { parent: g, size: 24 });
        const b = h.badge(x, 830, 'ok', 30); g.appendChild(b);
        return { g, b };
      });
      s.pass = pill(h, 1040, 830, 180, 74, 'Pass', { parent: r, fill: C.green });
      const names = [[['Electronics and textiles'], 430], [['Kit'], 860], [['Lithium', 'battery'], 1075], [['Mixed', 'currencies'], 1290], [['Warehouse', 'staffing'], 1520], [['Fleet', 'maintenance'], 1696]];
      s.names = names.map(([lines, x]) => {
        const g = h.group();
        lines.forEach((t, j) => text(h, t, x, 555 + 32 * j, { parent: g, size: 26, color: C.ink, weight: 600 }));
        return g;
      });
      s.pf = text(h, 'What counts as a pass?', 800, 830, { size: 40 });
      return s;
    },
    update(h, s) {
      const group = i => (i < 5 ? h.seg(2, 0.3, 1.6) : i < 8 ? h.seg(3, 0.3, 1.5) : h.seg(6, 0.2, 1.5));
      s.cards.forEach((c, i) => {
        const p = h.seg(0, 0.1 + 0.2 * i, 0.5, 'out');
        h.set(c.g, { x: c.dx * group(i), y: 20 * (1 - p), o: p });
        h.set(c.tabs, { o: h.seg(1, 0.3 + (i < 5 ? 0 : i < 8 ? 0.8 : 1.6), 0.5) });
        const all = h.seg(20, 0.2 + 0.18 * i, 0.4);
        const cnt = h.seg(11, i < 5 ? 0.3 : i < 8 ? 1.3 : 2.4, 0.4) * until(h, 12);
        const typ = i < 5 ? h.seg(15, 1.4 + 0.35 * i, 0.4) * until(h, 16) : 0;
        h.set(c.lit, { o: Math.max(all, cnt, typ) });
        h.set(c.red, { o: i === 6 ? h.seg(10, 0.4, 0.5) * until(h, 11) : 0 });
      });
      h.set(s.heads[0], { o: h.seg(2, 0.8, 0.5) }); h.set(s.heads[1], { o: h.seg(3, 0.8, 0.5) }); h.set(s.heads[2], { o: h.seg(6, 0.8, 0.5) });
      h.set(s.gap, { o: h.seg(3, 2.0, 0.5) * until(h, 9) });
      h.set(s.clash, { o: h.seg(4, 0.2, 0.5) * until(h, 9) });
      h.set(s.mix, { o: h.seg(4, 1.3, 0.5) * until(h, 9) });
      h.set(s.edgeR, { o: h.seg(5, 0.2, 0.6) * until(h, 6) });
      h.set(s.fold.g, { o: h.seg(6, 1.0, 0.6) * (until(h, 12) + h.seg(18, 0, 0.5)) });
      s.fold.open(h.seg(7, 0.8, 0.6) - h.seg(9, 0, 0.5));
      const rq = h.seg(7, 0, 1.1);
      h.set(s.req, { x: 250 * rq, o: h.seg(7, 0, 0.3) * until(h, 9) });
      h.set(s.stop, { o: h.seg(8, 0.6, 0.4) * until(h, 9), s: 1 + 0.3 * pulse(h, 8, 1.0, 0.8) });
      const lp = h.seg(9, 0.8, 3.4, 'lin');
      h.set(s.loop, { o: h.seg(9, 0.3, 0.5) * until(h, 11) });
      const pt = h.along(s.loop, lp);
      h.set(s.dot, { x: pt.x - 110, y: pt.y - 362, o: h.seg(9, 0.5, 0.3) * until(h, 11) });
      h.set(s.size, { o: h.seg(9, 0.3, 0.5) * until(h, 12) });

      h.set(s.run, { o: h.seg(12, 0.3, 0.6) * until(h, 14) });
      s.tries.forEach((t, k) => {
        h.set(t.g, { o: h.seg(12, 0.6 + 0.6 * k, 0.4) });
        ap(h, t.b, 12, 1.8 + 0.6 * k, 0.4, { from: 0.4 });
      });
      ap(h, s.pass, 13, 1.0, 0.6, { from: 0.6, dx: -60 });

      const at = [[15, 0.6], [16, 1.0], [17, 0.2], [17, 2.0], [18, 0.8], [19, 0.2]];
      s.names.forEach((g, i) => ap(h, g, at[i][0], at[i][1], 0.6, { dy: 16 }));
      s.fold.g.style.opacity = h.seg(6, 1.0, 0.6) * Math.max(until(h, 12), h.seg(18, 0, 0.5));
      h.set(s.kept, { o: h.seg(19, 1.8, 0.5), s: 1 + 0.3 * pulse(h, 19, 2.2, 0.8) });
      ap(h, s.pf, 20, 1.4, 0.6);
    }
  };

  /* ------------------------------------------------------------------ 6. run twice */
  SCENES.s06 = {
    build(h) {
      const s = {};
      h.label('Note: SkillsBench figures come from one benchmark version (February 2026).', 960, 1000, { size: 24, weight: 600, color: C.blue });
      const a = s.a = h.group();
      s.m1 = h.group(a); h.person(330, 330, 0.9, { parent: s.m1 }); h.person(1590, 330, 0.9, { parent: s.m1, color: C.navy });
      text(h, 'Reviewer', 330, 440, { parent: s.m1, size: 26 }); text(h, 'Reviewer', 1590, 440, { parent: s.m1, size: 26 });
      s.ansDoc = h.doc(520, 330, 110, 80, { parent: a });
      s.c1 = tile(h, 600, 560, 640, 120, '“The code has six digits”', { parent: a, size: 34, color: C.navy });
      s.c2 = tile(h, 1320, 560, 640, 120, '“Good classification”', { parent: a, size: 34, color: C.navy });
      s.digits = [0, 1, 2, 3, 4, 5].map(k => h.card(412 + 75 * k, 682, 52, 62, { r: 8, fill: C.blue, stroke: C.blue, shadow: false, parent: a }));
      s.yes = pill(h, 600, 440, 130, 60, 'Yes', { parent: a, fill: C.green });
      s.d1 = pill(h, 1190, 440, 130, 60, 'Yes', { parent: a, fill: C.green });
      s.d2 = pill(h, 1450, 440, 130, 60, 'No', { parent: a, fill: C.red });
      s.qm = h.badge(1320, 690, 'warn', 34); a.appendChild(s.qm);
      s.who = [['Script', 420], ['Expert', 790], ['Model grader', 1180], ['Agent', 1540]].map(([t, x], i) => {
        const g = h.group(a);
        if (i === 0) h.doc(x, 820, 110, 100, { parent: g });
        else if (i === 1) h.person(x, 820, 0.8, { parent: g });
        else h.bot(x, 828, 0.8, { parent: g });
        text(h, t, x, 920, { parent: g, size: 26 });
        return g;
      });
      s.blind = [1180, 1540].map(x => ring(h, x + 58, 770, 46, 46, { r: 23, color: C.red, sw: 5, parent: a }));
      s.lens = ring(h, 790, 820, 150, 160, { r: 75, parent: a });

      const pos = k => {
        const row = k < 5 ? 0 : k < 8 ? 1 : 2, col = k < 5 ? k : k < 8 ? k - 5 : k - 8;
        return { x: col * 118, y: 420 + 150 * row };
      };
      const grid = (x0, parent) => Array.from({ length: 10 }, (_, k) => { const p = pos(k); return square(h, x0 + p.x, p.y, 96, parent); });
      const b = s.b = h.group();
      s.left = h.group(b); s.right = h.group(b);
      s.hl = pill(h, 446, 300, 380, 66, 'Without the Skill', { parent: s.left, fill: C.tint1, stroke: C.blue, color: C.navy });
      s.hr = pill(h, 1474, 300, 340, 66, 'With the Skill', { parent: s.right });
      s.L = grid(210, s.left); s.R = grid(1238, s.right);
      s.rows = [['Typical', 420], ['Edge', 570], ['Should-not-load', 720]].map(([t, y]) => text(h, t, 960, y, { parent: b, size: 28, color: C.grey }));
      s.tl = text(h, '5 of 10', 446, 865, { parent: s.left, size: 52 });
      s.tr = text(h, '8 of 10', 1474, 865, { parent: s.right, size: 52 });
      s.q = text(h, '? of 10', 1474, 865, { parent: s.right, size: 52 });
      s.join = h.dotted('M770,865 L1150,865', { parent: b, w: 7 });
      s.gain = [3, 4, 5, 6].map(k => ring(h, 1238 + pos(k).x, pos(k).y, 110, 110, { parent: s.right }));
      s.loss = ring(h, 1238 + pos(9).x, pos(9).y, 112, 112, { color: C.red, sw: 8, parent: s.right });
      s.alone = [0, 1, 2, 8, 9].map(k => ring(h, 1238 + pos(k).x, pos(k).y, 110, 110, { parent: s.right }));
      s.fleet = text(h, 'Fleet maintenance', 1356, 795, { parent: s.right, size: 24, color: C.red });
      s.scan = h.card(960, 420, 1600, 124, { r: 20, fill: 'none', stroke: C.blue, sw: 5, shadow: false, parent: b });

      const c = s.c = h.group();
      text(h, 'SkillsBench, 87 tasks, February 2026', 960, 290, { parent: c, size: 36 });
      s.tasks = Array.from({ length: 87 }, (_, k) => h.circle(624 + 24 * (k % 29), 335 + 22 * Math.floor(k / 29), 7, { fill: C.blue, parent: c }));
      h.line('M480,840 L1440,840', { parent: c, w: 5, color: C.tint3 });
      s.b1 = h.el('rect', { x: 600, y: 840, width: 220, height: 0, rx: 12, fill: C.tint3 }, c);
      s.b2 = h.el('rect', { x: 1100, y: 840, width: 220, height: 0, rx: 12, fill: C.blue }, c);
      s.v1 = text(h, '33.9%', 710, 570, { parent: c, size: 40 });
      s.v2 = text(h, '50.5%', 1210, 402, { parent: c, size: 40 });
      text(h, 'Without Skills', 710, 885, { parent: c, size: 28, color: C.ink });
      text(h, 'With curated Skills', 1210, 885, { parent: c, size: 28, color: C.ink });
      s.own = h.group(c); h.circle(1420, 450, 34, { fill: C.navy, parent: s.own }); text(h, '?', 1420, 452, { parent: s.own, color: C.white, size: 40 });
      text(h, 'One Skill', 1420, 750, { parent: s.own, size: 28 });
      return s;
    },
    update(h, s) {
      h.set(s.a, { o: until(h, 10) });
      ap(h, s.m1, 0, 0.3, 0.6);
      const ad = h.seg(0, 1.6, 2.2);
      move(h, s.ansDoc, ad, 880, 0, fly(ad));
      ap(h, s.c1, 1, 0.8, 0.6);
      s.digits.forEach((d, k) => h.set(d, { o: h.seg(2, 0.4 + 0.3 * k, 0.3) * until(h, 5) }));
      h.set(s.yes, { o: h.seg(2, 2.4, 0.4), s: 1 });
      ap(h, s.c2, 3, 0, 0.6);
      h.set(s.d1, { o: h.seg(3, 1.0, 0.4) * until(h, 5) });
      h.set(s.d2, { o: h.seg(3, 1.7, 0.4) * until(h, 5) });
      h.set(s.qm, { o: h.seg(4, 0.3, 0.4) * until(h, 5), s: 1 + 0.3 * pulse(h, 4, 0.8, 1) });
      ap(h, s.who[0], 5, 0.2, 0.5); ap(h, s.who[1], 6, 0, 0.5); ap(h, s.who[2], 7, 0, 0.5); ap(h, s.who[3], 8, 0.2, 0.5);
      s.blind.forEach(r => h.set(r, { o: h.seg(8, 1.6, 0.5), s: 1 + 0.25 * pulse(h, 8, 2.4, 1.2) }));
      const lx = h.seg(9, 0.3, 1.3);
      h.set(s.lens, { x: 390 * lx, o: h.seg(9, 0, 0.3) });

      h.set(s.b, { o: h.seg(10, 0.55, 0.6) * until(h, 14) + h.seg(20, 0.55, 0.6) });
      const second = h.seg(20, 0, 0.1);   // phase 4 starts from a clean grid
      h.set(s.right, { o: 1 });
      // ten squares travel from the Skill side to the other side
      const cross = h.seg(12, 0.4, 1.5);
      h.set(s.left, { x: second ? 0 : 1028 * (1 - cross), o: second ? 1 : h.seg(12, 0, 0.4) });
      h.set(s.hl, { o: second ? 1 : h.seg(12, 1.6, 0.4) });
      s.rows.forEach(r => h.set(r, { o: second ? 1 : h.seg(12, 1.8, 0.5) }));
      const lpass = [0, 1, 2, 8, 9], rfail = [5, 9];
      s.L.forEach((q, k) => {
        const on = h.seg(20, 0.9 + 0.22 * k, 0.3);
        q.set(lpass.includes(k) ? on : 0, lpass.includes(k) ? 0 : on);
      });
      s.R.forEach((q, k) => {
        const on = h.seg(21, 0.3 + 0.2 * k, 0.3);
        q.set(rfail.includes(k) ? 0 : on, rfail.includes(k) ? on : 0);
      });
      s.alone.forEach((r, k) => h.set(r, { o: second ? 0 : h.seg(11, 0.4 + 0.35 * k, 0.4) }));
      h.set(s.q, { o: second ? 0 : h.seg(10, 0.9, 0.5) });
      h.set(s.tl, { o: h.seg(20, 2.8, 0.5) });
      h.set(s.tr, { o: h.seg(21, 1.8, 0.5) * (1 - 0.75 * h.seg(24, 0.3, 0.5)) });
      h.set(s.join, { o: h.seg(13, 0.6, 0.6) * until(h, 14) });
      s.gain.forEach((r, k) => h.set(r, { o: h.seg(22, 0.3 + 0.4 * k, 0.4) * until(h, 24) }));
      h.set(s.loss, { o: h.seg(22, 2.6, 0.4), s: 1 + 0.15 * pulse(h, 23, 0.6, 1.2) });
      h.set(s.fleet, { o: h.seg(23, 1.6, 0.5) });
      h.set(s.scan, { y: 150 * (h.seg(25, 1.2, 0.6) + h.seg(25, 2.5, 0.6)), o: h.seg(25, 0.3, 0.4) });

      h.set(s.c, { o: h.seg(14, 0.55, 0.6) * until(h, 20) });
      s.tasks.forEach((d, k) => h.set(d, { o: h.seg(14, 0.3 + 0.045 * k, 0.3) * until(h, 16) }));
      const g1 = h.seg(16, 0.2, 1.4), g2 = h.seg(17, 0.4, 1.8);
      const H1 = 33.9 * 7.8, H2 = 50.5 * 7.8;
      s.b1.setAttribute('height', H1 * g1); s.b1.setAttribute('y', 840 - H1 * g1);
      s.b2.setAttribute('height', H2 * g2); s.b2.setAttribute('y', 840 - H2 * g2);
      h.set(s.b1, { o: g1 > 0 ? 1 : 0 }); h.set(s.b2, { o: g2 > 0 ? 1 : 0 });
      h.set(s.v1, { o: h.seg(16, 1.4, 0.5) });
      h.set(s.v2, { o: h.seg(17, 2.0, 0.5) });
      h.set(s.own, { y: -90 * pulse(h, 18, 0.7, 1.6) + 90 * pulse(h, 18, 2.4, 1.6), o: h.seg(18, 0.2, 0.4) });
    }
  };

  /* ------------------------------------------------------------------ 7. number */
  SCENES.s07 = {
    build(h) {
      const s = {};
      const X = v => 260 + 14 * v;
      const a = s.a = h.group();
      s.big = text(h, '8 of 10', 960, 320, { parent: a, size: 120 });
      s.axis = h.group(a); h.line(`M${X(0)},560 L${X(100)},560`, { parent: s.axis, w: 6, color: C.tint3 });
      [0, 100].forEach(v => text(h, v + '%', X(v), 610, { parent: s.axis, size: 26, color: C.grey }));
      s.band = h.el('rect', { x: X(80), y: 532, width: 0, height: 56, rx: 14, fill: C.blue, 'fill-opacity': 0.35 }, a);
      s.dash = h.el('rect', { x: X(44), y: 532, width: X(97) - X(44), height: 56, rx: 14, fill: 'none', stroke: C.navy, 'stroke-width': 5, 'stroke-dasharray': '14 10' }, a);
      s.bandL = text(h, '44% to 97%', X(70), 476, { parent: a, size: 44 });
      s.m = h.circle(X(0), 560, 24, { fill: C.navy, parent: a });
      s.mL = text(h, '80%', X(80), 500, { parent: a, size: 36 });
      s.x = h.badge(X(80) + 80, 500, 'stop', 24); a.appendChild(s.x);
      s.hid = h.group(a); h.circle(X(62), 560, 26, { fill: C.white, stroke: C.navy, sw: 5, parent: s.hid }); text(h, '?', X(62), 562, { parent: s.hid, size: 30 });
      s.hidL = text(h, 'True pass rate, unseen', X(62), 645, { parent: a, size: 30 });
      s.half = h.line(`M${X(50)},515 L${X(50)},605`, { parent: a, w: 6, color: C.red });
      s.halfL = text(h, 'Half', X(50), 690, { parent: a, size: 26, color: C.red });

      s.p = h.group(a);
      text(h, '10 of 10', 300, 790, { parent: s.p, size: 56 });
      h.line(`M${X(0) + 280},790 L${X(100)},790`, { parent: s.p, w: 6, color: C.tint3 });
      s.band2 = h.el('rect', { x: X(100), y: 762, width: 0, height: 56, rx: 14, fill: C.blue, 'fill-opacity': 0.35 }, s.p);
      s.from = text(h, 'From 69%', X(69), 860, { parent: s.p, size: 44 });

      s.g = h.group(a); text(h, '5 of 10', X(50), 735, { parent: s.g, size: 34, color: C.grey });
      s.gm = h.circle(X(50), 790, 24, { fill: C.blue, parent: s.g });
      s.gT = text(h, '8 of 10', X(80), 735, { parent: s.g, size: 34 });
      s.gl = h.line(`M${X(50)},790 L${X(80)},790`, { parent: s.g, w: 8 });
      s.more = Array.from({ length: 8 }, (_, k) => ring(h, 660 + 86 * k, 880, 62, 62, { r: 12, color: C.tint3, sw: 4, parent: a }));
      s.pool = Array.from({ length: 24 }, (_, k) => h.circle(560 + 34 * (k % 12) + (k % 3) * 6, 760 + 40 * Math.floor(k / 12), 11, { fill: C.tint3, parent: a }));
      s.pick = [2, 9, 16, 21].map(k => h.circle(560 + 34 * (k % 12) + (k % 3) * 6, 760 + 40 * Math.floor(k / 12), 13, { fill: C.navy, parent: a }));
      s.hand = text(h, 'Chosen by hand', 1220, 780, { parent: a, size: 34 });
      s.work = text(h, 'All real work', 750, 850, { parent: a, size: 28, color: C.grey });

      const b = s.b = h.group();
      s.can = tile(h, 560, 380, 620, 130, ['Can expose', 'a badly broken Skill'], { parent: b, size: 34, color: C.navy });
      s.canB = h.badge(850, 318, 'ok', 30); b.appendChild(s.canB);
      s.cannot = tile(h, 1360, 380, 620, 130, ['Cannot establish', 'a reliable Skill'], { parent: b, size: 34, color: C.navy });
      s.cannotB = h.badge(1650, 318, 'stop', 30); b.appendChild(s.cannotB);
      s.client = h.group(b); h.person(1580, 660, 1.2, { parent: s.client }); text(h, 'Client', 1580, 800, { parent: s.client });
      s.count = tile(h, 500, 660, 340, 110, '8 of 10 cases', { parent: b, size: 40, color: C.navy, fill: C.tint1 });
      s.pct = tile(h, 500, 820, 200, 90, '80%', { parent: b, size: 40, color: C.grey, shadow: false });
      s.strike = h.line('M420,820 L580,820', { parent: b, w: 10, color: C.red });
      s.fails = [0, 1].map(k => square(h, 800 + 140 * k, 900, 100, b));
      s.fix = tile(h, 1460, 900, 260, 100, 'Something to fix', { parent: b, size: 24, fill: C.tint1 });
      s.fixes = [0, 1].map(k => h.doc(800 + 140 * k, 900, 80, 70, { parent: b }));
      return s;
    },
    update(h, s) {
      const X = v => 260 + 14 * v;
      h.set(s.a, { o: until(h, 16) });
      ap(h, s.big, 0, 0, 0.6);
      h.set(s.axis, { o: h.seg(0, 0.5, 0.5) });
      // marker: runs to 80, swings, then leaves
      const run = 80 * h.seg(0, 1.0, 1.6);
      const swing = -18 * pulse(h, 2, 0.3, 1.2) + 14 * pulse(h, 2, 1.6, 1.2) - 26 * pulse(h, 2, 2.9, 1.1);
      h.set(s.m, { x: 14 * (run + swing), o: h.seg(0, 0.8, 0.3) * until(h, 3) });
      h.set(s.mL, { o: h.seg(0, 2.2, 0.5) * until(h, 2) });
      h.set(s.x, { o: h.seg(1, 0.8, 0.4) * until(h, 2), s: 1 });
      // hidden true rate
      const gone = until(h, 9);
      const slide = -14 * pulse(h, 4, 0.6, 2.0) - 14 * h.seg(7, 0.5, 1.4) + 48 * h.seg(8, 0.1, 1.0);
      h.set(s.hid, { x: 14 * slide, o: h.seg(4, 0.2, 0.5) * gone });
      h.set(s.hidL, { o: h.seg(4, 1.0, 0.5) * until(h, 7) });
      const w = h.seg(5, 1.0, 1.4) * 0.4 + h.seg(6, 0.6, 2.2) * 0.6;
      s.band.setAttribute('x', X(80) - (X(80) - X(44)) * w);
      s.band.setAttribute('width', (X(97) - X(44)) * w);
      h.set(s.band, { o: w > 0 ? 1 - h.seg(15, 0.5, 0.6) * 0.7 : 0 });
      h.set(s.dash, { o: h.seg(15, 0.8, 0.8) });
      h.set(s.bandL, { o: h.seg(6, 2.6, 0.5) });
      h.set(s.half, { o: h.seg(7, 0.2, 0.4) * until(h, 9) });
      h.set(s.halfL, { o: h.seg(7, 0.2, 0.4) * until(h, 9) });

      h.set(s.p, { o: h.seg(9, 0.2, 0.6) * until(h, 12) });
      const w2 = h.seg(10, 0.6, 3.6) * 0.6 + h.seg(11, 0, 1.0) * 0.4;
      s.band2.setAttribute('x', X(100) - (X(100) - X(69)) * w2);
      s.band2.setAttribute('width', (X(100) - X(69)) * w2);
      h.set(s.from, { o: h.seg(11, 0.8, 0.5) });

      h.set(s.g, { o: h.seg(12, 0.5, 0.5) * until(h, 14) });
      const gp = h.seg(12, 1.2, 1.6);
      h.set(s.gm, { x: 14 * 30 * gp });
      drawIn(h, s.gl, gp);
      h.set(s.gT, { o: h.seg(12, 2.5, 0.4) });
      s.more.forEach((r, k) => h.set(r, { o: h.seg(13, 0.2 + 0.2 * k, 0.3) * until(h, 14) }));
      s.pool.forEach(c => h.set(c, { o: h.seg(14, 0.6, 0.6) * until(h, 16) }));
      s.pick.forEach((c, k) => h.set(c, { o: h.seg(14, 1.8 + 0.4 * k, 0.3), s: 1 + 0.6 * pulse(h, 14, 1.8 + 0.4 * k, 0.6), y: -110 * h.seg(15, 1.2, 1.4) }));
      h.set(s.work, { o: h.seg(14, 0.6, 0.6) * until(h, 16) });
      h.set(s.hand, { o: h.seg(15, 0.2, 0.5) });

      h.set(s.b, { o: h.seg(16, 0.55, 0.6) });
      ap(h, s.can, 16, 0.6, 0.6); ap(h, s.canB, 16, 1.8, 0.5, { from: 0.4 });
      ap(h, s.cannot, 17, 0, 0.6); ap(h, s.cannotB, 17, 1.2, 0.5, { from: 0.4 });
      ap(h, s.client, 18, 0, 0.6);
      const cp = h.seg(18, 1.2, 1.8);
      h.set(s.count, { x: 800 * cp, o: h.seg(18, 0.4, 0.5) });
      h.set(s.pct, { o: h.seg(19, 0, 0.5) });
      drawIn(h, s.strike, h.seg(19, 1.0, 0.8));
      const fx = h.seg(21, 0.3, 1.5);
      s.fails.forEach((f, k) => {
        const p = h.seg(20, 0.2 + 0.5 * k, 0.5);
        h.set(f.g, { y: -30 * pulse(h, 20, 0.9, 1.1), o: p });
        f.set(0, 1);
      });
      s.fixes.forEach((d, k) => h.set(d, { x: (460 - 40 * k) * fx, o: fly(fx) }));
      h.set(s.fix, { o: h.seg(21, 0.2, 0.5) });
    }
  };

  /* ------------------------------------------------------------------ 8. trace and fix */
  SCENES.s08 = {
    build(h) {
      const s = {};
      const X = [590, 930, 1270, 1610], Y = 430;
      s.files = ['Description', 'Instructions', 'Reference files', 'Examples'].map((t, i) => {
        const g = h.group(), x = X[i];
        h.card(x, Y, 310, 280, { parent: g });
        pill(h, x, Y - 100, 270, 56, t, { parent: g, size: 26 });
        const lit = ring(h, x, Y, 324, 294, { r: 28 });
        return { g, lit, x };
      });
      s.sym = ['Wrong trigger', 'Missing step', 'Wrong fact', 'Wrong format'].map((t, i) => text(h, t, X[i], 612, { size: 28, color: C.red }));
      const [xd, xi, xr, xe] = X;
      // description: two wordings that swap
      s.desc0 = h.group(s.files[0].g);
      [0, 1, 2].forEach(j => h.card(xd, 400 + 48 * j, 230, 16, { r: 8, fill: C.tint2, stroke: C.tint2, shadow: false, parent: s.desc0 }));
      s.broad = tile(h, xd, 448, 280, 112, ['“anything', 'in freight”'], { size: 30, color: C.red, shadow: false, fill: C.tint1 });
      s.narrow = tile(h, xd, 448, 280, 112, ['Customs codes', 'only'], { size: 30, color: C.navy, shadow: false, fill: C.tint1 });
      s.read = ring(h, xd, 400, 250, 34, { r: 10, sw: 4 });
      // instructions: a long paragraph with a lost step
      s.para = h.group(s.files[1].g);
      for (let j = 0; j < 7; j++) h.card(xi, 388 + 26 * j, 240, 12, { r: 6, fill: C.tint2, stroke: C.tint2, shadow: false, parent: s.para });
      s.lost = h.card(xi, 466, 240, 16, { r: 8, fill: C.blue, stroke: C.blue, shadow: false, parent: s.files[1].g });
      // reference files
      s.r1 = tile(h, xr - 68, 430, 120, 90, 'Old', { size: 26, shadow: false, fill: C.tint1 });
      s.r2 = tile(h, xr + 68, 430, 120, 90, 'New', { size: 26, shadow: false, fill: C.tint1 });
      s.ne = text(h, '≠', xr, 372 + 58, { size: 40, color: C.red });
      s.slot = ring(h, xr, 522, 260, 60, { r: 12, color: C.red, sw: 4, dash: '10 8' });
      s.rule = pill(h, xr, 522, 260, 60, 'Kit rule', { fill: C.green, size: 26 });
      // examples: a shape and its copy
      s.ex = h.card(xe - 62, 450, 86, 86, { r: 12, fill: C.tint3, stroke: C.blue, shadow: false, parent: s.files[3].g });
      s.cp = h.card(xe - 62, 450, 86, 86, { r: 12, fill: C.tint3, stroke: C.blue, shadow: false });
      s.case = h.group(); h.card(220, Y, 240, 170, { parent: s.case, stroke: C.red, sw: 6 }); text(h, 'Failed case', 220, Y, { parent: s.case, color: C.red, size: 28 });
      s.kit = text(h, 'The kit', 220, Y + 52, { size: 26, color: C.ink });
      s.fleet = text(h, 'Fleet maintenance', 220, Y + 52, { size: 22, color: C.ink });
      s.codes = [0, 1, 2].map(k => tile(h, 220, 560, 82, 62, 'Code', { size: 22, fill: C.tint1, shadow: false }));
      s.dot = h.circle(220, Y - 85, 26, { fill: C.red });
      s.rerun = text(h, 'Rerun all ten', 960, 748, { size: 36 });
      s.sq = Array.from({ length: 10 }, (_, k) => square(h, 420 + 120 * k, 850, 90));
      s.sweep = ring(h, 420, 850, 106, 106);
      s.extra = h.group(); ring(h, 1670, 850, 96, 96, { r: 14, color: C.grey, sw: 5, dash: '12 9', parent: s.extra }); text(h, '?', 1670, 852, { parent: s.extra, color: C.grey, size: 44 });
      s.never = text(h, 'Not in the set', 1660, 940, { size: 26, color: C.grey });
      return s;
    },
    update(h, s) {
      ap(h, s.case, 0, 0.2, 0.6);
      s.files.forEach((f, i) => ap(h, f.g, 1, 0.1 + 0.4 * i, 0.5, { dy: 20 }));
      // the red dot carries the failure from the case to a file
      const D = x => x - 220;
      const stops = [[2, D(590)], [4, D(930)], [6, D(1270)], [8, D(1610)], [10, 0], [16, D(1270)], [18, D(590)]];
      let x = 0, prev = 0;
      stops.forEach(([i, to]) => { x += (to - prev) * h.seg(i, i === 16 ? 0.3 : 0.2, 1.1); prev = to; });
      const lift = -85 * Math.min(1, Math.abs(x) / 200);
      h.set(s.dot, { x, y: lift, o: h.seg(2, 0, 0.3) * (1 - h.seg(21, 0, 0.5)) });
      const lit = [
        Math.max(h.seg(3, 0, 0.4) * until(h, 4), h.seg(11, 0.3, 0.4) * until(h, 12), h.seg(18, 1.3, 0.4) * until(h, 21)),
        h.seg(4, 1.3, 0.4) * until(h, 6),
        Math.max(h.seg(6, 1.3, 0.4) * until(h, 8), h.seg(11, 1.2, 0.4) * until(h, 12), h.seg(12, 0.3, 0.4) * until(h, 14), h.seg(16, 1.4, 0.4) * until(h, 18)),
        h.seg(8, 1.3, 0.4) * until(h, 10)
      ];
      s.files.forEach((f, i) => h.set(f.lit, { o: lit[i] }));
      s.sym.forEach((t, i) => h.set(t, { o: h.seg([2, 4, 6, 8][i], 1.2, 0.5) * until(h, 14) }));

      const broadIn = h.seg(19, 0.4, 0.5), swapOut = h.seg(20, 0.4, 0.25), swapIn = h.seg(20, 0.75, 0.4);
      h.set(s.desc0, { o: 1 - broadIn });
      h.set(s.broad, { o: broadIn * (1 - swapOut) });
      h.set(s.narrow, { o: swapIn });
      h.set(s.para, { o: 1 });
      h.set(s.lost, { o: h.seg(5, 0.6, 0.5), });
      h.set(s.read, { y: 96 * h.seg(3, 0.8, 2.4), o: h.seg(3, 0.4, 0.4) * until(h, 4) });
      const refs = h.seg(7, 0.2, 0.5) * until(h, 14);
      h.set(s.r1, { o: refs }); h.set(s.r2, { o: refs });
      h.set(s.ne, { o: h.seg(7, 1.2, 0.4) * until(h, 14), s: 1 + 0.7 * pulse(h, 7, 1.8, 1) });
      h.set(s.slot, { o: h.seg(16, 1.5, 0.5) * (1 - h.seg(17, 0.3, 0.3)) });
      const rl = h.seg(17, 0.5, 0.6);
      h.set(s.rule, { o: rl, y: -40 * (1 - rl) });
      h.set(s.ex, { o: h.seg(8, 1.4, 0.4) });
      const cp = h.seg(9, 0.6, 1.3);
      h.set(s.cp, { x: 124 * cp, o: h.seg(9, 0.4, 0.3) });

      h.set(s.kit, { o: h.seg(14, 0.3, 0.5) * until(h, 18) });
      h.set(s.fleet, { o: h.seg(18, 0.6, 0.5) * until(h, 21) });
      s.codes.forEach((c, k) => {
        const p = h.seg(15, 0.3 + 0.4 * k, 0.6);
        h.set(c, { x: (k - 1) * 90 * p, y: 30 * p, o: p * until(h, 18) });
      });

      h.set(s.rerun, { o: h.seg(12, 1.6, 0.5) });
      // three reruns of all ten
      const sweeps = [[12, 2.0], [17, 1.4], [20, 1.6]];
      let sx = 0, sv = 0;
      sweeps.forEach(([i, off]) => {
        const p = h.seg(i, off, 1.8, 'lin');
        if (p > 0 && p < 1) { sx = 1080 * p; sv = 1; }
      });
      h.set(s.sweep, { x: sx, o: sv });
      s.sq.forEach((q, k) => {
        ap(h, q.g, 12, 0.6 + 0.08 * k, 0.4);
        const green = k === 3 ? h.seg(13, 0.8, 0.4) * until(h, 14) : 0;
        const red = k === 7 ? h.seg(13, 2.0, 0.4) * until(h, 14) : 0;
        const all = h.seg(21, 0.3 + 0.36 * k, 0.3);
        q.set(Math.max(green, all), red);
      });
      ap(h, s.extra, 22, 0.4, 0.6, { dx: 40 });
      ap(h, s.never, 22, 1.2, 0.5);
    }
  };

  /* ------------------------------------------------------------------ 9. what the author cannot see */
  SCENES.s09 = {
    build(h) {
      const s = {};
      s.hl = pill(h, 450, 280, 400, 66, 'Visible: test cases', { fill: C.tint1, stroke: C.blue, color: C.navy });
      s.hr = pill(h, 1350, 280, 400, 66, 'Hidden: daily use', {});
      s.cases = Array.from({ length: 10 }, (_, k) => square(h, 230 + 110 * (k % 5), 390 + 110 * Math.floor(k / 5), 90));
      const bp = k => ({ x: 1050 + 150 * (k % 5), y: 390 + 120 * Math.floor(k / 5) });
      s.boxes = Array.from({ length: 15 }, (_, k) => {
        const p = bp(k), g = h.group();
        const closed = h.group(g);
        h.el('rect', { x: p.x - 58, y: p.y - 46, width: 116, height: 92, rx: 14, fill: C.navy, 'fill-opacity': 0.82 }, closed);
        h.el('rect', { x: p.x - 58, y: p.y - 14, width: 116, height: 10, fill: C.tint3 }, closed);
        const open = h.group(g);
        h.el('rect', { x: p.x - 58, y: p.y - 46, width: 116, height: 92, rx: 14, fill: C.white, stroke: C.blue, 'stroke-width': 5 }, open);
        [0, 1, 2].forEach(j => h.el('rect', { x: p.x - 36, y: p.y - 22 + 20 * j, width: j === 2 ? 44 : 72, height: 9, rx: 4, fill: C.blue }, open));
        return { g, open, closed };
      });
      s.often = text(h, 'How often?', 1350, 756, { size: 30, color: C.ink });
      s.miss = h.badge(bp(6).x + 52, bp(6).y - 40, 'stop', 22);
      s.edit = h.badge(bp(3).x + 52, bp(3).y - 40, 'warn', 22);
      s.upd = pill(h, 1050, 835, 240, 56, 'Model update', { fill: C.blue, size: 24 });
      s.log = h.group(); h.card(880, 800, 240, 130, { parent: s.log }); text(h, 'Run log', 880, 765, { parent: s.log, size: 26 });
      [0, 1].forEach(j => h.card(880, 806 + 26 * j, 170, 10, { r: 5, fill: C.tint2, stroke: C.tint2, shadow: false, parent: s.log }));
      s.wires = [10, 12, 14].map(k => h.dotted(`M${bp(k).x},680 L1000,800`, { w: 5 }));
      s.share = h.group(); h.el('path', { d: 'M520,745 h80 l20,24 h110 v130 h-210 Z', fill: C.tint3 }, s.share); text(h, 'Shared folder', 625, 925, { parent: s.share, size: 26 });
      s.no = h.badge(725, 760, 'stop', 24);

      s.fb = pill(h, 450, 640, 400, 66, 'Feedback', {});
      s.sc = pill(h, 1350, 790, 400, 66, 'Spot checks', {});
      s.note = h.doc(1200, 510, 90, 70, { accent: C.navy });
      s.author = h.group(); h.person(450, 830, 1.0, { parent: s.author }); text(h, 'Author', 450, 950, { parent: s.author, size: 26 });
      s.dot = h.circle(1350, 790, 20, { fill: C.blue });
      s.rep = h.badge(bp(12).x + 52, bp(12).y - 40, 'ok', 22);

      s.clerk = h.group(); h.person(1140, 870, 0.8, { parent: s.clerk, color: C.navy }); text(h, 'Clerk', 1140, 960, { parent: s.clerk, size: 26 });
      s.said = tile(h, 1490, 890, 340, 86, '“tariff line”', { size: 34, color: C.navy, fill: C.tint1 });
      s.saidR = ring(h, 1490, 890, 354, 100, { color: C.red });
      s.code = tile(h, 450, 640, 420, 86, '“customs code”', { size: 34, color: C.navy, fill: C.tint1 });
      s.fold = folder(h, 750, 860, 1.0);
      s.shut = h.badge(848, 805, 'stop', 24);
      s.newq = square(h, 780, 390, 90);
      s.client = tile(h, 780, 610, 210, 80, ['Client invoice'], { size: 24, shadow: false });
      s.fake = text(h, 'Invented invoice', 780, 700, { size: 24 });
      s.g = h.group();
      h.line('M300,640 L820,640', { parent: s.g, w: 8, color: C.tint3 });
      text(h, 'Test set', 220, 640, { parent: s.g, size: 24 }); text(h, 'Real use', 910, 640, { parent: s.g, size: 24 });
      s.mark = h.circle(350, 640, 20, { fill: C.navy, parent: s.g });
      s.more = square(h, 780, 500, 90);
      return s;
    },
    update(h, s) {
      const bp = k => ({ x: 1050 + 150 * (k % 5), y: 390 + 120 * Math.floor(k / 5) });
      ap(h, s.hl, 0, 0, 0.5); ap(h, s.author, 0, 0.5, 0.6);
      s.cases.forEach((c, k) => { ap(h, c.g, 0, 0.4 + 0.12 * k, 0.4); c.set(0, 0); });
      ap(h, s.hr, 1, 0, 0.5);
      const openAt = { 8: h.seg(10, 0.2, 0.5), 1: h.seg(12, 1.5, 0.5), 7: h.seg(12, 2.5, 0.5), 12: h.seg(13, 0.4, 0.5), 11: h.seg(15, 0.8, 0.5) };
      s.boxes.forEach((b, k) => {
        const p = k < 10 ? h.seg(1, 0.4 + 0.15 * k, 0.4) : h.seg(2, 0.4 + 0.25 * (k - 10), 0.4);
        const up = pulse(h, 5, 1.4, 1.0);
        h.set(b.g, { y: -12 * up, o: p });
        const o = openAt[k] || 0;
        h.set(b.open, { o }); h.set(b.closed, { o: 1 - o });
      });
      h.set(s.often, { o: h.seg(2, 1.6, 0.5) * until(h, 8) });
      h.set(s.miss, { o: h.seg(3, 0.6, 0.4) * until(h, 8) });
      h.set(s.edit, { o: h.seg(4, 0.8, 0.4) * until(h, 8) });
      const u = h.seg(5, 0.4, 2.6, 'lin');
      h.set(s.upd, { x: 600 * u, o: h.seg(5, 0.2, 0.4) * until(h, 6) });
      h.set(s.log, { o: h.seg(6, 0.2, 0.5) * until(h, 8) });
      s.wires.forEach((w, k) => h.set(w, { o: h.seg(6, 0.8 + 0.4 * k, 0.4) * (1 - h.seg(7, 0.3, 0.5)) }));
      h.set(s.share, { o: h.seg(7, 0, 0.5) * until(h, 8) });
      h.set(s.no, { o: h.seg(7, 1.0, 0.4) * until(h, 8), s: 1 + 0.3 * pulse(h, 7, 1.4, 0.8) });

      h.set(s.fb, { o: h.seg(8, 0.6, 0.5) * until(h, 17), s: 1 + 0.12 * pulse(h, 8, 2.6, 1) });
      h.set(s.sc, { o: h.seg(8, 1.6, 0.5) * until(h, 15), s: 1 + 0.12 * pulse(h, 8, 3.5, 1) });
      const n = h.seg(9, 0.6, 1.7);
      h.set(s.note, { x: -750 * n, y: 320 * n, o: fly(n) });
      const d1 = h.seg(11, 0.4, 0.9), d2 = h.seg(12, 0.4, 1.0), d3 = h.seg(12, 1.7, 0.7), d4 = h.seg(13, 0, 0.6);
      const to = k => ({ x: bp(k).x - 1350, y: bp(k).y - 790 });
      const path = [[d1, to(8)], [d2, to(1)], [d3, to(7)], [d4, to(12)]];
      let dx = 0, dy = 0, pv = { x: 0, y: 0 };
      path.forEach(([p, t]) => { dx += (t.x - pv.x) * p; dy += (t.y - pv.y) * p; pv = t; });
      h.set(s.dot, { x: dx, y: dy, o: h.seg(11, 0.2, 0.3) * until(h, 14) });
      h.set(s.rep, { o: h.seg(14, 1.2, 0.4) * until(h, 15), s: 1 + 0.3 * pulse(h, 14, 1.6, 0.8) });

      h.set(s.clerk, { o: h.seg(15, 1.6, 0.5) });
      h.set(s.said, { o: h.seg(16, 0.4, 0.5), y: 14 * (1 - h.seg(16, 0.4, 0.5)) });
      h.set(s.code, { o: h.seg(17, 0.5, 0.5) * until(h, 20) });
      h.set(s.fold.g, { o: h.seg(18, 0.3, 0.5) * until(h, 20) });
      s.fold.open(0);
      h.set(s.shut, { o: h.seg(18, 1.6, 0.4) * until(h, 20) });
      h.set(s.saidR, { o: h.seg(19, 0.3, 0.5) * until(h, 20), s: 1 + 0.05 * pulse(h, 19, 0.8, 1) });

      // the new wording travels from the daily-use side into the test set, as an invented invoice
      const j = h.seg(20, 1.0, 1.5);
      const from = { x: 1490 - 780, y: 890 - 390 };
      h.set(s.newq.g, { x: from.x * (1 - j), y: from.y * (1 - j), o: h.seg(20, 0.6, 0.4) });
      s.newq.set(0, 0);
      h.set(s.client, { o: h.seg(21, 0.2, 0.5) * until(h, 22) });
      h.set(s.fake, { o: h.seg(21, 1.2, 0.5) * until(h, 22) });
      h.set(s.g, { o: h.seg(22, 0.3, 0.6) });
      h.set(s.mark, { x: 130 * h.seg(22, 1.0, 1.2) + 320 * h.seg(24, 0.4, 2.0) });
      const m = h.seg(23, 0.4, 1.5);
      h.set(s.more.g, { x: (1350 - 780) * (1 - m), y: (510 - 500) * (1 - m), o: h.seg(23, 0.2, 0.4) });
      s.more.set(0, 0);
    }
  };

  /* ------------------------------------------------------------------ 10. summary */
  SCENES.s10 = {
    build(h) {
      const s = {};
      const items = ['Loading comes first', 'Ten cases, three kinds', 'Compare with and without', 'Ten cases only indicate', 'Fix, then rerun all'];
      s.rows = items.map((t, i) => {
        const y = 290 + 150 * i, g = h.group();
        h.card(620, y, 760, 112, { parent: g });
        h.circle(300, y, 34, { fill: C.navy, parent: g });
        text(h, String(i + 1), 300, y + 1, { parent: g, color: C.white, size: 32 });
        text(h, t, 370, y, { parent: g, anchor: 'start', size: 38, color: C.ink, weight: 600 });
        return { g, lit: ring(h, 620, y, 774, 126, { r: 28 }) };
      });
      s.fold = folder(h, 1430, 340, 1.3);
      s.inv = h.doc(1650, 340, 110, 130);
      s.shut = h.badge(1540, 265, 'stop', 28);
      s.sq = Array.from({ length: 10 }, (_, k) => square(h, 1270 + 110 * (k % 5), 620 + 130 * Math.floor(k / 5), 90));
      s.line = h.line('M1225,685 L1765,685', { w: 8, color: C.navy });
      return s;
    },
    update(h, s) {
      const at = [[0, 0], [2, 0], [4, 0], [5, 0], [8, 0]];
      s.rows.forEach((r, i) => {
        const p = h.seg(at[i][0], at[i][1] + 0.1, 0.7, 'out');
        h.set(r.g, { o: p, x: -30 * (1 - p) });
        const next = i < 4 ? at[i + 1] : [9, 0];
        h.set(r.lit, { o: Math.max(p * (1 - h.seg(next[0], next[1], 0.4)), h.seg(12, 0.2 + 0.3 * i, 0.4)) });
      });
      h.set(s.fold.g, { o: h.seg(0, 0.8, 0.6) });
      h.set(s.inv, { o: h.seg(0, 1.2, 0.6) });
      s.fold.open(0);
      ap(h, s.shut, 1, 0.4, 0.5, { from: 0.4, keep: until(h, 2) });
      s.sq.forEach((q, k) => {
        h.set(q.g, { o: h.seg(3, 0.2 + 0.15 * k, 0.4) });
        const low = [0, 2, 4, 6].includes(k) ? h.seg(6, 0.2 + 0.15 * k, 0.4) * until(h, 7) : 0;
        const high = k < 8 ? h.seg(7, 0.2 + 0.15 * k, 0.4) * until(h, 8) : 0;
        const again = h.seg(8, 0.8 + 0.2 * k, 0.3) * until(h, 9);
        // the two that should stay closed (last two) light first
        const two = k >= 8 ? h.seg(10, 0.4 + 0.4 * (k - 8), 0.4) : 0;
        const some = [1, 3, 6].includes(k) ? h.seg(13, 0.3 + 0.2 * k, 0.4) : 0;
        q.set(Math.max(high, again, two, some), low);
      });
      drawIn(h, s.line, h.seg(11, 0.4, 1.0));
    }
  };
})();
