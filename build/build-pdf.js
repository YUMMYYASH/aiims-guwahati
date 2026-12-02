// Prints build/deck.html to a 21-page, 16:9 PDF via headless Chrome.
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const { renderHTML } = require('./render-html');
const slides = require('./index');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9411;
const PROFILE = path.join(__dirname, '.chrome-pdf-' + Date.now());
const OUT = path.join(__dirname, '..', 'AIIMS_Guwahati_Website_Redesign_Case_Study.pdf');
const SHOT_CACHE = path.join(__dirname, 'shots');
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Swap full-resolution PNG captures for the downscaled JPEG copies when
// present, so the PDF stays a sensible size without visible softening.
function optimizedSlides() {
  return slides.map(s => ({
    ...s,
    items: s.items.map(it => {
      if (it.t !== 'image' || !/deck-shots/i.test(it.src)) return it;
      const jpg = path.join(SHOT_CACHE, path.basename(it.src).replace(/\.png$/i, '.jpg'));
      return fs.existsSync(jpg) ? { ...it, src: jpg } : it;
    }),
  }));
}

async function main() {
  const htmlPath = path.join(__dirname, 'deck.html');
  fs.writeFileSync(htmlPath, renderHTML(optimizedSlides()), 'utf8');

  const chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
    '--allow-file-access-from-files', '--font-render-hinting=none',
    '--remote-debugging-port=' + PORT,
    '--user-data-dir=' + PROFILE,
    'file:///' + htmlPath.replace(/\\/g, '/'),
  ], { stdio: 'ignore' });

  let info = null;
  for (let i = 0; i < 120; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await r.json();
      const p = list.find(t => t.type === 'page' && t.url.includes('deck.html'));
      if (p) { info = p; break; }
    } catch (e) {}
    await sleep(250);
  }
  if (!info) throw new Error('no Chrome target');

  const ws = new WebSocket(info.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map();
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const { res, rej } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
    }
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const mid = ++id; pending.set(mid, { res, rej });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });

  await send('Page.enable');
  await send('Runtime.enable');

  // Wait for every slide and image to be in place before printing.
  for (let i = 0; i < 160; i++) {
    const st = await send('Runtime.evaluate', {
      expression: `(() => ({ ready: document.readyState, n: document.querySelectorAll('.slide').length }))()`,
      returnByValue: true,
    });
    const v = st.result && st.result.value;
    if (v && v.ready === 'complete' && v.n === slides.length) break;
    await sleep(250);
  }
  await send('Runtime.evaluate', {
    expression: `(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; }))); return true; })()`,
    awaitPromise: true,
  });
  await sleep(800);

  const pdf = await send('Page.printToPDF', {
    paperWidth: 13.333,
    paperHeight: 7.5,
    marginTop: 0,
    marginRight: 0,
    marginBottom: 0,
    marginLeft: 0,
    printBackground: true,
    preferCSSPageSize: true,
    scale: 1,
    displayHeaderFooter: false,
  });

  fs.writeFileSync(OUT, Buffer.from(pdf.data, 'base64'));
  console.log('wrote', OUT, (fs.statSync(OUT).size / (1024 * 1024)).toFixed(1) + ' MB');

  ws.close();
  chrome.kill();
  try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch (e) {}
}

main().catch(e => { console.error('ERR', e.message); process.exit(1); });
