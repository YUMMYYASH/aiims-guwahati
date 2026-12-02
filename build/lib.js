// deck/lib.js — shared design tokens, primitives and component helpers.
// Everything is expressed in inches on a 13.333 x 7.5 slide.

const W = 13.333;
const H = 7.5;

const C = {
  navy: '081637',
  navyDeep: '040C22',
  navySoft: '102A54',
  blue: '0B5ED7',
  blueDeep: '0847A6',
  blueTint: 'D7E5FA',
  light: 'EBF2FF',
  white: 'FFFFFF',
  green: '16A34A',
  greenTint: 'E4F6EB',
  orange: 'FF6900',
  orangeTint: 'FFEADD',
  gray: 'F4F7FC',
  grayDeep: 'E8EEF7',
  ink: '0C1220',
  muted: '5C6C87',
  mutedLight: '8494AC',
  line: 'DBE4F1',
  cream: 'F7F5F0',
};

const F = {
  head: 'Poppins',
  body: 'Inter',
};

const M = 0.75;                 // page margin
const CW = W - M * 2;           // content width
const BASE = 7.5;               // slide height

// ---------- primitives ----------

function rect(x, y, w, h, o = {}) {
  return { t: 'rect', x, y, w, h, fill: o.fill ?? C.white, line: o.line, lw: o.lw ?? 1, radius: o.radius ?? 0, dash: o.dash, transparency: o.transparency, shadow: o.shadow, rotate: o.rotate ?? 0 };
}

function round(x, y, w, h, r, o = {}) {
  return { t: 'rect', x, y, w, h, fill: o.fill ?? C.white, line: o.line, lw: o.lw ?? 1, radius: r, dash: o.dash, transparency: o.transparency, shadow: o.shadow, rotate: o.rotate ?? 0 };
}

function ellipse(x, y, w, h, o = {}) {
  return { t: 'ellipse', x, y, w, h, fill: o.fill, line: o.line, lw: o.lw ?? 1, transparency: o.transparency };
}

// A line expressed as a rotated thin rectangle so it renders identically in
// PowerPoint and in the HTML/PDF renderer.
function line(x1, y1, x2, y2, o = {}) {
  const color = o.color ?? C.line;
  const width = o.width ?? 0.01;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx) * 180 / Math.PI;
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2;
  return {
    t: 'rect',
    x: cx - len / 2,
    y: cy - width / 2,
    w: len,
    h: width,
    fill: color,
    rotate: angle,
    transparency: o.transparency,
    dash: o.dash,
  };
}

function triangle(x, y, w, h, o = {}) {
  return { t: 'triangle', x, y, w, h, fill: o.fill ?? C.navy, rotate: o.rotate ?? 0, transparency: o.transparency };
}

function arrow(x1, y1, x2, y2, o = {}) {
  const color = o.color ?? C.mutedLight;
  const width = o.width ?? 0.014;
  const head = o.head ?? 0.085;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  // stop the shaft short so the head is not doubled
  const sx = x2 - Math.cos(ang) * head * 0.9;
  const sy = y2 - Math.sin(ang) * head * 0.9;
  return [
    line(x1, y1, sx, sy, { color, width }),
    triangle(x2 - head, y2 - head, head * 2, head * 2, { fill: color, rotate: (ang * 180 / Math.PI) + 90 }),
  ];
}

function text(x, y, w, h, str, o = {}) {
  return {
    t: 'text',
    x, y, w, h,
    text: str,
    size: o.size ?? 11,
    font: o.font ?? F.body,
    color: o.color ?? C.ink,
    bold: o.bold ?? false,
    italic: o.italic ?? false,
    align: o.align ?? 'left',
    valign: o.valign ?? 'top',
    spacing: o.spacing ?? 0,
    lineSpacing: o.lineSpacing ?? 1.2,
    caps: o.caps ?? false,
    transparency: o.transparency,
  };
}

