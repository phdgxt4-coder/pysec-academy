/* Pyodide worker: boots CPython (WebAssembly) once, then executes learner code
   with stdout captured, returning { ok, out, err } to the page.
   The runner is async so top-level `await` and asyncio code work as well. */
'use strict';

var PYODIDE_VERSION = '0.28.2';
var BASE = 'https://cdn.jsdelivr.net/pyodide/v' + PYODIDE_VERSION + '/full/';
var pyodide = null;
var bootStarted = false;

var HELPER = [
  'import sys, io, traceback, builtins, ast, os',
  '_LIB = "/tmp/userlibs"',
  'os.makedirs(_LIB, exist_ok=True)',
  'if _LIB not in sys.path:',
  '    sys.path.insert(0, _LIB)',
  'def _purge_user_modules():',
  '    for _name in list(sys.modules):',
  '        _f = getattr(sys.modules.get(_name), "__file__", None)',
  '        if _f and str(_f).startswith(_LIB):',
  '            del sys.modules[_name]',
  'async def __run_user_code_async(__code):',
  '    _purge_user_modules()',
  '    __buf = io.StringIO()',
  '    __old_out, __old_err = sys.stdout, sys.stderr',
  '    sys.stdout = __buf',
  '    sys.stderr = __buf',
  '    __ok = True',
  '    __err = ""',
  '    try:',
  '        __co = compile(__code, "<code>", "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)',
  '        __res = eval(__co, {"__name__": "__main__", "__builtins__": builtins})',
  '        if __res is not None and hasattr(__res, "__await__"):',
  '            await __res',
  '    except SystemExit:',
  '        pass',
  '    except BaseException:',
  '        __ok = False',
  '        __err = traceback.format_exc()',
  '    finally:',
  '        sys.stdout, sys.stderr = __old_out, __old_err',
  '    return (__ok, __buf.getvalue(), __err)'
].join('\n');

var PRELOAD = ['pyodide.js', 'pyodide.asm.js', 'pyodide.asm.wasm', 'python_stdlib.zip'];
var lastPosted = 0;

function postProgress(loaded, total) {
  self.postMessage({ type: 'progress', loaded: loaded, total: total });
}

var TOTAL_BYTES = 12152943;

async function preloadFiles() {
  var urls = PRELOAD.map(function (f) { return BASE + f; });
  postProgress(0, TOTAL_BYTES);
  var loaded = 0;
  for (var j = 0; j < urls.length; j++) {
    var res = await fetch(urls[j]);
    if (!res.ok) throw new Error('HTTP ' + res.status + ' على ' + PRELOAD[j]);
    if (!res.body || !res.body.getReader) { loaded += 1; postProgress(loaded, TOTAL_BYTES); continue; }
    var reader = res.body.getReader();
    while (true) {
      var chunk = await reader.read();
      if (chunk.done) break;
      loaded += chunk.value ? chunk.value.length : 0;
      if (loaded - lastPosted > 120000) { lastPosted = loaded; postProgress(loaded, TOTAL_BYTES); }
    }
    postProgress(loaded, TOTAL_BYTES);
  }
  return loaded;
}

function boot() {
  if (bootStarted) return;
  bootStarted = true;
  self.postMessage({ type: 'booting', stage: 'download' });
  preloadFiles().then(function () {
    try {
      importScripts(BASE + 'pyodide.js');
    } catch (err) {
      self.postMessage({ type: 'error-boot', message: 'فشل تحميل ملفات المحرّك: ' + (err && err.message ? err.message : err) });
      return;
    }
    self.postMessage({ type: 'booting', stage: 'start' });
    return loadPyodide({ indexURL: BASE }).then(function (py) {
      pyodide = py;
      py.runPython(HELPER);
      self.postMessage({ type: 'ready', version: PYODIDE_VERSION });
    });
  }).catch(function (err) {
    self.postMessage({ type: 'error-boot', message: (err && err.message ? err.message : String(err)) });
  });
}

async function runCode(id, code) {
  if (!pyodide) {
    self.postMessage({ id: id, ok: false, out: '', err: 'محرّك بايثون لم يجهز بعد.', notReady: true });
    return;
  }
  var proxy = null;
  try {
    /* بعض الوحدات مش مدمجة في المحرّك الأساسي (زي sqlite3) وبتتحمّل عند أول استخدام */
    if (/\bsqlite3\b/.test(code)) {
      try {
        self.postMessage({ type: 'pkg', id: id, name: 'sqlite3' });
        await pyodide.loadPackage('sqlite3');
      } catch (e0) { /* هنحاول التشغيل عادي، والخطأ هيظهر للمستخدم */ }
    }
    pyodide.globals.set('__USER_CODE__', code);
    proxy = await pyodide.runPythonAsync('await __run_user_code_async(__USER_CODE__)');
    var arr = proxy.toJs();
    self.postMessage({ id: id, ok: !!arr[0], out: arr[1] || '', err: arr[2] || '' });
  } catch (err) {
    self.postMessage({ id: id, ok: false, out: '', err: 'مشكلة داخل المشغّل: ' + (err && err.message ? err.message : err) });
  } finally {
    if (proxy && proxy.destroy) { try { proxy.destroy(); } catch (e2) { /* ignore */ } }
    try { pyodide.globals.delete('__USER_CODE__'); } catch (e3) { /* ignore */ }
  }
}

self.onmessage = function (e) {
  var d = e.data || {};
  if (d.type === 'init') { boot(); return; }
  if (d.type !== 'run') return;
  runCode(d.id, d.code);
};
