const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  const base = 'http://127.0.0.1:8123/';
  await p.goto(base + '#/sim', { waitUntil: 'networkidle2' });
  await p.waitForFunction('window.PyRunner && window.PyRunner.isReady()', { timeout: 120000 });
  const res = {};
  // 1) flood sim: start, wait, read stats
  res.floodStart = await p.evaluate(async () => {
    const host = document.querySelector('#simFlood');
    if (!host) return 'no host';
    const btn = host.querySelector('[data-f="toggle"]');
    btn.click();
    await new Promise(r => setTimeout(r, 3000));
    const stats = [...host.querySelectorAll('.sim-stat b')].map(b => b.textContent);
    host.querySelector('[data-f="toggle"]').click();
    return stats.join(' | ');
  });
  // 2) sqli: run vulnerable code with payload
  res.sqliVuln = await p.evaluate(async () => {
    const host = document.querySelector('#simSql');
    host.querySelector('[data-s="payload"]').click();
    host.querySelector('[data-s="run"]').click();
    await new Promise(r => setTimeout(r, 4000));
    return host.querySelector('[data-s="out"]').textContent.slice(0, 160);
  });
  // 3) sqli: fix with parameterized query
  res.sqliFixed = await p.evaluate(async () => {
    const host = document.querySelector('#simSql');
    const ta = host.querySelector('[data-s="code"]');
    ta.value = [
      'import sqlite3',
      'conn = sqlite3.connect(":memory:")',
      'cur = conn.cursor()',
      'cur.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, password TEXT, role TEXT)")',
      'cur.executemany("INSERT INTO users (username, password, role) VALUES (?, ?, ?)",',
      '                [("amr", "s3cret", "طالب"), ("admin", "Adm1n!", "مدير")])',
      'conn.commit()',
      'def login(username, password):',
      '    cur.execute("SELECT username, role FROM users WHERE username = ? AND password = ?", (username, password))',
      '    return cur.fetchall()'
    ].join('\n');
    host.querySelector('[data-s="run"]').click();
    await new Promise(r => setTimeout(r, 4000));
    return host.querySelector('[data-s="out"]').textContent.slice(0, 160);
  });
  // 4) repo sim: init, commit, log
  res.repo = await p.evaluate(async () => {
    const host = document.querySelector('#simRepo');
    const inp = host.querySelector('[data-r="cmd"]');
    const send = host.querySelector('[data-r="send"]');
    const cmds = ['git init', 'git status', 'git log'];
    for (const c of cmds) { inp.value = c; send.click(); await new Promise(r => setTimeout(r, 120)); }
    return host.querySelector('[data-r="out"]').textContent.slice(-260);
  });
  // 5) lesson page with sim renders
  await p.goto(base + '#/python/py-20', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1200));
  res.lessonSim = await p.evaluate(() => {
    const h = document.querySelector('#simHost');
    return h ? (h.className + ' | terminal:' + !!h.querySelector('.sim-terminal')) : 'missing';
  });
  console.log(JSON.stringify(res, null, 1));
  console.log('page errors:', errs.length ? errs.slice(0, 3) : 'none');
  await b.close();
})();
