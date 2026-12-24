const { chromium }=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({headless:true});
try{
const page=await browser.newPage({viewport:{width:390,height:844}});
const errors=[];page.on('pageerror',e=>errors.push(String(e)));
await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>screen==='title'&&!storageBusy);
await page.locator('#newBtn').click();await page.fill('#familyInput','青山');await page.locator('#nameInput').fill('検証用');await page.locator('#startBtn').click();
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
await page.locator('.chapter[data-id="0001"] button.primary').click();
assert.equal(await page.locator('#clock').textContent(),'08:00');
await page.locator('#panel details').filter({hasText:'雑談'}).locator('summary').click();
await page.getByRole('button',{name:'音楽について話しかける',exact:true}).click();
async function readPair(){
 await page.locator('#panel [data-turn]').click();
 await page.locator('#panel button.primary:not([data-turn])').click();
}
async function readWalk(){
 while(await page.locator('#panel [data-turn]').count())await page.locator('#panel [data-turn]').click();
}
for(let i=0;i<8;i++)await readPair();
await page.getByRole('button',{name:'ギターについて',exact:true}).click();
for(let i=0;i<8;i++)await readPair();
await page.getByRole('button',{name:'音楽の話を続けたいと伝える',exact:true}).click();
for(let i=0;i<4;i++)await readPair();
await page.getByRole('button',{name:'ありがとう。交換しよう。',exact:true}).click();
for(let i=0;i<4;i++)await readPair();
assert.equal(await page.evaluate(()=>state.event0001.ending),1);assert.deepEqual(await page.evaluate(()=>state.event0001.applied),[2,2,1,0]);
await page.evaluate(async()=>{await save(true);await queue});
await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>screen==='title'&&!!cached);await page.locator('#continueBtn').click();await page.waitForFunction(()=>state?.event0001?.status==='result'&&!storageBusy);
await page.locator('.chapter[data-end][data-id="0001"]').waitFor();
assert.equal(await page.evaluate(()=>state.relations.amane.player.affection),2);
await page.getByRole('button',{name:'入学式の準備へ',exact:true}).click();
await page.waitForFunction(()=>state.event0001?.status==='completed'&&state.event0002?.phase==='opening');
await page.locator('.chapter[data-id="0002"] button.primary').click();
assert.equal(await page.locator('#speaker').textContent(),'ナレーション');
assert.equal(await page.locator('#dialogue').textContent(),"廊下の角を曲がった瞬間、向かいから来た女子生徒とぶつかった。どさっ！ 鞄を挟んで二人とも転び、資料が床に散らばった。");
assert.equal(await page.locator('#panel .choice').count(),0);
await page.locator('#panel [data-turn]').click();
assert.equal(await page.innerText('#speaker'),'女子生徒');
assert.equal(await page.innerText('#dialogue'),'いったた……。びっくりしたぁ！ ……ねえ、君、大丈夫？ ふふ、入学初日からすごい出会い方だね。');
assert.equal(await page.evaluate(()=>state.event0002.history.length),0);
await page.getByRole('button',{name:'謝罪と怪我の確認を同時に行う',exact:true}).click();
for(let i=0;i<8;i++)await readPair();
await page.locator('#panel details').filter({hasText:'音楽・楽器'}).locator('summary').click();
await page.getByRole('button',{name:'主人公のギター経験',exact:true}).click();
for(let i=0;i<8;i++)await readPair();
await page.getByRole('button',{name:'音楽の話を深めたい',exact:true}).click();
for(let i=0;i<20;i++)await readPair();
assert.equal(await page.evaluate(()=>state.event0002.ending),1);
assert.equal(await page.evaluate(()=>state.event0002.history.length),36);
assert.deepEqual(await page.evaluate(()=>state.event0002.applied),[2,2,1,0]);
assert.equal(await page.evaluate(()=>state.phone.contacts.includes('kazune')),false);
await page.evaluate(async()=>{await save(true);await queue});
await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>screen==='title'&&!!cached);await page.locator('#continueBtn').click();
await page.waitForFunction(()=>state?.event0002?.status==='result'&&!storageBusy);
await page.locator('.chapter[data-end][data-id="0002"]').waitFor();
assert.equal(await page.evaluate(()=>state.relations.kazune.player.affection),2);
await page.getByRole('button',{name:'教室から学校生活を始める',exact:true}).click();
await page.waitForFunction(()=>state.event0002?.status==='completed'&&!!document.querySelector('[data-first-day-step]'));
assert.equal(await page.evaluate(()=>state.elapsed),510);
assert.equal(await page.evaluate(()=>state.relations.kazune.player.affection),2);
assert.equal(await page.evaluate(()=>state.relations.player.kazune.love),0);
assert.equal(await page.evaluate(()=>state.relations.player.amane.love),0);
// Advance the actual first-day guide instead of jumping the clock.
assert.equal(await page.locator('#nav').isHidden(),true);
for(let i=0;i<12;i++){
 if(await page.evaluate(()=>!!state.event0003))break;
 await page.waitForFunction(()=>!storageBusy&&!pendingCut&&!!document.querySelector('[data-first-day-step]'));
 const step=await page.locator('[data-first-day-step]').getAttribute('data-first-day-step');
 await page.locator('[data-first-day-step]').click();
 if(step==='orientation')await page.getByRole('button',{name:'この回をスキップ',exact:true}).click();
}
assert.equal(await page.evaluate(()=>state.elapsed),900);
await page.waitForFunction(()=>state?.event0003?.phase==='opening');
await page.locator('.chapter[data-id="0003"] button.primary').click();
assert.equal(await page.locator('#place').textContent(),'中庭のベンチ');
await page.getByRole('button',{name:'相手の反応に合わせて静かに接する',exact:true}).click();
for(let i=0;i<8;i++)await readPair();
await page.locator('#panel details').filter({hasText:'読書・文学'}).locator('summary').click();
await page.getByRole('button',{name:'心に残った言葉',exact:true}).click();
for(let i=0;i<4;i++)await readPair();
await page.getByRole('button',{name:'ゆっくりで大丈夫だよ。',exact:true}).click();
for(let i=0;i<2;i++)await readPair();
await page.getByRole('button',{name:'おすすめの本を紹介し合う',exact:true}).click();
for(let i=0;i<6;i++)await readPair();
assert.equal(await page.evaluate(()=>state.event0003.status),'result');
assert.equal(await page.evaluate(()=>state.event0003.history.length),20);
assert.equal(await page.evaluate(()=>state.relations.shiori.player.love),0);
assert.equal(await page.evaluate(()=>state.phone.contacts.includes('shiori')),false);
await page.evaluate(async()=>{await save(true);await queue});
await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>screen==='title'&&!!cached);await page.locator('#continueBtn').click();
await page.waitForFunction(()=>state?.event0003?.status==='result'&&!storageBusy);
await page.locator('.chapter[data-end][data-id="0003"]').waitFor();
const before=await page.evaluate(()=>state.relations.shiori.player.affection);
await page.getByRole('button',{name:'下校の案内へ進む',exact:true}).click();
await page.waitForFunction(()=>state?.event0003?.status==='completed'&&!!document.querySelector('[data-first-day-step]'));
assert.equal(await page.evaluate(()=>state.elapsed),1050);
assert.equal(await page.evaluate(()=>state.relations.shiori.player.affection),before);
assert.equal(await page.evaluate(()=>state.location),'schoolbench');
// EVENT 0004: actual browser flow from existing Shiori event, save/reload, one-time application.
await page.evaluate(()=>{state.phone.contacts.push('misaki')});
await page.locator('[data-first-day-step="departure"]').click();
await page.waitForFunction(()=>state.event0004?.phase==='opening');
await page.locator('.chapter[data-id="0004"] button.primary').click();
assert.equal(await page.locator('#place').textContent(),'昇降口');
await page.getByRole('button',{name:'笑顔で挨拶する',exact:true}).click();await readWalk();
await page.getByRole('button',{name:'一緒に帰る',exact:true}).click();await readWalk();
await page.getByRole('button',{name:'入学式の感想：入学式、どうだった？',exact:true}).click();
const log=await page.evaluate(()=>JSON.stringify(state.event0004.log));
await page.evaluate(async()=>{await save(true);await queue});
await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>screen==='title'&&!!cached);await page.locator('#continueBtn').click();
await page.waitForFunction(()=>state?.event0004?.phase==='dialogue'&&!storageBusy);
await readWalk();
assert.equal(await page.evaluate(()=>JSON.stringify(state.event0004.log)),log);
await page.getByRole('button',{name:'次へ',exact:true}).click();await readWalk();
await page.getByRole('button',{name:'少し不安もあるな。',exact:true}).click();await readWalk();
await page.getByRole('button',{name:'次へ',exact:true}).click();await readWalk();
await page.getByRole('button',{name:'次へ',exact:true}).click();await readWalk();
assert.equal(await page.evaluate(()=>state.event0004.history.filter(h=>h.id==='n01').length),5);
assert.equal(await page.locator('#panel button').filter({hasText:'入学式の感想：入学式、どうだった？'}).count(),0);
while(await page.evaluate(()=>state.event0004.status==='active')){const phase=await page.evaluate(()=>state.event0004.phase);await page.getByRole('button',{name:phase==='closing'?'次へ':'黙って歩く',exact:true}).click();await readWalk();}
await page.waitForFunction(()=>state.event0004.status==='result');
await page.getByRole('button',{name:'イベント結果を見る'}).click();
await page.locator('.chapter[data-end][data-id="0004"]').waitFor();
const priorLove=await page.evaluate(()=>state.relations.misaki.player.love);
await page.getByRole('button',{name:'帰宅の案内へ進む',exact:true}).click();
await page.waitForFunction(()=>state.event0004.status==='completed'&&!!document.querySelector('[data-first-day-step]'));
assert.equal(await page.evaluate(()=>state.location),'residentialstreet');
assert.equal(await page.evaluate(()=>state.relations.misaki.player.love),priorLove);
const relation=await page.evaluate(()=>JSON.stringify(state.relations.misaki.player));
await page.evaluate(async()=>{await save(true);await queue});
await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>screen==='title'&&!!cached);await page.locator('#continueBtn').click();
await page.waitForFunction(()=>state?.event0004?.status==='completed'&&!storageBusy);
assert.equal(await page.evaluate(()=>JSON.stringify(state.relations.misaki.player)),relation);
await page.locator('[data-first-day-step="return"]').click();
await page.waitForFunction(()=>state.location==='home'&&!pendingCut&&!storageBusy);
await page.evaluate(()=>{if(!state.event0004.delivered){const target=21*60;if(state.elapsed<target)tick(state,target-state.elapsed);render()}});
assert.equal(await page.evaluate(()=>state.event0004.delivered),true);
const messages=await page.evaluate(()=>state.phone.threads.misaki.length);
await page.evaluate(()=>render());
assert.equal(await page.evaluate(()=>state.phone.threads.misaki.length),messages);