function image(x, y, w, h, src, o = {}) {
  return { t: 'image', x, y, w, h, src, fit: o.fit ?? 'cover', radius: o.radius ?? 0, transparency: o.transparency };
}

// ---------- text helpers ----------

// Small monospaced-feeling eyebrow label, e.g. "/ 03  DESIGN GOALS"
function eyebrow(x, y, str, o = {}) {
  const color = o.color ?? C.orange;
  return text(x, y, o.w ?? 8, 0.24, str, {
    size: o.size ?? 8,
    font: F.body,
    bold: true,
    color,
    spacing: o.spacing ?? 1.6,
    caps: true,
    valign: 'middle',
  });
}

// Section title with tight leading.
function title(x, y, w, str, o = {}) {
  return text(x, y, w, o.h ?? 0.9, str, {
    size: o.size ?? 34,
    font: F.head,
    bold: o.bold ?? true,
    color: o.color ?? C.navy,
    lineSpacing: o.lineSpacing ?? 0.98,
    valign: 'top',
  });
}

function body(x, y, w, str, o = {}) {
  return text(x, y, w, o.h ?? 0.9, str, {
    size: o.size ?? 10.5,
    font: F.body,
    color: o.color ?? C.muted,
    lineSpacing: o.lineSpacing ?? 1.45,
    valign: 'top',
  });
}

function mono(x, y, w, str, o = {}) {
  return text(x, y, w, o.h ?? 0.2, str, {
    size: o.size ?? 7.5,
    font: F.body,
    bold: o.bold ?? true,
    color: o.color ?? C.mutedLight,
    spacing: o.spacing ?? 1.2,
    caps: true,
    valign: 'middle',
    align: o.align ?? 'left',
  });
}

// ---------- components ----------

function pageChrome(n, total, o = {}) {
  const dark = o.dark ?? false;
  const c = dark ? '8FA3C2' : C.mutedLight;
  return [
    line(M, 6.98, W - M, 6.98, { color: dark ? '22406E' : C.line, width: 0.008 }),
    mono(M, 7.06, 6, 'AIIMS GUWAHATI  ·  WEBSITE REDESIGN  ·  UX CASE STUDY', { size: 6.5, color: c }),
    mono(W - M - 1.2, 7.06, 1.2, `${String(n).padStart(2, '0')} / ${total}`, { size: 6.5, color: c, align: 'right' }),
  ];
}

// macOS-style browser window.
function browser(x, y, w, h, src, o = {}) {
  const barH = o.barH ?? 0.22;
  const pad = o.pad ?? 0.05;
  const out = [];
  out.push(round(x, y, w, h, o.radius ?? 0.1, { fill: C.white, line: o.line ?? C.line, lw: 0.75 }));
  out.push(round(x, y, w, barH + 0.06, o.radius ?? 0.1, { fill: o.barFill ?? C.grayDeep, line: o.line ?? C.line, lw: 0.75 }));
  out.push(rect(x, y + barH - 0.03, w, 0.05, { fill: o.barFill ?? C.grayDeep }));
  const dots = o.dots ?? [C.line, C.line, C.line];
  for (let i = 0; i < 3; i++) {
    out.push(ellipse(x + 0.1 + i * 0.105, y + barH / 2 - 0.026, 0.052, 0.052, { fill: dots[i] }));
  }
  if (o.url) {
    out.push(round(x + w / 2 - 0.75, y + 0.045, 1.5, 0.13, 0.065, { fill: C.white, line: C.line, lw: 0.5 }));
    out.push(text(x + w / 2 - 0.75, y + 0.045, 1.5, 0.13, o.url, { size: 4.5, color: C.mutedLight, align: 'center', valign: 'middle' }));
  }
  if (src) {
    out.push(image(x + pad, y + barH + pad * 0.4, w - pad * 2, h - barH - pad * 1.4, src, { radius: o.imgRadius ?? 0.05 }));
  }
  return out;
}

