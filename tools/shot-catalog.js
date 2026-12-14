const puppeteer = require('puppeteer-core');
const OUT = '/downloads';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
    args: ['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--lang=ar-EG'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8123/#/catalog', { waitUntil: 'networkidle2' });
  await p.waitForSelector('.term-row');
  await sleep(700);
  const counts = await p.evaluate(() => ({
    attacks: document.querySelectorAll('[data-cat="attack"] .term-row').length,
    defenses: document.querySelectorAll('[data-cat="defense"] .term-row').length
  }));
  console.log('catalog rows:', JSON.stringify(counts));
  await p.screenshot({ path: OUT + '/93-catalog.png' });
  const t = await p.evaluate(() => {
    const r = document.querySelector('[data-term-row="atk-spam"]');
    if (!r) return null;
    r.scrollIntoView({ block: 'center' });
    const b = r.getBoundingClientRect();
    return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  });
  if (t) { await p.touchscreen.tap(t.x, t.y); await sleep(500); }
  const sheet = await p.evaluate(() => {
    const s = document.querySelector('#termSheet');
    if (!s || s.hidden) return 'no sheet';
    return [s.querySelector('.sheet-en').textContent, s.querySelector('.sheet-how').textContent.slice(0, 50), s.querySelector('.sheet-block').textContent.slice(0, 50)].join(' || ');
  });
  console.log('sheet:', sheet);
  await p.screenshot({ path: OUT + '/94-catalog-sheet.png' });
  await p.goto('http://127.0.0.1:8123/#/terms', { waitUntil: 'networkidle2' });
  await p.waitForSelector('.term-row');
  await sleep(500);
  console.log('glossary rows now:', await p.$$eval('.term-row', e => e.length));
  console.log('errors:', errs.slice(0, 3).join(' | ') || 'none');
  await b.close();
})();
