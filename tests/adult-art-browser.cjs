const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const url='http://127.0.0.1:8765/index.html';
  for(const [id,amount] of [['rion',20],['shino',20],['anon',40]]){
   await p.goto(url+'?adult='+id+'#adult-art/'+id+'/'+(amount-1));
   await p.waitForSelector('#bookStage [data-look=adult]',{timeout:5000});
   assert.match(await p.locator('#bookInfo').innerText(),/20歳/);
   assert.equal(await p.locator('#bookFaces [aria-pressed=true]').textContent(),await p.evaluate(id=>faceChoices(id).at(-1).label,id));
   await p.evaluate(async([id,count])=>{
    const check=(value,msg)=>{if(!value)throw Error(msg)};
    const person=PEOPLE.find(x=>x.id===id),data=PROFILES[id];
    const faces=new Set();
    for(let j=0;j<count;j++){
     if(id==='anon'&&j%10===0)$('anonGroups').children[j/10].click();
     const btn=$('bookFaces').children[j];check(!btn.hidden,'face hidden');btn.click();
     const sprite=$('bookStage').querySelector('.cast-image'),img=sprite.querySelector('img');
     await img.decode();check(img.src.endsWith('/'+id+'/adult.webp?v=0.45.26')&&img.naturalWidth===1024&&img.naturalHeight===1536,'asset');
     const layer=sprite.querySelector('.rion-face');
     check(!!layer===(j>0),'neutral expression');
     faces.add(layer?getComputedStyle(layer).backgroundPosition:'base');
    }
    check(faces.size===count,'face map');
    const s=introEnable(fresh('青空 透')),previous=[state,screen,profileId,previewStage,previewOutfit];
    try{
     state=s;screen='game';profileId=id;s.relations[id].player.met=true;
     s.elapsed=(Date.UTC(data.birthYear+20,data.month-1,data.day)-START)/60000-1;
     check(illustratedLook(person,s)!=='adult'&&!availableLooks(id).includes('adult'),'age 19');
     s.elapsed++;s.speaker=person.name;
     check(illustratedLook(person,s)==='adult'&&availableLooks(id).includes('adult'),'birthday');
     check(gameAssets(s).includes('assets/characters/'+id+'/adult.webp?v=0.45.26'),'preload');
     for(const mode of ['profile','scene','list']){
      const art=node('div');showCastArt(art,person,mode);
      check(art.querySelector('.cast-image')?.dataset.look==='adult',mode);
     }
     const card=node('div');previewOutfit=previewStage='adult';renderPeople(card);
     check(card.querySelector('.profile-controls option[value=adult]')&&card.querySelector('.age-body'),'profile options');
    }finally{[state,screen,profileId,previewStage,previewOutfit]=previous}
   },[id,amount]);
   await p.locator('#bookLooks button').first().click();
   await p.locator('#ageOpen').click();
   await p.locator('#adultData .primary').click();
   assert.equal(await p.locator('#bookStage .cast-image').getAttribute('data-look'),'adult');
   for(const [width,height] of [[320,568],[390,844],[844,390],[1366,900]]){
    await p.setViewportSize({width,height});
    assert(await p.evaluate(()=>$('castBook').scrollWidth<=$('castBook').clientWidth+1&&[...$('bookLooks').children].every(el=>el.scrollWidth<=el.clientWidth+1)));
   }
  }
  assert.deepEqual(errors,[]);console.log('Adult art: 80 face selections, birthdays, four viewports and profile links passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
