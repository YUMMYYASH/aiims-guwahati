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
  g3: ROOT + 'assets/gallery/g3-web.jpg',
  g6: ROOT + 'assets/gallery/g6-web.jpg',
  g9: ROOT + 'assets/gallery/g9-web.jpg',
  logoLight: ROOT + 'assets/img/aiims-logo-light.png',
  logo: ROOT + 'assets/img/aiims-logo.png',
  hero: SH + 'desktop-hero.png',
  institute: SH + 'desktop-institute.png',
  academics: SH + 'desktop-academics.png',
  departments: SH + 'desktop-departments.png',
  hospital: SH + 'desktop-hospital.png',
  gallery: SH + 'desktop-gallery.png',
  visit: SH + 'desktop-visit.png',
  footer: SH + 'desktop-footer.png',
  leadership: SH + 'desktop-leadership.png',
  welcome: SH + 'desktop-welcome.png',
  tablet: SH + 'tablet-hero.png',
  mobile: SH + 'mobile-hero.png',
  mobileMenu: SH + 'mobile-menu.png',
  mobileHospital: SH + 'mobile-hospital.png',
  mobileVisit: SH + 'mobile-visit.png',
};

// placeholder box with crossed diagonal — the classic wireframe marker
function xbox(x, y, w, h, color = 'CBD5E3') {
  return [
    rect(x, y, w, h, { fill: 'E3E9F2', line: color, lw: 0.5 }),
    line(x, y, x + w, y + h, { color, width: 0.006 }),
    line(x + w, y, x, y + h, { color, width: 0.006 }),
  ];
}

function pill(x, y, w, h, str, o = {}) {
  return [
    round(x, y, w, h, h / 2, { fill: o.fill ?? C.light, line: o.line, lw: o.lw ?? 0.5 }),
    text(x, y, w, h, str, {
      size: o.size ?? 6.5, font: F.body, bold: o.bold ?? true,
      color: o.color ?? C.blue, align: 'center', valign: 'middle',
      spacing: o.spacing ?? 0.8, caps: o.caps ?? true,
    }),
  ];
}

// ------------------------------------------------------------------ 01 cover

const s01 = {
  n: 1, dark: true,
  items: [
    image(0, 0, W, H, IMG.campus),
    rect(0, 0, W, H, { fill: C.navyDeep, transparency: 62 }),
    rect(0, 0, W, H, { fill: C.navy, transparency: 22 }),

    image(0.8, 0.6, 1.06, 0.468, IMG.logoLight),

    eyebrow(0.82, 1.66, '/ UX / UI CASE STUDY  —  2026', { color: C.orange, size: 8.5, spacing: 2.2 }),
    line(0.82, 1.98, 3.05, 1.98, { color: C.orange, width: 0.018 }),

    text(0.78, 2.16, 6.4, 1.95, 'AIIMS\nGUWAHATI', {
      size: 54, font: F.head, bold: true, color: C.white, lineSpacing: 0.9, valign: 'top',
    }),
    text(0.82, 4.14, 5.4, 0.4, 'Website Redesign', {
      size: 20, font: F.head, bold: false, color: 'B6CDF3', valign: 'middle',
    }),
    body(0.82, 4.66, 4.7, 'A user-centric, accessible and modern digital experience for a leading healthcare institute.', {
      size: 10.5, color: 'C4D2E6', lineSpacing: 1.5, h: 0.85,
    }),

    ...pill(0.82, 5.94, 1.62, 0.3, 'Concept Redesign', { fill: C.orange, color: C.white }),
    ...pill(2.54, 5.94, 1.32, 0.3, 'Unofficial', { fill: '00000000', line: '4A628C', color: 'C3D2E6', lw: 0.6 }),
    ...pill(3.96, 5.94, 0.9, 0.3, '2026', { fill: '00000000', line: '4A628C', color: 'C3D2E6', lw: 0.6 }),

    mono(6.98, 3.1, 5.7, 'Home  —  desktop 1440 px', { color: '93A7C4', size: 6.4 }),

    // stacked mockups bleeding off the right edge
    round(7.14, 3.56, 6.2, 3.34, 0.12, { fill: C.white, transparency: 8 }),
    ...browser(6.94, 3.42, 6.2, 3.3, IMG.hero, { url: 'aiims-guwahati.vercel.app', dots: ['E4675C', 'E8B44A', '63C36B'] }),

    ...pageChrome(1, 21, { dark: true }),
  ],
};

