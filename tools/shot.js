const puppeteer=require('puppeteer-core');
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--lang=ar-EG']});
const p=await b.newPage();
await p.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
// python track with the renamed lesson 3
await p.goto('http://127.0.0.1:8123/#/python',{waitUntil:'networkidle2'});
await p.waitForSelector('.lesson-item'); await new Promise(r=>setTimeout(r,600));
await p.screenshot({path:'/downloads/20-python-track-fixed.png'});
// security track with the two new defense lessons
await p.goto('http://127.0.0.1:8123/#/security',{waitUntil:'networkidle2'});
await p.waitForSelector('.lesson-item'); await new Promise(r=>setTimeout(r,600));
await p.screenshot({path:'/downloads/21-security-track.png',fullPage:true});
// a defense lesson
await p.goto('http://127.0.0.1:8123/#/security/sec-02',{waitUntil:'networkidle2'});
await p.waitForSelector('.prose'); await new Promise(r=>setTimeout(r,600));
await p.screenshot({path:'/downloads/22-sec02.png'});
// lab: toast position after passing
await p.goto('http://127.0.0.1:8123/#/lab/lab-sqli',{waitUntil:'networkidle2'});
await p.waitForSelector('#labFrame'); await new Promise(r=>setTimeout(r,1500));
const fr=p.frames().find(f=>f.url()==='about:srcdoc');
await fr.type('#u',"admin' --"); await fr.type('#p','x'); await fr.click('#go');
await new Promise(r=>setTimeout(r,900));
await p.evaluate(()=>document.querySelector('.lab-stage').scrollIntoView({block:'center'}));
await new Promise(r=>setTimeout(r,300));
await p.screenshot({path:'/downloads/23-lab-toast.png'});
await b.close();
})().catch(e=>{console.error('CRASH',e.message);process.exit(1)});
