const {
  W, H, C, F, M, CW,
  rect, round, ellipse, line, triangle, arrow, text, image,
  eyebrow, title, body, mono,
  pageChrome, browser, device, card, numChip, icon,
} = require('./lib');

const ROOT = 'D:/yash portofolio/';
const SH = 'C:/Users/yashv/AppData/Local/Temp/opencode/deck-shots/';

const IMG = {
  campus: ROOT + 'assets/img/banner-1-clean.jpg',
  campus2: ROOT + 'assets/img/welcome-campus.jpg',
  opd: ROOT + 'assets/img/welcome-opd.jpg',
  hero: SH + 'desktop-hero.png',
  departments: SH + 'desktop-departments.png',
  hospital: SH + 'desktop-hospital.png',
  visit: SH + 'desktop-visit.png',
  tablet: SH + 'tablet-hero.png',
  mobile: SH + 'mobile-hero.png',
  mobileMenu: SH + 'mobile-menu.png',
  mobileHospital: SH + 'mobile-hospital.png',
  logoLight: ROOT + 'assets/img/aiims-logo-light.png',
};

const RED = 'C62A17';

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

// ======================================================== 14 design system

const SWATCHES = [
  ['Navy', C.navy, 'Primary text · hero surfaces'],
  ['Blue', C.blue, 'Actions · links · active states'],
  ['Light blue', C.light, 'Tints · icon tiles · chips'],
  ['Green', C.green, 'Success · online status'],
  ['Orange', C.orange, 'Accent · eyebrows · alerts'],
  ['Inst. red', RED, 'Retained institutional accent'],
];

const COMPONENTS = [
  ['Primary button', 'Book an appointment'],
  ['Secondary', 'View departments'],
  ['Search', 'Search 36 departments'],
  ['Service card', 'Online OPD'],
];