// --------------------------------------------------------- 02 project overview

function infoCard(x, y, w, h, label, value, o = {}) {
  return [
    card(x, y, w, h, { fill: C.white, line: C.line }),
    rect(x, y + 0.16, 0.03, h - 0.32, { fill: o.accent ?? C.blue }),
    mono(x + 0.2, y + 0.16, w - 0.34, label, { size: 6.4, color: C.mutedLight, spacing: 1.3 }),
    text(x + 0.2, y + 0.4, w - 0.34, h - 0.52, value, {
      size: o.size ?? 11.5, font: F.head, bold: true, color: C.navy, lineSpacing: 1.12, valign: 'top',
    }),
  ];
}

const s02 = {
  n: 2,
  bg: C.white,
  items: [
    eyebrow(M, 0.62, '/ 01  —  Project overview'),
    title(M, 0.92, 6.2, 'Project at a glance', { size: 30 }),
    body(M, 1.5, 4.95, 'A self-directed concept study that rethinks how the institute presents itself online — reorganising content around what people actually come to do.', { size: 10, h: 0.7 }),

    ...infoCard(M, 2.34, 2.42, 1.04, 'Project type', 'Website Redesign'),
    ...infoCard(3.33, 2.34, 2.42, 1.04, 'Role', 'UX / UI Design'),
    ...infoCard(M, 3.52, 2.42, 1.04, 'Scope', 'Website Experience'),
    ...infoCard(3.33, 3.52, 2.42, 1.04, 'Tools', 'Figma · Photoshop\nIllustrator', { size: 10.5 }),

    card(M, 4.7, 5.0, 1.42, { fill: C.gray, line: C.line }),
    mono(M + 0.22, 4.86, 4.5, 'Project focus', { size: 6.4, color: C.mutedLight, spacing: 1.3 }),
    text(M + 0.22, 5.1, 4.55, 0.5, 'Information architecture, UX structure, UI design and responsive behaviour.', {
      size: 9.5, font: F.body, color: C.navy, lineSpacing: 1.35,
    }),
    ...pill(M + 0.22, 5.68, 1.0, 0.26, 'IA', { fill: C.white, line: C.line, color: C.blue }),
    ...pill(M + 1.32, 5.68, 1.0, 0.26, 'UX', { fill: C.white, line: C.line, color: C.blue }),
    ...pill(M + 2.42, 5.68, 1.0, 0.26, 'UI', { fill: C.white, line: C.line, color: C.blue }),
    ...pill(M + 3.52, 5.68, 1.24, 0.26, 'Responsive', { fill: C.white, line: C.line, color: C.blue }),

    ...browser(6.18, 2.14, 6.4, 3.9, IMG.departments, { url: 'aiims-guwahati.vercel.app' }),
    mono(6.24, 6.16, 5.2, 'Departments  —  specimen page', { size: 6.4, color: C.mutedLight }),
    text(10.9, 6.1, 1.68, 0.28, 'Live concept build', { size: 7.2, font: F.body, bold: true, color: C.green, align: 'right', valign: 'middle' }),

    ...pageChrome(2, 21),
  ],
};

// ------------------------------------------------------------ 03 brief & scope

const SCOPE = [
  ['UX analysis', 'Audit of content types and user tasks.'],
  ['Information architecture', 'Six-section model, flat depth.'],
  ['Wireframes', 'Low and mid fidelity, six key pages.'],
  ['UI design', 'High-fidelity desktop and mobile.'],
  ['Design system', 'Type, colour, components, icons.'],
  ['Responsive design', '390 / 834 / 1440 breakpoints.'],
  ['Key page redesign', 'Home, departments, hospital.'],
  ['Prototype direction', 'Book OPD journey, end to end.'],
];

