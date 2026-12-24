/* scenes.js for Prompting, Discovery and Evaluations: From Model to Agent
 * One SCENES.<id> per scene in script.json. Rules: SKILL.md ("Scenes") and references/animation-patterns.md.
 * Line indexes in h.seg are 0-based. The intro and outro come from intro_outro.js.
 */
(function () {
  const C = GL.C, clamp = GL.clamp;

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
      r: hh / 2, fill: o.fill || C.navy, stroke: o.stroke || o.fill || C.navy, sw: o.sw, color: o.color || C.white,
      size: o.size || 28, weight: 700, shadow: o.shadow, parent: o.parent
    });
  }
  const soft = (h, cx, cy, w, hh, s, o = {}) => pill(h, cx, cy, w, hh, s,
    Object.assign({ fill: C.tint1, stroke: C.tint3, color: C.navy, shadow: false }, o));
  const txt = (h, s, x, y, o = {}) => h.label(s, x, y, Object.assign({ size: 30, weight: 700, color: C.navy }, o));
  function ap(h, el, i, off, d, o = {}) {
    const p = h.seg(i, off, d === undefined ? 0.55 : d, 'out');
    const f = o.from === undefined ? 0.9 : o.from;
    h.set(el, { o: p * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p), y: (o.dy || 0) * (1 - p) });
    return p;
  }
  // opacity only
  const fade = (h, el, v) => h.set(el, { o: v });
  const on = (h, i, off = 0, d = 0.55) => h.seg(i, off, d, 'out');
  const gone = (h, i, off = 0, d = 0.5) => 1 - h.seg(i, off, d);
  // a phase group: in on line a (after the last one has left), out on line b
  function phase(h, g, a, b) {
    fade(h, g, (a === null ? 1 : h.seg(a, 0.5, 0.6)) * (b === null ? 1 : 1 - h.seg(b, 0, 0.45)));
  }
  // a dotted path that can grow: a row of dots from (x1,y1) to (x2,y2)
  function dots(h, x1, y1, x2, y2, o = {}) {
    const g = h.group(o.parent);
    const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 20));
    const list = [];
    for (let k = 0; k <= n; k++)
      list.push(h.circle(x1 + (x2 - x1) * k / n, y1 + (y2 - y1) * k / n, o.r || 4, { fill: o.color || C.tint3, parent: g }));
    return { g, list };
  }
  function grow(h, d, p) {
    d.list.forEach((c, k) => fade(h, c, clamp(p * d.list.length - k)));
  }
  // something travelling by (dx, dy): fades in at the start and, unless it stays, out at the end
  function travel(h, el, p, dx, dy, stay) {
    h.set(el, { x: dx * p, y: dy * p, o: clamp(p / 0.15) * (stay ? 1 : 1 - clamp((p - 0.85) / 0.15)) });
  }
  function dbIcon(h, cx, cy, w, hh, parent) {
    const g = h.group(parent), ry = w * 0.17;
    h.el('ellipse', { cx, cy: cy + hh / 2 - ry, rx: w / 2, ry, fill: C.blue }, g);
    h.el('rect', { x: cx - w / 2, y: cy - hh / 2 + ry, width: w, height: hh - 2 * ry, fill: C.blue }, g);
    for (const k of [1 / 3, 2 / 3]) {
      const y = cy - hh / 2 + ry + k * (hh - 2 * ry);
      h.el('path', { d: `M${cx - w / 2},${y} A${w / 2},${ry} 0 0 0 ${cx + w / 2},${y}`, fill: 'none', stroke: C.tint3, 'stroke-width': 4 }, g);
    }
    h.el('ellipse', { cx, cy: cy - hh / 2 + ry, rx: w / 2, ry, fill: C.tint3 }, g);
    return g;
  }
  function ringPath(cx, cy, rx, ry) {
    return `M${cx},${cy - ry} A${rx},${ry} 0 0 1 ${cx + rx},${cy} A${rx},${ry} 0 0 1 ${cx},${cy + ry}` +
      ` A${rx},${ry} 0 0 1 ${cx - rx},${cy} A${rx},${ry} 0 0 1 ${cx},${cy - ry}`;
  }
  function monitor(h, s) {
    return h.label(s, 960, 1002, { size: 22, weight: 500, color: C.grey });
  }
  function numCircle(h, n, x, y, parent) {
    const g = h.group(parent);
    h.circle(x, y, 32, { fill: C.navy, parent: g });
    h.label(String(n), x, y + 1, { size: 30, weight: 700, color: C.white, parent: g });
    return g;
  }

  /* ------------------------------------------------------------------ 1. cover */
  SCENES.s01 = {
    build(h) {
      const s = {};
      s.you = h.person(250, 450, 1.3);
      s.youL = txt(h, 'You', 250, 610);
      s.msg = tile(h, 560, 450, 300, 120, ['Check this', 'record'], { fill: C.tint1 });
      s.bot = h.bot(960, 450, 1.4);
      s.botL = txt(h, 'Assistant', 960, 590);
      s.say = tile(h, 960, 250, 360, 82, 'I’ll check that', { size: 32 });
      s.sayHi = h.card(960, 250, 360, 82, { fill: 'none', stroke: C.blue, sw: 5, r: 22, shadow: false });
      s.file = h.doc(1640, 450, 150, 190);
      s.fileL = txt(h, 'File', 1640, 590);
      s.path = dots(h, 1075, 450, 1350, 450, { r: 5 });
      s.stop = h.badge(1400, 450, 'stop', 28);
      s.no = ['No query', 'No file', 'No result'].map((t, i) => soft(h, 660 + 300 * i, 700, 240, 66, t));
      s.only = soft(h, 960, 700, 240, 66, 'Only text');
      s.not = soft(h, 1390, 700, 240, 66, 'No action');
      s.tags = [pill(h, 360, 830, 170, 66, 'Agent'),
        soft(h, 560, 830, 170, 66, 'Loop'), soft(h, 760, 830, 170, 66, 'Tools'), soft(h, 960, 830, 190, 66, 'Memory')];
      s.q1 = tile(h, 1430, 710, 500, 96, 'What lets it act?', { size: 36, weight: 700, color: C.navy, stroke: C.blue, sw: 4 });
      s.q2 = tile(h, 1430, 840, 500, 96, 'Degree of control', { size: 36, weight: 700, color: C.navy, stroke: C.blue, sw: 4 });
      return s;
    },
    update(h, s) {
      ap(h, s.you, 0, 0, 0.6); ap(h, s.youL, 0, 0.2);
      ap(h, s.msg, 0, 0.8, 0.6, { dx: -40 });
      ap(h, s.bot, 0, 1.5, 0.6); ap(h, s.botL, 0, 1.7);
      const said = on(h, 0, 2.6, 0.6);
      h.set(s.say, { o: said * gone(h, 8), y: 20 * (1 - said) });
      ap(h, s.file, 1, 0, 0.6); ap(h, s.fileL, 1, 0.2);
      grow(h, s.path, h.seg(1, 0.6, 1.2));
      s.no.forEach((t, i) => h.set(t, { o: on(h, 2, 0.1 + 0.9 * i) * gone(h, 3), y: 18 * (1 - on(h, 2, 0.1 + 0.9 * i)) }));
      fade(h, s.sayHi, on(h, 3) * gone(h, 4) + on(h, 5) * gone(h, 6));
      h.set(s.only, { o: h.seg(3, 0.5, 0.55) * gone(h, 6) });
      ap(h, s.stop, 4, 0.2, 0.55, { from: 0.4 });
      h.set(s.not, { o: on(h, 5, 0.6) * gone(h, 6), y: 18 * (1 - on(h, 5, 0.6)) });
      ap(h, s.tags[0], 6, 0.8, 0.6);
      ap(h, s.tags[1], 7, 0.6); ap(h, s.tags[2], 7, 1.5); ap(h, s.tags[3], 7, 2.3);
      ap(h, s.q1, 8, 0.3, 0.6, { dy: 24 });
      ap(h, s.q2, 9, 0.3, 0.6, { dy: 24 });
    }
  };

  /* ------------------------------------------------------------------ 2. agenda */
  SCENES.s02 = {
    build(h) {
      const s = {};
      const Y = [300, 520, 790];
      s.nums = Y.map((y, i) => numCircle(h, i + 1, 170, y));
      s.items = ['Explain what a plain model cannot do', 'Define plain model, agent and its parts',
        'Compare four stages, assistant to autonomous agent']
        .map((t, i) => txt(h, t, 250, Y[i], { anchor: 'start', size: 40 }));
      s.cause = soft(h, 455, 410, 410, 62, 'Start with the cause', { size: 26 });
      s.each = soft(h, 455, 680, 410, 62, 'Each part answers a limit', { size: 24 });
      s.why = soft(h, 455, 390, 410, 62, 'Why each limit exists', { size: 26 });
      s.terms = [['Plain model', 360, 220], ['Agent', 565, 150], ['Tool call', 755, 190],
        ['Working state', 1005, 270], ['Stored memory', 1310, 300]].map(t => soft(h, t[1], 620, t[2], 66, t[0]));
      s.a = soft(h, 450, 890, 400, 66, 'Agentic chat assistant', { size: 26 });
      s.z = soft(h, 1280, 890, 330, 66, 'Autonomous agent', { size: 26 });
      s.line = dots(h, 670, 890, 1095, 890, { r: 5 });
      s.ctl = txt(h, 'Control given to the model', 882, 955, { size: 26, color: C.ink, weight: 600 });
      return s;
    },
    update(h, s) {
      s.nums.forEach((n, i) => {
        const appear = on(h, 0, 0.3 + 0.4 * i);
        const spoken = on(h, [2, 4, 6][i]);
        const pulse = h.seg(1, 0.3 + 0.8 * i, 0.5) * (1 - h.seg(1, 0.9 + 0.8 * i, 0.5));
        h.set(n, { o: appear * (0.35 + 0.65 * Math.max(spoken, pulse)), s: 1 + 0.18 * pulse });
      });
      ap(h, s.items[0], 2, 0.2, 0.6, { dx: -24, from: 1 });
      h.set(s.cause, { o: on(h, 0, 1.0) * gone(h, 2, 0, 0.3) });
      h.set(s.each, { o: on(h, 1, 0.4) * gone(h, 2, 0, 0.3) });
      ap(h, s.why, 3, 0.1);
      ap(h, s.items[1], 4, 0.2, 0.6, { dx: -24, from: 1 });
      s.terms.forEach((t, i) => ap(h, t, 5, 0.1 + 0.75 * i, 0.55, { dy: 18 }));
      ap(h, s.items[2], 6, 0.2, 0.6, { dx: -24, from: 1 });
      ap(h, s.a, 7, 0.1); ap(h, s.z, 7, 1.7);
      grow(h, s.line, h.seg(7, 0.7, 1.0));
      ap(h, s.ctl, 8, 0.3);
    }
  };

  /* ------------------------------------------------------------------ 3. plain model */
  SCENES.s03 = {
    build(h) {
      const s = {};
      s.mon = monitor(h, 'Source: study of model knowledge cutoffs, arXiv, March 2024');

      // phase 1: the definition
      const a = s.p1 = h.group();
      const in1 = fn => { const el = fn(); a.appendChild(el); return el; };
      s.bot1 = h.bot(960, 540, 1.5, { parent: a });
      s.app = h.server(330, 540, 170, { parent: a });
      s.appL = txt(h, 'Application', 330, 645, { parent: a });
      s.link = dots(h, 450, 540, 850, 540, { parent: a });
      s.term = txt(h, 'Plain model', 960, 250, { size: 58, parent: a });
      s.def = txt(h, 'Text in, text out', 960, 325, { size: 34, color: C.ink, weight: 600, parent: a });
      s.ctx = in1(() => soft(h, 480, 460, 180, 62, 'Context'));
      s.tok = in1(() => pill(h, 1160, 540, 170, 62, 'Tokens'));
      s.four = [1, 2, 3, 4].map((n, i) => numCircle(h, n, 780 + 120 * i, 800, a));

      // phase 2: live data and actions
      const b = s.p2 = h.group();
      const in2 = el => { b.appendChild(el); return el; };
      s.bot2 = h.bot(960, 560, 1.4, { parent: b });
      s.bot2L = txt(h, 'Plain model', 960, 690, { parent: b });
      s.live = h.server(1580, 350, 170, { parent: b });
      s.liveL = txt(h, 'Live data', 1580, 450, { parent: b });
      s.l1a = dots(h, 1055, 505, 1220, 455, { parent: b });
      s.l1b = dots(h, 1340, 420, 1470, 380, { parent: b });
      s.cw = [in2(soft(h, 850, 775, 190, 62, 'Context')), in2(soft(h, 1070, 775, 190, 62, 'Weights'))];
      s.desk = in2(pill(h, 960, 250, 340, 64, 'IT service desk'));
      s.tkt = h.doc(1580, 720, 150, 160, { parent: b });
      s.tktL = txt(h, 'Ticketing system', 1580, 840, { parent: b });
      s.tech = h.person(220, 540, 1.2, { parent: b });
      s.techL = txt(h, 'Technician', 220, 680, { parent: b });
      s.ask = in2(tile(h, 540, 540, 420, 100, 'Open payroll tickets?', { fill: C.tint1 }));
      s.nodata = in2(soft(h, 540, 650, 300, 62, 'No ticket data', { size: 26 }));
      s.l2a = dots(h, 1055, 605, 1220, 655, { parent: b });
      s.l2b = dots(h, 1360, 697, 1480, 725, { parent: b });
      s.stop = in2(h.badge(1290, 675, 'stop', 28));
      s.reply = in2(tile(h, 960, 362, 380, 80, 'No data attached', { size: 30, stroke: C.blue, sw: 4 }));
      s.l3a = dots(h, 885, 640, 770, 730, { parent: b });
      s.l3b = dots(h, 670, 808, 650, 822, { parent: b });
      s.stop3 = in2(h.badge(720, 770, 'stop', 24));
      s.act = in2(tile(h, 500, 860, 300, 90, 'Take an action', { size: 30 }));
      s.gen = in2(pill(h, 960, 775, 390, 62, 'Only generates text', { size: 26 }));

      // phase 3: stateless
      const c = s.p3 = h.group();
      const in3 = el => { c.appendChild(el); return el; };
      s.stateless = in3(pill(h, 960, 260, 260, 64, 'Stateless'));
      const reqCard = (cx, title) => {
        const g = h.group(c);
        h.card(cx, 520, 480, 340, { parent: g });
        txt(h, title, cx, 390, { parent: g, size: 34 });
        return g;
      };
      s.r1 = reqCard(510, 'Request one');
      s.r2 = reqCard(1410, 'Request two');
      const bars = (cx, parent) => {
        const g = h.group(parent);
        [0, 1, 2].forEach(k => h.el('rect', { x: cx - 170, y: 450 + 62 * k, width: k === 2 ? 220 : 340, height: 34, rx: 12, fill: C.tint3 }, g));
        return g;
      };
      s.h1 = bars(510, c);
      s.empty = h.el('rect', { x: 1240, y: 444, width: 340, height: 206, rx: 18, fill: 'none', stroke: C.tint3, 'stroke-width': 3, 'stroke-dasharray': '10 9' }, c);
      s.app3 = h.server(960, 780, 170, { parent: c });
      s.app3L = txt(h, 'Application', 960, 885, { parent: c });
      s.fly = in3(soft(h, 960, 680, 180, 60, 'History', { size: 26 }));
      s.h2 = bars(1410, c);

      // phase 4: the cutoff
      const d = s.p4 = h.group();
      const in4 = el => { d.appendChild(el); return el; };
      s.wt = in4(pill(h, 650, 260, 340, 64, 'In the weights'));
      s.axis = h.line('M360,760 L1760,760', { w: 6, color: C.tint3, parent: d });
      s.cut = h.group(d);
      h.line('M1200,300 L1200,760', { w: 6, color: C.navy, parent: s.cut });
      txt(h, 'Training cutoff', 1200, 800, { parent: s.cut });
      s.newer = h.group(d);
      h.doc(1500, 520, 150, 170, { parent: s.newer });
      txt(h, 'Newer events', 1500, 645, { parent: s.newer });
      s.topics = [['Topic A', 440, 1170], ['Topic B', 545, 1030], ['Topic C', 650, 890]].map(t => {
        const g = h.group(d);
        txt(h, t[0], 240, t[1], { parent: g, size: 28, color: C.ink });
        const bar = h.el('rect', { x: 360, y: t[1] - 20, width: 0, height: 40, rx: 14, fill: C.blue }, g);
        const gap = h.el('rect', { x: t[2] + 8, y: t[1] - 20, width: 1190 - t[2] - 8, height: 40, rx: 8, fill: C.tint1, stroke: C.yellow, 'stroke-width': 3, 'stroke-dasharray': '7 6' }, d);
        return { g, bar, gap, w: t[2] - 360 };
      });
      s.illus = txt(h, 'Illustrative', 440, 880, { parent: d, size: 24, color: C.grey, weight: 600 });
      s.pub = in4(soft(h, 1520, 260, 320, 62, 'Published date', { size: 26 }));
      s.pubA = dots(h, 1350, 262, 1215, 298, { parent: d });
      s.uneven = in4(soft(h, 960, 890, 360, 62, 'Uneven coverage', { size: 26 }));

      // phase 5: describe against perform
      const e = s.p5 = h.group();
      const in5 = el => { e.appendChild(el); return el; };
      s.bot5 = h.bot(470, 500, 1.5, { parent: e });
      s.bot5L = txt(h, 'Plain model', 470, 640, { parent: e });
      s.desc = in5(tile(h, 470, 755, 400, 90, 'Describes an action', { fill: C.tint1 }));
      s.tool = h.server(1450, 500, 190, { parent: e });
      s.toolL = txt(h, 'Tool', 1450, 640, { parent: e });
      s.perf = in5(tile(h, 1450, 755, 400, 90, 'Performs the action', { fill: C.tint1 }));
      s.way = dots(h, 600, 500, 1310, 500, { parent: e, r: 5 });
      s.done = in5(h.badge(1580, 430, 'ok', 30));
      s.close = in5(pill(h, 960, 900, 460, 74, 'Describes, cannot do', { size: 32 }));
      return s;
    },
    update(h, s) {
      fade(h, s.mon, on(h, -1, 0.2));
      // phase 1 (lines 0-5)
      phase(h, s.p1, null, 6);
      ap(h, s.bot1, 0, 0, 0.7);
      ap(h, s.app, 1, 0); ap(h, s.appL, 1, 0.2); grow(h, s.link, h.seg(1, 0.5, 0.8));
      ap(h, s.term, 2, 0.1, 0.6, { dy: 16 }); ap(h, s.def, 2, 1.4, 0.6, { dy: 16 });
      travel(h, s.ctx, h.seg(3, 0.3, 1.8), 300, 0);
      travel(h, s.tok, h.seg(4, 0.1, 1.2), 300, 0, true);
      s.four.forEach((n, i) => ap(h, n, 5, 0.1 + 0.3 * i, 0.5, { from: 0.5 }));
      // phase 2 (lines 6-14)
      phase(h, s.p2, 6, 15);
      ap(h, s.bot2, 6, 0.5); ap(h, s.bot2L, 6, 0.6);
      ap(h, s.live, 6, 1.4); ap(h, s.liveL, 6, 1.6);
      grow(h, s.l1a, h.seg(6, 2.1, 0.6)); grow(h, s.l1b, h.seg(6, 2.9, 0.6));
      s.cw.forEach((t, i) => h.set(t, { o: on(h, 7, 0.2 + 0.8 * i) * gone(h, 13), y: 16 * (1 - on(h, 7, 0.2 + 0.8 * i)) }));
      ap(h, s.desk, 8, 0.2, 0.6, { dy: -16 });
      ap(h, s.tkt, 8, 1.3); ap(h, s.tktL, 8, 1.5);
      ap(h, s.tech, 9, 0); ap(h, s.techL, 9, 0.2);
      ap(h, s.ask, 9, 0.8, 0.7, { dx: -30 });
      ap(h, s.nodata, 10, 0.8);
      grow(h, s.l2a, h.seg(11, 0.1, 0.6)); grow(h, s.l2b, h.seg(11, 1.1, 0.6));
      ap(h, s.stop, 11, 0.7, 0.55, { from: 0.4 });
      ap(h, s.reply, 12, 0.3, 0.6, { dy: 18 });
      grow(h, s.l3a, h.seg(13, 0.6, 0.6)); grow(h, s.l3b, h.seg(13, 1.2, 0.3));
      ap(h, s.act, 13, 0.2);
      ap(h, s.stop3, 13, 1.3, 0.55, { from: 0.4 });
      ap(h, s.gen, 14, 0.2, 0.6, { dy: 16 });
      // phase 3 (lines 15-16)
      phase(h, s.p3, 15, 17);
      ap(h, s.stateless, 15, 0.6);
      ap(h, s.r1, 15, 0.8); ap(h, s.h1, 15, 1.2);
      ap(h, s.r2, 15, 1.9); fade(h, s.empty, on(h, 15, 2.4) * gone(h, 16, 1.7, 0.4));
      ap(h, s.app3, 16, 0); ap(h, s.app3L, 16, 0.1);
      travel(h, s.fly, h.seg(16, 0.5, 1.4), 450, -130);
      fade(h, s.h2, on(h, 16, 2.1, 0.6));
      // phase 4 (lines 17-19)
      phase(h, s.p4, 17, 20);
      ap(h, s.wt, 17, 0.6);
      fade(h, s.axis, on(h, 17, 0.6));
      ap(h, s.cut, 17, 1.4, 0.6, { from: 1, dy: -20 });
      ap(h, s.newer, 17, 2.4, 0.6, { dx: 30 });
      ap(h, s.pub, 18, 1.7); grow(h, s.pubA, h.seg(18, 2.2, 0.5));
      s.topics.forEach((t, i) => {
        fade(h, t.g, on(h, 18, 0.1 + 0.45 * i));
        t.bar.setAttribute('width', Math.max(0.1, t.w * h.seg(18, 0.2 + 0.45 * i, 0.9, 'out')));
        fade(h, t.gap, on(h, 19, 0.2 + 0.3 * i));
      });
      fade(h, s.illus, on(h, 18, 0.5));
      ap(h, s.uneven, 19, 0.6);
      // phase 5 (lines 20-21)
      phase(h, s.p5, 20, null);
      ap(h, s.bot5, 20, 0.6); ap(h, s.bot5L, 20, 0.7);
      ap(h, s.desc, 20, 1.3, 0.6, { dy: 16 });
      ap(h, s.tool, 21, 0); ap(h, s.toolL, 21, 0.1);
      grow(h, s.way, h.seg(21, 0.3, 0.8));
      ap(h, s.perf, 21, 0.9, 0.55, { dy: 16 });
      ap(h, s.done, 21, 1.2, 0.5, { from: 0.4 });
      ap(h, s.close, 21, 1.6, 0.6, { dy: 16 });
    }
  };

  /* ------------------------------------------------------------------ 4. agent */
  SCENES.s04 = {
    build(h) {
      const s = {};
      const a = s.p1 = h.group();
      const in1 = el => { a.appendChild(el); return el; };
      s.frame = h.group(a);
      h.el('rect', { x: 730, y: 470, width: 460, height: 290, rx: 30, fill: C.tint1, stroke: C.blue, 'stroke-width': 4, 'stroke-dasharray': '14 12' }, s.frame);
      pill(h, 960, 470, 170, 60, 'Code', { parent: s.frame });
      s.ring = h.line(ringPath(960, 620, 300, 215), { w: 7, parent: a });
      s.bot = h.bot(960, 610, 1.3, { parent: a });
      s.botL = txt(h, 'Model', 960, 725, { parent: a });
      s.pre = [in1(soft(h, 720, 890, 190, 66, 'Loop')), in1(soft(h, 960, 890, 190, 66, 'Tools')), in1(soft(h, 1200, 890, 190, 66, 'Memory'))];
      s.term = txt(h, 'Agent', 960, 245, { size: 58, parent: a });
      s.def = txt(h, 'Chooses its next step', 960, 320, { size: 34, color: C.ink, weight: 600, parent: a });
      s.loopL = in1(pill(h, 960, 405, 170, 58, 'Loop', { fill: C.blue }));
      s.dot = in1(h.circle(960, 405, 15, { fill: C.navy }));
      s.result = in1(soft(h, 1250, 620, 150, 56, 'Result', { size: 24 }));
      s.next = in1(soft(h, 960, 785, 280, 56, 'Next decision', { size: 24 }));
      s.tools = h.server(1570, 620, 170, { parent: a });
      s.toolsL = txt(h, 'Tools', 1570, 725, { parent: a });
      s.tlink = dots(h, 1270, 620, 1460, 620, { parent: a });
      s.memHi = h.el('rect', { x: 270, y: 525, width: 180, height: 190, rx: 24, fill: 'none', stroke: C.blue, 'stroke-width': 5 }, a);
      s.mem = h.doc(360, 620, 140, 150, { parent: a });
      s.memL = txt(h, 'Memory', 360, 745, { parent: a });
      s.mlink = dots(h, 455, 620, 650, 620, { parent: a });
      s.held = in1(soft(h, 360, 820, 420, 60, 'State across iterations', { size: 26 }));
      s.opt = h.group(a);
      h.el('rect', { x: 130, y: 862, width: 460, height: 76, rx: 22, fill: C.white, stroke: C.tint3, 'stroke-width': 3, 'stroke-dasharray': '10 9' }, s.opt);
      txt(h, 'Optional between sessions', 360, 900, { parent: s.opt, size: 26, color: C.grey });

      const b = s.p2 = h.group();
      const in2 = el => { b.appendChild(el); return el; };
      s.desk = in2(pill(h, 960, 260, 320, 64, 'Service desk'));
      s.tbot = h.bot(960, 520, 1.4, { parent: b });
      s.tbotL = txt(h, 'Triage agent', 960, 660, { parent: b });
      s.ticket = in2(tile(h, 430, 520, 380, 120, ['Ticket:', 'payroll timeouts'], { fill: C.tint1 }));
      s.in = dots(h, 640, 520, 850, 520, { parent: b });
      s.db = dbIcon(h, 1520, 500, 150, 170, b);
      s.dbL = txt(h, 'Configuration database', 1520, 625, { parent: b });
      s.qpath = dots(h, 1060, 520, 1420, 520, { parent: b });
      s.q = in2(h.circle(1060, 520, 15, { fill: C.navy }));
      s.rec = in2(soft(h, 1215, 450, 270, 60, 'Service record', { size: 26 }));
      s.cpath = dots(h, 1050, 610, 1270, 790, { parent: b });
      s.chg = h.group(b);
      h.el('rect', { x: 1290, y: 760, width: 420, height: 100, rx: 22, fill: C.white, stroke: C.blue, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, s.chg);
      txt(h, 'Change records?', 1500, 810, { parent: s.chg });

      const c = s.p3 = h.group();
      s.ring3 = h.line(ringPath(440, 560, 180, 165), { w: 7, parent: c });
      s.bot3 = h.bot(440, 560, 0.95, { parent: c });
      s.agentL = txt(h, 'Agent', 440, 790, { parent: c, size: 36 });
      s.dot3 = h.circle(440, 395, 14, { fill: C.navy, parent: c });
      s.who = h.person(960, 560, 1.1, { parent: c });
      s.ar1 = h.arrow(1040, 560, 1210, 560, { parent: c, w: 10 });
      s.bot4 = h.bot(1320, 560, 0.95, { parent: c });
      s.ar2 = h.arrow(1410, 560, 1570, 560, { parent: c, w: 10 });
      s.rep = h.doc(1660, 560, 130, 150, { parent: c });
      s.callL = txt(h, 'Model call', 1320, 790, { parent: c, size: 36 });
      return s;
    },
    update(h, s) {
      phase(h, s.p1, null, 11);
      h.set(s.frame, { o: on(h, 0, 0.3) * gone(h, 2) });
      ap(h, s.bot, 0, 0, 0.7); ap(h, s.botL, 0, 0.3);
      s.pre.forEach((t, i) => h.set(t, { o: on(h, 1, 0.8 + 0.6 * i) * gone(h, 2), y: 16 * (1 - on(h, 1, 0.8 + 0.6 * i)) }));
      ap(h, s.term, 2, 0.2, 0.6, { dy: 16 });
      const rp = h.seg(2, 0.6, 1.4);
      h.draw(s.ring, rp); fade(h, s.ring, rp > 0.001 ? 1 : 0);
      ap(h, s.loopL, 2, 1.8);
      ap(h, s.def, 3, 0.2, 0.6, { dy: 16 });
      // marker: once on line 3, again on line 7
      const p3 = h.seg(3, 0.6, 2.4), p7 = h.seg(7, 0.8, 2.2);
      const moving3 = p3 > 0 && p3 < 1, moving7 = p7 > 0 && p7 < 1;
      const pt = h.along(s.ring, moving7 ? p7 : moving3 ? p3 : 0);
      // hidden while it passes under the Loop pill
      const clear = Math.hypot(pt.x - 960, pt.y - 405) > 100 ? 1 : 0;
      h.set(s.dot, { x: pt.x - 960, y: pt.y - 405, o: (moving3 || moving7) ? clear : 0 });
      travel(h, s.result, h.seg(4, 0.8, 1.8), -190, 0);
      ap(h, s.next, 5, 0.3);
      ap(h, s.tools, 6, 0); ap(h, s.toolsL, 6, 0.2); grow(h, s.tlink, h.seg(6, 0.5, 0.8));
      ap(h, s.mem, 7, 0); ap(h, s.memL, 7, 0.2); grow(h, s.mlink, h.seg(7, 0.5, 0.8));
      fade(h, s.memHi, on(h, 8, 0.3));
      ap(h, s.held, 9, 0.3, 0.55, { dy: 14 });
      ap(h, s.opt, 10, 0.3, 0.55, { dy: 14 });

      phase(h, s.p2, 11, 16);
      ap(h, s.desk, 11, 0.5); ap(h, s.tbot, 11, 0.6); ap(h, s.tbotL, 11, 0.7);
      ap(h, s.ticket, 12, 0.2, 0.9, { dx: -60 });
      grow(h, s.in, h.seg(12, 1.2, 0.9));
      ap(h, s.db, 13, 0); ap(h, s.dbL, 13, 0.2); grow(h, s.qpath, h.seg(13, 0.6, 0.8));
      travel(h, s.q, h.seg(13, 1.5, 1.2), 360, 0);
      travel(h, s.rec, h.seg(14, 0.1, 1.3), -20, 0, true);
      ap(h, s.chg, 15, 1.2, 0.6, { dy: 18 });
      grow(h, s.cpath, h.seg(15, 0.4, 0.8));

      phase(h, s.p3, 16, null);
      fade(h, s.ring3, on(h, 16, 0.5)); ap(h, s.bot3, 16, 0.5); ap(h, s.agentL, 16, 0.6);
      const p4 = h.seg(16, 1.0, 2.8), pt4 = h.along(s.ring3, p4);
      h.set(s.dot3, { x: pt4.x - 440, y: pt4.y - 395, o: on(h, 16, 0.9) });
      ap(h, s.who, 16, 0.9); ap(h, s.ar1, 16, 1.4, 0.4, { from: 1, dx: -20 });
      ap(h, s.bot4, 16, 1.8); ap(h, s.ar2, 16, 2.3, 0.4, { from: 1, dx: -20 });
      ap(h, s.rep, 16, 2.7); ap(h, s.callL, 16, 3.0, 0.5);
    }
  };

  /* ------------------------------------------------------------------ 5. tool call */
  SCENES.s05 = {
    build(h) {
      const s = {};
      // phase 1: what a tool call is and how one is chosen
      const a = s.p1 = h.group();
      const in1 = el => { a.appendChild(el); return el; };
      s.bot = h.bot(960, 640, 1.3, { parent: a });
      s.botL = txt(h, 'Model', 960, 760, { parent: a });
      s.tools = h.server(1500, 640, 170, { parent: a });
      s.toolsL = txt(h, 'Tools', 1500, 750, { parent: a });
      s.tl = dots(h, 1060, 640, 1390, 640, { parent: a });
      s.contract = in1(soft(h, 1225, 580, 220, 58, 'Contract', { size: 26 }));
      s.call = h.group(a);
      h.card(420, 660, 420, 250, { parent: s.call, stroke: C.blue, sw: 4 });
      txt(h, 'Tool call', 420, 580, { parent: s.call, size: 34 });
      s.op = in1(soft(h, 420, 660, 340, 62, 'Operation', { size: 26 }));
      s.args = in1(soft(h, 420, 736, 340, 62, 'Arguments', { size: 26 }));
      const X = [330, 750, 1170, 1590], N = ['Search', 'Run code', 'Call an API', 'Read a file'];
      s.cards = X.map((x, i) => in1(tile(h, x, 320, 360, 130, N[i], { size: 34, weight: 700, color: C.navy })));
      s.cardHi = X.map(x => h.el('rect', { x: x - 180, y: 255, width: 360, height: 130, rx: 22, fill: 'none', stroke: C.blue, 'stroke-width': 5 }, a));
      s.chosen = in1(tile(h, 1170, 320, 360, 130, 'Call an API', { size: 34, weight: 700, color: C.white, fill: C.navy, stroke: C.navy }));
      s.pick = dots(h, 1010, 530, 1130, 400, { parent: a, r: 5 });
      s.q = h.group(a);
      h.circle(1110, 540, 42, { fill: C.navy, parent: s.q });
      h.label('?', 1110, 542, { size: 48, weight: 700, color: C.white, parent: s.q });
      s.meta = [in1(soft(h, 620, 890, 180, 62, 'Name')), in1(soft(h, 880, 890, 280, 62, 'Description')),
        in1(soft(h, 1250, 890, 400, 62, 'Parameter schema'))];

      // the run path, shared by phases 2 and 3
      const r = s.run = h.group();
      s.mbot = h.bot(250, 520, 1.2, { parent: r });
      s.mbotL = txt(h, 'Model', 250, 640, { parent: r });
      s.ctl = h.server(900, 520, 180, { parent: r });
      s.ctlL = txt(h, 'Controller', 900, 625, { parent: r });
      s.p12 = dots(h, 350, 520, 780, 520, { parent: r });

      const b = s.p2 = h.group();
      const in2 = el => { b.appendChild(el); return el; };
      s.req = in2(soft(h, 440, 455, 180, 58, 'Request', { size: 26 }));
      s.loopT = in2(soft(h, 900, 690, 320, 60, 'Runs the loop', { size: 26 }));
      s.chk = [['Arguments', 775], ['Authorisation', 855]].map(c => {
        const g = h.group(b);
        soft(h, 900, c[1], 320, 62, c[0], { size: 26, parent: g });
        const bad = h.badge(1100, c[1], 'ok', 24); g.appendChild(bad);
        return g;
      });
      s.tool = in2(tile(h, 1560, 350, 300, 130, 'Tool', { size: 36, weight: 700, color: C.navy, stroke: C.blue, sw: 4 }));
      s.p23 = dots(h, 1010, 490, 1390, 360, { parent: b });
      s.go = in2(h.circle(1010, 490, 15, { fill: C.navy }));
      s.res = in2(soft(h, 1280, 440, 160, 56, 'Result', { size: 24 }));
      s.bound = h.el('path', { d: 'M580,270 L580,900', fill: 'none', stroke: C.navy, 'stroke-width': 5, 'stroke-dasharray': '16 14' }, b);
      s.side = [in2(txt(h, 'Model output', 370, 290, { size: 28 })), in2(txt(h, 'Code', 690, 290, { size: 28 }))];
      s.perm = in2(pill(h, 900, 370, 280, 62, 'Permissions', { size: 28 }));

      const c = s.p3 = h.group();
      const in3 = el => { c.appendChild(el); return el; };
      s.ticket = in3(pill(h, 900, 250, 320, 64, 'Payroll ticket'));
      s.db = dbIcon(h, 1560, 330, 130, 150, c);
      s.dbL = txt(h, 'Configuration database', 1560, 440, { parent: c });
      s.pdb = dots(h, 1010, 490, 1460, 340, { parent: c });
      s.ro = in3(soft(h, 1560, 512, 240, 58, 'Read only', { size: 26 }));
      s.look = in3(h.circle(350, 520, 15, { fill: C.navy }));
      s.rec = in3(tile(h, 330, 320, 340, 112, ['Service record,', 'owning team'], { size: 28, fill: C.tint1 }));
      s.reassign = in3(soft(h, 580, 455, 280, 58, 'Reassign ticket', { size: 26 }));
      s.prop = in3(pill(h, 640, 385, 220, 54, 'Proposed', { size: 26, fill: C.blue }));
      s.api = h.server(1560, 760, 180, { parent: c });
      s.apiL = txt(h, 'Ticketing API', 1560, 865, { parent: c });
      s.papi = dots(h, 1015, 560, 1440, 740, { parent: c });
      s.unconf = in3(soft(h, 1240, 880, 280, 66, 'Confirmed?', { fill: C.white, color: C.grey }));
      s.conf = in3(pill(h, 1240, 880, 280, 66, 'Confirmed', { fill: C.green }));
      s.back = in3(h.circle(1015, 560, 15, { fill: C.navy }));
      s.backL = in3(soft(h, 1120, 735, 210, 58, 'Read back', { size: 26 }));
      s.done = in3(pill(h, 560, 880, 420, 66, 'Run reports success', { size: 28 }));
      return s;
    },
    update(h, s) {
      phase(h, s.p1, null, 10);
      ap(h, s.bot, 0, 0, 0.7); ap(h, s.botL, 0, 0.3);
      h.set(s.tools, { o: on(h, 0, 0.9) * gone(h, 2) });
      h.set(s.toolsL, { o: on(h, 0, 1.0) * gone(h, 2) });
      fade(h, s.tl.g, gone(h, 2)); grow(h, s.tl, h.seg(0, 1.4, 0.8));
      h.set(s.contract, { o: on(h, 1, 0.5) * gone(h, 2) });
      ap(h, s.call, 2, 0.5); ap(h, s.op, 2, 1.6, 0.55, { dy: 14 });
      ap(h, s.args, 3, 0.1, 0.55, { dy: 14 });
      const cardAt = [[4, 0.2], [5, 0.1], [5, 0.9], [5, 1.7]];
      s.cards.forEach((c, i) => {
        const p = on(h, cardAt[i][0], cardAt[i][1]);
        h.set(c, { o: p * (i === 2 ? gone(h, 9, 0.5, 0.4) : 1), y: 20 * (1 - p) });
      });
      ap(h, s.q, 6, 0.1, 0.55, { from: 0.4 });
      if (h.seg(9, 0, 0.3) > 0) h.set(s.q, { o: gone(h, 9, 0, 0.3) });
      s.cardHi.forEach((c, i) => fade(h, c, on(h, 7, 0.1 + 0.35 * i) * gone(h, 9)));
      ap(h, s.meta[0], 7, 0.9, 0.55, { dy: 14 });
      ap(h, s.meta[1], 8, 0.1, 0.55, { dy: 14 });
      ap(h, s.meta[2], 8, 1.2, 0.55, { dy: 14 });
      fade(h, s.chosen, on(h, 9, 0.9, 0.5));
      grow(h, s.pick, h.seg(9, 0.3, 0.7));

      phase(h, s.run, 10, null);
      grow(h, s.p12, h.seg(10, 0.6, 0.8));
      phase(h, s.p2, 10, 16);
      travel(h, s.req, h.seg(10, 1.0, 1.4), 240, 0, true);
      ap(h, s.loopT, 11, 0.8, 0.55, { dy: 14 });
      ap(h, s.chk[0], 12, 0.2, 0.55, { dy: 14 });
      ap(h, s.chk[1], 12, 1.6, 0.55, { dy: 14 });
      ap(h, s.tool, 13, 0);
      grow(h, s.p23, h.seg(13, 0.2, 0.6));
      travel(h, s.go, h.seg(13, 0.6, 0.9), 370, -125);
      travel(h, s.res, h.seg(13, 1.7, 1.0), -130, 40, true);
      fade(h, s.bound, on(h, 14, 0.3));
      s.side.forEach((t, i) => ap(h, t, 14, 0.9 + 0.6 * i));
      ap(h, s.perm, 15, 0.2, 0.55, { from: 0.6 });

      phase(h, s.p3, 16, null);
      ap(h, s.ticket, 16, 0.6, 0.6, { dy: -16 });
      ap(h, s.db, 17, 0); ap(h, s.dbL, 17, 0.2); grow(h, s.pdb, h.seg(17, 0.5, 0.7));
      const q = h.seg(17, 1.1, 1.6);
      h.set(s.look, q < 0.55
        ? { x: 550 * q / 0.55, y: 0, o: clamp(q / 0.1) }
        : { x: 550 + 560 * (q - 0.55) / 0.45, y: -30 - 150 * (q - 0.55) / 0.45, o: 1 - clamp((q - 0.9) / 0.1) });
      ap(h, s.ro, 17, 2.4, 0.55, { dy: 14 });
      ap(h, s.rec, 18, 0.4, 0.8, { dx: 120 });
      ap(h, s.reassign, 19, 0.2, 0.7, { dx: -60 });
      ap(h, s.prop, 19, 0.9, 0.55, { from: 0.6 });
      ap(h, s.api, 20, 0); ap(h, s.apiL, 20, 0.2); grow(h, s.papi, h.seg(20, 0.4, 0.8));
      h.set(s.unconf, { o: on(h, 21, 0.9) * gone(h, 23, 0, 0.3) });
      const pulse = h.seg(21, 0.1, 0.5) * (1 - h.seg(21, 0.8, 0.5));
      h.set(s.prop, { o: on(h, 19, 0.9), s: 1 + 0.15 * pulse });
      // read back: out to the ticketing API and home again
      const out = h.seg(22, 0.2, 0.9), home = h.seg(22, 1.2, 0.9);
      const k = out - home;
      h.set(s.back, { x: 425 * k, y: 180 * k, o: out > 0 && home < 1 ? 1 : 0 });
      ap(h, s.backL, 22, 0.6);
      fade(h, s.conf, on(h, 23, 0.35, 0.5));
      ap(h, s.done, 23, 0.8, 0.6, { dy: 16 });
    }
  };

  /* ------------------------------------------------------------------ 6. memory */
  SCENES.s06 = {
    build(h) {
      const s = {};
      s.mon = monitor(h, 'Source: Anthropic, article on agent memory, November 2026');
      const a = s.p1 = h.group();
      const in1 = el => { a.appendChild(el); return el; };
      s.head = txt(h, 'Memory', 960, 245, { size: 56, parent: a });
      s.need = in1(pill(h, 960, 245, 300, 68, 'Need both?', { size: 32 }));
      const mkCard = x => { const g = h.group(a); h.card(x, 600, 700, 590, { parent: g }); return g; };
      s.lc = mkCard(500); s.rc = mkCard(1420);
      s.lglow = h.card(500, 600, 700, 590, { fill: 'none', stroke: C.blue, sw: 6, shadow: false, parent: a });
      s.rglow = h.card(1420, 600, 700, 590, { fill: 'none', stroke: C.blue, sw: 6, shadow: false, parent: a });
      s.lcol = h.group(a); s.rcol = h.group(a);
      s.lh = txt(h, 'Working state', 500, 365, { size: 38, parent: s.lcol });
      s.rh = txt(h, 'Stored memory', 1420, 365, { size: 38, parent: s.rcol });
      const row = (x, y, t, parent) => tile(h, x, y, 440, 76, t, { fill: C.tint1, shadow: false, parent });
      s.l = ['Messages', 'Tool results', 'Scratchpad'].map((t, i) => row(500, 465 + 95 * i, t, s.lcol));
      s.r = ['Files', 'Stores', 'Retrieval'].map((t, i) => row(1420, 465 + 95 * i, t, s.rcol));
      s.ctx = soft(h, 500, 752, 320, 58, 'Context window', { size: 26, parent: s.lcol });
      s.ends = pill(h, 500, 840, 360, 62, 'Ends with the run', { size: 28, parent: s.lcol });
      s.outl = pill(h, 1420, 840, 360, 62, 'Outlasts the run', { size: 28, parent: s.rcol });
      s.resume = soft(h, 1420, 752, 400, 58, 'Resumes a later run', { size: 26, parent: s.rcol });
      s.rec = in1(pill(h, 1170, 752, 150, 58, 'Record', { size: 24, fill: C.blue }));

      const b = s.p2 = h.group();
      const in2 = el => { b.appendChild(el); return el; };
      s.db = dbIcon(h, 960, 270, 120, 130, b);
      s.dbL = txt(h, 'Configuration database', 960, 375, { parent: b });
      s.b1 = h.bot(300, 420, 1.1, { parent: b });
      s.b1L = txt(h, 'First run', 300, 530, { parent: b });
      s.b2 = h.bot(1620, 420, 1.1, { parent: b });
      s.b2L = txt(h, 'Later run', 1620, 530, { parent: b });
      s.d1 = dots(h, 385, 390, 860, 290, { parent: b });
      s.d2 = dots(h, 1535, 390, 1060, 290, { parent: b });
      s.noown = in2(tile(h, 340, 630, 400, 82, 'No confirmed owner', { size: 30, stroke: C.tint3, sw: 3 }));
      s.file = h.group(b);
      h.card(960, 660, 540, 230, { parent: s.file, stroke: C.blue, sw: 4 });
      txt(h, 'File', 960, 585, { parent: s.file, size: 34 });
      s.note = in2(tile(h, 960, 680, 460, 82, 'Owning team unconfirmed', { size: 28, fill: C.tint1 }));
      s.fly = h.doc(960, 660, 90, 100, { parent: b });
      s.note2 = in2(tile(h, 1570, 635, 420, 90, ['Owning team', 'unconfirmed'], { size: 28, lh: 34, fill: C.tint1 }));
      s.open = in2(pill(h, 1570, 745, 400, 62, 'Question stays open', { size: 26 }));
      s.warn = in2(h.badge(1230, 550, 'warn', 34));
      s.stale = in2(txt(h, 'Can go stale', 960, 825, { size: 32, color: C.ink }));
      s.keep = in2(pill(h, 960, 912, 440, 66, 'Keep source and date', { size: 28 }));
      return s;
    },
    update(h, s) {
      fade(h, s.mon, on(h, -1, 0.2));
      phase(h, s.p1, null, 14);
      h.set(s.head, { o: on(h, 0, 0.1) * gone(h, 10, 0, 0.3) });
      ap(h, s.lc, 1, 0.3, 0.6, { dy: 24 }); ap(h, s.rc, 1, 0.9, 0.6, { dy: 24 });
      ap(h, s.lh, 2, 0.2);
      s.l.forEach((t, i) => ap(h, t, 3, 0.1 + 1.0 * i, 0.55, { dy: 14 }));
      ap(h, s.ctx, 4, 0.5);
      ap(h, s.ends, 5, 1.3, 0.55, { from: 0.6 });
      ap(h, s.rh, 6, 0.2);
      ap(h, s.r[0], 7, 0.1, 0.55, { dy: 14 }); ap(h, s.r[1], 7, 1.0, 0.55, { dy: 14 });
      ap(h, s.r[2], 8, 0.2, 0.55, { dy: 14 });
      travel(h, s.rec, h.seg(9, 0.2, 1.3), -410, 0, true);
      if (h.seg(12, 0, 0.3) > 0) fade(h, s.rec, gone(h, 12, 0, 0.3));
      ap(h, s.outl, 9, 1.4, 0.55, { from: 0.6 });
      ap(h, s.need, 10, 0.4, 0.55, { from: 0.6 });
      // line 11: working state only; lines 12-13: stored memory
      fade(h, s.lglow, on(h, 11, 0.2) * gone(h, 12));
      fade(h, s.rcol, 1 - 0.7 * on(h, 11, 0.2) * gone(h, 12));
      fade(h, s.rglow, on(h, 12, 0.3));
      ap(h, s.resume, 13, 0.3, 0.55, { dy: 14 });

      phase(h, s.p2, 14, null);
      ap(h, s.b1, 14, 0.5); ap(h, s.b1L, 14, 0.6);
      ap(h, s.db, 14, 1.2); ap(h, s.dbL, 14, 1.4);
      grow(h, s.d1, h.seg(14, 1.8, 0.8));
      ap(h, s.noown, 15, 0.3, 0.6, { dy: 16 });
      ap(h, s.file, 16, 1.6, 0.6, { dy: 16 });
      const np = h.seg(16, 0.2, 1.8);
      // the note is written beside the first run, then moves into the file
      const mv = h.seg(16, 1.4, 1.1);
      h.set(s.note, { x: -590 * (1 - mv), y: 95 * (1 - mv), o: np > 0 ? on(h, 16, 0.2) : 0 });
      ap(h, s.b2, 17, 0); ap(h, s.b2L, 17, 0.1);
      travel(h, s.fly, h.seg(17, 0.5, 1.1), 580, -90);
      ap(h, s.note2, 17, 1.6, 0.55, { dy: 14 });
      grow(h, s.d2, h.seg(17, 2.2, 0.8));
      ap(h, s.open, 18, 0.5, 0.55, { dy: 14 });
      ap(h, s.warn, 19, 0.2, 0.55, { from: 0.4 });
      ap(h, s.stale, 19, 0.6);
      ap(h, s.keep, 20, 0.2, 0.6, { dy: 16 });
    }
  };

  /* ------------------------------------------------------------------ 7. four stages */
  SCENES.s07 = {
    build(h) {
      const s = {};
      const a = s.intro = h.group();
      s.ib = h.bot(960, 430, 1.5, { parent: a });
      s.it = [soft(h, 660, 430, 200, 66, 'Tools', { parent: a }), soft(h, 1260, 430, 200, 66, 'Memory', { parent: a })];
      s.des = h.person(360, 730, 1.1, { parent: a });
      s.desL = txt(h, 'Designer', 360, 855, { parent: a });
      s.slide = h.group(a);
      h.line('M640,740 L1440,740', { w: 14, color: C.tint2, parent: s.slide });
      txt(h, 'Control for the model', 1040, 810, { parent: s.slide });
      s.knob = h.circle(700, 740, 32, { fill: C.navy, parent: a });

      const b = s.grid = h.group();
      const X = [300, 740, 1180, 1620];
      s.cards = X.map(x => { const g = h.group(b); h.card(x, 540, 410, 560, { parent: g }); return g; });
      s.glow = X.map(x => h.card(x, 540, 410, 560, { fill: 'none', stroke: C.blue, sw: 5, shadow: false, parent: b }));
      s.names = ['Agentic chat assistant', 'GenAI workflow', 'Agentic workflow', 'Autonomous agent']
        .map((t, i) => txt(h, t, X[i], 310, { size: 29, parent: b }));
      const mean = [['Turn by turn,', 'tool on request'], ['Fixed sequence', 'in code'], ['Code keeps', 'control'], ['Chooses its', 'own sequence']];
      s.mean = mean.map((t, i) => tile(h, X[i], 416, 360, 112, t, { size: 28, shadow: false, stroke: C.white, parent: b }));
      s.extra = [null,
        soft(h, X[1], 516, 340, 56, 'Model does steps', { size: 24, parent: b }),
        soft(h, X[2], 516, 340, 56, 'Bounded model choice', { size: 24, parent: b }),
        soft(h, X[3], 516, 340, 56, 'Goal or review', { size: 24, parent: b })];
      const task = [['Asks for', 'similar tickets'], ['Same', 'classification step'], ['Model picks', 'the source'], ['Gathers until', 'triage is done']];
      s.task = task.map((t, i) => tile(h, X[i], 628, 360, 124, t, { size: 28, fill: C.tint1, shadow: false, parent: b }));
      s.who = ['Person leads', 'Code leads', 'Code and model', 'Model leads']
        .map((t, i) => pill(h, X[i], 756, 320, 64, t, { size: 28, parent: b }));
      s.q = tile(h, 960, 918, 840, 92, 'Who chooses the next action?', { size: 36, weight: 700, color: C.navy, stroke: C.blue, sw: 4, parent: b });
      s.over = soft(h, 1620, 918, 380, 64, 'Oversight retained', { size: 26, parent: b });

      const c = s.ladder = h.group();
      h.line('M300,300 L1620,300', { w: 8, color: C.tint3, parent: c });
      s.flat = ['Chat assistant', 'GenAI workflow', 'Agentic workflow', 'Autonomous agent']
        .map((t, i) => soft(h, X[i], 300, 350, 70, t, { size: 27, parent: c }));
      s.nol = tile(h, 960, 420, 520, 84, 'No maturity ladder', { size: 36, weight: 700, color: C.navy, parent: c });
      s.bt = txt(h, 'Choices allowed', 960, 560, { size: 38, parent: c });
      const row = (label, y, fill) => {
        const g = h.group(c);
        txt(h, label, 280, y, { anchor: 'start', parent: g });
        const bar = h.el('rect', { x: 660, y: y - 30, width: 0.1, height: 60, rx: 16, fill }, g);
        return { g, bar };
      };
      s.wf = row('GenAI workflow', 660, C.blue);
      s.ch = row('Chat assistant', 760, C.navy);
      s.ill = txt(h, 'Illustrative', 1620, 760, { size: 24, color: C.grey, weight: 600, parent: c });
      s.take = tile(h, 960, 910, 720, 92, 'Match the design to the task.', { size: 34, weight: 700, color: C.navy, fill: C.tint1, parent: c });
      return s;
    },
    update(h, s) {
      phase(h, s.intro, null, 2);
      ap(h, s.ib, 0, 0, 0.7);
      ap(h, s.it[0], 0, 0.5, 0.6, { dx: -20 }); ap(h, s.it[1], 0, 1.2, 0.6, { dx: 20 });
      ap(h, s.des, 1, 0); ap(h, s.desL, 1, 0.2); ap(h, s.slide, 1, 0.5);
      const kp = h.seg(1, 1.3, 1.6);
      h.set(s.knob, { o: on(h, 1, 0.8), x: 420 * kp });

      phase(h, s.grid, 2, 22);
      s.cards.forEach((c, i) => ap(h, c, 2, 0.6 + 0.25 * i, 0.55, { dy: 24 }));
      const starts = [3, 6, 9, 12];
      starts.forEach((l, i) => {
        ap(h, s.names[i], l, i === 0 ? 0.1 : 0.2, 0.55, { dy: 12 });
      });
      // meaning, extra and task per stage
      ap(h, s.mean[0], 4, 0.2);
      ap(h, s.task[0], 5, 0.4, 0.55, { dy: 16 });
      ap(h, s.mean[1], 6, 1.3); ap(h, s.extra[1], 7, 0.3); ap(h, s.task[1], 8, 0.4, 0.55, { dy: 16 });
      ap(h, s.mean[2], 9, 1.3); ap(h, s.extra[2], 10, 0.3); ap(h, s.task[2], 11, 0.2, 0.55, { dy: 16 });
      ap(h, s.mean[3], 12, 1.0); ap(h, s.extra[3], 13, 0.2); ap(h, s.task[3], 14, 0.4, 0.55, { dy: 16 });
      s.glow.forEach((g, i) => {
        const l = starts[i];
        const cur = on(h, l, 0.1) * (i < 3 ? gone(h, starts[i + 1]) : gone(h, 15));
        const all = on(h, 15, 0.2) * gone(h, 16);
        const lead = [[17, 0.1], [17, 1.9], [18, 0.1], [19, 0.1]][i];
        const nxt = [[17, 1.9], [18, 0.1], [19, 0.1], [20, 0]][i];
        fade(h, g, Math.max(cur, all, on(h, lead[0], lead[1]) * gone(h, nxt[0], nxt[1])));
      });
      h.set(s.q, { o: on(h, 16, 0.2) * (1 - 0.6 * on(h, 20, 0.2)), y: 20 * (1 - on(h, 16, 0.2)) });
      [[17, 0.3], [17, 2.0], [18, 0.3], [19, 0.3]].forEach((w, i) => ap(h, s.who[i], w[0], w[1], 0.55, { from: 0.6 }));
      ap(h, s.over, 21, 0.3, 0.55, { dy: 14 });

      phase(h, s.ladder, 22, null);
      s.flat.forEach((f, i) => ap(h, f, 22, 0.6 + 0.2 * i));
      ap(h, s.nol, 22, 1.5, 0.6, { dy: 16 });
      ap(h, s.bt, 23, 0.1);
      fade(h, s.wf.g, on(h, 23, 0.4));
      s.wf.bar.setAttribute('width', Math.max(0.1, 320 * h.seg(23, 0.7, 1.0, 'out')));
      fade(h, s.ch.g, on(h, 24, 0.1));
      s.ch.bar.setAttribute('width', Math.max(0.1, 760 * h.seg(24, 0.4, 1.0, 'out')));
      ap(h, s.ill, 24, 0.9);
      ap(h, s.take, 24, 1.8, 0.6, { dy: 16 });
    }
  };

  /* ------------------------------------------------------------------ 8. summary */
  SCENES.s08 = {
    build(h) {
      const s = {};
      const Y = [290, 430, 570, 710, 850];
      const P = ['A model describes, a tool acts', 'An agent loops with tools and memory', 'A controller runs each tool call',
        'Working state ends, stored memory stays', 'Who chooses the next action sorts the stages'];
      s.rows = Y.map((y, i) => {
        const g = h.group();
        h.card(670, y, 1100, 112, { parent: g });
        numCircle(h, i + 1, 180, y, g);
        h.label(P[i], 245, y, { anchor: 'start', size: 34, weight: 700, color: C.navy, parent: g });
        return g;
      });
      s.glow = Y.map(y => h.card(670, y, 1100, 112, { fill: 'none', stroke: C.blue, sw: 5, shadow: false }));
      s.ring = h.line(ringPath(1540, 330, 135, 120), { w: 6 });
      s.bot = h.bot(1540, 335, 1.05);
      s.botA = txt(h, 'Assistant', 1540, 492);
      s.botB = txt(h, 'Agent', 1540, 492);
      s.dot = h.circle(1540, 210, 13, { fill: C.navy });
      s.file = h.doc(1540, 865, 130, 150);
      s.fileL = txt(h, 'File', 1540, 975);
      s.d1 = dots(h, 1540, 530, 1540, 590, { r: 5 });
      s.stop = h.badge(1540, 650, 'stop', 26);
      s.tool = h.server(1540, 650, 140);
      s.toolL = txt(h, 'Tool', 1680, 650);
      s.toolHi = h.el('rect', { x: 1455, y: 578, width: 170, height: 146, rx: 20, fill: 'none', stroke: C.blue, 'stroke-width': 5 });
      s.d2 = dots(h, 1540, 735, 1540, 775, { r: 5 });
      s.ok = h.badge(1632, 800, 'ok', 30);
      return s;
    },
    update(h, s) {
      // anchor: assistant and file from the opening
      ap(h, s.bot, 0, 0, 0.7); ap(h, s.file, 0, 0.5); ap(h, s.fileL, 0, 0.6);
      h.set(s.botA, { o: on(h, 0, 0.3) * gone(h, 5, 0.4, 0.3) });
      fade(h, s.botB, on(h, 5, 0.8, 0.4));
      grow(h, s.d1, h.seg(0, 1.2, 0.9));
      h.set(s.stop, { o: on(h, 1, 0.2) * gone(h, 3, 0, 0.3), s: 0.4 + 0.6 * on(h, 1, 0.2) });
      h.set(s.tool, { o: on(h, 3, 0.6) });
      fade(h, s.toolL, on(h, 3, 0.8));
      const rp = h.seg(5, 0.2, 1.3);
      h.draw(s.ring, rp); fade(h, s.ring, rp > 0.001 ? 1 : 0);
      fade(h, s.toolHi, on(h, 12, 0.3));
      const c = h.seg(13, 0.2, 2.2), pt = h.along(s.ring, c);
      h.set(s.dot, { x: pt.x - 1540, y: pt.y - 210, o: c > 0 && c < 1 ? 1 : 0 });
      grow(h, s.d2, h.seg(14, 0.2, 0.6));
      ap(h, s.ok, 14, 0.9, 0.5, { from: 0.4 });
      // the five points
      const at = [[2, 0.3], [4, 0.3], [6, 0.3], [8, 0.3], [10, 0.3]];
      s.rows.forEach((r, i) => {
        const p = on(h, at[i][0], at[i][1], 0.6);
        h.set(r, { o: p, y: 20 * (1 - p) });
      });
      const hold = [[3, 0.2, 4], [5, 0.2, 6], [7, 0.2, 8], [9, 0.2, 10], [10, 1.0, 13]];
      s.glow.forEach((g, i) => {
        const w = hold[i];
        fade(h, g, Math.max(on(h, w[0], w[1]) * gone(h, w[2]), on(h, 11, 0.3 + 0.2 * i)));
      });
    }
  };
})();
