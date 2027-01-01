const assert=require('node:assert/strict');
const E=require('../data/event-0013-foundation.js');
const D=E.data;
assert.equal(D.id,'0013');assert.equal(D.day,17);assert.equal(D.minute,840);
assert.equal(D.location,'cafe');assert.equal(D.actions.length,24);
assert.equal(new Set(D.actions).size,24);assert.equal(D.openingDrafts.length,24);
assert.equal(D.endings.length,30);assert.equal(new Set(D.endings).size,30);
assert.equal(Object.keys(D.initial).length,14);assert.equal(Object.keys(D.priorities).length,20);
assert.equal(Object.values(D.weights).reduce((s,x)=>s+x,0),100);
assert.equal(D.music.bpm,82);assert.equal(D.music.bars,60);
for(const [n,r] of [[100,'S'],[90,'S'],[89.9,'A'],[75,'A'],[74.9,'B'],[60,'B'],[40,'C'],[20,'D'],[19.9,'E'],[0,'E'],[null,'保留']])assert.equal(E.rank(n),r);
const key=Object.keys(D.weights)[0];
assert.deepEqual(E.evaluate({[key]:80},{sufficient:true}),{score:80,rank:'A',weight:25});
assert.equal(E.evaluate({[key]:80}).score,null);
assert.equal(E.evaluate({[key]:80},{sufficient:true,ignoredRefusal:true}).score,19);
assert.equal(E.evaluate({[key]:null},{sufficient:true}).score,null);
assert.equal(E.evaluate({[key]:101},{sufficient:true}).score,null);
const s=E.blank();assert.equal(s.personalContact,false);assert.equal(s.appointment,null);
assert.equal(E.openDraft(s,15),false);assert.equal(s.history.length,0);
assert.equal(E.openDraft(s,2),true);assert.equal(s.knownName,true);assert.equal(s.knownHerName,true);
assert.equal(E.openDraft(s,2),false);assert.equal(s.relationship.恋愛感情,0);
const t=E.blank({role:'staff'});assert.equal(E.openDraft(t,15),true);
const b=E.blank({crowded:true});assert.equal(E.openDraft(b,8),true);assert.equal(b.status,'ended');
const f=E.blank();E.change(f,'好感度',1000);assert.equal(f.relationship.好感度,100);
E.change(f,'好感度',-1000);assert.equal(f.relationship.好感度,0);
assert.equal(E.change(f,'unknown',1),false);
for(const role of ['customer','new','staff'])for(let i=0;i<24;i++){
 const state=E.blank({role});const ok=E.openDraft(state,i);
 assert.equal(ok,role!=='customer'||i!==15);
 if(ok){assert.equal(state.history.length,2);assert.equal(state.personalContact,false);assert.equal(state.relationship.恋愛感情,0);}
}
console.log('EVENT 0013 foundation tests passed; full event acceptance not tested.');
