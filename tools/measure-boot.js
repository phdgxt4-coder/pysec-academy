const puppeteer = require('puppeteer-core');
const BASE = process.argv[2] || 'http://127.0.0.1:8123/';
const TAG = process.argv[3] || 'local';
const OUT = '/downloads';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
    args: ['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--lang=ar-EG'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const cdp = await p.createCDPSession();
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 120, downloadThroughput: 1.5 * 1024 * 1024 / 8, uploadThroughput: 512 * 1024 / 8 });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '#/python/py-01', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForSelector('.exercise', { timeout: 90000 });
  const t0 = Date.now();
  await p.evaluate(() => { const ta = document.querySelector('.exercise textarea'); ta.value = 'print(1+1)'; ta.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('.exercise [data-act="run"]').click(); });
  let shot = false; const seen = [];
  for (let i = 0; i < 400; i++) {
    const st = await p.evaluate(() => {
      const el = document.getElementById('bootBar');
      if (!el || el.hidden) return null;
      return { pct: el.querySelector('#bbPct').textContent, sub: el.querySelector('#bbSub').textContent, w: parseInt(el.querySelector('#bbFill').style.width) || 0 };
    });
    if (st) {
      seen.push(st.pct);
      if (!shot && st.w >= 20 && st.w <= 90) {
        await p.screenshot({ path: OUT + '/101-' + TAG + '-boot-progress.png' });
        shot = true;
        console.log('CAPTURED at', JSON.stringify(st));
      }
    }
    if (await p.evaluate(() => window.PyRunner && window.PyRunner.isReady())) break;
    await sleep(200);
  }
  console.log('COLD ready in', ((Date.now() - t0) / 1000).toFixed(1), 's | pct samples:', seen.slice(0, 10).join(','), '| shot:', shot);
  await p.goto(BASE + '#/python/py-01', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForSelector('.exercise', { timeout: 90000 });
  const t1 = Date.now();
  await p.evaluate(() => { const ta = document.querySelector('.exercise textarea'); ta.value = 'print(2+2)'; ta.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('.exercise [data-act="run"]').click(); });
  await p.waitForFunction(() => window.PyRunner && window.PyRunner.isReady(), { timeout: 120000 }).catch(() => {});
  console.log('WARM ready in', ((Date.now() - t1) / 1000).toFixed(1), 's');
  console.log('errors:', errs.slice(0, 3).join(' | ') || 'none');
  await b.close();
})();
