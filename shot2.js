const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  const base = 'https://phdgxt4-coder.github.io/pysec-academy/';

  // A) lesson py-20 with repo simulation, run a few git commands
  await p.goto(base + '#/python/py-20', { waitUntil: 'networkidle2' });
  await p.waitForFunction('window.PyRunner && window.PyRunner.isReady()', { timeout: 120000 });
  const repo = await p.evaluate(async () => {
    const host = document.querySelector('#simHost');
    if (!host) return 'no sim';
    const inp = host.querySelector('[data-r="cmd"]'), send = host.querySelector('[data-r="send"]');
    for (const c of ['git init','git status']) { inp.value = c; send.click(); await new Promise(r=>setTimeout(r,100)); }
    host.scrollIntoView({ block: 'start' });
    return 'ok';
  });
  await new Promise(r => setTimeout(r, 800));
  await p.screenshot({ path: '/downloads/120-py20-repo-sim.png' });

  // B) sim lab: flood running + defense
  await p.goto(base + '#/sim', { waitUntil: 'networkidle2' });
  await p.waitForFunction('window.PyRunner && window.PyRunner.isReady()', { timeout: 120000 });
  const flood = await p.evaluate(async () => {
    const host = document.querySelector('#simFlood');
    host.querySelector('[data-f="toggle"]').click();
    await new Promise(r => setTimeout(r, 3500));
    const before = [...host.querySelectorAll('.sim-stat b')].map(b => b.textContent).join(' | ');
    // apply defense
    host.querySelector('[data-f="defCode"]').value = 'def allow(req):\n    # اسمح بـ 20 طلب بس لكل عنوان\n    return req["ts"] % 3 == 0\n';
    host.querySelector('[data-f="applyDef"]').click();
    await new Promise(r => setTimeout(r, 3000));
    const defOut = host.querySelector('[data-f="defOut"]').textContent.slice(0,120);
    const after = [...host.querySelectorAll('.sim-stat b')].map(b => b.textContent).join(' | ');
    host.scrollIntoView({ block: 'start' });
    return { before, after, defOut };
  });
  await new Promise(r => setTimeout(r, 600));
  await p.screenshot({ path: '/downloads/121-sim-flood-defense.png' });

  // C) sqli sim after fix
  const sql = await p.evaluate(async () => {
    const host = document.querySelector('#simSql');
    host.querySelector('[data-s="payload"]').click();
    host.querySelector('[data-s="run"]').click();
    await new Promise(r => setTimeout(r, 4000));
    const t = host.querySelector('[data-s="out"]').textContent.slice(0,80);
    host.scrollIntoView({ block: 'start' });
    return t;
  });
  await new Promise(r => setTimeout(r, 500));
  await p.screenshot({ path: '/downloads/122-sim-sqli.png' });
  console.log(JSON.stringify({ repo, flood, sql, errs: errs.slice(0,3) }, null, 1));
  await b.close();
})();
