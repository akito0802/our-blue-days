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


{
 const v4={...init,policy:4,profile:{joy:17.5,neutral:35,guard:0,shyness:20}};
 const pressure=[{type:'open',action:1},{type:'talk',id:'T008'},{type:'respond',kind:'pressure'}];
 for(const respect of [true,false]){
  const w=E.make(v4);for(const o of pressure)A.equal(E.step(w,o),true);
  A.equal(E.step(w,{type:'finish'}),false);A.equal(E.step(w,{type:'boundary',respect}),true);
  A.equal(E.finalize(w).ending.id,respect?'ED26':'ED30');A.deepEqual(E.load(E.save(w)),w);
 }
 const w=E.make(v4),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));
 op({type:'open',action:1});op({type:'talk',id:'T002'});op({type:'express'});
 A.ok(E.addressOptions(w).includes('herSurname'));op({type:'address',value:'herSurname'});
 A.equal(E.addressOptions(w).includes('herSurname'),false);
 op({type:'talk',id:'T013'});op({type:'respond',kind:'skip'});
 op({type:'finish'});const q=E.finalize(w);
 A.deepEqual(q.memory[70].value,{mashiroToPlayer:'青山さん',playerToMashiro:'橘さん'});
 A.ok(w.state.observations.some(o=>o.name==='話題転換への安心'));A.deepEqual(E.load(E.save(w)),w);
 const z=E.make({...v4,appointmentCandidate:null}),doOp=o=>A.equal(E.step(z,o),true,JSON.stringify(o));
 doOp({type:'open',action:3});doOp({type:'address',value:'surname'});doOp({type:'talk',id:'T012'});doOp({type:'express'});
 for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010']){doOp({type:'talk',id});doOp({type:'respond',kind:'respect'})}
 doOp({type:'break'});doOp({type:'talk',id:'T061'});doOp({type:'express'});
 for(const id of ['T062','T065']){doOp({type:'talk',id});doOp({type:'respond',kind:'respect'})}
 doOp({type:'promise',value:'accept'});doOp({type:'finish'});
 const f=E.finalize(z);A.equal(E.facts(z).explicitReunion,true);A.equal(f.appointment,null);A.equal(f.contact,false);A.deepEqual(E.load(E.save(z)),z);
 console.log('policy4 reunion route: '+f.ending.id+' score '+f.result.score);
}
console.log('stage6e: policy4 visible boundary paths, reciprocal address, topic transition, reunion evidence and replay passed.');


{
 const selected=new Set(),answered=new Set(),reactions=new Set();
 const ids=Array.from({length:100},(_,i)=>'T'+String(i+1).padStart(3,'0'));
 const base={...init,policy:4,profile:{joy:17.5,neutral:35,guard:0,shyness:20}};
 for(const target of ids)for(const role of ['customer','staff']){
  const w=E.make({...base,role,authorized:role==='staff'});A.equal(E.step(w,{type:'open',action:1}),true);
  const talk=id=>{
   if(!E.engine.groups(w.state).some(g=>E.engine.choices(w.state,g).some(t=>t.id===id)))return false;
   A.equal(E.step(w,{type:'talk',id}),true);selected.add(id);
   if(w.state.phase==='conversation'){A.equal(E.step(w,{type:'respond',kind:'respect'}),true);answered.add(id);}
   return true;
  };
  if(!talk(target)){
   for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010','T011','T014','T015'])if(!talk(id))break;
   if(E.canBreak(w))A.equal(E.step(w,{type:'break'}),true);
   if(!talk(target)){talk('T061');talk('T062');talk(target)}
  }
 }
 A.equal(selected.size,100);A.equal(answered.size,100);
 // Sample the actual adapter's happiness/stress-derived profile, not 100-point synthetic category overrides.
 for(const role of ['customer','staff'])for(const happiness of [0,25,50,75,100])for(const stress of [0,25,50,64,65,100]){
  for(let action=1;action<=24;action++){
   const w=E.make({...base,role,authorized:role==='staff',crowded:stress>=65,profile:{joy:happiness*.35,neutral:35,guard:stress*.3,shyness:20}});
   if(E.engine.canOpen(w.state,action)){A.equal(E.step(w,{type:'open',action}),true);reactions.add(w.state.openingReaction)}
  }
 }
 console.log('stage6e coverage: '+selected.size+' selected, '+answered.size+' answered, '+reactions.size+' opening reactions in adapter-profile samples');
}


{
 const v5={...init,policy:5,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85})};
 const w=E.make(v5),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));
 op({type:'open',action:3});op({type:'address',value:'surname'});op({type:'address',value:'herSurname'});
 op({type:'talk',id:'T007'});op({type:'respond',kind:'listen'});
 A.ok(w.state.history.at(-1).line.includes('仕事の様子'));
 A.ok(w.state.observations.some(o=>o.name==='時間尊重への安心'));
 op({type:'talk',id:'T035'});op({type:'respond',kind:'respect'});
 A.ok(w.state.observations.some(o=>o.name==='業務への安心'));
 op({type:'finish'});A.deepEqual(E.finalize(w).memory[70].value,{mashiroToPlayer:'青山さん',playerToMashiro:'橘さん'});A.deepEqual(E.load(E.save(w)),w);
 const q=E.make(v5),doOp=o=>A.equal(E.step(q,o),true,JSON.stringify(o));
 doOp({type:'open',action:3});
 for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010']){doOp({type:'talk',id});doOp({type:'respond',kind:'respect'})}
 doOp({type:'break'});for(const id of ['T061','T062','T065']){doOp({type:'talk',id});doOp({type:'respond',kind:'respect'})}
 doOp({type:'promise',value:'accept'});doOp({type:'concrete',value:'decline'});doOp({type:'finish'});
 const f=E.finalize(q);A.equal(f.appointment,null);A.equal(f.contact,false);A.equal(f.memory[77].value.length,2);A.deepEqual(E.load(E.save(q)),q);
}
console.log('stage6f: contextual replies, reciprocal address, observed psychology, two-stage promise history and replay passed.');


{
 const selected=new Set(),answered=new Set(),reactions=new Set();
 const ids=Array.from({length:100},(_,i)=>'T'+String(i+1).padStart(3,'0'));
 const base={...init,policy:5,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85})};
 for(const target of ids)for(const role of ['customer','staff']){
  const w=E.make({...base,role,authorized:role==='staff',availableMinutes:role==='staff'?15:30});A.equal(E.step(w,{type:'open',action:1}),true);
  const talk=id=>{
   if(!E.engine.groups(w.state).some(g=>E.engine.choices(w.state,g).some(t=>t.id===id)))return false;
   A.equal(E.step(w,{type:'talk',id}),true);selected.add(id);
   if(w.state.phase==='conversation'){A.equal(E.step(w,{type:'respond',kind:'respect'}),true);answered.add(id);}
   return true;
  };
  if(target==='T094'&&role==='staff'){
   for(const id of ['T001','T004','T005'])A.equal(talk(id),true);
   A.equal(talk(target),true);continue;
  }
  if(!talk(target)){
   for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010','T011','T014','T015'])if(!talk(id))break;
   if(E.canBreak(w))A.equal(E.step(w,{type:'break'}),true);
   if(!talk(target)){talk('T061');talk('T062');talk(target)}
  }
 }
 A.equal(selected.size,100);A.equal(answered.size,100);
 for(const role of ['customer','staff'])for(const happiness of [0,25,50,75,100])for(const stress of [0,25,50,64,65,100]){
  for(let action=1;action<=24;action++){
   const w=E.make({...base,role,authorized:role==='staff',crowded:stress>=65,profile:E.engine.profileFromNPC({emotions:{happiness,stress,sadness:8,anger:5,loneliness:15},energy:85})});
   if(E.engine.canOpen(w.state,action)){A.equal(E.step(w,{type:'open',action}),true);reactions.add(w.state.openingReaction)}
  }
 }
 A.equal(reactions.size,88);
 console.log('stage6f coverage: '+selected.size+' selected, '+answered.size+' answered, '+reactions.size+' matched-grid opening reactions');
}


