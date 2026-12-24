const { chromium }=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const page=await browser.newPage({hasTouch:true});
  page.setDefaultTimeout(5000);
  await page.goto('http://127.0.0.1:8765/index.html');
  await page.waitForFunction(()=>screen==='title'&&!storageBusy);
  await page.click('#newBtn');await page.fill('#familyInput','青山');await page.fill('#nameInput','悠真');
  await page.click('#startBtn');
  await page.waitForFunction(()=>proActive()&&!storageBusy);
  await page.evaluate(()=>{
   proType=false;
   state.prologue.status='completed';
   state.prologue.handoff='pending-event-0001';
   state.elapsed=480;
   state.location='classroom';
   render();
  });
  await page.getByRole('button',{name:'イベントを始める'}).tap();
  const categories=page.locator('#panel .e1-category');
  for(const [width,height] of [[355,715],[320,568],[390,844],[844,390],[1366,820]]){
   await page.setViewportSize({width,height});
   let total=0;
   for(const group of await categories.all()){
    const header=group.locator('summary');
    await header.tap();
    assert.equal(await page.locator('.e1-category:visible').count(),1);
    const buttons=group.locator('button.choice');
    for(const button of await buttons.all()){
     await button.scrollIntoViewIfNeeded();
     assert(await button.evaluate(b=>{
      const r=b.getBoundingClientRect();
      return r.height>=44 && b.scrollWidth<=b.clientWidth &&
       [5,r.height/2,r.height-5].every(y=>b.contains(document.elementFromPoint(r.x+r.width/2,r.y+y)));
     }),width+' '+await button.innerText());
     total++;
    }
    await header.tap();
    assert.equal(await page.locator('.e1-category:visible').count(),5);
   }
   assert.equal(total,24);
   console.log(width,height,total);
  }
  await page.setViewportSize({width:355,height:715});
  await categories.first().locator('summary').tap();
  await categories.first().locator('button.choice').last().tap();
  await page.waitForFunction(()=>state.event0001.phase!=='opening');
  const reply=page.locator('#dialogue');
  assert.equal(await page.innerText('#speaker'),'青山 悠真');
  assert.equal(await page.locator('.shore-reply').count(),0);
  await reply.waitFor();
  assert(await reply.evaluate(r=>parseFloat(getComputedStyle(r).fontSize)>=18));
  await page.locator('#panel button.primary').tap();
 }finally{await browser.close()}
})();
