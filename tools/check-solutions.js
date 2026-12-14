const puppeteer = require('puppeteer-core');
const fs = require('fs'), vm = require('vm');
const ctx = { window: {} }; vm.createContext(ctx);
['content/basics.js','content/python.js','content/security.js','content/projects.js'].forEach(f => vm.runInContext(fs.readFileSync(f,'utf8'), ctx));
const tracks = [ctx.window.PYSEC_BASICS, ctx.window.PYSEC_PYTHON, ctx.window.PYSEC_SECURITY, ctx.window.PYSEC_PROJECTS].filter(Boolean);
const items = [];
tracks.forEach(tr => (tr.lessons||[]).forEach(l => (l.exercises||[]).forEach(ex => {
  if (ex.solution != null && ex.expected != null) items.push({ id: tr.id + '/' + l.id + '/' + ex.id, code: ex.solution, expected: ex.expected });
})));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
  const p = await b.newPage();
  await p.goto('http://127.0.0.1:8123/#/python/py-01', { waitUntil: 'networkidle2' });
  await p.waitForFunction('window.PyRunner && window.PyRunner.isReady()', { timeout: 100000 });
  let bad = 0;
  for (const it of items) {
    const res = await p.evaluate(code => window.PyRunner.run(code), it.code);
    const got = res && res.ok ? String(res.out).replace(/\r/g, '').replace(/\s+$/,'') : 'ERROR: ' + String((res && res.err) || '').split('\n').filter(Boolean).pop();
    const want = String(it.expected).replace(/\r/g, '').replace(/\s+$/,'');
    if (got !== want) { bad++; console.log('MISMATCH ' + it.id + '  want=' + JSON.stringify(want.slice(0,70)) + '  got=' + JSON.stringify(got.slice(0,70))); }
  }
  console.log('exercises compared:', items.length, 'mismatches:', bad);
  await b.close();
})();
