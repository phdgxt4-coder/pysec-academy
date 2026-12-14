const puppeteer = require('puppeteer-core');
const BASE = process.argv[2] || 'http://127.0.0.1:8123/';
const TAG = process.argv[3] || 'local';
const OUT = '/downloads';
const fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const dir = '/tmp/chrome-' + TAG + '-' + Date.now();
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', userDataDir: dir,
    args: ['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--lang=ar-EG'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const cdp = await p.createCDPSession();
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 100, downloadThroughput: 2 * 1024 * 1024 / 8, uploadThroughput: 512 * 1024 / 8 });
  await p.goto(BASE + '#/python/py-01', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForSelector('.exercise', { timeout: 90000 });
  const t0 = Date.now();
  await p.evaluate(() => { const ta = document.querySelector('.exercise textarea'); ta.value = 'print(1+1)'; ta.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('.exercise [data-act="run"]').click(); });
  let shot = false; const seen = [];
  for (let i = 0; i < 500; i++) {
    const st = await p.evaluate(() => {
      const el = document.getElementById('bootBar');
      if (!el || el.hidden) return null;
      return { pct: el.querySelector('#bbPct').textContent, sub: el.querySelector('#bbSub').textContent, w: parseInt(el.querySelector('#bbFill').style.width) || 0 };
    });
    if (st) {
      seen.push(st.pct + '/' + st.w);
      if (!shot && st.w >= 15 && st.w <= 95) {
        await p.screenshot({ path: OUT + '/102-' + TAG + '-progress.png' });
        shot = true;
        console.log('CAPTURED:', JSON.stringify(st));
      }
    }
    if (await p.evaluate(() => window.PyRunner && window.PyRunner.isReady())) break;
    await sleep(150);
  }
  console.log('ready in', ((Date.now() - t0) / 1000).toFixed(1), 's | samples:', seen.slice(0, 14).join(' '));
  console.log('screenshot:', shot);
  await b.close();
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
})();
