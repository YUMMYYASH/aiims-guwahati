const {
  W, H, C, F, M, CW,
  rect, round, ellipse, line, triangle, arrow, text, image,
  eyebrow, title, body, mono,
  pageChrome, browser, device, card, numChip, icon,
} = require('./lib');

const ROOT = 'D:/yash portofolio/';
const IMG = {
  careFlow: ROOT + 'build/care-flow.png',
};

function pill(x, y, w, h, str, o = {}) {
  return [
    round(x, y, w, h, h / 2, { fill: o.fill ?? C.light, line: o.line, lw: o.lw ?? 0.5 }),
    text(x, y, w, h, str, {
      size: o.size ?? 6.5, font: F.body, bold: o.bold ?? true,
      color: o.color ?? C.blue, align: o.align ?? 'center', valign: 'middle',
      spacing: o.spacing ?? 0.8, caps: o.caps ?? true,
    }),
  ];
}

// Dotted cubic-bezier curve, plotted in a normalised 0–1 box.
function bezier(bx, by, bw, bh, p1x, p1y, p2x, p2y, color, dot = 0.04, n = 40) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const mt = 1 - t;
    const x = 3 * mt * mt * t * p1x + 3 * mt * t * t * p2x + t * t * t;
    const y = 3 * mt * mt * t * p1y + 3 * mt * t * t * p2y + t * t * t;
    out.push(ellipse(bx + x * bw - dot / 2, by + bh - y * bh - dot / 2, dot, dot, { fill: color }));
  }
  return out;
}

// ======================================================= 17 motion system

const LAYERS = [
  ['layers', 'Micro-feedback', 'Press, toggle, focus ring, inline validation. The acknowledgement, not the show.', '90–140', C.blue],
  ['arrow', 'Navigation', 'Drawer slide, tab change, page fade. One movement, then the user is in control.', '180–240', C.navy],
  ['monitor', 'Storytelling', 'One hero or section reveal per page. Content is readable before it finishes.', '400–600', C.orange],
  ['cap', 'Gamified feedback', 'Progress fill, checkmark draw, badge pop. Fires once, never loops, never blocks.', '280–480', C.green],
];