const s03 = {
  n: 3,
  bg: C.white,
  items: [
    rect(0, 0, 6.5, H, { fill: C.navy }),
    rect(0, 0, 0.14, H, { fill: C.orange }),

    eyebrow(0.82, 1.3, '/ 02  —  Design brief', { color: '7FA6E8' }),
    title(0.8, 1.64, 4.9, 'The Brief', { size: 32, color: C.white }),
    body(0.82, 2.34, 4.95, 'Redesign the digital experience of AIIMS Guwahati with a focus on improving information accessibility, navigation, service discovery and the overall user experience.', {
      size: 12, color: 'CFDBEE', lineSpacing: 1.55, h: 1.75,
    }),

    line(0.82, 4.42, 4.4, 4.42, { color: '25406B', width: 0.01 }),
    mono(0.82, 4.6, 4.4, 'Design challenge', { size: 6.6, color: '7FA6E8', spacing: 1.4 }),
    body(0.82, 4.86, 4.75, 'Make a large, information-dense institutional site feel calm, navigable and task-first — for patients first, then students, staff and visitors.', {
      size: 10, color: 'A9BAD4', lineSpacing: 1.5, h: 1.1,
    }),

    mono(0.82, 6.06, 4.6, 'Live concept build — aiims-guwahati.vercel.app', { size: 6.4, color: '6E88B2' }),

    text(7.05, 0.62, 5.5, 0.28, 'Scope of work', { size: 9, font: F.body, bold: true, color: C.muted, spacing: 1.4, caps: true, valign: 'middle' }),
    title(7.05, 0.94, 5.4, 'Eight stages, one system', { size: 25 }),
    line(7.05, 1.6, 12.58, 1.6, { color: C.line, width: 0.008 }),

    ...SCOPE.flatMap(([s, d], i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 7.05 + col * 2.78;
      const y = 1.86 + row * 1.16;
      return [
        text(x, y, 0.4, 0.22, String(i + 1).padStart(2, '0'), { size: 7.5, font: F.body, bold: true, color: C.orange, spacing: 0.8 }),
        text(x + 0.42, y - 0.04, 2.2, 0.3, s, { size: 10, font: F.head, bold: true, color: C.navy, lineSpacing: 1.1 }),
        text(x + 0.42, y + 0.28, 2.16, 0.3, d, { size: 7.2, font: F.body, color: C.muted, lineSpacing: 1.3 }),
        line(x, y + 0.76, x + 2.52, y + 0.76, { color: C.line, width: 0.006 }),
      ];
    }),

    line(7.05, 6.16, 12.58, 6.16, { color: C.line, width: 0.008 }),
    mono(7.05, 6.31, 5.4, 'Deliverable — a live single-page concept build plus this documentation deck', { size: 6.4, color: C.mutedLight }),

    line(6.5, 6.98, W - M, 6.98, { color: C.line, width: 0.008 }),
    line(M, 6.98, 6.5, 6.98, { color: '22406E', width: 0.008 }),
    mono(0.82, 7.06, 5, 'AIIMS GUWAHATI  ·  WEBSITE REDESIGN  ·  UX CASE STUDY', { size: 6.5, color: '6E88B2' }),
    mono(W - M - 1.2, 7.06, 1.2, '03 / 21', { size: 6.5, color: C.mutedLight, align: 'right' }),
  ],
};

// ------------------------------------------------------------------ 04 goals

const GOALS = [
  ['cross', 'Improve usability', 'Fewer steps to the things people came for.'],
  ['layers', 'Simplify navigation', 'A flat, predictable six-section structure.'],
  ['clock', 'Surface OPD & emergency', 'Critical services reachable from the first screen.'],
  ['grid', 'Organise information', 'Content grouped by task, not internal chart.'],
  ['eye', 'Improve accessibility', 'Contrast, focus states and clear semantics.'],
  ['mobile', 'Responsive experience', 'One design that holds from 390 to 1440px.'],
  ['palette', 'Visual consistency', 'Shared type, colour and component rules.'],
];

