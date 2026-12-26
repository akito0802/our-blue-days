const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const url='http://127.0.0.1:8765/index.html';
  const people=[['rion','銀城璃音',2031,2,14,170,55,86,63,89,'D'],['shino','九条詩乃',2030,10,15,166,54,88,64,90,'E'],['anon','黒瀬愛音',2031,7,7,150,45,80,59,83,'F']];
  for(const row of people){
   const [id,name]=row;
   await page.goto(url+'?view='+id+'#adult/'+id);
   await page.waitForSelector('#adultData[open]',{timeout:5000});
   assert.equal(await page.locator('#ageName').innerText(),name);
   assert.equal(await page.locator('#castBook[open]').count(),0);
   assert.equal(await page.locator('#adultData dl span').count(),id==='anon'?4:0);
   for(const [width,height] of [[320,568],[390,844],[844,390],[1366,900]]){
    await page.setViewportSize({width,height});
    assert(await page.evaluate(()=>$('adultData').scrollWidth<=$('adultData').clientWidth+1));
   }
   await page.locator('.age-nav button').last().click();
   assert.equal(await page.locator('#ageName').innerText(),'黒瀬愛音');
   await page.keyboard.press('Escape');
   const out=await page.evaluate(([id,name,y,m,d])=>{
    const person=PEOPLE.find(p=>p.id===id),a=AT_TWENTY[id],s=introEnable(fresh('春野 透'));
    const prev=[state,screen,profileId],result=[];
    try{
     state=s;screen='game';profileId=id;
     s.elapsed=(Date.UTC(y,m-1,d)-START)/60000;
     if(canReadAdult(id))throw Error('premature encounter');
     s.relations[id].player.met=true;
     for(const age of [-1,0,366*1440]){
      s.elapsed=(Date.UTC(y,m-1,d)-START)/60000+age;
      const panel=node('div');renderPeople(panel);
      const body=panel.querySelector('.age-body');
      result.push([personAge(person,s),canReadAdult(id),!!body,body?.querySelectorAll('dl span').length||0]);
     }
     return [[a.height,a.weight,a.bust,a.waist,a.hip,a.cup],result];
    }finally{[state,screen,profileId]=prev}
   },row);
   const n=id==='anon'?4:0;
   assert.deepEqual(out,[row.slice(5),[[19,false,false,0],[20,true,true,n],[21,true,true,n]]]);
  }
  await page.goto(url+'?gallery#uniform/rion');
  await page.locator('#ageOpen').click({timeout:4000});
  assert.equal(await page.locator('#ageName').innerText(),'銀城璃音');
  await page.locator('#adultData header button').click();
  assert.equal(await page.locator('#bookName').innerText(),'銀城璃音');
  await page.goto(url+'?legacy#adult/amane');
  assert.equal(await page.locator('#bookStage .cast-image').getAttribute('data-look'),'adult');
  assert.deepEqual(errors,[]);
  console.log('Adult Rev 0.2: 3 profiles, provisional fields, birthdays, visibility, legacy art and responsive layout passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
