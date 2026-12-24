const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({headless:true});
try{
const p=await b.newPage({viewport:{width:390,height:844}});
const errors=[],tones=new Set();
p.on('pageerror',e=>errors.push(e.message));
await p.goto('http://127.0.0.1:8765/index.html');
await p.waitForFunction(()=>screen==='title'&&!storageBusy);
for(const id of [1,2,3,4])for(const end of [false,true]){
await p.evaluate(({id,end})=>{
state=fresh('青山 悠真');state.elapsed=[0,480,480,900,1050][id];state.location=['','classroom','classroom','schoolbench','entrance'][id];
const a=state['event000'+id]=[null,e1Blank,e2Blank,e3Blank,OBD_EVENT0004_CORE.blank][id](state.elapsed);
if(end)Object.assign(a,{status:'result',phase:'result',ending:1,opening:0,score:75,topics:id===4?[]:[0],applied:[2,2,1,0]});
render()
},{id,end});
const card=p.locator('#panel>.chapter');
await card.waitFor();
assert.equal(await card.getAttribute('data-id'),'000'+id);
assert.equal(await card.getAttribute('data-end'),end?'yes':null);
assert.equal(await p.locator('.dialogue').isVisible(),false);
await p.locator('#chapterPortrait img').first().evaluate(img=>img.decode());
tones.add(await card.evaluate(c=>getComputedStyle(c).getPropertyValue('--tone')));
const snapshot=()=>p.evaluate(()=>JSON.stringify([state.elapsed,state.relations,state.eventBoundarySeen]));
const before=await snapshot();
for(const [width,height] of [[390,844],[844,390],[320,568],[1260,780]]){
 await p.setViewportSize({width,height});
 const button=card.locator('button.primary').first();
 await button.click({trial:true});
 assert.ok(await card.evaluate(c=>c.parentElement.scrollWidth<=c.parentElement.clientWidth+1),[id,end,width]);
 if(end){
  const summary=card.locator(':scope > details > summary');
  await summary.click();
  assert.ok(await card.evaluate(c=>c.parentElement.scrollWidth<=c.parentElement.clientWidth+1),['details',id,width]);
  await summary.click();
 }
}
await card.getByRole('button',{name:'途中セーブ'}).click();
await card.getByRole('status').filter({hasText:'保存済み'}).waitFor({timeout:2000});
assert.equal(await snapshot(),before);
if(!end){
 await card.getByRole('button',{name:'イベントを始める',exact:true}).click();
 await card.waitFor({state:'detached'});
 assert.ok(await p.locator('.dialogue').isVisible());
 assert.ok(!await p.locator('#chapterPortrait').isVisible());
}
}
assert.equal(tones.size,4);
assert.deepEqual(errors,[]);
console.log('Four themes, eight cards, four viewports, details, saves and dialogue handoff passed');
}finally{await b.close()}
})();
