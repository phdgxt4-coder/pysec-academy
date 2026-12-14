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