const s14 = {
  n: 14,
  bg: C.gray,
  items: [
    eyebrow(M, 0.62, '/ 13  —  Design system'),
    title(M, 0.92, 9.4, 'A small system, applied consistently', { size: 28 }),
    body(M, 1.48, 7.6, 'Six colours, two typefaces and a handful of components — defined once and reused on every screen.', { size: 9.5, h: 0.36 }),

    // ---------------- band 1: colour
    mono(M, 2.04, 1.1, 'Colour', { size: 6.6, color: C.orange }),
    text(M, 2.24, 1.1, 0.24, '6 tokens', { size: 6.4, font: F.body, color: C.mutedLight }),
    ...SWATCHES.flatMap(([name, hex, use], i) => {
      const w = 1.62;
      const x = 1.92 + i * 1.83;
      return [
        round(x, 2.0, w, 0.72, 0.07, { fill: hex, line: hex === C.light ? 'D3DDEB' : undefined, lw: 0.6 }),
        text(x, 2.76, w, 0.2, name, { size: 7.4, font: F.head, bold: true, color: C.navy }),
        text(x, 2.94, w, 0.16, '#' + hex, { size: 6.2, font: F.body, color: C.mutedLight, spacing: 0.4 }),
        text(x, 3.12, w, 0.2, use, { size: 5.2, font: F.body, color: C.muted, lineSpacing: 1.2 }),
      ];
    }),

    // ---------------- band 2: typography
    rect(M, 3.42, CW, 0.008, { fill: C.line }),
    mono(M, 3.56, 1.1, 'Type', { size: 6.6, color: C.orange }),
    text(M, 3.76, 1.1, 0.24, '2 families', { size: 6.4, font: F.body, color: C.mutedLight }),

    text(1.92, 3.5, 1.2, 0.86, 'Aa', { size: 46, font: F.head, bold: true, color: C.navy, valign: 'middle' }),
    text(3.02, 3.58, 3.0, 0.2, 'Poppins', { size: 9.4, font: F.head, bold: true, color: C.navy }),
    text(3.02, 3.8, 3.2, 0.4, 'Display, headings, numerals. SemiBold and Bold only.', { size: 7.2, font: F.body, color: C.muted, lineSpacing: 1.35 }),
    text(3.02, 4.22, 2.9, 0.2, 'Display 44 · H1 34 · H2 28 · H3 20', { size: 6.4, font: F.body, bold: true, color: C.mutedLight, spacing: 0.6 }),

    line(6.5, 3.56, 6.5, 4.84, { color: C.line, width: 0.008 }),

    text(6.86, 3.5, 0.9, 0.86, 'Aa', { size: 34, font: F.body, bold: true, color: C.navy, valign: 'middle' }),
    text(7.72, 3.58, 3.0, 0.2, 'Inter', { size: 9.4, font: F.head, bold: true, color: C.navy }),
    text(7.72, 3.8, 4.5, 0.4, 'Body, labels, captions, UI. Regular for text, Medium for labels.', { size: 7.2, font: F.body, color: C.muted, lineSpacing: 1.35 }),
    text(7.72, 4.22, 4.6, 0.62, 'Body 16 · Small 14 · Caption 12 · labels 600. Body never drops below 14px.', { size: 6.8, font: F.body, color: C.mutedLight, lineSpacing: 1.35 }),

    // ---------------- band 3: components
    rect(M, 5.02, CW, 0.008, { fill: C.line }),
    mono(M, 5.14, 1.1, 'Components', { size: 6.6, color: C.orange }),
    mono(M, 5.34, 1.36, '4 core patterns', { size: 6.4, color: C.mutedLight }),

    // primary button
    round(1.92, 5.12, 1.72, 0.42, 0.07, { fill: C.blue }),
    text(1.92, 5.12, 1.72, 0.42, 'Book appointment', { size: 6.8, font: F.body, bold: true, color: C.white, align: 'center', valign: 'middle' }),
    mono(1.92, 5.66, 1.72, 'Primary · 44 px', { size: 5.8, color: C.mutedLight }),

    // secondary button
    round(3.82, 5.12, 1.72, 0.42, 0.07, { fill: C.white, line: 'C3D3E8', lw: 0.8 }),
    text(3.82, 5.12, 1.72, 0.42, 'View departments', { size: 6.8, font: F.body, bold: true, color: C.navy, align: 'center', valign: 'middle' }),
    mono(3.82, 5.66, 1.72, 'Secondary · outline', { size: 5.8, color: C.mutedLight }),

    // search field
    round(5.72, 5.12, 2.2, 0.42, 0.07, { fill: C.white, line: 'C3D3E8', lw: 0.8 }),
    ...icon('search', 5.86, 5.22, 0.22, C.mutedLight),
    text(6.18, 5.12, 1.6, 0.42, 'Search departments', { size: 6.8, font: F.body, color: C.mutedLight, valign: 'middle' }),
    mono(5.72, 5.66, 2.2, 'Search field · 44 px', { size: 5.8, color: C.mutedLight }),

    // service card
    round(8.12, 5.04, 2.24, 0.58, 0.06, { fill: C.white, line: C.line, lw: 0.6 }),
    round(8.22, 5.12, 0.3, 0.3, 0.07, { fill: C.light }),
    ...icon('calendar', 8.285, 5.185, 0.17, C.blue),
    text(8.62, 5.13, 1.5, 0.18, 'Online OPD', { size: 7, font: F.head, bold: true, color: C.navy }),
    text(8.62, 5.31, 1.5, 0.18, 'Book an appointment', { size: 6.2, font: F.body, color: C.muted }),
    ...icon('arrow', 9.98, 5.26, 0.16, C.blue),
    mono(8.12, 5.66, 2.24, 'Service card · r8 · 1 px', { size: 5.8, color: C.mutedLight }),

    // icon strip
    ...[C.navy, C.blue, C.light].flatMap((bg, i) => (
      round(10.56 + i * 0.56, 5.12, 0.42, 0.42, 0.1, { fill: bg, line: bg === C.light ? C.line : undefined, lw: 0.6 })
    )),
    ...icon('people', 10.65, 5.21, 0.24, C.white),
    ...icon('med', 11.21, 5.21, 0.24, C.white),
    ...icon('pin', 11.77, 5.21, 0.24, C.blue),
    mono(10.56, 5.66, 2.02, '24 px grid · 2 px stroke', { size: 5.8, color: C.mutedLight }),

    // spacing scale
    rect(M, 6.06, CW, 0.008, { fill: C.line }),
    mono(M, 6.18, 1.1, 'Spacing', { size: 6.6, color: C.orange }),
    text(M, 6.38, 1.1, 0.24, '8-point grid', { size: 6.2, font: F.body, color: C.mutedLight }),
    ...[4, 8, 12, 16, 24, 32].flatMap((v, i) => {
      const x = 1.92 + i * 1.62;
      const bw = Math.max(0.09, v * 0.029);
      return [
        rect(x, 6.3, bw, 0.16, { fill: i > 3 ? C.blue : C.blueTint }),
        text(x, 6.5, 0.7, 0.18, v + ' px', { size: 6, font: F.body, bold: true, color: C.mutedLight }),
      ];
    }),

    ...pageChrome(14, 21),
  ],
};

