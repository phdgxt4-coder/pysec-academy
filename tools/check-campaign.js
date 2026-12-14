const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  const base = 'http://127.0.0.1:8123/';
  const out = {};
  await p.goto(base + '#/sim', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction('window.PyRunner && window.PyRunner.isReady()', { timeout: 120000 });

  out.base = await p.evaluate(async () => {
    const h = document.querySelector('#simCampaign');
    h.querySelector('[data-camp="base"]').click();
    await new Promise(r => setTimeout(r, 6000));
    return h.querySelector('[data-camp="fb"]').textContent.slice(0, 90) + ' || ' + h.querySelector('[data-camp="dash"]').textContent.slice(0, 110);
  });
  out.def = await p.evaluate(async () => {
    const h = document.querySelector('#simCampaign');
    h.querySelector('[data-camp="defended"]').click();
    await new Promise(r => setTimeout(r, 6000));
    return h.querySelector('[data-camp="fb"]').textContent.slice(0, 90) + ' || ' + h.querySelector('[data-camp="dash"]').textContent.slice(0, 90);
  });
  out.chart = await p.evaluate(() => {
    const s = document.querySelector('#simCampaign .sim-chart-svg');
    return s ? s.querySelectorAll('.pt').length + ' points' : 'no chart';
  });
  out.mobile = await p.evaluate(async () => {
    const h = document.querySelector('#simMobile');
    h.querySelector('[data-camp="base"]').click();
    await new Promise(r => setTimeout(r, 6000));
    const first = h.querySelector('[data-camp="dash"]').textContent.slice(0, 110);
    h.querySelector('[data-camp="defended"]').click();
    await new Promise(r => setTimeout(r, 6000));
    return first + ' || DEF: ' + h.querySelector('[data-camp="fb"]').textContent.slice(0, 80);
  });
  out.capLoop = await p.evaluate(async () => {
    const h = document.querySelector('#simCampaign');
    h.querySelector('.sim-defense').value = 'def guard(kind, source, payload, index, previous):\n    while True:\n        pass\n';
    h.querySelector('[data-camp="defended"]').click();
    await new Promise(r => setTimeout(r, 16000));
    const t = h.querySelector('[data-camp="fb"]').textContent.slice(0, 140);
    h.querySelector('[data-camp="reset"]').click();
    return t;
  });
  out.capCount = await p.evaluate(async () => {
    const h = document.querySelector('#simCampaign');
    h.querySelector('.sim-attack').value = 'for i in range(200):\n    allow = guard("server", "CLIENT-A", "/x", i, prior("CLIENT-A"))\n    send_request("server", "CLIENT-A", "/x", allow, "اختبار السقف")';
    h.querySelector('[data-camp="base"]').click();
    await new Promise(r => setTimeout(r, 8000));
    return h.querySelector('[data-camp="fb"]').textContent.slice(0, 140);
  });
  out.numberOk = await p.evaluate(async () => {
    const h = document.querySelector('#simMobile');
    h.querySelector('[data-camp="number"]').value = '01500000000';
    h.querySelector('[data-camp="base"]').click();
    await new Promise(r => setTimeout(r, 6000));
    const dash = h.querySelector('[data-camp="dash"]').textContent;
    const logEl = h.querySelector('[data-camp="dash"] .sim-log');
    const log = logEl ? logEl.textContent : '';
    return { inDash: dash.indexOf('01500000000') > -1, inLog: log.indexOf('01500000000') > -1, note: dash.indexOf('مفيش أي مكالمة أو رسالة حقيقية') > -1, logSample: log.slice(0, 70) };
  });
  out.numberBad = await p.evaluate(async () => {
    const h = document.querySelector('#simMobile');
    h.querySelector('[data-camp="number"]').value = 'abc';
    h.querySelector('[data-camp="base"]').click();
    await new Promise(r => setTimeout(r, 800));
    return h.querySelector('[data-camp="fb"]').textContent.slice(0, 80);
  });
  out.noTelephony = await p.evaluate(() => {
    const src = document.documentElement.outerHTML;
    return { tel: src.indexOf('tel:') > -1, sms: src.indexOf('sms:') > -1 };
  });
  console.log(JSON.stringify(out, null, 1));
  console.log('page errors:', errs.length ? errs.slice(0, 2) : 'none');
  await b.close();
})();