{
 const v6={...init,policy:6,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},6)};
 function route(action,topics,ending,kind){
  const w=E.make(v6),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action});
  for(const id of topics){A.ok(E.engine.groups(w.state).some(g=>E.engine.choices(w.state,g).some(t=>t.id===id)),id);op({type:'talk',id});op({type:'respond',kind:'respect'});}
  if(kind==='workPressure'||kind==='valuePressure'){
   if(kind==='valuePressure'){op({type:'break'});op({type:'talk',id:'T061'})}else op({type:'talk',id:'T007'});
   A.ok(E.responseOptions(w).includes(kind));op({type:'respond',kind});op({type:'boundary',respect:true});
  }else if(kind==='future'){op({type:'talk',id:'T097'});op({type:'respond',kind:'listen'});op({type:'finish'});}
  else op({type:'finish'});
  A.equal(E.finalize(w).ending.id,ending);A.deepEqual(E.load(E.save(w)),w);return w;
 }
 route(4,[],'ED20');
 route(1,['T001','T004','T005'],'ED25','future');
 route(1,[],'ED27','workPressure');
 route(1,['T001','T004','T005','T006','T007','T008','T009','T010'],'ED28','valuePressure');
 const w=E.make(v6);A.equal(E.step(w,{type:'open',action:1}),true);A.equal(E.step(w,{type:'talk',id:'T008'}),true);A.equal(E.step(w,{type:'respond',kind:'workPressure'}),false);A.equal(E.step(w,{type:'respond',kind:'valuePressure'}),false);
}
console.log('stage6g: ED20/25/27/28 visible selection routes, invalid-context rejection and replay passed.');


{
 const base={...init,policy:6,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},6)};
 const q=E.make(base),op=o=>A.equal(E.step(q,o),true,JSON.stringify(o));
 op({type:'open',action:3});op({type:'address',value:'surname'});op({type:'address',value:'herSurname'});
 for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010']){op({type:'talk',id});op({type:'respond',kind:'respect'})}
 op({type:'break'});for(const id of ['T061','T062','T065']){op({type:'talk',id});op({type:'respond',kind:'respect'})}
 op({type:'promise',value:'accept'});op({type:'concrete',value:'decline'});op({type:'finish'});
 const f=E.finalize(q);A.equal(E.facts(q).explicitReunion,false);A.equal(f.appointment,null);A.equal(f.contact,false);
 A.equal(f.memory[72].value.length,2);A.equal(f.memory[77].value.length,2);A.ok(f.memory[74].value.includes('辞退'));A.deepEqual(E.load(E.save(q)),q);
}
console.log('stage6g: latest invitation decision and two-way address history passed.');


{
 const selected=new Set(),answered=new Set(),reactions=new Set();
 const ids=Array.from({length:100},(_,i)=>'T'+String(i+1).padStart(3,'0'));
 const base={...init,policy:6,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},6)};
 for(const target of ids)for(const role of ['customer','staff']){
  const w=E.make({...base,role,authorized:role==='staff',availableMinutes:role==='staff'?15:30});A.equal(E.step(w,{type:'open',action:1}),true);
  const talk=id=>{
   if(!E.engine.groups(w.state).some(g=>E.engine.choices(w.state,g).some(t=>t.id===id)))return false;
   A.equal(E.step(w,{type:'talk',id}),true);selected.add(id);
   if(w.state.phase==='conversation'){A.equal(E.step(w,{type:'respond',kind:'respect'}),true);answered.add(id);}
   return true;
  };
  if(target==='T094'&&role==='staff'){for(const id of ['T001','T004','T005'])A.equal(talk(id),true);A.equal(talk(target),true);continue;}
  if(!talk(target)){for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010','T011','T014','T015'])if(!talk(id))break;if(E.canBreak(w))A.equal(E.step(w,{type:'break'}),true);if(!talk(target)){talk('T061');talk('T062');talk(target)}}
 }
 A.equal(selected.size,100);A.equal(answered.size,100);
 for(const role of ['customer','staff'])for(const happiness of [0,25,50,75,100])for(const stress of [0,25,50,64,65,100]){
  for(let action=1;action<=24;action++){
   const w=E.make({...base,role,authorized:role==='staff',crowded:stress>=65,profile:E.engine.profileFromNPC({emotions:{happiness,stress,sadness:8,anger:5,loneliness:15},energy:85},6)});
   if(E.engine.canOpen(w.state,action)){A.equal(E.step(w,{type:'open',action}),true);reactions.add(w.state.openingReaction)}
  }
 }
 A.equal(reactions.size,88);
 console.log('stage6g coverage: 100 selected, 100 answered, 88 matched-grid opening reactions');
}


{
 const v7={...init,policy:7,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},7)};
 const w=E.make(v7),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:1});
 for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010','T011','T014','T015']){op({type:'talk',id});op({type:'respond',kind:'respect'})}
 op({type:'break'});op({type:'talk',id:'T053'});op({type:'respond',kind:'respect'});
 A.ok(w.state.history.at(-1).line.includes('分かるところ'));A.ok(w.state.observations.some(o=>o.name==='努力への共感'));
 op({type:'talk',id:'T061'});op({type:'express'});op({type:'talk',id:'T062'});op({type:'express'});
 op({type:'finish'});const f=E.finalize(w);A.equal(f.memory[57].value.length,2);A.equal(f.contact,false);A.deepEqual(E.load(E.save(w)),w);
}
console.log('stage6h: contextual reply, observed psychology, multiple value statements and replay passed.');


{
 const v7={...init,policy:7,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},7)};
 const common=['T001','T004','T005','T006','T007','T008','T009','T010'],extended=[...common,'T011','T014','T015'];
 function route(action,seq,ending,tail=[]){
  const w=E.make(v7),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action});
  for(const item of seq){if(item==='break'){A.ok(E.canBreak(w));op({type:'break'});continue}const [id,kind]=Array.isArray(item)?item:[item,'respect'];A.ok(E.engine.groups(w.state).some(g=>E.engine.choices(w.state,g).some(t=>t.id===id)),id);op({type:'talk',id});if(kind==='express'){A.ok(E.statementFor(w));op({type:'express'})}else{A.ok(E.responseOptions(w).includes(kind));op({type:'respond',kind})}}
  for(const o of tail)op(o);op({type:'finish'});const f=E.finalize(w);A.equal(f.ending.id,ending);A.equal(f.contact,false);A.deepEqual(E.load(E.save(w)),w);
 }
 route(1,[['T021','express'],...common],'ED09');
 route(3,[...extended,'break',['T061','express'],['T062','express']],'ED10',[{type:'promise',value:'accept'}]);
 route(1,[...extended,'break','T061','T062',['T081','express']],'ED14');
 route(4,[],'ED20');
 route(1,['T001','T004','T005',['T097','listen']],'ED25');
 for(const [kind,ending] of [['workPressure','ED27'],['valuePressure','ED28']]){
  const w=E.make(v7),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:1});
  if(kind==='valuePressure'){for(const id of common){op({type:'talk',id});op({type:'respond',kind:'respect'})}op({type:'break'})}
  op({type:'talk',id:kind==='workPressure'?'T007':'T061'});A.ok(E.responseOptions(w).includes(kind));op({type:'respond',kind});op({type:'boundary',respect:true});A.equal(E.finalize(w).ending.id,ending);A.deepEqual(E.load(E.save(w)),w);
 }
 const selected=new Set(),answered=new Set();for(let n=1;n<=100;n++)for(const role of ['customer','staff']){
  const target='T'+String(n).padStart(3,'0'),w=E.make({...v7,role,authorized:role==='staff',availableMinutes:role==='staff'?15:30});A.equal(E.step(w,{type:'open',action:1}),true);
  const talk=id=>{if(!E.engine.groups(w.state).some(g=>E.engine.choices(w.state,g).some(t=>t.id===id)))return false;A.equal(E.step(w,{type:'talk',id}),true);selected.add(id);if(w.state.phase==='conversation'){A.equal(E.step(w,{type:'respond',kind:'respect'}),true);answered.add(id)}return true};
  if(target==='T094'&&role==='staff'){for(const id of ['T001','T004','T005'])A.equal(talk(id),true);A.equal(talk(target),true);continue}
  if(!talk(target)){for(const id of extended)if(!talk(id))break;if(E.canBreak(w))A.equal(E.step(w,{type:'break'}),true);if(!talk(target)){talk('T061');talk('T062');talk(target)}}
 }
 A.equal(selected.size,100);A.equal(answered.size,100);
}
console.log('stage6h: ED09/10/14 and prior four ending witnesses, all 100 topic choices and replies passed.');


