const puppeteer = require('puppeteer-core');
const fs = require('fs'), vm = require('vm');
const ctx = { window: {} }; vm.createContext(ctx);
['content/basics.js','content/python.js','content/security.js','content/projects.js'].forEach(f => vm.runInContext(fs.readFileSync(f,'utf8'), ctx));
const tracks = [ctx.window.PYSEC_BASICS, ctx.window.PYSEC_PYTHON, ctx.window.PYSEC_PROJECTS].filter(Boolean);
const codes = [];
tracks.forEach(tr => (tr.lessons||[]).forEach(l => {
  (l.sections||[]).forEach((s,i) => { if (s.code) codes.push({id: tr.id+'/'+l.id+' S'+(i+1), code: s.code}); });
  if (l.example && l.example.code) codes.push({id: tr.id+'/'+l.id+' EX', code: l.example.code});
  (l.exercises||[]).forEach(ex => { if (ex.solution) codes.push({id: tr.id+'/'+l.id+' SOL '+(ex.id||''), code: ex.solution}); });
}));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
  const p = await b.newPage();
  await p.goto('http://127.0.0.1:8123/#/python/py-01', { waitUntil: 'networkidle2' });
  await p.waitForFunction('window.PyRunner && window.PyRunner.isReady()', { timeout: 100000 });
  let ok = 0, fail = 0;
  for (const c of codes) {
    let res;
    try { res = await p.evaluate(code => window.PyRunner.run(code), c.code); }
    catch (e) { res = { ok: false, err: 'evaluate: ' + e.message }; }
    if (res && res.ok) ok++;
    else { fail++; console.log('FAIL ' + c.id + '  ->  ' + String((res && res.err) || '').split('\n').filter(Boolean).pop()); }
  }
  console.log('codes:', codes.length, 'ok:', ok, 'fail:', fail);
  await b.close();
})();
