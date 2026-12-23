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

require('../data/event-0004-approved-special.js');
require('../data/event-0004-detail.js');
const A=globalThis.OBD_EVENT0004_APPROVED, D=globalThis.OBD_EVENT0004_DETAIL, S=globalThis.OBD_EVENT0004_APPROVED_SPECIAL;
assert.equal(A.openings.length,24);assert.equal(A.endings.length,15);
assert.equal(A.endings.reduce((n,t)=>n+t.pairs.length,0),45);
assert.equal(S.length,24);assert.equal(S.reduce((n,t)=>n+t.pairs.length,0),120);
assert.equal(S.reduce((n,t)=>n+t.alternatives.length,0),48);
assert.equal(S.filter(t=>t.context==='home').length,1);
assert.equal(D.psychology.length,40);assert.equal(D.impressions.length,30);
assert.equal(D.initialImpressions()[18],10);assert.equal(D.strength(100),4);
for(let j=0;j<24;j++){const a=E.blank();assert(E.act(a,'opening',j));assert.equal(a.history[0].player,A.openings[j].player);assert.equal(a.history[0].line,A.openings[j].reply);}
for(const t of S)for(let choice=0;choice<3;choice++){
 let c=D.dialogueStart(t.id);assert.equal(D.dialogueStep(c,1),null);
 while(c.status==='active')c=D.dialogueStep(c,c.round===2?choice:0);
 const stop=choice===2&&['s17','s30','s40'].includes(t.id);
 assert.equal(c.history.length,stop?3:5);assert.equal(c.status,stop?'stopped':'completed');
 assert.equal(c.history[2].player,choice?t.alternatives[choice-1][0]:t.pairs[2][0]);assert.equal(D.dialogueStep(c),null);
}
const base=()=>({walkStarted:true,stats:{...E.initial},initial:{...E.initial},psychology:{},impressions:D.initialImpressions(),initialImpressions:D.initialImpressions()});
const witnesses2=[
{},
{positiveFriendshipCount:2,stats:{friendship:98}},
{newValidAgreement:true},
{childhoodTopicCount:2,psychology:{34:40}},
{deepDialogue:true,stats:{trust:93},impressions:{3:88}},
{flutterEvidence:true,stats:{latentLove:37},psychology:{9:30}},
{newSideDiscovered:true,impressions:{18:14}},
{mixedFeelingRecorded:true,stats:{latentLove:39},psychology:{16:40}},
{nearHome:true,stats:{latentLove:37},psychology:{15:50}},
{unsaidTopicCompleted:true,unsaidUnresolved:true},
{lonelyReason:true,psychology:{26:35}},
{openIssue:true,psychology:{31:40}},
{openIssue:true,stats:{trust:85,changeAnxiety:50}},
{repairConfirmed:true},
{walkStarted:false}
];
for(let j=0;j<15;j++){const a=base(),b=witnesses2[j];assert.equal(D.ending({...a,...b,stats:{...a.stats,...b.stats}}),j+1);}
assert.equal(D.ending({...base(),walkStarted:false,newValidAgreement:true}),15);
assert.equal(D.ending({...base(),openIssue:true,repairConfirmed:true,psychology:{31:40},newValidAgreement:true}),12);
assert.equal(D.ending({...base(),stats:{...E.initial,latentLove:39},psychology:{16:40}}),1);
assert.equal(D.ending({...base(),unsaidTopicCompleted:true}),1);
assert.equal(D.ending({...base(),repairConfirmed:true,openIssue:true}),1);
for(const [n,r] of [[0,'D'],[39,'D'],[40,'C'],[59,'C'],[60,'B'],[74,'B'],[75,'A'],[89,'A'],[90,'S'],[100,'S']])assert.equal(D.rank(n),r);
console.log('Approved data: 24 openings, 24 special topics / 72 branch paths, 15 ending scripts, 40 psychology, 30 impressions; isolated ending predicate 15 fixtures passed');

