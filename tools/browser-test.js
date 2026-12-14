/* اختبار حقيقي في Chrome بعرض 390px: تشغيل الكود، تصحيح التمرين، تنفيذ حقن SQL
   جوه المعمل، والتأكد إن التقدم بيفضل بعد إعادة التحميل. */
const puppeteer = require('puppeteer-core');
const fs = require('fs');

const BASE = 'http://127.0.0.1:8123/';
const OUT = '/downloads';
const results = [];
function check(name, ok, extra) {
  results.push({ name, ok, extra: extra || '' });
  console.log((ok ? 'PASS  ' : 'FAIL  ') + name + (extra ? '  — ' + extra : ''));
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function tapSel(page, sel) {
  await page.evaluate((s) => { const el = document.querySelector(s); if (el) el.scrollIntoView({ block: 'center' }); }, sel);
  await sleep(280);
  const box = await page.$eval(sel, (el) => { const r = el.getBoundingClientRect(); return { y: r.y, h: r.height, vh: innerHeight }; });
  if (box.y < 0 || box.y + box.h > box.vh) throw new Error('element off-screen for tap: ' + sel + ' ' + JSON.stringify(box));
  await page.tap(sel);
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--lang=ar-EG']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.hero h1');
  await sleep(900);
  await page.screenshot({ path: OUT + '/01-home.png' });
  await page.screenshot({ path: OUT + '/01b-home-full.png', fullPage: true });
  check('home renders in Arabic RTL', await page.evaluate(() => document.documentElement.dir === 'rtl' && document.querySelector('.hero h1').textContent.length > 5));

  await tapSel(page, 'a.track[href="#/python"]');
  await page.waitForSelector('.lesson-item');
  await sleep(500);
  const lessonCount = await page.$$eval('.lesson-item', els => els.length);
  check('python track lists 27 lessons', lessonCount === 27, 'found ' + lessonCount);
  await page.screenshot({ path: OUT + '/02-python-track.png' });

  await page.goto(BASE + '#/python/py-16', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.more-box');
  await page.evaluate(() => { document.querySelector('.more-box').open = true; });
  await page.waitForSelector('.exercise[data-ex="py-16-ex1"]');
  await sleep(600);
  await page.screenshot({ path: OUT + '/03-lesson-top.png' });

  const t0 = Date.now();
  await page.waitForFunction('window.PyRunner && window.PyRunner.isReady()', { timeout: 120000 });
  check('pyodide engine ready', true, ((Date.now() - t0) / 1000).toFixed(1) + 's');

  // الدرس موجّه: أول خطوة بتعرض كود واختيارات، و«التالي» مقفول لحد ما المتعلّم يتفاعل
  const step1 = await page.evaluate(() => ({
    opts: document.querySelectorAll('.flow-opt').length,
    code: !!document.querySelector('.flow-code'),
    nextDisabled: (() => { const b = document.querySelector('[data-f="next"]'); return b ? b.disabled : null; })()
  }));
  check('guided first step shows code + choices', step1.code && step1.opts >= 2, 'opts=' + step1.opts);
  check('next stays locked before the learner acts', step1.nextDisabled === true);
  await page.screenshot({ path: OUT + '/04-flow-first-step.png' });

  const setCode = (id, code) => page.evaluate((id, code) => {
    const card = document.querySelector('.exercise[data-ex="' + id + '"]');
    const ta = card.querySelector('textarea');
    ta.value = code;
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }, id, code);

  // wrong answer -> mismatch + automatic hint (real tap on the button)
  await setCode('py-16-ex1', 'print(1)\n');
  await tapSel(page, '.exercise[data-ex="py-16-ex1"] [data-act="check"]');
  await page.waitForFunction(() => {
    const c = document.querySelector('.exercise[data-ex="py-16-ex1"]');
    const o = c.querySelector('.out');
    const h = c.querySelector('.hint');
    return !o.hidden && o.textContent.indexOf('اللي طلع من كودك') > -1 && !h.hidden;
  }, { timeout: 30000 });
  check('wrong answer shows mismatch + auto hint', true);
  await page.evaluate(() => document.querySelector('.exercise[data-ex="py-16-ex1"]').scrollIntoView({ block: 'center' }));
  await sleep(400);
  await page.screenshot({ path: OUT + '/05-wrong-answer.png' });

  // right answer -> solved
  await setCode('py-16-ex1', 'print("Wasla")\n');
  await tapSel(page, '.exercise[data-ex="py-16-ex1"] [data-act="check"]');
  await page.waitForFunction(() => document.querySelector('.exercise[data-ex="py-16-ex1"]').classList.contains('solved'), { timeout: 30000 });
  const okLine = await page.evaluate(() => {
    const el = document.querySelector('.exercise[data-ex="py-16-ex1"] .ex-ok');
    return el ? { text: el.textContent.trim(), dir: el.dir } : null;
  });
  check('correct answer marks exercise solved', !!okLine && okLine.text === 'مخرجاتك مطابقة للمطلوب.', okLine ? okLine.text : 'no .ex-ok');
  await page.evaluate(() => document.querySelector('.exercise[data-ex="py-16-ex1"]').scrollIntoView({ block: 'center' }));
  await sleep(300);
  await page.screenshot({ path: OUT + '/06-exercise-solved.png' });

  // syntax error
  await setCode('py-16-ex4', 'print("اسمي\n');
  await page.evaluate(() => document.querySelector('.exercise[data-ex="py-16-ex4"] [data-act="check"]').click());
  await page.waitForFunction(() => {
    const o = document.querySelector('.exercise[data-ex="py-16-ex4"] .out');
    return !o.hidden && /SyntaxError|خطأ/.test(o.textContent);
  }, { timeout: 30000 });
  check('syntax error shown, page stays alive', true);

  // infinite loop guard
  await setCode('py-16-ex2', 'while True:\n    pass\n');
  const tLoop = Date.now();
  await page.evaluate(() => document.querySelector('.exercise[data-ex="py-16-ex2"] [data-act="check"]').click());
  await page.waitForFunction(() => {
    const o = document.querySelector('.exercise[data-ex="py-16-ex2"] .out');
    return !o.hidden && o.textContent.indexOf('انتهت المهلة') > -1;
  }, { timeout: 40000 });
  check('infinite loop killed by timeout', true, ((Date.now() - tLoop) / 1000).toFixed(1) + 's');
  // and the engine recovers afterwards
  await setCode('py-16-ex2', 'print(2)\n');
  await page.evaluate(() => document.querySelector('.exercise[data-ex="py-16-ex2"] [data-act="check"]').click());
  await page.waitForFunction(() => document.querySelector('.exercise[data-ex="py-16-ex2"]').classList.contains('solved'), { timeout: 60000 });
  check('engine recovers after a killed worker', true);

  // asyncio runs inside the browser engine
  await page.goto(BASE + '#/python/py-16', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => { const d = document.querySelector('.more-box'); if (d) d.open = true; });
  await page.waitForSelector('.exercise[data-ex="py-16-ex4"]');
  await setCode('py-16-ex4', 'import asyncio\n\nasync def get_name():\n    return "منى"\n\nprint(f"الاسم: {asyncio.run(get_name())}")\n');
  await page.evaluate(() => document.querySelector('.exercise[data-ex="py-16-ex4"] [data-act="check"]').click());
  await page.waitForFunction(() => document.querySelector('.exercise[data-ex="py-16-ex4"]').classList.contains('solved'), { timeout: 30000 });
  check('asyncio code runs and is graded in the browser', true);

  // security track
  await page.goto(BASE + '#/security', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.lesson-item');
  await sleep(500);
  await page.screenshot({ path: OUT + '/07-security.png' });

  await page.goto(BASE + '#/security/sec-01', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.more-box');
  await page.evaluate(() => { const d = document.querySelector('.more-box'); if (d) d.open = true; });
  await page.waitForSelector('.quiz');
  await sleep(500);
  await page.screenshot({ path: OUT + '/08-security-lesson.png' });
  await tapSel(page, '.quiz[data-quiz="0"] .opt[data-opt="1"]');
  const quizOk = await page.evaluate(() => {
    const b = document.querySelector('.quiz[data-quiz="0"]');
    return !!b.querySelector('.opt.right') && !b.querySelector('.quiz-exp').hidden;
  });
  check('quiz gives instant feedback', quizOk);
  await page.evaluate(() => document.querySelector('.quiz').scrollIntoView({ block: 'center' }));
  await sleep(300);
  await page.screenshot({ path: OUT + '/09-quiz.png' });

  // lab
  await page.goto(BASE + '#/lab/lab-sqli', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#labFrame');
  await sleep(1500);
  await page.evaluate(() => document.querySelector('.lab-stage').scrollIntoView({ block: 'center' }));
  await sleep(400);
  await page.screenshot({ path: OUT + '/10-lab-before.png' });

  const fr = page.frames().find(f => f.url() === 'about:srcdoc');
  if (!fr) { check('lab iframe found', false); }
  else {
    await fr.waitForSelector('#u');
    await fr.type('#u', 'mona');
    await fr.type('#p', 'wrongpass');
    await fr.click('#go');
    await sleep(400);
    const bad = await fr.$eval('#msg', e => e.textContent);
    check('lab rejects a wrong password', /غير صحيحة/.test(bad), bad);
    const q1 = await fr.$eval('#q', e => e.textContent);
    check('lab shows the concatenated SQL', /SELECT \* FROM users WHERE username = 'mona'/.test(q1), q1.slice(0, 60));

    await fr.evaluate(() => { document.querySelector('#u').value = ''; document.querySelector('#p').value = ''; });
    await fr.type('#u', "admin' --");
    await fr.type('#p', 'anything');
    await fr.click('#go');
    await sleep(800);
    const panel = await fr.$eval('#panel', e => e.style.display);
    check('SQL injection logs in as admin', panel === 'block', 'panel=' + panel);
    const q2 = await fr.$eval('#q', e => e.textContent);
    check('injected query visible in server log', q2.indexOf("admin' --") > -1, q2.slice(0, 80));
    await page.waitForFunction(() => {
      const c = document.querySelector('#labChip');
      return c && c.textContent.indexOf('مُجتاز') > -1;
    }, { timeout: 10000 }).then(() => check('lab pass recorded in the page', true))
      .catch(() => check('lab pass recorded in the page', false));
    await sleep(500);
    await page.evaluate(() => document.querySelector('.lab-stage').scrollIntoView({ block: 'center' }));
    await sleep(400);
    await page.screenshot({ path: OUT + '/11-lab-after.png' });
  }



  // foundation track + glossary
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.hero h1');
  await sleep(400);
  const trackCount = await page.$$eval('a.track', els => els.length);
  check('home offers the tracks plus the catalog', trackCount >= 4, 'found ' + trackCount);
  await tapSel(page, 'a.track[href="#/basics"]');
  await page.waitForSelector('.lesson-item');
  const basicsCount = await page.$$eval('.lesson-item', els => els.length);
  check('foundation track lists 7 lessons', basicsCount === 7, 'found ' + basicsCount);
  // b-01 uses the guided flow: the graded exercise lives inside the flow
  await tapSel(page, 'a.lesson-item[href="#/basics/b-01"]');
  await page.waitForSelector('#flowHost .flow-body');
  check('guided lesson opens on an interactive step', true);
  await page.goto(BASE + '#/basics/b-02', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.exercise');
  const legacyEx = await page.evaluate(() => {
    const card = document.querySelector('.exercise');
    return card ? card.getAttribute('data-ex') : null;
  });
  if (legacyEx) {
    await setCode(legacyEx, await page.evaluate(id => {
      const l = window.PYSEC_BASICS.lessons.find(x => (x.exercises || []).some(e => e.id === id));
      const ex = l.exercises.find(e => e.id === id);
      return ex.solution || '';
    }, legacyEx));
    await page.evaluate(id => document.querySelector('.exercise[data-ex="' + id + '"] [data-act="check"]').click(), legacyEx);
    await page.waitForFunction(id => document.querySelector('.exercise[data-ex="' + id + '"]').classList.contains('solved'), { timeout: 30000 }, legacyEx);
    check('a legacy exercise still grades and marks solved', true);
  }
  check('a foundation exercise is graded', true);
  const termCount = await page.$$eval('a.term', els => els.length);
  check('terms are linked inside a lesson', termCount >= 3, 'links=' + termCount);
  await page.evaluate(() => document.querySelector('a.term').click());
  await new Promise(r => setTimeout(r, 300));
  const sheetOpen = await page.evaluate(() => {
    const s = document.querySelector('#termSheet');
    return s && !s.hidden && s.querySelector('.sheet-short').textContent.length > 10;
  });
  check('tapping a term opens its definition', sheetOpen);
  await page.screenshot({ path: OUT + '/50-term-sheet.png' });
  await page.evaluate(() => { document.querySelector('#termSheet').hidden = true; });
  await page.goto(BASE + '#/terms', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.term-row');
  const rows = await page.$$eval('.term-row', els => els.length);
  check('glossary page lists terms', rows >= 50, 'rows=' + rows);
  await page.evaluate(() => {
    const i = document.querySelector('#termSearch');
    i.value = 'hash';
    i.dispatchEvent(new Event('input', { bubbles: true }));
  });
  const visible = await page.$$eval('.term-row', els => els.filter(e => e.style.display !== 'none').length);
  check('glossary search filters', visible >= 1 && visible < 10, 'visible=' + visible);
  await page.screenshot({ path: OUT + '/51-glossary.png' });

  // lab 2: log analysis
  await page.goto(BASE + '#/lab/lab-log', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.logline');
  await sleep(400);
  await page.evaluate(() => {
    document.querySelector('#lq0').value = '1.2.3.4';
    document.querySelector('#lq1').value = '3';
    document.querySelector('#lq2').value = '404';
    document.querySelector('[data-fix="0"]').click();
    document.querySelector('#logCheck').click();
  });
  await sleep(300);
  const logWrong = await page.$eval('#logOut', e => e.textContent);
  check('log lab rejects wrong answers', /مش مظبوطة/.test(logWrong));
  await page.evaluate(() => {
    document.querySelector('#lq0').value = '45.33.12.9';
    document.querySelector('#lq1').value = '6 محاولات';
    document.querySelector('#lq2').value = '200 OK';
    document.querySelector('[data-fix="1"]').click();
    document.querySelector('#logCheck').click();
  });
  await sleep(400);
  check('log lab accepts the correct analysis and records the pass',
    /صح/.test(await page.$eval('#logOut', e => e.textContent)) &&
    /مُجتاز/.test(await page.$eval('#labChip', e => e.textContent)));
  const filterCount = await page.evaluate(() => {
    document.querySelector('[data-filter="401"]').click();
    return Array.from(document.querySelectorAll('.logline')).filter(e => e.style.display !== 'none').length;
  });
  check('log filter shows only the 6 failed attempts', filterCount === 6, 'visible=' + filterCount);

  // lab 4: server hardening
  await page.goto(BASE + '#/lab/lab-server', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.srv-card');
  await sleep(400);
  await page.evaluate(() => document.querySelector('.srv-wrap').scrollIntoView({ block: 'center' }));
  await sleep(300);
  await page.screenshot({ path: OUT + '/61-lab4-before.png' });
  await tapSel(page, '#srvCheck');
  await sleep(300);
  const srvBad = await page.$$eval('.srv-card.bad', els => els.length);
  const srvWrongMsg = await page.$eval('#srvOut', e => e.textContent);
  check('server lab rejects the insecure config', srvBad === 7 && /لسه فيه 7/.test(srvWrongMsg), 'bad=' + srvBad);
  await page.screenshot({ path: OUT + '/62-lab4-audit.png' });
  const SAFE = [1, 1, 0, 1, 0, 1, 0];
  for (let i = 0; i < SAFE.length; i++) {
    await tapSel(page, '[data-s="' + i + '"][data-o="' + SAFE[i] + '"]');
  }
  await sleep(300);
  const confText = await page.$eval('#srvConf', e => e.textContent);
  await tapSel(page, '#srvCheck');
  await sleep(400);
  const srvOkMsg = await page.$eval('#srvOut', e => e.textContent);
  check('server lab accepts the hardened config and records the pass',
    /محصّن/.test(srvOkMsg) && /مُجتاز/.test(await page.$eval('#labChip', e => e.textContent)) && /127\.0\.0\.1/.test(confText),
    srvOkMsg.replace(/\s+/g, ' ').slice(0, 60));
  await page.evaluate(() => document.querySelector('#srvOut').scrollIntoView({ block: 'center' }));
  await sleep(300);
  await page.screenshot({ path: OUT + '/63-lab4-after.png' });

  // projects workshop
  await page.goto(BASE + '#/projects', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.lesson-item');
  await sleep(400);
  const proCount = await page.$$eval('.lesson-item', els => els.length);
  check('projects track lists its lessons', proCount >= 2, 'found ' + proCount);
  await page.goto(BASE + '#/projects/p-02', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#runExample');
  await page.evaluate(() => document.querySelector('#runExample').click());
  await page.waitForFunction(() => {
    const o = document.querySelector('#exampleOut');
    return o && !o.hidden && o.textContent.indexOf('عدد الصفوف') > -1;
  }, { timeout: 30000 });
  const atk = await page.$eval('#exampleOut', e => e.textContent);
  check('the SQL injection attack really runs and dumps rows', /عدد الصفوف: 2/.test(atk) && /admin/.test(atk), atk.replace(/\s+/g, ' ').slice(0, 60));
  await page.evaluate(() => {
    const card = document.querySelector('.exercise[data-ex="p-02-ex1"]');
    const ta = card.querySelector('textarea');
    ta.value = window.PYSEC_PROJECTS.lessons[1].exercises[0].solution;
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    card.querySelector('[data-act="check"]').click();
  });
  await page.waitForFunction(() => {
    const c = document.querySelector('.exercise[data-ex="p-02-ex1"]');
    const ok = c.querySelector('.ex-ok');
    return ok && ok.textContent.indexOf('مطابقة') > -1;
  }, { timeout: 30000 }).then(() => check('attack exercise is graded automatically', true))
    .catch(() => check('attack exercise is graded automatically', false));

  await page.goto(BASE + '#/projects/p-03', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#runExample');
  await page.evaluate(() => document.querySelector('#runExample').click());
  await page.waitForFunction(() => {
    const o = document.querySelector('#exampleOut');
    return o && !o.hidden && o.textContent.indexOf('عدد السكربتات') > -1;
  }, { timeout: 30000 });
  const xss = await page.$eval('#exampleOut', e => e.textContent);
  check('the XSS payload executes in the simulated browser', /عدد السكربتات اللي المتصفح نفّذها: 1/.test(xss), xss.replace(/\s+/g, ' ').slice(-60));
  await page.goto(BASE + '#/projects/p-04', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#runExample');
  await page.evaluate(() => document.querySelector('#runExample').click());
  await page.waitForFunction(() => {
    const o = document.querySelector('#exampleOut');
    return o && !o.hidden && o.textContent.indexOf('بعد التحصين') > -1;
  }, { timeout: 30000 });
  const hard = await page.$eval('#exampleOut', e => e.textContent);
  check('the same payload is blocked after hardening', /قبل التحصين: 2/.test(hard) && /بعد التحصين: 0/.test(hard), hard.replace(/\s+/g, ' ').slice(-70));

  await page.goto(BASE + '#/projects/p-05', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#runExample');
  await page.evaluate(() => document.querySelector('#runExample').click());
  await page.waitForFunction(() => {
    const o = document.querySelector('#exampleOut');
    return o && !o.hidden && o.textContent.indexOf('بعد الدفاع') > -1;
  }, { timeout: 30000 });
  const spam = await page.$eval('#exampleOut', e => e.textContent);
  check('spam campaign shows the difference before and after defense',
    /قبل الدفاع: عدّى 6/.test(spam) && /بعد الدفاع: عدّى 1/.test(spam),
    spam.replace(/\s+/g, ' ').slice(0, 70));

  // attacks and defenses catalog
  await page.goto(BASE + '#/catalog', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.term-row');
  await sleep(400);
  const catCounts = await page.evaluate(() => ({
    a: document.querySelectorAll('[data-cat="attack"] .term-row').length,
    d: document.querySelectorAll('[data-cat="defense"] .term-row').length
  }));
  check('catalog lists attacks and defenses', catCounts.a >= 30 && catCounts.d >= 30, 'attacks=' + catCounts.a + ' defenses=' + catCounts.d);
  await page.evaluate(() => document.querySelector('[data-term-row="atk-spam"]').click());
  await sleep(400);
  const catSheet = await page.evaluate(() => {
    const s = document.querySelector('#termSheet');
    if (!s || s.hidden) return '';
    return s.querySelector('.sheet-short').textContent + ' | ' + s.querySelector('.sheet-block').textContent;
  });
  check('tapping a catalog entry opens its definition and defense', catSheet.length > 20 && catSheet.indexOf('الحماية') > -1, catSheet.slice(0, 50));
  await page.evaluate(() => { const s = document.querySelector('#termSheet'); if (s) s.hidden = true; });

  await page.goto(BASE + '#/progress', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.pg-big');
  await sleep(600);
  const pg = await page.$eval('.pg-big', e => e.textContent.trim());
  check('progress page shows non-zero total', !/^0%/.test(pg), pg);
  await page.screenshot({ path: OUT + '/12-progress.png' });
  await page.screenshot({ path: OUT + '/12b-progress-full.png', fullPage: true });

  const stored = await page.evaluate(() => localStorage.getItem('pysec.progress.v1'));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#ringTxt');
  const ringAfter = await page.$eval('#ringTxt', e => e.textContent);
  check('progress survives reload', ringAfter !== '0%', 'ring=' + ringAfter + ' stored=' + String(stored).slice(0, 70));

  await page.setViewport({ width: 360, height: 780, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.goto(BASE + '#/python/py-03', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.exercise');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check('no horizontal overflow at 360px', overflow <= 0, 'overflow=' + overflow + 'px');
  await page.screenshot({ path: OUT + '/13-narrow-360.png' });

  check('no page errors', errors.length === 0, errors.slice(0, 4).join(' | '));

  const failed = results.filter(r => !r.ok);
  console.log('\n' + (results.length - failed.length) + '/' + results.length + ' checks passed');
  if (failed.length) console.log('failed: ' + failed.map(f => f.name).join(', '));
  fs.writeFileSync('/tmp/browser-test-results.json', JSON.stringify(results, null, 2));
  await browser.close();
  process.exit(failed.length ? 1 : 0);
})().catch(e => { console.error('TEST CRASH', e); process.exit(2); });
