/* ==========================================================================
   المعامل التفاعلية — كل معمل هدفه محاكاة كاملة جوه iframe معزول (sandbox)
   مفيش أي طلب شبكة، ومفيش أي دومين حقيقي.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- المعمل الأول: تجاوز تسجيل الدخول بـ SQL Injection ---------- */
  function sqliHtml() {
    return [
      '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width,initial-scale=1">',
      '<style>',
      '*{box-sizing:border-box;margin:0;padding:0}',
      'body{font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#eef2f7;color:#152033;padding:14px;line-height:1.6}',
      '.app{max-width:420px;margin:0 auto}',
      'header{display:flex;align-items:center;gap:10px;background:linear-gradient(140deg,#1c3a5e,#12263d);color:#fff;padding:13px 14px;border-radius:14px 14px 0 0}',
      'header .lg{width:38px;height:38px;border-radius:11px;background:#2f6f8f;display:grid;place-items:center;font-weight:800;font-size:18px;flex:0 0 auto}',
      'header b{display:block;font-size:15px}',
      'header small{display:block;font-size:11px;opacity:.75}',
      'main{background:#fff;border-radius:0 0 14px 14px;padding:16px;border:1px solid #dbe3ee;border-top:0}',
      'label{display:block;font-size:12px;font-weight:700;color:#3d5271;margin:10px 0 4px}',
      'input{width:100%;padding:11px 12px;border:1px solid #cbd6e4;border-radius:9px;font-size:14px;background:#fbfdff;color:#152033}',
      'input:focus{outline:2px solid #2f6f8f;outline-offset:1px;border-color:#2f6f8f}',
      'button{width:100%;margin-top:14px;padding:12px;border:0;border-radius:9px;background:linear-gradient(140deg,#2f6f8f,#23586f);color:#fff;font-size:14px;font-weight:800;cursor:pointer;font-family:inherit}',
      'button:active{transform:scale(.99)}',
      '.msg{margin-top:11px;padding:9px 11px;border-radius:9px;font-size:12.5px;font-weight:700;display:none}',
      '.msg.bad{display:block;background:#fdecec;color:#a32424;border:1px solid #f5c9c9}',
      '.msg.good{display:block;background:#e9f8ef;color:#1d6b40;border:1px solid #bfe8cf}',
      '.log{margin-top:14px;border:1px solid #dbe3ee;border-radius:11px;overflow:hidden}',
      '.log-h{padding:7px 11px;background:#f4f7fb;border-bottom:1px solid #dbe3ee;font-size:11px;font-weight:800;color:#5b7290}',
      '.log pre{margin:0;padding:10px 11px;font-family:ui-monospace,Menlo,monospace;font-size:11px;line-height:1.7;direction:ltr;text-align:left;white-space:pre-wrap;word-break:break-word;color:#243b57;background:#fbfdff;unicode-bidi:plaintext}',
      '.log .rows{padding:7px 11px;font-size:11.5px;color:#5b7290;border-top:1px solid #eef2f7;font-weight:700}',
      '.panel{margin-top:14px;border:1px solid #bfe8cf;background:#f2fbf6;border-radius:11px;padding:12px}',
      '.panel h3{font-size:13.5px;color:#1d6b40;margin-bottom:6px}',
      '.panel ul{list-style:none;font-size:12px;color:#31543f;display:grid;gap:5px}',
      '.panel li{background:#fff;border:1px solid #d5ecdf;border-radius:7px;padding:7px 9px;display:flex;justify-content:space-between;gap:8px}',
      'footer{margin-top:12px;text-align:center;font-size:10.5px;color:#8296ad}',
      '</style></head><body><div class="app">',
      '<header><div class="lg">ن</div><div><b>بوابة المعلمين</b><small>مدرسة النور الإعدادية</small></div></header>',
      '<main>',
      '<form id="f" autocomplete="off">',
      '<label for="u">اسم المستخدم</label><input id="u" name="u" dir="ltr" placeholder="username">',
      '<label for="p">كلمة المرور</label><input id="p" name="p" type="password" dir="ltr" placeholder="password">',
      '<button type="button" id="go">دخول</button>',
      '</form>',
      '<div class="msg" id="msg"></div>',
      '<div class="log"><div class="log-h">سجل الخادم — الاستعلام اللي اتنفّذ</div>',
      '<pre id="q">—</pre><div class="rows" id="rows">صفوف مرتجعة: 0</div></div>',
      '<div class="panel" id="panel" style="display:none"><h3>لوحة الإدارة — تم الدخول كمدير</h3>',
      '<ul><li><span>كشف درجات الطلاب</span><span>فتح</span></li><li><span>تعديل بيانات المعلمين</span><span>فتح</span></li><li><span>تصدير قاعدة البيانات</span><span>فتح</span></li></ul></div>',
      '<footer>هدف محاكاة للتدريب — لا يوجد أي خادم حقيقي</footer>',
      '</main></div>',
      '<script>',
      'var USERS=[',
      '{username:"admin",password:"S3cr3t-P@ss",role:"مدير النظام"},',
      '{username:"mona",password:"mona2024",role:"معلمة"},',
      '{username:"student1",password:"123456",role:"طالب"}];',
      'function tok(t,row){t=t.trim();',
      'if(t.length>1&&((t[0]==="\'"&&t[t.length-1]==="\'")||(t[0]===\'"\'&&t[t.length-1]===\'"\')))return t.slice(1,-1);',
      'if(/^-?[0-9]+$/.test(t))return Number(t);',
      'var l=t.toLowerCase();',
      'if(l==="username")return row.username;',
      'if(l==="password")return row.password;',
      'return t;}',
      'function cmp(expr,row){expr=expr.trim();if(!expr)return false;',
      'var m=expr.match(/^(.*?)\\s*(<>|!=|=)\\s*(.*)$/);if(!m)return false;',
      'var a=tok(m[1],row),b=tok(m[3],row);',
      'return m[2]==="="?(a===b):(a!==b);}',
      'function evalWhere(where,row){',
      'where=String(where).split("--")[0];',
      'var ors=where.split(/\\s+OR\\s+/i);',
      'for(var i=0;i<ors.length;i++){var ands=ors[i].split(/\\s+AND\\s+/i);var ok=true;',
      'for(var j=0;j<ands.length;j++){if(!cmp(ands[j],row)){ok=false;break;}}',
      'if(ok)return true;}',
      'return false;}',
      'function runQuery(sql){var m=sql.match(/WHERE\\s+([\\s\\S]*)$/i);if(!m)return [];',
      'var w=m[1],out=[];for(var i=0;i<USERS.length;i++){if(evalWhere(w,USERS[i]))out.push(USERS[i]);}return out;}',
      'var f=document.getElementById("f"),qEl=document.getElementById("q"),',
      'rowsEl=document.getElementById("rows"),msg=document.getElementById("msg"),',
      'panel=document.getElementById("panel");',
      'function doLogin(){',
      'var u=document.getElementById("u").value,p=document.getElementById("p").value;',
      'var sql="SELECT * FROM users WHERE username = \'"+u+"\' AND password = \'"+p+"\'";',
      'qEl.textContent=sql;',
      'var rows=[];',
      'try{rows=runQuery(sql);}catch(err){rows=[];}',
      'rowsEl.textContent="صفوف مرتجعة: "+rows.length;',
      'if(rows.length>0){',
      'var who=rows[0].username;',
      'msg.className="msg good";',
      'msg.textContent="أهلاً "+who+" — تم تسجيل الدخول ("+rows[0].role+")";',
      'if(who==="admin"){',
      'panel.style.display="block";',
      'try{parent.postMessage({__pysecLab:"sqli",pass:true,user:"admin"},"*");}catch(e2){}',
      '}else{panel.style.display="none";}',
      '}else{',
      'msg.className="msg bad";msg.textContent="بيانات غير صحيحة";panel.style.display="none";',
      '}',
      'reportHeight();',
      '}',
      'f.addEventListener("submit",function(e){e.preventDefault();doLogin();});',
      'document.getElementById("go").addEventListener("click",doLogin);',
      'function reportHeight(){try{parent.postMessage({__pysecLab:"sqli",h:document.documentElement.scrollHeight},"*");}catch(e){}}',
      'window.addEventListener("load",reportHeight);',
      'setTimeout(reportHeight,60);',
      '["u","p"].forEach(function(id){document.getElementById(id).addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();doLogin();}});});',
      '<\/script></body></html>'
    ].join('\n');
  }

  var LABS = {
    sqli: { html: sqliHtml }
  };

  window.PySecLabs = {
    mount: function (key, iframeEl, onPass) {
      var lab = LABS[key];
      if (!lab || !iframeEl) return function () { };
      function handler(e) {
        if (e.source !== iframeEl.contentWindow) return;
        var d = e.data || {};
        if (!d || d.__pysecLab !== key) return;
        if (d.h) {
          var h = Math.max(380, Math.min(1000, Math.round(d.h) + 2));
          iframeEl.style.height = h + 'px';
          return;
        }
        if (d.pass) onPass(d);
      }
      window.addEventListener('message', handler);
      iframeEl.setAttribute('sandbox', 'allow-scripts');
      iframeEl.srcdoc = lab.html();
      return function () { window.removeEventListener('message', handler); };
    }
  };
})();