// ========================================================== 15 responsive

const RESP = [
  ['1440 px', 'Desktop', 'Full six-section nav, three-column service grid, editorial hero.'],
  ['834 px', 'Tablet', 'Collapsed nav drawer, two-column grid, 40px hero.'],
  ['390 px', 'Mobile', 'Stacked cards, sticky OPD button, 44px targets.'],
];

const s15 = {
  n: 15,
  bg: C.white,
  items: [
    eyebrow(M, 0.62, '/ 14  —  Responsive design'),
    title(M, 0.92, 7.6, 'One layout, three behaviours', { size: 29 }),
    body(M, 1.5, 6.4, 'The same content re-flows rather than shrinking — navigation, grids and hero all change structure at each breakpoint.', { size: 9.5, h: 0.42 }),

    text(10.4, 0.98, 2.18, 0.26, 'Breakpoints', { size: 6.6, font: F.body, bold: true, color: C.mutedLight, spacing: 1.4, caps: true, align: 'right' }),
    ...['1440', '834', '390'].flatMap((b, i) => [
      round(10.4 + i * 0.74, 1.28, 0.66, 0.24, 0.12, { fill: i === 0 ? C.navy : C.light }),
      text(10.4 + i * 0.74, 1.28, 0.66, 0.24, b, { size: 6.2, font: F.body, bold: true, color: i === 0 ? C.white : C.blue, align: 'center', valign: 'middle' }),
    ]),

    // desktop
    ...browser(M, 2.2, 5.95, 3.72, IMG.hero, { url: '1440 px', barH: 0.2 }),
    // tablet
    ...device(7.05, 2.52, 2.55, 3.4, IMG.tablet, { radius: 0.12, notch: false, bezel: 0.05 }),
    // mobile
    ...device(9.95, 2.32, 1.66, 3.6, IMG.mobile, { radius: 0.18, bezel: 0.05 }),

    ...RESP.flatMap(([px, label, note], i) => {
      const xs = [M, 7.05, 9.95];
      const ws = [5.95, 2.55, 1.66];
      return [
        mono(xs[i], 6.02, ws[i], px, { size: 6.4, color: C.orange }),
        text(xs[i], 6.2, ws[i], 0.2, label, { size: 8.4, font: F.head, bold: true, color: C.navy }),
        i === 0
          ? text(xs[i], 6.44, ws[i], 0.4, note, { size: 7.4, font: F.body, color: C.muted, lineSpacing: 1.35 })
          : text(xs[i], 6.44, ws[i], 0.5, note, { size: 6.6, font: F.body, color: C.muted, lineSpacing: 1.3 }),
      ];
    }),

    ...pageChrome(15, 21),
  ],
};

// ====================================================== 16 accessibility

const A11Y = [
  ['Contrast', 'Text tested against AA ratios for 14px and above.', '1.4.3 AA'],
  ['Keyboard', 'Every control reachable in a logical tab order.', '2.1.1 A'],
  ['Focus states', 'A visible blue ring, never removed without replacement.', '2.4.7 AA'],
  ['Labels', 'Form fields carry persistent visible labels.', '3.3.2 A'],
  ['Semantics', 'One H1, ordered headings, landmark regions.', '1.3.1 A'],
  ['Alt text', 'Meaningful descriptions for campus and people imagery.', '1.1.1 A'],
  ['Type size', 'Body never below 14px, 1.5 line height on copy.', '1.4.4 AA'],
  ['Motion', 'Reduced-motion honoured for scroll and reveal effects.', '2.3.3 AAA'],
];

