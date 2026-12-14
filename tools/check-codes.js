const puppeteer = require('puppeteer-core');
const fs = require('fs'), vm = require('vm');
const ctx = { window: {} }; vm.createContext(ctx);
['content/python.js'].forEach(f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx));
const ids = ['py-02', 'py-07', 'py-08', 'py-12'];
const codes = [];
ctx.window.PYSEC_PYTHON.lessons.filter(l => ids.includes(l.id)).forEach(l => {
  (l.sections || []).forEach((s, i) => { if (s.code) codes.push({ id: l.id + '#' + (i + 1) + ' ' + s.h, code: s.code }); });
  if (l.example) codes.push({ id: l.id + ' مثال', code: l.example.code });
});
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const p = await b.newPage();
  await p.goto('http://127.0.0.1:8123/#/python/py-02', { waitUntil: 'networkidle2' });
  await p.waitForFunction('window.PyRunner && window.PyRunner.isReady()', { timeout: 120000 });
  for (const c of codes) {
    const res = await p.evaluate(code => window.PyRunner.run(code), c.code);
    const out = res.ok ? String(res.out).trim().replace(/\n/g, ' ⏎ ').slice(0, 110) : 'ERROR: ' + String(res.err).split('\n').pop();
    console.log((res.ok ? 'OK   ' : 'FAIL ') + c.id + '  ->  ' + out);
  }
  await b.close();
})();