const s04 = {
  n: 4,
  bg: C.gray,
  items: [
    eyebrow(M, 0.62, '/ 03  —  Design goals'),
    title(M, 0.92, 10.6, 'Seven goals that shaped the system', { size: 29 }),
    body(M, 1.52, 7.2, 'Every layout decision in this deck traces back to one of these seven goals.', { size: 9.5, h: 0.3 }),

    ...GOALS.flatMap(([ic, t, d], i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const w = (CW - 3 * 0.17) / 4;
      const x = M + col * (w + 0.17);
      const y = 2.26 + row * 2.12;
      const h = 1.94;
      return [
        card(x, y, w, h, { fill: C.white, line: C.line }),
        ...numChip(x + 0.2, y + 0.2, String(i + 1).padStart(2, '0'), { size: 0.3, fontSize: 7.5, fill: C.light, color: C.blue }),
        round(x + w - 0.84, y + 0.16, 0.64, 0.64, 0.17, { fill: C.light }),
        ...icon(ic, x + w - 0.69, y + 0.31, 0.34, C.blue),
        text(x + 0.2, y + 0.74, w - 1.06, 0.6, t, { size: 10.5, font: F.head, bold: true, color: C.navy, lineSpacing: 1.1 }),
        text(x + 0.2, y + 1.34, w - 0.38, 0.5, d, { size: 8, font: F.body, color: C.muted, lineSpacing: 1.4 }),
      ];
    }),

    // 8th cell: a principle note instead of padding out the grid with filler
    ...(() => {
      const w = (CW - 3 * 0.17) / 4;
      const x = M + 3 * (w + 0.17);
      const y = 2.26 + 2.12;
      const h = 1.94;
      return [
        round(x, y, w, h, 0.09, { fill: C.navy }),
        rect(x + 0.2, y + 0.26, 0.5, 0.03, { fill: C.orange }),
        mono(x + 0.2, y + 0.46, w - 0.4, 'Design principle', { size: 6.4, color: '8FB0E0' }),
        text(x + 0.2, y + 0.72, w - 0.4, h - 0.92, 'Every card on this page states an intention for the redesign — not a measured result.', {
          size: 9, font: F.body, color: 'D6E2F5', lineSpacing: 1.45,
        }),
      ];
    })(),

    ...pageChrome(4, 21),
  ],
};

// ------------------------------------------------------------- 05 user groups

const GROUPS = [
  ['Patients & Attendants', 'people', 'Book OPD, find emergency, reach patient services.', ['OPD', 'Patient services', 'Emergency']],
  ['Students', 'cap', 'Programme details, academic calendar, faculty.', ['MBBS', 'PG', 'PhD']],
  ['Medical Professionals', 'med', 'Departments, faculty listing, referral routes.', ['Faculty', 'Staff', 'Departments']],
  ['Visitors', 'pin', 'Campus directions, events and gallery.', ['Campus', 'Events', 'Gallery']],
  ['Other Users', 'file', 'Research output, recruitment, media contact.', ['Researchers', 'Jobs', 'Media']],
];

const s05 = {
  n: 5,
  bg: C.white,
  items: [
    eyebrow(M, 0.62, '/ 04  —  Primary user groups'),
    title(M, 0.92, 9.6, 'Five audiences, one entry point', { size: 30 }),
    body(M, 1.5, 8.2, 'The homepage has to serve a patient looking for an appointment and a researcher looking for a document — without either feeling lost.', { size: 10, h: 0.42 }),

    ...GROUPS.flatMap(([name, ic, need, chips], i) => {
      const w = (CW - 4 * 0.16) / 5;
      const x = M + i * (w + 0.16);
      const y = 2.16;
      const h = 3.66;
      return [
        card(x, y, w, h, { fill: C.white, line: C.line }),
        round(x + 0.1, y + 0.1, w - 0.2, 1.02, 0.07, { fill: i === 0 ? C.navy : C.light }),
        ...icon(ic, x + w / 2 - 0.26, y + 0.32, 0.52, i === 0 ? 'FFFFFF' : C.blue),
        text(x + 0.18, y + 1.22, w - 0.34, 0.5, name, { size: 9.6, font: F.head, bold: true, color: C.navy, lineSpacing: 1.08 }),
        text(x + 0.18, y + 1.7, w - 0.32, 0.6, need, { size: 7, font: F.body, color: C.muted, lineSpacing: 1.4 }),
        line(x + 0.18, y + 2.42, x + w - 0.18, y + 2.42, { color: C.line, width: 0.006 }),
        ...chips.flatMap((c, j) => pill(x + 0.18, y + 2.58 + j * 0.34, Math.min(w - 0.36, 0.3 + c.length * 0.052), 0.23, c, { fill: C.light, color: C.blue, size: 5.6 })),
      ];
    }),

    line(M, 6.12, W - M, 6.12, { color: C.line, width: 0.008 }),
    text(M, 6.28, 6.2, 0.4, 'Patients are the primary audience; every other group is served by the same six sections.', {
      size: 8.5, font: F.body, color: C.muted, lineSpacing: 1.4,
    }),
    text(W - M - 3.9, 6.34, 3.9, 0.26, 'Priority order — not a ranked statistic', { size: 6.6, font: F.body, bold: true, color: C.orange, align: 'right', valign: 'middle', spacing: 1.1, caps: true }),

    ...pageChrome(5, 21),
  ],
};

