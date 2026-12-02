// Headless smoke test for the Care Ready checklist, storage and menu links.
const { spawn } = require('child_process');
const path = require('path');
const os = require('os');
const fs = require('fs');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9431 + Math.floor(Math.random() * 200);
const PROFILE = path.join(os.tmpdir(), 'chrome-care-' + Date.now());
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function main() {
  const chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
    '--remote-debugging-port=' + PORT, '--user-data-dir=' + PROFILE, 'about:blank',
  ], { stdio: 'ignore' });

  let info = null;
  for (let i = 0; i < 80; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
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
  const evaluate = async expression => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text || 'evaluate failed');
    return r.result.value;
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Page.navigate', { url: 'http://localhost:4321/?v=care-test' });
  for (let i = 0; i < 60; i++) {
    if (await evaluate('document.readyState') === 'complete') break;
    await sleep(200);
  }
  await sleep(500);

  await evaluate(`localStorage.removeItem('aiims-care-ready-v1')`);
  await send('Page.reload');
  await sleep(900);

  const initial = await evaluate(`(() => ({
    menuCount: document.querySelectorAll('.menu__link').length,
    menuHasCare: !!document.querySelector('.menu__link[href="#care"]'),
    primaryCount: document.querySelectorAll('.header__nav a').length,
    prepHref: document.querySelector('.hospital__prep')?.getAttribute('href'),
    score: document.getElementById('careScore').textContent,
    count: document.getElementById('careCount').textContent
  }))()`);

  const afterCheck = await evaluate(`(() => {
    [...document.querySelectorAll('.care-step__input')].slice(0, 3).forEach(el => el.click());
    return {
      score: document.getElementById('careScore').textContent,
      count: document.getElementById('careCount').textContent,
      level: document.getElementById('careLevel').textContent,
      badges: [...document.querySelectorAll('.care-badge')].map(b => b.classList.contains('is-on')),
      stored: localStorage.getItem('aiims-care-ready-v1')
    };
  })()`);

  await send('Page.reload');
  await sleep(1000);

  const afterReload = await evaluate(`(() => ({
    score: document.getElementById('careScore').textContent,
    count: document.getElementById('careCount').textContent,
    level: document.getElementById('careLevel').textContent,
    checked: [...document.querySelectorAll('.care-step__input')].map(s => s.checked),
    badges: [...document.querySelectorAll('.care-badge')].map(b => b.classList.contains('is-on'))
  }))()`);

  const reset = await evaluate(`(() => {
    document.getElementById('careReset').click();
    return new Promise(resolve => setTimeout(() => resolve({
      score: document.getElementById('careScore').textContent,
      count: document.getElementById('careCount').textContent,
      checked: [...document.querySelectorAll('.care-step__input')].map(s => s.checked),
      stored: localStorage.getItem('aiims-care-ready-v1')
    }), 700));
  })()`);

  console.log(JSON.stringify({ initial, afterCheck, afterReload, reset }, null, 2));
  ws.close();
  chrome.kill();
}

main().catch(e => { console.error('ERR', e.message); process.exit(1); });
