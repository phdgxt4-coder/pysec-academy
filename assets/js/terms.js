/* ==========================================================================
   المصطلحات: ربط تلقائي في الدروس + شيت تعريف + صفحة القاموس
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.PYSEC_GLOSSARY || [];
  var byId = {};
  DATA.forEach(function (t) { byId[t.id] = t; });

  var CAT_LABEL = {
    basics: 'أساسيات البرمجة',
    python: 'بايثون',
    web: 'الويب',
    security: 'الأمن'
  };
  var SKIP_TAGS = { PRE: 1, CODE: 1, A: 1, BUTTON: 1, SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, SVG: 1, H1: 1, H2: 1, H3: 1, H4: 1 };
  var MAX_GLOSS = 8;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /* ---------------- ربط تلقائي ---------------- */
  function textNodes(root) {
    var out = [];
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        while (p && p !== root) {
          if (SKIP_TAGS[p.tagName]) return NodeFilter.FILTER_REJECT;
          if (p.classList && (p.classList.contains('term') || p.classList.contains('gloss'))) return NodeFilter.FILTER_REJECT;
          p = p.parentNode;
        }
        return n.nodeValue && n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var n;
    while ((n = walker.nextNode())) out.push(n);
    return out;
  }

  function linkTerms(root) {
    if (!root) return;
    var used = {};
    var glosses = 0;

    // أول حاجة: كلمات جوه <code> مطابقة لمصطلح بالظبط (زي <code>variable</code>)
    Array.prototype.forEach.call(root.querySelectorAll('code'), function (el) {
      if (el.closest('h1,h2,h3,h4,pre,a')) return;
      var txt = (el.textContent || '').trim();
      if (!txt || txt.length > 22 || /[\s()=+\-*/<>{}\[\]]/.test(txt)) return;
      for (var i = 0; i < DATA.length; i++) {
        var t = DATA[i];
        if (used[t.id]) continue;
        var hit = (t.en && t.en.toLowerCase() === txt.toLowerCase()) ||
                  (t.ar && t.ar === txt);
        if (!hit) continue;
        var a = document.createElement('a');
        a.className = 'term';
        a.href = '#';
        a.setAttribute('data-term', t.id);
        a.textContent = txt;
        el.textContent = '';
        el.appendChild(a);
        used[t.id] = true;
        break;
      }
    });

    // ابدأ بالمصطلحات الأساسية (اللي ليها gloss) عشان تاخد مكانها الأول
    var ordered = DATA.slice().sort(function (a, b) { return (b.gloss ? 1 : 0) - (a.gloss ? 1 : 0); });

    ordered.forEach(function (t) {
      if (used[t.id]) return;
      var patterns = [];
      if (t.en) patterns.push(new RegExp('\\b' + escapeRe(t.en) + '\\b', 'i'));
      if (t.ar && t.ar.length >= 4) patterns.push(new RegExp(escapeRe(t.ar)));

      var nodes = textNodes(root);
      var hits = 0;
      for (var i = 0; i < nodes.length && hits < 3; i++) {
        var node = nodes[i];
        for (var p = 0; p < patterns.length; p++) {
          var m = patterns[p].exec(node.nodeValue);
          if (!m) continue;
          var hit = m[0];
          // تجاهل التطابقات اللي جوه كلمة أطول
          if (hit.length < 3 && t.ar) continue;
          var before = node.nodeValue.slice(0, m.index);
          var after = node.nodeValue.slice(m.index + hit.length);
          var a = document.createElement('a');
          a.className = 'term';
          a.href = '#';
          a.setAttribute('data-term', t.id);
          a.textContent = hit;
          var frag = document.createDocumentFragment();
          if (before) frag.appendChild(document.createTextNode(before));
          frag.appendChild(a);
          var host = node.parentNode;
          var inProse = host.closest ? host.closest('.prose, .ex-head p, .hint, .quiz-q') : null;
          var showGloss = t.gloss && glosses < MAX_GLOSS && !!inProse;
          if (showGloss) {
            var g = document.createElement('span');
            g.className = 'gloss';
            g.textContent = ' (' + t.short + ')';
            frag.appendChild(g);
            glosses++;
          }
          if (after) frag.appendChild(document.createTextNode(after));
          node.parentNode.replaceChild(frag, node);
          used[t.id] = true;
          hits++;
          break;
        }
      }
    });
  }

  /* ---------------- شيت التعريف ---------------- */
  var sheetEl = null;
  function ensureSheet() {
    if (sheetEl) return sheetEl;
    sheetEl = document.createElement('div');
    sheetEl.className = 'sheet-backdrop';
    sheetEl.id = 'termSheet';
    sheetEl.hidden = true;
    sheetEl.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-label="تعريف المصطلح">' +
      '<div class="sheet-head"><div><b class="sheet-en"></b><span class="sheet-ar"></span></div>' +
      '<button class="sheet-x" aria-label="إغلاق">✕</button></div>' +
      '<p class="sheet-short"></p>' +
      '<p class="sheet-how" hidden></p>' +
      '<p class="sheet-block" hidden></p>' +
      '<pre class="sheet-ex"></pre>' +
      '<a class="btn ghost sm sheet-more" href="#/terms">كل المصطلحات</a>' +
      '</div>';
    document.body.appendChild(sheetEl);
    sheetEl.addEventListener('click', function (e) {
      if (e.target === sheetEl || e.target.classList.contains('sheet-x') || e.target.classList.contains('sheet-more')) {
        sheetEl.hidden = true;
      }
    });
    return sheetEl;
  }
  function openSheet(id) {
    var t = byId[id];
    if (!t) return;
    var s = ensureSheet();
    s.querySelector('.sheet-en').textContent = t.en || t.ar;
    s.querySelector('.sheet-ar').textContent = t.ar;
    s.querySelector('.sheet-short').textContent = t.short;
    var how = s.querySelector('.sheet-how');
    if (t.how) { how.hidden = false; how.textContent = 'الفكرة: ' + t.how; } else { how.hidden = true; }
    var blk = s.querySelector('.sheet-block');
    if (t.block) { blk.hidden = false; blk.textContent = 'الحماية: ' + t.block; } else { blk.hidden = true; }
    var ex = s.querySelector('.sheet-ex');
    if (t.example) { ex.textContent = t.example; ex.hidden = false; } else { ex.hidden = true; }
    s.hidden = false;
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a.term') : null;
    if (a) { e.preventDefault(); openSheet(a.getAttribute('data-term')); return; }
    var row = e.target.closest ? e.target.closest('[data-term-row]') : null;
    if (row) { e.preventDefault(); openSheet(row.getAttribute('data-term-row')); }
  });

  /* ---------------- صفحة القاموس ---------------- */
  function pageHtml() {
    var cats = ['basics', 'python', 'web', 'security'];
    var html = '<div class="lesson-head"><h1>مصطلحات الموقع</h1>' +
      '<p class="muted small" style="margin-top:6px">كل مصطلح إنجليزي أو تقني هنا، بشرح عربي قصير ومثال. ' +
      DATA.length + ' مصطلح.</p></div>';
    html += '<div class="logq" style="margin-top:12px"><input id="termSearch" class="loginput" placeholder="ابحث عن مصطلح…" autocomplete="off"></div>';
    cats.forEach(function (c) {
      var items = DATA.filter(function (t) { return t.cat === c; });
      if (!items.length) return;
      html += '<div class="section-title"><h2>' + CAT_LABEL[c] + '</h2><span>' + items.length + '</span></div>';
      html += '<div class="term-list" data-cat="' + c + '">';
      items.forEach(function (t) {
        html += '<button class="term-row" data-term-row="' + t.id + '" data-search="' + esc((t.en || '') + ' ' + t.ar + ' ' + t.short).toLowerCase() + '">' +
          '<span class="tr-top"><b>' + esc(t.en || t.ar) + '</b><span class="tr-ar">' + esc(t.ar) + '</span></span>' +
          '<span class="tr-short">' + esc(t.short) + '</span></button>';
      });
      html += '</div>';
    });
    return html;
  }

  function bindPage(root) {
    var input = root.querySelector('#termSearch');
    if (!input) return;
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      root.querySelectorAll('.term-row').forEach(function (row) {
        var hay = row.getAttribute('data-search') || '';
        row.style.display = (!q || hay.indexOf(q) > -1) ? '' : 'none';
      });
      root.querySelectorAll('.term-list').forEach(function (list) {
        var any = Array.prototype.some.call(list.querySelectorAll('.term-row'), function (r) { return r.style.display !== 'none'; });
        var title = list.previousElementSibling;
        list.style.display = any ? '' : 'none';
        if (title && title.classList.contains('section-title')) title.style.display = any ? '' : 'none';
      });
    });
  }

  window.Terms = {
    link: linkTerms,
    open: openSheet,
    pageHtml: pageHtml,
    bindPage: bindPage,
    count: DATA.length
  };
})();
