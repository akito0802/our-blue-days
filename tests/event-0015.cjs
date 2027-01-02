require('../data/event-0015-approved.js');require('../data/event-0015.js');require('../data/event-0015-audio.js');
const assert=require('node:assert/strict'),E=globalThis.OBDEvent15,A=globalThis.OBDEvent15Audio,D=E.D;
assert.deepEqual(D,require('../data/event-0015-approved.json'));
for(const [k,n] of Object.entries({actions:24,reactions:240,impressions:50,topics:100,psychology:100,endings:30,evaluation:100,memory:100})){assert.equal(D[k].length,n);assert.equal(new Set(D[k].map(x=>x.id)).size,n)}
const reached=new Set();for(let i=0;i<24;i++)for(let c=0;c<10;c++){const s=E.blank({seed:c,energy:90,crowd:50,availableMinutes:30});assert(E.step(s,{type:'open',id:i}));reached.add(s.reaction);assert(s.history.some(x=>x.line===E.reactionLines[i][c]));if(s.stage!=='result')assert(E.step(s,{type:'finish'}));assert(s.ending);assert.equal(s.impressions.length,50);assert.equal(s.evaluation.length,100);assert.equal(s.memory.length,100);assert.deepEqual(E.replay(s.ctx,s.ops),s)}assert.equal(reached.size,240);
for(let i=0;i<100;i++){const s=E.blank({availableMinutes:30});E.step(s,{type:'open',id:0});assert(E.step(s,{type:'topic',id:i,kind:'ask'}));assert(s.observed.some(x=>x.id===D.topics[i].id));E.step(s,{type:'finish'})}
const s=E.blank({seed:9,energy:90,crowd:50,availableMinutes:30});assert(E.step(s,{type:'open',id:5}));assert(s.boundary&&!s.guided);assert(E.step(s,{type:'ignore'}));assert(s.score<40&&!s.contact&&!s.appointment);
const q=E.blank({seed:0,energy:90,crowd:50,availableMinutes:30,name:'青山 悠真',appointmentCandidate:{start:600000,label:'4/9 11:00'}});assert(E.step(q,{type:'open',id:1}));for(let i=30;i<40;i++)assert(E.step(q,{type:'topic',id:i,kind:'ask'}));for(const type of ['address','contact','promise'])assert(E.step(q,{type,value:'accept'}));assert(q.call==='given'&&q.contact&&q.appointment);assert(E.step(q,{type:'finish'}));assert.deepEqual(E.replay(q.ctx,q.ops),q);
assert.equal(A.score.length,112);assert.equal(A.seconds,240);let notes=0;for(let i=0;i<896;i++)A.schedule(null,null,i,i*60/A.bpm,()=>notes++);assert(notes>896);
console.log('EVENT 0015: 744 approved IDs, 240 reactions, 100 topics, consent, replay, 112-bar original score.');

const routes=require('./event-0015-routes.json');assert.equal(Object.keys(routes).length,30);for(const [id,r] of Object.entries(routes)){const s=E.replay(r.ctx,r.ops);assert.equal(s.ending,id);assert.equal(s.score,r.score);assert.deepEqual(E.replay(s.ctx,s.ops),s)}
console.log('EVENT 0015: all 30 ending routes replayed (deterministic engine fixtures, not natural life coverage).');
