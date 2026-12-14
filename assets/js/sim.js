/* sim.js — مكوّن المحاكاة المشترك.
   كل حاجة هنا بتشتغل جوّه الصفحة بس: مفيش إنترنت، مفيش سيرفر حقيقي، والبيانات وهمية.
   بيتستخدم في الدروس (l.sim) وفي معمل المحاكاة المستقل (#/sim). */
(function () {
  'use strict';

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function rtl(node) { node.setAttribute('dir', 'rtl'); return node; }

  function head(spec) {
    return '<div class="sim-head">' +
      '<span class="sim-badge">' + esc(spec.badge || 'محاكاة معزولة') + '</span>' +
      '<h3>' + esc(spec.title || 'هدف الاختبار الوهمي') + '</h3>' +
      (spec.subtitle ? '<p class="dim small">' + esc(spec.subtitle) + '</p>' : '') +
      '<p class="sim-note">كل اللي بيحصل هنا جوّه الصفحة: مفيش إنترنت ولا سيرفر حقيقي. الكود اللي بتكتبه بيتنفّذ على هدف وهمي بس.</p>' +
      '</div>';
  }

  /* ---------- ١) محاكاة الإغراق: سيرفر وهمي + حمل + سقف + لوج ---------- */
  function flood(host, spec) {
    var capacity = spec.capacity || 120;          // أقصى طلبات في الثانية
    var ips = ['10.0.0.5', '10.0.0.6', '10.0.0.7', '10.0.0.8'];
    var st = {
      running: false, tick: 0, rate: spec.rate || 400, queue: 0, down: false,
      total: 0, served: 0, rejected: 0, history: [], log: [], defense: null, defenseCode: spec.defenseStarter || defaultDefense()
    };
    var TICK = 300, TPS = 1000 / TICK;

    function defaultDefense() {
      return '# دالة بتقرر: نسمح بالطلب ولا نرفضه؟\n# req فيه: ip و path\n' +
        'def allow(req):\n    return True\n';
    }

    host.innerHTML = head(spec) +
      '<div class="sim-stats" id="fStats"></div>' +
      '<div class="sim-chart" id="fChart"></div>' +
      '<div class="sim-controls">' +
      '<button class="btn primary sm" data-f="toggle">▶ ابدأ الحمل</button>' +
      '<button class="btn ghost sm" data-f="reset">صفّر</button>' +
      '</div>' +
      '<label class="sim-slider">شدة الحمل: <b data-f="rateLabel">400</b> طلب/ثانية' +
      '<input type="range" min="20" max="1500" step="20" value="400" data-f="rate"></label>' +
      '<div class="sim-log" id="fLog" dir="ltr"></div>' +
      '<div class="sim-defense"><p class="sim-def-title">خطوة الدفاع (بتكتبها بنفسك)</p>' +
      '<p class="dim small">اكتب دالة <code>allow(req)</code> ترجّع <code>True</code> للطلبات المسموحة. الكود بيتنفّذ فعليًا في محرّك بايثون، والنتيجة بتتحكم في المحاكاة.</p>' +
      '<div class="editor-wrap"><textarea spellcheck="false" dir="ltr" data-f="defCode"></textarea></div>' +
      '<div class="ex-actions"><button class="btn primary sm" data-f="applyDef">طبّق الدفاع</button>' +
      '<button class="btn ghost sm" data-f="clearDef">إلغاء الدفاع</button></div>' +
      '<div class="out" data-f="defOut" hidden></div></div>';

    var q = function (sel) { return host.querySelector(sel); };
    q('[data-f="defCode"]').value = st.defenseCode;

    function render() {
      var load = Math.min(1.6, st.queue > 0 ? (st.queue + capacity) / capacity : 0);
      var pctLoad = Math.round(Math.min(1, load) * 100);
      q('#fStats').innerHTML =
        '<div class="sim-stat"><span>الطلبات</span><b>' + st.total + '</b></div>' +
        '<div class="sim-stat"><span>اتنفّذ</span><b>' + st.served + '</b></div>' +
        '<div class="sim-stat"><span>اترفض</span><b>' + st.rejected + '</b></div>' +
        '<div class="sim-stat ' + (st.down ? 'bad' : pctLoad > 80 ? 'warn' : 'ok') + '"><span>حالة السيرفر</span><b>' +
        (st.down ? 'سقط' : pctLoad > 80 ? 'تحت ضغط' : 'سليم') + '</b></div>' +
        '<div class="sim-stat"><span>الحمل</span><b>' + pctLoad + '%</b></div>' +
        '<div class="sim-stat ' + (st.defense ? 'ok' : '') + '"><span>الدفاع</span><b>' + (st.defense ? 'مفعّل' : 'متوقف') + '</b></div>';

      var bars = '';
      st.history.slice(-40).forEach(function (v) {
        var hgt = Math.max(3, Math.round(Math.min(1, v) * 100));
        bars += '<i style="height:' + hgt + '%" class="' + (v > 1 ? 'over' : v > 0.8 ? 'hot' : '') + '"></i>';
      });
      q('#fChart').innerHTML = bars || '<i style="height:3%"></i>';

      q('#fLog').innerHTML = st.log.slice(-9).map(function (l) {
        var d = /[\u0600-\u06FF]/.test(l.t) && !/^GET|^POST/.test(l.t) ? 'rtl' : 'ltr';
        return '<div class="sim-line ' + l.k + '" dir="' + d + '">' + esc(l.t) + '</div>';
      }).join('') || '<div class="sim-line dim" dir="rtl">اللوج فاضي — ابدأ الحمل.</div>';
    }

    function logLine(text, kind) {
      st.log.push({ t: text, k: kind || '' });
      if (st.log.length > 40) st.log.shift();
    }

    function step() {
      st.tick += 1;
      var incoming = Math.max(1, Math.round(st.rate / TPS));
      var allowed = incoming;
      if (st.defense) {
        // الدفاع بيسمح لكل IP بعدد محدود في الثانية
        allowed = Math.min(incoming, Math.round(st.defense.perIp * ips.length / TPS) + 3);
        st.rejected += incoming - allowed;
      }
      st.total += incoming;
      var free = capacity / TPS;
      var served = Math.min(allowed, Math.round(free));
      var overflow = allowed - served;
      st.queue = Math.max(0, st.queue + overflow - Math.round(free * 0.6));
      st.served += served;
      if (st.queue > capacity) {
        if (!st.down) logLine('السيرفر سقط — الطابور امتلى (' + st.queue + ' طلب مستني)', 'err');
        st.down = true;
        st.rejected += st.queue;
        st.queue = Math.round(capacity * 0.4);
      } else if (st.down && st.queue < capacity * 0.4) {
        st.down = false;
        logLine('السيرفر رجع يستقبل طلبات', 'ok');
      }
      if (st.tick % 3 === 0) {
        logLine('GET /login من ' + ips[st.tick % ips.length] + ' → ' + (st.down ? '503' : '200') +
          ' (طابور ' + st.queue + ')', st.down ? 'err' : '');
      }
      st.history.push((st.queue + capacity) / capacity);
      render();
    }

    var timer = null;
    function start() {
      if (timer) return;
      st.running = true;
      q('[data-f="toggle"]').textContent = '⏸ إيقاف';
      timer = setInterval(step, TICK);
    }
    function stop() {
      st.running = false;
      clearInterval(timer); timer = null;
      q('[data-f="toggle"]').textContent = '▶ ابدأ الحمل';
    }

    host.querySelector('[data-f="toggle"]').onclick = function () { st.running ? stop() : start(); };
    host.querySelector('[data-f="reset"]').onclick = function () {
      stop();
      st.tick = 0; st.queue = 0; st.down = false; st.total = 0; st.served = 0; st.rejected = 0; st.history = []; st.log = [];
      render();
    };
    host.querySelector('[data-f="rate"]').oninput = function (e) {
      st.rate = Number(e.target.value);
      q('[data-f="rateLabel"]').textContent = st.rate;
    };
    host.querySelector('[data-f="clearDef"]').onclick = function () {
      st.defense = null; render();
    };
    host.querySelector('[data-f="applyDef"]').onclick = function () {
      var out = q('[data-f="defOut"]');
      var code = q('[data-f="defCode"]').value;
      out.hidden = false;
      out.textContent = 'بنجرّب الدفاع على 60 طلب وهمي…';
      if (!window.PyRunner) { out.textContent = 'محرّك بايثون لسه بيجهز.'; return; }
      var reqs = [];
      for (var i = 0; i < 60; i++) {
        reqs.push({ ip: i < 54 ? '10.0.0.5' : ips[i % ips.length], path: '/login', ts: i });
      }
      var usesGuard = /def\s+guard\s*\(/.test(code);
      var call = usesGuard ? 'guard("server", _r["ip"], _r["path"], _i, _seen.get(_r["ip"], 0))' : 'allow(_r)';
      var harness = code + '\n\nimport json as _j\n' +
        '_reqs = _j.loads(' + JSON.stringify(JSON.stringify(reqs)) + ')\n' +
        '_kept = 0\n_by_ip = {}\n_seen = {}\n' +
        'for _i, _r in enumerate(_reqs):\n' +
        '    try:\n' +
        '        _ok = bool(' + call + ')\n' +
        '    except Exception:\n' +
        '        _ok = False\n' +
        '    _seen[_r["ip"]] = _seen.get(_r["ip"], 0) + 1\n' +
        '    if _ok:\n' +
        '        _kept += 1\n' +
        '        _by_ip[_r["ip"]] = _by_ip.get(_r["ip"], 0) + 1\n' +
        'print(_j.dumps({"kept": _kept, "by_ip": _by_ip}))\n';
      window.PyRunner.run(harness).then(function (res) {
        if (!res || !res.ok) {
          out.textContent = 'الكود فيه خطأ: ' + String((res && res.err) || '').split('\n').filter(Boolean).pop();
          return;
        }
        var data = null;
        try { data = JSON.parse(String(res.out).trim().split('\n').pop()); } catch (e) { data = null; }
        if (!data) { out.textContent = 'مقدرتش أقرا نتيجة الدفاع. اتأكد إن الدالة اسمها allow وترجّع True/False.'; return; }
        var maxIp = 0;
        Object.keys(data.by_ip).forEach(function (k) { maxIp = Math.max(maxIp, data.by_ip[k]); });
        if (data.kept >= reqs.length) {
          st.defense = null;
          out.textContent = 'الدفاع سمح بكل الطلبات (' + data.kept + ' من ' + reqs.length + ') — يعني مفيش حماية فعلية. جرّب ترفض الطلبات الزيادة من نفس العنوان.';
        } else {
          st.defense = { perIp: maxIp };
          out.textContent = 'الدفاع شغال: سمح بـ ' + data.kept + ' من ' + reqs.length + ' طلب، وأقصى عدد من عنوان واحد ' + maxIp + '. شغّل الحمل تاني وشوف الفرق في الرسم واللوج.';
        }
        render();
      });
    };

    render();
    if (spec.autostart) start();
    return { stop: stop };
  }

  /* ---------- ٢) محاكاة حقن SQL على قاعدة بيانات حقيقية في المتصفح ---------- */
  function sqli(host, spec) {
    var starter = spec.starter || [
      'import sqlite3',
      '',
      'conn = sqlite3.connect(":memory:")',
      'cur = conn.cursor()',
      'cur.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, password TEXT, role TEXT)")',
      'cur.executemany("INSERT INTO users (username, password, role) VALUES (?, ?, ?)",',
      '                [("amr", "s3cret", "طالب"), ("admin", "Adm1n!", "مدير"), ("mona", "pass123", "معلمة")])',
      'conn.commit()',
      '',
      '# ⚠️ الكود ده فيه ثغرة: بيبني الاستعلام بلزق النص',
      'def login(username, password):',
      '    q = "SELECT username, role FROM users WHERE username = \'" + username + "\'"',
      '    cur.execute(q)',
      '    return cur.fetchall()'
    ].join('\n');

    host.innerHTML = head(spec) +
      '<p class="dim small">قاعدة البيانات دي حقيقية (sqlite) بس جوّه الذاكرة وببيانات وهمية. جرّب تدخل اسم مستخدم فيه <code>\' OR \'1\'=\'1</code> وشوف الكود الضعيف بيسرّب إيه.</p>' +
      '<div class="editor-wrap"><textarea spellcheck="false" dir="ltr" data-s="code" style="height:300px"></textarea></div>' +
      '<div class="sim-row"><label class="sim-field">اسم المستخدم<input data-s="user" dir="ltr" value="amr"></label>' +
      '<label class="sim-field">كلمة المرور<input data-s="pass" dir="ltr" value="x"></label></div>' +
      '<div class="ex-actions"><button class="btn primary sm" data-s="run">▶ شغّل على السيرفر الوهمي</button>' +
      '<button class="btn ghost sm" data-s="payload">جرّب هجوم \' OR \'1\'=\'1</button></div>' +
      '<div class="out" data-s="out" hidden></div>';

    var q = function (s) { return host.querySelector(s); };
    q('[data-s="code"]').value = starter;
    q('[data-s="payload"]').onclick = function () { q('[data-s="user"]').value = "' OR '1'='1"; };
    q('[data-s="run"]').onclick = function () {
      var out = q('[data-s="out"]');
      out.hidden = false;
      out.textContent = 'بشغّل الكود على قاعدة البيانات الوهمية…';
      var code = q('[data-s="code"]').value;
      var u = q('[data-s="user"]').value, p = q('[data-s="pass"]').value;
      var harness = code + '\n\nimport json as _j\n' +
        'try:\n' +
        '    _rows = login(' + JSON.stringify(u) + ', ' + JSON.stringify(p) + ')\n' +
        '    print(_j.dumps({"rows": [list(r) for r in (_rows or [])]}))\n' +
        'except Exception as _e:\n' +
        '    print(_j.dumps({"error": str(_e)}))\n';
      window.PyRunner.run(harness).then(function (res) {
        if (!res || !res.ok) {
          out.textContent = 'خطأ في الكود: ' + String((res && res.err) || '').split('\n').filter(Boolean).pop();
          return;
        }
        var data = null;
        try { data = JSON.parse(String(res.out).trim().split('\n').pop()); } catch (e) { data = null; }
        if (!data) { out.textContent = 'مقدرتش أقرا النتيجة. اتأكد إن فيه دالة اسمها login بترجّع الصفوف.'; return; }
        if (data.error) { out.textContent = 'قاعدة البيانات رجّعت خطأ: ' + data.error; return; }
        var rows = data.rows || [];
        if (!rows.length) {
          out.innerHTML = '<p class="sim-verdict ok" dir="rtl">مفيش تسريب: الاستعلام رجّع صفر صفوف</p>';
          return;
        }
        var html = '<p class="sim-verdict ' + (rows.length > 1 ? 'bad' : '') + '" dir="rtl">' +
          (rows.length > 1 ? 'تسريب! رجّع ' + rows.length + ' صفوف من غير كلمة مرور صحيحة' : 'رجّع صف واحد (السلوك الطبيعي)') + '</p>' +
          '<table class="sim-table" dir="ltr"><tr><th>username</th><th>role</th></tr>';
        rows.forEach(function (r) { html += '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>'; });
        out.innerHTML = html + '</table>';
      });
    };
  }

  /* ---------- ٣) محاكاة مستودع Git جوّه الصفحة ---------- */
  function repo(host, spec) {
    var st = {
      init: false, branch: 'main', branches: {}, commits: [], staged: {}, files: {}, seq: 0
    };
    host.innerHTML = head(spec) +
      '<p class="dim small">ده مستودع وهمي بالكامل. اكتب أوامر Git الحقيقية وشوف الحالة بتتغير. الأوامر المدعومة: <code>init</code>, <code>status</code>, <code>add</code>, <code>commit -m</code>, <code>log</code>, <code>branch</code>, <code>checkout</code>, <code>merge</code>, <code>help</code>.</p>' +
      '<div class="sim-terminal" dir="ltr" data-r="out"></div>' +
      '<div class="sim-row"><input class="sim-input" dir="ltr" placeholder="git status" data-r="cmd" autocapitalize="off" autocorrect="off" spellcheck="false">' +
      '<button class="btn primary sm" data-r="send">نفّذ</button></div>' +
      '<div class="sim-chips" data-r="chips"></div>';

    var out = host.querySelector('[data-r="out"]');
    var input = host.querySelector('[data-r="cmd"]');
    function p(text, cls) {
      var line = el('div', 'sim-line ' + (cls || ''));
      line.textContent = text;
      line.setAttribute('dir', /[\u0600-\u06FF]/.test(text) ? 'rtl' : 'ltr');
      out.appendChild(line);
      out.scrollTop = out.scrollHeight;
    }
    function chips() {
      var names = Object.keys(st.files);
      host.querySelector('[data-r="chips"]').innerHTML =
        '<span class="dim small">ملفات:</span>' +
        (names.length ? names.map(function (n) {
          return '<button class="chip sm" data-file="' + esc(n) + '">' + esc(n) + '</button>';
        }).join('') : '<span class="dim small">مفيش</span>') +
        '<button class="chip sm" data-newfile="1">+ ملف جديد</button>';
      var nb = host.querySelector('[data-newfile]');
      if (nb) nb.onclick = function () {
        var name = window.prompt('اسم الملف؟', 'main.py');
        if (!name) return;
        st.files[name] = st.files[name] || '';
        st.staged[name] = true;
        p('✎ عملت ملف ' + name + ' (اتضاف للمنطقة المرحّلة)', 'dim');
        chips();
      };
      Array.prototype.forEach.call(host.querySelectorAll('[data-file]'), function (b) {
        b.onclick = function () {
          var name = b.getAttribute('data-file');
          var v = window.prompt('اكتب محتوى ' + name, st.files[name] || '');
          if (v == null) return;
          st.files[name] = v;
          st.staged[name] = true;
          p('✎ عدّلت ' + name + ' (اتضاف للمنطقة المرحّلة)', 'dim');
        };
      });
    }
    function currentCommit() { return st.branches[st.branch] || null; }

    function run(raw) {
      var line = raw.trim();
      if (!line) return;
      p('$ ' + line, 'cmd');
      var parts = line.split(/\s+/);
      if (parts[0] === 'git') parts.shift();
      var cmd = parts[0] || '';
      var rest = parts.slice(1);

      if (cmd === 'help') {
        p('init · status · add <ملف|.> · commit -m "رسالة" · log · branch <اسم> · checkout <اسم> · merge <اسم>');
      } else if (cmd === 'init') {
        if (st.init) { p('المستودع موجود بالفعل.'); return; }
        st.init = true; st.branches = { main: null };
        p('Initialized empty Git repository');
      } else if (!st.init) {
        p('fatal: مفيش مستودع هنا. ابدأ بـ git init', 'err');
      } else if (cmd === 'status') {
        var names = Object.keys(st.files);
        p('On branch ' + st.branch);
        var staged = names.filter(function (n) { return st.staged[n]; });
        var unstaged = names.filter(function (n) { return !st.staged[n]; });
        p(staged.length ? 'Changes to be committed: ' + staged.join(', ') : 'nothing staged', staged.length ? 'ok' : 'dim');
        if (unstaged.length) p('Untracked/modified: ' + unstaged.join(', '), 'dim');
        if (!names.length) p('مفيش ملفات لسه — اضغط على «ملفات» بعد ما تعمل init وعدّل ملف.', 'dim');
      } else if (cmd === 'add') {
        var target = rest[0] || '';
        if (!target) { p('usage: git add <ملف> أو git add .'); return; }
        if (target === '.') {
          Object.keys(st.files).forEach(function (n) { st.staged[n] = true; });
          p('اتضاف كل الملفات للمنطقة المرحّلة');
        } else if (st.files[target] == null) {
          p('fatal: المسار ' + target + ' مش موجود', 'err');
        } else {
          st.staged[target] = true; p('اتضاف ' + target);
        }
      } else if (cmd === 'commit') {
        var mi = rest.indexOf('-m');
        var msg = mi >= 0 ? rest.slice(mi + 1).join(' ').replace(/^["']|["']$/g, '') : '';
        if (!msg) { p('usage: git commit -m "رسالة"'); return; }
        var files = Object.keys(st.staged).filter(function (n) { return st.staged[n]; });
        if (!files.length) { p('nothing to commit (مفيش تغييرات مرحّلة)', 'err'); return; }
        st.seq += 1;
        var id = (st.seq * 7919).toString(16).padStart(7, '0').slice(-7);
        st.commits.push({ id: id, msg: msg, branch: st.branch, files: files.slice(), parent: currentCommit() });
        st.branches[st.branch] = id;
        st.staged = {};
        p('[' + st.branch + ' ' + id + '] ' + msg + ' (' + files.join(', ') + ')', 'ok');
      } else if (cmd === 'log') {
        if (!st.commits.length) { p('fatal: مفيش commits لسه', 'err'); return; }
        st.commits.slice().reverse().forEach(function (c) {
          p('commit ' + c.id + ' (' + c.branch + ') ' + c.msg, 'dim');
        });
      } else if (cmd === 'branch') {
        var name = rest[0];
        if (!name) {
          p(Object.keys(st.branches).map(function (b) { return (b === st.branch ? '* ' : '  ') + b; }).join('\n'));
          return;
        }
        if (st.branches[name] != null || name === 'main') { p('fatal: الفرع موجود', 'err'); return; }
        st.branches[name] = currentCommit();
        p('اتعمل فرع ' + name);
      } else if (cmd === 'checkout') {
        var t = rest[0];
        if (t === '-b') { t = rest[1]; if (t) st.branches[t] = currentCommit(); }
        if (!(t in st.branches)) { p('error: الفرع ' + (t || '') + ' مش موجود', 'err'); return; }
        st.branch = t;
        p('Switched to branch ' + t, 'ok');
      } else if (cmd === 'merge') {
        var src = rest[0];
        if (!(src in st.branches)) { p('merge: الفرع ' + (src || '') + ' مش موجود', 'err'); return; }
        var mine = currentCommit(), theirs = st.branches[src];
        if (mine === theirs) { p('Already up to date.', 'dim'); return; }
        if (theirs == null) { p('Already up to date.', 'dim'); return; }
        st.seq += 1;
        var mid = (st.seq * 7919).toString(16).padStart(7, '0').slice(-7);
        st.commits.push({ id: mid, msg: 'Merge branch \'' + src + '\' into ' + st.branch, branch: st.branch, files: [], parent: mine });
        st.branches[st.branch] = mid;
        p('Merge made by the \'recursive\' strategy → ' + mid, 'ok');
      } else {
        p('أمر مش مدعوم في المحاكاة: ' + cmd + ' — اكتب help', 'err');
      }
      chips();
    }

    host.querySelector('[data-r="send"]').onclick = function () { run(input.value); input.value = ''; };
    input.onkeydown = function (e) { if (e.key === 'Enter') { run(input.value); input.value = ''; } };
    p('اكتب git init للبداية.', 'dim');
    chips();
  }


  /* ---------- ٤) محاكاة XSS: نفس التعليق في كود ضعيف وكود آمن ---------- */
  function xss(host, spec) {
    var payload = spec.payload || '<svg onload="alert(1)"></svg>';
    host.innerHTML = head(spec) +
      '<p class="dim small">اكتب تعليق فيه كود، وشوف الفرق بين مكان بيعرض النص كـ HTML ومكان بيعرضه كنص عادي. العرض بيحصل جوّه إطار معزول (sandbox) — مفيش وصول لصفحة الموقع ولا لبياناتك.</p>' +
      '<div class="editor-wrap"><textarea spellcheck="false" dir="ltr" data-x="payload" style="height:90px"></textarea></div>' +
      '<div class="ex-actions"><button class="btn primary sm" data-x="run">▶ اعرض التعليق في المكانين</button>' +
      '<button class="btn ghost sm" data-x="sample">حط مثال جاهز</button></div>' +
      '<div class="sim-row"><div class="sim-panel"><p class="sim-def-title">كود ضعيف: innerHTML</p><div class="sim-frame" data-x="bad"></div></div>' +
      '<div class="sim-panel"><p class="sim-def-title">كود آمن: textContent</p><div class="sim-frame" data-x="good"></div></div></div>' +
      '<div class="out" data-x="out" hidden></div>';

    var q = function (sel) { return host.querySelector(sel); };
    q('[data-x="payload"]').value = payload;
    q('[data-x="sample"]').onclick = function () { q('[data-x="payload"]').value = '<svg onload="alert(1)"></svg>'; };

    var frames = [];
    window.addEventListener('message', function (ev) {
      var d = ev.data || {};
      if (!d.__xss) return;
      frames.forEach(function (f) { if (f.win === ev.source) f.hit = true; });
    });

    function frame(container, text, unsafe) {
      container.innerHTML = '';
      var label = '<div style="opacity:.6;margin-bottom:6px">تعليق المستخدم:</div>';
      var body = unsafe
        ? label + '<div id="out"></div><script>document.getElementById("out").innerHTML = ' + JSON.stringify(text).replace(/</g, '\\u003c') + ';<\/script>'
        : label + '<div id="out"></div><script>document.getElementById("out").textContent = ' + JSON.stringify(text).replace(/</g, '\\u003c') + ';<\/script>';
      var doc = '<!doctype html><meta charset="utf-8">' +
        '<style>body{margin:0;padding:8px;background:#0e1621;color:#e9eff8;font:13px/1.6 sans-serif;word-break:break-word}img{max-width:100%}</style>' +
        '<script>window.alert=function(m){parent.postMessage({__xss:true,kind:"alert",msg:String(m)},"*")};window.onerror=function(m){parent.postMessage({__xss:true,kind:"error",msg:String(m)},"*")};<\/script>' + body;
      var f = document.createElement('iframe');
      f.setAttribute('sandbox', 'allow-scripts');
      f.className = 'sim-iframe';
      container.appendChild(f);
      f.srcdoc = doc;
      var rec = { win: null, hit: false };
      f.onload = function () { rec.win = f.contentWindow; };
      frames.push(rec);
      return rec;
    }

    q('[data-x="run"]').onclick = function () {
      var text = q('[data-x="payload"]').value;
      frames = [];
      var bad = frame(q('[data-x="bad"]'), text, true);
      var good = frame(q('[data-x="good"]'), text, false);
      var out = q('[data-x="out"]');
      out.hidden = false;
      out.textContent = 'بنعرض التعليق في المكانين…';
      setTimeout(function () {
        out.innerHTML = '<p class="sim-verdict ' + (bad.hit ? 'bad' : 'ok') + '" dir="rtl">' +
          (bad.hit
            ? 'في الكود الضعيف الكود اللي كتبته اتنفّذ فعليًا — ده معنى XSS: مدخلات المستخدم بقت كود.'
            : 'في الكود الضعيف النص اتعرض من غير تنفيذ. جرّب <svg onload="alert(1)"></svg> عشان تشوف التنفيذ.') + '</p>' +
          '<p class="sim-verdict ok" dir="rtl">' +
          (good.hit ? 'مشكلة: الكود الآمن نفّذ حاجة كمان — بلّغني.' : 'في الكود الآمن النص اتعرض زي ما هو، ومفيش أي تنفيذ.') + '</p>' +
          '<p class="dim small" dir="rtl">الحل: <code>textContent</code> بدل <code>innerHTML</code>، وتنقية المدخلات، و<code>CSP</code> كطبقة زيادة.</p>';
      }, 1200);
    };
    q('[data-x="run"]').click();
  }


  /* ---------- ٥) مشغّل كود على هدف وهمي: تمرين تشخيص / تحليل / أدوات ---------- */
  function codeSim(host, spec) {
    host.innerHTML = head(spec) +
      (spec.task ? '<p class="dim small">' + spec.task + '</p>' : '') +
      '<div class="editor-wrap"><textarea spellcheck="false" dir="ltr" data-c="code" style="height:230px"></textarea></div>' +
      (spec.argv ? '<div class="sim-row"><label class="sim-field">خيارات سطر الأوامر<input data-c="args" dir="ltr" value="' + esc(spec.argvDefault || '') + '" placeholder="--file access.log --top 5"></label></div>' : '') +
      '<div class="ex-actions"><button class="btn primary sm" data-c="run">▶ شغّل</button>' +
      '<button class="btn ghost sm" data-c="reset">استعادة الكود الأصلي</button></div>' +
      '<div class="out" data-c="out" hidden></div>';

    var q = function (sel) { return host.querySelector(sel); };
    q('[data-c="code"]').value = spec.starter || '';
    q('[data-c="reset"]').onclick = function () { q('[data-c="code"]').value = spec.starter || ''; };
    q('[data-c="run"]').onclick = function () {
      var out = q('[data-c="out"]');
      out.hidden = false;
      out.textContent = 'بشغّل على الهدف الوهمي…';
      var code = q('[data-c="code"]').value;
      var args = spec.argv ? (q('[data-c="args"]') ? q('[data-c="args"]').value : '') : '';
      var pre = args ? 'import sys, shlex\nsys.argv = ["prog"] + shlex.split(' + JSON.stringify(args) + ')\n' : '';
      window.PyRunner.run(pre + code).then(function (res) {
        if (!res) { out.textContent = 'محرّك بايثون مش جاهز.'; return; }
        var txt = '';
        if (res.out) txt += String(res.out);
        if (!res.ok && res.err) txt += (txt ? '\n' : '') + String(res.err).split('\n').slice(-4).join('\n');
        out.textContent = txt.trim() || '(مفيش مخرجات)';
      });
    };
  }

  /* ---------- ٦) محاكاة تسريب مفتاح في مستودع ---------- */
  function leak(host, spec) {
    var starter = spec.starter || [
      'import os',
      '',
      '# ⚠️ المفتاح مكتوب جوه الكود — ده اللي بيتسرّب',
      'API_KEY = "sk_live_123456"',
      '',
      'def call_api():',
      '    return "بستخدم المفتاح: " + API_KEY'
    ].join('\n');
    host.innerHTML = head(spec) +
      '<p class="dim small">ده مستودع وهمي اتسرّب منه مفتاح. صلّح الكود بحيث المفتاح ميتكتبش جوه الملف، وبعدين افحص.</p>' +
      '<div class="sim-terminal" dir="ltr" data-l="log">$ git log --oneline\n9f2a1c3 (HEAD) تحديث صفحة الدخول\n1b7d4e0 إضافة مفتاح الـ API <-- هنا اتسرّب\n3c8f9a2 أول نسخة</div>' +
      '<div class="editor-wrap"><textarea spellcheck="false" dir="ltr" data-l="code" style="height:200px"></textarea></div>' +
      '<div class="ex-actions"><button class="btn primary sm" data-l="scan">افحص المستودع</button>' +
      '<button class="btn ghost sm" data-l="reset">استعادة</button></div>' +
      '<div class="out" data-l="out" hidden></div>';
    var q = function (sel) { return host.querySelector(sel); };
    q('[data-l="code"]').value = starter;
    q('[data-l="reset"]').onclick = function () { q('[data-l="code"]').value = starter; };
    q('[data-l="scan"]').onclick = function () {
      var out = q('[data-l="out"]');
      out.hidden = false;
      out.textContent = 'بفحص الكود…';
      var code = q('[data-l="code"]').value;
      var harness = 'import json, re\n' +
        'code = ' + JSON.stringify(code) + '\n' +
        'hard = bool(re.search(r\'sk_live_[A-Za-z0-9]+\', code)) or bool(re.search(r\'(password|secret|token)\\s*=\\s*"[^"]+"\', code, re.I))\n' +
        'env = "os.environ" in code\n' +
        'print(json.dumps({"hard": hard, "env": env}))\n';
      window.PyRunner.run(harness).then(function (res) {
        var data = null;
        try { data = JSON.parse(String(res.out).trim().split('\n').pop()); } catch (e) { data = null; }
        if (!data) { out.textContent = 'الفحص محتاج محرّك بايثون جاهز.'; return; }
        var html = '';
        if (data.hard) {
          html += '<p class="sim-verdict bad" dir="rtl">الفحص لقط مفتاح أو كلمة مرور مكتوبة جوه الكود — ده نفس اللي بيحصل في المستودعات المسرّبة.</p>';
        } else {
          html += '<p class="sim-verdict ok" dir="rtl">مفيش مفتاح مكتوب جوه الكود.</p>';
        }
        if (data.env) {
          html += '<p class="sim-verdict ok" dir="rtl">الكود بيقرا المفتاح من متغير بيئة — صح.</p>';
        } else {
          html += '<p class="sim-verdict bad" dir="rtl">لسه مش بيقرا من <code>os.environ</code>.</p>';
        }
        html += '<p class="dim small" dir="rtl">الخطوات الكاملة: شيل المفتاح من الكود → اقراه من متغير بيئة → ضيف <code>.env</code> لـ <code>.gitignore</code> → <b>غيّر المفتاح نفسه</b> (لأنه موجود في تاريخ Git).</p>';
        out.innerHTML = html;
      });
    };
  }

  function mount(host, spec) {
    if (!host || !spec) return null;
    host.className = 'card sim-card';
    if (spec.kind === 'sqli') { sqli(host, spec); return null; }
    if (spec.kind === 'repo') { repo(host, spec); return null; }
    if (spec.kind === 'xss') { xss(host, spec); return null; }
    if (spec.kind === 'code') { codeSim(host, spec); return null; }
    if (spec.kind === 'leak') { leak(host, spec); return null; }
    if (spec.kind === 'campaign' && window.SimCampaign) { window.SimCampaign.mount(host, spec); return null; }
    return flood(host, spec);
  }

  window.Sim = { mount: mount };
})();