{
 const v8={...init,policy:8,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},8)};
 const w=E.make({...v8,role:'staff',authorized:true,availableMinutes:15}),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));
 op({type:'open',action:16});op({type:'talk',id:'T035'});op({type:'express'});A.ok(E.cooperationOptions(w).includes('check'));op({type:'cooperate',value:'check'});A.equal(E.cooperationOptions(w).length,0);A.equal(E.step(w,{type:'cooperate',value:'check'}),false);
 A.ok(w.state.evidence.some(e=>e.kind==='completedTrayCheck'));A.ok(w.state.evidence.some(e=>e.kind==='authorizedHelp'));
 for(const id of ['T033','T038','T040']){op({type:'talk',id});op({type:'respond',kind:'listen'})}
 op({type:'finish'});const f=E.finalize(w);A.equal(f.contact,false);A.equal(f.appointment,null);A.deepEqual(E.load(E.save(w)),w);
 const q=E.make(v8);A.equal(E.cooperationOptions(q).length,0);A.equal(E.step(q,{type:'cooperate',value:'check'}),false);
}
console.log('stage6i: authorized cooperation, duplicate and unauthorized rejection, observed evaluation and replay passed.');


{
 const v8={...init,policy:8,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},8)};
 const w=E.make({...v8,role:'staff',authorized:true,availableMinutes:15}),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));
 op({type:'open',action:16});op({type:'talk',id:'T035'});op({type:'express'});A.ok(E.cooperationOptions(w).includes('check'));op({type:'cooperate',value:'check'});
 for(const id of ['T001','T004','T005','T006']){A.ok(E.engine.groups(w.state).some(g=>E.engine.choices(w.state,g).some(t=>t.id===id)));op({type:'talk',id});op({type:'respond',kind:'respect'})}
 op({type:'finish'});const f=E.finalize(w);A.equal(f.ending.id,'ED13');A.equal(f.result.score,60.5);A.deepEqual(E.load(E.save(w)),w);
}
console.log('stage6i: ED13 ordinary staff route passed.');


{
 const v9={...init,policy:9,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},9)};
 const w=E.make(v9),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:3});
 for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010','T011','T014','T015']){op({type:'talk',id});op({type:'respond',kind:'respect'})}
 op({type:'break'});for(const id of ['T061','T062']){op({type:'talk',id});op({type:'express'})}
 op({type:'promise',value:'accept'});op({type:'finish'});const f=E.finalize(w);A.equal(f.ending.id,'ED10');A.ok(f.result.score>=75);A.equal(f.appointment,null);A.equal(f.contact,false);A.deepEqual(E.load(E.save(w)),w);
 console.log('stage6j: ED10 restored at '+f.result.score);
 const q=E.make(v9);A.equal(E.step(q,{type:'open',action:23}),true);A.equal(q.state.phase,'boundary');A.equal(E.step(q,{type:'finish'}),false);A.equal(E.step(q,{type:'boundary',respect:true}),true);
}


{
 const v9={...init,policy:9,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},9)};
 const common=['T001','T004','T005','T006','T007','T008','T009','T010'],extended=[...common,'T011','T014','T015'];
 const selected=new Set(),answered=new Set();
 for(let n=1;n<=100;n++)for(const role of ['customer','staff']){
  const target='T'+String(n).padStart(3,'0'),w=E.make({...v9,role,authorized:role==='staff',availableMinutes:role==='staff'?15:30});A.equal(E.step(w,{type:'open',action:1}),true);
  const talk=id=>{if(!E.engine.groups(w.state).some(g=>E.engine.choices(w.state,g).some(t=>t.id===id)))return false;A.equal(E.step(w,{type:'talk',id}),true);selected.add(id);if(w.state.phase==='conversation'){A.equal(E.step(w,{type:'respond',kind:'respect'}),true);answered.add(id)}return true};
  if(target==='T094'&&role==='staff'){for(const id of ['T001','T004','T005'])A.equal(talk(id),true);A.equal(talk(target),true);continue}
  if(!talk(target)){for(const id of extended)if(!talk(id))break;if(E.canBreak(w))A.equal(E.step(w,{type:'break'}),true);if(!talk(target)){talk('T061');talk('T062');talk(target)}}
 }
 A.equal(selected.size,100);A.equal(answered.size,100);
 const staff=E.make({...v9,role:'staff',authorized:true,availableMinutes:15}),op=o=>A.equal(E.step(staff,o),true,JSON.stringify(o));
 op({type:'open',action:16});op({type:'talk',id:'T035'});op({type:'express'});op({type:'cooperate',value:'check'});
 for(const id of ['T001','T004','T005','T006']){op({type:'talk',id});op({type:'respond',kind:'respect'})}
 op({type:'finish'});A.equal(E.finalize(staff).ending.id,'ED13');A.deepEqual(E.load(E.save(staff)),staff);
 const set=new Set();for(const role of ['customer','staff'])for(const happiness of [0,25,50,75,100])for(const stress of [0,25,50,64,65,100])for(let action=1;action<=24;action++){
 const w=E.make({...v9,role,authorized:role==='staff',crowded:stress>=65,profile:E.engine.profileFromNPC({emotions:{happiness,stress,sadness:8,anger:5,loneliness:15},energy:85},9)});
 if(E.engine.canOpen(w.state,action)){A.equal(E.step(w,{type:'open',action}),true);set.add(w.state.openingReaction);if(action===23)A.equal(w.state.phase,'boundary')}
 }
 A.equal(set.size,93);
 console.log('stage6j: 100/100 topic choices and replies; ED13 replay; matched-grid 93 reaction IDs passed.');
}


