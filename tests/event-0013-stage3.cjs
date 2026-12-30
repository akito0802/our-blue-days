'use strict';
const assert=require('node:assert/strict');
const E=require('../data/event-0013-stage3.cjs');
const R=require('../data/event-0013-stage2-reactions.json');
const T=require('../data/event-0013-stage2-topics.json');
const D=require('../data/event-0013-stage3-followups.json');
const profileKeys=['joy','safety','curiosity','gratitude','cooperation','shyness','neutral','surprise','busy','guard'];
assert.equal(E.metrics.length,100);assert.equal(new Set(E.metrics).size,100);
assert.equal(E.topicMetrics.length,100);assert.ok(E.topicMetrics.every(n=>E.metrics.includes(n)));
assert.equal(E.impressionRules.length,50);assert.equal(new Set(E.impressionRules.map(r=>r.signal)).size,50);
assert.equal(D.responses.length,100);assert.equal(new Set(D.responses.map(r=>r.reply)).size,100);
const reached=new Set();
for(let a=1;a<=24;a++)for(let c=0;c<10;c++){
 const s=E.create({role:'staff',working:true,authorized:true,crowded:c===8,profile:{[profileKeys[c]]:100}});
 assert.equal(E.category(s,a),c,'category '+a+' / '+c);
 assert.equal(E.open(s,a),true);
 assert.equal(s.openingReaction,R.reactions[(a-1)*10+c].id);
 reached.add(s.openingReaction);
 assert.equal(s.personalContact,false);assert.equal(s.appointment,null);assert.equal(s.relationship.恋愛感情,0);
}
assert.equal(reached.size,240);
for(const t of T.topics){
 const s=E.create({role:'staff',working:false});
 E.open(s,1);s.relationship.信頼度=100; // fixture, not a player operation
 assert.equal(E.talk(s,t.id),true,t.id);
 assert.equal(E.respond(s,{kind:'answer',line:'話せることだけお話しします。'}),true,t.id);
 assert.equal(s.history.at(-1).line,D.responses[Number(t.id.slice(1))-1].reply);
 assert.equal(E.talk(s,t.id),false);
 assert.equal(s.relationship.恋愛感情,0);
}
assert.equal(E.canOpen(E.create(),16),false);
assert.equal(E.canOpen(E.create({role:'staff',working:true}),16),false);
assert.equal(E.canOpen(E.create({role:'staff',working:false,authorized:true}),16),false);
assert.equal(E.canOpen(E.create({role:'staff',working:true,authorized:true}),16),true);
const b=E.create({crowded:true});E.open(b,1);assert.equal(b.phase,'paused');
assert.equal(E.resume(b,{willing:false,crowded:false,timeAvailable:true}),false);
assert.equal(E.resume(b,{willing:true,crowded:false,timeAvailable:true}),true);
const t=E.create({working:false});assert.ok(E.psychologySnapshot(t).every(x=>!x.observed&&x.value===null));
E.open(t,1);assert.ok(E.groups(t).length>1);assert.ok(E.choices(t,'料理').length<=10);
assert.equal(E.talk(t,'T081'),false);assert.equal(E.talk(t,'T021'),true);
const before=t.relationship.信頼度;E.respond(t,{kind:'respect'});assert.equal(t.relationship.信頼度,before+3);
assert.equal(t.psychology['料理経験への興味'],null);assert.ok(!t.impressions.some(x=>x.id==='I22'));
assert.equal(t.psychology.相互尊重,t.relationship.安心感);assert.equal(E.psychologySnapshot(t).find(x=>x.name==='相互尊重').source,'T021');
assert.ok(E.majorImpressions(t).length<=4);
E.talk(t,'T001');E.respond(t,{kind:'pressure'});assert.equal(t.phase,'boundary');assert.equal(t.ignoredRefusal,false);
E.boundary(t,false);assert.equal(t.ignoredRefusal,true);assert.equal(t.phase,'ended');
const u=E.create({availableMinutes:1,working:false});E.open(u,1);E.talk(u,'T001');assert.equal(u.phase,'ended');assert.equal(u.stopReason,'time-limit');
const p=E.create({working:false});E.open(p,1);p.relationship.信頼度=100;E.talk(p,'T081');
E.updateWork(p,{working:true,crowded:false});assert.equal(p.phase,'paused');assert.equal(E.resume(p,{willing:true,crowded:false,timeAvailable:true,working:true}),false);
assert.equal(E.resume(p,{willing:true,crowded:false,timeAvailable:true,working:false}),true);
E.respond(p,{kind:'skip'});
const full=E.create({role:'staff',working:false});E.open(full,1);full.relationship.信頼度=100;
for(const topic of T.topics){if(full.phase==='ended')break;assert.equal(E.talk(full,topic.id),true);if(full.phase!=='ended')assert.equal(E.respond(full,{kind:'listen'}),true)}
assert.equal(full.turn,100);assert.equal(full.phase,'ended');assert.equal(full.stopReason,'turn-limit');
console.log('Stage 3: 240 synthetic opening contexts and 100 isolated topic paths tested; full production reachability and approval remain unverified.');

assert.equal(E.verifiedKinds.length,50);assert.equal(E.verifiedMetrics.length,50);
assert.ok(E.verifiedMetrics.every(n=>E.metrics.includes(n)));
const ev=E.create({role:'staff',working:true,authorized:true,personalInterest:true});
for(let i=0;i<50;i++){
 const state=E.create({role:i===43?'customer':'staff',working:![35,37,38,39].includes(i),authorized:true,personalInterest:true});
 const event={id:'fixture-'+i,kind:E.verifiedKinds[i],value:70,actor:'mashiro',demonstrated:true,fulfilled:true,mutual:true};
 assert.equal(E.recordVerifiedEvent(state,event),true,event.kind);
 assert.equal(E.recordVerifiedEvent(state,event),false);
 assert.ok(state.impressions.some(x=>x.id===E.impressionRules[i].id));
}
assert.equal(E.recordVerifiedEvent(E.create(),{id:'help',kind:'authorizedHelp',value:80}),false);
assert.equal(E.recordVerifiedEvent(ev,{id:'skill',kind:'verifiedCooking',value:80}),false);
assert.equal(E.recordVerifiedEvent(ev,{id:'personal',kind:'mashiroPersonalInterest',actor:'mashiro',value:90}),false);
const m=E.create();for(const name of E.metrics){
 const value=Object.hasOwn(m.relationship,name)?m.relationship[name]:42;
 assert.equal(E.recordMeasuredPsychology(m,{id:'fixture:'+name,name,value}),true,name);
}
assert.ok(E.psychologySnapshot(m).every(x=>x.observed&&x.source));
assert.equal(E.recordMeasuredPsychology(m,{id:'fake',name:'恋愛感情',value:90}),false);
assert.equal(E.recordMeasuredPsychology(m,{id:'unknown',name:'not-a-metric',value:90}),false);
assert.equal(m.relationship.恋愛感情,0);
console.log('50 verified evidence fixtures and 100 measurement routes checked; game-side producers not connected.');
