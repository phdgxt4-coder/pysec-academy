const fs = require('fs'), vm = require('vm');
const ctx = { window: {} }; vm.createContext(ctx);
['content/basics.js','content/python.js','content/security.js','content/projects.js'].forEach(f => vm.runInContext(fs.readFileSync(f,'utf8'), ctx));
const tracks = [ctx.window.PYSEC_BASICS, ctx.window.PYSEC_PYTHON, ctx.window.PYSEC_SECURITY, ctx.window.PYSEC_PROJECTS];
let total = 0; const empty = [], commentOnly = [], same = [], risky = [];
tracks.forEach(tr => (tr.lessons||[]).forEach(l => (l.exercises||[]).forEach(ex => {
  total++;
  const s = (ex.starter || '').trim();
  const codeLines = s.split('\n').map(x => x.trim()).filter(x => x && !x.startsWith('#'));
  if (!s) { empty.push(ex.id); return; }
  if (!codeLines.length) { commentOnly.push(ex.id); return; }
  if (s === (ex.solution || '').trim()) { same.push(ex.id); return; }
  // starter that already prints something concrete (looks like a solution)
  if (/\bprint\s*\(/.test(s) && (ex.solution || '').includes(s.split('\n').filter(x=>x.trim().startsWith('print')).join('\n'))) risky.push(ex.id);
})));
console.log('total exercises:', total);
console.log('empty starter:', empty.length, empty.join(','));
console.log('comment-only:', commentOnly.length, commentOnly.join(','));
console.log('identical to solution:', same.length, same.join(','));
console.log('contains solution prints:', risky.length, risky.join(','));
