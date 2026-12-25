// QA giao diện bằng Chrome headless + CDP (không cần thư viện).
// node tests/qa.mjs <url-gốc> <thư-mục-ảnh> [rộng] [cao] [theme] [kịch bản]
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [base = 'http://localhost:8765/', outDir = join(tmpdir(), 'hc-qa'), W = '390', H = '844', theme = 'dark'] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9300 + Math.floor(Math.random() * 500);
const prof = mkdtempSync(join(tmpdir(), 'hc-chrome-'));
const ch = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pend = new Map(); const logs = [];
async function connect() {
  for (let i = 0; i < 50; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); const pg = l.find(t => t.type === 'page'); if (pg) return pg.webSocketDebuggerUrl; } catch (e) {}
    await sleep(200);
  }
  throw new Error('Chrome không khởi động');
}
const send = (method, params = {}) => new Promise(res => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); return r.result?.result?.value ?? r.result?.exceptionDetails?.exception?.description; };

const PROFILE = { id: 'pqa', ten: 'Nguyễn Thị Lan', nam: false, loai: 'duong', d: 12, m: 3, y: 1990, lunar: { day: 16, month: 2, year: 1990, leap: false }, h: 8, mi: 0, gioKieu: 'canh' };
const PROFILE2 = { id: 'pqb', ten: 'Trần Văn Tuấn', nam: true, loai: 'duong', d: 5, m: 8, y: 1988, lunar: { day: 23, month: 6, year: 1988, leap: false }, h: 14, mi: 0, gioKieu: 'canh' };
const ROUTES = (process.env.ROUTES || '#/,#/lich,#/ngay/2026-12-25,#/tu-vi,#/bat-tu,#/than-so,#/chi-tay,#/phong-thuy,#/tinh-duyen,#/ho-so,#/abc,#/ngay/2026-13-45').split(',');

(async () => {
  ws = new WebSocket(await connect());
  await new Promise(r => ws.onopen = r);
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); }
    if (d.method === 'Runtime.exceptionThrown') logs.push('EXC ' + d.params.exceptionDetails.exception?.description?.split('\n')[0]);
    if (d.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(d.params.type)) logs.push(d.params.type + ' ' + d.params.args.map(a => a.value ?? a.description).join(' ')); };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: 1, mobile: +W < 1024 });
  if (process.env.RM) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await send('Page.navigate', { url: base });
  await sleep(800);
  const withProfile = process.env.NOPROFILE ? '' : `localStorage.setItem('hc.profiles', JSON.stringify(${JSON.stringify([PROFILE, PROFILE2])}));localStorage.setItem('hc.default','pqa');`;
  await ev(`localStorage.clear();${withProfile}localStorage.setItem('hc.theme','${theme}');`);
  await send('Page.reload'); await sleep(800);
  const report = [];
  for (const r of ROUTES) {
    await send('Page.navigate', { url: base + r });
    await sleep(900);
    const info = await ev(`(() => {
      const small = [...document.querySelectorAll('a,button,input:not([type=radio]):not([type=checkbox]):not([hidden]),select,summary,.chip,.seg__opt span,.hours__opt span,.opt-card span')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && e.offsetParent && !e.closest('#sheet') && !e.closest('p') && (b.width < 44 || b.height < 44); }).map(e => (e.className || e.tagName) + ':' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height));
      const tiny = [...document.querySelectorAll('body *')].filter(e => e.childNodes.length && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && e.offsetParent && parseFloat(getComputedStyle(e).fontSize) < 11).map(e => e.className + ':' + getComputedStyle(e).fontSize);
      return { title: document.title, sw: document.documentElement.scrollWidth, h1: document.querySelectorAll('h1').length, primary: [...document.querySelectorAll('.btn--primary')].filter(b => b.offsetParent && !b.closest('#sheet')).length,
        disclaimer: !!document.querySelector('.disclaimer'), small: [...new Set(small)].slice(0, 8), tiny: [...new Set(tiny)].slice(0, 5), err: document.querySelector('.note')?.textContent.includes('Có lỗi') || false };
    })()`);
    const name = r.replace(/[#/?=]/g, '_') || 'home';
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: !!process.env.FULL, ...(process.env.FULL ? { clip: { x: 0, y: 0, width: +W, height: await ev('document.documentElement.scrollHeight'), scale: 1 } } : {}) });
    writeFileSync(join(outDir, `${name}-${W}-${theme}.png`), Buffer.from(shot.result.data, 'base64'));
    report.push({ r, ...info });
  }
  // kịch bản tương tác
  if (process.env.SCRIPT) { const out = await ev(process.env.SCRIPT); report.push({ script: out }); await sleep(600);
    const shot = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(outDir, `script-${W}-${theme}.png`), Buffer.from(shot.result.data, 'base64')); }
  console.log(JSON.stringify(report, null, 1));
  console.log('LOGS:', logs.length ? logs.join('\n') : 'none');
  ws.close(); ch.kill();
  process.exit(0);
})().catch(e => { console.error(e); ch.kill(); process.exit(1); });