// -------------------------------------------------- 06 information architecture

const IA = [
  ['About', ['Institute', 'Leadership', 'Milestones', 'Campus']],
  ['Academics', ['MBBS', 'PG (MD/MS)', 'PhD', 'Faculty']],
  ['Departments', ['Directory', 'Specialities', 'Research']],
  ['Hospital', ['Online OPD', 'Patient services', 'Emergency', 'Telemedicine']],
  ['Gallery', ['Photos', 'Videos', 'Events']],
  ['Visit / Contact', ['Location', 'Contact', 'Directions']],
];

const IA_PURPOSE = ['Who we are', 'What we teach', 'Who we treat', 'How to get care', 'What it looks like', 'How to find us'];

const s06 = {
  n: 6,
  bg: C.gray,
  items: [
    eyebrow(M, 0.62, '/ 05  —  Information architecture'),
    title(M, 0.92, 7.6, 'Six sections, one clear hierarchy', { size: 30 }),
    body(8.9, 0.96, 3.68, 'Grouped by what a visitor is trying to do — not by the institute\u2019s internal reporting lines.', { size: 8.8, h: 0.62, lineSpacing: 1.35 }),

    round(W / 2 - 1.06, 1.82, 2.12, 0.48, 0.09, { fill: C.navy }),
    text(W / 2 - 1.06, 1.82, 2.12, 0.48, 'Homepage', { size: 10, font: F.head, bold: true, color: C.white, align: 'center', valign: 'middle' }),

    line(W / 2, 2.3, W / 2, 2.56, { color: 'BAC8DB', width: 0.011 }),
    line(M + 0.98, 2.56, W - M - 0.98, 2.56, { color: 'BAC8DB', width: 0.011 }),

    ...IA.flatMap(([name, kids], i) => {      const colW = CW / 6;
      const cx = M + colW * i + colW / 2;
      const bw = 1.62;
      const bx = cx - bw / 2;
      const by = 2.72;
      return [
        line(cx, 2.56, cx, by, { color: 'BAC8DB', width: 0.011 }),
        round(bx, by, bw, 0.4, 0.07, { fill: C.blue }),
        text(bx, by, bw, 0.4, name, { size: 8.2, font: F.head, bold: true, color: C.white, align: 'center', valign: 'middle' }),
        line(cx, by + 0.4, cx, by + 0.4 + 0.22 + kids.length * 0.48 - 0.12, { color: 'BAC8DB', width: 0.011 }),
        ...kids.flatMap((k, j) => [
          round(bx, by + 0.62 + j * 0.48, bw, 0.34, 0.05, { fill: C.white, line: 'D3DDEB' }),
          text(bx, by + 0.62 + j * 0.48, bw, 0.34, k, { size: 6.8, font: F.body, color: C.navySoft, align: 'center', valign: 'middle' }),
        ]),
        text(bx, 5.16, bw, 0.18, IA_PURPOSE[i], { size: 5.8, font: F.body, italic: true, color: C.mutedLight, align: 'center' }),
      ];
    }),

    // rules that keep the tree shallow and unambiguous
    mono(M, 5.38, CW, 'Rules — depth 2 maximum  ·  one job per section  ·  no duplicate entry points', { size: 6, color: C.mutedLight, align: 'center' }),

    // summary strip
    rect(M, 5.72, CW, 0.012, { fill: C.line }),
    ...[
      ['6', 'primary sections'],
      ['1', 'directory for all departments'],
      ['2', 'taps from home to online OPD'],
    ].flatMap(([n, l], i) => {
      const x = M + i * 3.94;
      return [
        text(x, 5.92, 0.9, 0.46, n, { size: 24, font: F.head, bold: true, color: C.navy }),
        text(x + 1.0, 6.0, 2.4, 0.36, l, { size: 8.2, font: F.body, color: C.muted, lineSpacing: 1.3, valign: 'middle' }),
      ];
    }),
    text(8.9, 1.62, 3.68, 0.26, 'Proposed structure', { size: 6.6, font: F.body, bold: true, color: C.orange, align: 'left', valign: 'middle', spacing: 1.2, caps: true }),

    ...pageChrome(6, 21),
  ],
};

