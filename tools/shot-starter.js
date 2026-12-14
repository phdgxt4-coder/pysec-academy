const puppeteer=require('puppeteer-core');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--lang=ar-EG']});
const p=await b.newPage();
await p.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.goto('https://phdgxt4-coder.github.io/pysec-academy/#/projects/p-04',{waitUntil:'networkidle2',timeout:60000});
await p.waitForSelector('.exercise');
await sleep(600);
const st=await p.evaluate(()=>{const c=document.querySelector('.exercise[data-ex="p-04-ex1"]');const ta=c.querySelector('textarea');ta.scrollIntoView({block:'center'});return ta.value;});
console.log('starter tail:', st.split('\n').slice(-3).join(' | '));
await sleep(400);
await p.screenshot({path:'/downloads/103-live-starter.png'});
// empty editor message
await p.evaluate(()=>{const c=document.querySelector('.exercise[data-ex="p-04-ex1"]');const ta=c.querySelector('textarea');ta.value='# هكتب هنا\n';ta.dispatchEvent(new Event('input',{bubbles:true}));c.querySelector('[data-act="check"]').click();});
await sleep(600);
console.log('empty msg:', await p.evaluate(()=>{const c=document.querySelector('.exercise[data-ex="p-04-ex1"]');const o=c.querySelector('.out');return o.textContent.replace(/\s+/g,' ').slice(0,60);}));
await p.screenshot({path:'/downloads/104-live-empty-editor.png'});
await b.close();})();
