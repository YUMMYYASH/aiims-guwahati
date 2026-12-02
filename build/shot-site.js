// Screenshots a local page or element with headless Chrome.
// Usage: node shot-site.js <url> <width> <height> <out> [selector]
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9421 + Math.floor(Math.random() * 200);
const sleep = ms => new Promise(r => setTimeout(r, ms));

const [url, width = '1440', height = '1000', out = 'build/site-shot.png', selector = '', pre = ''] = process.argv.slice(2);
const OUT = path.resolve(out);
const PROFILE = path.join(require('os').tmpdir(), 'chrome-site-' + Date.now());

async function main() {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
    '--force-device-scale-factor=1', '--remote-debugging-port=' + PORT,
    '--user-data-dir=' + PROFILE, 'about:blank',
  ], { stdio: 'ignore' });

  let info = null;
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await r.json();
      const p = list.find(t => t.type === 'page');
      if (p) { info = p; break; }
    } catch (e) {}
    await sleep(200);
  }
  if (!info) throw new Error('no Chrome target');

  const ws = new WebSocket(info.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const { res, rej } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
    }
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const mid = ++id;
    pending.set(mid, { res, rej });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: +width, height: +height, deviceScaleFactor: 1, mobile: false,
  });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await send('Page.navigate', { url });
  for (let i = 0; i < 80; i++) {
    const st = await send('Runtime.evaluate', {
      expression: `document.readyState`, returnByValue: true,
    });
    if (st.result && st.result.value === 'complete') break;
    await sleep(200);
  }
  await send('Runtime.evaluate', {
    expression: `(async () => {
      await document.fonts.ready;
      if (${JSON.stringify(selector)}) {
        const el = document.querySelector(${JSON.stringify(selector)});
        if (el) el.scrollIntoView({ block: 'start' });
      }
      const scope = ${JSON.stringify(selector)} ? document.querySelector(${JSON.stringify(selector)}) : document;
      const images = scope ? [...scope.querySelectorAll('img')] : [];
      await Promise.race([
        Promise.all(images.map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; }))),
        new Promise(r => setTimeout(r, 5000))
      ]);
      return true;
    })()`,
    awaitPromise: true,
  });
  if (pre === 'steps3' || pre === 'complete') {
    await send('Runtime.evaluate', {
      expression: `[...document.querySelectorAll('.care-step__input')].slice(0, ${pre === 'complete' ? 5 : 3}).forEach(el => el.click())`,
    });
    await sleep(900);
  }
  if (pre === 'menu') {
    await send('Runtime.evaluate', {
      expression: `(() => { const b = document.querySelector('#menuBtn'); if (b) b.click(); })()`,
    });
    await sleep(900);
  }
  if (pre === 'answered' || pre === 'complete') {
    await send('Runtime.evaluate', {
      expression: `(() => { const b = document.querySelector('.care-option'); if (b) b.click(); })()`,
    });
    await sleep(500);
  }
  await sleep(900);

  let clip;
  if (selector) {
    const r = await send('Runtime.evaluate', {
      expression: `(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return null; const b = el.getBoundingClientRect(); return { x: b.x + scrollX, y: b.y + scrollY, w: b.width, h: b.height }; })()`,
      returnByValue: true,
    });
    if (r.result.value) {
      const b = r.result.value;
      clip = { x: Math.round(b.x), y: Math.round(b.y), width: Math.round(b.w), height: Math.round(b.h), scale: 1 };
    }
  }

  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    ...(clip ? { clip, captureBeyondViewport: true } : { captureBeyondViewport: true }),
  });
  fs.writeFileSync(OUT, Buffer.from(shot.data, 'base64'));

  ws.close();
  chrome.kill();
  console.log(JSON.stringify({ out: OUT, clip }, null, 1));
}

main().catch(e => { console.error('ERR', e.message); process.exit(1); });
