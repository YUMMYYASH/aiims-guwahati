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
  heroWide: ROOT + 'build/shots/desktop-hero-wide.jpg',
  institute: SH + 'desktop-institute.png',
  academics: SH + 'desktop-academics.png',
  departments: SH + 'desktop-departments.png',
  hospital: SH + 'desktop-hospital.png',
  gallery: SH + 'desktop-gallery.png',
  visit: SH + 'desktop-visit.png',
  leadership: SH + 'desktop-leadership.png',
  welcome: SH + 'desktop-welcome.png',
  tablet: SH + 'tablet-hero.png',
  mobile: SH + 'mobile-hero.png',
  mobileMenu: SH + 'mobile-menu.png',
  mobileHospital: SH + 'mobile-hospital.png',
  mobileVisit: SH + 'mobile-visit.png',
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

function xbox(x, y, w, h, color = 'CBD5E3') {
  return [
    rect(x, y, w, h, { fill: 'E3E9F2', line: color, lw: 0.5 }),
    line(x, y, x + w, y + h, { color, width: 0.006 }),
    line(x + w, y, x, y + h, { color, width: 0.006 }),
  ];
}

// ================================================================== 08 research

const METHODS = [
  ['Heuristic evaluation', 'Eight page templates against Nielsen\u2019s ten heuristics; two reviewers.', 'Proposed'],
  ['Competitive analysis', 'Six peer institute and hospital sites; navigation and OPD patterns compared.', 'Proposed'],
  ['Content audit', 'Page types, PDFs, duplicate titles and orphan links, logged in one sheet.', 'Planned'],
  ['Informal feedback', 'Five to eight conversations with peers; no recruitment or statistical claim.', 'Optional'],
];

const HYPOTHESES = [
  ['Key information is hard to find', 'Appointments, emergency contact and patient services sit several levels deep.'],
  ['Navigation is broad, not deep', 'Many top-level items compete for the same attention.'],
  ['OPD is not the primary action', 'Booking is not the first thing a visitor sees on arrival.'],
  ['Mobile experience is secondary', 'Dense tables and small targets on phones.'],
  ['Content hierarchy is flat', 'Notices, banners and links carry similar visual weight.'],
];

const s08 = {
  n: 8,
  bg: C.white,
  items: [
    eyebrow(M, 0.62, '/ 07  —  UX research & insights'),
    title(M, 0.92, 10.4, 'Hypotheses, not findings', { size: 29 }),
    body(M, 1.5, 5.4, 'No formal study was commissioned for this concept. The findings below are hypotheses drawn from walking the site — they are the brief for testing, not a report of results.', { size: 9.5, h: 0.9, lineSpacing: 1.5 }),

    mono(M, 2.6, 5.0, 'Proposed methods', { size: 6.6, color: C.orange }),
    ...METHODS.flatMap(([t, d, s], i) => {
      const y = 2.86 + i * 0.94;
      return [
        card(M, y, 5.25, 0.82, { fill: i === 0 ? C.gray : C.white, line: C.line }),
        text(M + 0.18, y + 0.12, 0.36, 0.22, String(i + 1).padStart(2, '0'), { size: 7, font: F.body, bold: true, color: C.orange }),
        text(M + 0.56, y + 0.1, 3.1, 0.24, t, { size: 9.4, font: F.head, bold: true, color: C.navy }),
        text(M + 0.56, y + 0.36, 3.4, 0.42, d, { size: 7.6, font: F.body, color: C.muted, lineSpacing: 1.35 }),
        ...pill(M + 4.26, y + 0.12, 0.82, 0.22, s, {
          fill: s === 'Proposed' ? C.blue : C.white,
          color: s === 'Proposed' ? C.white : C.mutedLight,
          line: s === 'Proposed' ? undefined : C.line,
          size: 5.6, bold: true,
        }),
      ];
    }),

    rect(6.62, 2.6, 0.012, 3.9, { fill: C.line }),

    mono(7.0, 2.6, 5.4, 'Initial design hypotheses — not verified findings', { size: 6.6, color: C.orange }),
    ...HYPOTHESES.flatMap(([t, d], i) => {
      const y = 2.9 + i * 0.63;
      return [
        ellipse(7.0, y + 0.09, 0.09, 0.09, { fill: C.orange }),
        text(7.24, y - 0.02, 4.9, 0.24, t, { size: 9.2, font: F.head, bold: true, color: C.navy }),
        text(7.24, y + 0.24, 4.9, 0.36, d, { size: 7.8, font: F.body, color: C.muted, lineSpacing: 1.4 }),
      ];
    }),

    card(7.0, 6.06, 5.58, 0.78, { fill: C.gray, line: 'E4EAF4' }),
    mono(7.2, 6.18, 5.2, 'Status', { size: 6, color: C.mutedLight }),
    text(7.2, 6.36, 5.2, 0.36, 'Assumptions only. Each maps to a task in the proposed OPD study; nothing is measured yet.', {
      size: 7.6, font: F.body, color: C.navy, lineSpacing: 1.3,
    }),

    ...pageChrome(8, 21),
  ],
};