// Phone / tablet device frame with a screenshot inside.
function device(x, y, w, h, src, o = {}) {
  const bezel = o.bezel ?? 0.035;
  const r = o.radius ?? Math.min(w, h) * 0.075;
  const out = [];
  out.push(round(x, y, w, h, r, { fill: o.frameFill ?? C.navyDeep, line: o.line }));
  out.push(image(x + bezel, y + bezel, w - bezel * 2, h - bezel * 2, src, { radius: Math.max(0, r - bezel) }));
  if (o.notch !== false) {
    out.push(round(x + w / 2 - w * 0.13, y + bezel + 0.012, w * 0.26, 0.05, 0.02, { fill: o.frameFill ?? C.navyDeep }));
  }
  return out;
}

function card(x, y, w, h, o = {}) {
  return round(x, y, w, h, o.radius ?? 0.09, {
    fill: o.fill ?? C.white,
    line: o.line ?? C.line,
    lw: o.lw ?? 0.75,
    transparency: o.transparency,
  });
}

// Numbered chip: "01"
function numChip(x, y, str, o = {}) {
  const s = o.size ?? 0.34;
  return [
    round(x, y, s, s, s * 0.28, { fill: o.fill ?? C.light }),
    text(x, y, s, s, str, { size: o.fontSize ?? 8, font: F.head, bold: true, color: o.color ?? C.blue, align: 'center', valign: 'middle' }),
  ];
}

