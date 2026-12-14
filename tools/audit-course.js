const fs = require('fs'), vm = require('vm');
const ctx = { window: {} }; vm.createContext(ctx);
['content/glossary.js','content/basics.js','content/python.js','content/security.js'].forEach(f => vm.runInContext(fs.readFileSync(f,'utf8'), ctx));
const G = ctx.window.PYSEC_GLOSSARY || [];
const known = new Set();
G.forEach(t => { [t.en, t.ar].concat(t.alias || []).forEach(x => x && known.add(String(x).toLowerCase())); });
const tracks = [ctx.window.PYSEC_BASICS, ctx.window.PYSEC_PYTHON, ctx.window.PYSEC_SECURITY].filter(Boolean);

function plain(h){ return String(h||'').replace(/<[^>]+>/g,' '); }
const missingQuiz = [], thinQuiz = [], gaps = new Map();
tracks.forEach(tr => (tr.lessons||[]).forEach(l => {
  const q = (l.quiz||[]).length;
  if (!q) missingQuiz.push(tr.id + '/' + l.id);
  else if (q < 2) thinQuiz.push(tr.id + '/' + l.id + ' (' + q + ')');
  const prose = [l.goal, (l.sections||[]).map(s => plain(s.p)).join(' '), (l.quiz||[]).map(x => plain(x.q)).join(' ')].join(' ');
  (prose.match(/\b[A-Za-z][A-Za-z0-9_.#\-]{2,}\b/g) || []).forEach(w => {
    const k = w.toLowerCase().replace(/[.#\-]+$/,'');
    if (known.has(k)) return;
    if (!gaps.has(w)) gaps.set(w, new Set());
    gaps.get(w).add(tr.id + '/' + l.id);
  });
}));
console.log('lessons:', tracks.map(t => t.id + '=' + (t.lessons||[]).length).join(' '), '| glossary terms:', G.length);
console.log('NO QUIZ:', missingQuiz.join(', ') || 'none');
console.log('1-QUESTION QUIZ:', thinQuiz.join(', ') || 'none');
const sorted = [...gaps.entries()].sort((a,b) => b[1].size - a[1].size);
console.log('--- terms used in prose but not in glossary: ' + sorted.length);
sorted.slice(0, 120).forEach(([w, set]) => console.log('  ' + w + '  [' + set.size + ']  ' + [...set].slice(0,3).join(' ')));