// ======================================================= 09 existing site audit

// A schematic of the existing site — deliberately drawn, never a screenshot.
function oldSite(x, y, w, h) {
  const out = [];
  const pad = 0.16;
  const iw = w - pad * 2;
  out.push(round(x, y, w, h, 0.1, { fill: C.white, line: C.line, lw: 0.75 }));

  // browser bar
  out.push(round(x, y, w, 0.24, 0.1, { fill: C.grayDeep, line: C.line, lw: 0.75 }));
  out.push(rect(x, y + 0.2, w, 0.06, { fill: C.grayDeep }));
  for (let i = 0; i < 3; i++) out.push(ellipse(x + 0.1 + i * 0.11, y + 0.09, 0.05, 0.05, { fill: 'D2DCEA' }));
  out.push(round(x + 0.55, y + 0.07, w - 1.1, 0.11, 0.055, { fill: C.white, line: C.line, lw: 0.5 }));
  out.push(text(x + 0.55, y + 0.07, w - 1.1, 0.11, 'aiimsguwahati.ac.in', { size: 4.4, color: C.mutedLight, align: 'center', valign: 'middle' }));

  const top = y + 0.32;
  // utility strip: dense government-style links
  out.push(rect(x + pad, top, iw, 0.16, { fill: 'EDF1F7' }));
  for (let i = 0; i < 7; i++) out.push(rect(x + pad + 0.08 + i * 0.42, top + 0.06, 0.3, 0.04, { fill: 'C3CFE0' }));
  out.push(rect(x + w - pad - 0.5, top + 0.05, 0.42, 0.06, { fill: 'DCE4EF' }));

  // masthead with emblem + title
  out.push(rect(x + pad, top + 0.2, 0.34, 0.3, { fill: 'DCE4EF', line: 'C3CFE0', lw: 0.5 }));
  out.push(text(x + pad + 0.42, top + 0.24, 2.4, 0.12, 'All India Institute of Medical Sciences', { size: 5.2, font: F.head, bold: true, color: '7E8DA6' }));
  out.push(text(x + pad + 0.42, top + 0.38, 2.4, 0.1, 'Guwahati  ·  Government of India', { size: 4.2, color: '9AA9BF' }));

  // primary nav — many same-weight items
  const navY = top + 0.56;
  out.push(rect(x + pad, navY, iw, 0.22, { fill: 'E7ECF4' }));
  for (let i = 0; i < 8; i++) out.push(rect(x + pad + 0.1 + i * 0.52, navY + 0.08, 0.4, 0.055, { fill: 'AEBED3' }));

  // notice marquee
  out.push(rect(x + pad, navY + 0.26, iw, 0.14, { fill: 'FBEFE4' }));
  out.push(rect(x + pad + 0.06, navY + 0.31, 0.9, 0.045, { fill: 'E3A874' }));
  out.push(rect(x + pad + 1.02, navY + 0.31, 1.6, 0.045, { fill: 'EBCBAE' }));

  // hero banner carousel + three quick tiles
  const heroY = navY + 0.46;
  out.push(...xbox(x + pad, heroY, iw, 1.18, 'CBD5E3'));
  out.push(rect(x + pad + 0.1, heroY + 1.02, 0.5, 0.07, { fill: 'B9C6D8' }));
  for (let i = 0; i < 4; i++) out.push(ellipse(x + w - pad - 0.44 + i * 0.1, heroY + 1.03, 0.05, 0.05, { fill: 'C3CFE0' }));

  const tileY = heroY + 1.28;
  for (let i = 0; i < 3; i++) {
    out.push(rect(x + pad + i * (iw / 3 + 0.06), tileY, iw / 3 - 0.06, 0.42, { fill: 'F1F4F9', line: 'DCE4EF', lw: 0.5 }));
    out.push(rect(x + pad + i * (iw / 3 + 0.06) + 0.1, tileY + 0.1, 0.22, 0.22, { fill: 'D3DDEB' }));
    out.push(rect(x + pad + i * (iw / 3 + 0.06) + 0.4, tileY + 0.12, 0.9, 0.05, { fill: 'BECBDB' }));
  }

  // news + notices columns
  const listY = tileY + 0.54;
  for (let col = 0; col < 2; col++) {
    const lx = x + pad + col * (iw / 2 + 0.06);
    out.push(rect(lx, listY, 1.1, 0.06, { fill: 'AEBED3' }));
    for (let i = 0; i < 4; i++) {
      out.push(ellipse(lx, listY + 0.18 + i * 0.18, 0.04, 0.04, { fill: 'CBD5E3' }));
      out.push(rect(lx + 0.1, listY + 0.18 + i * 0.18, 1.9 - (i % 2) * 0.4, 0.04, { fill: 'DCE4EF' }));
    }
  }

  // footer
  out.push(rect(x + pad, y + h - 0.3, iw, 0.16, { fill: 'E7ECF4' }));
  out.push(rect(x + pad + 0.08, y + h - 0.25, 0.7, 0.04, { fill: 'C3CFE0' }));

  return out;
}