// A small vector icon from primitives, drawn in a normalised 24-unit box.
function icon(name, x, y, size, color) {
  const s = size / 24;          // unit -> inches
  const P = (ux, uy, uw, uh, o = {}) => rect(x + ux * s, y + uy * s, uw * s, uh * s, o);
  const E = (ux, uy, d, o = {}) => ellipse(x + ux * s, y + uy * s, d * s, d * s, o);
  const L = (ax, ay, bx, by, o = {}) => line(x + ax * s, y + ay * s, x + bx * s, y + by * s, { color, ...o, width: (o.width ?? 1.9) * s });
  const sw = { fill: color };

  switch (name) {
    case 'cross':
      return [P(10, 2.5, 4, 19, sw), P(2.5, 10, 19, 4, sw)];
    case 'med':
      return [
        round(x + 3 * s, y + 3 * s, 18 * s, 18 * s, 4.5 * s, { line: color, lw: 1.9 * s * 72 }),
        P(10.6, 6.4, 2.8, 11.2, sw), P(6.4, 10.6, 11.2, 2.8, sw),
      ];
    case 'search':
      return [E(2, 2, 15, { line: color, lw: 1.9 * s * 72 }), L(15, 15, 21.5, 21.5, { width: 2.4 })];
    case 'calendar':
      return [
        P(2, 5, 20, 1.9, sw), P(3, 3, 1.8, 4, sw), P(19.2, 3, 1.8, 4, sw),
        P(2, 21, 20, 1.9, sw), P(2, 5, 1.9, 17.5, sw), P(20.1, 5, 1.9, 17.5, sw),
        P(7, 11, 3, 2.6, sw), P(14, 11, 3, 2.6, sw), P(7, 16.4, 3, 2.6, sw),
      ];
    case 'people':
      return [E(8.4, 1.5, 7.2, { fill: color }), round(x + 4.6 * s, y + 11 * s, 14.8 * s, 10.5 * s, 5 * s, { fill: color })];
    case 'cap':
      return [
        rect(x + 2.6 * s, y + 4 * s, 8.8 * s, 15 * s, { line: color, lw: 1.9 * s * 72 }),
        rect(x + 12.6 * s, y + 4 * s, 8.8 * s, 15 * s, { line: color, lw: 1.9 * s * 72 }),
        P(11.4, 4, 1.2, 15, sw), P(2.6, 4, 18.8, 1.6, sw),
      ];
    case 'grid':
      return [P(2, 2, 8.6, 8.6, sw), P(13.4, 2, 8.6, 8.6, sw), P(2, 13.4, 8.6, 8.6, sw), P(13.4, 13.4, 8.6, 8.6, sw)];
    case 'layers':
      return [P(2, 3, 20, 2.4, sw), P(4.5, 9, 15, 2.4, sw), P(7, 15, 10, 2.4, sw), P(9.5, 21, 5, 2.4, sw)];
    case 'monitor':
      return [P(1.5, 3, 21, 1.9, sw), P(1.5, 19, 21, 1.9, sw), P(1.5, 3, 2, 17, sw), P(20.5, 3, 2, 17, sw), P(9, 21, 6, 2, sw)];
    case 'mobile':
      return [P(6.6, 1.4, 10.8, 2, sw), P(6.6, 20.6, 10.8, 2, sw), P(6.6, 1.4, 2, 21.2, sw), P(15.4, 1.4, 2, 21.2, sw), P(10, 18.2, 4, 1.5, sw)];
    case 'pin':
      return [
        E(5, 1, 14, { fill: color }),
        triangle(x + 6.4 * s, y + 11.4 * s, 11.2 * s, 10.6 * s, { fill: color, rotate: 180 }),
        E(10.1, 6.1, 3.8, { fill: 'FFFFFF' }),
      ];
    case 'home':
      return [
        triangle(x + 2.6 * s, y + 2.2 * s, 18.8 * s, 9.4 * s, { fill: color }),
        P(5, 10.6, 2.1, 11.2, sw), P(16.9, 10.6, 2.1, 11.2, sw), P(5, 20, 14, 2, sw),
      ];
    case 'shield':
      return [P(3.4, 2.4, 17.2, 2.2, sw), L(4.6, 4.2, 12, 21.5, { width: 2.2 }), L(19.4, 4.2, 12, 21.5, { width: 2.2 })];
    case 'palette':
      return [
        round(x + 2 * s, y + 9 * s, 13 * s, 13 * s, 1.8 * s, { fill: color }),
        round(x + 9 * s, y + 2 * s, 13 * s, 13 * s, 1.8 * s, { fill: color, line: 'FFFFFF', lw: 1.6 * s * 72 }),
      ];
    case 'phone':
      return [P(6, 1.5, 12, 2.2, sw), P(6, 20.3, 12, 2.2, sw), P(6, 1.5, 2.2, 10.5, sw), P(15.8, 1.5, 2.2, 10.5, sw)];
    case 'check':
      return [L(4, 12.5, 9.5, 18, { width: 2.8 }), L(9.5, 18, 20, 5.5, { width: 2.8 })];
    case 'arrow':
      return [L(3, 12, 20, 12, { width: 2.2 }), L(13, 5, 20, 12, { width: 2.2 }), L(13, 19, 20, 12, { width: 2.2 })];
    case 'clock':
      return [E(2, 2, 20, { line: color, lw: 1.9 * s * 72 }), L(12, 6.5, 12, 12.5, { width: 2.2 }), L(12, 12.5, 16.5, 15, { width: 2.2 })];
    case 'file':
      return [P(3, 2, 2, 20, sw), P(3, 2, 18, 2, sw), P(19, 2, 2, 20, sw), P(3, 20, 18, 2, sw), P(7, 7, 10, 1.8, sw), P(7, 11.5, 10, 1.8, sw), P(7, 16, 6, 1.8, sw)];
    case 'eye':
      return [
        ellipse(x + 0.8 * s, y + 5 * s, 22.4 * s, 14 * s, { line: color, lw: 1.9 * s * 72 }),
        E(9.4, 9.4, 5.2, { fill: color }),
      ];
    default:
      return [];
  }
}

module.exports = {
  W, H, C, F, M, CW, BASE,
  rect, round, ellipse, line, triangle, arrow, text, image,
  eyebrow, title, body, mono,
  pageChrome, browser, device, card, numChip, icon,
};
