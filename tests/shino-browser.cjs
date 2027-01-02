// Serve the game at 127.0.0.1:8765, as in the event tests.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true});
 try{
  const p=await b.newPage({viewport:{width:390,height:844}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400&&r.url().includes('/characters/'))errors.push(r.url())});
  await p.goto('http://127.0.0.1:8765/index.html#uniform/shino');
  await p.waitForFunction(()=>screen==='title'&&!storageBusy);
  assert.equal(await p.locator('#newBtn').isEnabled(),true);
  assert.equal(await p.locator('#bookIndex').innerText(),'17 / 24');
  assert.equal(await p.locator('#bookLooks button:visible').count(),4);
  assert.equal(await p.locator('#bookMoves button:visible').count(),6);
  assert.equal(await p.locator('#bookFaces button:visible').count(),20);
  await p.locator('#bookZoom').click();
  const checks=await p.evaluate(async()=>{
   const check=(v,k)=>{if(!v)throw Error(k)};
   const atlas=new Image();atlas.src=SHINO.sheet;await atlas.decode();
   check(atlas.naturalWidth===800&&atlas.naturalHeight===512,'face grid');
   const cvs=document.createElement('canvas');cvs.width=224;cvs.height=245;
   const ctx=cvs.getContext('2d',{willReadFrequently:true});
   const variants=new Set();
   for(const [i,look] of SHINO.looks.entries()){
    $('bookLooks').children[i].click();
    for(let j=0;j<20;j++){
     $('bookFaces').children[j].click();
     const model=$('bookStage').querySelector('.cast-image'),img=model.querySelector('img');
     await img.decode();
     check(img.naturalWidth===1024&&img.naturalHeight===1536&&img.src.endsWith('/shino/'+look+'.webp'),look);
     check(model.dataset.face===SHINO.faces[j].key&&model.dataset.look===look,'selected sprite');
     check($('bookFaces').children[j].getAttribute('aria-pressed')==='true','button');
     const part=model.querySelector('.rion-face');
     ctx.clearRect(0,0,224,245);ctx.drawImage(img,-404,-18);
     if(j){
      const css=getComputedStyle(part);
      check(css.backgroundImage.includes(SHINO.sheet)&&css.backgroundSize==='500% 400%','atlas');
      const x=Math.round(parseFloat(css.backgroundPositionX)/25),y=Math.round(parseFloat(css.backgroundPositionY)*3/100);
      check(y*5+x===j,'face coordinates');
      ctx.drawImage(atlas,x*160,y*128,160,128,32,104,160,128);
     }else check(!part,'base art');
     variants.add(cvs.toDataURL());
    }
   }
   const person=PEOPLE.find(x=>x.id==='shino'),s=introEnable(fresh('春野 透'));
   check(schoolClass('shino',480).grade===2&&personAge(person,s)===16,'grade and age');
   check(personAge(person,{elapsed:(Date.UTC(2027,9,15)-START)/60000})===17,'birthday');
   check(!introVisible(s,'shino')&&!npcHere(s,'shino')&&!s.relations.shino.player.love&&!exchangeContact(s,'shino'),'unmet');
   check(!FIRST_ENCOUNTER_BY_PERSON.shino&&!s.phone.contacts.includes('shino'),'no premature first meeting');
   check(Object.keys(SHINO.abilities).length===80&&SHINO.abilities.茶道技術===98&&SHINO.abilities.箏演奏===94,'skills');
   check(SHINO.address('','',false)==='あなた'&&SHINO.address('春野','透',false)==='春野さん'&&SHINO.address('春野','透',true)==='透さん','address');
   check(PROFILES.shino.committee==='文化'&&PROFILES.shino.clubRole==='部長','tea club');
   const old=copy(s);old.version='0.45.20';old.relations.amane.player.trust=23;
   delete old.relations.shino;for(const row of Object.values(old.relations))delete row.shino;
   for(const group of [old.npcs,old.romance.people,old.complex.jealousy,old.phone.wallets,old.conversation.detail])delete group.shino;
   const restored=validate(old);
   check(restored.relations.amane.player.trust===23&&!restored.relations.shino.player.met&&restored.npcs.shino&&restored.romance.people.shino,'migration');
   const early=copy(restored);
   for(const id of ['shino','rion']){
    delete early.relations[id];for(const row of Object.values(early.relations))delete row[id];
    delete early.npcs[id];
   }
   const up=validate(early);
   check(up.relations.rion.shino.love===0&&up.relations.shino.rion.trust===0&&up.relations.amane.player.trust===23,'15 to 17');
   const broken=copy(restored);delete broken.relations.amane.player;let rejected=false;
   try{validate(broken)}catch{rejected=true}check(rejected,'reject malformed records');
   const n=s.npcs.shino;n.activity='club';n.location='homeec';
   check(illustratedLook(person,s)==='uniform','winter');
   s.elapsed=(Date.UTC(2027,6,1)-START)/60000+960;
   check(illustratedLook(person,s)==='summer','summer');
   n.location='park';check(illustratedLook(person,s)==='casual','casual');
   s.relations.shino.player.met=true;n.emotions.anger=80;
   check(expressionFor(person,s)==='angry','emotion');
   n.emotions.anger=0;s.dialogue='ありがとうございます。';s.speaker=person.name;
   s.conversation.last={id:'shino',topic:'compliment',result:'positive',minute:s.elapsed,reply:s.dialogue};
   check(expressionFor(person,s)==='shy'&&gameAssets(s).includes(SHINO.sheet),'dialogue');
   const days=[];
   for(let d=5;d<10;d++)for(let m=960;m<1140;m+=60){
    const plan=npcPlan(person,freshNPC(person),d*DAY+m);
    if(plan.activity==='club'&&plan.location==='homeec')days.push(d);
   }
   check(new Set(days).size===3,'three tea practices');
   const previous=state;
   try{
    state=s;profileId='shino';previewStage='school';previewOutfit='casual';previewExpression='shy';
    const panel=document.createElement('div');renderPeople(panel);
    check(panel.querySelector('.profile-portrait .cast-image')?.dataset.look==='casual','profile');
    conversationId='shino';panel.replaceChildren();renderConversation(panel);
    const art=document.createElement('div');showCastArt(art,person,'scene');
    check(art.firstChild.dataset.face==='shy','scene');
   }finally{state=previous;profileId=null;conversationId=null}
   return variants.size;
  });
  assert.equal(checks,60);
  await p.locator('#bookNext').click();
  assert.equal(await p.locator('#bookName').innerText(),'黒瀬愛音');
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
  assert.equal(await p.locator('#bookFaces button:visible').count(),5);
  assert.equal(await p.locator('#bookLooks button:visible').count(),4);
  assert.equal(await p.locator('#bookMoves button:visible').count(),6);
  await p.locator('#bookLooks button').last().click();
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
  assert.equal(await p.locator('#bookLooks button:visible').count(),3);
  await p.locator('#bookPrev').click();
  await p.locator('#bookLooks button').last().click();
  await p.locator('#bookPrev').click();
  assert.equal(await p.locator('#bookStage .cast-image').getAttribute('data-look'),'adult');
  for(const [width,height] of [[320,568],[390,844],[844,390],[1366,900]]){
   await p.setViewportSize({width,height});
   assert(await p.evaluate(()=>$('castBook').scrollWidth<=$('castBook').clientWidth+1&&
    [...$('bookFaces').children].every(el=>el.scrollWidth<=el.clientWidth+1)),width+' layout');
  }
  assert.deepEqual(errors,[]);
  console.log('Shino: 60 combinations, 4 viewports, cast navigation, saves, story gating and dialogue checks passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
