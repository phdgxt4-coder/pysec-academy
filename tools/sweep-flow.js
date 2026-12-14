/* فحص سريع لكل الدروس الموجّهة: مفيش تجاوز أفقي على 360px، مفيش أخطاء صفحة، والخطوة الأولى بتمنع «التالي» قبل الفعل. */
const puppeteer = require('puppeteer-core');
const BASE = process.argv[2] || 'http://127.0.0.1:8123/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--lang=ar-EG'] });
  const p = await b.newPage();
  await p.setCacheEnabled(false);
  await p.setViewport({ width: 360, height: 780, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  let errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto(BASE, { waitUntil: 'domcontentloaded' });
  await sleep(600);
  const lessons = await p.evaluate(() => {
    const out = [];
    [['basics', window.PYSEC_BASICS], ['python', window.PYSEC_PYTHON], ['security', window.PYSEC_SECURITY], ['projects', window.PYSEC_PROJECTS]].forEach(([route, t]) => {
      (t.lessons || []).forEach(l => { if (l.flow) out.push([route, l.id]); });
    });
    return out;
  });
  const bad = [];
  for (const [route, id] of lessons) {
    errs = [];
    await p.goto('about:blank');
    await p.goto(BASE + '#/' + route + '/' + id, { waitUntil: 'domcontentloaded' });
    await p.waitForSelector('#flowHost .flow-body', { timeout: 25000 });
    await sleep(450);
    const r = await p.evaluate(() => {
      const de = document.documentElement;
      const nextBtn = document.querySelector('[data-f="next"]');
      const step = document.querySelector('.flow-opt, .flow-chips, .flow-run-row, .flow-note-card');
      return {
        overflow: de.scrollWidth - de.clientWidth,
        nextDisabled: nextBtn ? nextBtn.disabled : null,
        hasStep: !!step,
        title: (document.querySelector('.flow-title') || {}).textContent || '',
        emptyBox: !!document.querySelector('.flow-body') && document.querySelector('.flow-body').innerText.trim().length < 10
      };
    });
    if (r.overflow > 1 || errs.length || !r.hasStep || r.nextDisabled === false || r.emptyBox) {
      bad.push({ id, ...r, errs: errs.slice(0, 2) });
    }
    console.log((bad.length && bad[bad.length-1].id === id ? 'BAD ' : 'ok  ') + id + '  overflow=' + r.overflow + (r.nextDisabled === false ? ' NEXT_OPEN_AT_START' : ''));
  }
  console.log('\nlessons checked:', lessons.length, '| problems:', bad.length);
  if (bad.length) console.log(JSON.stringify(bad, null, 1));
  await b.close();
})();