const OPPS = [
  ['Visual hierarchy', 'Masthead, notices, banners and links share the same weight.'],
  ['Navigation', 'Eight top-level items with overlapping meanings.'],
  ['Service visibility', 'OPD and emergency are not on the first screen.'],
  ['Department discovery', 'No single searchable directory of departments.'],
  ['Responsive layout', 'Wide tables and dense strips compress on mobile.'],
  ['Consistency', 'Mixed type scales, colours and button styles.'],
];

const s09 = {
  n: 9,
  bg: C.gray,
  items: [
    eyebrow(M, 0.62, '/ 08  —  Existing website'),
    title(M, 0.92, 8.6, 'Where the current experience loses people', { size: 28 }),
    body(M, 1.5, 6.6, 'A schematic reading of the live site today — regions, not screenshots, so nothing here is a claim about code or content quality.', { size: 9.5, h: 0.6 }),

    ...oldSite(M, 2.3, 7.35, 4.2),

    mono(M, 6.62, 6.0, 'Schematic — not a screenshot of the live site', { size: 6.2, color: C.mutedLight }),

    // numbered markers on the schematic
    ...[
      [1.06, 2.97],
      [4.9, 3.29],
      [1.55, 5.15],
      [4.6, 5.72],
      [6.85, 4.15],
      [2.5, 6.3],
    ].flatMap(([mx, my], i) => [
      ellipse(mx - 0.11, my - 0.11, 0.22, 0.22, { fill: C.orange }),
      text(mx - 0.11, my - 0.11, 0.22, 0.22, String(i + 1), { size: 6.4, font: F.head, bold: true, color: C.white, align: 'center', valign: 'middle' }),
    ]),

    ...OPPS.flatMap(([t, d], i) => {
      const y = 2.34 + i * 0.72;
      return [
        ellipse(8.62, y + 0.04, 0.22, 0.22, { fill: C.white, line: C.orange, lw: 1 }),
        text(8.62, y + 0.04, 0.22, 0.22, String(i + 1), { size: 6.4, font: F.head, bold: true, color: C.orange, align: 'center', valign: 'middle' }),
        text(8.96, y, 3.6, 0.24, t, { size: 9.4, font: F.head, bold: true, color: C.navy }),
        text(8.96, y + 0.24, 3.62, 0.4, d, { size: 7.6, font: F.body, color: C.muted, lineSpacing: 1.35 }),
      ];
    }),

    mono(8.96, 6.62, 3.6, 'Opportunities — not verified findings', { size: 6.2, color: C.orange }),

    ...pageChrome(9, 21),
  ],
};

// ==================================================== 10 low-fidelity wireframes

