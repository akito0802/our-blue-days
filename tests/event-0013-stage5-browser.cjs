'use strict';
const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const engine=process.env.E13_BROWSER==='webkit'?webkit:chromium;
(async()=>{
 const browser=await engine.launch({headless:true});
 try{
  for(const width of [320,390,768]){
   const page=await browser.newPage({viewport:{width,height:844},deviceScaleFactor:1});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:8765/event-0013-preview.html');
   await page.waitForFunction(()=>document.querySelector('#ending').options.length===31);
   assert.equal(await page.locator('.e13-shell').getAttribute('data-phase'),'title');
   await page.getByRole('button',{name:'イベントを開始'}).click();
   assert.equal(await page.locator('.e13-shell').getAttribute('data-phase'),'dialogue');
   const bounds=await page.evaluate(()=>{const a=document.querySelector('.e13-player-line').getBoundingClientRect(),b=document.querySelector('.e13-line').getBoundingClientRect();return {separate:a.bottom<=b.top,overflow:document.documentElement.scrollWidth>innerWidth}});
   assert.ok(bounds.separate&&!bounds.overflow);
   for(let i=1;i<=30;i++){const id='ED'+String(i).padStart(2,'0');await page.locator('#ending').selectOption(id);assert.ok((await page.locator('.e13-kicker').textContent()).startsWith(id));assert.equal(await page.locator('.e13-rank').textContent(),'総合評価：保留');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}
   await page.locator('#working').uncheck();
   await page.waitForFunction(()=>{const imgs=[...document.querySelectorAll('.e13-scene img')];return imgs.length===2&&imgs.every(i=>i.complete&&i.naturalWidth>0)});
   assert.equal(await page.locator('[data-asset-error=true]').count(),0);
   await page.getByRole('button',{name:'BGM再生'}).click();
   await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('再生中'),{},{timeout:10000});
   await page.locator('#volume').evaluate(el=>{el.value='20';el.dispatchEvent(new Event('input',{bubbles:true}));});await page.locator('#enabled').uncheck();await page.locator('#enabled').check();
   await page.getByRole('button',{name:'終了する'}).click();
   assert.equal(await page.locator('#music').textContent(),'BGM再生');assert.equal(await page.locator('.e13-shell').getAttribute('data-phase'),'title');
   assert.deepEqual(errors,[]);await page.close();
  }
 }finally{await browser.close()}
 console.log('Stage5 preview: 3 viewport widths, 30 ending screens, separate speaker panels, asset loading and audio controls.');
})().catch(e=>{console.error(e);process.exitCode=1});
