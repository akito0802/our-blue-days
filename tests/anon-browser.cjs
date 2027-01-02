const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true});
 try{
  const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html#expressions/anon/39');
  await p.waitForFunction(()=>screen==='title'&&!storageBusy);
  assert(await p.locator('#newBtn').isEnabled());
  assert.equal(await p.locator('#bookIndex').innerText(),'18 / 24');
  assert.equal(await p.locator('#bookFaces [aria-pressed=true]').textContent(),'将来への希望を感じさせる微笑み');
  assert.equal(await p.locator('#bookMoves button:visible').count(),6);
  await p.evaluate(async()=>{
   const check=(v,m)=>{if(!v)throw Error(m)};
   const atlas=new Image();atlas.src=ANON.sheet;await atlas.decode();
   check(atlas.naturalWidth===800&&atlas.naturalHeight===1024,'atlas');
   const c=document.createElement('canvas');c.width=160;c.height=128;
   const ctx=c.getContext('2d'),parts=new Set(),looks=new Set();
   for(const [k,look] of ANON.looks.entries()){
    $('bookLooks').children[k].click();
    for(let g=0;g<4;g++){
     $('anonGroups').children[g].click();
     const visible=[...$('bookFaces').children].filter(el=>!el.hidden);
     check(visible.length===10,'expression group');
     for(const [j,button] of visible.entries()){
      const i=g*10+j;
      button.click();
      const sprite=$('bookStage').querySelector('.cast-image'),img=sprite.querySelector('img');
      await img.decode();
      check(img.naturalWidth===1024&&img.naturalHeight===1536&&img.src.endsWith('/anon/'+look+'.webp'),'look');
      check(sprite.dataset.face===ANON.faces[i].key&&button.textContent===ANON.faces[i].label,'expression');
      const face=sprite.querySelector('.rion-face');
      if(i){
       const css=getComputedStyle(face),x=Math.round(parseFloat(css.backgroundPositionX)/25),y=Math.round(parseFloat(css.backgroundPositionY)*7/100);
       check(css.backgroundSize==='500% 800%'&&y*5+x===i&&css.backgroundImage.includes(ANON.sheet),'coordinates');
       ctx.clearRect(0,0,160,128);ctx.drawImage(atlas,x*160,y*128,160,128,0,0,160,128);parts.add(c.toDataURL());
      }else{
       check(!face,'base');ctx.clearRect(0,0,160,128);ctx.drawImage(img,0,0,160,128);looks.add(c.toDataURL());
      }
     }
    }
   }
   check(looks.size===3&&parts.size===39,'distinct image data');
   const person=PEOPLE.find(p=>p.id==='anon'),s=introEnable(fresh('春野 透'));
   check(personAge(person,s)===15&&schoolClass('anon',480).grade===1&&PROFILES.anon.height===147,'profile');
   check(personAge(person,{elapsed:(Date.UTC(2027,6,7)-START)/60000})===16,'birthday');
   check(ANON.abilities.歌唱力===94&&ANON.traits.一途さ===100&&ANON.firstSight.信頼度===25,'settings');
   check(!introVisible(s,'anon')&&!npcHere(s,'anon')&&!exchangeContact(s,'anon')&&!Object.values(s.relations.anon.player).some(Boolean),'before encounter');
   const old=copy(s);old.version='0.45.22';old.relations.shino.player.trust=28;
   delete old.relations.anon;for(const row of Object.values(old.relations))delete row.anon;
   for(const group of [old.npcs,old.romance.people,old.complex.jealousy,old.phone.wallets,old.conversation.detail])delete group.anon;
   const restored=validate(old);
   check(restored.relations.shino.player.trust===28&&!restored.relations.anon.player.met&&restored.npcs.anon&&restored.romance.people.anon,'migration');
   const days=new Set();
   for(let d=5;d<10;d++)for(let m=960;m<1140;m+=60){
    const plan=npcPlan(person,freshNPC(person),d*DAY+m);
    if(plan.activity==='club'&&plan.location==='club')days.add(d);
   }
   check(days.size===4,'practice '+days.size);
   const n=s.npcs.anon;n.activity='club';n.location='club';s.relations.anon.player.met=true;
   check(expressionFor(person,s)==='sing','vocal');
   n.emotions.sadness=88;check(expressionFor(person,s)==='sad','tears');
   n.emotions.sadness=0;s.dialogue='ありがとう。';s.speaker=person.name;
   s.conversation.last={id:'anon',topic:'compliment',result:'positive',minute:s.elapsed,reply:s.dialogue};
   check(expressionFor(person,s)==='shy'&&gameAssets(s).includes(ANON.sheet),'conversation');
   const prev=state;
   try{
    state=s;profileId='anon';previewStage='school';previewOutfit='uniform';previewExpression='shy';
    const panel=document.createElement('div');renderPeople(panel);conversationId='anon';renderConversation(panel);
    const art=document.createElement('div');showCastArt(art,person,'scene');check(art.firstChild.dataset.face==='shy','scene');
   }finally{state=prev;profileId=null;conversationId=null}
  });
  for(const [width,height] of [[320,568],[390,844],[844,390],[1366,900]]){
   await p.setViewportSize({width,height});
   assert(await p.evaluate(()=>$('castBook').scrollWidth<=$('castBook').clientWidth+1&&[...$('bookFaces').children].every(el=>el.scrollWidth<=el.clientWidth+1)),width+' layout');
  }
  await p.locator('.anon-scenes summary').click();
  await p.waitForFunction(()=>document.querySelectorAll('.anon-scenes img').length===2&&[...document.querySelectorAll('.anon-scenes img')].every(img=>img.naturalWidth>0));
  await p.locator('#bookNext').click();
  assert.equal(await p.locator('#bookName').innerText(),'早瀬律音');
  await p.locator('#bookNext').click();
  assert.equal(await p.locator('#bookName').innerText(),'月詠緋音');
  await p.locator('#bookNext').click();
  assert.equal(await p.locator('#bookName').innerText(),'風間舞音');
  await p.locator('#bookNext').click();
  assert.equal(await p.locator('#bookName').innerText(),'天羽音夢');
  await p.locator('#bookNext').click();
  assert.equal(await p.locator('#bookName').innerText(),'皇麗奏');
  await p.locator('#bookNext').click();
  assert.equal(await p.locator('#bookName').innerText(),'花咲奏愛');
  await p.locator('#bookNext').click();
  assert.equal(await p.locator('#bookName').innerText(),'藤井海音');
  assert.equal(await p.locator('.anon-scenes').count(),0);
  assert.deepEqual(errors,[]);
  console.log('Anon: 120 combinations, scenes, expressions, club, save migration and gallery passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
