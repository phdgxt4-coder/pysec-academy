const puppeteer=require('puppeteer-core');
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage']});
const p=await b.newPage();
p.on('pageerror',e=>console.log('PAGEERROR',e.message));
p.on('console',m=>console.log('CONSOLE',m.type(),m.text().slice(0,200)));
await p.setViewport({width:390,height:844,deviceScaleFactor:2});
await p.goto('http://127.0.0.1:8123/#/lab/lab-sqli',{waitUntil:'networkidle2'});
await p.waitForSelector('#labFrame');
await new Promise(r=>setTimeout(r,1500));
console.log('frames:', p.frames().map(f=>f.url()));
const fr=p.frames().find(f=>f.url()==='about:srcdoc');
if(!fr){console.log('NO SRCDOC FRAME'); await b.close(); return;}
console.log('inner:', await fr.evaluate(()=>({
  hasForm: !!document.getElementById('f'),
  scriptRan: typeof USERS !== 'undefined',
  bodyLen: document.body.innerHTML.length,
  q: document.getElementById('q') && document.getElementById('q').textContent,
  btn: !!document.querySelector('button[type="submit"]')
})));
await fr.type('#u','mona');
await fr.type('#p','wrong');
await fr.click('button[type="submit"]');
await new Promise(r=>setTimeout(r,600));
console.log('after:', await fr.evaluate(()=>({q:document.getElementById('q').textContent, msg:document.getElementById('msg').textContent, u:document.getElementById('u').value})));
await b.close();
})().catch(e=>{console.error('CRASH',e.message);process.exit(1)});