const s17 = {
  n: 17,
  bg: C.white,
  items: [
    eyebrow(M, 0.62, '/ 16  —  Motion & animation'),
    title(M, 0.92, 8.9, 'A motion system, not decoration', { size: 29 }),
    body(M, 1.5, 8.3, 'Four layers with fixed duration bands. Motion explains a state change or adds one moment of delight — it never delays a task.', { size: 9.5, h: 0.42 }),
    ...pill(10.36, 0.98, 2.24, 0.3, 'Proposed — not implemented', { fill: C.orangeTint, color: 'B84A00', size: 5.8 }),

    ...LAYERS.flatMap(([ic, name, desc, dur, col], i) => {
      const x = M;
      const w = 7.35;
      const h = 0.94;
      const y = 2.16 + i * (h + 0.085);
      const tw = 1.85;
      const tx = x + w - 0.16 - tw;
      const end = +dur.split('\u2013')[1];
      return [
        card(x, y, w, h, { fill: C.white, line: C.line }),
        rect(x, y + 0.16, 0.04, h - 0.32, { fill: col }),
        round(x + 0.16, y + 0.17, 0.36, 0.36, 0.09, { fill: C.light }),
        ...icon(ic, x + 0.23, y + 0.24, 0.22, col),
        text(x + 0.64, y + 0.13, 4.3, 0.24, name, { size: 9.6, font: F.head, bold: true, color: C.navy }),
        text(x + 0.64, y + 0.4, 4.4, 0.44, desc, { size: 7, font: F.body, color: C.muted, lineSpacing: 1.35 }),
        text(tx, y + 0.1, tw, 0.28, dur + ' ms', { size: 11.2, font: F.head, bold: true, color: col, align: 'right', valign: 'middle' }),
        round(tx, y + 0.62, tw, 0.05, 0.025, { fill: 'E6EDF8' }),
        round(tx, y + 0.62, Math.max(0.08, (end / 600) * tw), 0.05, 0.025, { fill: col }),
      ];
    }),

    text(M, 6.32, 7.3, 0.24, 'Budget: one storytelling moment per page and no more than two micro-interactions in view at once.', {
      size: 6.6, font: F.body, color: C.mutedLight, valign: 'middle',
    }),

    // easing panel
    round(8.35, 2.16, 4.28, 2.55, 0.1, { fill: C.navy }),
    mono(8.57, 2.32, 3.6, 'Easing curves', { size: 6.2, color: '8FB0E0' }),
    text(8.57, 2.52, 3.9, 0.52, 'Enter decelerates.\nExit accelerates.', { size: 11, font: F.head, bold: true, color: C.white, lineSpacing: 1.15 }),
    line(8.6, 3.2, 8.6, 4.06, { color: '2A4B7C', width: 0.008 }),
    line(8.6, 4.06, 12.2, 4.06, { color: '2A4B7C', width: 0.008 }),
    ...bezier(8.6, 3.2, 3.6, 0.86, 0.16, 1, 0.3, 1, '6FA8FF', 0.045),
    ...bezier(8.6, 3.2, 3.6, 0.86, 0.7, 0, 0.84, 0, 'FF9166', 0.038),
    rect(8.6, 4.16, 0.06, 0.06, { fill: '6FA8FF' }),
    text(8.72, 4.12, 3.7, 0.16, 'Enter — cubic-bezier(0.16, 1, 0.3, 1)', { size: 5.6, font: F.body, color: '9FB4D4', valign: 'middle' }),
    rect(8.6, 4.36, 0.06, 0.06, { fill: 'FF9166' }),
    text(8.72, 4.32, 3.7, 0.16, 'Exit — ease-in, 140 ms, no overshoot', { size: 5.6, font: F.body, color: '9FB4D4', valign: 'middle' }),

    // guardrails
    card(8.35, 4.87, 4.28, 1.72, { fill: C.white, line: C.line }),
    mono(8.57, 5.03, 3.8, 'Guardrails', { size: 6.2, color: C.orange }),
    ...[
      'Transform and opacity only — no layout thrash',
      'prefers-reduced-motion → fades or instant',
      'No autoplay over 5 s — WCAG 2.2.2',
      'Test at 60 fps on a mid-range phone',
    ].flatMap((t, i) => {
      const y = 5.3 + i * 0.29;
      return [
        ellipse(8.57, y + 0.06, 0.06, 0.06, { fill: C.green }),
        text(8.72, y, 3.7, 0.2, t, { size: 6.6, font: F.body, color: C.navy, valign: 'middle' }),
      ];
    }),

    ...pageChrome(17, 21),
  ],
};

// =================================================== 18 gamification

const MECHANICS = [
  ['check', 'Progress', 'Five checks, 20 points each. A 100-point ring and a plain-language level.'],
  ['layers', 'Badges', 'First check at 1, halfway at 3, Care ready at 5. Private, never ranked.'],
  ['file', 'Visit IQ', 'Three questions with instant feedback. Best score stays in this browser.'],
  ['shield', 'Guardrails', 'No leaderboards, streaks or timers. Reset is always one click away.'],
];

