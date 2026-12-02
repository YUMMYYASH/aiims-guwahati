// Renders deck.html in headless Chrome and captures one PNG per slide for QA.
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const { renderHTML } = require('./render-html');
const slides = require('./index');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9401;
const OUT = path.join(__dirname, 'preview');
const PROFILE = path.join(OUT, 'prof-' + Date.now());
const sleep = ms => new Promise(r => setTimeout(r, ms));

const only = process.argv.slice(2).map(Number).filter(Boolean);

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const htmlPath = path.join(__dirname, 'deck.html');
  fs.writeFileSync(htmlPath, renderHTML(slides), 'utf8');

  const chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
    '--allow-file-access-from-files', '--force-device-scale-factor=1',
    '--window-size=1400,900', '--remote-debugging-port=' + PORT,
    '--user-data-dir=' + PROFILE, 'file:///' + htmlPath.replace(/\\/g, '/'),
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
  if (!info) throw new Error('no target');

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
  const send = (method, params = {}) => new Promise((res, rej) => { const mid = ++id; pending.set(mid, { res, rej }); ws.send(JSON.stringify({ id: mid, method, params })); });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1340, height: 780, deviceScaleFactor: 2, mobile: false });

  for (let i = 0; i < 120; i++) {
    const st = await send('Runtime.evaluate', {
      expression: `(() => ({ ready: document.readyState, n: document.querySelectorAll('.slide').length }))()`,
      returnByValue: true,
    });
    const v = st.result && st.result.value;
    if (v && v.ready === 'complete' && v.n > 0) break;
    await sleep(250);
  }

  await send('Runtime.evaluate', {
    expression: `(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; }))); return true; })()`,
    awaitPromise: true,
  });
  await sleep(600);

  const boxes = await send('Runtime.evaluate', {
    expression: `[...document.querySelectorAll('.slide')].map(el => { const r = el.getBoundingClientRect(); return { n: +el.dataset.n, x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height }; })`,
    returnByValue: true,
  });

  const made = [];
  for (const b of boxes.result.value) {
    if (only.length && !only.includes(b.n)) continue;
    const r = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: b.x, y: b.y, width: b.w, height: b.h, scale: 1 },
      captureBeyondViewport: true,
    });
    const p = path.join(OUT, 's' + String(b.n).padStart(2, '0') + '.png');
    fs.writeFileSync(p, Buffer.from(r.data, 'base64'));
    made.push(p);
  }

  ws.close();
  chrome.kill();
  console.log(JSON.stringify({ count: made.length, files: made }, null, 1));
}

main().catch(e => { console.error('ERR', e.message); process.exit(1); });
