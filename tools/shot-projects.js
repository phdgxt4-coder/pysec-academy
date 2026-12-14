const puppeteer = require('puppeteer-core');
const OUT = '/downloads';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
    args: ['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--lang=ar-EG'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));

  await p.goto('http://127.0.0.1:8123/#/', { waitUntil: 'networkidle2' });
  await p.waitForSelector('.tracks');
  await sleep(800);
  const cards = await p.$$eval('.track h3', e => e.map(x => x.textContent));
  console.log('home cards:', cards.join(' | '));
  await p.evaluate(() => { const t = [...document.querySelectorAll('.track')].pop(); if (t) t.scrollIntoView({ block: 'center' }); });
  await sleep(400);
  await p.screenshot({ path: OUT + '/80-home-projects.png' });

  await p.goto('http://127.0.0.1:8123/#/projects', { waitUntil: 'networkidle2' });
  await p.waitForSelector('.lesson-item');
  await sleep(500);
  console.log('project lessons:', await p.$$eval('.lesson-item', e => e.length));
  await p.screenshot({ path: OUT + '/81-projects-track.png' });

  await p.goto('http://127.0.0.1:8123/#/projects/p-02', { waitUntil: 'networkidle2' });
  await p.waitForSelector('#runExample');
  await p.waitForFunction('window.PyRunner && window.PyRunner.isReady()', { timeout: 120000 });
  await p.evaluate(() => document.querySelector('#runExample').click());
  await p.waitForFunction(() => { const o = document.querySelector('#exampleOut'); return o && !o.hidden && o.textContent.indexOf('عدد الصفوف') > -1; }, { timeout: 30000 });
  console.log('attack output:', (await p.$eval('#exampleOut', e => e.textContent)).replace(/\s+/g, ' ').slice(0, 120));
  await p.evaluate(() => document.querySelector('#exampleOut').scrollIntoView({ block: 'center' }));
  await sleep(500);
  await p.screenshot({ path: OUT + '/82-attack-run.png' });

  // solve p-02-ex1 for real through the UI
  await p.evaluate(() => {
    const card = document.querySelector('.exercise[data-ex="p-02-ex1"]');
    const ta = card.querySelector('textarea');
    const sol = window.PYSEC_PROJECTS.lessons[1].exercises[0].solution;
    ta.value = sol;
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    card.scrollIntoView({ block: 'center' });
  });
  await sleep(300);
  await p.evaluate(() => document.querySelector('.exercise[data-ex="p-02-ex1"] [data-act="check"]').click());
  await p.waitForFunction(() => {
    const c = document.querySelector('.exercise[data-ex="p-02-ex1"]');
    const ok = c.querySelector('.ex-ok');
    return ok && ok.textContent.indexOf('مطابقة') > -1;
  }, { timeout: 30000 }).then(() => console.log('p-02-ex1 graded correct')).catch(() => console.log('p-02-ex1 NOT graded'));
  await p.screenshot({ path: OUT + '/83-attack-graded.png' });
  console.log('errors:', errs.slice(0, 3).join(' | ') || 'none');
  await b.close();
})();