// Schema-2 candidate: real action paths and replay; old schema tested above.
require('../data/event-0004-runtime.js');
const V=globalThis.OBD_EVENT0004_CORE;
assert.equal(V.registry.length,100);
assert.equal(V.registry.filter(t=>t.source==='approved').length,24);
assert.equal(V.catalog.filter(t=>t.source==='provisional').length,49);
assert.equal(V.registry.filter(t=>t.source==='missing').length,76);
const startV=o=>{const a=V.blank();assert(V.act(a,'opening',o));if(a.status==='active')assert(V.act(a,'invite',true));return a;};
const playV=(a,id,b=0)=>{assert(V.act(a,'topic',{id}));while(a.phase==='dialogue')assert(V.act(a,'next',a.cursor.round===2?b:0));};
let v=startV(7);
assert.equal(Object.keys(v.psychology).length,40);assert.equal(Object.keys(v.impressions).length,30);
assert(!V.available(v).some(t=>['s26','s30','s31','s40'].includes(t.id)));
assert(V.available(v).some(t=>t.id==='s17'));
assert(V.act(v,'topic',{id:'s17'}));assert(V.act(v,'next',0));
assert.deepEqual(V.restore(V.snapshot(v)),v);
assert(V.act(v,'next',2));assert.equal(v.phase,'walk');assert.equal(v.history.filter(x=>x.id==='s17').length,3);
assert(!V.act(v,'topic',{id:'s17'}));assert.equal(v.stats.awareness,0);
assert(!V.act(v,'topic',{id:'s40'}));assert(!V.act(v,'topic',{id:'s31'}));assert(!V.act(v,'topic',{id:'fake'}));
v=startV(7);playV(v,'s17');assert.equal(v.history.filter(x=>x.id==='s17').length,5);assert.equal(v.walkSeconds,150);assert(v.psychology[9]>=30);
v=startV(16);playV(v,'s25',1);assert.equal(v.history.filter(x=>x.id==='s25').length,5);
v=startV(23);assert.equal(v.ending,14);assert.equal(v.history.length,1);
v=startV(0);playV(v,'n58');assert.equal(v.promise,false);assert.equal(v.evidence.newValidAgreement,undefined);
const actualPaths={"1":[["opening",17],["invite",true],["topic",{"id":"n20"}],["silence",null],["topic",{"id":"n24"}],["silence",null],["topic",{"id":"n41"}],["silence",null],["topic",{"id":"n04"}],["topic",{"id":"n49"}],["topic",{"id":"n21"}],["topic",{"id":"n35"}],["silence",null],["silence",null],["silence",null],["topic",{"id":"n52"}],["silence",null],["silence",null],["topic",{"id":"n58"}],["topic",{"id":"n59"}],["silence",null],["silence",null],["silence",null],["leave",null]],"2":[["opening",8],["invite",true],["topic",{"id":"n25"}],["silence",null],["topic",{"id":"n53"}],["silence",null],["topic",{"id":"n26"}],["silence",null],["topic",{"id":"n24"}],["silence",null],["silence",null],["silence",null],["silence",null],["silence",null],["silence",null],["topic",{"id":"n22"}],["topic",{"id":"n13"}],["topic",{"id":"n10"}],["topic",{"id":"n27"}],["silence",null],["topic",{"id":"n57"}],["silence",null],["silence",null],["silence",null],["closeNext",null],["closeNext",null]],"4":[["opening",10],["invite",true],["topic",{"id":"n20"}],["silence",null],["silence",null],["silence",null],["topic",{"id":"n39"}],["topic",{"id":"n10"}],["topic",{"id":"n44"}],["topic",{"id":"n56"}],["topic",{"id":"n16"}],["topic",{"id":"n13"}],["silence",null],["silence",null],["silence",null],["silence",null],["topic",{"id":"n09"}],["silence",null],["topic",{"id":"n19"}],["silence",null],["silence",null],["topic",{"id":"n45"}],["silence",null],["silence",null],["closeNext",null],["closeNext",null]],"5":[["opening",12],["invite",true],["topic",{"id":"n37"}],["topic",{"id":"n27"}],["silence",null],["topic",{"id":"n60"}],["silence",null],["topic",{"id":"n32"}],["topic",{"id":"n30"}],["silence",null],["topic",{"id":"n35"}],["topic",{"id":"n52"}],["topic",{"id":"n54"}],["silence",null],["topic",{"id":"n09"}],["topic",{"id":"n02"}],["silence",null],["topic",{"id":"n21"}],["topic",{"id":"n17"}],["silence",null],["silence",null],["leave",null]],"6":[["opening",7],["invite",true],["topic",{"id":"n53"}],["silence",null],["topic",{"id":"n54"}],["topic",{"id":"n04"}],["leave",null]],"8":[["opening",0],["invite",true],["topic",{"id":"n13"}],["silence",null],["silence",null],["topic",{"id":"n21"}],["topic",{"id":"n20"}],["topic",{"id":"n51"}],["silence",null],["topic",{"id":"n34"}],["silence",null],["silence",null],["silence",null],["silence",null],["silence",null],["silence",null],["topic",{"id":"n23"}],["topic",{"id":"n17"}],["topic",{"id":"s19"}],["next",0],["next",1],["next",0],["next",0],["silence",null],["topic",{"id":"n38"}],["topic",{"id":"n58"}],["leave",null]],"9":[["opening",6],["invite",true],["silence",null],["silence",null],["topic",{"id":"n01"}],["topic",{"id":"n49"}],["silence",null],["silence",null],["topic",{"id":"n07"}],["silence",null],["topic",{"id":"n32"}],["silence",null],["topic",{"id":"n60"}],["topic",{"id":"s32"}],["next",0],["next",2],["next",0],["next",0],["silence",null],["silence",null],["topic",{"id":"n25"}],["topic",{"id":"n04"}],["silence",null],["silence",null],["silence",null],["topic",{"id":"s24"}],["next",0],["next",2],["next",0],["next",0],["closeNext",null],["closeNext",null]],"10":[["opening",11],["invite",true],["topic",{"id":"n32"}],["topic",{"id":"n09"}],["silence",null],["silence",null],["topic",{"id":"n42"}],["topic",{"id":"n41"}],["silence",null],["topic",{"id":"s38"}],["next",0],["next",0],["next",0],["next",0],["topic",{"id":"s23"}],["next",0],["next",2],["next",0],["next",0],["topic",{"id":"n49"}],["topic",{"id":"n53"}],["silence",null],["silence",null],["silence",null],["silence",null],["topic",{"id":"s17"}],["next",0],["next",2],["silence",null],["topic",{"id":"n38"}],["silence",null],["silence",null],["closeNext",null],["closeNext",null]],"11":[["opening",1],["invite",true],["silence",null],["topic",{"id":"n44"}],["topic",{"id":"n01"}],["topic",{"id":"n37"}],["silence",null],["silence",null],["silence",null],["topic",{"id":"n23"}],["leave",null]],"15":[["opening",20]]};
for(const [ed,log] of Object.entries(actualPaths)){const a=V.blank();for(const [k,val] of log)assert(V.act(a,k,val));assert.equal(a.ending+1,Number(ed));assert.equal(a.status,'result');assert(a.walkSeconds<=1680);assert.deepEqual(V.restore(V.snapshot(a)),a);}
const oldRaw=E.snapshot(E.blank());assert.equal(V.restore(oldRaw).schema,1);
let seed2=517;const rand2=()=>{seed2=(Math.imul(seed2,1664525)+1013904223)>>>0;return seed2/4294967296;};
const reached=new Set();for(let j=0;j<1500;j++){const a=startV(j%24);let limit=0;while(a.status==='active'&&limit++<100){const av=V.available(a);assert(a.phase==='closing'?V.act(a,'closeNext'):a.phase==='dialogue'?V.act(a,'next',a.cursor.round===2?Math.floor(rand2()*3):0):av.length&&rand2()<.55?V.act(a,'topic',{id:av[Math.floor(rand2()*av.length)].id}):rand2()<.08?V.act(a,'leave'):V.act(a,'silence'));}assert.equal(a.status,'result');assert(a.walkSeconds<=1680);assert.equal(a.stats.awareness,0);assert.deepEqual(V.restore(V.snapshot(a)),a);reached.add(a.ending+1);}
for(const id of Object.keys(actualPaths).map(Number))assert(reached.has(id));
console.log('Schema-2: 1500 deterministic runs, actual ending paths '+[...reached].sort((a,b)=>a-b).join(',')+'; save roundtrip and 28-minute movement bound passed');