// Compact grayscale wireframe body, drawn at (x,y,w,h) inside a browser chrome.
function wireBody(kind, x, y, w, h) {
  const out = [];
  const g = 'DCE3ED';
  const gd = 'C6D1E1';
  const pad = 0.1;

  // nav row
  out.push(rect(x + pad, y + 0.08, 0.42, 0.08, { fill: gd }));
  for (let i = 0; i < 4; i++) out.push(rect(x + w - pad - 1.1 + i * 0.29, y + 0.09, 0.22, 0.055, { fill: g }));
  out.push(rect(x + pad, y + 0.22, w - pad * 2, 0.012, { fill: 'E7ECF4' }));

  const by = y + 0.3;
  if (kind === 'home') {
    out.push(...xbox(x + pad, by, w - pad * 2, h * 0.3, 'C6D1E1'));
    out.push(rect(x + pad + 0.1, by + h * 0.3 - 0.16, 1.0, 0.06, { fill: 'B9C6D8' }));
    out.push(round(x + pad + 0.1, by + h * 0.3 - 0.34, 0.44, 0.13, 0.05, { fill: 'AEBED3' }));
    const cy = by + h * 0.3 + 0.1;
    for (let i = 0; i < 3; i++) {
      out.push(round(x + pad + i * ((w - pad * 2) / 3), cy, (w - pad * 2) / 3 - 0.07, h * 0.22, 0.04, { fill: 'F4F7FC', line: 'DCE3ED', lw: 0.5 }));
      out.push(rect(x + pad + i * ((w - pad * 2) / 3) + 0.08, cy + 0.08, 0.14, 0.14, { fill: gd }));
      out.push(rect(x + pad + i * ((w - pad * 2) / 3) + 0.08, cy + 0.28, 0.7, 0.045, { fill: g }));
      out.push(rect(x + pad + i * ((w - pad * 2) / 3) + 0.08, cy + 0.37, 0.55, 0.045, { fill: g }));
    }
    out.push(rect(x + pad, y + h - 0.24, w - pad * 2, 0.05, { fill: g }));
    out.push(rect(x + pad, y + h - 0.14, 0.8, 0.045, { fill: g }));
    return out;
  }

  if (kind === 'departments') {
    out.push(rect(x + pad, by, w - pad * 2, 0.1, { fill: gd }));
    out.push(round(x + pad, by + 0.16, w * 0.5, 0.12, 0.06, { fill: 'F4F7FC', line: 'DCE3ED', lw: 0.5 }));
    for (let i = 0; i < 6; i++) {
      const ry = by + 0.42 + i * 0.17;
      out.push(rect(x + pad, ry, w - pad * 2, 0.012, { fill: 'E7ECF4' }));
      out.push(rect(x + pad, ry + 0.05, 0.08, 0.04, { fill: 'E8A97E' }));
      out.push(rect(x + pad + 0.14, ry + 0.05, 1.0 - (i % 3) * 0.12, 0.05, { fill: g }));
      out.push(rect(x + w - pad - 0.4, ry + 0.05, 0.3, 0.04, { fill: 'E7ECF4' }));
    }
    return out;
  }

  if (kind === 'hospital') {
    out.push(round(x + pad, by, w - pad * 2, 0.34, 0.05, { fill: 'EDF2FB', line: 'D7E1F0', lw: 0.5 }));
    out.push(rect(x + pad + 0.1, by + 0.1, 1.2, 0.07, { fill: gd }));
    out.push(round(x + pad + 0.1, by + 0.22, 0.7, 0.07, 0.03, { fill: 'AEBED3' }));
    const gy = by + 0.44;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 2; j++) {
        const cx2 = x + pad + j * ((w - pad * 2) / 2 + 0.04);
        const cy2 = gy + i * 0.3;
        out.push(round(cx2, cy2, (w - pad * 2) / 2 - 0.04, 0.24, 0.04, { fill: C.white, line: 'DCE3ED', lw: 0.5 }));
        out.push(rect(cx2 + 0.07, cy2 + 0.06, 0.1, 0.1, { fill: gd }));
        out.push(rect(cx2 + 0.22, cy2 + 0.07, 0.6, 0.045, { fill: g }));
        out.push(rect(cx2 + 0.22, cy2 + 0.14, 0.42, 0.035, { fill: 'E7ECF4' }));
      }
    }
    return out;
  }

  if (kind === 'about') {
    out.push(rect(x + pad, by, w * 0.45, 0.12, { fill: gd }));
    out.push(rect(x + pad, by + 0.18, w - pad * 2, 0.04, { fill: g }));
    out.push(rect(x + pad, by + 0.26, w - pad * 2 - 0.3, 0.04, { fill: g }));
    out.push(rect(x + pad, by + 0.34, w * 0.5, 0.04, { fill: g }));
    out.push(...xbox(x + pad, by + 0.5, w - pad * 2, h * 0.28, 'C6D1E1'));
    for (let i = 0; i < 2; i++) out.push(rect(x + pad + i * ((w - pad * 2) / 2), by + 0.5 + h * 0.28 + 0.1, 0.7, 0.045, { fill: g }));
    return out;
  }

  if (kind === 'academics') {
    out.push(...xbox(x + pad, by, w * 0.46, h * 0.4, 'C6D1E1'));
    const tx = x + pad + w * 0.5;
    out.push(rect(tx, by, w * 0.3, 0.09, { fill: gd }));
    for (let i = 0; i < 3; i++) {
      out.push(rect(tx, by + 0.18 + i * 0.14, w * 0.42 - i * 0.05, 0.04, { fill: g }));
    }
    out.push(round(tx, by + 0.64, 0.5, 0.11, 0.045, { fill: 'AEBED3' }));
    for (let i = 0; i < 3; i++) {
      out.push(round(x + pad + i * ((w - pad * 2) / 3), y + h - 0.44, (w - pad * 2) / 3 - 0.07, 0.22, 0.035, { fill: 'F4F7FC', line: 'DCE3ED', lw: 0.5 }));
      out.push(rect(x + pad + i * ((w - pad * 2) / 3) + 0.06, y + h - 0.39, 0.5, 0.04, { fill: g }));
    }
    return out;
  }

  // visit / contact
  out.push(rect(x + pad, by, w * 0.36, 0.1, { fill: gd }));
  for (let i = 0; i < 3; i++) out.push(rect(x + pad, by + 0.18 + i * 0.11, w * 0.34 - i * 0.04, 0.04, { fill: g }));
  out.push(round(x + pad, by + 0.56, 0.52, 0.11, 0.045, { fill: 'AEBED3' }));
  out.push(...xbox(x + pad + w * 0.44, by, w * 0.5 - pad, h * 0.62, 'C6D1E1'));
  out.push(rect(x + pad, y + h - 0.26, w - pad * 2, 0.045, { fill: g }));
  out.push(rect(x + pad, y + h - 0.17, 1.1, 0.04, { fill: 'E7ECF4' }));
  return out;
}

