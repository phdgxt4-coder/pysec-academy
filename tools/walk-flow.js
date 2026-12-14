/* محرّك عام: يمشي على أي درس موجّه (flow) ويستخدم بيانات الدرس نفسه للتحقق. */
const puppeteer = require('puppeteer-core');

(async () => {
  const lessonId = process.argv[2] || 'b-01';
  const base = process.argv[3] || 'http://127.0.0.1:8123/';
  const tag = process.argv[4] || lessonId;
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const p = await b.newPage();
  await p.setCacheEnabled(false);
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  await p.goto('about:blank');
  const route = lessonId.indexOf('py-') === 0 ? 'python' : (lessonId.indexOf('p-') === 0 ? 'projects' : (lessonId.indexOf('sec-') === 0 ? 'security' : 'basics'));
  await p.goto(base + '#/' + route + '/' + lessonId, { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('#flowHost .flow-body', { timeout: 30000 });

  const steps = await p.evaluate(id => {
    const tracks = [window.PYSEC_BASICS, window.PYSEC_PYTHON, window.PYSEC_PROJECTS, window.PYSEC_SECURITY].filter(Boolean);
    let l = null;
    tracks.forEach(t => { const hit = (t.lessons || []).find(x => x.id === id); if (hit) l = hit; });
    if (!l) return [];
    return (l.flow || []).map(s => {
      const ex = s.ex ? (l.exercises || []).find(e => e.id === s.ex) : null;
      return {
        type: s.type,
        answer: s.answer === undefined ? null : s.answer,
        expected: s.expected || null,
        check: s.check || null,
        solution: ex && ex.solution ? ex.solution : null
      };
    });
  }, lessonId);

  console.log('steps:', JSON.stringify(steps.map(x => x.type)));
  const log = [];
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i];
    const before = await p.evaluate(() => (document.querySelector('.flow-title') || {}).textContent);
    if (s.type === 'tap') {
      await p.evaluate(async (ans) => {
        const h = document.querySelector('#flowHost');
        const pool = () => h.querySelectorAll('.flow-chips')[1];
        for (const label of ans) {
          const chip = Array.from(pool().querySelectorAll('.flow-chip')).find(x => x.textContent.includes(label));
          if (chip) { chip.click(); await new Promise(r => setTimeout(r, 80)); }
        }
      }, s.answer);
    } else if (s.type === 'predict') {
      await p.evaluate(async (idx) => {
        const h = document.querySelector('#flowHost');
        h.querySelectorAll('.flow-opt')[idx].click();
        await new Promise(r => setTimeout(r, 300));
      }, s.answer);
    } else if (s.type === 'run') {
      await p.evaluate(() => document.querySelector('.flow-run-row .btn').click());
    } else if (s.type === 'edit') {
      const code = s.check === 'nonempty' ? 'print("تجربة من المتعلّم")' : (s.solution || ('print(' + JSON.stringify(String(s.expected || '')) + ')'));
      await p.evaluate(async (code) => {
        const h = document.querySelector('#flowHost');
        const ta = h.querySelector('textarea');
        ta.value = code;
        ta.dispatchEvent(new Event('input'));
        h.querySelector('.flow-run-row .btn').click();
      }, code);
    }
    // انتظر التالي يتفتح (إلا في خطوة الشرح)
    let ok = false;
    for (let k = 0; k < 100; k++) {
      const st = await p.evaluate(() => {
        const btn = document.querySelector('[data-f="next"]');
        return { enabled: btn && !btn.disabled, msg: (document.querySelector('.flow-msg') || {}).textContent || '', res: (document.querySelector('.flow-result') || {}).textContent || '' };
      });
      if (st.enabled) { ok = true; log.push({ step: i + 1, type: s.type, title: before, ok: true, res: st.res.slice(0, 60) }); break; }
      await sleep(300);
    }
    if (!ok) log.push({ step: i + 1, type: s.type, title: before, ok: false });
    if (i < steps.length - 1) {
      await p.evaluate(() => document.querySelector('[data-f="next"]').click());
      await sleep(400);
    }
  }

  await p.screenshot({ path: `/downloads/${tag}-flow-end.png`, fullPage: false });
  const solved = await p.evaluate(() => Object.keys(localStorage).map(k => localStorage.getItem(k) || '').join(' '));
  console.log(JSON.stringify({ lesson: lessonId, steps: steps.length, log, savedGraded: new RegExp(lessonId + '-ex').test(solved), errs: errs.slice(0, 3) }, null, 1));
  await b.close();
})();