// Import validation and reusable 5-exchange engine for recovered normal/early special text.
// Deliberate test-only fixture, never persisted or counted as approved production content.
const normalFixture={id:'n01',title:'入学式の感想',approval:'TEST-ONLY',pairs:Array.from({length:5},(_,i)=>['テスト主人公'+i,'テスト美咲'+i]),alternatives:[['テスト選択A','テスト返答A','テスト心理'],['テスト選択B','テスト返答B','テスト心理']],kind:'neutral'};
globalThis.OBD_EVENT0004_APPROVED_NORMAL=[normalFixture];
let cur=D.dialogueStart('n01');for(let i=0;i<5;i++)cur=D.dialogueStep(cur,i===2?1:0);
assert.equal(cur.status,'completed');assert.equal(cur.history[2].reply,'テスト返答A');assert.equal(cur.history.length,5);
delete globalThis.OBD_EVENT0004_APPROVED_NORMAL;
console.log('Shared dialogue cursor supports recovered normal text; test-only fixture removed');

require('../data/event-0004-memory.js');
const M=globalThis.OBD_EVENT0004_MEMORY;
const main=V.blank();assert(V.act(main,'opening',23));main.status='completed';main.phase='completed';
const beforeMain=JSON.stringify(main), replay=M.startReplay(main);assert(replay!==main);assert(V.act(replay,'opening',7));assert(V.act(replay,'invite',true));playV(replay,'s17');assert(V.act(replay,'leave'));
assert.equal(JSON.stringify(main),beforeMain);assert(M.archiveReplay(main,replay));assert(!M.archiveReplay(main,replay));const afterMain=JSON.parse(JSON.stringify(main));delete afterMain.replays;assert.equal(JSON.stringify(afterMain),beforeMain);assert(M.collection(main,main.replays).includes('e:'+replay.ending));assert.deepEqual(M.normalizeReplays(main,main.replays),main.replays);
assert.equal(M.normalizeReplays(main,[{schema:2,at:main.at,log:[['topic',{id:'fake'}]]}]).length,0);
const inspected=M.inspect(replay);assert(inspected.records.some(m=>m.id==='topic:s17'&&m.lines.length===5));assert.equal(M.recallable({minute:0,importance:20},31*1440),false);assert(M.recallable({minute:0,importance:20,unresolved:true},1000*1440));
replay.status='completed';replay.phase='completed';const ctx={playerHome:true,misakiHome:true,contact:true,day:0,busy:false};assert(M.homeEligible(replay,ctx));for(const k of ['playerHome','misakiHome','contact'])assert(!M.homeEligible(replay,{...ctx,[k]:false}));assert(!M.homeEligible(replay,{...ctx,day:1}));assert(!M.homeEligible(main,ctx));assert.equal(M.homeRestore([0,0,2]).status,'stopped');assert.equal(M.homeRestore([0,0,2,0]),null);assert.equal(M.homeRestore([0,0,0,0,0]).status,'completed');
console.log('Q070 replay isolation, collection deduplication, memory recall and home-only S40 guards passed');

