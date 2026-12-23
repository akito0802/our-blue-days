const assert=require('node:assert/strict');
require('../data/event-0004-approved.js');require('../data/event-0004-content.js');require('../data/event-0004-core.js');const E=globalThis.OBD_EVENT0004_CORE;
assert.equal(E.openings.length,24);assert.equal(E.ends.length,15);assert.equal(E.catalog.filter(x=>!x.special).length,60);assert.equal(E.catalog.filter(x=>x.special).length,40);
for(let i=0;i<24;i++){const a=E.blank();assert(E.act(a,'opening',i));if(i<22&&i!==20){assert(E.act(a,'invite',true));const t=E.available(a)[0];assert(E.act(a,'topic',t));assert(!E.act(a,'topic',t));assert(!E.act(a,'topic',{id:'fake',kind:'kind'}));while(a.status==='active')assert(E.act(a,'silence'));assert.equal(a.stage,4);}assert.equal(a.stats.awareness,0);assert.deepEqual(E.restore(E.snapshot(a)),a);}
const a=E.blank();E.act(a,'opening',0);E.act(a,'invite',false);assert.equal(a.ending,14);
const b=E.blank();E.act(b,'opening',0);E.act(b,'invite',true);E.act(b,'topic',E.catalog[0]);assert(!E.available(b).some(t=>t.kind==='apology'));assert(E.act(b,'topic',E.available(b).find(t=>t.kind==='hurt')));assert(E.act(b,'topic',E.available(b).find(t=>t.kind==='apology')));E.act(b,'leave');assert.equal(b.ending,13);
assert.equal(E.restore({schema:1,at:900,log:[['topic',{id:'x',kind:'kind'}]]}),null);
console.log('EVENT 0004 core smoke tests passed');
const witnesses=[[0,["t6","t9"]],[2,["t37","t31","t58","t39"],"leave"],[14,["t54","t6","t29"]],[10,["t16","t12"]],[0,["t8","t37","t47"]],[14,["t44","t5"]],[6,["t44","t5"]],[7,["t44","t5"]],[7,["t44","t5","t54"]],[16,[]],[1,["t13"],"leave"],[7,["t6","t92"]],[7,["t6","t86","t93"]],[13,["t18","t92","t91"]],[23,[]]];
for(let i=0;i<witnesses.length;i++){const [o,ids,end]=witnesses[i],a=E.blank();assert(E.act(a,'opening',o));if(a.status==='active'){assert(E.act(a,'invite',true));for(const id of ids)assert(E.act(a,'topic',E.catalog.find(t=>t.id===id)));if(end)assert(E.act(a,end));while(a.status==='active')assert(E.act(a,'silence'));}assert.equal(a.ending,i);assert.deepEqual(E.restore(E.snapshot(a)),a);}
console.log('15 ending witnesses passed');
