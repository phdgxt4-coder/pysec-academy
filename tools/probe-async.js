const puppeteer=require('puppeteer-core');
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage']});
const p=await b.newPage();
await p.goto('http://127.0.0.1:8123/',{waitUntil:'networkidle2'});
await p.waitForFunction('window.PyRunner && window.PyRunner.isReady()',{timeout:120000});
const cases = {
  basic:'print(7 + 5)',
  asyncio:['import asyncio','async def work(n):','    await asyncio.sleep(0.01)','    return n * 2','async def main():','    return await asyncio.gather(work(1), work(2))','print(asyncio.run(main()))'].join('\n'),
  topawait:['import asyncio','async def work():','    await asyncio.sleep(0.01)','    return "ok"','print(await work())'].join('\n'),
  err:'print(undefined_name)',
  loop:'while True:\n    pass'
};
for (const [k,c] of Object.entries(cases)) {
  const t=Date.now();
  const res = await p.evaluate(c=>window.PyRunner.run(c), c);
  console.log(k, '=>', JSON.stringify({ok:res.ok, out:(res.out||'').trim().slice(0,60), err:(res.err||'').split('\n').pop().slice(0,80), timeout:!!res.timeout}), ((Date.now()-t)/1000).toFixed(1)+'s');
}
await b.close();
})().catch(e=>{console.error('CRASH',e.message);process.exit(1)});
