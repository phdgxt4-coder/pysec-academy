/* flow.js — تجربة درس موجّهة للموبايل: خطوة واحدة في المرة، فعل من المتعلّم، وتغذية راجعة فورية.
   الخطوات: tap (ترتيب) · predict (توقّع) · run (شغّل) · edit (اكتب بنفسك) · note (شرح قصير). */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  /* لو فيه سطر أطول من عرض الشاشة: نقول للمتعلّم إن السطر بيتحرّك أفقيًا (المسافة البادئة معناها) */
  function codeScrollHint(code) {
    var longest = String(code || '').split('\n').reduce(function (m, l) { return Math.max(m, l.length); }, 0);
    if (longest <= 30) return null;
    return el('p', 'flow-engine', 'السطر الطويل بيتحرّك أفقيًا — اسحب الكود يمين وشمال، ومش بيتلفّ لسطر تاني.');
  }

  /* ---------- ترجمة الأخطاء للعربي من غير ما ندي الحل ---------- */
  var ERRS = [
    { re: /was never closed|unexpected EOF|unterminated/i, ar: 'فيه قوس أو علامة تنصيص اتفتحت ومتقفلتش.',
      tip: 'عدّ الأقواس: كل ( لازم يقابلها )، وكل " لازم يقابلها ". السهم في التفاصيل بيشاور على المكان.' },
    { re: /unmatched '\)'|unbalanced/i, ar: 'فيه قوس مقفول زيادة من غير ما يكون مفتوح.',
      tip: 'شيل القوس الزيادة، أو ضيف القوس اللي قبله.' },
    { re: /invalid character|invalid decimal literal|invalid syntax/i, ar: 'فيه حاجة في السطر مش من قواعد بايثون: حرف غريب، أو رمز في مكان مش مكانه.',
      tip: 'بص على السطر اللي فيه السهم: كل أمر لازم يبدأ باسم صحيح زي print وبعده أقواس.' },
    { re: /SyntaxError: unterminated string literal|EOL while scanning/i, ar: 'علامة التنصيص مفتوحة ومتقفلتش.',
      tip: 'كل " لازم يكون ليها " تانية في نفس السطر.' },
    { re: /IndentationError|unexpected indent/i, ar: 'المسافات البادئة مش مظبوطة في أول السطر.',
      tip: 'شيل المسافات الزيادة من أول السطر، وخلي كل سطر يبدأ من نفس العمود.' },
    { re: /NameError: name '([^']+)' is not defined/i, ar: 'الاسم ده مش معرّف عند بايثون.',
      tip: 'لو كنت بتطبع نص، لازم يكون بين علامتي تنصيص. لو متغير، لازم تكون عرّفته قبل استخدامه.' },
    { re: /TypeError/i, ar: 'بتستخدم نوعين مش متوافقين مع بعض (زي جمع نص مع رقم).',
      tip: 'اتأكد إن اللي جوه الأقواس من نفس النوع.' },
    { re: /ZeroDivisionError/i, ar: 'قسمة على صفر — مش مسموح في بايثون.',
      tip: 'اتأكد إن المقام مش صفر.' },
    { re: /ValueError/i, ar: 'القيمة اللي دخلتها مش مقبولة في العملية دي.',
      tip: 'راجع شكل القيمة (مثلًا رقم مكتوب صح).' },
    { re: /IndexError/i, ar: 'بتطلب عنصر برّه حدود القائمة.',
      tip: 'عدّ العناصر من صفر، وتأكد إن الرقم أقل من طول القائمة.' },
    { re: /KeyError/i, ar: 'المفتاح ده مش موجود في القاموس.',
      tip: 'راجع اسم المفتاح بالحرف.' },
    { re: /ModuleNotFoundError|ImportError/i, ar: 'الوحدة اللي بتحاول تستوردها مش متاحة هنا.',
      tip: 'استخدم مكتبات بايثون الأساسية في التمارين.' }
  ];

  function arError(errText, fallbackTip) {
    var text = String(errText || '');
    for (var i = 0; i < ERRS.length; i++) {
      var m = text.match(ERRS[i].re);
      if (m) {
        var ar = ERRS[i].ar;
        if (m[1]) ar += ' الاسم: ' + m[1];
        return { ar: ar, tip: ERRS[i].tip || fallbackTip || '' };
      }
    }
    var lastLine = text.trim().split('\n').pop() || '';
    return { ar: 'الكود وقف بخطأ: ' + lastLine, tip: fallbackTip || 'بص على السطر اللي فيه السهم في التفاصيل.' };
  }

  function resultLines(res) {
    var out = String((res && res.out) || '').replace(/\s+$/, '');
    return out ? out.split('\n') : [];
  }

  /* ---------- حالة المحرّك ---------- */
  function engineNote(node) {
    if (window.PyRunner && window.PyRunner.isReady()) { node.hidden = true; return; }
    node.hidden = false;
    node.textContent = 'بنجهّز محرّك بايثون… أول مرة بياخد شوية ثواني.';
    if (window.PyRunner && window.PyRunner.onStatus) {
      var off = window.PyRunner.onStatus(function (ev) {
        if (ev && ev.type === 'ready') { node.hidden = true; if (off) off(); }
      });
    }
  }

  /* ---------- الرسم ---------- */
  function render(host, lesson, api) {
    var flow = lesson.flow || [];
    var idx = 0;
    var done = {};

    host.innerHTML =
      (lesson.flowNotice ? '<div class="flow-notice">' + esc(lesson.flowNotice) + '</div>' : '') +
      '<div class="flow-top">' +
      '<div class="flow-count">خطوة <b data-f="stepNo">1</b> من ' + flow.length + '</div>' +
      '<div class="flow-bar"><i data-f="bar" style="width:' + Math.round(100 / flow.length) + '%"></i></div>' +
      '</div>' +
      '<div class="flow-body" data-f="body"></div>' +
      '<div class="flow-actions">' +
      '<button class="btn ghost sm" data-f="back" hidden>رجوع</button>' +
      '<button class="btn primary" data-f="next" disabled>التالي</button>' +
      '</div>';

    var body = host.querySelector('[data-f="body"]');
    var nextBtn = host.querySelector('[data-f="next"]');
    var backBtn = host.querySelector('[data-f="back"]');
    var stepNo = host.querySelector('[data-f="stepNo"]');
    var bar = host.querySelector('[data-f="bar"]');

    function setNext(enabled, label) {
      nextBtn.disabled = !enabled;
      nextBtn.textContent = label || (idx === flow.length - 1 ? 'خلّصت الدرس' : 'التالي');
    }

    function paint() {
      var step = flow[idx];
      stepNo.textContent = String(idx + 1);
      bar.style.width = Math.round(((idx + 1) / flow.length) * 100) + '%';
      backBtn.hidden = idx === 0;
      body.innerHTML = '';
      body.appendChild(el('h2', 'flow-title', esc(step.title || '')));
      if (step.lead) body.appendChild(el('p', 'flow-lead', step.lead));

      var doneAlready = !!done[idx];
      if (step.type === 'tap') paintTap(step, doneAlready);
      else if (step.type === 'predict') paintPredict(step, doneAlready);
      else if (step.type === 'run') paintRun(step, doneAlready);
      else if (step.type === 'edit') paintEdit(step, doneAlready);
      else if (step.type === 'note') { paintNote(step); setNext(true); }
      if (step.type !== 'note') setNext(doneAlready);
      if (window.Terms) window.Terms.link(body);
    }

    /* --- ترتيب خطوات --- */
    function paintTap(step, doneAlready) {
      var pool = step.items.slice();
      var chosen = [];
      var poolBox = el('div', 'flow-chips');
      var chosenBox = el('div', 'flow-chips flow-chosen');
      var msg = el('div', 'flow-msg');
      var result = el('div', 'flow-result');
      result.hidden = true;
      body.appendChild(el('p', 'flow-hint', step.prompt || 'دوس على الأوامر بالترتيب الصح.'));
      body.appendChild(chosenBox);
      body.appendChild(poolBox);
      body.appendChild(msg);
      body.appendChild(result);

      function redraw() {
        poolBox.innerHTML = '';
        pool.forEach(function (item, i) {
          if (chosen.indexOf(item) > -1) return;
          var b = el('button', 'flow-chip', esc(item));
          b.type = 'button';
          b.onclick = function () { chosen.push(item); redraw(); check(); };
          poolBox.appendChild(b);
        });
        chosenBox.innerHTML = '';
        if (!chosen.length) {
          chosenBox.appendChild(el('span', 'flow-empty', 'لسه مختارتش حاجة — دوس على أول أمر.'));
        } else {
          chosen.forEach(function (item, i) {
            var b = el('button', 'flow-chip picked', '<span class="n">' + (i + 1) + '</span>' + esc(item));
            b.type = 'button';
            b.onclick = function () { chosen = chosen.slice(0, i); redraw(); check(); };
            chosenBox.appendChild(b);
          });
        }
      }

      function check() {
        msg.className = 'flow-msg';
        msg.textContent = '';
        result.hidden = true;
        if (chosen.length < step.items.length) { setNext(false); return; }
        var ok = chosen.every(function (v, i) { return v === step.answer[i]; });
        if (ok) {
          msg.className = 'flow-msg ok';
          msg.textContent = 'الترتيب صح ✓';
          result.hidden = false;
          result.innerHTML = '<b>النتيجة:</b> ' + esc(step.result || 'تمام');
          done[idx] = true;
          setNext(true);
        } else {
          msg.className = 'flow-msg err';
          msg.textContent = 'الترتيب مش مظبوط. جرّب تفكر: إيه أول حاجة لازم تحصل؟';
          setNext(false);
        }
      }

      redraw();
      if (doneAlready) { chosen = step.answer.slice(); redraw(); check(); }
    }

    /* --- توقّع ثم تشغيل --- */
    function paintPredict(step, doneAlready) {
      var code = el('pre', 'flow-code');
      code.textContent = step.code;
      code.setAttribute('dir', 'ltr');
      body.appendChild(code);
      var codeHint = codeScrollHint(step.code);
      if (codeHint) body.appendChild(codeHint);
      body.appendChild(el('p', 'flow-hint', step.question || 'إيه اللي هيظهر على الشاشة؟'));
      var opts = el('div', 'flow-opts');
      var out = el('div', 'flow-result');
      out.hidden = true;
      body.appendChild(opts);
      body.appendChild(out);

      step.options.forEach(function (o, i) {
        var hasArabic = /[\u0600-\u06FF]/.test(o);
        var cls = 'flow-opt' + (hasArabic ? '' : ' ltr');
        var dir = hasArabic ? 'rtl' : 'ltr';
        var b = el('button', cls, '<span class="dot">' + (i + 1) + '</span><span class="opt-text" dir="' + dir + '">' + esc(o) + '</span>');
        b.type = 'button';
        b.onclick = function () {
          if (i !== step.answer) {
            b.classList.add('wrong');
            out.hidden = false;
            out.className = 'flow-result err';
            out.textContent = step.wrongHint || 'مش ده. بص على الكود تاني: إيه اللي بين الأقواس؟';
            return;
          }
          Array.prototype.forEach.call(opts.children, function (c, ci) {
            c.disabled = true;
            if (ci === step.answer) c.classList.add('right');
          });
          out.hidden = false;
          out.className = 'flow-result';
          out.textContent = 'بنجرّبه فعليًا…';
          if (!window.PyRunner) return;
          window.PyRunner.run(step.code).then(function (res) {
            if (res && res.ok) {
              out.innerHTML = '<b>اللي طلع فعلًا:</b><pre class="flow-out" dir="ltr">' + esc(resultLines(res).join('\n') || '(مفيش مخرجات)') + '</pre>';
            } else {
              var e = arError(res && res.err);
              out.className = 'flow-result err';
              out.innerHTML = '<b>طلع خطأ زي ما اتوقعت:</b> ' + esc(e.ar) +
                '<details class="flow-details"><summary>تفاصيل الخطأ الأصلي</summary><pre dir="ltr">' + esc(String((res && res.err) || '').split('\n').slice(-3).join('\n')) + '</pre></details>';
            }
            done[idx] = true;
            setNext(true);
          });
        };
        opts.appendChild(b);
      });
      if (doneAlready) setNext(true);
    }

    /* --- شغّل وعدّل --- */
    function paintRun(step, doneAlready) {
      var wrap = el('div', 'flow-editor');
      var ta = el('textarea');
      ta.value = step.code;
      ta.setAttribute('dir', 'ltr');
      ta.setAttribute('spellcheck', 'false');
      ta.setAttribute('autocapitalize', 'off');
      ta.setAttribute('autocorrect', 'off');
      ta.rows = Math.max(3, step.code.split('\n').length + 1);
      wrap.appendChild(ta);
      body.appendChild(wrap);
      var scrollHint = codeScrollHint(step.code);
      if (scrollHint) body.appendChild(scrollHint);
      var bar2 = el('div', 'flow-run-row');
      var runBtn = el('button', 'btn primary', '▶ شغّل');
      runBtn.type = 'button';
      bar2.appendChild(runBtn);
      body.appendChild(bar2);
      var engine = el('p', 'flow-engine');
      body.appendChild(engine);
      engineNote(engine);
      var out = el('div', 'flow-result');
      out.hidden = true;
      body.appendChild(out);
      if (step.after) body.appendChild(el('p', 'flow-note', step.after));

      runBtn.onclick = function () {
        runBtn.disabled = true;
        out.hidden = false;
        out.className = 'flow-result';
        out.textContent = 'بشغّل…';
        window.PyRunner.run(ta.value).then(function (res) {
          runBtn.disabled = false;
          if (res && res.ok) {
            out.innerHTML = '<b>المخرجات:</b><pre class="flow-out" dir="ltr">' + esc(resultLines(res).join('\n') || '(مفيش مخرجات)') + '</pre>';
            done[idx] = true;
            setNext(true);
          } else {
            var e = arError(res && res.err);
            out.className = 'flow-result err';
            out.innerHTML = '<b>' + esc(e.ar) + '</b>' + (e.tip ? '<div class="flow-tip">' + esc(e.tip) + '</div>' : '') +
              '<details class="flow-details"><summary>تفاصيل الخطأ الأصلي</summary><pre dir="ltr">' + esc(String((res && res.err) || '').split('\n').slice(-3).join('\n')) + '</pre></details>';
            done[idx] = true;
            setNext(true);
          }
        });
      };
      if (doneAlready) setNext(true);
    }

    /* --- اكتب بنفسك --- */
    function paintEdit(step, doneAlready) {
      if (step.task) body.appendChild(el('p', 'flow-hint', step.task));
      var wrap = el('div', 'flow-editor');
      var ta = el('textarea');
      ta.value = api.draft(step.ex || ('flow-' + lesson.id + '-' + idx), step.starter || '');
      ta.setAttribute('dir', 'ltr');
      ta.setAttribute('spellcheck', 'false');
      ta.setAttribute('autocapitalize', 'off');
      ta.setAttribute('autocorrect', 'off');
      ta.setAttribute('inputmode', 'text');
      ta.rows = 4;
      wrap.appendChild(ta);
      body.appendChild(wrap);
      var scrollHint2 = codeScrollHint(ta.value);
      if (scrollHint2) body.appendChild(scrollHint2);
      ta.addEventListener('input', function () {
        api.setDraft(step.ex || ('flow-' + lesson.id + '-' + idx), ta.value);
      });

      var row = el('div', 'flow-run-row');
      var checkBtn = el('button', 'btn primary', step.ex ? 'تحقّق' : 'شغّل');
      checkBtn.type = 'button';
      var hintBtn = el('button', 'btn ghost', 'تلميح');
      hintBtn.type = 'button';
      row.appendChild(checkBtn);
      if (step.hint) row.appendChild(hintBtn);
      body.appendChild(row);

      var engine = el('p', 'flow-engine');
      body.appendChild(engine);
      engineNote(engine);
      var out = el('div', 'flow-result');
      out.hidden = true;
      body.appendChild(out);
      var hintBox = el('div', 'flow-hintbox');
      hintBox.hidden = true;
      body.appendChild(hintBox);
      if (step.hint) hintBtn.onclick = function () { hintBox.hidden = !hintBox.hidden; hintBox.innerHTML = '<b>تلميح:</b> ' + step.hint; };

      checkBtn.onclick = function () {
        var code = ta.value;
        var codeOnly = code.split('\n').map(function (l) { return l.replace(/#.*$/, '').trim(); }).join('');
        out.hidden = false;
        if (!codeOnly) {
          out.className = 'flow-result err';
          out.textContent = 'المحرر فاضي — اكتب سطر كود واحد على الأقل، وبعدين اضغط التحقق.';
          return;
        }
        checkBtn.disabled = true;
        out.className = 'flow-result';
        out.textContent = 'بشغّل كودك…';
        window.PyRunner.run(code).then(function (res) {
          checkBtn.disabled = false;
          if (!res || !res.ok) {
            var e = arError(res && res.err);
            out.className = 'flow-result err';
            out.innerHTML = '<b>' + esc(e.ar) + '</b>' + (e.tip ? '<div class="flow-tip">' + esc(e.tip) + '</div>' : '') +
              '<details class="flow-details"><summary>تفاصيل الخطأ الأصلي</summary><pre dir="ltr">' + esc(String((res && res.err) || '').split('\n').slice(-3).join('\n')) + '</pre></details>';
            if (step.hint) { hintBox.hidden = false; hintBox.innerHTML = '<b>تلميح:</b> ' + step.hint; }
            return;
          }
          var got = resultLines(res).join('\n');
          var want = step.expected;
          var ok;
          if (step.check === 'nonempty') ok = got.trim().length > 0;
          else ok = got.replace(/\s+$/g, '') === String(want == null ? '' : want).replace(/\s+$/g, '');
          if (ok) {
            out.className = 'flow-result ok';
            out.innerHTML = '<b>صح ✓</b><pre class="flow-out" dir="ltr">' + esc(got || '(مفيش مخرجات)') + '</pre>';
            done[idx] = true;
            setNext(true);
            if (step.ex) api.solve(step.ex);
          } else {
            out.className = 'flow-result err';
            out.innerHTML = '<b>الكود بيشتغل، بس النتيجة مش المطلوبة.</b>' +
              '<div class="flow-tip">بص على المخرجات تحت وقارنها بالمطلوب: <code dir="ltr">' + esc(String(want || '')) + '</code></div>' +
              '<pre class="flow-out" dir="ltr">' + esc(got || '(مفيش مخرجات)') + '</pre>';
          }
        });
      };
      if (doneAlready) setNext(true);
    }

    /* --- شرح قصير --- */
    function paintNote(step) {
      body.appendChild(el('div', 'flow-note-card', step.html || ''));
    }

    nextBtn.onclick = function () {
      if (idx < flow.length - 1) { idx++; paint(); body.scrollIntoView({ block: 'start' }); return; }
      api.finish(lesson);
    };
    backBtn.onclick = function () { if (idx > 0) { idx--; paint(); } };

    paint();
    return { destroy: function () { host.innerHTML = ''; } };
  }

  window.Flow = { render: render, arError: arError };
})();
