const puppeteer = require('puppeteer-core');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--lang=ar-EG'] });
  const p = await b.newPage();
  await p.setCacheEnabled(false);
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto('about:blank');
  await p.goto('https://phdgxt4-coder.github.io/pysec-academy/#/python/py-09', { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('#flowHost .flow-body', { timeout: 30000 });
  await sleep(800);
  await p.evaluate(() => document.querySelectorAll('.flow-opt')[1].click());
  await sleep(700);
  await p.evaluate(() => { const el = document.querySelector('.flow-result'); if (el) el.scrollIntoView({ block: 'center' }); });
  await sleep(400);
  await p.screenshot({ path: '/downloads/b3-py09-hint.png' });
  console.log('done');
  await b.close();
})();