const LOFI = [
  ['Homepage', 'home'],
  ['Departments', 'departments'],
  ['Hospital services', 'hospital'],
  ['About', 'about'],
  ['Academics', 'academics'],
  ['Visit / Contact', 'visit'],
];

const s10 = {
  n: 10,
  bg: C.white,
  items: [
    eyebrow(M, 0.62, '/ 09  —  Low-fidelity wireframes'),
    title(M, 0.92, 9.0, 'Structure before style', { size: 29 }),
    body(M, 1.5, 7.0, 'Six page skeletons tested as grayscale boxes — placement, order and density only, with no colour or type decisions yet.', { size: 9.5, h: 0.42 }),

    ...LOFI.flatMap(([label, kind], i) => {
      const w = (CW - 2 * 0.2) / 3;
      const x = M + (i % 3) * (w + 0.2);
      const y = 2.28 + Math.floor(i / 3) * 2.26;
      const h = 2.0;
      return [
        round(x, y, w, h, 0.06, { fill: C.white, line: 'D7DFEA', lw: 0.6 }),
        rect(x, y, w, 0.1, { fill: 'EDF1F7' }),
        ...wireBody(kind, x, y + 0.1, w, h - 0.1),
        text(x, y + h + 0.08, w - 0.5, 0.2, label, { size: 7.6, font: F.head, bold: true, color: C.navy }),
        text(x + w - 0.42, y + h + 0.08, 0.42, 0.2, '0' + (i + 1), { size: 6.4, font: F.body, bold: true, color: C.mutedLight, align: 'right' }),
      ];
    }),

    ...pageChrome(10, 21),
  ],
};

