const puppeteer = require('puppeteer-core');
const base = process.argv[2] || 'http://127.0.0.1:8123/';
const id = process.argv[3] || 'py-19';
const tag = process.argv[4] || id;
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--lang=ar-EG'] });
  const p = await b.newPage();
  await p.setCacheEnabled(false);
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  const nextEnabled = () => p.evaluate(() => { const x = document.querySelector('[data-f="next"]'); return !!x && !x.disabled; });
  const route = id.startsWith('py-') ? 'python' : (id.startsWith('p-') ? 'projects' : (id.startsWith('sec-') ? 'security' : 'basics'));
  await p.goto('about:blank');
  await p.goto(base + '#/' + route + '/' + id, { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('#flowHost .flow-body', { timeout: 30000 });
  await sleep(800);
  await p.screenshot({ path: `/downloads/${tag}-1.png` });
  const hasOpts = await p.evaluate(() => document.querySelectorAll('.flow-opt').length);
  if (hasOpts) {
    await p.evaluate(() => document.querySelectorAll('.flow-opt')[0].click());
    for (let i = 0; i < 80; i++) { if (await nextEnabled()) break; await sleep(400); }
    await p.evaluate(() => document.querySelector('[data-f="next"]').click());
    await sleep(900);
    await p.screenshot({ path: `/downloads/${tag}-2.png` });
    const runBtn = await p.$('.flow-run-row .btn');
    if (runBtn) {
      await p.evaluate(() => document.querySelector('.flow-run-row .btn').click());
      for (let i = 0; i < 80; i++) { if (await nextEnabled()) break; await sleep(500); }
      await sleep(400);
      await p.screenshot({ path: `/downloads/${tag}-3.png` });
    }
  }
  console.log('errs:', errs);
  await b.close();
})();
