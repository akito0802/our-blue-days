const assert=require('node:assert/strict');
const E=require('../data/event-0013-stage2.cjs');
const R=require('../data/event-0013-stage2-reactions.json');
const T=require('../data/event-0013-stage2-topics.json');
assert.equal(R.reactions.length,240);assert.equal(new Set(R.reactions.map(r=>r.id)).size,240);assert.equal(new Set(R.reactions.map(r=>r.line)).size,240);
for(let a=1;a<=24;a++)for(let c=0;c<10;c++){const r=E.getReaction(a,c);assert.equal(r.action,a);assert.ok(r.line);assert.equal(r.approval,'draft-unreconciled')}
assert.equal(E.getReaction(0,0),null);
assert.equal(R.impressions.length,50);assert.equal(R.impressions.filter(x=>x.approval==='recovered-exact-name').length,29);
assert.equal(T.topics.length,100);assert.equal(new Set(T.topics.map(t=>t.question)).size,100);assert.equal(T.psychology.length,100);
assert.ok(T.topics.every(t=>t.question&&t.reply&&t.followup));
const s=E.create();assert.equal(Object.values(s.psychology).filter(x=>x===null).length,100);
assert.equal(E.open(s,16),false);assert.equal(E.open(s,3),true);assert.equal(s.knownName,true);assert.equal(E.open(s,3),false);
assert.ok(E.choices(s).length<=10);assert.equal(E.talk(s,'T081'),false);assert.equal(E.talk(s,'T001'),true);
assert.equal(E.talk(s,'T002'),false);assert.equal(E.respond(s,'今日は休憩しに来ました。'),true);assert.equal(E.talk(s,'T001'),false);
assert.equal(s.psychology['料理経験への興味'],null);assert.equal(s.relationship.恋愛感情,0);assert.equal(s.personalContact,false);assert.equal(s.appointment,null);
assert.equal(E.observe(s,'unknown',80,'test'),false);assert.equal(E.observe(s,'喜び',110,'test'),true);assert.equal(s.psychology.喜び,100);
assert.equal(E.finish(s),true);assert.equal(E.finish(s),false);assert.equal(E.talk(s,'T002'),false);
const b=E.create({crowded:true});assert.equal(E.open(b,1),true);assert.equal(b.phase,'paused');assert.equal(E.resume(b,{willing:false,crowded:false,timeAvailable:true}),false);assert.equal(E.resume(b,{willing:true,crowded:false,timeAvailable:true}),true);
const c=E.create();E.open(c,23);assert.equal(c.phase,'boundary');assert.equal(E.respectBoundary(c,false),true);assert.equal(c.ignoredRefusal,true);assert.equal(c.phase,'ended');
const d=E.create();E.open(d,23);E.respectBoundary(d,true);assert.equal(d.ignoredRefusal,false);
const e=E.create({role:'staff',working:false});assert.equal(E.open(e,16),true);
assert.equal(E.open(E.create(),24),true);
const full=E.create({role:'staff',working:false});E.open(full,1);full.relationship.信頼度=100;
for(const t of T.topics){if(full.phase==='ended')break;assert.equal(E.talk(full,t.id),true);if(full.phase!=='ended')assert.equal(E.respond(full,'話せる範囲で答えます。'),true)}
assert.equal(full.turn,100);assert.equal(full.phase,'ended');
console.log('EVENT 0013 stage2 draft harness checks passed (not full acceptance or reachability proof)');