const s16 = {
  n: 16,
  bg: C.gray,
  items: [
    eyebrow(M, 0.62, '/ 15  —  Accessibility & inclusion'),
    title(M, 0.92, 9.2, 'Designed to be usable by everyone', { size: 29 }),
    body(M, 1.5, 7.4, 'Accessibility is treated as a design constraint, not a checklist added at the end. None of this has been formally audited yet.', { size: 9.5, h: 0.42 }),

    ...A11Y.flatMap(([t, d, code], i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const w = 3.5;
      const x = M + col * (w + 0.24);
      const y = 2.3 + row * 0.98;
      return [
        card(x, y, w, 0.86, { fill: C.white, line: C.line }),
        round(x + 0.16, y + 0.16, 0.28, 0.28, 0.07, { fill: C.greenTint }),
        ...icon('check', x + 0.21, y + 0.21, 0.18, C.green),
        text(x + 0.56, y + 0.14, w - 1.32, 0.2, t, { size: 8.4, font: F.head, bold: true, color: C.navy }),
        text(x + w - 1.0, y + 0.14, 0.86, 0.2, code, { size: 5, font: F.body, bold: true, color: C.mutedLight, align: 'right', valign: 'middle', spacing: 0.4 }),
        text(x + 0.56, y + 0.38, w - 0.7, 0.46, d, { size: 7.2, font: F.body, color: C.muted, lineSpacing: 1.35 }),
      ];
    }),

    // contrast card
    card(8.48, 2.3, 4.1, 3.34, { fill: C.navy }),
    mono(8.7, 2.48, 3.6, 'Contrast check — palette values', { size: 6.4, color: '8FB0E0' }),
    ...[[C.navy, C.white, 'Navy on white', '17.8:1', 'AAA'],
      [C.white, C.blue, 'White on blue', '5.8:1', 'AA'],
      ['8494AC', C.white, 'Muted label on white', '3.1:1', 'Below AA'],
    ].flatMap(([fg, bg, label, rat, tag], i) => {
      const y = 2.76 + i * 0.92;
      return [
        round(8.7, y, 0.62, 0.5, 0.06, { fill: bg, line: '33507C', lw: 0.5 }),
        text(8.7, y, 0.62, 0.5, 'Aa', { size: 11, font: F.head, bold: true, color: fg, align: 'center', valign: 'middle' }),
        text(9.46, y + 0.02, 1.7, 0.2, label, { size: 7, font: F.body, color: 'C7D5EA' }),
        text(9.46, y + 0.22, 1.7, 0.24, rat, { size: 8.6, font: F.head, bold: true, color: C.white }),
        ...pill(11.6, y + 0.12, 0.86, 0.24, tag, {
          fill: tag === 'Below AA' ? '4A2A22' : '123C5B',
          color: tag === 'Below AA' ? 'FFB4A0' : '9FD9B4',
          size: 5.4,
        }),
      ];
    }),
    line(8.7, 5.34, 12.36, 5.34, { color: '1F3E6D', width: 0.008 }),
    text(8.7, 5.44, 3.6, 0.5, 'Small metadata labels fail AA — a real build should darken them to #5C6C87.', {
      size: 6.8, font: F.body, color: '9FB4D4', lineSpacing: 1.35,
    }),

    ...pill(M, 6.42, 2.5, 0.3, 'No formal audit conducted', { fill: C.orangeTint, color: 'B84A00', size: 5.8 }),
    text(M + 2.66, 6.44, 5.4, 0.28, 'Target: WCAG 2.2 AA — each card maps to a criterion; not yet audited.', {
      size: 7.2, font: F.body, color: C.muted, valign: 'middle',
    }),

    ...pageChrome(16, 21),
  ],
};

// ============================================================== 17 impact

const IMPACT = [
  ['search', 'Information is easier to find', 'Fewer competing top-level items; tasks map to sections.', 'Measure — task success'],
  ['calendar', 'Services are one step closer', 'OPD and emergency repeated in the header and hero.', 'Measure — taps to OPD'],
  ['layers', 'Navigation behaves predictably', 'The same six sections everywhere, no orphan menus.', 'Measure — nav errors'],
  ['mobile', 'Mobile is a first-class layout', 'Stacked cards and a sticky action, not a squeezed desktop.', 'Measure — mobile completion'],
  ['eye', 'Accessibility has a direction', 'Contrast, focus, labels and semantics set as constraints.', 'Measure — keyboard pass'],
  ['palette', 'The institution reads consistently', 'One type scale, one palette, one component set.', 'Measure — token audit'],
];

