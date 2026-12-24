const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true});
 try{
  const p=await b.newPage({viewport:{width:355,height:715}});
  p.setDefaultTimeout(6500);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html');
  await p.waitForFunction(()=>screen==='title'&&!storageBusy);
  const d=p.locator('#orientationGuide');
  const start=p.getByRole('button',{name:'チュートリアルを始める',exact:true});
  const button=name=>d.getByRole('button',{name,exact:true});
  const snapshot=()=>p.evaluate(()=>JSON.stringify(state));
  const prepare=async m=>{
   await p.waitForFunction(()=>!pendingCut&&!storageBusy);
   await p.evaluate(async t=>{
    await queue;
    state=fresh('青山 悠真');state.elapsed=t;
    const room=openingSchoolSlot(t)[3];
    state.location=room==='own'?schoolClass('player',t).room:room;
    tab='action';render();
   },m);
  };
  const plans=[
   [690,720,['行動','設定']],
   [1980,2040,['行動','スマホ']],
   [2040,2160,['移動']],
   [2220,2280,['学校生活','教室へ移動して参加する']],
   [2280,2340,['学校生活']]
  ];
  for(const [m,end,labels] of plans){
   await prepare(m);
   const before=await snapshot();
   await start.first().click();
   await d.waitFor();
   if(m===690){
    await button('人物').click();
    assert.match(await d.innerText(),/ヒント/);
    await button('閉じる').click();
    assert.equal(await snapshot(),before);
    await start.first().click();
   }
   for(const [i,label] of labels.entries()){
    await button(label).click();
    assert.equal(await snapshot(),before);
    await button(i===labels.length-1?'説明を終える':'次へ').click();
   }
   await p.waitForFunction(t=>state.elapsed===t&&!pendingCut,end);
   console.log('PASS',m,end);
  }
  await prepare(1980);await start.first().click();
  await button('この回をスキップ').click();
  await p.waitForFunction(()=>state.elapsed===2040&&!pendingCut);
  await p.click('#nav [data-tab=settings]');
  const before=await snapshot();
  await p.getByText('チュートリアルを見直す',{exact:true}).click();
  for(const label of plans.flatMap(x=>x[2])){
   await button(label).click();
   await d.locator('button.primary').click();
  }
  assert.equal(await snapshot(),before);
  assert.equal(await d.isVisible(),false);
  assert.deepEqual(errors,[]);
  console.log('PASS skip and replay');
 }finally{await b.close()}
})();
