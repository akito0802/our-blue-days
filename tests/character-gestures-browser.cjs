const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({headless:true});
 try{
  const p=await b.newPage({viewport:{width:390,height:844}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400&&r.url().includes('/characters/'))errors.push(r.url())});
  const base='http://127.0.0.1:8765/index.html';
  const frame=async(id,look,i)=>{
   await p.waitForFunction(([id,look,i])=>{
    const s=document.querySelector('#bookStage .cast-image'),img=s?.querySelector('.motion-frame img');
    return s?.dataset.move===String(i)&&img?.src.endsWith('/'+id+'/'+look+'-gestures.webp'+(look==='adult'?'?v=0.45.26':''))&&img.naturalWidth>0;
   },[id,look,i],{timeout:5000});
   assert(await p.evaluate(i=>{
    const s=$('bookStage').querySelector('.cast-image'),f=s.querySelector('.motion-frame'),img=f.querySelector('img');
    const a=f.getBoundingClientRect(),b=img.getBoundingClientRect();
    return a.width>0&&Math.abs(b.width-3*a.width)<1&&Math.abs(b.height-2*a.height)<1&&
     Math.abs(a.left-b.left-(i%3)*a.width)<1&&Math.abs(a.top-b.top-Math.floor(i/3)*a.height)<1&&
     getComputedStyle(s.firstChild).visibility==='hidden'&&getComputedStyle(img).visibility==='visible'&&
     $('bookMoves').children[i].getAttribute('aria-pressed')==='true'&&!$('bookFaces').querySelector('[aria-pressed=true]');
   },i),id+look+i);
  };
  const poses=new Set();
  for(const id of ['rion','shino','anon','ritsune','akane','mao','nemu','reika','kaname']){
   await p.goto(base+'?test='+id+'#uniform/'+id+'/2');
   await frame(id,'uniform',1);
   await p.locator('#bookZoom').click();
   const moves=p.locator('#bookMoves button');
   assert.equal(new Set(await moves.allTextContents()).size,6);
   await p.locator('#bookFaces button').nth(6).click();
   const available=['uniform','summer','casual'];
   if(id==='kaname')available.push('stage');else if(id==='reika')available.push('concert');else if(id==='nemu')available.push('lab');else if(!['ritsune','akane','mao'].includes(id))available.push('adult');
   for(const [k,look] of available.entries()){
    await p.locator('#bookLooks button').nth(k).click();
    if(k)await frame(id,look,5);
    for(let i=0;i<6;i++){
     await moves.nth(i).click();await frame(id,look,i);
     poses.add(await p.evaluate(i=>{
      const image=document.querySelector('#bookStage .motion-frame img'),c=document.createElement('canvas');
      const w=image.naturalWidth/3,h=image.naturalHeight/2;
      c.width=60;c.height=90;
      const ctx=c.getContext('2d');ctx.drawImage(image,i%3*w,Math.floor(i/3)*h,w,h,0,0,60,90);
      const pixels=ctx.getImageData(0,0,60,90).data.filter((_,j)=>j%4===3);
      if(pixels.filter(a=>a>128).length<700||pixels[0]>0)throw Error('empty or opaque');
      return c.toDataURL();
     },i));
    }
   }
   await moves.nth(5).click();
   assert.equal(await p.locator('#bookStage .motion-frame').count(),0);
   assert.equal(await p.locator('#bookFaces button').nth(6).getAttribute('aria-pressed'),'true');
   await p.emulateMedia({reducedMotion:'reduce'});
   await p.evaluate(()=>{for(let i=0;i<6;i++)$('bookMoves').children[i].click()});
   await frame(id,available.at(-1),5);
   for(const [width,height] of [[320,568],[390,844],[844,390],[1366,900]]){
    await p.setViewportSize({width,height});
    await moves.nth(1).scrollIntoViewIfNeeded();
    assert(await p.evaluate(()=>{
     const b=$('castBook'),a=$('bookStage').getBoundingClientRect(),r=b.getBoundingClientRect();
     return b.scrollWidth<=b.clientWidth+1&&a.top>=r.top-1&&a.bottom<=r.bottom+1&&
       [...$('bookMoves').children].every(el=>el.scrollWidth<=el.clientWidth+1);
    }),id+' '+width+'px');
   }
   await p.locator('#bookNext').click();
   assert.equal(await p.locator('#bookStage .motion-frame').count(),0);
   await p.emulateMedia({reducedMotion:'no-preference'});
  }
  assert.equal(poses.size,198);
  // Automatic reply gestures release the sprite. A new reply cancels the previous one.
  await p.evaluate(async()=>{
   const stage=document.createElement('div'),person=PEOPLE.find(p=>p.id==='rion');
   stage.append(castImage(person,3,false,false,'summer'));
   await playMove(stage,person,0);
   await playMove(stage,person,1);
   window.testStage=stage;
  });
  await p.waitForFunction(()=>window.testStage.querySelector('[data-move="1"]'));
  await p.waitForFunction(()=>!window.testStage.querySelector('.motion-frame')&&!window.testStage.querySelector('[data-move]'));
  await p.goto(base+'?legacy#uniform/amane/1');
  await p.waitForSelector('#bookStage [data-move="0"]');
  await p.locator('#bookMoves button').first().click();
  await p.waitForSelector('#bookStage [data-move="0"]');
  await p.locator('#bookPrev').click();
  assert.equal(await p.locator('#bookName').innerText(),'花咲奏愛');
  await p.locator('#bookPrev').click();
  assert.equal(await p.locator('#bookName').innerText(),'皇麗奏');
  await p.locator('#bookPrev').click();
  assert.equal(await p.locator('#bookName').innerText(),'天羽音夢');
  await p.locator('#bookPrev').click();
  assert.equal(await p.locator('#bookName').innerText(),'風間舞音');
  await p.locator('#bookPrev').click();
  assert.equal(await p.locator('#bookName').innerText(),'月詠緋音');
  await p.locator('#bookPrev').click();
  assert.equal(await p.locator('#bookName').innerText(),'早瀬律音');
  await p.locator('#bookPrev').click();
  assert.equal(await p.locator('#bookName').innerText(),'黒瀬愛音');
  await p.locator('#bookPrev').click();
  assert.equal(await p.locator('#bookName').innerText(),'九条詩乃');
  assert.equal(await p.locator('#bookStage .motion-frame').count(),0);
  assert.deepEqual(errors,[]);
  console.log('198 distinct outfit gestures, direct links, rapid switches, reduced motion and responsive layouts passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
