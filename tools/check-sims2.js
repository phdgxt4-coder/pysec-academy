const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errs=[]; p.on('pageerror', e=>errs.push(String(e)));
  const base='http://127.0.0.1:8123/';
  const out = {};
  const go = async (hash) => { await p.goto(base+hash, {waitUntil:'networkidle2'}); await p.waitForFunction('window.PyRunner && window.PyRunner.isReady()', {timeout:120000}); };

  await go('#/projects/p-03');
  out.xss = await p.evaluate(async () => {
    const h = document.querySelector('#simHost');
    if (!h) return 'no sim';
    h.querySelector('[data-x="sample"]').click();
    h.querySelector('[data-x="run"]').click();
    await new Promise(r=>setTimeout(r,2200));
    return h.querySelector('[data-x="out"]').textContent.slice(0,150);
  });
  await go('#/projects/p-02');
  out.sqli = await p.evaluate(async () => {
    const h = document.querySelector('#simHost');
    h.querySelector('[data-s="payload"]').click();
    h.querySelector('[data-s="run"]').click();
    await new Promise(r=>setTimeout(r,4000));
    return h.querySelector('[data-s="out"]').textContent.slice(0,80);
  });
  await go('#/python/py-26');
  out.leakVuln = await p.evaluate(async () => {
    const h = document.querySelector('#simHost');
    h.querySelector('[data-l="scan"]').click();
    await new Promise(r=>setTimeout(r,3000));
    return h.querySelector('[data-l="out"]').textContent.slice(0,140);
  });
  out.leakFixed = await p.evaluate(async () => {
    const h = document.querySelector('#simHost');
    h.querySelector('[data-l="code"]').value = 'import os\n\ndef call_api():\n    return "بستخدم المفتاح: " + os.environ["API_KEY"]\n';
    h.querySelector('[data-l="scan"]').click();
    await new Promise(r=>setTimeout(r,3000));
    return h.querySelector('[data-l="out"]').textContent.slice(0,140);
  });
  await go('#/python/py-24');
  out.cliBad = await p.evaluate(async () => {
    const h = document.querySelector('#simHost');
    h.querySelector('[data-c="args"]').value = '--top abc';
    h.querySelector('[data-c="run"]').click();
    await new Promise(r=>setTimeout(r,3500));
    return h.querySelector('[data-c="out"]').textContent.slice(0,160);
  });
  out.cliGood = await p.evaluate(async () => {
    const h = document.querySelector('#simHost');
    h.querySelector('[data-c="args"]').value = '--top 5 --mode deep';
    h.querySelector('[data-c="run"]').click();
    await new Promise(r=>setTimeout(r,3500));
    return h.querySelector('[data-c="out"]').textContent.slice(0,160);
  });
  await go('#/python/py-21');
  out.debug = await p.evaluate(async () => {
    const h = document.querySelector('#simHost');
    h.querySelector('[data-c="run"]').click();
    await new Promise(r=>setTimeout(r,3500));
    return h.querySelector('[data-c="out"]').textContent.slice(-160);
  });
  console.log(JSON.stringify(out, null, 1));
  console.log('page errors:', errs.length ? errs.slice(0,2) : 'none');
  await b.close();
})();
