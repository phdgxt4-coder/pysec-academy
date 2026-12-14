const puppeteer=require('puppeteer-core');
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage']});
const p=await b.newPage();
await p.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.goto('http://127.0.0.1:8123/#/lab/lab-log',{waitUntil:'networkidle2'});
await p.waitForSelector('.logline');
await new Promise(r=>setTimeout(r,2600)); // let any toast fade
await p.evaluate(()=>document.querySelector('.loglab').scrollIntoView({block:'start'}));
await new Promise(r=>setTimeout(r,400));
await p.screenshot({path:'/downloads/26-log-lines.png'});
await p.evaluate(()=>document.querySelector('#lq0').scrollIntoView({block:'start'}));
await new Promise(r=>setTimeout(r,400));
await p.screenshot({path:'/downloads/27-log-questions.png'});
await b.close();
})().catch(e=>{console.error('CRASH',e.message);process.exit(1)});
