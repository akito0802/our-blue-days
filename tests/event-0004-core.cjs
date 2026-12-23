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
