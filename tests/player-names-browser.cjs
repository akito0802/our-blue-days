// Serve the repository root on port 8765.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const p=await browser.newPage({viewport:{width:355,height:715}});
  p.setDefaultTimeout(10000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html');
  await p.waitForFunction(()=>screen==='title'&&!storageBusy);
  await p.click('#newBtn');
  await p.fill('#familyInput','　 ');
  await p.click('#startBtn');
  await p.waitForFunction(()=>document.activeElement.id==='familyInput');
  await p.fill('#familyInput',' 佐々木　');
  await p.fill('#nameInput',' 悠真 ');
  assert.match(await p.innerText('#namePreview'),/佐々木 悠真.*佐々木さん・悠真くん/s);
  await p.click('#startBtn');
  await p.waitForFunction(()=>proActive()&&!storageBusy);
  await p.reload();
  await p.waitForFunction(()=>screen==='title'&&cached);
  await p.click('#continueBtn');
  await p.waitForFunction(()=>proActive()&&!storageBusy);
  const rows=await p.evaluate(()=>{
   proStop();
   const names=[state.familyName,state.givenName,state.name,seatName(state,'player')];
   state.prologue.status='completed';state.elapsed=480;state.location='classroom';
   const lines=[];
   for(const [key,a,act,choice,cursor] of [
    ['event0001',e1Blank(),e1Do,2,1],
    ['event0002',e2Blank(),e2Do,0,3],
    ['event0003',e3Blank(),e3Do,0,4]
   ]){
    state[key]=a;
    act(a,'opening',choice);
    for(let i=0;i<cursor;i++)act(a,'next',null);
    if(key==='event0003')state.elapsed=900;
    render();
    $('dialogue').click();
    lines.push($('dialogue').textContent);
    a.status='completed';
   }
   return [...names,...lines,playerText({name:'小鳥遊　光'},'{playerSurname}さん・{playerGivenName}くん'),
    playerText({name:'光'},'{playerName}くん'),playerText({name:'青山 $&'},'{playerGivenName}')];
  });
  assert.deepEqual(rows.slice(0,4),['佐々木','悠真','佐々木 悠真','佐々木 悠真']);
  assert.match(rows[4],/悠真くん/);assert.match(rows[5],/悠真くん/);assert.match(rows[6],/佐々木さん/);
  assert(!rows.slice(4,7).join('').includes('佐々木 悠真'));
  assert.deepEqual(rows.slice(7),['小鳥遊さん・光くん','光くん','$&']);
  await p.evaluate(async()=>{await queue;const old=fresh('旧名');old.version='0.45.15';old.money=31415;await writeSave(old)});
  await p.reload();
  await p.click('#titleStatus button');
  await p.fill('#familyInput','一ノ瀬');
  await p.fill('#nameInput','凪');
  await p.click('#startBtn');
  await p.waitForFunction(()=>screen==='title'&&!storageBusy);
  assert.deepEqual(await p.evaluate(async()=>{const s=checkSaveVersion(await readSave());return [s.name,s.money,playerText(s,'{playerSurname}さん')]}),['一ノ瀬 凪',31415,'一ノ瀬さん']);
  assert.deepEqual(errors,[]);
  console.log('PASS',rows);
 }finally{await browser.close()}
})();
