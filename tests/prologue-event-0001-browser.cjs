const { chromium }=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({headless:true});
try{
const page=await browser.newPage({viewport:{width:390,height:844}});
const errors=[];page.on('pageerror',e=>errors.push(String(e)));
await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>screen==='title'&&!storageBusy);
await page.locator('#newBtn').click();await page.locator('#nameInput').fill('検証用');await page.locator('#startBtn').click();
await page.waitForFunction(()=>state?.prologue?.status==='active'&&!storageBusy);
await page.evaluate(()=>{proType=false;render()});
assert.equal(await page.locator('#clock').textContent(),'');
for(let i=0;i<80;i++){
const f=await page.evaluate(()=>{const p=state.prologue,x=proFrames(p)[p.cursor];return {cursor:p.cursor,kind:x.kind,picked:x.kind==='choice'&&Object.hasOwn(p.picks,x.choice.id)}});
assert.equal(f.cursor,i);
if(f.kind==='choice'&&!f.picked)await page.locator('#panel button.choice').first().click();
await page.getByRole('button',{name:'次へ',exact:true}).click();
if(i===30){await page.evaluate(async()=>{await save(true);await queue});await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>screen==='title'&&!!cached);await page.locator('#continueBtn').click();await page.waitForFunction(()=>state?.prologue?.cursor===31&&!storageBusy);await page.evaluate(()=>{proType=false;render()})}
}
await page.waitForFunction(()=>state.event0001?.phase==='opening');
assert.equal(await page.locator('#clock').textContent(),'08:00');
await page.locator('#panel details').filter({hasText:'雑談'}).locator('summary').click();
await page.getByRole('button',{name:'音楽について話しかける',exact:true}).click();
for(let i=0;i<8;i++)await page.getByRole('button',{name:'次へ',exact:true}).click();
await page.getByRole('button',{name:'ギターについて',exact:true}).click();
for(let i=0;i<8;i++)await page.getByRole('button',{name:'次へ',exact:true}).click();
await page.getByRole('button',{name:'音楽の話を続けたいと伝える',exact:true}).click();
for(let i=0;i<4;i++)await page.getByRole('button',{name:'次へ',exact:true}).click();
await page.getByRole('button',{name:'ありがとう。交換しよう。',exact:true}).click();
for(let i=0;i<4;i++)await page.getByRole('button',{name:'次へ',exact:true}).click();
assert.equal(await page.evaluate(()=>state.event0001.ending),1);assert.deepEqual(await page.evaluate(()=>state.event0001.applied),[5,8,4,0]);
await page.evaluate(async()=>{await save(true);await queue});
await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>screen==='title'&&!!cached);await page.locator('#continueBtn').click();await page.waitForFunction(()=>state?.event0001?.status==='result'&&!storageBusy);
assert.equal(await page.evaluate(()=>state.relations.amane.player.affection),5);
await page.getByRole('button',{name:'入学式の準備へ',exact:true}).click();
await page.waitForFunction(()=>state.event0001?.status==='completed'&&state.event0002?.phase==='opening');
assert.equal(await page.locator('#speaker').textContent(),'女子生徒');
await page.getByRole('button',{name:'謝罪と怪我の確認を同時に行う',exact:true}).click();
for(let i=0;i<8;i++)await page.getByRole('button',{name:'次へ',exact:true}).click();
await page.locator('#panel details').filter({hasText:'音楽・楽器'}).locator('summary').click();
await page.getByRole('button',{name:'主人公のギター経験',exact:true}).click();
for(let i=0;i<8;i++)await page.getByRole('button',{name:'次へ',exact:true}).click();
await page.getByRole('button',{name:'音楽の話を深めたい',exact:true}).click();
for(let i=0;i<20;i++)await page.getByRole('button',{name:'次へ',exact:true}).click();
assert.equal(await page.evaluate(()=>state.event0002.ending),1);
assert.equal(await page.evaluate(()=>state.event0002.history.length),36);
assert.deepEqual(await page.evaluate(()=>state.event0002.applied),[5,8,4,0]);
assert.equal(await page.evaluate(()=>state.phone.contacts.includes('kazune')),false);
await page.evaluate(async()=>{await save(true);await queue});
await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>screen==='title'&&!!cached);await page.locator('#continueBtn').click();
await page.waitForFunction(()=>state?.event0002?.status==='result'&&!storageBusy);
assert.equal(await page.evaluate(()=>state.relations.kazune.player.affection),5);
await page.getByRole('button',{name:'教室から学校生活を始める',exact:true}).click();
await page.waitForFunction(()=>state.event0002?.status==='completed'&&!document.querySelector('#nav').hidden);
assert.equal(await page.evaluate(()=>state.elapsed),510);
assert.equal(await page.evaluate(()=>state.relations.kazune.player.affection),5);
assert.equal(await page.evaluate(()=>state.relations.player.kazune.love),0);
assert.equal(await page.evaluate(()=>state.relations.player.amane.love),0);assert.deepEqual(errors,[]);
console.log('PASS: Chromium 390x844, 80 prologue lines, IndexedDB reload at prologue and encounter result, forced encounter, 24 exchanges, accepted contact, no duplicate rewards, EVENT 0002 36 exchanges, ceremony, result reload, no duplicate rewards, return to game.');
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});