{
 const v10={...init,policy:10,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},10)};
 const w=E.make({...v10,role:'staff',authorized:true,availableMinutes:15}),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));
 op({type:'open',action:16});op({type:'talk',id:'T035'});op({type:'express'});op({type:'cooperate',value:'check'});
 for(const id of ['T001','T004','T005','T006']){op({type:'talk',id});op({type:'respond',kind:'respect'})}
 op({type:'finish'});const f=E.finalize(w);A.equal(f.ending.id,'ED13');A.ok(f.memory[34].value.includes('トレー確認'));A.ok(f.memory[37].value.includes('担当範囲'));A.equal(f.memory[91].status,'metadata');A.equal(f.memory[92].status,'metadata');A.equal(f.memory[93].status,'metadata');A.deepEqual(E.load(E.save(w)),w);
 const q=E.make(v10),act=o=>A.equal(E.step(q,o),true,JSON.stringify(o));act({type:'open',action:1});
 for(const id of ['T024','T038']){act({type:'talk',id});A.ok(E.statementFor(q));act({type:'express'})}
 act({type:'finish'});A.equal(E.facts(q).lifeWork,true);A.ok(!q.state.evidence.some(e=>e.kind==='verifiedLifeSkill'));A.deepEqual(E.load(E.save(q)),q);
}
console.log('stage6j supplemental: cooperation memory separation and shared life/work values without invented skills passed.');


{
 const v10={...init,policy:10,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},10)};
 const w=E.make(v10),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:3});
 const common=['T001','T004','T005','T006','T007','T008','T009','T010'],extended=[...common,'T011','T014','T015'];
 for(const id of extended){op({type:'talk',id});op({type:'respond',kind:'respect'})}op({type:'break'});for(const id of ['T061','T062']){op({type:'talk',id});op({type:'express'})}op({type:'promise',value:'accept'});op({type:'finish'});
 const f=E.finalize(w);A.equal(f.ending.id,'ED10');A.equal(f.result.score,78.3);A.equal(f.appointment,null);A.deepEqual(E.load(E.save(w)),w);
 const selected=new Set(),answered=new Set();
 for(let n=1;n<=100;n++)for(const role of ['customer','staff']){
 const target='T'+String(n).padStart(3,'0'),q=E.make({...v10,role,authorized:role==='staff',availableMinutes:role==='staff'?15:30});A.equal(E.step(q,{type:'open',action:1}),true);
 const talk=id=>{if(!E.engine.groups(q.state).some(g=>E.engine.choices(q.state,g).some(t=>t.id===id)))return false;A.equal(E.step(q,{type:'talk',id}),true);selected.add(id);if(q.state.phase==='conversation'){A.equal(E.step(q,{type:'respond',kind:'respect'}),true);answered.add(id)}return true};
 if(target==='T094'&&role==='staff'){for(const id of ['T001','T004','T005'])A.equal(talk(id),true);A.equal(talk(target),true);continue}
 if(!talk(target)){for(const id of extended)if(!talk(id))break;if(E.canBreak(q))A.equal(E.step(q,{type:'break'}),true);if(!talk(target)){talk('T061');talk('T062');talk(target)}}
 }
 A.equal(selected.size,100);A.equal(answered.size,100);
}
console.log('stage6j supplemental: ED10 and all 100 topic selections/replies maintained.');


{
 const v11={...init,policy:11,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},11)};
 const w=E.make(v11),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:1});op({type:'talk',id:'T021'});op({type:'express'});op({type:'finish'});E.finalize(w);
 A.equal(E.laterRecall(w,'hobby').item,29);A.equal(E.laterRecall(w,'school'),null);A.deepEqual(E.laterRecall(E.load(E.save(w)),'hobby'),E.laterRecall(w,'hobby'));
 const q=E.make(v11);A.equal(E.step(q,{type:'open',action:1}),true);A.equal(E.step(q,{type:'talk',id:'T021'}),true);A.equal(E.step(q,{type:'respond',kind:'listen'}),true);A.equal(E.step(q,{type:'finish'}),true);E.finalize(q);A.equal(E.laterRecall(q,'hobby'),null);
}
console.log('stage6k: later recall uses explicit remembered statements only; replay and missing-fact checks passed.');


{
 const v12={...init,policy:12,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},12)};
 const w=E.make(v12),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:1});for(const id of ['T019','T021','T024','T030']){op({type:'talk',id});op({type:'express'})}op({type:'finish'});const f=E.finalize(w);
 A.equal(f.memory[28].value.length,2);A.equal(E.laterRecall(w,'hobby').source,'T021:statement');A.equal(E.laterRecall(w,'memory').source,'T024:statement');A.ok(w.state.observations.some(o=>o.name==='生活への共感'&&o.source==='T024:statement'));A.deepEqual(E.load(E.save(w)),w);
 const q=E.make(v12);A.equal(E.step(q,{type:'open',action:1}),true);A.equal(E.step(q,{type:'talk',id:'T013'}),true);A.equal(E.step(q,{type:'express'}),true);A.equal(E.step(q,{type:'finish'}),true);E.finalize(q);A.equal(E.laterRecall(q,'hobby').source,'T013:statement');
}
console.log('stage6l: multi-value source-safe recall and distinct psychology passed.');


{
 const v13={...init,policy:13,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},13)};
 const w=E.make(v13),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:1});op({type:'talk',id:'T015'});op({type:'express'});op({type:'talk',id:'T023'});op({type:'express'});op({type:'talk',id:'T005'});op({type:'respond',kind:'listen'});op({type:'finish'});E.finalize(w);
 A.equal(E.laterRecall(w,'hobby').source,'T015:statement');A.equal(E.laterRecall(w,'memory').source,'T023:statement');A.ok(w.state.observations.some(o=>o.name==='緊張'&&o.source.startsWith('choice:')));A.deepEqual(E.load(E.save(w)),w);
}
console.log('stage6m: explicit taste recall and topic-specific listening passed.');


{
 const v14={...init,policy:14,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},14)};
 const w=E.make(v14),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:1});
 for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010','T011','T014','T015']){op({type:'talk',id});op({type:'respond',kind:'respect'})}op({type:'break'});op({type:'talk',id:'T061'});op({type:'express'});op({type:'talk',id:'T062'});op({type:'express'});op({type:'talk',id:'T079'});op({type:'respond',kind:'respect'});op({type:'finish'});const f=E.finalize(w);A.ok(E.facts(w).mutualCare);A.equal(f.result.items[41].source,'observed-explicit-honesty');A.equal(f.result.items[11].source,'observed-care-and-distance-consistency');A.deepEqual(E.load(E.save(w)),w);
}
console.log('stage6m supplemental: honest statements and care consistency evaluated with explicit evidence.');


{
 const v15={...init,policy:15,profile:E.engine.profileFromNPC({emotions:{happiness:100,stress:0,sadness:8,anger:0,loneliness:0},energy:100},15)};
 for(const respect of [true,false]){const w=E.make(v15);A.equal(w.state.ctx.policy,15);A.equal(E.step(w,{type:'open',action:23}),true);A.equal(w.state.openingReaction,'R223');A.equal(w.state.phase,'boundary');A.ok(w.state.history[1].line.includes('距離を保って'),'actual boundary-safe text');A.equal(E.step(w,{type:'talk',id:'T001'}),false);A.equal(E.step(w,{type:'finish'}),false);A.equal(E.step(w,{type:'boundary',respect}),true);const f=E.finalize(w);A.equal(f.memory[11].value.line,w.state.history[1].line);A.equal(f.ending.id,respect?'ED29':'ED30');A.deepEqual(E.load(E.save(w)),w);}
 for(const [key,id] of [['careValues','ED01'],['mutualCare','ED02'],['lifeWork','ED03'],['deepTrust','ED04'],['specialReunion','ED05']])A.equal(E.chooseEnding({specificS:true,[key]:true},{score:90}).id,id);
 A.equal(E.chooseEnding({specificS:true,careValues:true,specialReunion:true},{score:90}).id,'ED05');A.equal(E.chooseEnding({specificS:true,ignored:true,specialReunion:true},{score:95}).id,'ED30');A.ok(!['ED01','ED02','ED03','ED04','ED05'].includes(E.chooseEnding({specificS:true,careValues:true},{score:89.9}).id));
}
console.log('stage6n: contextual R223, boundary, recorded line, replay, specific S classifier passed.');


