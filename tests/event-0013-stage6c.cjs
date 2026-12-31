'use strict';
const A=require('node:assert/strict');
require('../data/event-0013-runtime.js');
const E=globalThis.OBDEvent13Runtime;
const init={policy:3,appointmentCandidate:{start:18*1440+960,place:'cafe',duration:90,label:'4/25 16:00'},role:'customer',working:true,availableMinutes:30,playerName:'青山 悠真',playerFamily:'青山',playerGiven:'悠真'};
for(const value of ['accept','hold','decline']){
 const w=E.make(init),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));
 A.equal(E.step(w,{type:'concrete',value}),false);op({type:'open',action:3});
 for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010']){op({type:'talk',id});op({type:'respond',kind:'respect'})}
 op({type:'break'});for(const id of ['T061','T062','T065']){op({type:'talk',id});op({type:'respond',kind:'respect'})}
 A.equal(w.state.relationship.信頼度,46);A.ok(E.concreteOptions(w).includes(value));op({type:'concrete',value});
 A.equal(E.step(w,{type:'concrete',value}),false);A.equal(E.promiseOptions(w).length,0);
 op({type:'finish'});const q=E.finalize(w);
 A.equal(!!q.appointment,value==='accept');A.equal(q.contact,false);
 A.equal(q.memory[75].status,value==='accept'?'observed':'unobserved');
 A.equal(q.memory[76].status,value==='accept'?'observed':'unobserved');
 A.ok(q.memory[77].value);A.deepEqual(E.load(E.save(w)),w);
}
const w=E.make(init),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));
op({type:'open',action:1});op({type:'talk',id:'T002'});op({type:'express'});
A.equal(w.state.knownName,true);A.equal(w.state.knownHerName,true);A.equal(w.address,'surname');
op({type:'talk',id:'T013'});op({type:'express'});op({type:'talk',id:'T023'});op({type:'express'});
A.equal(w.state.relationship['料理・趣味への共鳴'],0);op({type:'finish'});const q=E.finalize(w);
A.equal(q.memory[6].value,'青山');A.equal(q.memory[22].value,'香りのよい紅茶が好き');A.equal(q.memory[25].value,'辛い食べ物が苦手');A.deepEqual(E.load(E.save(w)),w);
console.log('stage6c: dated invitation decisions, memory slots, replay, late introduction and non-mutual preferences passed.');


 // Stage 6d: selection-only witnesses under the current policy.
 // No injected psychology, synthetic profile, verified events or score overrides.
 {
 const basic=['T001','T004','T005','T006','T007','T009','T010'];
 const cases=[
  ['ED06',2,['T012'],'express'],
  ['ED07',1,basic,'listen'],
  ['ED15',1,basic,'respect'],
  ['ED17',1,['T008'],'listen'],
  ['ED26',1,['T008'],'pressure']
 ];
 for(const [id,action,topics,kind] of cases){
  const w=E.make(init),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));
  op({type:'open',action});
  for(const topic of topics){
   A.ok(E.engine.groups(w.state).some(g=>E.engine.choices(w.state,g).some(t=>t.id===topic)),topic);
   op({type:'talk',id:topic});
   if(kind==='express')A.ok(E.statementFor(w));
   op(kind==='express'?{type:'express'}:{type:'respond',kind});
  }
  op({type:'finish'});
  const q=E.finalize(w);
  A.equal(q.ending.id,id,id+' ordinary witness');
  A.equal(q.contact,false);A.equal(q.appointment,null);
  if(id==='ED07')A.ok(q.result.score>=75);
  A.deepEqual(E.load(E.save(w)),w);
 }
 }
 console.log('stage6d: ED06/07/15/17/26 ordinary witnesses and replay passed.');