const s18 = {
  n: 18,
  dark: true,
  bg: C.navy,
  items: [
    ellipse(10.9, -1.7, 4.6, 4.6, { fill: '0E2A54' }),

    eyebrow(M, 0.62, '/ 17  —  Gamification', { color: C.orange }),
    title(M, 0.92, 5.15, 'A useful game,\nnot a scoreboard.', { size: 30, color: C.white }),
    body(M, 2.08, 4.95, 'A five-step OPD check turns visit preparation into a small, purposeful game. Progress, badges and a short quiz, tied to a real task rather than engagement for its own sake.', {
      size: 9.4, color: '9FB4D4', h: 0.8, lineSpacing: 1.5,
    }),
    ...pill(M, 3.0, 2.02, 0.3, 'Live in concept build', { fill: '14335F', color: '7FE0A4', size: 5.6 }),
    text(M + 2.14, 3.0, 2.9, 0.3, 'Not yet user-tested', { size: 6.2, font: F.body, color: '8FA3C2', valign: 'middle' }),

    ...MECHANICS.flatMap(([ic, name, desc], i) => {
      const y = 3.55 + i * 0.68;
      return [
        text(M, y, 0.3, 0.2, '0' + (i + 1), { size: 6.4, font: F.body, bold: true, color: C.orange, valign: 'middle' }),
        text(M + 0.38, y - 0.02, 1.35, 0.2, name, { size: 9.2, font: F.head, bold: true, color: C.white }),
        text(M + 0.38, y + 0.2, 4.55, 0.4, desc, { size: 7, font: F.body, color: '9FB4D4', lineSpacing: 1.35 }),
        line(M + 0.38, y + 0.58, 5.75, y + 0.58, { color: '1F3E6D', width: 0.006 }),
      ];
    }),

    text(M, 6.3, 5.0, 0.38, 'No clinical advice, no patient ranking, no personal data. The checklist supports preparation but never gates booking or emergency care.', {
      size: 6.4, font: F.body, color: '8FA3C2', lineSpacing: 1.45,
    }),

    // screen 1 — checklist + readiness score
    mono(6.15, 1.06, 6.4, '01 / Checklist + readiness score', { size: 6.2, color: '7FA6E8' }),
    ...browser(6.15, 1.3, 6.43, 3.5, IMG.careFlow, {
      url: 'aiims-guwahati.vercel.app/#care',
      dots: ['E4675C', 'E8B44A', '63C36B'],
      barFill: '122E58',
      line: '1F3E6D',
    }),
    text(6.15, 4.86, 6.4, 0.3, 'Five steps, a 100-point ring and three unlockable badges. State persists in localStorage.', {
      size: 6.8, font: F.body, color: '9FB4D4', lineSpacing: 1.35,
    }),

    // screen 2 — quiz answer state
    round(6.15, 5.36, 6.43, 1.46, 0.06, { fill: C.cream, line: '2A4674' }),
    mono(6.35, 5.48, 2.4, '02 / Visit IQ', { size: 5.8, color: C.orange }),
    text(6.35, 5.64, 0.75, 0.5, '2', { size: 26, font: F.head, bold: true, color: C.navy, valign: 'top' }),
    text(6.95, 5.82, 0.5, 0.2, '/ 3', { size: 7.2, font: F.body, bold: true, color: C.muted }),
    mono(6.35, 6.2, 1.2, 'Best score', { size: 5.2, color: C.mutedLight }),

    text(7.5, 5.45, 4.8, 0.42, 'A fasting blood test is scheduled. What is the safest next step?', {
      size: 7.2, font: F.head, bold: true, color: C.navy, lineSpacing: 1.15,
    }),
    round(7.5, 5.92, 4.78, 0.22, 0.04, { fill: C.white, line: C.line, lw: 0.6 }),
    text(7.62, 5.92, 4.5, 0.22, 'Skip all medicines on the day', { size: 5.8, font: F.body, color: C.muted, valign: 'middle' }),
    round(7.5, 6.2, 4.78, 0.3, 0.04, { fill: C.navy, line: C.navy, lw: 0.6 }),
    text(7.62, 6.2, 4.2, 0.3, 'Confirm fasting and medicine instructions with the hospital', { size: 5.8, font: F.body, color: C.white, valign: 'middle' }),
    ...icon('check', 11.92, 6.27, 0.15, '7FE0A4'),
    text(7.5, 6.56, 4.8, 0.2, 'Correct. Preparation rules vary by test.', { size: 5.4, font: F.body, bold: true, color: C.orange }),

    ...pageChrome(18, 21, { dark: true }),
  ],
};

module.exports = [s17, s18];
