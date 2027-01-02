const assert=require('node:assert/strict');require('../data/event-0014.js');require('../data/event-0014-audio.js');const E=globalThis.OBDEvent14,A=globalThis.OBDEvent14Audio,D=E.D;
for(const [k,n] of Object.entries({actions:24,reactions:240,impressions:50,topics:100,psychology:100,endings:30,evaluation:100,memory:100})){assert.equal(D[k].length,n);assert.equal(new Set(D[k].map(x=>x.id)).size,n)}
for(let i=0;i<24;i++){const s=E.blank();assert(E.step(s,{type:'open',id:i}));if(s.stage!=='result')assert(E.step(s,{type:'finish'}));assert(s.ending);assert.deepEqual(E.replay(s.ctx,s.ops),s)}
for(let i=0;i<100;i++){const s=E.blank({availableMinutes:30});E.step(s,{type:'open',id:0});assert(E.step(s,{type:'topic',id:i,kind:'ask'}));assert(s.history.length>=4)}
const s=E.blank();E.step(s,{type:'open',id:22});assert(s.boundary);assert(E.step(s,{type:'ignore'}));assert(s.score<40);assert(!E.step(s,{type:'quiet'}));assert(!s.contact);assert.equal(s.appointment,null);
assert.equal(A.score.length,96);assert(A.seconds>=180&&A.seconds<=300);let notes=0;for(let i=0;i<576;i++)A.schedule(null,null,i,i*60/A.bpm,()=>notes++);assert(notes>576);
console.log('EVENT 0014 stage 1: 744 approved IDs, 24 openings/replays, 100 topic commands, refusal, 96-bar original score. Not full release coverage.');
