const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true});
 try{
  const p=await b.newPage({viewport:{width:355,height:715},hasTouch:true});
  p.setDefaultTimeout(9000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html');
  await p.waitForFunction(()=>screen==='title'&&!storageBusy);
  const line=()=>p.evaluate(()=>[$('speaker').textContent,$('dialogue').textContent]);
  const timeline=()=>p.evaluate(()=>JSON.stringify([state.elapsed,state.relations,state.conversation.history,state.event0001?.log]));
  await p.evaluate(()=>{
   state=fresh('青山 悠真');
   state.event0001=e1Blank();e1Do(state.event0001,'opening',2);render();
  });
  const first=await line();
  assert.deepEqual(first,['青山 悠真','僕は青山 悠真。よろしく。']);
  const t=await timeline();
  assert.equal(await p.locator('.dialogue:visible').count(),1);
  await p.tap('#dialogue');
  const reply=await line();
  assert.notEqual(reply[0],first[0]);
  assert.match(reply[1],/藤井海音/);
  assert.equal(await timeline(),t);
  await p.evaluate(()=>queue);
  await p.reload();
  await p.click('#continueBtn');
  await p.waitForFunction(()=>!!e1Active()&&!storageBusy);
  assert.deepEqual(await line(),reply);
  await p.click('#panel button.primary');
  await p.waitForFunction(()=>!pendingCut&&state.event0001.history.length===1);
  assert.equal((await line())[0],first[0]);
  await p.evaluate(()=>{
   state=fresh('青山 悠真');state.elapsed=540;
   state.location=schoolClass('player',540).room;
   state.npcs.amane.location=state.location;
   tab='conversation';conversationId='amane';
   if(!talk(state,'amane','greet'))throw Error('greet unavailable');
   render();
  });
  const before=await timeline();
  assert.equal((await line())[0],first[0]);
  await p.tap('#panel [data-turn]');
  assert.equal((await line())[0],'藤井海音');
  assert.equal(await timeline(),before);
  assert.deepEqual(errors,[]);
  console.log('PASS: one box, name, tap, restore, no duplicate game actions, normal greeting');
 }finally{await b.close()}
})();