const hurt=startV(8);assert(!V.act(hurt,'repair'));assert(V.act(hurt,'hurtJoke'));assert(hurt.conflict);assert(!V.act(hurt,'hurtJoke'));assert(!V.act(hurt,'repair'));assert(V.act(hurt,'leave'));assert.equal(hurt.ending,11);assert.deepEqual(V.restore(V.snapshot(hurt)),hurt);
const repaired=startV(8);assert(V.act(repaired,'hurtJoke'));while(repaired.walkSeconds<1440)assert(V.act(repaired,'silence'));assert(V.available(repaired).some(t=>t.id==='s26'));playV(repaired,'s26',0);assert(repaired.conflict);assert(repaired.evidence.apologyAcknowledged);assert(V.act(repaired,'repair'));assert(!repaired.conflict);assert(!V.act(repaired,'repair'));assert(V.act(repaired,'leave'));assert.equal(repaired.ending,13);assert.deepEqual(V.restore(V.snapshot(repaired)),repaired);
const held=startV(8);assert(V.act(held,'hurtJoke'));while(held.walkSeconds<1440)assert(V.act(held,'silence'));playV(held,'s26',1);assert(held.conflict);assert(!V.act(held,'repair'));assert(V.act(held,'leave'));assert.equal(held.ending,11);
console.log('Actual draft action paths ED12 and ED14 passed; rejection preserves conflict');

const newSide=startV(7);playV(newSide,'s17',0);assert(newSide.evidence.newSideDiscovered);assert(newSide.impressions[18]-newSide.initialImpressions[18]>=4);assert(V.act(newSide,'leave'));assert.equal(newSide.ending,6);assert.deepEqual(V.restore(V.snapshot(newSide)),newSide);
console.log('ED07 discovery after approved S17 dialogue passed');