// ---------------------------------------------------------------- 07 user flow

const FLOW = [
  ['Homepage', 'home', 'Hero + service tiles'],
  ['Hospital services', 'grid', 'Six cards, OPD first'],
  ['Online OPD', 'calendar', 'One action per screen'],
  ['Select department', 'layers', 'Search or browse'],
  ['Date & time', 'clock', 'Available slots only'],
  ['Patient details', 'file', 'Inline validation'],
  ['Confirmation', 'check', 'Reference number'],
];

const NOTES = [
  ['Entry point', 'Every route to booking passes through Hospital services — not a buried dropdown.'],
  ['Decision point', 'Department choice is searchable; the 36-item list filters by speciality.'],
  ['Outcome', 'One confirmation screen repeats date, department and the enquiry number.'],
];

const s07 = {
  n: 7,
  bg: C.white,
  items: [
    eyebrow(M, 0.62, '/ 06  —  User flow'),
    title(M, 0.92, 7.2, 'Booking an appointment', { size: 30 }),
    body(M, 1.5, 6.2, 'The highest-intent journey on the site — reduced to seven steps with one primary action per screen.', { size: 10, h: 0.5 }),

    ...pill(10.62, 0.94, 1.96, 0.3, 'Proposed flow', { fill: C.orangeTint, color: 'B84A00', size: 6.6 }),

    line(M + 0.24, 3.1, W - M - 0.24, 3.1, { color: C.line, width: 0.012 }),

    ...FLOW.flatMap(([label, ic, detail], i) => {
      const step = (CW - 0.5) / 6;
      const cx = M + 0.25 + step * i;
      const cy = 3.1;
      const items = [
        ellipse(cx - 0.33, cy - 0.33, 0.66, 0.66, { fill: C.white, line: i === 2 ? C.orange : C.blue, lw: i === 2 ? 1.7 : 1.1 }),
        ...icon(ic, cx - 0.135, cy - 0.135, 0.27, i === 2 ? C.orange : C.blue),
        text(cx - 0.85, cy - 0.62, 1.7, 0.2, String(i + 1).padStart(2, '0'), { size: 6.5, font: F.body, bold: true, color: C.mutedLight, align: 'center', valign: 'middle', spacing: 1 }),
        text(cx - 0.85, cy + 0.46, 1.7, 0.5, label, { size: 8, font: F.head, bold: true, color: C.navy, align: 'center', lineSpacing: 1.15 }),
        text(cx - 0.85, cy + 0.9, 1.7, 0.22, detail, { size: 5.9, font: F.body, color: C.mutedLight, align: 'center', lineSpacing: 1.2 }),
      ];
      if (i < FLOW.length - 1) items.push(...arrow(cx + 0.41, cy, cx + step - 0.41, cy, { color: 'B9C7DA', width: 0.012, head: 0.065 }));
      return items;
    }),

    ...NOTES.flatMap(([t, d], i) => {
      const w = (CW - 2 * 0.2) / 3;
      const x = M + i * (w + 0.2);
      return [
        card(x, 4.32, w, 1.54, { fill: C.gray, line: 'E4EAF4' }),
        mono(x + 0.22, 4.5, w - 0.4, t, { size: 6.6, color: C.orange }),
        text(x + 0.22, 4.78, w - 0.44, 0.94, d, { size: 9, font: F.body, color: C.navy, lineSpacing: 1.5 }),
      ];
    }),

    mono(M, 6.16, 6.6, 'Not verified against the institute\u2019s live booking system', { size: 6.4, color: C.mutedLight }),

    ...pageChrome(7, 21),
  ],
};

module.exports = [s01, s02, s03, s04, s05, s06, s07];