/* ---------- المعمل الثاني: تحليل ملف لوج (بيانات حقيقية داخل الصفحة) ---------- */
(function () {
  'use strict';

  var LOG = [
    { ip: '10.0.0.5', time: '03:11:02', method: 'GET', path: '/index.html', code: 200, size: 5123 },
    { ip: '10.0.0.7', time: '03:11:40', method: 'GET', path: '/about', code: 200, size: 2311 },
    { ip: '45.33.12.9', time: '03:12:05', method: 'POST', path: '/admin/login', code: 401, size: 231 },
    { ip: '10.0.0.9', time: '03:12:19', method: 'GET', path: '/api/health', code: 200, size: 12 },
    { ip: '45.33.12.9', time: '03:12:22', method: 'POST', path: '/admin/login', code: 401, size: 231 },
    { ip: '45.33.12.9', time: '03:12:39', method: 'POST', path: '/admin/login', code: 401, size: 231 },
    { ip: '10.0.0.5', time: '03:12:44', method: 'GET', path: '/assets/app.js', code: 200, size: 8120 },
    { ip: '45.33.12.9', time: '03:12:55', method: 'POST', path: '/admin/login', code: 401, size: 231 },
    { ip: '185.220.101.4', time: '03:13:03', method: 'GET', path: '/../../etc/passwd', code: 400, size: 0 },
    { ip: '45.33.12.9', time: '03:13:11', method: 'POST', path: '/admin/login', code: 401, size: 231 },
    { ip: '10.0.0.11', time: '03:13:20', method: 'GET', path: '/contact', code: 200, size: 1980 },
    { ip: '45.33.12.9', time: '03:13:28', method: 'POST', path: '/admin/login', code: 401, size: 231 },
    { ip: '185.220.101.4', time: '03:13:35', method: 'GET', path: '/.env', code: 404, size: 162 },
    { ip: '45.33.12.9', time: '03:13:47', method: 'POST', path: '/admin/login', code: 200, size: 1042 },
    { ip: '10.0.0.7', time: '03:14:02', method: 'GET', path: '/grades', code: 200, size: 4410 },
    { ip: '45.33.12.9', time: '03:14:10', method: 'GET', path: '/admin/users', code: 200, size: 9821 },
    { ip: '10.0.0.5', time: '03:14:21', method: 'GET', path: '/favicon.ico', code: 200, size: 1150 },
    { ip: '45.33.12.9', time: '03:14:33', method: 'GET', path: '/admin/export', code: 200, size: 220411 },
    { ip: '10.0.0.9', time: '03:14:40', method: 'GET', path: '/api/health', code: 200, size: 12 },
    { ip: '185.220.101.4', time: '03:14:52', method: 'POST', path: '/wp-login.php', code: 404, size: 162 },
    { ip: '10.0.0.11', time: '03:15:01', method: 'GET', path: '/', code: 200, size: 5123 },
    { ip: '10.0.0.7', time: '03:15:14', method: 'GET', path: '/grades', code: 500, size: 0 }
  ];

  var QUESTIONS = [
    { key: 'ip', q: 'إيه الـ IP اللي عمل المحاولات الفاشلة المتكررة على <code>/admin/login</code>؟', expect: '45.33.12.9', norm: function (v) { return v.trim(); } },
    { key: 'count', q: 'كام محاولة فاشلة (401) طلعت من الـ IP ده؟', expect: '6', norm: function (v) { var m = v.match(/\d+/); return m ? m[0] : ''; } },
    { key: 'code', q: 'إيه كود الحالة اللي بيقول إن محاولة الدخول نجحت بعدهم؟', expect: '200', norm: function (v) { var m = v.match(/\d+/); return m ? m[0] : ''; } }
  ];

  var FIX_OPTIONS = [
    'أحاول أدخل أنا كمان عشان أفهم',
    'أحظر الـ IP، وأعمل إعادة تعيين لكلمة سر المدير، وأراجع إيه اللي اتفتح في الجلسة دي',
    'أمسح اللوجات عشان محدش يشوفها'
  ];
  var FIX_ANSWER = 1;

  function lineHtml(l) {
    var bad = l.code === 401 || l.code === 400 || l.code === 500;
    return '<div class="logline' + (bad ? ' bad' : '') + '" data-code="' + l.code + '" data-ip="' + l.ip + '">' +
      '<span class="lg-ip">' + l.ip + '</span>' +
      '<span class="lg-t">' + l.time + '</span>' +
      '<span class="lg-m">' + l.method + '</span>' +
      '<span class="lg-p">' + l.path + '</span>' +
      '<span class="lg-c c' + l.code + '">' + l.code + '</span>' +
      '<span class="lg-s">' + l.size + '</span></div>';
  }

  window.PySecLabs.mountLog = function (root, onPass) {
    if (!root) return function () { };
    var html = '';
    html += '<div class="loglab">';
    html += '<div class="loglab-bar"><span class="dots"><i></i><i></i><i></i></span>' +
      '<span>access.log — school-web-01</span><span class="spacer"></span>' +
      '<span class="small dim">' + LOG.length + ' سطر</span></div>';
    html += '<div class="logfilters">' +
      '<button class="btn ghost sm on" data-filter="all">كل السطور</button>' +
      '<button class="btn ghost sm" data-filter="401">401 بس</button>' +
      '<button class="btn ghost sm" data-filter="45.33.12.9">من 45.33.12.9</button>' +
      '</div>';
    html += '<div class="logbody" id="logBody">' + LOG.map(lineHtml).join('') + '</div>';
    html += '</div>';

    html += '<div class="card" style="margin-top:12px"><div class="prose"><h3>الأسئلة</h3></div>';
    QUESTIONS.forEach(function (q, i) {
      html += '<div class="logq"><label for="lq' + i + '">' + (i + 1) + '. ' + q.q + '</label>' +
        '<input id="lq' + i + '" class="loginput" dir="ltr" placeholder="إجابتك" autocomplete="off"></div>';
    });
    html += '<div class="logq"><span class="lbl-inline">4. أول خطوة تعملها بعد ما تفهم اللي حصل؟</span><div class="logfix">';
    FIX_OPTIONS.forEach(function (o, i) {
      html += '<button class="opt" data-fix="' + i + '"><span class="dot">' + (i + 1) + '</span><span>' + o + '</span></button>';
    });
    html += '</div></div>';
    html += '<div class="ex-actions"><button class="btn primary sm" id="logCheck">تحقّق من الإجابات</button>' +
      '<button class="btn ghost sm" id="logHint">تلميح</button></div>';
    html += '<div class="out" id="logOut" hidden></div>';
    html += '<div class="hint" id="logHintBox" hidden><b>تلميح:</b> استخدم زر «401 بس» عشان تشوف المحاولات الفاشلة لوحدها، وبص على عمود الـ IP — هتلاقي نفس العنوان متكرر. بعد المحاولات الفاشلة في سطر بكود 200 على نفس المسار.</div>';
    html += '</div>';

    root.innerHTML = html;

    var fixChoice = null;
    root.querySelectorAll('[data-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        root.querySelectorAll('[data-filter]').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        var f = b.getAttribute('data-filter');
        root.querySelectorAll('.logline').forEach(function (line) {
          var show = f === 'all' || line.getAttribute('data-code') === f || line.getAttribute('data-ip') === f;
          line.style.display = show ? '' : 'none';
        });
      });
    });
    root.querySelectorAll('[data-fix]').forEach(function (b) {
      b.addEventListener('click', function () {
        fixChoice = parseInt(b.getAttribute('data-fix'), 10);
        root.querySelectorAll('[data-fix]').forEach(function (x) { x.classList.remove('right', 'wrong'); });
        b.classList.add('right');
      });
    });
    root.querySelector('#logHint').addEventListener('click', function () {
      var h = root.querySelector('#logHintBox'); h.hidden = !h.hidden;
    });

    var out = root.querySelector('#logOut');
    function show(kind, label, text) {
      out.hidden = false;
      out.className = 'out ' + kind + ' prose';
      out.textContent = '';
      var l = document.createElement('span'); l.className = 'lbl'; l.textContent = label; out.appendChild(l);
      var d = document.createElement('div'); d.textContent = text; out.appendChild(d);
    }

    root.querySelector('#logCheck').addEventListener('click', function () {
      var wrong = [];
      QUESTIONS.forEach(function (q, i) {
        var v = root.querySelector('#lq' + i).value;
        if (q.norm(v) !== q.expect) wrong.push(i + 1);
      });
      if (fixChoice === null) wrong.push(4);
      if (!wrong.length) {
        show('ok', 'صح ✓', 'التحليل مظبوط: 45.33.12.9 جرّب 6 مرات على /admin/login، وفي الآخر المحاولة رجعت 200 — يعني دخل. وبعدها فتح /admin/users وصدّر البيانات.');
        onPass();
      } else {
        show('err', 'فيه حاجة مش مظبوطة', 'راجع السؤال رقم: ' + wrong.join('، ') + '\nاستخدم أزرار التصفية فوق اللوج.');
      }
    });

    return function () { };
  };
})();

