const puppeteer = require('puppeteer-core');

(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  const base = process.argv[2] || 'http://127.0.0.1:8123/';
  const tag = process.argv[3] || 'flow';
  const out = {};
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  const st = () => p.evaluate(() => {
    const h = document.querySelector('#flowHost');
    if (!h) return { host: false };
    const next = h.querySelector('[data-f="next"]');
    return {
      title: (h.querySelector('.flow-title') || {}).textContent || '',
      next: next ? (next.disabled ? 'disabled' : 'enabled') : 'none',
      msg: (h.querySelector('.flow-msg') || {}).textContent || '',
      result: (h.querySelector('.flow-result') || {}).textContent || ''
    };
  });

  const load = async () => {
    await p.goto('about:blank');
    await p.goto(base + '#/basics/b-01', { waitUntil: 'domcontentloaded' });
    await p.waitForSelector('#flowHost .flow-body', { timeout: 30000 });
  };

  const waitNext = async (limitMs) => {
    const until = Date.now() + (limitMs || 25000);
    while (Date.now() < until) {
      const s = await st();
      if (s.next === 'enabled') return s;
      await sleep(250);
    }
    return st();
  };

  const tapOrder = (labels) => p.evaluate(async (labels) => {
    const h = document.querySelector('#flowHost');
    const pool = () => h.querySelectorAll('.flow-chips')[1];
    const missing = [];
    for (const label of labels) {
      const chip = Array.from(pool().querySelectorAll('.flow-chip')).find(x => x.textContent.includes(label));
      if (!chip) { missing.push(label); continue; }
      chip.click();
      await new Promise(r => setTimeout(r, 90));
    }
    return missing;
  }, labels);

  // ---- A) wrong order (fresh page)
  await load();
  await tapOrder(['صبّ', 'حطّ', 'استنى', 'سخّن']);
  out.wrongOrder = await st();
  await p.screenshot({ path: `/downloads/${tag}-1-wrong-order.png` });

  // ---- B) correct order and the rest
  await load();
  await tapOrder(['سخّن', 'حطّ', 'استنى', 'صبّ']);
  out.step1 = await waitNext();
  await p.screenshot({ path: `/downloads/${tag}-2-tap-ok.png` });

  // step 2: predict (wrong then right)
  await p.evaluate(() => document.querySelector('[data-f="next"]').click());
  await sleep(400);
  out.step2 = await p.evaluate(async () => {
    const h = document.querySelector('#flowHost');
    h.querySelectorAll('.flow-opt')[2].click();
    await new Promise(r => setTimeout(r, 250));
    const wrong = h.querySelector('.flow-result').textContent.slice(0, 80);
    h.querySelectorAll('.flow-opt')[0].click();
    return { wrong, title: (h.querySelector('.flow-title') || {}).textContent };
  });
  out.step2.after = (await waitNext(30000)).result.slice(0, 90);
  out.step2.next = (await st()).next;
  await p.screenshot({ path: `/downloads/${tag}-3-predict.png` });

  // step 3: run
  await p.evaluate(() => document.querySelector('[data-f="next"]').click());
  await sleep(400);
  await p.evaluate(() => document.querySelector('.flow-run-row .btn').click());
  out.step3 = (await waitNext(30000));
  out.step3.title = out.step3.title;
  await p.screenshot({ path: `/downloads/${tag}-4-run.png` });

  // step 4: blank editor — empty, mistake, recovery
  await p.evaluate(() => document.querySelector('[data-f="next"]').click());
  await sleep(400);
  out.step4 = await p.evaluate(async () => {
    const h = document.querySelector('#flowHost');
    const btn = h.querySelector('.flow-run-row .btn');
    btn.click();
    await new Promise(r => setTimeout(r, 600));
    return { empty: h.querySelector('.flow-result').textContent.slice(0, 120), title: (h.querySelector('.flow-title') || {}).textContent };
  });
  out.mistake = await p.evaluate(async () => {
    const h = document.querySelector('#flowHost');
    const ta = h.querySelector('textarea');
    ta.value = 'print(+isk';
    ta.dispatchEvent(new Event('input'));
    h.querySelector('.flow-run-row .btn').click();
    await new Promise(r => setTimeout(r, 5000));
    return { text: h.querySelector('.flow-result').textContent.slice(0, 200), hint: !h.querySelector('.flow-hintbox').hidden, next: h.querySelector('[data-f="next"]').disabled ? 'disabled' : 'enabled' };
  });
  await p.screenshot({ path: `/downloads/${tag}-5-mistake.png` });

  out.recover = await p.evaluate(async () => {
    const h = document.querySelector('#flowHost');
    const ta = h.querySelector('textarea');
    ta.value = 'print("مرحبا")';
    ta.dispatchEvent(new Event('input'));
    h.querySelector('.flow-run-row .btn').click();
    await new Promise(r => setTimeout(r, 5000));
    return { text: h.querySelector('.flow-result').textContent.slice(0, 90), next: h.querySelector('[data-f="next"]').disabled ? 'disabled' : 'enabled' };
  });
  await p.screenshot({ path: `/downloads/${tag}-6-recover.png` });

  // step 5: graded exercise
  await p.evaluate(() => document.querySelector('[data-f="next"]').click());
  await sleep(400);
  out.step5 = await p.evaluate(async () => {
    const h = document.querySelector('#flowHost');
    const ta = h.querySelector('textarea');
    ta.value = 'print("أهلاً")';
    ta.dispatchEvent(new Event('input'));
    h.querySelector('.flow-run-row .btn').click();
    await new Promise(r => setTimeout(r, 5000));
    const dump = Object.keys(localStorage).map(k => localStorage.getItem(k) || '').join(' ');
    return { text: h.querySelector('.flow-result').textContent.slice(0, 90), next: h.querySelector('[data-f="next"]').disabled ? 'disabled' : 'enabled', saved: /b-01-ex1/.test(dump) };
  });
  await p.screenshot({ path: `/downloads/${tag}-7-graded.png` });

  // final: summary step
  await p.evaluate(() => document.querySelector('[data-f="next"]').click());
  await sleep(400);
  out.last = await p.evaluate(() => ({
    title: document.querySelector('.flow-title').textContent,
    summary: (document.querySelector('.flow-note-card') || {}).textContent ? document.querySelector('.flow-note-card').textContent.slice(0, 80) : 'none',
    btn: document.querySelector('[data-f="next"]').textContent
  }));
  await p.screenshot({ path: `/downloads/${tag}-8-summary.png` });

  console.log(JSON.stringify(out, null, 1));
  console.log('page errors:', errs.length ? errs.slice(0, 3) : 'none');
  await b.close();
})();
