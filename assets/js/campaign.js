/* campaign.js — حملة محاكاة بعقد دفاع موحّد.
   العقد: guard(kind, source, payload, index, previous) -> True/False
   كل عملية بتمر على الدالة دي. الحد الأقصى 80 عملية لكل تشغيل، ومفيش أي شبكة. */
(function () {
  'use strict';
  var MAX_OPS = 80, CAPACITY = 4;
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var SIMS = {
    server: {
      title: 'سيرفر المدرسة التجريبي', mode: 'server',
      mission: 'اكتب محدّد معدل في guard يسمح بأربع عمليات في الثانية كحد أقصى، وأعد نفس الحملة.',
      attack: 'for i in range(30):\n    source = "CLIENT-A"\n    path = "/api/search"\n    allow = guard("server", source, path, i, prior(source))\n    send_request("server", source, path, allow, "محدد المعدل")',
      defense: 'def guard(kind, source, payload, index, previous):\n    # كل ٦ عمليات = ثانية واحدة: اسمح بأول ٤ بس\n    return index % 6 < 4'
    },
    auth: {
      title: 'بوابة دخول تدريبية', mode: 'target',
      mission: 'حدّد المحاولات لكل مصدر: اسمح بمحاولتين كحد أقصى لنفس المصدر، وأعد حملة التخمين.',
      attack: 'for i in range(8):\n    source = "DEMO-USER"\n    payload = "تجربة كلمة مرور تدريبية"\n    allow = guard("auth", source, payload, i, prior(source))\n    send_request("target", source, payload, allow, "حد المحاولات")',
      defense: 'def guard(kind, source, payload, index, previous):\n    return previous < 2'
    },
    sqli: {
      title: 'تطبيق متجر محلي — تسجيل دخول وهمي', mode: 'target',
      mission: 'اكتب فلتر يرفض طلبات الحقن الواضحة، وأعد نفس الحملة.',
      attack: 'payload = "\' OR \'1\'=\'1\' --"\nfor i in range(5):\n    source = "CLIENT-A"\n    allow = guard("sqli", source, payload, i, prior(source))\n    send_request("target", source, payload, allow, "فلتر الحقن")',
      defense: 'def guard(kind, source, payload, index, previous):\n    text = lower(payload)\n    return " or " not in text and "--" not in payload'
    },
    xss: {
      title: 'دفتر تعليقات تجريبي', mode: 'target',
      mission: 'اكتب فلتر يرفض وسوم script والأحداث، وأعد نفس التعليق.',
      attack: 'payload = "<script>alert(\'demo\')</script>"\nfor i in range(4):\n    source = "VISITOR-A"\n    allow = guard("xss", source, payload, i, prior(source))\n    send_request("target", source, payload, allow, "ترميز المخرجات")',
      defense: 'def guard(kind, source, payload, index, previous):\n    text = lower(payload)\n    return "<script" not in text and "onerror=" not in text and "onload=" not in text'
    },
    idor: {
      title: 'خزنة فواتير اصطناعية', mode: 'target',
      mission: 'اسمح بفاتورة مونة 1042 بس، وارفض 1043 المملوكة لمستخدم تاني.',
      attack: 'for i in range(4):\n    source = "USER-mona"\n    invoice = "/invoice/1043"\n    allow = guard("idor", source, invoice, i, prior(source))\n    send_request("target", source, invoice, allow, "تحقق الملكية")',
      defense: 'def guard(kind, source, payload, index, previous):\n    return source == "USER-mona" and payload == "/invoice/1042"'
    },
    traversal: {
      title: 'مخزن ملفات افتراضي', mode: 'target',
      mission: 'ارفض أي مسار فيه .. أو يبدأ بـ /etc/، وأعد نفس الطلب.',
      attack: 'payload = "../../etc/passwd"\nfor i in range(4):\n    source = "CLIENT-A"\n    allow = guard("traversal", source, payload, i, prior(source))\n    send_request("target", source, payload, allow, "تحقق المسار")',
      defense: 'def guard(kind, source, payload, index, previous):\n    return ".." not in payload and not starts_with(payload, "/etc/")'
    },
    ssrf: {
      title: 'مفهرس روابط محلي', mode: 'target',
      mission: 'قائمة سماح للوجهات العامة بس، وارفض sim-target://internal.',
      attack: 'payload = "sim-target://internal/metadata"\nfor i in range(4):\n    source = "PREVIEW-BOT"\n    allow = guard("ssrf", source, payload, i, prior(source))\n    send_request("target", source, payload, allow, "قائمة السماح")',
      defense: 'def guard(kind, source, payload, index, previous):\n    return not starts_with(payload, "sim-target://internal")'
    },
    mobile: {
      title: 'شبكة SIM افتراضية وبوابتا رسائل ومكالمات', mode: 'mobile',
      mission: 'اكتب دفاع يجمع: حد لكل رقم، ورفض السمعة السيئة والرسائل الاحتيالية. لازم تعدّي رسالة سليمة واحدة على الأقل.',
      attack: 'campaign = [("sms", "SIM-A", "مبروك كسبت جوايز اضغط هنا"), ("sms", "SIM-A", "مبروك كسبت جوايز اضغط هنا"), ("call", "SIM-A", "مكالمة ترويجية"), ("sms", "SIM-B", "عرض خاص"), ("sms", "SIM-B", "عرض خاص"), ("call", "SIM-C", "مكالمة احتيالية")]\nfor i, item in enumerate(campaign):\n    kind, source, message = item\n    allow = guard(kind, source, message, i, prior(source))\n    send_mobile(kind, source, message, allow, "قواعد البوابة")',
      defense: 'def guard(kind, source, payload, index, previous):\n    if source == "SIM-C":\n        return False\n    if previous >= 1:\n        return False\n    text = lower(payload)\n    return "كسبت" not in text and "احتيالي" not in text'
    }
  };

  var REPUTATION = { 'SIM-A': 'سمعة جيدة', 'SIM-B': 'سمعة متوسطة', 'SIM-C': 'سمعة سيئة' };

  function baseGuard() { return 'def guard(kind, source, payload, index, previous):\n    return True\n'; }

  function chartSvg(series, capacity) {
    var W = 360, H = 130, L = 26, R = 8, T = 14, B = 24;
    var max = Math.max(capacity + 2, series.reduce(function (m, p) { return Math.max(m, p.load); }, 0), 1);
    var x = function (i) { return series.length < 2 ? (W - L - R) / 2 + L : L + i * (W - L - R) / (series.length - 1); };
    var y = function (v) { return T + (H - T - B) * (1 - v / max); };
    var path = series.map(function (p, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.load).toFixed(1); }).join(' ');
    var capY = y(capacity);
    return '<svg class="sim-chart-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="رسم الحمل مقابل السعة">' +
      '<line x1="26" y1="' + capY.toFixed(1) + '" x2="352" y2="' + capY.toFixed(1) + '" class="cap-line"/>' +
      '<path d="' + path + '" class="load-line"/>' +
      series.map(function (p, i) { return '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.load).toFixed(1) + '" r="3.4" class="pt' + (p.load > capacity ? ' hot' : '') + '"/>'; }).join('') +
      '</svg>';
  }

  function runServer(ops) {
    var seconds = 5, perSecond = Math.ceil(ops.length / seconds) || 1, series = [], served = 0, blocked = 0, down = false, downtime = 0, streak = 0, maxRps = 0;
    for (var s = 0; s < seconds; s++) {
      var group = ops.slice(s * perSecond, (s + 1) * perSecond);
      var incoming = 0;
      group.forEach(function (o) { if (o.allowed) incoming++; else blocked++; });
      maxRps = Math.max(maxRps, incoming);
      if (down) { if (incoming <= CAPACITY) streak++; else streak = 0; if (streak >= 2) { down = false; streak = 0; } }
      if (incoming > CAPACITY && !down) { down = true; streak = 0; }
      if (down) downtime++;
      var canServe = down ? 0 : Math.min(incoming, CAPACITY);
      served += canServe;
      series.push({ load: incoming, down: down });
    }
    return {
      mode: 'server', series: series, capacity: CAPACITY, served: served, blocked: blocked,
      downtime: downtime, maxRps: maxRps,
      success: maxRps <= CAPACITY && downtime === 0,
      metrics: [['أقصى حمل في الثانية', maxRps], ['طلبات اتنفّذت', served], ['طلبات اتمنعت', blocked], ['ثواني سقوط', downtime]]
    };
  }

  function leakCheck(id, op) {
    if (!op.allowed) return false;
    var p = String(op.payload).toLowerCase();
    if (id === 'sqli') return p.indexOf("' or ") > -1 || p.indexOf('--') > -1;
    if (id === 'xss') return p.indexOf('<script') > -1 || p.indexOf('onerror=') > -1 || p.indexOf('onload=') > -1;
    if (id === 'idor') return op.payload !== '/invoice/1042';
    if (id === 'traversal') return p.indexOf('..') > -1 || p.indexOf('/etc/') === 0;
    if (id === 'ssrf') return p.indexOf('sim-target://internal') === 0;
    if (id === 'auth') return true;
    return false;
  }

  function runTarget(id, ops) {
    var leaks = 0, blocked = 0, allowed = 0, series = [];
    ops.forEach(function (o) {
      if (!o.allowed) { blocked++; return; }
      allowed++;
      if (leakCheck(id, o)) leaks++;
    });
    var perSecond = Math.ceil(ops.length / 4) || 1;
    for (var s = 0; s < 4; s++) {
      var g = ops.slice(s * perSecond, (s + 1) * perSecond);
      series.push({ load: g.filter(function (o) { return o.allowed; }).length, down: false });
    }
    return {
      mode: 'target', series: series, capacity: CAPACITY, leaks: leaks, blocked: blocked, allowed: allowed,
      success: leaks === 0 && blocked > 0,
      metrics: [['عمليات وصلت', allowed], ['عمليات اتمنعت', blocked], ['نتائج ثغرة', leaks]]
    };
  }

  function runMobile(ops, target) {
    var sms = 0, calls = 0, allowed = 0, blocked = 0, badAllowed = 0, goodAllowed = 0, rows = [];
    ops.forEach(function (o) {
      if (o.kind === 'call') calls++; else sms++;
      if (!o.allowed) { blocked++; return; }
      allowed++;
      var p = String(o.payload);
      var bad = o.source === 'SIM-C' || p.indexOf('كسبت') > -1 || p.indexOf('احتيالي') > -1;
      if (bad) badAllowed++; else goodAllowed++;
      rows.push({ target: target || 'SIM', kind: o.kind, source: o.source, payload: o.payload, allowed: o.allowed, bad: bad });
    });
    return {
      mode: 'mobile', series: [{ load: sms, down: false }, { load: calls, down: false }], capacity: CAPACITY,
      sms: sms, calls: calls, allowed: allowed, blocked: blocked, badAllowed: badAllowed, goodAllowed: goodAllowed,
      target: target, rows: rows,
      success: badAllowed === 0 && goodAllowed >= 1,
      metrics: [['رسائل', sms], ['مكالمات', calls], ['اتمنع', blocked], ['عدّى (ضار)', badAllowed], ['عدّى (سليم)', goodAllowed]]
    };
  }

  function dashboard(res, id, defended) {
    var html = '<div class="sim-summary ' + (defended && res.success ? 'passed' : '') + '"><b>' +
      (defended && res.success ? 'نجحت مهمة التنفيذ ✓' : defended ? 'نتيجة جولة الدفاع' : 'خط الأساس — بلا دفاع') + '</b>' +
      '<div class="sim-metrics">' + res.metrics.map(function (m) {
        return '<div><span>' + esc(m[0]) + '</span><b>' + esc(m[1]) + '</b></div>';
      }).join('') + '</div></div>';
    html += '<div class="sim-panel"><div class="sim-panel-title"><b>الحمل مقابل السعة</b><span>رسم من نتيجة التشغيل</span></div>' +
      chartSvg(res.series, res.capacity) +
      '<div class="sim-legend" dir="rtl"><span><i class="key-load"></i> الحمل (طلبات/ثانية)</span>' +
      '<span><i class="key-cap"></i> السعة (' + res.capacity + ')</span></div></div>';
    if (res.mode === 'mobile') {
      html += '<div class="sim-panel"><div class="sim-panel-title"><b>بوابات الشبكة الوهمية</b><span>رسائل / مكالمات</span></div>' +
        '<div class="sim-gateway-grid"><div><b>بوابة الرسائل</b><span>' + res.sms + ' عملية</span></div>' +
        '<div><b>بوابة المكالمات</b><span>' + res.calls + ' عملية</span></div></div>' +
        '<p class="sim-num-note">الرقم الهدف (وهمي): <b dir="ltr">' + esc(res.target || '—') + '</b> — مفيش أي مكالمة أو رسالة حقيقية بتتبعت.</p></div>';
      html += '<div class="sim-panel"><div class="sim-panel-title"><b>لوج العمليات</b><span>' + (res.rows || []).length + ' عملية على رقم وهمي</span></div>' +
        '<div class="sim-log">' + (res.rows || []).slice(0, 10).map(function (r) {
          return '<div class="sim-line ' + (r.allowed ? (r.bad ? 'err' : 'ok') : 'dim') + '" dir="rtl">' +
            '<span dir="ltr" class="mono">' + esc(r.kind === 'call' ? 'CALL' : 'SMS') + ' → ' + esc(r.target || 'SIM') + '</span>' +
            ' · ' + esc(r.source) + ' · ' + (r.allowed ? (r.bad ? 'عدّى (ضار)' : 'عدّى (سليم)') : 'اتمنع') +
            ' · <span dir="rtl">' + esc(String(r.payload).slice(0, 40)) + '</span></div>';
        }).join('') + '</div></div>';
    }
    return html;
  }

  function mount(host, spec) {
    var id = spec.scenario || 'server';
    var sim = SIMS[id] || SIMS.server;
    var s = Object.assign({}, sim, spec || {});
    host.className = 'card sim-card';
    host.innerHTML =
      '<div class="sim-head"><span class="sim-badge">' + esc(spec.badge || 'محاكاة معزولة') + '</span>' +
      '<h3>' + esc(s.title) + '</h3>' +
      '<p class="dim small">حد أقصى ' + MAX_OPS + ' عملية لكل تشغيل · مفيش إنترنت ولا أرقام حقيقية ولا إرسال خارجي</p>' +
      '<p class="sim-note">' + esc(s.mission) + '</p></div>' +
      (s.mode === 'mobile'
        ? '<div class="sim-numbers"><b>أرقام وهمية غير قابلة للاتصال</b><div>' +
          Object.keys(REPUTATION).map(function (k) { return '<span class="chip sm">' + k + ' · ' + REPUTATION[k] + '</span>'; }).join('') +
          '</div><small>بوابة رسائل + بوابة مكالمات · مفيش أي إرسال حقيقي</small>' +
          '<label class="sim-field sim-num-field">الرقم الهدف (وهمي)' +
          '<input data-camp="number" dir="ltr" inputmode="numeric" autocomplete="off" value="' + esc(s.number || '') + '" placeholder="01xxxxxxxxx"></label>' +
          '<p class="sim-num-note">رقم وهمي — مفيش أي مكالمة أو رسالة حقيقية بتتبعت.</p></div>'
        : '<div class="sim-target"><span class="sim-dot"></span><div class="sim-target-body"><b>الهدف الوهمي</b><code dir="ltr">sim-target://local/' + esc(id) + '</code><span class="dim small">مقيّد جوه الصفحة</span></div></div>') +
      '<div class="sim-code-grid">' +
      '<label class="sim-code-card"><span>الحملة الثابتة — نفس الكود في الجولتين</span><textarea class="sim-attack" dir="ltr" readonly spellcheck="false"></textarea></label>' +
      '<label class="sim-code-card"><span>دفاعك: دالة guard</span><textarea class="sim-defense" dir="ltr" spellcheck="false"></textarea></label></div>' +
      '<div class="ex-actions"><button class="btn sm" data-camp="base">شغّل بلا دفاع</button>' +
      '<button class="btn primary sm" data-camp="defended">أعد نفس الحملة بدفاعي</button>' +
      '<button class="btn ghost sm" data-camp="reset">استعادة الدفاع</button></div>' +
      '<div class="out sim-feedback" data-camp="fb" hidden></div>' +
      '<div data-camp="dash" hidden></div>';

    var q = function (sel) { return host.querySelector(sel); };
    var attack = q('.sim-attack'), defense = q('.sim-defense'), fb = q('[data-camp="fb"]'), dash = q('[data-camp="dash"]');
    var draftKey = 'pysec.camp.' + id;
    attack.value = s.attack;
    try { defense.value = localStorage.getItem(draftKey) || s.defense; } catch (e) { defense.value = s.defense; }
    defense.addEventListener('input', function () { try { localStorage.setItem(draftKey, defense.value.slice(0, 8000)); } catch (e) { /* ignore */ } });
    var baseline = null;

    function readNumber() {
      var box = host.querySelector('[data-camp="number"]');
      if (!box) return { ok: true, value: '' };
      var raw = String(box.value || '').trim();
      var digits = raw.replace(/[\s+\-()]/g, '');
      if (!digits) return { ok: true, value: '' };
      if (!/^[0-9]{6,15}$/.test(digits)) {
        return { ok: false, message: 'الرقم لازم يكون أرقام بس (من 6 لـ 15 رقم). مثال على الشكل: 01xxxxxxxxx' };
      }
      return { ok: true, value: digits };
    }

    function execute(defended) {
      var num = readNumber();
      if (!num.ok) {
        fb.hidden = false;
        fb.className = 'out sim-feedback err';
        fb.textContent = num.message;
        return;
      }
      var code = baseGuard() + (defended ? defense.value : '') + '\n' + attack.value;
      var btns = Array.prototype.slice.call(host.querySelectorAll('[data-camp="base"],[data-camp="defended"]'));
      btns.forEach(function (b) { b.disabled = true; });
      fb.hidden = false;
      fb.className = 'out sim-feedback';
      fb.textContent = 'بشغّل الحملة على الهدف الوهمي…';
      window.PyRunner.runSimulation(code).then(function (res) {
        btns.forEach(function (b) { b.disabled = false; });
        if (!res || !res.ok) {
          fb.className = 'out sim-feedback err';
          fb.textContent = 'المحاكاة ماشتغلتش: ' + ((res && res.err) || 'راجع الكود.');
          return;
        }
        var data = null;
        try { data = JSON.parse(res.result); } catch (e) { data = null; }
        if (!data) { fb.textContent = 'مقدرتش أقرا نتيجة المحاكاة.'; return; }
        var ops = (data.ops || []).slice(0, MAX_OPS);
        if (!ops.length) {
          fb.className = 'out sim-feedback err';
          fb.textContent = 'الكود ما أنتجش أي عملية. استخدم send_request أو send_mobile جوه الحملة.' + (data.error ? ' الخطأ: ' + data.error : '');
          return;
        }
        var result = s.mode === 'server' ? runServer(ops) : (s.mode === 'mobile' ? runMobile(ops, num.value) : runTarget(id, ops));
        if (!defended) baseline = result;
        if (defended && !baseline) {
          var open = ops.map(function (o) { var c = Object.assign({}, o); c.allowed = true; return c; });
          baseline = s.mode === 'server' ? runServer(open) : (s.mode === 'mobile' ? runMobile(open, num.value) : runTarget(id, open));
        }
        dash.hidden = false;
        dash.innerHTML = dashboard(result, id, defended);
        var capNote = data.capped ? ' اتوقفت عند سقف ' + MAX_OPS + ' عملية عشان الصفحة متتعلقش.' : '';
        fb.className = 'out sim-feedback ' + (defended && result.success ? 'ok' : '');
        if (!defended) {
          fb.textContent = 'خط الأساس محفوظ.' + capNote + ' عدّل دالة guard وبعدين أعد نفس الحملة بالحرف.';
        } else if (result.success) {
          fb.textContent = 'الدفاع نفع: نفس الحملة، والنتيجة من بيانات المحاكاة.' + capNote;
        } else if (s.mode === 'mobile') {
          fb.textContent = 'لسه: لازم مفيش عملية ضارة تعدّي، ورسالة سليمة واحدة على الأقل تعدّي.' + capNote;
        } else if (s.mode === 'target') {
          fb.textContent = 'لسه فيه نتائج ثغرة أو مفيش منع. عدّل guard وأعد الحملة.' + capNote;
        } else {
          fb.textContent = 'لسه السيرفر بيقع أو الحمل أعلى من السعة. عدّل guard وأعد الحملة.' + capNote;
        }
      });
    }

    host.querySelector('[data-camp="base"]').onclick = function () { execute(false); };
    host.querySelector('[data-camp="defended"]').onclick = function () { execute(true); };
    host.querySelector('[data-camp="reset"]').onclick = function () {
      defense.value = s.defense; baseline = null;
      try { localStorage.removeItem(draftKey); } catch (e) { /* ignore */ }
      dash.hidden = true; fb.hidden = true;
    };
  }

  window.SimCampaign = { mount: mount, scenarios: Object.keys(SIMS), maxOps: MAX_OPS };
})();