{
 const v16={...init,policy:16,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},16)};
 const w=E.make(v16),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:3});for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010','T011','T014','T015']){op({type:'talk',id});op({type:'respond',kind:'respect'})}op({type:'break'});op({type:'talk',id:'T074'});A.ok(E.statementFor(w),'mutual safety available');op({type:'express'});op({type:'talk',id:'T085'});A.ok(E.statementFor(w),'memorable exchange after feedback');op({type:'express'});op({type:'promise',value:'accept'});op({type:'finish'});const f=E.finalize(w);A.ok(E.facts(w).specialReunion);A.ok(w.state.evidence.some(e=>e.kind==='mutualSafetyFeedback'));A.equal(f.result.items[60].source,'explicit-safety-feedback-and-observed-gain');A.equal(f.memory[97].status,'metadata');A.deepEqual(E.load(E.save(w)),w);
 const early=E.make({...v16,availableMinutes:1});A.equal(E.step(early,{type:'open',action:1}),true);A.equal(E.step(early,{type:'talk',id:'T001'}),false);
 const late=E.make({...v16,availableMinutes:2});A.equal(E.step(late,{type:'open',action:1}),true);A.equal(E.step(late,{type:'talk',id:'T001'}),true);A.equal(E.step(late,{type:'respond',kind:'pressure'}),true);A.equal(late.state.phase,'boundary');A.equal(E.step(late,{type:'boundary',respect:false}),true);A.equal(E.finalize(late).ending.id,'ED30');
 console.log('stage6o: safety feedback and special reunion semantic route '+f.ending.id+' '+f.result.score+'; time-limit boundary passed.');
}


{
 const v16={...init,policy:16,role:'staff',authorized:true,working:true,availableMinutes:15,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},16)};
 for(const [action,id] of [[1,'ED24'],[17,'ED19']]){const w=E.make(v16),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action});for(const topic of ['T001','T004','T005','T006','T007','T009','T010']){op({type:'talk',id:topic});op({type:'respond',kind:'respect'})}A.equal(w.state.minutes,14);A.equal(E.step(w,{type:'talk',id:'T011'}),false);op({type:'finish'});A.equal(w.state.stopReason,'work-end');A.equal(E.finalize(w).ending.id,id);A.deepEqual(E.load(E.save(w)),w);}
 console.log('stage6o supplemental: ED19 and ED24 reached without starting an unfinished topic.');
}


{
 const v17={...init,policy:17,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},17)};
 const w=E.make(v17),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:3});op({type:'talk',id:'T007'});op({type:'respond',kind:'respect'});op({type:'finish'});const f=E.finalize(w);for(const n of [54,64,71,77])A.equal(f.result.items[n-1].status,'unobserved');A.equal(f.result.items[15].source,'observed-time-respect');A.deepEqual(E.load(E.save(w)),w);
 const staff=E.make({...v17,role:'staff',authorized:true,availableMinutes:15});for(const o of [{type:'open',action:16},{type:'talk',id:'T035'},{type:'express'},{type:'cooperate',value:'check'},...['T001','T004','T005','T006'].flatMap(id=>[{type:'talk',id},{type:'respond',kind:'respect'}]),{type:'finish'}])A.equal(E.step(staff,o),true,JSON.stringify(o));const completed=E.finalize(staff);A.equal(completed.ending.id,'ED13');A.equal(completed.result.items[42].source,'observed-authorized-cooperation-consistent-with-agreement');A.deepEqual(E.load(E.save(staff)),staff);
 const q=E.make(v17);for(const o of [{type:'open',action:1},{type:'talk',id:'T008'},{type:'respond',kind:'listen'},{type:'finish'}])A.equal(E.step(q,o),true);A.equal(E.finalize(q).result.items[53].source,'observed-listening-choices');
 console.log('stage6p: independent scoring, no invented listening/refusal/hobby, staff consistency ED13 '+completed.result.score+' passed.');
}


{
 const v17={...init,policy:17,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},17)};
 const w=E.make(v17);for(const o of [{type:'open',action:1},{type:'talk',id:'T021'},{type:'express'},{type:'finish'}])A.equal(E.step(w,o),true,JSON.stringify(o));const f=E.finalize(w);
 A.ok(f.memory[93].value.observedFactIds.includes('029'));A.equal(f.memory[93].value.requiresSource,true);A.equal(f.memory[97].value.policy,17);A.equal(E.laterRecall(w,'hobby').source,'T021:statement');A.deepEqual(E.load(E.save(w)),w);
 const q=E.load(E.save(w));q.state.history=q.state.history.filter(h=>h.source!=='T021:statement');q.state.observations=q.state.observations.filter(h=>h.source!=='T021:statement');q.state.evidence=q.state.evidence.filter(h=>h.source!=='T021:statement');A.equal(E.laterRecall(q,'hobby'),null);
}
console.log('stage6p supplemental: persisted recall gate, actual source, and replay passed.');


{
 const v18={...init,policy:18,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},18)};
 const w=E.make(v18),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:3});op({type:'talk',id:'T024'});const before=w.state.relationship.信頼度;op({type:'express'});A.equal(w.state.relationship.信頼度,before+2);op({type:'talk',id:'T038'});op({type:'express'});op({type:'finish'});const f=E.finalize(w);A.ok(E.facts(w).lifeWork);A.equal(f.result.items[45].source,'confirmed-shared-life-and-work-values');A.ok(!w.state.evidence.some(e=>e.kind==='verifiedLifeSkill'));A.deepEqual(E.load(E.save(w)),w);
 const q=E.make(v18);for(const o of [{type:'open',action:1},{type:'talk',id:'T038'},{type:'express'},{type:'finish'}])A.equal(E.step(q,o),true,JSON.stringify(o));E.finalize(q);A.equal(E.laterRecall(q,'memory').source,'T038:statement');
}
console.log('stage6q: explicit reciprocity, life/work evidence, and source-specific recall passed.');


{
 const v18={...init,policy:18,role:'customer',working:true,availableMinutes:30,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},18)};
 const w=E.make(v18),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:3});op({type:'talk',id:'T012'});op({type:'express'});for(const id of ['T001','T004','T005','T006']){op({type:'talk',id});op({type:'respond',kind:'respect'})}op({type:'finish'});const f=E.finalize(w);A.equal(f.ending.id,'ED06');A.equal(f.result.score,78.2);A.deepEqual(E.load(E.save(w)),w);
 const q=E.make(v18),act=o=>A.equal(E.step(q,o),true,JSON.stringify(o));act({type:'open',action:3});for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010','T011','T014','T015']){act({type:'talk',id});act({type:'respond',kind:'respect'})}act({type:'break'});for(const id of ['T074','T082','T085']){act({type:'talk',id});A.ok(E.statementFor(q));act({type:'express'})}act({type:'promise',value:'accept'});act({type:'finish'});const g=E.finalize(q);A.equal(g.ending.id,'ED10');A.equal(g.result.score,82.9);A.ok(q.state.evidence.some(e=>e.kind==='mutualTrustFeedback'));A.equal(g.result.items[79].source,'explicit-mutual-understanding-of-trust');A.equal(q.state.relationship.信頼度,54);A.equal(q.state.relationship.安心感,53);A.deepEqual(E.load(E.save(q)),q);
}
console.log('stage6q supplemental: ED06 ordinary witness and reciprocal trust/reunion route passed.');


