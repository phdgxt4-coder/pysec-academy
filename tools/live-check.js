const puppeteer = require('puppeteer-core');
const URL = 'https://phdgxt4-coder.github.io/pysec-academy/';
const OUT = '/downloads';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--lang=ar-EG'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  await page.goto(URL + '#/lab/lab-server', { waitUntil: 'networkidle2', timeout: 60000 });
  await page.waitForSelector('.srv-card', { timeout: 30000 });
  await sleep(600);
  const SAFE = [1,1,0,1,0,1,0];
  for (let i = 0; i < SAFE.length; i++) {
    await page.evaluate((i, o) => { const b = document.querySelector('[data-s="' + i + '"][data-o="' + o + '"]'); b.scrollIntoView({ block: 'center' }); b.click(); }, i, SAFE[i]);
    await sleep(100);
  }
  await page.evaluate(() => document.querySelector('#srvCheck').click());
  await sleep(600);
  console.log('live audit:', (await page.$eval('#srvOut', e => e.textContent)).replace(/\s+/g, ' ').slice(0, 90));
  console.log('live chip:', await page.$eval('#labChip', e => e.textContent));
  console.log('cards:', await page.$$eval('.srv-card.good', e => e.length));
  await page.evaluate(() => document.querySelector('#srvOut').scrollIntoView({ block: 'center' }));
  await sleep(2200);
  await page.screenshot({ path: OUT + '/65-live-lab4.png' });
  await page.goto(URL + '#/security', { waitUntil: 'networkidle2' });
  await page.waitForSelector('.lesson-item');
  await sleep(600);
  const soonCount = await page.evaluate(() => Array.from(document.querySelectorAll('.lesson-item')).filter(e => /قريب|soon/i.test(e.textContent)).length);
  console.log('soon items left:', soonCount);
  const labsList = await page.$$eval('a[href^="#/lab/"]', els => els.map(e => e.getAttribute('href')));
  console.log('lab links:', labsList.join(','));
  await page.evaluate(() => { const a = document.querySelector('a[href="#/lab/lab-server"]'); if (a) a.scrollIntoView({ block: 'center' }); });
  await sleep(400);
  await page.screenshot({ path: OUT + '/66-live-security-labs.png' });
  console.log('errors:', errors.slice(0, 3).join(' | ') || 'none');
  await browser.close();
})();
