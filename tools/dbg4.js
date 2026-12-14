const puppeteer=require('puppeteer-core');
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage']});
const p=await b.newPage();
await p.setViewport({width:390,height:844,deviceScaleFactor:2});
await p.goto('http://127.0.0.1:8123/#/lab/lab-sqli',{waitUntil:'networkidle2'});
await p.waitForSelector('#labFrame');
await new Promise(r=>setTimeout(r,1200));
const fr=p.frames().find(f=>f.url()==='about:srcdoc');
console.log(await fr.evaluate(()=>{
  const f=document.getElementById('f');
  const res={};
  res.formId=f&&f.id;
  document.getElementById('u').value='mona';
  document.getElementById('p').value='wrong';
  const ev=new Event('submit',{cancelable:true,bubbles:true});
  const notCanceled=f.dispatchEvent(ev);
  res.preventDefaultWorked=!notCanceled;
  res.q=document.getElementById('q').textContent;
  res.msg=document.getElementById('msg').textContent;
  return res;
}));
await b.close();
})().catch(e=>{console.error('CRASH',e.message);process.exit(1)});