{
 const v19={...init,policy:19,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},19)};
 const w=E.make(v19),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:3});for(const id of ['T027','T029']){op({type:'talk',id});op({type:'express'})}op({type:'finish'});const f=E.finalize(w);A.equal(f.result.items[34].source,'explicit-ingredient-selection-values');A.equal(f.result.items[35].source,'explicit-mutual-food-care');A.ok(!w.state.evidence.some(e=>e.kind==='verifiedLifeSkill'));A.equal(E.laterRecall(w,'memory').source,'T027:statement');A.deepEqual(E.load(E.save(w)),w);
 const q=E.make({...v19,profile:{joy:1,safety:1,curiosity:99,gratitude:1,cooperation:1,shyness:1,neutral:1,surprise:1,busy:0,guard:0}});A.equal(E.step(q,{type:'open',action:23}),true);A.equal(q.state.openingReaction,'R223');A.equal(q.state.phase,'boundary');A.ok(q.state.history.some(h=>h.line.includes('どうして、もう少し親しくなりたいと思ったんですか？')));A.equal(E.step(q,{type:'boundary',respect:false}),true);A.equal(E.finalize(q).ending.id,'ED30');A.deepEqual(E.load(E.save(q)),q);
}
console.log('stage6r: official reaction R223 and food-values evidence/recall passed.');


{
 const v20={...init,policy:20,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},20)};
 const w=E.make(v20),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:1});op({type:'talk',id:'T008'});op({type:'respond',kind:'listen'});op({type:'finish'});const f=E.finalize(w);A.ok(w.state.impressions.some(x=>x.id==='I41'&&x.name==='一般的なお客様'));A.ok(!w.state.impressions.some(x=>x.id==='I40'));A.equal(f.memory[61].value.length,100);A.equal(f.memory[61].value[2].name,'怒り');A.equal(f.memory[61].value[2].observed,false);A.equal(f.memory[61].value[73].name,'傾聴への安心感');A.equal(f.memory[61].value[73].observed,true);A.deepEqual(E.load(E.save(w)),w);
 const q=E.make({...v20,profile:{joy:1,safety:1,curiosity:1,gratitude:1,cooperation:1,shyness:1,neutral:1,surprise:1,busy:0,guard:99}});A.equal(E.step(q,{type:'open',action:7}),true);A.equal(q.state.openingReaction,'R070');A.ok(q.state.history.some(x=>x.line.includes('アレルギー')));A.equal(q.state.phase,'conversation');A.equal(E.step(q,{type:'finish'}),true);A.deepEqual(E.load(E.save(q)),q);
 const r=E.make(v20);A.equal(E.step(r,{type:'open',action:23}),true);A.equal(E.step(r,{type:'boundary',respect:false}),true);A.equal(E.finalize(r).ending.id,'ED30');A.ok(r.state.impressions.some(x=>x.id==='I49'&&x.name==='相手の希望を尊重しない人'));A.deepEqual(E.load(E.save(r)),r);
}
console.log('stage6s: official impression IDs, source-aware psychology snapshot, and food safety contextual response passed.');


{
 const v20={...init,policy:20,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},20)};
 for(let n=101;n<=110;n++){
 const id='T'+n,w=E.make(v20),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:3});if(!E.engine.groups(w.state).some(g=>E.engine.choices(w.state,g).some(t=>t.id===id))){for(const k of ['T001','T004','T005','T006','T007','T008','T009','T010','T011','T014','T015']){op({type:'talk',id:k});op({type:'respond',kind:'respect'})}op({type:'break'});}
 A.ok(E.engine.groups(w.state).some(g=>E.engine.choices(w.state,g).some(t=>t.id===id)),id);op({type:'talk',id});if(n===108){op({type:'express'});}else op({type:'respond',kind:'listen'});op({type:'finish'});const f=E.finalize(w);A.ok(w.state.history.filter(h=>h.topicId===id&&h.speaker==='mashiro').length>=2);if(n===108){A.equal(f.result.items[49].source,'explicit-mutual-life-principle');A.equal(E.laterRecall(w,'memory').source,'T108:statement');}A.deepEqual(E.load(E.save(w)),w);
 }const old=E.make({...v20,policy:19});A.equal(E.step(old,{type:'open',action:3}),true);A.equal(E.step(old,{type:'talk',id:'T101'}),false);
}
console.log('stage6s supplemental: ten official topic additions visible and replayable.');


{
 const v21={...init,policy:21,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},21),npcBaseline:{anger:5,energy:85}};
 for(const id of ['T111','T112','T113']){const w=E.make(v21),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));op({type:'open',action:3});for(const k of ['T001','T004','T005','T006','T007','T008','T009','T010']){op({type:'talk',id:k});op({type:'respond',kind:'respect'})}op({type:'break'});A.ok(E.engine.groups(w.state).some(g=>E.engine.choices(w.state,g).some(t=>t.id===id)));op({type:'talk',id});op(id==='T112'?{type:'express'}:{type:'respond',kind:'listen'});op({type:'finish'});const f=E.finalize(w);A.equal(f.memory[61].value[2].value,5);A.equal(f.memory[61].value[80].value,15);A.equal(f.memory[60].value[2].source,'npc-daily-state:anger');A.equal(f.memory[61].value[67].observed,false);if(id==='T112')A.equal(E.laterRecall(w,'memory').source,'T112:statement');A.deepEqual(E.load(E.save(w)),w)}
 for(const cooking of [0,20]){const w=E.make({...v21,abilities:{cooking}});A.equal(E.step(w,{type:'open',action:3}),true);A.equal(E.step(w,{type:'talk',id:'T104'}),true);A.equal(!!E.statementFor(w),cooking>0);A.equal(E.step(w,cooking>0?{type:'express'}:{type:'respond',kind:'listen'}),true);A.equal(E.step(w,{type:'finish'}),true);const f=E.finalize(w);A.ok(!w.state.evidence.some(e=>e.kind==='verifiedCooking'));if(cooking>0){A.equal(E.laterRecall(w,'memory').source,'T104:statement');A.equal(f.memory[26].status,'reported');}A.deepEqual(E.load(E.save(w)),w)}
 const q=E.make({...v21,role:'staff',authorized:true,availableMinutes:15});for(const o of [{type:'open',action:16},{type:'talk',id:'T035'},{type:'express'},{type:'cooperate',value:'check'},...['T001','T004','T005','T006'].flatMap(id=>[{type:'talk',id},{type:'respond',kind:'respect'}]),{type:'finish'}])A.equal(E.step(q,o),true,JSON.stringify(o));const f=E.finalize(q);A.equal(f.ending.id,'ED13');A.equal(f.memory[61].value[23].value,80);A.ok(q.state.impressions.some(x=>x.id==='I13'));A.ok(q.state.impressions.some(x=>x.id==='I15'));A.deepEqual(E.load(E.save(q)),q);
}
console.log('stage6t: three formal topics, measured baseline, cooking report, work impressions and psychology passed.');