const s17 = {
  n: 19,
  bg: C.white,
  items: [
    eyebrow(M, 0.62, '/ 18  —  Impact & expected outcomes'),
    title(M, 0.92, 9.4, 'What this redesign is meant to change', { size: 28 }),
    body(M, 1.5, 7.4, 'These are expected outcomes of the proposed direction. No post-launch metrics exist for this concept.', { size: 9.5, h: 0.4 }),

    ...pill(10.24, 0.96, 2.34, 0.3, 'Expected — not measured', { fill: C.orangeTint, color: 'B84A00', size: 6.2 }),

    ...IMPACT.flatMap(([ic, t, d, metric], i) => {
      const w = (CW - 2 * 0.2) / 3;
      const x = M + (i % 3) * (w + 0.2);
      const y = 2.12 + Math.floor(i / 3) * 1.78;
      const h = 1.7;
      return [
        card(x, y, w, h, { fill: i % 2 === 0 ? C.white : C.gray, line: C.line }),
        round(x + 0.22, y + 0.22, 0.44, 0.44, 0.1, { fill: C.light }),
        ...icon(ic, x + 0.33, y + 0.33, 0.22, C.blue),
        text(x + 0.22, y + 0.72, w - 0.44, 0.42, t, { size: 9.6, font: F.head, bold: true, color: C.navy, lineSpacing: 1.12 }),
        text(x + 0.22, y + 1.14, w - 0.44, 0.34, d, { size: 7.4, font: F.body, color: C.muted, lineSpacing: 1.35 }),
        text(x + 0.22, y + 1.46, w - 0.44, 0.18, metric, { size: 5.2, font: F.body, bold: true, color: C.mutedLight, spacing: 0.8, caps: true, valign: 'middle' }),
      ];
    }),

    line(M, 5.86, W - M, 5.86, { color: C.line, width: 0.008 }),
    mono(M, 6.0, 4.0, 'How these would be tested', { size: 6.4, color: C.orange }),
    text(W - M - 3.4, 6.0, 3.4, 0.2, 'Proposed targets — not measured', { size: 6.2, font: F.body, bold: true, color: C.orange, align: 'right', valign: 'middle', spacing: 0.8, caps: true }),
    ...['Task success on 5 OPD scenarios — target 4 of 5', 'Time-on-task vs current — target \u221225%', 'SUS score — target 75 or above'].flatMap((t, i) => [
      ellipse(M + i * 3.94, 6.27, 0.06, 0.06, { fill: C.mutedLight }),
      text(M + 0.16 + i * 3.94, 6.2, 3.6, 0.42, t, { size: 7.2, font: F.body, color: C.navy, valign: 'top', lineSpacing: 1.3 }),
    ]),

    ...pageChrome(19, 21),
  ],
};

// ========================================================== 18 next steps

const STEPS = [
  ['Validate content', 'Confirm department names, phone numbers and service hours with the institute.'],
  ['Usability testing', 'Five to eight participants, OPD booking tasks, moderated, remote.'],
  ['Interactive prototype', 'Figma prototype wired for the full seven-step booking flow.'],
  ['Accessibility testing', 'Keyboard pass, screen reader pass, contrast and zoom checks.'],
  ['Responsive implementation', 'Component build at 390 / 834 / 1440 with a shared token set.'],
  ['Performance optimisation', 'Image budgets, font subsetting, Core Web Vitals targets.'],
];

