const puppeteer = require('puppeteer-core');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844 });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  p.on('console', m => { if (m.type() === 'error') errs.push('c:' + m.text()); });
  await p.goto('http://127.0.0.1:8123/#/security/sec-02', { waitUntil: 'domcontentloaded' });
  await sleep(2500);
  const info = await p.evaluate(() => ({
    host: !!document.querySelector('#flowHost'),
    body: !!document.querySelector('#flowHost .flow-body'),
    h1: (document.querySelector('h1') || {}).textContent || '',
    main: (document.querySelector('main') || {}).innerText ? document.querySelector('main').innerText.slice(0, 200) : 'no main'
  }));
  console.log(JSON.stringify(info), JSON.stringify(errs.slice(0,3)));
  await b.close();
})();
