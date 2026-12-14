const puppeteer = require('puppeteer-core');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const nextEnabled = () => p.evaluate(() => { const x = document.querySelector('[data-f="next"]'); return !!x && !x.disabled; });
  await p.goto('https://phdgxt4-coder.github.io/pysec-academy/#/python/py-19', { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('#flowHost .flow-body', { timeout: 30000 });
  await sleep(700);
  await p.evaluate(() => document.querySelectorAll('.flow-opt')[0].click());
  for (let i=0;i<60;i++){ if (await nextEnabled()) break; await sleep(400); }
  await p.evaluate(() => document.querySelector('[data-f="next"]').click());
  await p.waitForSelector('.flow-run-row .btn', { timeout: 20000 });
  await sleep(300);
  await p.evaluate(() => document.querySelector('.flow-run-row .btn').click());
  for (let i=0;i<60;i++){ if (await nextEnabled()) break; await sleep(500); }
  const info = await p.evaluate(() => {
    const outs = [...document.querySelectorAll('.flow-result')].map(o => ({ hidden: o.hidden, cls: o.className, text: o.innerText.slice(0,120) }));
    return { count: outs.length, outs };
  });
  console.log(JSON.stringify(info));
  await b.close();
})();
