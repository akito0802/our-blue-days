// Run against the static site on port 8765, as for prologue-event-0001-browser.cjs.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  const p=await browser.newPage({viewport:{width:390,height:844}});
  const errors=[];let requests=0;
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/home-room.webp',async r=>{
   requests++;await new Promise(resolve=>setTimeout(resolve,180));
   await r.continue();
  });
  await p.goto('http://127.0.0.1:8765/index.html');
  await p.waitForFunction(()=>screen==='title'&&!storageBusy);
  await p.click('#newBtn');await p.fill('#familyInput','青山');await p.fill('#nameInput','悠真');await p.click('#startBtn');
  await p.waitForFunction(()=>!!proActive()&&!storageBusy);
  const before=await p.evaluate(()=>{
   proType=false;
   const s=state.prologue;
   const first=proFrames(s).findIndex(f=>f.scene===2);
   s.cursor=first-1;
   renderPrologue();
   const prev=$('dialogue').textContent;
   proAdvance();proAdvance();
   return [!!pendingCut,s.cursor===first,$('dialogue').textContent===prev];
  });
  assert.deepEqual(before,[true,true,true]);
  await p.waitForFunction(()=>!pendingCut);
  assert(await p.evaluate(()=>{
   const img=$('sceneArt').querySelector('.gate-background');
   return img?.naturalWidth>0&&$('dialogue').textContent===proFrames(state.prologue)[state.prologue.cursor].text;
  }));
  await p.evaluate(()=>{
   const s=state.prologue;
   s.cursor=proFrames(s).findIndex(f=>f.scene===3)-1;renderPrologue();
   window.previousArt=$('sceneArt').querySelector('img');proAdvance();
  });
  await p.waitForFunction(()=>!pendingCut);
  assert(await p.evaluate(()=>previousArt&&previousArt===$('sceneArt').querySelector('img')));
  await p.evaluate(()=>{
   state.prologue.status='completed';state.prologue.handoff='completed';
   state.elapsed=480;state.location='classroom';tab='action';render();
  });
  await p.waitForSelector('#sceneArt .talk-paint.ready img');
  assert(await p.evaluate(()=>{
   const img=$('sceneArt').querySelector('.talk-paint img'),hand=$('sceneArt').querySelector('[data-clock="732"]');
   const angle=hand.getAttribute('transform');state.elapsed+=5;render();
   return img===$('sceneArt').querySelector('.talk-paint img')&&hand.isConnected&&hand.getAttribute('transform')!==angle;
  }));
  await p.evaluate(()=>{
   state.location='home';state.elapsed=1120;state.q40.homeLife={room:'kitchen'};state.dialogue='切り替え';changed(true);
  });
  await p.waitForSelector('#sceneArt .talk-paint.ready img[src$="home-kitchen.webp"]');
  assert.equal(requests,1);
  await p.route('**/haruka-*.webp',async r=>{await new Promise(resolve=>setTimeout(resolve,130));await r.continue()});
  assert(await p.evaluate(()=>{
   state.speaker='姉・遥';state.dialogue='ありがとう。';changed(true);
   return !!pendingCut&&$('dialogue').textContent==='切り替え';
  }));
  await p.waitForFunction(()=>!pendingCut);
  assert(await p.evaluate(()=>$('scenePerson').querySelector('img')?.naturalWidth>0&&$('dialogue').textContent==='ありがとう。'));
  await p.route('**/home-bath.webp',r=>r.abort());
  await p.evaluate(()=>{state.q40.homeLife.room='bath';state.dialogue='浴室';changed(true)});
  await p.waitForFunction(()=>!pendingCut&&!$('game').inert&&$('dialogue').textContent==='浴室'&&!$('sceneArt').querySelector('.talk-paint'));
  assert.deepEqual(errors,[]);
  console.log('PASS: delayed image, double advance, classroom clock, room switch, error recovery');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
