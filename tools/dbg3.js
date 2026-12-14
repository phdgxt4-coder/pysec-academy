const puppeteer=require('puppeteer-core');
const fs=require('fs');
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage']});
const p=await b.newPage();
await p.setViewport({width:390,height:844,deviceScaleFactor:2});
await p.goto('http://127.0.0.1:8123/#/lab/lab-sqli',{waitUntil:'networkidle2'});
await p.waitForSelector('#labFrame');
await new Promise(r=>setTimeout(r,1200));
const fr=p.frames().find(f=>f.url()==='about:srcdoc');
const script=await fr.evaluate(()=>{const s=document.querySelector('script');return s?s.textContent:'(no script)';});
fs.writeFileSync('/tmp/lab-frame.js',script);
console.log('script length',script.length);
await b.close();
})().catch(e=>{console.error('CRASH',e.message);process.exit(1)});