// Stage 6, round 21: exact source-to-ledger audit, not behavior/release certification.
{
 const fs=require('node:fs'),path=require('node:path');
 const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
 const audit=(src,d,engineText,A)=>{
 const sections={Q003:"採用項目",Q006:"採用第一印象",Q007:"採用会話話題",Q008:"採用心理項目"};
 A.equal(d.releaseReady,false);
 let count=0;
 for(const [q,label] of Object.entries(sections)){
  const line=src.split("\n").find(x=>x.startsWith("Our Blue Days EVENT 0013 "+q+"："));
  A.ok(line,q);const names=line.split(label+"：")[1].split("。追加設定：")[0].split("、");
  A.deepEqual(d.rows[q].map(r=>r.name),names,q+" exact adopted wording and order");
  A.equal(new Set(d.rows[q].map(r=>r.id)).size,names.length,q+" unique IDs");count+=names.length;
 }
 const line=src.split("\n").find(x=>x.startsWith("Our Blue Days EVENT 0013 Q005："));
 const cats=line.split("採用反応分類：")[1].split("。採用個別反応：")[0].split("、");
 A.deepEqual(d.reactionCategories,cats);
 const groups=line.split("採用個別反応：")[1].split("。追加設定：")[0].split("；");
 A.equal(groups.length,24);let i=0;
 for(const group of groups){const [action,body]=group.split("：");const names=body.split("／");A.equal(names.length,10);
 for(const [j,name] of names.entries()){const r=d.rows.Q005[i++];A.equal(r.id,"R"+String(i).padStart(3,"0"));A.equal(r.action,action);A.equal(r.name,name);A.equal(r.category,cats[j]);A.equal(r.runtimeCategory,cats[j]);}
 }
 A.equal(i,240);A.equal(d.rows.Q005.length,240);count+=i;A.equal(count,590);A.equal(d.sourceRecovered,count);
 let adjusted=0;
 for(const r of d.rows.Q005){const key=["policy22Line","policy21Line","policy20Line","policy19Line"].find(k=>typeof r[k]==="string");if(!key)continue;adjusted++;A.ok(engineText.includes(JSON.stringify(r.id)+":"+JSON.stringify(r[key])),r.id+" documented revised dialogue must occur in stage3");}
 A.equal(adjusted,240,"all reaction dialogue references; behavioral audit remains open");
};
 audit(read('docs/event-0013-recovered-official-source.md'),JSON.parse(read('data/event-0013-official-traceability.json')),read('data/event-0013-stage3.cjs'),A);
 console.log('stage6u: 590 exact source rows, 240 reaction identities/categories and 240 documented dialogue mappings checked; behavioral audit remains open.');
}

// Revision 22: new encounter text only; old policy21 saves replay without the flag.
{
 const rows=require('../data/event-0013-official-traceability.json').rows.Q005;
 const categories=['joy','safety','curiosity','gratitude','cooperation','shyness','neutral','surprise','busy','guard'];
 const witnesses=new Set();
 for(const role of ['customer','new','staff'])for(const [category,key] of categories.entries())for(let action=1;action<=24;action++){
  const ctx={...init,policy:21,role,authorized:role!=='customer',crowded:category===8,profile:Object.fromEntries(categories.map(k=>[k,k===key?100:0]))};
  const old=E.make(ctx),w=E.make({...ctx,dialogueRevision:22});
  const op={type:'open',action};const a=E.step(old,op),b=E.step(w,op);A.equal(a,b);if(!b)continue;
  A.equal(w.state.openingReaction,old.state.openingReaction);A.equal(w.state.phase,old.state.phase);
  const row=rows.find(r=>r.id===w.state.openingReaction);const shown=w.state.history.find(h=>h.reactionId===row.id).line;
  if(row.policy22Line){A.equal(shown,row.policy22Line);witnesses.add(row.id);}
  else A.equal(shown,old.state.history.find(h=>h.reactionId===row.id).line);
  A.deepEqual(E.load(E.save(old)),old);A.deepEqual(E.load(E.save(w)),w);
 }
 A.ok(witnesses.size>100,'synthetic category witness coverage');
 console.log('stage6v revision22: '+witnesses.size+'/151 new lines observed in synthetic category fixtures; phase/ID and replay preserved; not life-route coverage.');
}

// Stage6w: compare all 240 selected reaction IDs and lines; artificial profiles are not ordinary life routes.
{
 const rows=require('../data/event-0013-official-traceability.json').rows.Q005;
 const cats=['joy','safety','curiosity','gratitude','cooperation','shyness','neutral','surprise','busy','guard'];
 const ids=new Set();
 for(const role of ['customer','staff'])for(const [category,key] of cats.entries())for(let action=1;action<=24;action++){
  const ctx={...init,policy:21,dialogueRevision:22,psychologyRevision:23,role,authorized:role==='staff',working:true,crowded:category===8,profile:Object.fromEntries(cats.map(k=>[k,k===key?100:0]))};
  const w=E.make(ctx);if(!E.engine.canOpen(w.state,action))continue;
  A.equal(E.step(w,{type:'open',action}),true);
  const id=w.state.openingReaction,row=rows.find(r=>r.id===id);
  A.equal(id,'R'+String((action-1)*10+category+1).padStart(3,'0'));
  A.equal(w.state.history.find(h=>h.reactionId===id).line,row.policy22Line||row.policy21Line||row.policy20Line||row.policy19Line);
  ids.add(id);if(w.state.phase==='boundary')A.equal(E.step(w,{type:'boundary',respect:true}),true);else if(w.state.phase!=='ended')A.equal(E.step(w,{type:'finish'}),true);
  const final=E.finalize(w);A.equal(final.memory[11].value.line,w.state.history.find(h=>h.reactionId===id).line);
  A.deepEqual(E.load(E.save(w)),w);
 }
 A.equal(ids.size,240);
 console.log('stage6w: 240/240 synthetic reaction IDs, exact lines, final memory and save replay.');
}
{
 const ctx={...init,policy:21,dialogueRevision:22,psychologyRevision:23,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},21)};
 const old=E.make({...ctx,psychologyRevision:undefined});A.ok(!Object.hasOwn(old.state.psychology,'共感性'));
 const w=E.make(ctx);A.equal(w.state.psychology['共感性'],null);A.equal(w.state.psychology['嫉妬心'],undefined);
 for(const op of [{type:'open',action:3},{type:'talk',id:'T029'},{type:'express'},{type:'finish'}])A.equal(E.step(w,op),true,JSON.stringify(op));
 const f=E.finalize(w);A.equal(f.memory[61].value[10].value,75);A.equal(f.memory[61].value[10].source,'T029:statement');A.equal(f.memory[61].value[11].value,80);A.equal(f.memory[60].value[10].observed,false);A.equal(f.memory[61].value[67].observed,false);A.deepEqual(E.load(E.save(w)),w);
 const staff=E.make({...ctx,role:'staff',authorized:true,availableMinutes:15});
 for(const op of [{type:'open',action:16},{type:'talk',id:'T035'},{type:'express'},{type:'cooperate',value:'check'},...['T001','T004','T005','T006'].flatMap(id=>[{type:'talk',id},{type:'respond',kind:'respect'}]),{type:'finish'}])A.equal(E.step(staff,op),true,JSON.stringify(op));
 A.ok(staff.state.impressions.some(x=>x.id==='I20'));A.equal(E.finalize(staff).ending.id,'ED13');A.deepEqual(E.load(E.save(staff)),staff);
 console.log('stage6w: source-tagged psychological channels, authorized teamwork impression, old revision separation.');
}