const s18 = {
  n: 20,
  bg: C.white,
  items: [
    eyebrow(M, 0.62, '/ 19  —  Next steps'),
    title(M, 0.92, 8.0, 'From concept to a shipped site', { size: 29 }),
    body(M, 1.5, 6.6, 'A six-phase sequence. Each phase produces something testable before the next one starts.', { size: 9.5, h: 0.36 }),

    line(1.02, 2.34, 1.02, 6.42, { color: C.line, width: 0.012 }),

    ...STEPS.flatMap(([t, d], i) => {
      const y = 2.34 + i * 0.68;
      const last = i === STEPS.length - 1;
      return [
        ellipse(0.92, y + 0.02, 0.2, 0.2, { fill: last ? C.orange : C.white, line: last ? C.orange : C.blue, lw: 1.1 }),
        text(0.92, y + 0.02, 0.2, 0.2, String(i + 1), { size: 6.2, font: F.head, bold: true, color: last ? C.white : C.blue, align: 'center', valign: 'middle' }),
        text(1.34, y - 0.02, 2.1, 0.22, t, { size: 9.4, font: F.head, bold: true, color: C.navy }),
        text(1.34, y + 0.24, 4.2, 0.3, d, { size: 7.2, font: F.body, color: C.muted, lineSpacing: 1.3 }),
        line(1.34, y + 0.6, 5.6, y + 0.6, { color: 'EDF1F7', width: 0.006 }),
      ];
    }),

    // right panel — gates
    round(6.28, 2.2, 6.3, 4.34, 0.1, { fill: C.navy }),
    mono(6.6, 2.42, 5.4, 'Definition of done', { size: 6.6, color: '8FB0E0' }),
    text(6.6, 2.64, 5.6, 0.8, 'The concept is only finished when it survives contact with real users.', {
      size: 13, font: F.head, bold: true, color: C.white, lineSpacing: 1.2,
    }),
    line(6.6, 3.52, 12.24, 3.52, { color: '1F3E6D', width: 0.008 }),

    ...[
      ['Content is verified', 'No placeholder phone numbers, no invented hours.'],
      ['Tasks succeed', 'At least four of five OPD scenarios completed unaided.'],
      ['Everyone can use it', 'Keyboard-only and screen-reader passes on the booking flow.'],
    ].flatMap(([t, d], i) => {
      const y = 3.68 + i * 0.86;
      return [
        round(6.6, y, 0.28, 0.28, 0.07, { fill: '14335F' }),
        ...icon('check', 6.65, y + 0.05, 0.18, '7FE0A4'),
        text(7.0, y - 0.02, 4.9, 0.22, t, { size: 8.6, font: F.head, bold: true, color: C.white }),
        text(7.0, y + 0.22, 4.95, 0.4, d, { size: 7.2, font: F.body, color: '9FB4D4', lineSpacing: 1.35 }),
      ];
    }),

    ...pill(6.6, 6.02, 2.3, 0.3, 'Proposed sequence', { fill: '122E58', color: '9FB4D4', size: 5.8 }),

    ...pageChrome(20, 21),
  ],
};

// =========================================================== 19 conclusion

const s19 = {
  n: 21,
  dark: true,
  bg: C.navy,
  items: [
    // photographic panel on the right, kept out of the text column
    image(7.05, 0, W - 7.05, H, IMG.campus),
    rect(7.05, 0, W - 7.05, H, { fill: C.navyDeep, transparency: 42 }),
    rect(7.05, 0, 0.02, H, { fill: '1F3E6D' }),

    image(M, 0.62, 1.06, 0.468, IMG.logoLight),

    eyebrow(M, 1.78, '/ 20  —  Conclusion', { color: C.orange, size: 8.5, spacing: 2.2 }),
    line(M, 2.1, 3.1, 2.1, { color: C.orange, width: 0.018 }),

    text(M, 2.26, 5.8, 1.9, 'A clearer\ndigital\nexperience', {
      size: 40, font: F.head, bold: true, color: C.white, lineSpacing: 0.98, valign: 'top',
    }),
    body(M, 4.4, 5.5, 'The redesigned AIIMS Guwahati website concept focuses on creating a more organised, accessible, responsive and user-centric digital experience for patients, students, visitors and institutional audiences.', {
      size: 10.5, color: 'C9D7EC', lineSpacing: 1.55, h: 1.25,
    }),

    ...pill(M, 5.94, 1.66, 0.3, 'Thank you', { fill: C.orange, color: C.white }),
    text(M + 1.82, 5.94, 4.1, 0.3, 'Questions and critique welcome.', { size: 8, font: F.body, color: 'C9D7EC', valign: 'middle' }),
    text(M, 6.36, 5.4, 0.24, 'Unofficial concept redesign — not affiliated with AIIMS Guwahati.', { size: 6.8, font: F.body, color: '8FA3C2' }),

    // mockup floating over the photo
    round(7.5, 1.86, 5.62, 3.66, 0.12, { fill: C.white, transparency: 14 }),
    ...browser(7.32, 1.74, 5.62, 3.6, IMG.hero, { url: 'aiims-guwahati.vercel.app', dots: ['E4675C', 'E8B44A', '63C36B'] }),

    round(7.42, 5.56, 3.3, 0.3, 0.15, { fill: C.navy, transparency: 15 }),
    text(7.42, 5.56, 3.3, 0.3, 'Rendered live — not a flat mockup', { size: 6.4, font: F.body, bold: true, color: 'CBD9EE', align: 'center', valign: 'middle', spacing: 0.6 }),

    ...pageChrome(21, 21, { dark: true }),
  ],
};

module.exports = [s14, s15, s16, s17, s18, s19];