// =================================================== 11 mid-fidelity wireframes

function midBody(kind, x, y, w, h) {
  const out = [];
  const pad = 0.11;
  const iw = w - pad * 2;
  const ln = (lx, ly, lw, lh = 0.035, c = 'CBD8EA') => rect(lx, ly, lw, lh, { fill: c });

  // shared header: wordmark + nav + CTA
  out.push(rect(x + pad, y + 0.08, 0.34, 0.1, { fill: C.navy }));
  for (let i = 0; i < 4; i++) out.push(ln(x + w - pad - 1.15 + i * 0.215, y + 0.11, 0.15, 0.035, 'B9C9DF'));
  out.push(round(x + w - pad - 0.44, y + 0.06, 0.44, 0.13, 0.06, { fill: C.blue }));
  out.push(rect(x + pad, y + 0.24, iw, 0.01, { fill: 'E1E8F3' }));

  // shared footer: three link columns
  const fy = y + h - 0.34;
  out.push(rect(x + pad, fy, iw, 0.01, { fill: 'E1E8F3' }));
  for (let i = 0; i < 3; i++) {
    out.push(ln(x + pad + i * (iw / 3), fy + 0.09, 0.36, 0.04, 'C3D5EE'));
    out.push(ln(x + pad + i * (iw / 3), fy + 0.17, 0.28, 0.03, 'DCE6F3'));
  }

  const by = y + 0.32;

  if (kind === 'home') {
    out.push(round(x + pad, by, iw, h * 0.36, 0.05, { fill: C.navy }));
    out.push(ln(x + pad + 0.1, by + 0.1, 1.1, 0.05, '7F9BC6'));
    out.push(ln(x + pad + 0.1, by + 0.2, 1.6, 0.06, 'FFFFFF'));
    out.push(ln(x + pad + 0.1, by + 0.3, 0.95, 0.04, '6E8CB9'));
    out.push(round(x + pad + 0.1, by + h * 0.36 - 0.22, 0.58, 0.14, 0.065, { fill: C.orange }));
    out.push(round(x + pad + 0.76, by + h * 0.36 - 0.22, 0.52, 0.14, 0.065, { fill: '00000000', line: '6E8CB9', lw: 0.6 }));
    const cy = by + h * 0.36 + 0.1;
    const ch = h * 0.28;
    for (let i = 0; i < 3; i++) {
      const cw = iw / 3 - 0.07;
      const cx2 = x + pad + i * (iw / 3);
      out.push(round(cx2, cy, cw, ch, 0.04, { fill: C.light }));
      out.push(round(cx2 + 0.08, cy + 0.08, 0.15, 0.15, 0.035, { fill: C.white }));
      out.push(ln(cx2 + 0.08, cy + ch - 0.2, cw - 0.16, 0.045, '9FBBE2'));
      out.push(ln(cx2 + 0.08, cy + ch - 0.12, cw - 0.3, 0.035, 'C3D5EE'));
    }
    // stat strip
    const sy = cy + ch + 0.12;
    out.push(ln(x + pad, sy, 0.5, 0.07, '8FAAD1'));
    out.push(ln(x + pad + iw / 3, sy, 0.5, 0.07, '8FAAD1'));
    out.push(ln(x + pad + (iw / 3) * 2, sy, 0.5, 0.07, '8FAAD1'));
    out.push(ln(x + pad, sy + 0.1, 0.8, 0.03, 'DCE6F3'));
    out.push(ln(x + pad + iw / 3, sy + 0.1, 0.8, 0.03, 'DCE6F3'));
    out.push(ln(x + pad + (iw / 3) * 2, sy + 0.1, 0.8, 0.03, 'DCE6F3'));
    return out;
  }

  if (kind === 'hospital') {
    out.push(ln(x + pad, by, w * 0.4, 0.07, '9FBBE2'));
    out.push(ln(x + pad, by + 0.11, w * 0.55, 0.04, 'CBD8EA'));
    const gy = by + 0.28;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 2; j++) {
        const bx = x + pad + j * (iw / 2 + 0.04);
        const byy = gy + i * 0.42;
        out.push(round(bx, byy, iw / 2 - 0.04, 0.34, 0.04, { fill: C.white, line: 'D3DFEF', lw: 0.5 }));
        out.push(round(bx + 0.07, byy + 0.07, 0.14, 0.14, 0.035, { fill: C.light }));
        out.push(ln(bx + 0.26, byy + 0.08, 0.72, 0.045, '8FAAD1'));
        out.push(ln(bx + 0.26, byy + 0.17, 0.5, 0.03, 'CBD8EA'));
        out.push(ln(bx + 0.26, byy + 0.24, 0.62, 0.03, 'E1E8F3'));
      }
    }
    // prompt band filling the lower third of the page skeleton
    const qy = gy + 3 * 0.42 + 0.08;
    out.push(round(x + pad, qy, iw, 0.6, 0.04, { fill: C.navy }));
    out.push(ln(x + pad + 0.12, qy + 0.14, 1.35, 0.05, '7F9BC6'));
    out.push(ln(x + pad + 0.12, qy + 0.27, 2.0, 0.035, '5C7BA8'));
    out.push(round(x + w - pad - 0.7, qy + 0.2, 0.6, 0.16, 0.08, { fill: C.orange }));
    return out;
  }

  // departments
  out.push(ln(x + pad, by, w * 0.36, 0.08, '9FBBE2'));
  out.push(ln(x + pad, by + 0.12, w * 0.5, 0.04, 'CBD8EA'));
  out.push(round(x + pad, by + 0.26, w * 0.46, 0.12, 0.06, { fill: C.white, line: 'C9D8EC', lw: 0.6 }));
  out.push(ellipse(x + pad + 0.07, by + 0.305, 0.045, 0.045, { fill: '9FBBE2' }));
  for (let i = 0; i < 8; i++) {
    const ry = by + 0.48 + i * 0.19;
    out.push(rect(x + pad, ry, iw, 0.008, { fill: 'E1E8F3' }));
    out.push(ln(x + pad, ry + 0.05, 0.05, 0.04, 'F0B48C'));
    out.push(ln(x + pad + 0.1, ry + 0.055, 0.9 - (i % 3) * 0.1, 0.035, 'C3D5EE'));
    out.push(ln(x + w - pad - 0.3, ry + 0.055, 0.22, 0.03, 'DCE6F3'));
  }
  return out;
}

