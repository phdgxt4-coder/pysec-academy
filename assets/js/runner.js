/* Pyodide bridge: runs learner code inside a Web Worker so infinite loops
   can be killed by terminating the worker instead of freezing the page. */
(function () {
  'use strict';

  var WORKER_URL = 'assets/js/pyworker.js';
  var RUN_TIMEOUT = 9000;
  var worker = null;
  var ready = false;
  var booting = false;
  var bootError = null;
  var seq = 0;
  var pending = {};
  var bootWaiters = [];
  var listeners = [];

  function emit(evt) {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](evt); } catch (e) { /* ignore */ }
    }
  }

  function spawn() {
    worker = new Worker(WORKER_URL);
    worker.onmessage = function (e) {
      var d = e.data || {};
      if (d.type === 'booting') { emit({ type: 'booting', stage: d.stage }); return; }
      if (d.type === 'progress') { emit({ type: 'progress', loaded: d.loaded, total: d.total }); return; }
      if (d.type === 'pkg') { emit({ type: 'pkg', name: d.name }); return; }
      if (d.type === 'ready') {
        ready = true; booting = false; bootError = null;
        emit({ type: 'ready' });
        bootWaiters.splice(0).forEach(function (fn) { fn(null); });
        return;
      }
      if (d.type === 'error-boot') {
        booting = false; ready = false; bootError = d.message || 'unknown';
        emit({ type: 'boot-error', message: bootError });
        bootWaiters.splice(0).forEach(function (fn) { fn(new Error(bootError)); });
        return;
      }
      var job = pending[d.id];
      if (!job) return;
      delete pending[d.id];
      clearTimeout(job.timer);
      job.resolve(d);
    };
    worker.onerror = function (err) {
      var msg = (err && err.message) || 'worker error';
      booting = false;
      bootWaiters.splice(0).forEach(function (fn) { fn(new Error(msg)); });
      Object.keys(pending).forEach(function (id) {
        var job = pending[id];
        delete pending[id];
        clearTimeout(job.timer);
        job.resolve({ ok: false, out: '', err: msg, crashed: true });
      });
    };
    worker.postMessage({ type: 'init' });
  }

  function ensure() {
    if (ready) return Promise.resolve();
    if (booting) {
      return new Promise(function (resolve, reject) { bootWaiters.push(function (err) { err ? reject(err) : resolve(); }); });
    }
    booting = true;
    bootError = null;
    emit({ type: 'booting' });
    spawn();
    return new Promise(function (resolve, reject) { bootWaiters.push(function (err) { err ? reject(err) : resolve(); }); });
  }

  function kill() {
    if (worker) {
      try { worker.terminate(); } catch (e) { /* ignore */ }
    }
    worker = null;
    ready = false;
    booting = false;
  }

  var PyRunner = {
    isReady: function () { return ready; },
    onStatus: function (fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (f) { return f !== fn; }); }; },
    warm: function () { ensure().catch(function () { }); },
    retry: function () { kill(); bootError = null; return ensure(); },
    run: function (code) {
      return ensure().then(function () {
        return new Promise(function (resolve) {
          var id = ++seq;
          var timer = setTimeout(function () {
            delete pending[id];
            kill();
            resolve({ ok: false, out: '', err: '', timeout: true });
          }, RUN_TIMEOUT);
          pending[id] = { resolve: resolve, timer: timer };
          worker.postMessage({ type: 'run', id: id, code: code });
        });
      }).catch(function (err) {
        return { ok: false, out: '', err: 'تعذّر تحميل محرّك بايثون: ' + (err && err.message ? err.message : err), bootError: true };
      });
    },
    /* تشغيل حملة محاكاة: الكود بيستخدم guard/send_request/send_mobile وبيرجّع العمليات */
    runSimulation: function (code) {
      return ensure().then(function () {
        return new Promise(function (resolve) {
          var id = ++seq;
          var timer = setTimeout(function () {
            delete pending[id];
            kill();
            resolve({ ok: false, timeout: true, err: 'تعدّيت الوقت المسموح (١٢ ثانية). فيه حلقة مش بتخلص — شيل الـ while True أو خليها تتوقف بشرط.' });
          }, 12000);
          pending[id] = { resolve: resolve, timer: timer };
          worker.postMessage({ type: 'sim', id: id, code: code });
        });
      }).catch(function (err) {
        return { ok: false, err: 'تعذّر تحميل محرّك بايثون: ' + (err && err.message ? err.message : err), bootError: true };
      });
    }
  };

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { });
    });
  }

  window.PyRunner = PyRunner;
})();
