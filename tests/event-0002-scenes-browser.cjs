const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true});
 try{
  const p=await b.newPage({viewport:{width:390,height:844}});
  p.setDefaultTimeout(8000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html');
  await p.waitForFunction(()=>screen==='title'&&!storageBusy);
  const start=()=>p.evaluate(()=>{
   state=fresh('青山 悠真');
   state.event0002=e2Blank();
   render();
  });
  async function check(asset){
   await p.waitForFunction(file=>{
    const img=document.querySelector('#sceneArt img.gate-background');
    return !pendingCut&&img?.src.endsWith('/'+file+'.webp')&&img.naturalWidth>0&&img.style.opacity==='1';
   },asset);
   console.log(asset,await p.innerText('#place'));
  }
  await start();
  await check('e2-corridor');
  await p.evaluate(()=>{
   const a=state.event0002;
   for(const k of ['opening','topic','stance']){
    if(!e2Do(a,k,0))throw Error(k);
    if(k!=='stance')while(a.block.length)e2Do(a,'next',null);
   }
   render();
  });
  for(let i=1;i<=20;i++){
   await p.click('#panel [data-turn]');
   await p.click('#panel button.primary:not([data-turn])');
   if(i===6)await check('e2-ceremony');
   if(i===13)await check('e2-corridor');
   if(i===18||i===20)await check('classroom');
  }
  assert.equal(await p.evaluate(()=>state.event0002.status),'result');
  await p.route('**/e2-corridor.webp',r=>r.abort());
  await p.reload();
  await p.waitForFunction(()=>screen==='title'&&!storageBusy);
  await start();
  await check('classhall');
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
