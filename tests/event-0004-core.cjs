const assert=require('node:assert/strict');
require('../data/event-0004-core.js');
const E=globalThis.OBD_EVENT0004_CORE;
assert.equal(E.openings.length,24);assert.equal(E.ends.length,15);
for(let i=0;i<24;i++){const a=E.blank();assert(E.act(a,'opening',i));if(i>=22){assert.equal(a.ending,14);continue;}assert(E.act(a,'invite',true));assert(E.act(a,'topic',{id:'school',kind:'kind'}));assert(!E.act(a,'topic',{id:'school',kind:'kind'}));while(a.status==='active')assert(E.act(a,'silence'));assert.equal(a.stats.awareness,0);assert.deepEqual(E.restore(E.snapshot(a)),a);assert.equal(a.stage,4);}
const a=E.blank();E.act(a,'opening',0);E.act(a,'invite',false);assert.equal(a.ending,14);
const b=E.blank();E.act(b,'opening',0);E.act(b,'invite',true);E.act(b,'topic',{id:'conflict',kind:'hurt'});E.act(b,'topic',{id:'repair',kind:'apology'});E.act(b,'leave');assert.equal(b.ending,13);
assert.equal(E.restore({schema:1,at:900,log:[['topic',{id:'x',kind:'kind'}]]}),null);
console.log('EVENT 0004 core smoke tests passed');