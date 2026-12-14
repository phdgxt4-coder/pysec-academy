const puppeteer=require('puppeteer-core');
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage']});
const p=await b.newPage();
await p.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
p.on('pageerror',e=>console.log('PAGEERROR',e.message));
p.on('console',m=>{ if(m.type()==='error') console.log('CONSOLE',m.text()); });
await p.goto('http://127.0.0.1:8123/#/python/py-01',{waitUntil:'networkidle2'});
await p.waitForSelector('.exercise[data-ex="py-01-ex1"]');
await p.waitForFunction('window.PyRunner && window.PyRunner.isReady()',{timeout:60000});
await p.evaluate(()=>{const c=document.querySelector('.exercise[data-ex="py-01-ex1"]');const t=c.querySelector('textarea');t.value='print(7 - 5)\n';t.dispatchEvent(new Event('input',{bubbles:true}));});
console.log('rect', await p.evaluate(()=>{const b=document.querySelector('.exercise[data-ex="py-01-ex1"] [data-act="check"]');const r=b.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,vh:innerHeight};}));
await p.evaluate(()=>document.querySelector('.exercise[data-ex="py-01-ex1"] [data-act="check"]').click());
await new Promise(r=>setTimeout(r,4000));
console.log('after-evaluate-click:', await p.evaluate(()=>{const c=document.querySelector('.exercise[data-ex="py-01-ex1"]');const o=c.querySelector('.out');return {hidden:o.hidden, cls:o.className, text:o.textContent.slice(0,160), hintHidden:c.querySelector('.hint').hidden};}));
await b.close();
})().catch(e=>{console.error('CRASH',e.message);process.exit(1)});
