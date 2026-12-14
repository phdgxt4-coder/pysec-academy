/* فحص جودة الشرح: لكل درس، عدد الكلمات في كل قسم، والمصطلحات الإنجليزية
   اللي بتظهر من غير شرح عربي (مش موجودة في القاموس). */
const fs = require('fs');
const vm = require('vm');
const ctx = { window: {} };
vm.createContext(ctx);
['content/glossary.js', 'content/basics.js', 'content/python.js', 'content/security.js'].forEach(f => {
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx);
});
const G = ctx.window.PYSEC_GLOSSARY || [];
const known = new Set();
G.forEach(t => { known.add(String(t.en || '').toLowerCase()); if (t.alias) [].concat(t.alias).forEach(a => known.add(String(a).toLowerCase())); });

const tracks = [ctx.window.PYSEC_BASICS, ctx.window.PYSEC_PYTHON, ctx.window.PYSEC_SECURITY].filter(Boolean);
function strip(h) { return String(h || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' '); }
function words(t) { return strip(t).trim().split(/\s+/).filter(Boolean).length; }

tracks.forEach(tr => {
  (tr.lessons || []).forEach(l => {
    const secs = (l.sections || []).map(s => ({ h: strip(s.h || ''), w: words(s.p), code: !!s.code }));
    const totalW = secs.reduce((a, b) => a + b.w, 0);
    const thin = secs.filter(s => s.w < 18 && !s.code);
    const latin = new Set();
    const text = JSON.stringify(l);
    (text.match(/[A-Za-z][A-Za-z0-9_.\-]{2,}/g) || []).forEach(w => {
      const k = w.toLowerCase().replace(/[.\-]+$/, '');
      if (!known.has(k) && !/^(https?|div|span|class|true|false|none|self|str|int|float|list|dict|print|input|len|range|def|return|import|from|for|while|if|else|elif|try|except|finally|with|as|in|is|not|and|or|pass|break|continue|lambda|yield|global|nonlocal|assert|raise|del|async|await|class|super|self|init|json|http|https|html|css|js|api|url|sql|id|ids|ip|dns|tcp|udp|ssh|tls|ssl|owasp|xss|csrf|sql|hash|salt|hmac|sha|md5|bcrypt|argon2|jwt|cookie|cookies|header|headers|server|user|users|admin|root|login|log|logs|logline|localhost|debug|bind|ports|true|false|null|undefined|var|let|const|function|return|new|this|window|document|localstorage|postmessage|iframe|sandbox|pyodide|worker|promise|then|catch|fetch|async|await|mdn|utf|sha256|base64|nginx|ufw|apt|sudo|chmod|chown|ssh|ssh-keygen|systemd|journalctl|docker|kubernetes|waf|ids|ips|siem|edr|mfa|2fa|otp|totp|pki|ca|cert|certificate|openssl|aes|rsa|ecc|pfs|hsts|csp|cors|sri|cdn|dnssec|whois|rdap|nmap|burp|metasploit|sqlmap|hydra|john|hashcat|wireshark|tcpdump|netstat|ss|lsof|ps|top|curl|wget|bash|sh|python3|pip|venv|node|npm|git|github|yaml|toml|ini|env|dotenv|regex|re|os|sys|pathlib|datetime|time|random|math|collections|itertools|functools|typing|dataclass|enum|abc|threading|asyncio|multiprocessing|socket|requests|flask|django|fastapi|sqlalchemy|pytest|unittest|logging|argparse|subprocess|shutil|glob|tempfile|uuid|pickle|shelve|sqlite3|csv|xml|yaml|tomllib|base64|binascii|struct|array|queue|heapq|bisect|operator|copy|pprint|traceback|warnings|contextlib|functools|dataclasses|enum|inspect|importlib|pkgutil|site|sysconfig|platform|locale|gettext|calendar|zoneinfo|sched|signal|select|mmap|fcntl|errno|stat|io|codecs|unicodedata|string|textwrap|re|difflib|hashlib|hmac|secrets|ssl|socket|http|urllib|email|smtplib|imaplib|ftplib|telnetlib|xmlrpc|ipaddress|mimetypes|quopri|uu|binhex|mailbox|mailcap|chunk|colorsys|imghdr|sndhdr|ossaudiodev|aifc|sunau|wave|audioop|nis|crypt|pwd|grp|spwd|termios|tty|pty|fcntl|pipes|resource|syslog|optparse|getopt|fileinput|filecmp|fnmatch|linecache|tabnanny|py_compile|compileall|pyclbr|pdb|profile|pstats|timeit|trace|tracemalloc|faulthandler|gc|weakref|types|copy|reprlib|numbers|math|cmath|decimal|fractions|statistics|array|selectors|asyncore|asynchat|socketserver|concurrent|subprocess|multiprocessing|sched|queue|dummy|dummy_threading|_thread|threading|atexit|signal|traceback|errno|ctypes|platform|os|io|abc|atexit|code|codeop|compileall|dis|inspect|keyword|linecache|modulefinder|pickletools|runpy|symtable|tabnanny|token|tokenize|unittest|doctest|pydoc|test|bdb|faulthandler|pdb|profile|pstats|timeit|trace|tracemalloc)/.test(k)) {
        latin.add(w);
      }
    });
    console.log([tr.id, l.id, 'sections=' + secs.length, 'words=' + totalW, 'thinSections=' + thin.length, 'unexplained=' + latin.size].join(' | ') + (latin.size ? '  >> ' + Array.from(latin).slice(0, 8).join(',') : ''));
    thin.forEach(s => console.log('      thin: ' + s.h + ' (' + s.w + ' كلمة)'));
  });
});
