const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
  const p = await b.newPage();
  await p.goto('http://127.0.0.1:8123/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction('window.PyRunner && window.PyRunner.isReady()', { timeout: 120000 });
  const out = await p.evaluate(async () => {
    const code = `import hashlib\nnames = [n for n in ("pbkdf2_hmac","scrypt","sha256","algorithms_available") if hasattr(hashlib, n)]\nprint(names)\n`;
    return await window.PyRunner.run(code);
  });
  console.log(JSON.stringify(out).slice(0, 600));
  await b.close();
})();
