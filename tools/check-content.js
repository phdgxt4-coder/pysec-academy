/* أداة تحقق محلية: تتأكد إن حل كل تمرين بيطلّع المخرجات المتوقعة بالظبط،
   وإن الكود الابتدائي مش بيطلّعها (يعني التمرين مش هيتحل لوحده). */
const fs = require('fs');
const { execFileSync } = require('child_process');

global.window = {};
eval(fs.readFileSync(__dirname + '/../content/python.js', 'utf8'));
eval(fs.readFileSync(__dirname + '/../content/basics.js', 'utf8'));
const PY = { lessons: global.window.PYSEC_BASICS.lessons.concat(global.window.PYSEC_PYTHON.lessons) };

function run(code) {
  try {
    return { ok: true, out: execFileSync('python3', ['-c', code], { encoding: 'utf8', timeout: 10000 }) };
  } catch (e) {
    return { ok: false, out: String(e.stdout || ''), err: String(e.stderr || e.message) };
  }
}
const norm = (s) => String(s || '').replace(/\r\n/g, '\n').split('\n').map(l => l.replace(/[ \t]+$/, '')).join('\n').replace(/^\n+/, '').replace(/\n+$/, '');

let fail = 0, total = 0;
for (const lesson of PY.lessons) {
  for (const ex of lesson.exercises) {
    total++;
    const sol = run(ex.solution);
    const starter = run(ex.starter);
    const okSol = sol.ok && norm(sol.out) === norm(ex.expected);
    const starterPasses = starter.ok && norm(starter.out) === norm(ex.expected);
    if (!okSol) { fail++; console.log('FAIL solution', ex.id, '\n  want:', JSON.stringify(ex.expected), '\n  got :', JSON.stringify(norm(sol.out)), sol.ok ? '' : '\n  err: ' + (sol.err || '').split('\n').slice(-2).join(' ')); }
    if (starterPasses) { fail++; console.log('FAIL starter already passes', ex.id); }
    if (okSol && !starterPasses) console.log('ok  ', ex.id, JSON.stringify(norm(sol.out)).slice(0, 60));
  }
  // quiz sanity
  if (lesson.quiz) lesson.quiz.forEach((q, i) => {
    if (typeof q.answer !== 'number' || !q.options[q.answer]) { fail++; console.log('FAIL quiz', lesson.id, i); }
  });
}
console.log(`\n${total} exercises checked, ${fail} problems`);
process.exit(fail ? 1 : 0);
