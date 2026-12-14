const puppeteer = require('puppeteer-core');
const BASE = process.argv[2] || 'https://phdgxt4-coder.github.io/pysec-academy/';
const OUT = '/downloads';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--lang=ar-EG']
  });
  const page = await browser.newPage();
  await page.setCacheEnabled(false);
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));

  const shot = async (name) => { await page.screenshot({ path: `${OUT}/${name}.png` }); console.log('shot', name); };
  const goto = async (route, id) => {
    await page.goto('about:blank');
    await page.goto(BASE + '#/' + route + '/' + id, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#flowHost .flow-body', { timeout: 30000 });
    await sleep(700);
  };
  const nextEnabled = () => page.evaluate(() => { const b = document.querySelector('[data-f="next"]'); return !!b && !b.disabled; });
  const state = () => page.evaluate(() => ({
    title: (document.querySelector('.flow-title') || {}).textContent || '',
    msg: (document.querySelector('.flow-msg') || {}).textContent || '',
    res: (document.querySelector('.flow-result') || {}).textContent || '',
    next: (() => { const b = document.querySelector('[data-f="next"]'); return !!b && !b.disabled; })()
  }));

  // ---------- py-09: step 1 predict, wrong answer -> hint, then correct ----------
  await goto('python', 'py-09');
  await shot('b3-py09-step1');
  // tap the wrong option (index 1 = "العدد الصحيح 4 ...")
  await page.evaluate(() => { document.querySelectorAll('.flow-opt')[1].click(); });
  await sleep(600);
  console.log('after wrong:', JSON.stringify(await state()));
  await shot('b3-py09-wrong');
  await page.evaluate(() => { document.querySelectorAll('.flow-opt')[0].click(); });
  for (let i = 0; i < 60; i++) { if (await nextEnabled()) break; await sleep(500); }
  console.log('after right:', JSON.stringify(await state()));
  await shot('b3-py09-right');

  // ---------- py-10: step 1 predict ----------
  await goto('python', 'py-10');
  await shot('b3-py10-step1');

  // ---------- py-13: advance to the run step (type hints) ----------
  await goto('python', 'py-13');
  await page.evaluate(() => { document.querySelectorAll('.flow-opt')[0].click(); });
  for (let i = 0; i < 60; i++) { if (await nextEnabled()) break; await sleep(500); }
  await page.evaluate(() => document.querySelector('[data-f="next"]').click());
  await page.waitForSelector('.flow-run-row .btn', { timeout: 30000 });
  await sleep(400);
  console.log('py-13 step2:', JSON.stringify(await state()));
  await page.evaluate(() => document.querySelector('.flow-run-row .btn').click());
  for (let i = 0; i < 60; i++) {
    const st = await state();
    if (st.next && st.res) break;
    await sleep(500);
  }
  console.log('py-13 after run:', JSON.stringify(await state()));
  await shot('b3-py13-run');

  await browser.close();
  console.log('errors:', errors);
})();
