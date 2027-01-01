'use strict';
const assert=require('node:assert/strict');
require('../data/event-0013-runtime.js');
const E=globalThis.OBDEvent13Runtime;
const keys=['joy','safety','curiosity','gratitude','cooperation','shyness','neutral','surprise','busy','guard'];
const reached=new Set();
for(let a=1;a<=24;a++)for(let c=0;c<10;c++){const w=E.make({role:'staff',working:true,authorized:true,crowded:c===8,profile:{[keys[c]]:100}});assert.equal(E.step(w,{type:'open',action:a}),true);reached.add(w.state.openingReaction)}
assert.equal(reached.size,240);
const T=require('../data/event-0013-stage2-topics.json').topics;
for(const t of T){const w=E.make({role:'staff',working:false});E.step(w,{type:'open',action:1});w.state.relationship.信頼度=100;assert.equal(E.step(w,{type:'talk',id:t.id}),true,t.id);assert.equal(E.step(w,{type:'respond',kind:'listen'}),true,t.id)}
for(const [i,e] of E.endings.entries()){const score=i<5?95:i<10?80:i<15?65:i<20?45:i<25?null:10;assert.equal(E.chooseEnding({[e.rule]:true},{score}).id,e.id)}
const w=E.make({role:'customer',working:true,availableMinutes:30,playerName:'青山 悠真',playerFamily:'青山',playerGiven:'悠真'});
assert.equal(E.step(w,{type:'break'}),false);assert.equal(E.step(w,{type:'open',action:3}),true);
assert.equal(E.step(w,{type:'talk',id:'T011'}),true);assert.equal(E.step(w,{type:'respond',kind:'respect'}),true);
assert.deepEqual(E.load(E.save(w)),w);assert.equal(E.step(w,{type:'finish'}),true);
const r=E.finalize(w);assert.equal(r.memory.length,100);assert.equal(r.result.items.length,100);
assert.equal(r.memory[6].value,'青山');assert.equal(r.memory[7].value,'悠真');assert.equal(r.memory[20].value,null);assert.equal(r.memory[40].value[0],'T011');assert.ok(r.memory[41].value[0].line.includes('青山 悠真'));assert.equal(r.memory[42].value[0].speaker,'mashiro');
assert.deepEqual(E.load(E.save(w)),w);assert.equal(r.contact,false);assert.equal(r.appointment,null);
const b=E.make({role:'customer',working:true,availableMinutes:30});E.step(b,{type:'open',action:1});
for(const t of T.slice(0,8)){assert.equal(E.step(b,{type:'talk',id:t.id}),true);assert.equal(E.step(b,{type:'respond',kind:'respect'}),true)}
assert.equal(E.canBreak(b),true);assert.equal(E.step(b,{type:'break'}),true);assert.equal(b.state.working,false);assert.equal(E.step(b,{type:'break'}),false);assert.deepEqual(E.load(E.save(b)),b);
console.log('Browser bundle: 240 synthetic opening contexts, 100 isolated topics, 30 semantic ending fixtures, save replay, Q018 field mapping and earned break passed.');
