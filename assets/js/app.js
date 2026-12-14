/* ==========================================================================
   التطبيق: التوجيه، الواجهات، نظام التقدم، التمارين، الكويز، المعامل
   ========================================================================== */
(function () {
  'use strict';

  var PY = window.PYSEC_PYTHON || { lessons: [] };
  var SEC = window.PYSEC_SECURITY || { lessons: [], labs: [], parts: [] };
  var BAS = window.PYSEC_BASICS || { lessons: [] };
  var PRO = window.PYSEC_PROJECTS || { lessons: [] };
  function allLessons() { return BAS.lessons.concat(PY.lessons, PRO.lessons); }
  var PKEY = 'pysec.progress.v1';
  var DKEY = 'pysec.drafts.v1';
  var RING_LEN = 97.4;

  /* ---------------- storage ---------------- */
  function readJSON(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
  }
  var progress = readJSON(PKEY, { v: 1, ex: {}, labs: {} });
  if (!progress.ex) progress.ex = {};
  if (!progress.labs) progress.labs = {};
  var drafts = readJSON(DKEY, {});

  function saveProgress() { writeJSON(PKEY, progress); }

  /* ---------------- helpers ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function normalize(s) {
    return String(s == null ? '' : s)
      .replace(/\r\n/g, '\n').replace(/\u00a0/g, ' ')
      .split('\n').map(function (l) { return l.replace(/[ \t]+$/, ''); }).join('\n')
      .replace(/^\n+/, '').replace(/\n+$/, '');
  }
  var toastTimer = null;
  function toast(msg, kind) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.className = 'toast show' + (kind ? ' ' + kind : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.className = 'toast' + (kind ? ' ' + kind : ''); }, 1300);
  }
  function pct(a, b) { return b > 0 ? Math.round((a / b) * 100) : 0; }

  /* ---------------- totals ---------------- */
  function trackTotal(track) { return track.lessons.reduce(function (n, l) { return n + l.exercises.length; }, 0); }
  function trackSolved(track) {
    return track.lessons.reduce(function (n, l) {
      return n + l.exercises.filter(function (e) { return !!progress.ex[e.id]; }).length;
    }, 0);
  }
  function pyTotal() { return trackTotal(BAS) + trackTotal(PY); }
  function pySolved() { return trackSolved(BAS) + trackSolved(PY); }
  function lessonSolved(l) {
    return l.exercises.length > 0 && l.exercises.every(function (e) { return !!progress.ex[e.id]; });
  }
  function allLessonsAll() { return allLessons().concat(SEC.lessons || []); }

  function simCount() {
    var map = window.PYSEC_SIMS || {};
    return allLessonsAll().filter(function (l) { return !!(l.sim || map[l.id]); }).length;
  }

  function lessonSolvedCount(l) {
    return l.exercises.filter(function (e) { return !!progress.ex[e.id]; }).length;
  }
  function lessonsDone() { return allLessons().filter(lessonSolved).length; }
  function labsPassed() { return SEC.labs.filter(function (l) { return !!progress.labs[l.id]; }).length; }
  function overall() { return pct(pySolved() + labsPassed(), pyTotal() + SEC.labs.length); }

  function updateRing() {
    var p = overall();
    var fg = $('#ringFg'), txt = $('#ringTxt');
    if (fg) fg.style.strokeDashoffset = String(RING_LEN - (RING_LEN * p / 100));
    if (txt) txt.textContent = p + '%';
  }

  /* ---------------- shared render bits ---------------- */
  function codeBlock(code, opts) {
    opts = opts || {};
    var head = opts.title ? '<div class="cb-head"><span>' + esc(opts.title) + '</span><span>python</span></div>' : '';
    return '<div class="code-block">' + head + '<pre>' + esc(code) + '</pre></div>';
  }
  function bar(p, cls) {
    return '<div class="bar ' + (cls || '') + '"><i style="width:' + p + '%"></i></div>';
  }
  var BADGE_ICONS = {
    play: '<path d="M8 5l11 7-11 7z"/>',
    grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 00-3 11v2h6v-2a6 6 0 00-3-11z"/>',
    book: '<path d="M4 19V5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19a2 2 0 012-2h13"/>',
    shield: '<path d="M12 3l7 3v6c0 4.4-3 8.2-7 9-4-.8-7-4.6-7-9V6l7-3z"/>',
    code: '<path d="M9 6l-5 6 5 6"/><path d="M15 6l5 6-5 6"/>',
    chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>'
  };
  function badgeIcon(key) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (BADGE_ICONS[key] || '') + '</svg>';
  }
  function goalLine(text) {
    return '<p class="muted small" style="margin-top:10px"><span class="goal-tag">الهدف</span>' + esc(text) + '</p>';
  }
  function noteBox(html, cls) {
    return '<div class="note ' + (cls || '') + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01"/><path d="M11 12h1v4h1"/></svg>' +
      '<div>' + html + '</div></div>';
  }

  /* ---------------- views ---------------- */
  function renderHome() {
    var firstLesson = null;
    for (var i = 0; i < PY.lessons.length; i++) {
      if (!lessonSolved(PY.lessons[i])) { firstLesson = PY.lessons[i]; break; }
    }
    var cta = firstLesson
      ? { href: '#/python/' + firstLesson.id, label: pySolved() > 0 ? 'كمّل من حيث وقفت' : 'ابدأ أول درس' }
      : { href: '#/security', label: 'المسار التاني: الأمن' };

    var pyPct = pct(pySolved(), pyTotal());
    var secPct = pct(labsPassed(), Math.max(SEC.labs.length, 1));

    var html = '';
    html += '<section class="hero"><div class="hero-glow"></div>' +
      '<h1>اتعلّم <em>بايثون</em> للأخير، وافهم <em>الأمن</em> صح</h1>' +
      '<p>كل درس بيتنفّذ قدامك: تكتب الكود، تشغّله في المتصفح، والموقع يصحّح تمارينك لوحده. ومعامل تدريب على أهداف محاكاة جوه الصفحة.</p>' +
      '<div class="row"><a class="btn primary" href="' + cta.href + '">' + cta.label + '</a>' +
      '<a class="btn ghost" href="#/progress">شوف تقدمي</a></div></section>';

    html += '<div class="stats">' +
      '<div class="stat"><b>' + pySolved() + '/' + pyTotal() + '</b><span>تمارين محلولة</span></div>' +
      '<div class="stat"><b>' + lessonsDone() + '/' + allLessons().length + '</b><span>دروس مكتملة</span></div>' +
      '<div class="stat"><b>' + labsPassed() + '/' + SEC.labs.length + '</b><span>معامل مجتازة</span></div>' +
      '</div>';

    html += '<div class="section-title"><h2>المسارات</h2><span>اختار وابدأ</span></div>';
    var basPct = pct(trackSolved(BAS), Math.max(trackTotal(BAS), 1));
    html += '<div class="tracks">';
    html += '<a class="track" href="#/basics">' +
      '<div class="track-top"><span class="track-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5V6a2 2 0 012-2h12a2 2 0 012 2v13.5"/><path d="M8 8h8"/><path d="M8 12h5"/></svg></span>' +
      '<div><h3>التأسيس: من الصفر المطلق</h3><p>' + esc(BAS.desc) + '</p></div></div>' +
      bar(basPct) +
      '<div class="meta"><span>' + BAS.lessons.length + ' دروس · ' + trackTotal(BAS) + ' تمرين</span><span>' + basPct + '%</span></div></a>';
    html += '<a class="track" href="#/python">' +
      '<div class="track-top"><span class="track-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l-5 6 5 6"/><path d="M15 6l5 6-5 6"/></svg></span>' +
      '<div><h3>بايثون: من الصفر للاحتراف</h3><p>' + esc(PY.desc) + '</p></div></div>' +
      bar(pyPct) +
      '<div class="meta"><span>' + PY.lessons.length + ' درس · ' + trackTotal(PY) + ' تمرين</span><span>' + pyPct + '%</span></div></a>';

    html += '<a class="track" href="#/security">' +
      '<div class="track-top"><span class="track-ico gold"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.4-3 8.2-7 9-4-.8-7-4.6-7-9V6l7-3z"/></svg></span>' +
      '<div><h3>الأمن السيبراني بالتفصيل</h3><p>' + esc(SEC.desc) + '</p></div></div>' +
      bar(secPct, 'gold') +
      '<div class="meta"><span>هجوم · دفاع · ' + SEC.labs.length + ' معمل</span><span>' + secPct + '%</span></div></a>';
    html += '<a class="track" href="#/projects">' +
      '<div class="track-top"><span class="track-ico gold"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 105.4 5.4L9.6 22H4v-5.6z"/><path d="M17 3l4 4"/></svg></span>' +
      '<div><h3>ورشة عملية: مشاريع كاملة</h3><p>' + esc(PRO.desc) + '</p></div></div>' +
      bar(pct(trackSolved(PRO), Math.max(trackTotal(PRO), 1))) +
      '<div class="meta"><span>' + PRO.lessons.length + ' مشروع · ' + trackTotal(PRO) + ' مهمة تنفيذ</span><span>' + pct(trackSolved(PRO), Math.max(trackTotal(PRO), 1)) + '%</span></div></a>';
    var catAll = window.PYSEC_CATALOG || [];
    html += '<a class="track" href="#/catalog">' +
      '<div class="track-top"><span class="track-ico gold"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h10"/></svg></span>' +
      '<div><h3>موسوعة الهجمات والدفاعات</h3><p>كل هجوم باسمه وتعريفه وفكرته وإزاي بيتصد، وكل دفاع بنفس الشكل.</p></div></div>' +
      '<div class="meta"><span>' + catAll.filter(function (t) { return t.kind === 'attack'; }).length + ' هجوم · ' + catAll.filter(function (t) { return t.kind === 'defense'; }).length + ' دفاع</span><span>مفتوح</span></div></a>';
    html += '</div>';

    html += '<a class="track" href="#/sim" style="margin-top:10px">' +
      '<div class="track-top"><span class="track-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3 8 4-16 3 8h4"/></svg></span>' +
      '<div><h3>معمل المحاكاة</h3><p>سيرفر وهمي، قاعدة بيانات فيها ثغرة، ومستودع Git — كلهم جوه الصفحة ومن غير إنترنت.</p></div></div>' +
      '<div class="meta"><span>حمل · حقن SQL · XSS · تسريب مفتاح · SIM وبوابتين · Git</span><span>مفتوح</span></div></a>';

    html += noteBox('<b>الخصوصية:</b> تقدمك محفوظ في متصفحك بس. مفيش حساب، مفيش سيرفر، ومفيش أي بيانات بتطلع من جهازك.');
    html += noteBox('<b>في مسار الأمن:</b> كل التدريب على أهداف محاكاة جوه الصفحة. مفيش أي موقع حقيقي، والغرض تعليمي بالكامل.', 'gold');

    setView(html);
    setTab('home');
  }

  function renderSimLab() {
    var html = '';
    html += '<a class="back" href="#/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg> الرئيسية</a>';
    html += '<div class="lesson-head"><h1>معمل المحاكاة</h1>' +
      '<p class="muted small" style="margin-top:6px">هدف واحد وهمي تتدرب عليه من أي درس: سيرفر الاختبار، قاعدة بيانات وهمية، ومستودع Git.</p></div>';
    html += noteBox('كل حاجة هنا جوّه الصفحة: مفيش إنترنت، مفيش سيرفر حقيقي، وكل البيانات وهمية. مفيش أي أمر بيتنفّذ على جهاز حقيقي أو موقع حقيقي.', 'gold');
    html += '<div class="section-title"><h2>سيرفر الاختبار الوهمي</h2><span>حمل · سقف · سقوط ورجوع</span></div>';
    html += '<div id="simFlood"></div>';
    html += '<div class="section-title"><h2>قاعدة بيانات فيها ثغرة</h2><span>حقن SQL · هجوم ودفاع</span></div>';
    html += '<div id="simSql"></div>';
    html += '<div class="section-title"><h2>حملة محاكاة: عقد دفاع موحّد</h2><span>guard(kind, source, payload, index, previous)</span></div>';
    html += '<div id="simCampaign"></div>';
    html += '<div class="section-title"><h2>شبكة SIM وهمية وبوابتا رسائل ومكالمات</h2><span>أرقام غير قابلة للاتصال</span></div>';
    html += '<div id="simMobile"></div>';
    html += '<div class="section-title"><h2>هدف XSS</h2><span>ضعيف مقابل آمن</span></div>';
    html += '<div id="simXss"></div>';
    html += '<div class="section-title"><h2>مستودع اتسرّب منه مفتاح</h2><span>افحص وصلّح</span></div>';
    html += '<div id="simLeak"></div>';
    html += '<div class="section-title"><h2>مستودع Git وهمي</h2><span>أوامر حقيقية على مستودع محاكاة</span></div>';
    html += '<div id="simRepo"></div>';
    setView(html);
    setTab('home');
    if (window.Sim) {
      window.Sim.mount($('#simFlood'), { kind: 'flood', title: 'سيرفر الاختبار الوهمي', subtitle: 'بيستقبل طلبات وهمية ويقيس الحمل' });
      window.Sim.mount($('#simSql'), { kind: 'sqli', title: 'صفحة دخول فيها ثغرة حقن SQL', subtitle: 'قاعدة بيانات وهمية جوّه المتصفح' });
      window.Sim.mount($('#simCampaign'), { kind: 'campaign', scenario: 'server', title: 'سيرفر المدرسة التجريبي' });
      window.Sim.mount($('#simMobile'), { kind: 'campaign', scenario: 'mobile', title: 'شبكة SIM افتراضية' });
      window.Sim.mount($('#simXss'), { kind: 'xss', title: 'هدف XSS', subtitle: 'نفس التعليق في كود ضعيف وكود آمن' });
      window.Sim.mount($('#simLeak'), { kind: 'leak', title: 'مستودع اتسرّب منه مفتاح', subtitle: 'افحص وصلّح بنفسك' });
      window.Sim.mount($('#simRepo'), { kind: 'repo', title: 'مستودع Git وهمي', subtitle: 'اكتب أوامر Git وشوف الحالة' });
    }
  }

  function renderPython() { renderTrack(PY, '#/python', 'python'); }
  function renderBasics() { renderTrack(BAS, '#/basics', 'basics'); }
  function renderProjects() { renderTrack(PRO, '#/projects', 'projects'); }

  function renderTrack(track, base, tab) {
    var html = '';
    var doneCount = track.lessons.filter(lessonSolved).length;
    html += '<div class="lesson-head"><h1>' + esc(track.title) + '</h1>' +
      '<p class="muted small" style="margin-top:6px">' + esc(track.subtitle) + '</p>' +
      '<div class="row" style="margin-top:10px">' + bar(pct(trackSolved(track), Math.max(trackTotal(track), 1))) + '</div>' +
      '<div class="row wrap" style="margin-top:8px"><span class="chip info">' + doneCount + ' من ' + track.lessons.length + ' درس مكتمل</span>' +
      '<span class="chip">' + trackSolved(track) + ' من ' + trackTotal(track) + ' تمرين</span></div></div>';

    html += '<div class="lesson-list">';
    track.lessons.forEach(function (l, idx) {
      var done = lessonSolved(l);
      var solved = lessonSolvedCount(l);
      html += '<a class="lesson-item' + (done ? ' done' : '') + '" href="' + base + '/' + l.id + '">' +
        '<span class="lesson-num">' + (done ? '✓' : (idx + 1)) + '</span>' +
        '<span class="lesson-body"><b>' + esc(l.title) + '</b>' +
        '<span>' + esc(l.level) + ' · ' + l.minutes + ' دقيقة · ' + solved + '/' + l.exercises.length + ' تمرين</span></span>' +
        '<span class="lesson-go">‹</span></a>';
    });
    html += '</div>';
    html += noteBox(tab === 'basics'
      ? 'لو دي أول مرة تكتب كود، امشي بالترتيب من أول درس. كل درس قصير ومبني على اللي قبله.'
      : 'الترتيب مقصود. كل درس بيبني على اللي قبله، والتمارين هي اللي بتثبّت الفهم.');
    setView(html);
    setTab(tab);
  }

  function renderFlowLesson(l, track, base, tab, idx) {
    var used = {};
    (l.flow || []).forEach(function (st) { if (st.ex) used[st.ex] = true; });
    var extra = (l.exercises || []).filter(function (e) { return !used[e.id]; });

    var html = '';
    html += '<a class="back" href="' + base + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg> ' + esc(track.title) + '</a>';
    html += '<div class="lesson-head flow-head"><h1>' + esc(l.title) + '</h1>' +
      '<div class="row wrap"><span class="chip">' + esc(l.level) + '</span>' +
      '<span class="chip">' + l.minutes + ' دقيقة</span>' +
      '<span class="chip' + (lessonSolved(l) ? ' ok' : '') + '">' + lessonSolvedCount(l) + '/' + l.exercises.length + ' تمرين</span></div>' +
      (l.goal ? goalLine(l.goal) : '') + '</div>';
    html += '<div id="flowHost" class="flow-host"></div>';

    var more = '';
    more += '<div class="prose">';
    (l.sections || []).forEach(function (sec) {
      more += '<h3>' + sec.h + '</h3>';
      if (sec.p) more += '<p>' + sec.p + '</p>';
      if (sec.code) more += codeBlock(sec.code);
    });
    more += '</div>';
    if (l.quiz && l.quiz.length) {
      more += '<div class="section-title"><h2>اختبر فهمك</h2><span>' + l.quiz.length + ' سؤال</span></div>';
      l.quiz.forEach(function (q, i) { more += quizHtml(q, i); });
    }
    if (extra.length) {
      more += '<div class="section-title"><h2>تمارين زيادة</h2><span>' + extra.length + '</span></div>';
      extra.forEach(function (ex, i) {
        var solved = !!progress.ex[ex.id];
        more += '<div class="exercise' + (solved ? ' solved' : '') + '" data-ex="' + esc(ex.id) + '">' +
          '<div class="ex-head"><span class="ex-badge">' + (solved ? '✓' : (i + 1)) + '</span><p>' + ex.prompt + '</p></div>' +
          '<div class="expect"><span>المخرجات المطلوبة:</span><code>' + esc(ex.expected) + '</code></div>' +
          '<div class="editor-wrap"><textarea spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="محرر الكود"></textarea></div>' +
          '<div class="ex-actions"><button class="btn primary sm" data-act="check">تحقّق</button>' +
          '<button class="btn sm" data-act="run">▶ تشغيل</button>' +
          '<button class="btn ghost sm" data-act="hint">تلميح</button>' +
          '<button class="btn ghost sm" data-act="reset">استعادة</button></div>' +
          '<div class="hint" hidden></div><div class="out" hidden></div></div>';
      });
    }
    html += '<details class="more-box"><summary>الشرح الكامل والاختبار والتمارين الزيادة</summary><div class="more-body">' + more + '</div></details>';

    var prev = track.lessons[idx - 1], next = track.lessons[idx + 1];
    html += '<div class="row" style="margin-top:18px;gap:10px">';
    if (prev) html += '<a class="btn ghost sm" href="' + base + '/' + prev.id + '">→ ' + esc(prev.title) + '</a>';
    if (next) html += '<a class="btn sm" href="' + base + '/' + next.id + '" style="margin-inline-start:auto">' + esc(next.title) + ' ←</a>';
    html += '</div>';

    setView(html);
    setTab(tab);
    bindLesson(l);
    window.Flow.render($('#flowHost'), l, {
      draft: function (id, fb) { return drafts[id] != null ? drafts[id] : fb; },
      setDraft: function (id, v) { drafts[id] = v; writeJSON(DKEY, drafts); },
      solve: function (id) {
        if (progress.ex[id]) return;
        progress.ex[id] = true;
        saveProgress();
        updateRing();
        toast('صح ✓ اتحسب في تقدمك', 'ok');
      },
      finish: function (lesson) {
        toast('خلصت درس «' + lesson.title + '» 🎉', 'ok');
        var nx = track.lessons[idx + 1];
        if (nx) location.hash = base + '/' + nx.id;
        else location.hash = base;
      }
    });
    if (window.Terms) window.Terms.link($('#view'));
  }

  function renderLesson(id) {
    var track = PY, base = '#/python', tab = 'python', idx = -1;
    BAS.lessons.forEach(function (l, i) { if (l.id === id) { track = BAS; base = '#/basics'; tab = 'basics'; idx = i; } });
    if (idx < 0) { PY.lessons.forEach(function (l, i) { if (l.id === id) idx = i; }); }
    if (idx < 0) { PRO.lessons.forEach(function (l, i) { if (l.id === id) { track = PRO; base = '#/projects'; tab = 'projects'; idx = i; } }); }
    if (idx < 0) { renderNotFound(); return; }
    var l = track.lessons[idx];
    if (l.flow && l.flow.length && window.Flow) { renderFlowLesson(l, track, base, tab, idx); return; }

    var html = '';
    html += '<a class="back" href="' + base + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg> ' + esc(track.title) + '</a>';
    html += '<div class="lesson-head"><h1>' + esc(l.title) + '</h1>' +
      '<div class="row wrap"><span class="chip">' + esc(l.level) + '</span>' +
      '<span class="chip">' + l.minutes + ' دقيقة</span>' +
      '<span class="chip' + (lessonSolved(l) ? ' ok' : '') + '">' + lessonSolvedCount(l) + '/' + l.exercises.length + ' تمرين</span></div>' +
      (l.goal ? goalLine(l.goal) : '') +
      '</div>';

    html += '<div class="card" style="margin-top:14px"><div class="prose">';
    l.sections.forEach(function (s) {
      html += '<h3>' + s.h + '</h3>';
      if (s.p) html += '<p>' + s.p + '</p>';
      if (s.code) html += codeBlock(s.code);
    });
    html += '</div></div>';

    var simSpec = l.sim || (window.PYSEC_SIMS || {})[l.id] || null;
    var sandbox = !simSpec;
    if (sandbox) {
      simSpec = {
        kind: 'code',
        badge: 'تجربة معزولة',
        title: 'ساحة تجربة: بايثون في المتصفح',
        subtitle: 'مساحة حرة للدرس ده — الكود بيتنفّذ جوه الصفحة بس',
        task: 'جرّب أفكار الدرس: عدّل الكود وشغّله، وشوف المخرجات أو الخطأ فورًا.',
        starter: '# اكتب أي كود من الدرس وجرّبه هنا\nprint("جاهز")\n'
      };
    }
    html += '<div class="section-title"><h2>' + (sandbox ? 'ساحة تجربة' : 'محاكاة') + '</h2><span>' +
      (sandbox ? 'تشغيل فوري' : 'هدف وهمي') + '</span></div>';
    html += '<div id="simHost"></div>';

    if (l.example) {
      html += '<div class="section-title"><h2>جرّبه بنفسك</h2><span>شغّل وعدّل</span></div>';
      html += '<div class="card"><div class="prose"><p style="font-weight:800;color:#fff">' + esc(l.example.title) + '</p></div>' +
        '<div class="code-block" style="margin-top:10px"><pre id="exampleCode">' + esc(l.example.code) + '</pre></div>' +
        '<div class="ex-actions"><button class="btn primary sm" id="runExample">▶ شغّل المثال</button></div>' +
        '<div class="out" id="exampleOut" hidden></div>' +
        (l.example.note ? '<p class="dim small" style="margin-top:10px">' + esc(l.example.note) + '</p>' : '') +
        '</div>';
    }

    html += '<div class="section-title"><h2>التمارين</h2><span>تصحيح تلقائي</span></div>';
    l.exercises.forEach(function (ex, i) {
      var solved = !!progress.ex[ex.id];
      html += '<div class="exercise' + (solved ? ' solved' : '') + '" data-ex="' + esc(ex.id) + '">' +
        '<div class="ex-head"><span class="ex-badge">' + (solved ? '✓' : (i + 1)) + '</span>' +
        '<p>' + ex.prompt + '</p></div>' +
        '<div class="expect"><span>المخرجات المطلوبة:</span><code>' + esc(ex.expected) + '</code></div>' +
        '<div class="editor-wrap"><textarea spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="محرر الكود"></textarea></div>' +
        '<div class="ex-actions">' +
        '<button class="btn primary sm" data-act="check">تحقّق</button>' +
        '<button class="btn sm" data-act="run">▶ تشغيل</button>' +
        '<button class="btn ghost sm" data-act="hint">تلميح</button>' +
        '<button class="btn ghost sm" data-act="reset">استعادة</button>' +
        '</div>' +
        '<div class="hint" hidden></div>' +
        '<div class="out" hidden></div>' +
        '</div>';
    });

    if (l.quiz && l.quiz.length) {
      html += '<div class="section-title"><h2>اختبر فهمك</h2><span>' + l.quiz.length + ' سؤال</span></div>';
      l.quiz.forEach(function (q, i) { html += quizHtml(q, i); });
    }

    var prev = track.lessons[idx - 1], next = track.lessons[idx + 1];
    html += '<div class="row" style="margin-top:18px;gap:10px">';
    if (prev) html += '<a class="btn ghost sm" href="' + base + '/' + prev.id + '">→ ' + esc(prev.title) + '</a>';
    if (next) html += '<a class="btn sm" href="' + base + '/' + next.id + '" style="margin-inline-start:auto">' + esc(next.title) + ' ←</a>';
    html += '</div>';

    setView(html);
    setTab(tab);
    bindLesson(l);
    if (simSpec && window.Sim) window.Sim.mount($('#simHost'), simSpec);
    if (window.Terms) window.Terms.link($('#view'));
  }

  function quizHtml(q, i) {
    var html = '<div class="quiz" data-quiz="' + i + '">' +
      '<div class="quiz-q">' + (i + 1) + '. ' + q.q + '</div><div class="quiz-opts">';
    q.options.forEach(function (o, oi) {
      html += '<button class="opt" data-opt="' + oi + '"><span class="dot">' + (oi + 1) + '</span><span>' + o + '</span></button>';
    });
    html += '</div><div class="quiz-exp" hidden></div></div>';
    return html;
  }

  function renderSecurity() {
    var html = '';
    html += '<div class="lesson-head"><h1>' + esc(SEC.title) + '</h1>' +
      '<p class="muted small" style="margin-top:6px">' + esc(SEC.subtitle) + '</p></div>';
    html += noteBox(SEC.notice, 'gold');

    SEC.parts.forEach(function (part) {
      var iconSvg = part.icon === 'shield'
        ? '<path d="M12 3l7 3v6c0 4.4-3 8.2-7 9-4-.8-7-4.6-7-9V6l7-3z"/>'
        : (part.icon === 'flask'
          ? '<path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 002 2h10a2 2 0 002-2l-5-9V3"/>'
          : '<path d="M13 2L4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8.5z"/>');
      html += '<div class="section-title"><h2>' + esc(part.title) + '</h2><span>' +
        part.items.filter(function (i) { return i.state === 'ready'; }).length + '/' + part.items.length + '</span></div>';
      html += '<div class="card"><div class="row" style="align-items:flex-start;gap:11px">' +
        '<span class="track-ico' + (part.icon === 'attack' ? ' gold' : '') + '" style="width:38px;height:38px;border-radius:11px">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + iconSvg + '</svg></span>' +
        '<p class="small muted" style="flex:1 1 auto">' + esc(part.desc) + '</p></div>';
      html += '<div class="lesson-list" style="margin-top:12px">';
      part.items.forEach(function (item, i) {
        if (item.state === 'ready') {
          html += '<a class="lesson-item' + (item.route && item.route.indexOf('#/lab/') === 0 && progress.labs[item.route.split('/').pop()] ? ' done' : '') + '" href="' + item.route + '">' +
            '<span class="lesson-num">' + (i + 1) + '</span>' +
            '<span class="lesson-body"><b>' + esc(item.title) + '</b><span>متاح الآن</span></span>' +
            '<span class="lesson-go">‹</span></a>';
        } else {
          html += '<div class="lesson-item" style="opacity:.55">' +
            '<span class="lesson-num">' + (i + 1) + '</span>' +
            '<span class="lesson-body"><b>' + esc(item.title) + '</b><span>قيد الإضافة</span></span>' +
            '<span class="chip">قريبًا</span></div>';
        }
      });
      html += '</div></div>';
    });

    setView(html);
    setTab('security');
  }

  function renderSecLesson(id) {
    var l = null;
    SEC.lessons.forEach(function (x) { if (x.id === id) l = x; });
    if (!l) { renderNotFound(); return; }
    if (l.flow && l.flow.length && window.Flow) {
      var idxS = SEC.lessons.indexOf(l);
      renderFlowLesson(l, SEC, '#/security', 'security', idxS);
      return;
    }
    var html = '';
    html += '<a class="back" href="#/security"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg> مسار الأمن</a>';
    html += '<div class="lesson-head"><h1>' + esc(l.title) + '</h1>' +
      '<div class="row wrap"><span class="chip warn">' + esc(l.level) + '</span><span class="chip">' + l.minutes + ' دقيقة</span></div>' +
      (l.goal ? goalLine(l.goal) : '') + '</div>';

    html += '<div class="card" style="margin-top:14px"><div class="prose">';
    l.sections.forEach(function (s) {
      html += '<h3>' + s.h + '</h3>';
      if (s.p) html += '<p>' + s.p + '</p>';
      if (s.code) html += codeBlock(s.code);
    });
    html += '</div></div>';

    var simSpec = l.sim || (window.PYSEC_SIMS || {})[l.id] || null;
    var sandbox = !simSpec;
    if (sandbox) {
      simSpec = {
        kind: 'code',
        badge: 'تجربة معزولة',
        title: 'ساحة تجربة: بايثون في المتصفح',
        subtitle: 'مساحة حرة للدرس ده — الكود بيتنفّذ جوه الصفحة بس',
        task: 'جرّب أفكار الدرس: عدّل الكود وشغّله، وشوف المخرجات أو الخطأ فورًا.',
        starter: '# اكتب أي كود من الدرس وجرّبه هنا\nprint("جاهز")\n'
      };
    }
    html += '<div class="section-title"><h2>' + (sandbox ? 'ساحة تجربة' : 'محاكاة') + '</h2><span>' +
      (sandbox ? 'تشغيل فوري' : 'هدف وهمي') + '</span></div>';
    html += '<div id="simHost"></div>';

    if (l.example) {
      html += '<div class="section-title"><h2>جرّبه بنفسك</h2><span>شغّل وعدّل</span></div>';
      html += '<div class="card"><div class="prose"><p style="font-weight:800;color:#fff">' + esc(l.example.title) + '</p></div>' +
        '<div class="code-block" style="margin-top:10px"><pre id="exampleCode">' + esc(l.example.code) + '</pre></div>' +
        '<div class="ex-actions"><button class="btn primary sm" id="runExample">▶ شغّل المثال</button></div>' +
        '<div class="out" id="exampleOut" hidden></div>' +
        (l.example.note ? '<p class="dim small" style="margin-top:10px">' + esc(l.example.note) + '</p>' : '') + '</div>';
    }

    if (l.exercises && l.exercises.length) {
      html += '<div class="section-title"><h2>التمارين</h2><span>تصحيح تلقائي</span></div>';
      l.exercises.forEach(function (ex, i) {
        var solved = !!progress.ex[ex.id];
        html += '<div class="exercise' + (solved ? ' solved' : '') + '" data-ex="' + esc(ex.id) + '">' +
          '<div class="ex-head"><span class="ex-badge">' + (solved ? '✓' : (i + 1)) + '</span>' +
          '<p>' + ex.prompt + '</p></div>' +
          '<div class="expect"><span>المخرجات المطلوبة:</span><code>' + esc(ex.expected) + '</code></div>' +
          '<div class="editor-wrap"><textarea spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="محرر الكود"></textarea></div>' +
          '<div class="ex-actions">' +
          '<button class="btn primary sm" data-act="check">تحقّق</button>' +
          '<button class="btn sm" data-act="run">▶ تشغيل</button>' +
          '<button class="btn ghost sm" data-act="hint">تلميح</button>' +
          '<button class="btn ghost sm" data-act="reset">استعادة</button>' +
          '</div>' +
          '<div class="hint" hidden></div>' +
          '<div class="out" hidden></div>' +
          '</div>';
      });
    }

    if (l.quiz && l.quiz.length) {
      html += '<div class="section-title"><h2>اختبر فهمك</h2><span>' + l.quiz.length + ' سؤال</span></div>';
      l.quiz.forEach(function (q, i) { html += quizHtml(q, i); });
    }

    html += '<div class="section-title"><h2>محاكاة إضافية</h2><span>هدف وهمي</span></div>';
    html += '<a class="track" href="#/sim"><div class="track-top">' +
      '<span class="track-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3 8 4-16 3 8h4"/></svg></span>' +
      '<div><h3>معمل المحاكاة</h3><p>سيرفر وهمي، حقن SQL، XSS، تسريب مفتاح، شبكة SIM وبوابتين، ومستودع Git — كله جوه الصفحة.</p></div></div></a>';

    var lab = SEC.labs[0];
    if (lab) {
      html += '<div class="section-title"><h2>طبّق دلوقتي</h2><span>معمل</span></div>';
      html += '<a class="track" href="#/lab/' + lab.id + '"><div class="track-top">' +
        '<span class="track-ico gold"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 002 2h10a2 2 0 002-2l-5-9V3"/></svg></span>' +
        '<div><h3>' + esc(lab.title) + '</h3><p>' + esc(lab.goal) + '</p></div></div></a>';
    }

    setView(html);
    setTab('security');
    bindLesson(l);
    if (simSpec && window.Sim) window.Sim.mount($('#simHost'), simSpec);
    if (window.Terms) window.Terms.link($('#view'));
  }

  var labCleanup = null;

  function renderLab(id) {
    var lab = null;
    SEC.labs.forEach(function (x) { if (x.id === id) lab = x; });
    if (!lab) { renderNotFound(); return; }
    var passed = !!progress.labs[lab.id];
    var kind = lab.kind || 'iframe';
    var isLog = kind === 'log' || kind === 'hash' || kind === 'server';

    var html = '';
    html += '<a class="back" href="#/security"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg> مسار الأمن</a>';
    html += '<div class="lesson-head"><h1>' + esc(lab.title) + '</h1>' +
      '<div class="row wrap"><span class="chip warn">' + esc(lab.level) + '</span><span class="chip">' + lab.minutes + ' دقيقة</span>' +
      '<span class="chip' + (passed ? ' ok' : '') + '" id="labChip">' + (passed ? 'مُجتاز ✓' : 'لم يُجتز بعد') + '</span></div>' +
      '<p class="muted small" style="margin-top:10px"><span class="goal-tag">الهدف</span>' + esc(lab.goal) + '</p></div>';

    html += '<div class="card" style="margin-top:14px"><div class="prose">' +
      '<p>' + lab.brief + '</p>' +
      '<h3>خطوات المهمة</h3><ul>' +
      lab.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') +
      '</ul>' +
      (lab.serverCode ? '<h3>كود الخادم (فيه الثغرة)</h3>' + codeBlock(lab.serverCode, { title: 'server.js' }) : '') +
      '</div></div>';

    if (isLog) {
      html += '<div class="section-title"><h2>' + esc(lab.panelTitle || 'ملف اللوج') + '</h2><span>' + esc(lab.panelTag || 'بيانات داخل الصفحة') + '</span></div>';
      html += '<div id="logLab"></div>';
      html += '<div class="ex-actions" style="margin-top:12px"><button class="btn ghost sm" id="labFixBtn" hidden>إيه اللي كان المفروض يحصل؟</button></div>';
      html += '<div class="card" id="labFix" hidden style="margin-top:12px"><div class="prose">' +
        '<h3>الدرس</h3><p>' + lab.fix + '</p>' + codeBlock(lab.fixCode, { title: 'قاعدة' }) + '</div></div>';
    } else {
      html += '<div class="section-title"><h2>الهدف</h2><span>محاكاة معزولة</span></div>';
      html += '<div class="lab-stage"><div class="lab-bar"><span class="dots"><i></i><i></i><i></i></span>' +
        '<span>simulated-target.local/login</span><span class="spacer"></span>' +
        '<button class="btn ghost sm" id="labReload" style="min-height:26px;padding:3px 9px;font-size:11px">إعادة تحميل</button></div>' +
        '<iframe class="lab-frame" id="labFrame" title="هدف المحاكاة" referrerpolicy="no-referrer"></iframe></div>';
      html += '<div class="ex-actions" style="margin-top:12px">' +
        '<button class="btn ghost sm" id="labHint">تلميح</button>' +
        '<button class="btn ghost sm" id="labFixBtn" hidden>ليه ده حصل؟</button></div>';
      html += '<div class="hint" id="labHintBox" hidden>' + lab.hint + '</div>';
      html += '<div class="card" id="labFix" hidden style="margin-top:12px"><div class="prose">' +
        '<h3>الإصلاح</h3><p>' + lab.fix + '</p>' + codeBlock(lab.fixCode, { title: 'الإصلاح' }) + '</div></div>';
    }
    html += '<div id="labPassBox"></div>';

    if (passed) {
      html += '<div class="card" style="margin-top:12px"><div class="row" style="gap:10px">' +
        '<span class="chip ok">مُجتاز ✓</span><span class="small muted">تم تسجيل اجتيازك في تقدمك.</span></div></div>';
    }
    html += noteBox('كل الأهداف هنا صفحات وملفات محاكاة بتشتغل جوه متصفحك. مفيش أي خادم حقيقي ولا أي طلب بيخرج من جهازك.', 'gold');

    setView(html);
    setTab('security');

    function onLabPass() {
      if (!progress.labs[lab.id]) {
        progress.labs[lab.id] = true;
        saveProgress();
        updateRing();
        toast('نجحت! المعمل اتحل ✓', 'ok');
      }
      var chip = $('#labChip');
      if (chip) { chip.textContent = 'مُجتاز ✓'; chip.className = 'chip ok'; }
      var fix = $('#labFix');
      if (fix) fix.hidden = false;
      var fixBtn = $('#labFixBtn');
      if (fixBtn) fixBtn.hidden = false;
      var box = $('#labPassBox');
      if (box) {
        box.innerHTML = '<div class="card" style="margin-top:12px;border-color:rgba(61,220,151,.4)">' +
          '<div class="row" style="gap:9px"><span class="chip ok">تم ✓</span>' +
          '<span class="small" style="font-weight:800">' + esc(lab.passTitle || 'المعمل اتحل') + '</span></div>' +
          '<p class="small muted" style="margin-top:8px">' + (lab.passNote || '') + '</p></div>';
      }
    }

    if (kind === 'log') {
      window.PySecLabs.mountLog($('#logLab'), onLabPass);
    } else if (kind === 'hash') {
      window.PySecLabs.mountHash($('#logLab'), onLabPass);
    } else if (kind === 'server') {
      window.PySecLabs.mountServer($('#logLab'), onLabPass);
    } else {
      labCleanup = window.PySecLabs.mount('sqli', $('#labFrame'), onLabPass);
      $('#labReload').addEventListener('click', function () {
        if (labCleanup) labCleanup();
        labCleanup = window.PySecLabs.mount('sqli', $('#labFrame'), onLabPass);
      });
      $('#labHint').addEventListener('click', function () {
        var h = $('#labHintBox'); h.hidden = !h.hidden;
      });
    }
    $('#labFixBtn').addEventListener('click', function () {
      var f = $('#labFix'); f.hidden = !f.hidden;
    });
  }


  function renderCatalog() {
    var cat = window.PYSEC_CATALOG || [];
    function rank(t) { return (t.id.indexOf('atk-') === 0 || t.id.indexOf('def-') === 0) ? 0 : 1; }
    var attacks = cat.filter(function (t) { return t.kind === 'attack'; }).sort(function (a, b) { return rank(a) - rank(b); });
    var defenses = cat.filter(function (t) { return t.kind === 'defense'; }).sort(function (a, b) { return rank(a) - rank(b); });
    var html = '<a class="back" href="#/security"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg> مسار الأمن</a>';
    html += '<div class="lesson-head"><h1>الهجمات والدفاعات</h1>' +
      '<p class="muted small" style="margin-top:6px">' + attacks.length + ' هجوم و' + defenses.length + ' دفاع. كل اسم بتدوس عليه بيطلعلك تعريفه وفكرته وإزاي بيتصد.</p></div>';
    html += '<div class="logq" style="margin-top:12px"><input id="catSearch" class="loginput" placeholder="ابحث باسم الهجوم أو الدفاع…" autocomplete="off"></div>';
    function row(t) {
      var hay = (t.en + ' ' + t.ar + ' ' + t.short).toLowerCase();
      var out = '<button class="term-row" data-term-row="' + t.id + '" data-search="' + esc(hay) + '">' +
        '<span class="tr-top"><b>' + esc(t.en) + '</b><span class="tr-ar">' + esc(t.ar) + '</span></span>' +
        '<span class="tr-short">' + esc(t.short) + '</span>';
      if (t.how) out += '<span class="tr-short" style="opacity:.78">الفكرة: ' + esc(t.how) + '</span>';
      if (t.block) out += '<span class="tr-short" style="color:var(--accent)">' + esc(t.block) + '</span>';
      return out + '</button>';
    }
    html += '<div class="section-title"><h2>الهجمات</h2><span>' + attacks.length + '</span></div>';
    html += '<div class="term-list" data-cat="attack">' + attacks.map(row).join('') + '</div>';
    html += '<div class="section-title"><h2>الدفاعات</h2><span>' + defenses.length + '</span></div>';
    html += '<div class="term-list" data-cat="defense">' + defenses.map(row).join('') + '</div>';
    html += noteBox('كل الهجمات هنا بتتشرح وتتدرب على أهداف محاكاة جوه الصفحة بس. مفيش أي هدف حقيقي ولا أي طلب بيطلع من جهازك.', 'gold');
    setView(html);
    setTab('security');
    var input = $('#catSearch');
    if (input) {
      input.addEventListener('input', function () {
        var q = input.value.trim().toLowerCase();
        $$('.term-row').forEach(function (r) {
          var hay = r.getAttribute('data-search') || '';
          r.style.display = (!q || hay.indexOf(q) > -1) ? '' : 'none';
        });
        $$('.term-list').forEach(function (list) {
          var any = Array.prototype.some.call(list.querySelectorAll('.term-row'), function (r) { return r.style.display !== 'none'; });
          var title = list.previousElementSibling;
          list.style.display = any ? '' : 'none';
          if (title && title.classList.contains('section-title')) title.style.display = any ? '' : 'none';
        });
      });
    }
    if (window.Terms) window.Terms.link($('#view'));
  }

  function renderProgress() {
    var pyP = pct(pySolved(), pyTotal());
    var labP = pct(labsPassed(), Math.max(SEC.labs.length, 1));
    var badges = [
      { id: 'first', i: 'play', t: 'أول خطوة', on: pySolved() + labsPassed() >= 1 },
      { id: 'five', i: 'grid', t: '٥ تمارين', on: pySolved() >= 5 },
      { id: 'ten', i: 'bulb', t: '١٠ تمارين', on: pySolved() >= 10 },
      { id: 'lesson', i: 'book', t: 'درس كامل', on: lessonsDone() >= 1 },
      { id: 'lab', i: 'shield', t: 'معمل مُجتاز', on: labsPassed() >= 1 },
      { id: 'python', i: 'code', t: 'بايثون كامل', on: pyTotal() > 0 && pySolved() === pyTotal() },
      { id: 'half', i: 'chart', t: 'نص الطريق', on: overall() >= 50 }
    ];

    var html = '';
    html += '<div class="lesson-head"><h1>تقدمي</h1><p class="muted small" style="margin-top:6px">كل حاجة محفوظة في متصفحك على الجهاز ده.</p></div>';
    html += '<div class="card" style="margin-top:14px"><div class="pg-card">' +
      '<div class="pg-big">' + overall() + '<small>%</small></div>' +
      '<div style="flex:1 1 auto">' + bar(overall()) +
      '<p class="dim small" style="margin-top:6px">' + (pySolved() + labsPassed()) + ' من ' + (pyTotal() + SEC.labs.length) + ' مهمة مكتملة</p></div></div></div>';

    html += '<div class="card"><div class="kv"><span>دروس التأسيس المكتملة</span><b>' + BAS.lessons.filter(lessonSolved).length + ' من ' + BAS.lessons.length + '</b></div>' +
      '<div class="kv"><span>تمارين التأسيس المحلولة</span><b>' + trackSolved(BAS) + ' من ' + trackTotal(BAS) + '</b></div>' +
      '<div class="kv"><span>تمارين بايثون المحلولة</span><b>' + trackSolved(PY) + ' من ' + trackTotal(PY) + '</b></div>' +
      '<div class="kv"><span>نسبة مسار بايثون</span><b>' + pyP + '%</b></div>' +
      '<div class="kv"><span>دروس بايثون المكتملة</span><b>' + PY.lessons.filter(lessonSolved).length + ' من ' + PY.lessons.length + '</b></div>' +
      '<div class="kv"><span>المعامل المجتازة</span><b>' + labsPassed() + ' من ' + SEC.labs.length + '</b></div>' +
      '<div class="kv"><span>دروس فيها محاكاة</span><b>' + simCount() + ' من ' + allLessonsAll().length + '</b></div>' +
      '<div class="kv"><span>محاكاة في معمل المحاكاة</span><b>7</b></div></div>';
    html += '<a class="btn ghost sm" href="#/sim" style="margin-top:10px">افتح معمل المحاكاة</a>';

    html += '<div class="section-title"><h2>الأوسمة</h2><span>' + badges.filter(function (b) { return b.on; }).length + '/' + badges.length + '</span></div>';
    html += '<div class="badge-grid">' + badges.map(function (b) {
      return '<div class="badge' + (b.on ? ' on' : '') + '"><span class="e">' + badgeIcon(b.i) + '</span>' + b.t + '</div>';
    }).join('') + '</div>';

    html += '<div class="section-title"><h2>التحكم</h2><span>محلي</span></div>';
    html += '<div class="card"><p class="small muted">لو عايز تبدأ من الأول، امسح تقدمك. ده مش هيمسح الكود اللي كتبته في التمارين لحد ما تستعيدها.</p>' +
      '<button class="btn danger sm" id="resetProgress" style="margin-top:10px">مسح التقدم</button></div>';

    setView(html);
    setTab('progress');
    $('#resetProgress').addEventListener('click', function () {
      if (!window.confirm('متأكد إنك عايز تمسح كل التقدم؟')) return;
      progress = { v: 1, ex: {}, labs: {} };
      saveProgress();
      updateRing();
      renderProgress();
      toast('تم مسح التقدم', 'err');
    });
  }

  function renderTerms() {
    if (!window.Terms) { renderNotFound(); return; }
    setView(window.Terms.pageHtml());
    setTab('terms');
    window.Terms.bindPage($('#view'));
  }

  function renderNotFound() {
    setView('<div class="card center" style="margin-top:30px"><h1 style="font-size:18px">الصفحة مش موجودة</h1>' +
      '<p class="muted small" style="margin-top:8px">الرابط ده مش صح.</p>' +
      '<a class="btn primary sm" href="#/" style="margin-top:14px">الرئيسية</a></div>');
  }

  /* ---------------- binding ---------------- */
  function setView(html) {
    var v = $('#view');
    v.innerHTML = html;
    window.scrollTo(0, 0);
  }
  function setTab(name) {
    $$('.tabbar a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-tab') === name);
    });
  }

  function outLabel(box, text) {
    var l = document.createElement('span');
    l.className = 'lbl';
    l.textContent = text;
    box.appendChild(l);
  }
  function outBody(box, text) {
    var d = document.createElement('div');
    d.className = 'out-body';
    d.textContent = text;
    box.appendChild(d);
  }
  function showDiff(box, want, got) {
    box.hidden = false;
    box.className = 'out err';
    box.textContent = '';
    outLabel(box, 'المطلوب');
    outBody(box, want || '(مفيش طباعة)');
    outLabel(box, 'اللي طلع من كودك');
    outBody(box, got || '(مفيش طباعة)');
  }
  function showOkLine(box, text) {
    var old = box.parentNode.querySelector('.ex-ok');
    if (old) old.parentNode.removeChild(old);
    var d = document.createElement('div');
    d.className = 'ex-ok';
    d.dir = 'rtl';
    d.textContent = text;
    box.parentNode.insertBefore(d, box.nextSibling);
  }
  function clearOkLine(box) {
    var old = box.parentNode.querySelector('.ex-ok');
    if (old) old.parentNode.removeChild(old);
  }
  function showOut(box, kind, label, text) {
    if (!box) return;
    box.hidden = false;
    box.className = 'out ' + (kind || '');
    box.textContent = '';
    var l = document.createElement('span');
    l.className = 'lbl';
    l.textContent = label;
    box.appendChild(l);
    var body = document.createElement('div');
    body.textContent = text;
    box.appendChild(body);
  }

  function busy(btn, on, label) {
    if (!btn) return;
    if (on) { btn.dataset.old = btn.textContent; btn.textContent = label || '...'; btn.disabled = true; }
    else { btn.textContent = btn.dataset.old || btn.textContent; btn.disabled = false; }
  }

  function resultText(res) {
    if (res.timeout) return 'الكود أخد وقت أطول من المسموح (٩ ثواني). غالبًا فيه حلقة لا نهائية — راجع الـ while بتاعتك.';
    var out = normalize(res.out);
    if (res.ok) return out.length ? out : '(الكود اشتغل تمام، بس مفيش طباعة — استخدم print عشان تشوف النتيجة)';
    return (out ? out + '\n\n' : '') + 'خطأ في التنفيذ:\n' + (res.err || '').trim();
  }

  function bindExample() {
    var btn = $('#runExample');
    var out = $('#exampleOut');
    var codeEl = $('#exampleCode');
    if (!btn || !codeEl) return;
    btn.addEventListener('click', function () {
      var code = codeEl.textContent;
      busy(btn, true, 'بيشتغل...');
      if (!window.PyRunner.isReady()) showOut(out, '', 'جاري تحضير بايثون', 'أول تشغيل بيحمّل محرّك بايثون (حجمه ~10 ميجا). بعد كده بيبقى جاهز.');
      window.PyRunner.run(code).then(function (res) {
        busy(btn, false);
        showOut(out, res.ok ? 'ok' : 'err', res.ok ? 'المخرجات' : 'فيه مشكلة', resultText(res));
      });
    });
  }

  function bindQuiz(lesson) {
    if (!lesson.quiz) return;
    $$('.quiz').forEach(function (box) {
      var qi = parseInt(box.getAttribute('data-quiz'), 10);
      var q = lesson.quiz[qi];
      var exp = box.querySelector('.quiz-exp');
      box.addEventListener('click', function (e) {
        var btn = e.target.closest('.opt');
        if (!btn || box.dataset.done) return;
        var oi = parseInt(btn.getAttribute('data-opt'), 10);
        box.dataset.done = '1';
        $$('.opt', box).forEach(function (o, i) {
          if (i === q.answer) o.classList.add('right');
          else if (i === oi) o.classList.add('wrong');
        });
        exp.hidden = false;
        exp.innerHTML = (oi === q.answer ? '<b>صح ✓</b> ' : '<b>مش دقيق</b> ') + q.explain;
      });
    });
  }

  function bindLesson(lesson) {
    bindExample();
    bindQuiz(lesson);

    $$('.exercise').forEach(function (card) {
      var exId = card.getAttribute('data-ex');
      var ex = null;
      (lesson.exercises || []).forEach(function (e) { if (e.id === exId) ex = e; });
      if (!ex) return;

      var ta = card.querySelector('textarea');
      var out = card.querySelector('.out');
      var hintBox = card.querySelector('.hint');
      var bCheck = card.querySelector('[data-act="check"]');
      var bRun = card.querySelector('[data-act="run"]');
      var bHint = card.querySelector('[data-act="hint"]');
      var bReset = card.querySelector('[data-act="reset"]');
      var attempts = 0;

      ta.value = drafts[ex.id] != null ? drafts[ex.id] : ex.starter;
      ta.addEventListener('input', function () {
        drafts[ex.id] = ta.value;
        writeJSON(DKEY, drafts);
      });

      // Tab inserts 4 spaces instead of leaving the editor
      ta.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') {
          e.preventDefault();
          var s = ta.selectionStart, en = ta.selectionEnd;
          ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(en);
          ta.selectionStart = ta.selectionEnd = s + 4;
          drafts[ex.id] = ta.value;
          writeJSON(DKEY, drafts);
        }
      });

      function showHint() {
        if (hintBox.hidden) { hintBox.hidden = false; hintBox.innerHTML = '<b>تلميح:</b> ' + ex.hint; }
      }

      bHint.addEventListener('click', function () {
        hintBox.hidden = !hintBox.hidden;
        if (!hintBox.hidden) hintBox.innerHTML = '<b>تلميح:</b> ' + ex.hint;
      });

      bReset.addEventListener('click', function () {
        ta.value = ex.starter;
        drafts[ex.id] = ta.value;
        writeJSON(DKEY, drafts);
        out.hidden = true;
        hintBox.hidden = true;
        toast('رجعت الكود الأصلي');
      });

      function markSolved() {
        if (!progress.ex[ex.id]) {
          progress.ex[ex.id] = true;
          saveProgress();
          updateRing();
          var badge = card.querySelector('.ex-badge');
          if (badge) badge.textContent = '✓';
          card.classList.add('solved');
          toast('صح ✓ التمرين اتحل', 'ok');
          if (lessonSolved(lesson)) {
            setTimeout(function () { toast('خلصت درس «' + lesson.title + '» كامل 🎉', 'ok'); }, 900);
          }
        }
      }

      bRun.addEventListener('click', function () {
        busy(bRun, true, '...');
        clearOkLine(out);
        if (!window.PyRunner.isReady()) showOut(out, '', 'جاري تحضير بايثون', 'أول تشغيل بيحمّل محرّك بايثون (حجمه ~10 ميجا). بعد كده بيبقى جاهز.');
        window.PyRunner.run(ta.value).then(function (res) {
          busy(bRun, false);
          showOut(out, res.ok ? '' : 'err', res.ok ? 'المخرجات' : 'فيه مشكلة', resultText(res));
        });
      });

      bCheck.addEventListener('click', function () {
        var codeOnly = ta.value.split('\n').map(function (l) { return l.replace(/#.*$/, '').trim(); }).join('');
        if (!codeOnly) { showOut(out, 'err', 'المحرر فاضي', 'اكتب كودك الأول في المحرر، وبعدين اضغط «تحقّق».'); return; }
        busy(bCheck, true, 'بيتحقق...');
        if (!window.PyRunner.isReady()) showOut(out, '', 'جاري تحضير بايثون', 'أول تشغيل بيحمّل محرّك بايثون (حجمه ~10 ميجا). بعد كده بيبقى جاهز.');
        window.PyRunner.run(ta.value).then(function (res) {
          busy(bCheck, false);
          if (res.timeout) {
            showOut(out, 'err', 'انتهت المهلة', resultText(res));
            showHint();
            return;
          }
          if (!res.ok) {
            attempts++;
            showOut(out, 'err', 'الكود وقف بخطأ', resultText(res));
            if (attempts >= 1) showHint();
            return;
          }
          var got = normalize(res.out);
          var want = normalize(ex.expected);
          if (got === want) {
            out.hidden = false;
            out.className = 'out ok';
            out.textContent = '';
            outLabel(out, 'المخرجات');
            outBody(out, got);
            showOkLine(out, 'مخرجاتك مطابقة للمطلوب.');
            markSolved();
          } else {
            attempts++;
            clearOkLine(out);
            showDiff(out, want, got);
            showHint();
            if (attempts >= 3) {
              var sol = card.querySelector('.solution');
              if (!sol) {
                sol = document.createElement('div');
                sol.className = 'solution';
                sol.innerHTML = '<button class="btn ghost sm" id="showSol">شوف الحل</button><div class="out" hidden></div>';
                card.appendChild(sol);
                sol.querySelector('#showSol').addEventListener('click', function () {
                  var so = sol.querySelector('.out');
                  showOut(so, '', 'حل مقترح (فيه طرق تانية)', ex.solution);
                });
              }
            }
          }
        });
      });
    });
  }

  /* ---------------- router ---------------- */

  /* ---------------- شريط تحميل محرّك بايثون ---------------- */
  var bootEl = null;
  var bootHasProgress = false;
  function fmtMB(bytes) { return (bytes / 1048576).toFixed(1); }
  function ensureBootBar() {
    if (bootEl) return bootEl;
    bootEl = document.createElement('div');
    bootEl.className = 'bootbar';
    bootEl.id = 'bootBar';
    bootEl.hidden = true;
    bootEl.innerHTML = '<div class="bb-top"><span class="bb-title">محرّك بايثون</span>' +
      '<span class="bb-pct" id="bbPct">0%</span></div>' +
      '<div class="bb-track"><div class="bb-fill" id="bbFill"></div></div>' +
      '<div class="bb-sub" id="bbSub">بنزّل المحرّك…</div>' +
      '<div class="bb-actions"><button class="btn ghost sm" id="bbRetry" hidden>إعادة المحاولة</button>' +
      '<button class="btn ghost sm" id="bbHide" hidden>إخفاء</button></div>';
    document.body.appendChild(bootEl);
    bootEl.querySelector('#bbRetry').addEventListener('click', function () {
      bootEl.querySelector('#bbRetry').hidden = true;
      bootEl.querySelector('#bbSub').textContent = 'بنعيد المحاولة…';
      window.PyRunner.retry().catch(function () { });
    });
    bootEl.querySelector('#bbHide').addEventListener('click', function () { bootEl.hidden = true; });
    return bootEl;
  }
  function setBootProgress(loaded, total) {
    var el = ensureBootBar();
    bootHasProgress = true;
    el.hidden = false;
    var pct = total > 0 ? Math.min(100, Math.round((loaded / total) * 100)) : 0;
    el.querySelector('#bbPct').textContent = pct + '%';
    el.querySelector('#bbFill').style.width = pct + '%';
    el.querySelector('#bbSub').textContent = 'بنزّل ' + fmtMB(loaded) + ' من ' + fmtMB(total) + ' ميجا';
    el.querySelector('#bbRetry').hidden = true;
    el.querySelector('#bbHide').hidden = true;
  }
  function initBootWatch() {
    if (!window.PyRunner || !window.PyRunner.onStatus) return;
    window.PyRunner.onStatus(function (evt) {
      if (evt.type === 'booting') {
        var el = ensureBootBar();
        el.hidden = false;
        if (!bootHasProgress) {
          el.querySelector('#bbPct').textContent = '0%';
          el.querySelector('#bbFill').style.width = '0%';
          el.querySelector('#bbSub').textContent = 'بنبدأ تحميل المحرّك…';
        }
      } else if (evt.type === 'progress') {
        setBootProgress(evt.loaded || 0, evt.total || 0);
      } else if (evt.type === 'ready') {
        bootHasProgress = false;
        ensureBootBar().hidden = true;
        toast('محرّك بايثون جاهز ✓', 'ok');
      } else if (evt.type === 'boot-error') {
        bootHasProgress = false;
        var el3 = ensureBootBar();
        el3.hidden = false;
        el3.querySelector('#bbPct').textContent = 'فشل';
        el3.querySelector('#bbSub').textContent = 'التحميل ما كملش (' + (evt.message || 'مشكلة شبكة') + '). جرّب تاني.';
        el3.querySelector('#bbRetry').hidden = false;
        el3.querySelector('#bbHide').hidden = false;
      }
    });
  }

  function route() {
    if (labCleanup) { labCleanup(); labCleanup = null; }
    var hash = location.hash.replace(/^#\/?/, '');
    var parts = hash.split('/').filter(Boolean);
    updateRing();
    if (!parts.length) { renderHome(); return; }
    if (parts[0] === 'python') {
      if (parts[1]) renderLesson(parts[1]); else renderPython();
      return;
    }
    if (parts[0] === 'security') {
      if (parts[1]) renderSecLesson(parts[1]); else renderSecurity();
      return;
    }
    if (parts[0] === 'basics') {
      if (parts[1]) renderLesson(parts[1]); else renderBasics();
      return;
    }
    if (parts[0] === 'projects') {
      if (parts[1]) renderLesson(parts[1]); else renderProjects();
      return;
    }
    if (parts[0] === 'terms') { renderTerms(); return; }
    if (parts[0] === 'catalog') { renderCatalog(); return; }
    if (parts[0] === 'lab') { renderLab(parts[1]); return; }
    if (parts[0] === 'sim') { renderSimLab(); return; }
    if (parts[0] === 'progress') { renderProgress(); return; }
    renderNotFound();
  }

  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', function () {
    route();
    // warm Pyodide quietly after the page settles, so the first "تشغيل" is fast
    initBootWatch();
    setTimeout(function () { if (window.PyRunner) window.PyRunner.warm(); }, 2500);
  });
})();
