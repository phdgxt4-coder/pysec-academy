const puppeteer = require('puppeteer-core');
const tag = process.argv[2] || 'x';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--lang=ar-EG'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto('http://127.0.0.1:8123/#/', { waitUntil: 'networkidle2' });
  await p.waitForSelector('.hero h1');
  await sleep(1200);
  await p.screenshot({ path: '/downloads/72-' + tag + '-home.png' });
  await p.goto('http://127.0.0.1:8123/#/python/py-06', { waitUntil: 'networkidle2' });
  await p.waitForSelector('.prose h3');
  await sleep(800);
  await p.evaluate(() => { const h = [...document.querySelectorAll('.prose h3')].find(x => x.textContent.includes('finally')); if (h) h.scrollIntoView({ block: 'center' }); });
  await sleep(500);
  await p.screenshot({ path: '/downloads/73-' + tag + '-lesson.png' });
  const ff = await p.evaluate(() => getComputedStyle(document.body).fontFamily);
  console.log('body font:', ff);
  await b.close();
})();