const MID = [
  ['Homepage', 'home', 'Task-first hero, OPD as the primary button, three service shortcuts.'],
  ['Hospital services', 'hospital', 'Six service cards above the fold; emergency pinned first.'],
  ['Departments', 'departments', 'Search field plus a single scannable directory.'],
];

const s11 = {
  n: 11,
  bg: C.gray,
  items: [
    eyebrow(M, 0.62, '/ 10  —  Mid-fidelity wireframes'),
    title(M, 0.92, 9.6, 'Adding hierarchy, not decoration', { size: 29 }),
    body(M, 1.5, 7.2, 'The same three layouts with real type scale, spacing rhythm and component shapes — still unresolved colour and imagery.', { size: 9.5, h: 0.42 }),

    ...MID.flatMap(([label, kind, note], i) => {
      const w = (CW - 2 * 0.22) / 3;
      const x = M + i * (w + 0.22);
      const y = 2.24;
      const h = 2.98;
      return [
        round(x, y, w, h, 0.07, { fill: C.white, line: 'D7DFEA', lw: 0.6 }),
        rect(x, y, w, 0.11, { fill: 'EDF1F7' }),
        ...midBody(kind, x, y + 0.06, w, h - 0.06),
        text(x, y + h + 0.14, w - 0.4, 0.22, label, { size: 9.4, font: F.head, bold: true, color: C.navy }),
        text(x, y + h + 0.4, w - 0.16, 0.44, note, { size: 7.2, font: F.body, color: C.muted, lineSpacing: 1.4 }),
      ];
    }),

    rect(M, 6.16, CW, 0.012, { fill: C.line }),
    ...[
      ['Type scale', 'Display 44 / H2 28 / Body 16 / Caption 12'],
      ['Spacing', '8-point grid, 24–40pt section rhythm'],
      ['Components', 'Buttons, fields, cards and nav defined once'],
    ].flatMap(([t, d], i) => {
      const x = M + i * 3.94;
      return [
        mono(x, 6.32, 3.4, t, { size: 6.4, color: C.orange }),
        text(x, 6.52, 3.5, 0.3, d, { size: 8, font: F.body, color: C.navy, lineSpacing: 1.3 }),
      ];
    }),

    ...pageChrome(11, 21),
  ],
};

