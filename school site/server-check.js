const {spawn}=require('node:child_process');
const assert=require('node:assert/strict');
const child=spawn(process.execPath,['serve.js'],{env:{...process.env,PORT:'0'},stdio:['ignore','pipe','pipe']});
const timeout=setTimeout(()=>{console.error('Сервер не ответил вовремя.');child.kill();process.exitCode=1},6000);
child.stdout.once('data',async chunk=>{
  try{
    const url=chunk.toString().trim();
    const page=await fetch(url,{signal:AbortSignal.timeout(3000)});
    assert.equal(page.status,200);
    assert.match(await page.text(),/Профессиональный/);
    const etag=page.headers.get('etag');
    const cached=await fetch(url,{headers:{'If-None-Match':etag},signal:AbortSignal.timeout(3000)});
    assert.equal(cached.status,304);
    const css=await fetch(url+'/site.css',{method:'HEAD',signal:AbortSignal.timeout(3000)});
    assert.equal(css.status,200);
    assert.match(css.headers.get('content-type'),/text\/css/);
    const missing=await fetch(url+'/missing.html',{signal:AbortSignal.timeout(3000)});
    assert.equal(missing.status,404);
    console.log('Сервер: главная страница, CSS, кеширование и 404 проверены.');
  }catch(error){console.error(error.message);process.exitCode=1}
  finally{clearTimeout(timeout);child.kill()}
});
child.on('error',error=>{clearTimeout(timeout);console.error(error.message);process.exitCode=1});
