const fs = require('fs'), vm = require('vm');
const files = ['content/basics.js','content/python.js','content/security.js','content/projects.js'];
const ctx = { window: {} }; vm.createContext(ctx);
files.forEach(f => vm.runInContext(fs.readFileSync(f,'utf8'), ctx));
const tracks = [ctx.window.PYSEC_BASICS, ctx.window.PYSEC_PYTHON, ctx.window.PYSEC_SECURITY, ctx.window.PYSEC_PROJECTS];
const report = [];
tracks.forEach(tr => (tr.lessons||[]).forEach(l => (l.exercises||[]).forEach(ex => {
  const st = (ex.starter||'').trim(), sol = (ex.solution||'').trim();
  if (!st || !sol) return;
  const sl = st.split('\n').map(x=>x.trim()).filter(Boolean);
  const so = sol.split('\n').map(x=>x.trim()).filter(Boolean);
  const missing = so.filter(x => !sl.includes(x));
  const extra = sl.filter(x => !so.includes(x));
  if (extra.length === 0 && missing.length <= 2) report.push({ id: ex.id, missing: missing });
})));
console.log('near-solution starters:', report.length);
report.forEach(r => console.log('  ' + r.id + '  missing=' + JSON.stringify(r.missing)));