// Q070 replay archive: only collection records may change, not world time, relation, money or phone.
const worldBefore=await page.evaluate(()=>JSON.stringify({elapsed:state.elapsed,location:state.location,relation:state.relations.misaki.player,money:state.money,phone:state.phone,inventory:state.economy.inventory}));
await page.evaluate(()=>{tab='collection';renderPanel()});
await page.getByText('EVENT 0004｜花風のロンド｜桜庭美咲',{exact:true}).click();
await page.getByRole('button',{name:'別の分岐を回想する（開発版）',exact:true}).click();
await page.getByRole('button',{name:'何も言わず立ち去る',exact:true}).click();
await page.getByRole('button',{name:'回想の発見を図鑑に登録',exact:true}).click();
assert.equal(await page.evaluate(()=>JSON.stringify({elapsed:state.elapsed,location:state.location,relation:state.relations.misaki.player,money:state.money,phone:state.phone,inventory:state.economy.inventory})),worldBefore);
assert.equal(await page.evaluate(()=>state.event0004.replays.length),1);
assert.deepEqual(errors,[]);
console.log('PASS: Chromium 390x844, 80 prologue lines, IndexedDB reload at prologue and encounter result, forced encounter, 24 exchanges, accepted contact, no duplicate rewards, EVENT 0002 36 exchanges, ceremony, result reload, no duplicate rewards, return to game.');
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});