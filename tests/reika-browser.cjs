const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true});
 try{
  const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html#expressions/reika/39');
  await p.waitForFunction(()=>screen==='title'&&!storageBusy);
  assert(await p.locator('#newBtn').isEnabled());
  assert.equal(await p.locator('#bookIndex').innerText(),'23 / 24');
  assert.equal(await p.locator('#bookFaces [aria-pressed=true]').textContent(),'理解された喜びによる涙');
  assert.equal(await p.locator('#bookMoves button:visible').count(),6);
  await p.evaluate(async()=>{
   const check=(v,m)=>{if(!v)throw Error(m)};
   const atlas=new Image();atlas.src=REIKA.sheet;await atlas.decode();
   check(atlas.naturalWidth===800&&atlas.naturalHeight===1024,'atlas');
   const c=document.createElement('canvas');c.width=160;c.height=128;
   const ctx=c.getContext('2d'),parts=new Set(),looks=new Set();
   for(const [k,look] of REIKA.looks.entries()){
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
      check(img.naturalWidth===1024&&img.naturalHeight===1536&&img.src.endsWith('/reika/'+look+'.webp'),'look');
      check(sprite.dataset.face===REIKA.faces[i].key&&button.textContent===REIKA.faces[i].label,'expression');
      if(REIKA.quotes[sprite.dataset.face])check($('bookBio').textContent===REIKA.quotes[sprite.dataset.face],'quote');
      const face=sprite.querySelector('.rion-face');
      if(i){
       const css=getComputedStyle(face),x=Math.round(parseFloat(css.backgroundPositionX)/25),y=Math.round(parseFloat(css.backgroundPositionY)*7/100);
       check(css.backgroundSize==='500% 800%'&&y*5+x===i&&css.backgroundImage.includes(REIKA.sheet),'coordinates');
       ctx.clearRect(0,0,160,128);ctx.drawImage(atlas,x*160,y*128,160,128,0,0,160,128);parts.add(c.toDataURL());
      }else{
       check(!face,'base');ctx.clearRect(0,0,160,128);ctx.drawImage(img,0,0,160,128);looks.add(c.toDataURL());
      }
     }
    }
   }
   check(looks.size===4&&parts.size===39,'distinct image data');
   const person=PEOPLE.find(p=>p.id==='reika'),s=introEnable(fresh('春野 透'));
   check(personAge(person,s)===16&&schoolClass('reika',480).grade===2&&PROFILES.reika.height===167,'profile');
   check(personAge(person,{elapsed:(Date.UTC(2027,9,10)-START)/60000})===17,'birthday');
   check(REIKA.abilities.ヴァイオリン演奏能力===97&&REIKA.abilities.合奏統率力===93&&Object.keys(REIKA.initialFeelings).length===20&&!Object.values(REIKA.initialFeelings).some(Boolean)&&PROFILES.reika.committee==='文化','settings');
   check(person.club==='クラシック音楽部'&&s.npcs.reika.emotions.loneliness===12&&PROFILES.reika.firstPerson==='わたくし','character data');
   check(!introVisible(s,'reika')&&!npcHere(s,'reika')&&!exchangeContact(s,'reika')&&!Object.values(s.relations.reika.player).some(Boolean),'before encounter');
   check(adultStats('reika')==='169 cm'&&!adultDetails('reika').textContent.includes('undefined'),'confirmed adult height only');
   check(new Set(REIKA.faces.map(f=>f.label)).size===40&&!REIKA.faces.some(f=>f.label==='undefined'),'unique labels');
   const old=copy(s);old.version='0.45.31';old.relations.shino.player.trust=28;
   delete old.relations.reika;for(const row of Object.values(old.relations))delete row.reika;
   for(const group of [old.npcs,old.romance.people,old.complex.jealousy,old.phone.wallets,old.conversation.detail])delete group.reika;
   const restored=validate(old);
   check(restored.relations.shino.player.trust===28&&!restored.relations.reika.player.met&&restored.npcs.reika&&restored.romance.people.reika,'migration');
   const days=new Set();
   for(let d=5;d<=11;d++)for(let m=600;m<1140;m+=30){
    const npc=freshNPC(person);
    setNPCPlan(person,npc,d*DAY+m);
    if(npc.activity==='club'&&npc.location==='musicroom')days.add(d);
   }
   check([...days].join(',')==='5,7,8,10','classical days '+[...days]);
   for(const [d,m,key] of [[6,960,'cultureDuty'],[6,1020,'violinPractice'],[9,1020,'violinPractice'],[11,600,'rest']]){
    const npc=freshNPC(person);setNPCPlan(person,npc,d*DAY+m);
    check(npc.activity===key,'schedule '+key+' got '+npc.activity);
   }
   const n=s.npcs.reika;n.activity='club';n.location='musicroom';s.relations.reika.player.met=true;
   check(illustratedLook(person,s)==='uniform','school rehearsal');
   check(expressionFor(person,s)==='focus','classical');
   n.emotions.sadness=88;check(expressionFor(person,s)==='sad','tears');
   n.emotions.sadness=0;s.dialogue='ありがとう。';s.speaker=person.name;
   s.conversation.last={id:'reika',topic:'compliment',result:'positive',minute:s.elapsed,reply:s.dialogue};
   check(expressionFor(person,s)==='shy'&&gameAssets(s).includes(REIKA.sheet),'conversation');
   const prev=state;
   try{
    state=s;profileId='reika';previewStage='school';previewOutfit='uniform';previewExpression='shy';
    const panel=document.createElement('div');renderPeople(panel);conversationId='reika';renderConversation(panel);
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
  assert.equal(await p.locator('#bookName').innerText(),'花咲奏愛');
  await p.locator('#bookNext').click();
  assert.equal(await p.locator('#bookName').innerText(),'藤井海音');
  assert.equal(await p.locator('.anon-scenes').count(),0);
  assert.equal(await p.locator('#bookLooks button').last().textContent(),'大人');
  await p.goto('http://127.0.0.1:8765/index.html?direct#concert/reika');
  assert.equal(await p.locator('#bookLooks [aria-pressed=true]').textContent(),'演奏会');
  assert.deepEqual(errors,[]);
  console.log('Reika: 160 combinations, scenes, expressions, club, save migration and gallery passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
