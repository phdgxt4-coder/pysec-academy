const puppeteer = require('puppeteer-core');
const OUT = '/downloads';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
    args: ['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--lang=ar-EG'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto('http://127.0.0.1:8123/#/python/py-03', { waitUntil: 'networkidle2' });
  await p.waitForSelector('.prose h3');
  await sleep(700);
  const terms = await p.$$eval('.prose a.term', els => els.map(e => e.textContent));
  console.log('py-03 term links:', terms.length, terms.slice(0, 12).join(' | '));
  const target = await p.evaluate(() => {
    const a = [...document.querySelectorAll('a.term')].find(x => /range|while|for/i.test(x.textContent));
    if (!a) return null;
    a.scrollIntoView({ block: 'center' });
    const r = a.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2, text: a.textContent };
  });
  console.log('tapping term:', target && target.text);
  if (target) { await p.touchscreen.tap(target.x, target.y); await sleep(500); }
  const sheet = await p.evaluate(() => {
    const s = document.querySelector('#termSheet');
    if (!s || s.hidden) return 'no sheet';
    return s.querySelector('.sheet-en').textContent + ' / ' + s.querySelector('.sheet-ar').textContent + ' :: ' + s.querySelector('.sheet-short').textContent.slice(0, 60);
  });
  console.log('sheet:', sheet);
  await p.screenshot({ path: OUT + '/75-term-sheet.png' });
  await p.evaluate(() => { const s = document.querySelector('#termSheet'); if (s) s.hidden = true; });
  await p.goto('http://127.0.0.1:8123/#/terms', { waitUntil: 'networkidle2' });
  await p.waitForSelector('.term-row');
  await sleep(500);
  const count = await p.$$eval('.term-row', e => e.length);
  const head = await p.$eval('.lesson-head p', e => e.textContent.trim());
  console.log('glossary rows:', count, '|', head);
  await p.screenshot({ path: OUT + '/76-glossary.png' });
  await p.goto('http://127.0.0.1:8123/#/basics/b-01', { waitUntil: 'networkidle2' });
  await p.waitForSelector('.quiz-q');
  await sleep(500);
  const qs = await p.$$eval('.quiz-q', e => e.length);
  console.log('b-01 quiz questions:', qs);
  await p.evaluate(() => { const q = document.querySelector('.quiz-q'); if (q) q.scrollIntoView({ block: 'center' }); });
  await sleep(400);
  await p.screenshot({ path: OUT + '/77-quiz.png' });
  await b.close();
})();
