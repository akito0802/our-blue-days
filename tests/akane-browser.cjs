const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true});
 try{
  const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html#expressions/akane/39');
  await p.waitForFunction(()=>screen==='title'&&!storageBusy);
  assert(await p.locator('#newBtn').isEnabled());
  assert.equal(await p.locator('#bookIndex').innerText(),'20 / 24');
  assert.equal(await p.locator('#bookFaces [aria-pressed=true]').textContent(),'安心や感動による涙');
  assert.equal(await p.locator('#bookMoves button:visible').count(),6);
  await p.evaluate(async()=>{
   const check=(v,m)=>{if(!v)throw Error(m)};
   const atlas=new Image();atlas.src=AKANE.sheet;await atlas.decode();
   check(atlas.naturalWidth===800&&atlas.naturalHeight===1024,'atlas');
   const c=document.createElement('canvas');c.width=160;c.height=128;
   const ctx=c.getContext('2d'),parts=new Set(),looks=new Set();
   for(const [k,look] of AKANE.looks.entries()){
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
      check(img.naturalWidth===1024&&img.naturalHeight===1536&&img.src.endsWith('/akane/'+look+'.webp'),'look');
      check(sprite.dataset.face===AKANE.faces[i].key&&button.textContent===AKANE.faces[i].label,'expression');
      const face=sprite.querySelector('.rion-face');
      if(i){
       const css=getComputedStyle(face),x=Math.round(parseFloat(css.backgroundPositionX)/25),y=Math.round(parseFloat(css.backgroundPositionY)*7/100);
       check(css.backgroundSize==='500% 800%'&&y*5+x===i&&css.backgroundImage.includes(AKANE.sheet),'coordinates');
       ctx.clearRect(0,0,160,128);ctx.drawImage(atlas,x*160,y*128,160,128,0,0,160,128);parts.add(c.toDataURL());
      }else{
       check(!face,'base');ctx.clearRect(0,0,160,128);ctx.drawImage(img,0,0,160,128);looks.add(c.toDataURL());
      }
     }
    }
   }
   check(looks.size===3&&parts.size===39,'distinct image data');
   const person=PEOPLE.find(p=>p.id==='akane'),s=introEnable(fresh('春野 透'));
   check(personAge(person,s)===15&&schoolClass('akane',480).grade===1&&PROFILES.akane.height===163,'profile');
   check(personAge(person,{elapsed:(Date.UTC(2028,0,1)-START)/60000})===16,'birthday');
   check(AKANE.abilities.篠笛演奏能力===87&&AKANE.abilities.写真撮影===92&&Object.keys(AKANE.initialFeelings).length===20&&!Object.values(AKANE.initialFeelings).some(Boolean)&&PROFILES.akane.committee==='図書','settings');
   check(!introVisible(s,'akane')&&!npcHere(s,'akane')&&!exchangeContact(s,'akane')&&!Object.values(s.relations.akane.player).some(Boolean),'before encounter');
   check(adultStats('akane')==='165 cm'&&!adultDetails('akane').textContent.includes('undefined'),'confirmed adult height only');
   check(new Set(AKANE.faces.map(f=>f.label)).size===40&&!AKANE.faces.some(f=>f.label==='undefined'),'unique labels');
   const old=copy(s);old.version='0.45.28';old.relations.shino.player.trust=28;
   delete old.relations.akane;for(const row of Object.values(old.relations))delete row.akane;
   for(const group of [old.npcs,old.romance.people,old.complex.jealousy,old.phone.wallets,old.conversation.detail])delete group.akane;
   const restored=validate(old);
   check(restored.relations.shino.player.trust===28&&!restored.relations.akane.player.met&&restored.npcs.akane&&restored.romance.people.akane,'migration');
   const days=new Set();
   for(let d=5;d<10;d++)for(let m=960;m<1140;m+=60){
    const plan=npcPlan(person,freshNPC(person),d*DAY+m);
    if(plan.activity==='club'&&plan.location==='photo_room')days.add(d);
   }
   check([...days].join(',')==='5,7,9','photo days '+[...days]);
   for(const [day,activity,place] of [[6,'librarian','library'],[8,'shinobue','musicroom']]){
    const npc=freshNPC(person);
    let found=false;
    for(let m=960;m<1140;m+=30){
     setNPCPlan(person,npc,day*DAY+m);
     if(npc.activity===activity&&npc.location===place)found=true;
    }
    check(found,'schedule '+activity);
   }
   const n=s.npcs.akane;n.activity='club';n.location='photo_room';s.relations.akane.player.met=true;
   check(expressionFor(person,s)==='confident','photography');
   n.emotions.sadness=88;check(expressionFor(person,s)==='sad','tears');
   n.emotions.sadness=0;s.dialogue='ありがとう。';s.speaker=person.name;
   s.conversation.last={id:'akane',topic:'compliment',result:'positive',minute:s.elapsed,reply:s.dialogue};
   check(expressionFor(person,s)==='shy'&&gameAssets(s).includes(AKANE.sheet),'conversation');
   const prev=state;
   try{
    state=s;profileId='akane';previewStage='school';previewOutfit='uniform';previewExpression='shy';
    const panel=document.createElement('div');renderPeople(panel);conversationId='akane';renderConversation(panel);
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
  console.log('Akane: 120 combinations, scenes, expressions, club, save migration and gallery passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
