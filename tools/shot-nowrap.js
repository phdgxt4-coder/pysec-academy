const puppeteer = require('puppeteer-core');
const BASE = process.argv[2] || 'http://127.0.0.1:8123/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--lang=ar-EG'] });
  const p = await b.newPage();
  await p.setCacheEnabled(false);
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const nextEnabled = () => p.evaluate(() => { const x = document.querySelector('[data-f="next"]'); return !!x && !x.disabled; });
  await p.goto('about:blank');
  await p.goto(BASE + '#/python/py-13', { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('#flowHost .flow-body', { timeout: 30000 });
  await sleep(700);
  await p.evaluate(() => document.querySelectorAll('.flow-opt')[0].click());
  for (let i = 0; i < 60; i++) { if (await nextEnabled()) break; await sleep(400); }
  await p.evaluate(() => document.querySelector('[data-f="next"]').click());
  await p.waitForSelector('.flow-editor textarea', { timeout: 30000 });
  await sleep(500);
  const geo = await p.evaluate(() => {
    const ta = document.querySelector('.flow-editor textarea');
    const pre = document.querySelector('.flow-code');
    return { taScroll: ta.scrollWidth, taClient: ta.clientWidth, preScroll: pre ? pre.scrollWidth : null, preClient: pre ? pre.clientWidth : null, lines: ta.value.split('\n').length };
  });
  console.log(JSON.stringify(geo));
  await p.evaluate(() => document.querySelector('.flow-run-row .btn').click());
  for (let i = 0; i < 60; i++) { if (await nextEnabled()) break; await sleep(500); }
  await p.evaluate(() => { const e = document.querySelector('.flow-editor textarea'); if (e) e.scrollIntoView({ block: 'center' }); });
  await sleep(300);
  await p.screenshot({ path: '/downloads/b4-py13-nowrap.png' });
  console.log('shot ok');
  await b.close();
})();
