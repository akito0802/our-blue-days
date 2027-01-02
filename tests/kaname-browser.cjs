const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true});
 try{
  const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html#expressions/kaname/39');
  await p.waitForFunction(()=>screen==='title'&&!storageBusy);
  assert(await p.locator('#newBtn').isEnabled());
  assert.equal(await p.locator('#bookIndex').innerText(),'24 / 24');
  assert.equal(await p.locator('#bookFaces [aria-pressed=true]').textContent(),'本心を受け入れられた喜びの涙');
  assert.equal(await p.locator('#bookMoves button:visible').count(),6);
  await p.evaluate(async()=>{
   const check=(v,m)=>{if(!v)throw Error(m)};
   const atlas=new Image();atlas.src=KANAME.sheet;await atlas.decode();
   check(atlas.naturalWidth===800&&atlas.naturalHeight===1024,'atlas');
   const c=document.createElement('canvas');c.width=160;c.height=128;
   const ctx=c.getContext('2d'),parts=new Set(),looks=new Set();
   for(const [k,look] of KANAME.looks.entries()){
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
      check(img.naturalWidth===1024&&img.naturalHeight===1536&&img.src.endsWith('/kaname/'+look+'.webp'),'look');
      check(sprite.dataset.face===KANAME.faces[i].key&&button.textContent===KANAME.faces[i].label,'expression');
      if(KANAME.quotes[sprite.dataset.face])check($('bookBio').textContent===KANAME.quotes[sprite.dataset.face],'quote');
      const face=sprite.querySelector('.rion-face');
      if(i){
       const css=getComputedStyle(face),x=Math.round(parseFloat(css.backgroundPositionX)/25),y=Math.round(parseFloat(css.backgroundPositionY)*7/100);
       check(css.backgroundSize==='500% 800%'&&y*5+x===i&&css.backgroundImage.includes(KANAME.sheet),'coordinates');
       ctx.clearRect(0,0,160,128);ctx.drawImage(atlas,x*160,y*128,160,128,0,0,160,128);parts.add(c.toDataURL());
      }else{
       check(!face,'base');ctx.clearRect(0,0,160,128);ctx.drawImage(img,0,0,160,128);looks.add(c.toDataURL());
      }
     }
    }
   }
   check(looks.size===4&&parts.size===39,'distinct image data');
   const person=PEOPLE.find(p=>p.id==='kaname'),s=introEnable(fresh('春野 透'));
   check(personAge(person,s)===15&&schoolClass('kaname',480).grade===1&&PROFILES.kaname.height===151,'profile');
   check(personAge(person,{elapsed:(Date.UTC(2028,2,3)-START)/60000})===16,'birthday');
   check(KANAME.abilities.演技力===96&&KANAME.abilities.ミュージカル歌唱力===94&&Object.keys(KANAME.initialFeelings).length===20&&!Object.values(KANAME.initialFeelings).some(Boolean)&&PROFILES.kaname.committee==='放送','settings');
   check(person.club==='演劇部'&&s.npcs.kaname.emotions.loneliness===22&&PROFILES.kaname.firstPerson==='私','character data');
   check(['ピアノ','ギター','ベース','ドラム','その他楽器'].every(k=>KANAME.abilities[k+'演奏能力']===0),'no previous instrument experience');
   check(Object.keys(KANAME.quotes).length===20,'dialogue');
   check(!introVisible(s,'kaname')&&!npcHere(s,'kaname')&&!exchangeContact(s,'kaname')&&!Object.values(s.relations.kaname.player).some(Boolean),'before encounter');
   check(adultStats('kaname')==='153 cm'&&!adultDetails('kaname').textContent.includes('undefined'),'confirmed adult height only');
   check(new Set(KANAME.faces.map(f=>f.label)).size===40&&!KANAME.faces.some(f=>f.label==='undefined'),'unique labels');
   const old=copy(s);old.version='0.45.32';old.relations.shino.player.trust=28;
   delete old.relations.kaname;for(const row of Object.values(old.relations))delete row.kaname;
   for(const group of [old.npcs,old.romance.people,old.complex.jealousy,old.phone.wallets,old.conversation.detail])delete group.kaname;
   const restored=validate(old);
   check(restored.relations.shino.player.trust===28&&!restored.relations.kaname.player.met&&restored.npcs.kaname&&restored.romance.people.kaname,'migration');
   const days=new Set();
   for(let d=5;d<=11;d++)for(let m=600;m<1140;m+=30){
    const npc=freshNPC(person);
    setNPCPlan(person,npc,d*DAY+m);
    if(npc.activity==='club'&&npc.location==='dramaroom')days.add(d);
   }
   check([...days].join(',')==='5,7,8,10','drama days '+[...days]);
   for(const [d,m,key] of [[6,960,'broadcastDuty'],[6,1020,'dramaPractice'],[9,1020,'dramaPractice'],[11,600,'rest']]){
    const npc=freshNPC(person);setNPCPlan(person,npc,d*DAY+m);
    check(npc.activity===key&&(key!=='broadcastDuty'||npc.location==='broadcast'),'schedule '+key+' got '+npc.activity);
   }
   const n=s.npcs.kaname;n.activity='club';n.location='dramaroom';s.relations.kaname.player.met=true;
   check(illustratedLook(person,s)==='uniform','school rehearsal');
   check(expressionFor(person,s)==='focus','drama');
   n.emotions.sadness=88;check(expressionFor(person,s)==='sad','tears');
   n.emotions.sadness=0;s.dialogue='ありがとう。';s.speaker=person.name;
   s.conversation.last={id:'kaname',topic:'compliment',result:'positive',minute:s.elapsed,reply:s.dialogue};
   check(expressionFor(person,s)==='shy'&&gameAssets(s).includes(KANAME.sheet),'conversation');
   const prev=state;
   try{
    state=s;profileId='kaname';previewStage='school';previewOutfit='uniform';previewExpression='shy';
    const panel=document.createElement('div');renderPeople(panel);conversationId='kaname';renderConversation(panel);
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
  assert.equal(await p.locator('#bookName').innerText(),'藤井海音');
  assert.equal(await p.locator('.anon-scenes').count(),0);
  assert.equal(await p.locator('#bookLooks button').last().textContent(),'大人');
  await p.goto('http://127.0.0.1:8765/index.html?direct#stage/kaname');
  assert.equal(await p.locator('#bookLooks [aria-pressed=true]').textContent(),'舞台衣装');
  assert.deepEqual(errors,[]);
  console.log('Kaname: 160 combinations, scenes, expressions, club, save migration and gallery passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
