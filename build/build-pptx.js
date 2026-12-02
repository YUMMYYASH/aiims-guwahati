const PptxGenJS = require('pptxgenjs');
const path = require('path');
const fs = require('fs');
const slides = require('./index');

const W = 13.333;
const H = 7.5;

// Use the downscaled JPEG copies for the PPTX when they exist; keep the
// full-resolution PNGs for the HTML/PDF render.
const SHOT_CACHE = path.join(__dirname, 'shots');
function asset(src) {
  if (!/deck-shots/i.test(src)) return src;
  const jpg = path.join(SHOT_CACHE, path.basename(src).replace(/\.png$/i, '.jpg'));
  return fs.existsSync(jpg) ? jpg : src;
}

function fill(colorValue, transparency) {
  if (!colorValue || colorValue === '00000000') return { color: 'FFFFFF', transparency: 100 };
  return { color: colorValue.replace('#', ''), transparency: transparency ?? 0 };
}

function build(outFile, list = slides) {
  const pres = new PptxGenJS();
  pres.defineLayout({ name: 'DECK', width: W, height: H });
  pres.layout = 'DECK';
  pres.author = 'YUMMYYASH';
  pres.company = 'Concept redesign — unofficial';
  pres.title = 'AIIMS Guwahati — Website Redesign UX/UI Case Study';
  pres.subject = 'UX/UI website redesign case study';

  for (const s of list) {
    const slide = pres.addSlide();
    slide.background = { color: s.bg ? s.bg : 'FFFFFF' };

    for (const it of s.items) {
      const base = { x: it.x, y: it.y, w: it.w, h: it.h };

      if (it.t === 'rect') {
        const shape = it.radius ? 'roundRect' : 'rect';
        const o = {
          ...base,
          fill: fill(it.fill, it.transparency),
          line: it.line ? { color: it.line, width: Math.max(0.5, it.lw * 0.75), dashType: it.dash ? 'dash' : 'solid' } : { color: 'FFFFFF', transparency: 100 },
          rotate: it.rotate || 0,
        };
        if (it.radius) o.rectRadius = it.radius;
        slide.addShape(shape, o);
      } else if (it.t === 'ellipse') {
        slide.addShape('ellipse', {
          ...base,
          fill: fill(it.fill, it.transparency),
          line: it.line ? { color: it.line, width: Math.max(0.5, it.lw * 0.75) } : { color: 'FFFFFF', transparency: 100 },
        });
      } else if (it.t === 'triangle') {
        slide.addShape('triangle', {
          ...base,
          fill: fill(it.fill, it.transparency),
          line: { color: 'FFFFFF', width: 0, transparency: 100 },
          rotate: it.rotate || 0,
        });
      } else if (it.t === 'image') {
        const o = {
          ...base,
          path: asset(it.src),
          sizing: { type: it.fit === 'contain' ? 'contain' : 'cover', w: it.w, h: it.h },
        };
        if (it.radius) o.rounding = true;
        slide.addImage(o);
      } else if (it.t === 'text') {
        const str = it.caps ? String(it.text).toUpperCase() : String(it.text);
        slide.addText(str, {
          ...base,
          fontFace: it.font,
          fontSize: it.size,
          color: it.color || '000000',
          bold: !!it.bold,
          italic: !!it.italic,
          align: it.align || 'left',
          valign: it.valign || 'top',
          charSpacing: it.spacing || 0,
          lineSpacingMultiple: it.lineSpacing || 1.2,
          margin: 0,
          wrap: true,
          isTextBox: true,
          fit: 'none',
          inset: 0,
        });
      }
    }
  }

  return pres.writeFile({ fileName: outFile });
}

module.exports = { build };

if (require.main === module) {
  const out = path.join(__dirname, '..', 'AIIMS_Guwahati_Website_Redesign_Case_Study.pptx');
  build(out).then(f => console.log('wrote', f)).catch(e => { console.error(e); process.exit(1); });
}
