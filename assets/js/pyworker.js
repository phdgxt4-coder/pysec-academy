/* Pyodide worker: boots CPython (WebAssembly) once, then executes learner code
   with stdout captured, returning { ok, out, err } to the page. */
'use strict';

var PYODIDE_VERSION = '0.28.2';
var BASE = 'https://cdn.jsdelivr.net/pyodide/v' + PYODIDE_VERSION + '/full/';
var pyodide = null;
var bootStarted = false;

var HELPER = [
  'import sys, io, traceback, builtins',
  'def __run_user_code(__code):',
  '    __buf = io.StringIO()',
  '    __old_out, __old_err = sys.stdout, sys.stderr',
  '    sys.stdout = __buf',
  '    sys.stderr = __buf',
  '    __ok = True',
  '    __err = ""',
  '    try:',
  '        exec(compile(__code, "<code>", "exec"), {"__name__": "__main__", "__builtins__": builtins})',
  '    except SystemExit:',
  '        pass',
  '    except BaseException:',
  '        __ok = False',
  '        __err = traceback.format_exc()',
  '    finally:',
  '        sys.stdout, sys.stderr = __old_out, __old_err',
  '    return (__ok, __buf.getvalue(), __err)'
].join('\n');

function boot() {
  if (bootStarted) return;
  bootStarted = true;
  self.postMessage({ type: 'booting', stage: 'download' });
  try {
    importScripts(BASE + 'pyodide.js');
  } catch (err) {
    self.postMessage({ type: 'error-boot', message: 'load failed: ' + (err && err.message ? err.message : err) });
    return;
  }
  self.postMessage({ type: 'booting', stage: 'start' });
  loadPyodide({ indexURL: BASE }).then(function (py) {
    pyodide = py;
    py.runPython(HELPER);
    self.postMessage({ type: 'ready', version: PYODIDE_VERSION });
  }).catch(function (err) {
    self.postMessage({ type: 'error-boot', message: 'boot failed: ' + (err && err.message ? err.message : err) });
  });
}

self.onmessage = function (e) {
  var d = e.data || {};
  if (d.type === 'init') { boot(); return; }
  if (d.type !== 'run') return;
  if (!pyodide) {
    self.postMessage({ id: d.id, ok: false, out: '', err: 'محرّك بايثون لم يجهز بعد.', notReady: true });
    return;
  }
  var proxy = null;
  try {
    var fn = pyodide.globals.get('__run_user_code');
    proxy = fn(d.code);
    var arr = proxy.toJs();
    self.postMessage({ id: d.id, ok: !!arr[0], out: arr[1] || '', err: arr[2] || '' });
  } catch (err) {
    self.postMessage({ id: d.id, ok: false, out: '', err: 'مشكلة داخل المشغّل: ' + (err && err.message ? err.message : err) });
  } finally {
    if (proxy && proxy.destroy) { try { proxy.destroy(); } catch (e2) { /* ignore */ } }
  }
};