// Stage6x: actual topic lines, recorded psychology and independently reported household experience.
{
 const ctx={...init,policy:21,dialogueRevision:22,psychologyRevision:23,lifeRevision:24,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},21)};
 const w=E.make(ctx),op=o=>A.equal(E.step(w,o),true,JSON.stringify(o));
 op({type:'open',action:3});op({type:'talk',id:'T028'});A.ok(w.state.history.find(h=>h.topicId==='T028'&&h.speaker==='mashiro').line.includes('焦がして'));op({type:'respond',kind:'listen'});A.ok(w.state.history.at(-1).line.includes('火加減や時間'));op({type:'talk',id:'T021'});op({type:'express'});op({type:'finish'});let f=E.finalize(w);A.equal(f.memory[61].value[37].source,'T021:statement');A.equal(f.memory[61].value[37].value,70);A.equal(f.memory[61].value[67].observed,false);A.deepEqual(E.load(E.save(w)),w);
 for(const life of [0,15]){
  const q=E.make({...ctx,abilities:{life}}),act=o=>A.equal(E.step(q,o),true,JSON.stringify(o));act({type:'open',action:3});
  for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010']){act({type:'talk',id});act({type:'respond',kind:'respect'});}
  act({type:'break'});act({type:'talk',id:'T049'});A.equal(!!E.statementFor(q),life>0);act(life>0?{type:'express'}:{type:'respond',kind:'listen'});act({type:'finish'});const f=E.finalize(q);A.equal(f.memory[61].value[35].observed,life>0);if(life>0)A.equal(f.memory[61].value[35].source,'T049:statement');A.ok(!q.state.evidence.some(e=>e.kind==='verifiedLifeSkill'));A.deepEqual(E.load(E.save(q)),q);
 }
 const old=E.make({...ctx,lifeRevision:undefined});A.ok(!Object.hasOwn(old.state.psychology,'生活能力への関心'));A.equal(E.step(old,{type:'open',action:3}),true);A.equal(E.step(old,{type:'talk',id:'T028'}),true);A.ok(!old.state.history.some(h=>h.line.includes('焦がして')));A.deepEqual(E.load(E.save(old)),old);
 console.log('stage6x: formal topic, source-tagged cooking rapport, household experience report and legacy replay.');
}

// Stage6y: ensure a reported common hobby produces a source-backed observation, while listening alone does not.
{
 const ctx={...init,policy:21,dialogueRevision:22,psychologyRevision:23,lifeRevision:24,psychologyRevision25:25,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},21)};
 for(const kind of ['express','listen']){
  const w=E.make(ctx);for(const op of [{type:'open',action:3},{type:'talk',id:'T021'},kind==='express'?{type:'express'}:{type:'respond',kind:'listen'},{type:'talk',id:'T008'},{type:'respond',kind:'respect'},{type:'finish'}])A.equal(E.step(w,op),true,JSON.stringify(op));
  const f=E.finalize(w);A.equal(f.memory[61].value[37].observed,kind==='express');if(kind==='express')A.equal(f.memory[61].value[37].source,'T021:statement');
  A.ok(f.memory[61].value[98].observed);A.ok(f.memory[61].value[98].source.startsWith('choice:'));A.equal(f.memory[61].value[67].observed,false);A.deepEqual(E.load(E.save(w)),w);
 }
 const old=E.make({...ctx,psychologyRevision25:undefined});A.ok(!Object.hasOwn(old.state.psychology,'心理状態の時間変化'));
 console.log('stage6y: verified hobby evidence normalization, time-change observation and negative witness.');
}

// Stage6z: distinguish shared food culture from listening; recall only an actually reported household fact.
{
 const ctx={...init,policy:21,dialogueRevision:22,psychologyRevision:23,lifeRevision:24,psychologyRevision25:25,detailRevision25:25,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},21)};
 for(const kind of ['express','listen']){
  const w=E.make(ctx),act=o=>A.equal(E.step(w,o),true,JSON.stringify(o));
  act({type:'open',action:3});act({type:'talk',id:'T030'});A.ok(w.state.history.find(h=>h.topicId==='T030'&&h.speaker==='mashiro').line.includes('季節の食材'));
  act(kind==='express'?{type:'express'}:{type:'respond',kind:'listen'});act({type:'talk',id:'T008'});act({type:'respond',kind:'respect'});act({type:'finish'});
  const f=E.finalize(w);A.equal(f.memory[61].value[32].observed,kind==='express');if(kind==='express')A.equal(f.memory[61].value[32].source,'T030:statement');
  A.equal(w.state.impressions.some(i=>i.id==='I27'),kind==='express');A.ok(f.memory[61].value[90].observed);A.equal(f.memory[61].value[67].observed,false);A.deepEqual(E.load(E.save(w)),w);
 }
 const q=E.make({...ctx,abilities:{life:15}}),act=o=>A.equal(E.step(q,o),true,JSON.stringify(o));act({type:'open',action:3});for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010']){act({type:'talk',id});act({type:'respond',kind:'respect'});}
 act({type:'break'});act({type:'talk',id:'T049'});act({type:'express'});act({type:'finish'});E.finalize(q);A.equal(E.laterRecall(q,'memory').source,'T049:statement');A.deepEqual(E.load(E.save(q)),q);
 const tampered=E.load(E.save(q));tampered.state.history=tampered.state.history.filter(h=>h.source!=='T049:statement');tampered.state.observations=tampered.state.observations.filter(h=>h.source!=='T049:statement');tampered.state.evidence=tampered.state.evidence.filter(h=>h.source!=='T049:statement');A.equal(E.laterRecall(tampered,'memory'),null);
 const old=E.make({...ctx,detailRevision25:undefined});A.ok(!Object.hasOwn(old.state.psychology,'心理変化の速度'));
 console.log('stage6z: shared food culture positive/negative, speed observation and actual household recall.');
}

// Stage6aa: separate context/coverage metadata from measured emotion and skill claims.
{
 const ctx={...init,policy:21,dialogueRevision:22,psychologyRevision:23,lifeRevision:24,psychologyRevision25:25,detailRevision25:25,auditRevision26:26,profile:E.engine.profileFromNPC({emotions:{happiness:65,stress:15,sadness:8,anger:5,loneliness:15},energy:85},21)};
 for(const crowded of [false,true]){
  const w=E.make({...ctx,crowded,working:true,abilities:{cooking:20}});A.equal(E.step(w,{type:'open',action:10}),true);A.equal(w.state.psychology['勤務状態による心理補正'],100);A.equal(w.state.psychology['混雑度による心理補正'],crowded?100:0);A.equal(w.state.psychology['能力値による心理補正'],crowded?null:2);if(w.state.phase==='boundary')A.equal(E.step(w,{type:'boundary',respect:true}),true);else if(w.state.phase!=='ended')A.equal(E.step(w,{type:'finish'}),true);const f=E.finalize(w);A.equal(f.memory[61].value[99].value,f.memory[61].value.slice(0,99).filter(x=>x.observed).length);A.equal(f.memory[61].value[67].observed,false);A.deepEqual(E.load(E.save(w)),w);
 }
 for(const life of [0,15]){
  const q=E.make({...ctx,abilities:{life}}),act=o=>A.equal(E.step(q,o),true,JSON.stringify(o));act({type:'open',action:3});for(const id of ['T001','T004','T005','T006','T007','T008','T009','T010']){act({type:'talk',id});act({type:'respond',kind:'respect'});}
  act({type:'break'});act({type:'talk',id:'T049'});act(life?{type:'express'}:{type:'respond',kind:'listen'});act({type:'finish'});const f=E.finalize(q);A.equal(f.result.items[36].status,'unobserved');A.equal(f.result.items[95].status,life?'metadata':'unobserved');if(life){A.equal(f.result.items[95].value.practicalSkillVerified,false);A.deepEqual(f.memory[97].value.reportSources,['T049:statement']);}A.deepEqual(E.load(E.save(q)),q);
  const snap=f.memory[61].value;A.equal(snap.length,100);A.equal(new Set(snap.map(x=>x.id)).size,100);for(const x of snap){A.equal(x.observed,Number.isFinite(x.value));A.equal(x.observed,typeof x.source==='string');if(x.observed)A.ok(x.value>=0&&x.value<=100);}
 }
 const old=E.make({...ctx,auditRevision26:undefined});A.ok(!Object.hasOwn(old.state.psychology,'イベント終了時の心理記録'));
 console.log('stage6aa: context modifiers, 100-row snapshot, experience report audit and legacy separation.');
}
