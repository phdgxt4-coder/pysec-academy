const puppeteer = require('puppeteer-core');
const BASE = process.argv[2] || 'http://127.0.0.1:8123/';
const OUT = '/downloads';
const P = process.argv[3] || '';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--lang=ar-EG'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));

  // header opacity on a scrolled lesson
  await page.goto(BASE + '#/python/py-03', { waitUntil: 'networkidle2', timeout: 60000 });
  await page.waitForSelector('.topbar');
  await page.evaluate(() => window.scrollTo(0, 900));
  await sleep(600);
  const hdr = await page.$eval('.topbar', e => getComputedStyle(e).backgroundColor);
  console.log('header bg:', hdr, '| opaque:', /^rgb\(/.test(hdr));
  await page.screenshot({ path: OUT + '/67' + P + '-header-scrolled.png' });

  // ports label
  await page.goto(BASE + '#/lab/lab-server', { waitUntil: 'networkidle2', timeout: 60000 });
  await page.waitForSelector('.srv-card');
  await sleep(500);
  const label = await page.evaluate(() => {
    const card = document.querySelectorAll('.srv-card')[6];
    card.scrollIntoView({ block: 'center' });
    return card.querySelector('.srv-opt-t').textContent;
  });
  console.log('ports label:', label);
  await sleep(500);
  await page.screenshot({ path: OUT + '/68' + P + '-ports.png' });

  // toast position: solve the lab and catch the toast
  const SAFE = [1,1,0,1,0,1,0];
  for (let i = 0; i < SAFE.length; i++) {
    await page.evaluate((i, o) => document.querySelector('[data-s="' + i + '"][data-o="' + o + '"]').click(), i, SAFE[i]);
    await sleep(60);
  }
  await page.evaluate(() => document.querySelector('#srvCheck').click());
  await sleep(250);
  const toastInfo = await page.evaluate(() => {
    const t = document.querySelector('.toast');
    if (!t) return 'no toast';
    const r = t.getBoundingClientRect();
    const tb = document.querySelector('.tabbar') || document.querySelector('nav');
    const tr = tb ? tb.getBoundingClientRect() : null;
    return JSON.stringify({ top: Math.round(r.top), bottom: Math.round(r.bottom), tabTop: tr ? Math.round(tr.top) : null, cls: t.className });
  });
  console.log('toast:', toastInfo);
  await page.screenshot({ path: OUT + '/69' + P + '-toast.png' });
  console.log('errors:', errors.slice(0, 3).join(' | ') || 'none');
  await browser.close();
})();
