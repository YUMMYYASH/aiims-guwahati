// Renders the slide spec to a print-ready HTML document (used for the PDF export
// and for visual QA). Coordinates are inches; 96px per inch.

const fs = require('fs');
const path = require('path');

const IN = 96;          // px per inch
const PT = 96 / 72;     // px per point

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const px = v => +(v * IN).toFixed(3);

function hex(c) {
  if (!c) return 'transparent';
  if (c === '00000000') return 'transparent';
  return '#' + c;
}

function textCss(it) {
  const align = it.align || 'left';
  const justify = align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start';
  const alignItems = it.valign === 'middle' ? 'center' : it.valign === 'bottom' ? 'flex-end' : 'flex-start';
  const str = it.caps ? String(it.text).toUpperCase() : String(it.text);
  const lines = str.split('\n');
  return {
    justify, alignItems, str,
    css: [
      `left:${px(it.x)}px`, `top:${px(it.y)}px`, `width:${px(it.w)}px`, `height:${px(it.h)}px`,
      `font-family:'${it.font}', sans-serif`,
      `font-size:${(it.size * PT).toFixed(2)}px`,
      `font-weight:${it.bold ? 700 : 400}`,
      `font-style:${it.italic ? 'italic' : 'normal'}`,
      `color:${hex(it.color)}`,
      `line-height:${it.lineSpacing}`,
      `letter-spacing:${(it.spacing * PT).toFixed(2)}px`,
      `text-align:${align}`,
      `justify-content:${justify}`,
      `align-items:${alignItems}`,
      'white-space:pre-wrap',
    ].join(';'),
  };
}

function renderItem(it) {
  if (it.t === 'rect') {
    const r = it.radius ? `${(it.radius * IN).toFixed(2)}px` : '0px';
    const bg = hex(it.fill);
    const bd = it.line ? `border:${Math.max(0.6, it.lw * 1.33).toFixed(2)}px ${it.dash ? 'dashed' : 'solid'} ${hex(it.line)}` : '';
    const op = it.transparency ? `opacity:${(1 - it.transparency / 100).toFixed(3)}` : '';
    const tr = it.rotate ? `transform:rotate(${it.rotate}deg)` : '';
    return `<div style="position:absolute;left:${px(it.x)}px;top:${px(it.y)}px;width:${px(it.w)}px;height:${px(it.h)}px;background:${bg};border-radius:${r};${bd};${op};${tr};box-sizing:border-box;"></div>`;
  }
  if (it.t === 'ellipse') {
    const bg = hex(it.fill);
    const bd = it.line ? `border:${Math.max(0.6, it.lw * 1.33).toFixed(2)}px solid ${hex(it.line)}` : '';
    const op = it.transparency ? `opacity:${(1 - it.transparency / 100).toFixed(3)}` : '';
    return `<div style="position:absolute;left:${px(it.x)}px;top:${px(it.y)}px;width:${px(it.w)}px;height:${px(it.h)}px;background:${bg};border-radius:50%;${bd};${op};box-sizing:border-box;"></div>`;
  }
  if (it.t === 'triangle') {
    return `<div style="position:absolute;left:${px(it.x)}px;top:${px(it.y)}px;width:${px(it.w)}px;height:${px(it.h)}px;background:${hex(it.fill)};clip-path:polygon(50% 0,100% 100%,0 100%);transform:rotate(${it.rotate || 0}deg);"></div>`;
  }
  if (it.t === 'image') {
    const r = it.radius ? `${(it.radius * IN).toFixed(2)}px` : '0px';
    const uri = 'file:///' + it.src.replace(/\\/g, '/').replace(/ /g, '%20');
    return `<div style="position:absolute;left:${px(it.x)}px;top:${px(it.y)}px;width:${px(it.w)}px;height:${px(it.h)}px;border-radius:${r};overflow:hidden;"><img src="${uri}" style="width:100%;height:100%;object-fit:${it.fit};display:block;"></div>`;
  }
  if (it.t === 'text') {
    const { css, str } = textCss(it);
    return `<div style="position:absolute;display:flex;${css}">${esc(str)}</div>`;
  }
  return '';
}

function renderHTML(slides, opts = {}) {
  const total = slides.length;
  const body = slides.map((s, i) => {
    const bg = s.bg ? hex(s.bg) : '#ffffff';
    return `<section class="slide" data-n="${s.n}" style="background:${bg}">${s.items.map(renderItem).join('')}</section>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>AIIMS Guwahati — Website Redesign Case Study</title>
<style>
  @page { size: ${13.333}in ${7.5}in; margin: 0; }
  html, body { margin:0; padding:0; background:#333; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
  .slide {
    position: relative; width: ${13.333 * IN}px; height: ${7.5 * IN}px;
    overflow: hidden; display: block;
    margin: 0 auto ${opts.gap ?? 0}px;
  }
  @media print {
    html, body { background:#fff; }
    .slide { margin:0; page-break-after: always; break-after: page; }
    .slide:last-child { page-break-after: auto; break-after: auto; }
  }
  * { -webkit-font-smoothing: antialiased; }
</style></head>
<body>${body}</body></html>`;
}

module.exports = { renderHTML };

if (require.main === module) {
  const slides = require('./index');
  const out = path.join(__dirname, 'deck.html');
  fs.writeFileSync(out, renderHTML(slides), 'utf8');
  console.log('wrote', out, slides.length, 'slides');
}