// ==================================================== 12 high-fidelity design

const HF = [
  ['layers', 'Task-first hero', 'One sentence of intent, one primary action.'],
  ['calendar', 'Online OPD in reach', 'A persistent booking button in the header.'],
  ['med', 'Patient services', 'Emergency, OPD and support surfaced as tiles.'],
  ['grid', 'Department grid', 'Specialities scannable from the first screen.'],
];

const s12 = {
  n: 12,
  dark: true,
  bg: C.navy,
  items: [
    rect(0, 0, W, H, { fill: C.navy }),
    ellipse(11.4, -1.6, 5.2, 5.2, { fill: '0E2A54' }),

    eyebrow(M, 0.62, '/ 11  —  High-fidelity UI design', { color: C.orange }),
    title(M, 0.94, 7.6, 'The redesigned homepage', { size: 30, color: C.white }),
    body(M, 1.56, 4.6, 'Concept build, rendered live in the browser — not a flat mockup.', { size: 9.5, color: '9FB4D4', h: 0.42 }),

    ...browser(0.75, 2.16, 8.05, 4.55, IMG.heroWide, {
      url: 'aiims-guwahati.vercel.app',
      dots: ['E4675C', 'E8B44A', '63C36B'],
      barFill: '16305C',
      line: '1F3E6D',
    }),

    ...HF.flatMap(([ic, t, d], i) => {
      const y = 2.2 + i * 1.02;
      return [
        round(9.16, y, 0.36, 0.36, 0.09, { fill: '122E58' }),
        ...icon(ic, 9.25, y + 0.09, 0.18, '7FA6E8'),
        text(9.68, y - 0.02, 2.9, 0.24, t, { size: 9.4, font: F.head, bold: true, color: C.white }),
        text(9.68, y + 0.24, 2.86, 0.44, d, { size: 7.6, font: F.body, color: '9FB4D4', lineSpacing: 1.4 }),
      ];
    }),

    line(9.16, 6.32, 12.58, 6.32, { color: '1F3E6D', width: 0.01 }),
    mono(9.16, 6.44, 2.4, 'Palette in use', { size: 6.2, color: '7FA6E8' }),
    ...[C.navy, C.blue, C.light, C.orange, C.green].flatMap((c, i) => (
      round(10.94 + i * 0.34, 6.42, 0.26, 0.26, 0.06, { fill: c, line: c === C.navy ? '33507C' : undefined, lw: 0.6 })
    )),

    ...pageChrome(12, 21, { dark: true }),
  ],
};

// ========================================================= 13 key screens grid

const SCREENS = [
  ['Homepage', IMG.heroWide],
  ['About / Institute', IMG.institute],
  ['Departments', IMG.departments],
  ['Hospital services', IMG.hospital],
  ['Academics', IMG.academics],
  ['Visit / Contact', IMG.visit],
];

const s13 = {
  n: 13,
  bg: C.white,
  items: [
    eyebrow(M, 0.62, '/ 12  —  Key screens'),
    title(M, 0.92, 9.0, 'Six screens, one visual language', { size: 29 }),
    body(M, 1.5, 7.6, 'Captured from the live concept build at desktop width.', { size: 9.5, h: 0.3 }),

    ...SCREENS.flatMap(([label, src], i) => {
      const w = (CW - 2 * 0.22) / 3;
      const x = M + (i % 3) * (w + 0.22);
      const y = 2.06 + Math.floor(i / 3) * 2.4;
      const h = 2.0;
      return [
        ...browser(x, y, w, h, src, { url: 'aiims-guwahati.vercel.app', barH: 0.19 }),
        text(x, y + h + 0.1, w - 0.4, 0.2, label, { size: 7.8, font: F.head, bold: true, color: C.navy }),
        text(x + w - 0.36, y + h + 0.1, 0.36, 0.2, String(i + 1).padStart(2, '0'), { size: 6.2, font: F.body, bold: true, color: C.mutedLight, align: 'right' }),
      ];
    }),

    ...pageChrome(13, 21),
  ],
};

module.exports = [s08, s09, s10, s11, s12, s13];
