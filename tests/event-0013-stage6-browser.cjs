'use strict';
const assert=require('node:assert/strict'),{chromium,webkit}=require('playwright');
const engine=process.env.E13_BROWSER==='webkit'?webkit:chromium;
(async()=>{const browser=await engine.launch({headless:true});try{
 const p=await browser.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:8765/index.html');await p.waitForFunction(()=>startupReady&&screen==='title'&&!storageBusy);
 await p.evaluate(()=>{state=introEnable(fresh('青山 悠真'));for(const e of FIRST_ENCOUNTERS.filter(e=>!e.legacy&&e.id<'0013'))state['event'+e.id]={status:'completed'};state.elapsed=E13_AT;state.location='cafe';render()});
 await p.locator('#game.obd-event0013 .e13-shell[data-phase=title]').waitFor();
 assert.equal(await p.evaluate(()=>state.elapsed),await p.evaluate(()=>E13_AT));assert.equal(await p.evaluate(()=>themeFor(state)),'mashiro0013');assert.equal(await p.evaluate(()=>state.event0013.engine.state.role),'customer');
 for(const width of [320,390,768]){await p.setViewportSize({width,height:844});assert.ok(await p.locator('#panel').evaluate(e=>e.scrollWidth<=e.clientWidth+1))}
 await p.getByRole('button',{name:'イベントを開始',exact:true}).click();
 await p.getByRole('button',{name:'自分から自己紹介する',exact:true}).click();
 assert.ok((await p.locator('.e13-player-line').textContent()).includes('青山 悠真'));
 await p.getByRole('button',{name:'カフェ・飲み物',exact:true}).click();
 await p.getByRole('button',{name:'コーヒーのどんなところが好きですか？',exact:true}).click();
 await p.getByRole('button',{name:'僕もコーヒーの香りが好きです。',exact:true}).click();
 await p.getByRole('button',{name:'呼び方・今後の交流',exact:true}).click();
 await p.getByRole('button',{name:'苗字で呼んでください',exact:true}).click();
 assert.equal(await p.evaluate(()=>state.event0013.engine.address),'surname');
 assert.equal(await p.evaluate(()=>state.event0013.engine.memoryInputs[22].value),'コーヒーの香りが好き');
 await p.getByRole('button',{name:'途中セーブ',exact:true}).click();
 const saved=await p.evaluate(async()=>{await queue;const raw=await readSave(),w=raw.event0013.engine;return JSON.stringify(E13.load(E13.save(w)))===JSON.stringify(w)});assert.equal(saved,true);
 // Earlier event markers in this fixture are synthetic: this checks actual IndexedDB persistence plus E13 replay, not full legacy chain reload.
 for(const width of [320,390,768]){await p.setViewportSize({width,height:844});assert.ok(await p.locator('#panel').evaluate(e=>e.scrollWidth<=e.clientWidth+1));const sep=await p.evaluate(()=>document.querySelector('.e13-player-line').getBoundingClientRect().bottom<=document.querySelector('.e13-line').getBoundingClientRect().top);assert.ok(sep)}
 await p.getByRole('button',{name:'BGMを有効にする',exact:true}).click();await p.waitForFunction(()=>e13Music?.playing===true);
 await p.getByRole('slider',{name:'BGM音量'}).evaluate(el=>{el.value='30';el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))});assert.equal(await p.evaluate(()=>state.settings.volume),30);
 const stats=await p.evaluate(async()=>{const C=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!C)return null;const rs=[];for(const start of [0,160,472]){const ctx=new C(1,48000*5,48000);for(let i=0;i<12;i++)E13A.schedule(ctx,ctx.destination,start+i,.02+i*(30/82));const a=(await ctx.startRendering()).getChannelData(0);let peak=0,sum=0;for(const x of a){if(!Number.isFinite(x))throw Error('nonfinite audio');peak=Math.max(peak,Math.abs(x));sum+=x*x}rs.push({peak,rms:Math.sqrt(sum/a.length)})}return rs});
 assert.ok(stats&&stats.every(x=>x.peak>.005&&x.peak<.95&&x.rms>.0005));
 await p.getByRole('button',{name:'交流を終える',exact:true}).click();await p.locator('.e13-shell[data-phase=result]').waitFor();
 assert.equal(await p.evaluate(()=>state.event0013.engine.final.memory.length),100);
 await p.getByRole('button',{name:'終了する',exact:true}).click();
 assert.equal(await p.evaluate(()=>state.event0013.status),'completed');assert.equal(await p.evaluate(()=>state.phone.contacts.includes('mashiro')),false);assert.equal(await p.evaluate(()=>state.event0013.engine.final.appointment),null);assert.equal(await p.evaluate(()=>introPending(state)?.id),'0014');
 assert.equal(await p.locator('#game').evaluate(e=>e.classList.contains('obd-event0013')),false);
 assert.deepEqual(errors,[]);
 console.log('EVENT 0013 integrated browser path, IndexedDB event replay, mobile layout and synth audio sample checked.');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