/* ---------- المعمل الثالث: تخزين كلمات المرور (هاش + salt) ---------- */
(function () {
  'use strict';

  var PY = [
    'import hashlib, json',
    'pw = "__PW__"',
    'salt = "__SALT__"',
    'raw = hashlib.sha256(pw.encode()).hexdigest()',
    'salted = hashlib.sha256((salt + pw).encode()).hexdigest()',
    'common = ["123456", "password", "admin", "qwerty", "111111"]',
    'table = {hashlib.sha256(p.encode()).hexdigest(): p for p in common}',
    'print(json.dumps({"raw": raw, "salted": salted, "hit": table.get(raw), "hitSalted": table.get(salted)}))'
  ];

  function buildPy(pw, salt) {
    return PY.join('\n')
      .split('__PW__').join(String(pw).replace(/\\/g, '\\\\').replace(/"/g, '\\"'))
      .split('__SALT__').join(String(salt).replace(/\\/g, '\\\\').replace(/"/g, '\\"'));
  }

  window.PySecLabs.mountHash = function (root, onPass) {
    if (!root) return function () { };
    root.innerHTML =
      '<div class="card">' +
      '<div class="prose"><h3>١. من غير salt</h3>' +
      '<p>اكتب كلمة سر شائعة (زي <code>123456</code>) واضغط «هات الهاش». هتشوف الهاش، وهتشوف الجدول الجاهز بيكسره في لحظة.</p></div>' +
      '<div class="logq"><label for="hpw">كلمة السر</label><input id="hpw" class="loginput" dir="ltr" value="123456" autocomplete="off"></div>' +
      '<div class="ex-actions"><button class="btn primary sm" id="hashRaw">هات الهاش</button></div>' +
      '<div class="out" id="hashRawOut" hidden></div>' +
      '</div>' +
      '<div class="card"><div class="prose"><h3>٢. مع salt</h3>' +
      '<p>نفس كلمة السر، بس بنضيف قيمة عشوائية لكل مستخدم قبل الهاش. الجدول الجاهز بيبقى بلا قيمة، ونفس كلمة السر بتطلع هاش مختلف كل مرة.</p></div>' +
      '<div class="logq"><label for="hsalt">الـ salt (غيّره وجرّب)</label><input id="hsalt" class="loginput" dir="ltr" value="a7f3c1" autocomplete="off"></div>' +
      '<div class="ex-actions"><button class="btn primary sm" id="hashSalted">هات الهاش مع salt</button></div>' +
      '<div class="out" id="hashSaltOut" hidden></div>' +
      '<div class="out" id="hashSecond" hidden></div>' +
      '</div>';

    var rawOut = root.querySelector('#hashRawOut');
    var saltOut = root.querySelector('#hashSaltOut');
    var secondOut = root.querySelector('#hashSecond');
    var cracked = false;
    var saltedSafe = false;

    function show(el, kind, label, text) {
      el.hidden = false; el.className = 'out ' + kind; el.textContent = '';
      var l = document.createElement('span'); l.className = 'lbl'; l.textContent = label; el.appendChild(l);
      var d = document.createElement('div'); d.textContent = text; el.appendChild(d);
    }
    function maybePass() { if (cracked && saltedSafe) onPass(); }

    root.querySelector('#hashRaw').addEventListener('click', function () {
      var btn = this;
      btn.disabled = true; btn.textContent = '...';
      var pw = root.querySelector('#hpw').value;
      window.PyRunner.run(buildPy(pw, '')).then(function (res) {
        btn.disabled = false; btn.textContent = 'هات الهاش';
        if (!res.ok) { show(rawOut, 'err', 'خطأ', String(res.err || '').split('\n').pop()); return; }
        var d = JSON.parse(res.out.trim());
        if (d.hit) {
          cracked = true;
          show(rawOut, 'err', 'اتكسرت فورًا', 'الهاش: ' + d.raw + '\n\nالجدول الجاهز لقى إن ده هاش كلمة السر: ' + d.hit + '\nيعني أي حد عنده جدول زي ده بيدخل الحساب في لحظة.');
        } else {
          show(rawOut, '', 'الهاش', 'الهاش: ' + d.raw + '\n\nمش موجود في الجدول ده، بس جرّب كلمة سر شائعة زي 123456 أو password.');
        }
        maybePass();
      });
    });

    root.querySelector('#hashSalted').addEventListener('click', function () {
      var btn = this;
      btn.disabled = true; btn.textContent = '...';
      var pw = root.querySelector('#hpw').value;
      var salt = root.querySelector('#hsalt').value;
      if (!salt.trim()) {
        btn.disabled = false; btn.textContent = 'هات الهاش مع salt';
        show(saltOut, 'err', 'ناقص', 'اكتب salt الأول.');
        return;
      }
      window.PyRunner.run(buildPy(pw, salt)).then(function (res) {
        btn.disabled = false; btn.textContent = 'هات الهاش مع salt';
        if (!res.ok) { show(saltOut, 'err', 'خطأ', String(res.err || '').split('\n').pop()); return; }
        var d = JSON.parse(res.out.trim());
        saltedSafe = !d.hitSalted;
        show(saltOut, saltedSafe ? 'ok' : 'err', saltedSafe ? 'الجدول الجاهز فشل' : 'لسه مكشوف',
          'الهاش: ' + d.salted + '\n\n' + (saltedSafe
            ? 'نفس كلمة السر (' + pw + ') طلعت هاش مختلف تمامًا، والجدول الجاهز مش عارف يوصلها.'
            : 'الـ salt مش بيغير النتيجة كفاية، جرّب salt أطول.'));
        window.PyRunner.run(buildPy(pw, salt + 'x')).then(function (r2) {
          if (!r2.ok) return;
          var d2 = JSON.parse(r2.out.trim());
          show(secondOut, '', 'إثبات: نفس كلمة السر بـ salt تاني',
            'الهاش التاني: ' + d2.salted + '\n\nمختلف عن الأول؟ ' + (d2.salted !== d.salted ? 'أيوه ✓' : 'لأ'));
        });
        maybePass();
      });
    });

    return function () { };
  };
})();

/* ---------- المعمل الرابع: تحصين إعدادات سيرفر ---------- */
(function () {
  'use strict';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var SETTINGS = [
    {
      key: 'PermitRootLogin',
      title: 'الدخول المباشر بحساب root عبر SSH',
      options: [
        { conf: 'yes', label: 'PermitRootLogin yes', safe: false,
          note: 'root بيدخل بكلمة سر، فأي كلمة سر اتخمّنت أو اتسرّبت معناها السيرفر كله اتسلّم.' },
        { conf: 'no', label: 'PermitRootLogin no', safe: true,
          note: 'مفيش دخول مباشر بحساب root. كل واحد يدخل بحسابه، والصلاحية العالية بتتطلب وقت الحاجة بس.' }
      ],
      unsafe: 0
    },
    {
      key: 'PasswordAuthentication',
      title: 'كلمة السر كطريقة دخول للـ SSH',
      options: [
        { conf: 'yes', label: 'PasswordAuthentication yes', safe: false,
          note: 'كلمة السر بتتخمّن بالبرامج. طول ما الباب ده مفتوح، فيه محاولات مستمرة على السيرفر.' },
        { conf: 'no', label: 'PasswordAuthentication no', safe: true,
          note: 'الدخول بمفاتيح بس (مفتاح عندك إنت، ومفيش حاجة تتخمّن).' }
      ],
      unsafe: 0
    },
    {
      key: 'autoindex',
      title: 'عرض محتويات المجلدات للزوار',
      options: [
        { conf: 'off', label: 'autoindex off', safe: true,
          note: 'الزائر بيشوف الصفحات المسموح بيها بس، مش قائمة ملفات المجلد.' },
        { conf: 'on', label: 'autoindex on', safe: false,
          note: 'أي حد يفتح مجلد يشوف كل اللي جواه: نسخ احتياطية، ملفات إعدادات، ملفات قديمة منسيّة.' }
      ],
      unsafe: 1
    },
    {
      key: 'DEBUG',
      title: 'وضع التطوير في التطبيق',
      options: [
        { conf: 'true', label: 'DEBUG = true', safe: false,
          note: 'رسائل الخطأ بتطلع بالتفاصيل: مسارات الملفات، أسماء الجداول، وأحيانًا أجزاء من الكود. ده دليل مجاني للمهاجم.' },
        { conf: 'false', label: 'DEBUG = false', safe: true,
          note: 'الخطأ بيطلع برسالة عامة، والتفاصيل بتتكتب في اللوج بتاعك إنت.' }
      ],
      unsafe: 0
    },
    {
      key: 'bind-address',
      title: 'قاعدة البيانات بتسمع على إيه',
      options: [
        { conf: '127.0.0.1', label: 'bind-address = 127.0.0.1', safe: true,
          note: 'قاعدة البيانات بتتكلم مع التطبيق اللي على نفس الجهاز بس. مفيش حد من بره يوصلها.' },
        { conf: '0.0.0.0', label: 'bind-address = 0.0.0.0', safe: false,
          note: 'معناها: اسمع لكل العالم. أي سكان على الإنترنت هيلاقي قاعدة البيانات وممكن يجرّب كلمات سر.' }
      ],
      unsafe: 1
    },
    {
      key: 'admin',
      title: 'حساب الإدارة الافتراضي',
      options: [
        { conf: 'admin/admin', label: 'admin / admin', safe: false, rtl: true,
          note: 'أشهر كلمة سر في الدنيا. برامج المسح بتجرّبها في أول ثانية.' },
        { conf: 'admin / عشوائية + MFA', label: 'كلمة سر طويلة عشوائية + خطوة تحقق تانية', safe: true, rtl: true,
          note: 'كلمة السر الافتراضية بتتشال، ويبقى معاها خطوة تحقق تانية، فكلمة سر مسروقة لوحدها مش كفاية.' }
      ],
      unsafe: 0
    },
    {
      key: 'ports',
      title: 'المنافذ المفتوحة على الإنترنت',
      options: [
        { conf: '22(admin), 80, 443', label: '22 من عنوان الإدارة بس، و80 و443 للعالم', safe: true, rtl: true,
          note: 'اللي محتاج يكون متاح للناس متاح، والباب الإداري محصور على عنوان واحد.' },
        { conf: '0-65535', label: 'كل المنافذ مفتوحة', safe: false, rtl: true,
          note: 'كل خدمة شغالة على السيرفر بقت ظاهرة للعالم، حتى اللي نسيتها من سنين.' }
      ],
      unsafe: 1
    }
  ];

  window.PySecLabs.mountServer = function (root, onPass) {
    if (!root) return function () { };

    var state = SETTINGS.map(function (s) { return s.unsafe; });

    function confHtml() {
      return SETTINGS.map(function (s, i) {
        var o = s.options[state[i]];
        return '<div class="srv-line"><span class="srv-k">' + esc(s.key) + '</span>' +
          '<span class="srv-v" dir="auto">' + esc(o.conf) + '</span></div>';
      }).join('');
    }

    function cardsHtml() {
      return SETTINGS.map(function (s, i) {
        var opts = s.options.map(function (o, j) {
          return '<button type="button" class="srv-opt' + (state[i] === j ? ' on' : '') +
            '" data-s="' + i + '" data-o="' + j + '"' + (o.rtl ? ' dir="rtl"' : '') + '>' +
            '<span class="tick"></span><span class="srv-opt-t">' + esc(o.label) + '</span></button>';
        }).join('');
        return '<div class="srv-card" id="srvCard' + i + '">' +
          '<div class="srv-head"><span class="srv-num">' + (i + 1) + '</span>' +
          '<div class="srv-title">' + esc(s.title) + '</div></div>' +
          '<div class="srv-opts">' + opts + '</div>' +
          '<div class="srv-note" id="srvNote' + i + '" hidden></div></div>';
      }).join('');
    }

    root.innerHTML =
      '<div class="srv-wrap">' +
        '<div class="srv-bar"><span class="dots"><i></i><i></i><i></i></span>' +
          '<b>server.conf · school-web-01</b><span class="spacer"></span>' +
          '<span class="srv-count" id="srvCount">لم يُفحص</span></div>' +
        '<div class="srv-body" id="srvConf">' + confHtml() + '</div>' +
      '</div>' +
      '<div id="srvCards">' + cardsHtml() + '</div>' +
      '<div class="ex-actions" style="margin-top:12px">' +
        '<button class="btn primary sm" id="srvCheck">افحص السيرفر</button>' +
      '</div>' +
      '<div class="out" id="srvOut" hidden></div>';

    var out = root.querySelector('#srvOut');
    var countEl = root.querySelector('#srvCount');

    function clearCard(i) {
      var card = root.querySelector('#srvCard' + i);
      var note = root.querySelector('#srvNote' + i);
      card.classList.remove('bad', 'good');
      note.hidden = true;
      note.textContent = '';
    }

    root.querySelectorAll('[data-s]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = parseInt(b.getAttribute('data-s'), 10);
        var j = parseInt(b.getAttribute('data-o'), 10);
        state[i] = j;
        root.querySelectorAll('[data-s="' + i + '"]').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        root.querySelector('#srvConf').innerHTML = confHtml();
        clearCard(i);
        out.hidden = true;
        countEl.textContent = 'لم يُفحص';
        countEl.className = 'srv-count';
      });
    });

    root.querySelector('#srvCheck').addEventListener('click', function () {
      var wrong = [];
      SETTINGS.forEach(function (s, i) {
        var o = s.options[state[i]];
        var card = root.querySelector('#srvCard' + i);
        var note = root.querySelector('#srvNote' + i);
        card.classList.remove('bad', 'good');
        card.classList.add(o.safe ? 'good' : 'bad');
        note.hidden = false;
        note.textContent = o.safe ? ('آمن ✓ ' + o.note) : ('لسه خطر: ' + o.note);
        if (!o.safe) wrong.push(i + 1);
      });

      var safeCount = SETTINGS.length - wrong.length;
      countEl.textContent = safeCount + ' من ' + SETTINGS.length + ' آمن';
      countEl.className = 'srv-count ' + (wrong.length ? 'bad' : 'ok');

      out.hidden = false;
      out.textContent = '';
      var lbl = document.createElement('span');
      var body = document.createElement('div');
      lbl.className = 'lbl';
      if (!wrong.length) {
        out.className = 'out ok prose';
        lbl.textContent = 'السيرفر بقى محصّن ✓';
        body.textContent = 'الإعدادات السبعة بقت آمنة. ده اللي اتقفل: دخول root المباشر، كلمة السر في SSH، عرض المجلدات، وضع التطوير، قاعدة البيانات المكشوفة، الحساب الافتراضي، والمنافذ المفتوحة.';
        out.appendChild(lbl); out.appendChild(body);
        onPass();
      } else {
        out.className = 'out err prose';
        lbl.textContent = 'لسه فيه ' + wrong.length + ' إعداد خطر';
        body.textContent = 'راجع الأرقام: ' + wrong.join('، ') + '. كل واحد فيهم بيقرا السبب تحت الكارت بتاعه.';
        out.appendChild(lbl); out.appendChild(body);
      }
    });

    return function () { };
  };
})();
