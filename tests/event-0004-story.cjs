
'use strict';
const assert=require('node:assert/strict');
for(const n of ['approved','content','core','approved-special','detail','runtime','story-n01-20','story-n21-40','story-n41-60','story-s01-16','polish','story-runtime','memory'])require('../data/event-0004-'+n+'.js');
const W=globalThis.OBD_EVENT0004_CORE,D=globalThis.OBD_EVENT0004_DETAIL,Q=globalThis.OBD_EVENT0004_MEMORY;
assert.equal(W.registry.length,100);assert.equal(W.catalog.length,100);assert.equal(W.catalog.filter(t=>t.source==='approved').length,24);assert.equal(W.catalog.filter(t=>t.source==='reauthored').length,76);
const start=o=>{const a=W.blank();assert(W.act(a,'opening',o));if(a.status==='active')assert(W.act(a,'invite',true));return a;};
const play=(a,id,b=0)=>{assert(W.act(a,'topic',{id}),id);while(a.phase==='dialogue')assert(W.act(a,'next',a.cursor.round===2?b:0));};
const silence=(a,until)=>{while(a.phase==='walk'&&a.walkSeconds<until)assert(W.act(a,'silence'));};
const finish=a=>{while(a.status==='active')assert(W.act(a,a.phase==='closing'?'closeNext':'silence'));};
let branches=0;for(const t of W.catalog){assert.equal(t.pairs.length,5);assert.equal(t.alternatives.length,2);for(let ch=0;ch<3;ch++){let c=D.dialogueStart(t.id,'story-polished');while(c.status==='active')c=D.dialogueStep(c,c.round===2?ch:0);assert.equal(c.history.length,ch===2&&['s17','s30','s40'].includes(t.id)?3:5);assert(c.history.every(x=>x.player&&x.reply));branches++;}}
assert.equal(branches,300);
const setups={1:[0,'n11'],2:[0,'n11',300],3:[0,'n20'],4:[0,'n16'],5:[8],6:[0,'n19'],7:[0,'n14'],8:[0,'n31'],9:[0,'n51'],10:[0,'n01'],11:[0,'n04'],12:[0,'n14'],13:[0,'n58',300],14:[11],15:[0,'n40','n50'],16:[0,'n42'],17:[7],18:[0,'n34'],19:[0,'n34'],20:[8,'n34'],21:[0,['n38',1]],22:[7,'n31'],23:[7,'n31','n32','n39'],24:[7,'n31','n32',1440],25:[16],26:[8,'hurt'],27:[0,['n56',1]],28:[0,['n38',2],['n49',1]],29:[0,'n45'],30:[8,'hurt','clarify'],31:[8,'hurt','clarify'],32:[0,'n31'],33:[0,'n57'],34:[0,'n41'],35:[0,'n50'],36:[0,'n17'],37:[0,['n26',2]],38:[7,'n31','n32','n39','s23'],39:[0,'n58',1440]};
for(const [n,seq] of Object.entries(setups)){const a=start(seq[0]);for(const x of seq.slice(1)){if(typeof x==='number')silence(a,x);else if(x==='hurt')assert(W.act(a,'hurtJoke'));else if(x==='clarify')assert(W.act(a,'clarify'));else if(Array.isArray(x))play(a,...x);else play(a,x);}const id='s'+n.padStart(2,'0');play(a,id);assert(a.topics.includes(id),id);assert.deepEqual(W.restore(a),a);}
for(let i=1;i<=60;i++){const a=start(0);play(a,'n'+String(i).padStart(2,'0'),i%3);assert.equal(a.walkSeconds,100);assert.deepEqual(W.restore(a),a);}
const promised=start(0);play(promised,'n40');play(promised,'n50');play(promised,'s15');finish(promised);assert.equal(promised.ending,2);assert.equal(promised.history.filter(h=>h.type==='ending').length,3);assert.equal(promised.agreement.status,'agreed');assert.deepEqual(W.restore(promised),promised);
const noPromise=start(0);play(noPromise,'n40');play(noPromise,'n50');play(noPromise,'s15',2);assert(!noPromise.promise);assert(!noPromise.agreement);
const severe=start(8);assert(W.act(severe,'hurtJoke'));play(severe,'s26',1);assert.equal(severe.phase,'closing');finish(severe);assert.equal(severe.ending,12);assert.equal(severe.history.filter(h=>h.type==='ending').length,3);
const hurt=start(8);assert(W.act(hurt,'hurtJoke'));assert(W.act(hurt,'leave'));assert.equal(hurt.ending,11);
const repair=start(8);assert(W.act(repair,'hurtJoke'));play(repair,'s26');assert(W.act(repair,'repair'));assert(W.act(repair,'leave'));assert.equal(repair.ending,13);
const reached=new Set([promised.ending+1,severe.ending+1,hurt.ending+1,repair.ending+1]);let seed=517;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
for(let j=0;j<700;j++){const a=start(j%24);let lim=0;while(a.status==='active'&&lim++<150){const av=W.available(a);assert(a.phase==='dialogue'?W.act(a,'next',a.cursor.round===2?Math.floor(random()*3):0):a.phase==='closing'?W.act(a,'closeNext'):av.length&&random()<.65?W.act(a,'topic',{id:av[Math.floor(random()*av.length)].id}):random()<.08?W.act(a,'leave'):W.act(a,'silence'));}assert.equal(a.status,'result');assert(a.walkSeconds<=1680);assert.equal(a.stats.awareness,0);assert.deepEqual(W.restore(a),a);reached.add(a.ending+1);}
assert.equal(reached.size,15);
const waited=W.blank();assert(W.act(waited,'opening',21));assert(W.act(waited,'wait',3));assert.equal(waited.seconds,240);assert(!W.act(waited,'wait',3));assert(W.act(waited,'invite',true));assert.deepEqual(W.restore(waited),waited);
const home=start(0);play(home,'n01');finish(home);home.status='completed';home.phase='completed';assert(Q.homeEligible(home,{playerHome:true,misakiHome:true,contact:true,day:0,busy:false}));assert.equal(Q.homeRestore([0,0,0,0,0]).status,'completed');
const old2=W.blank(900,2);assert(W.act(old2,'opening',0));assert(W.act(old2,'invite',true));assert(W.act(old2,'topic',W.available(old2).find(t=>t.id==='n01')));assert.deepEqual(W.restore(old2),old2);
const main=home,before=JSON.stringify(main),rp=Q.startReplay(main);assert(W.act(rp,'opening',23));assert.equal(JSON.stringify(main),before);assert(Q.archiveReplay(main,rp));assert(!Q.archiveReplay(main,rp));const mainCopy=JSON.parse(JSON.stringify(main));delete mainCopy.replays;assert.equal(JSON.stringify(mainCopy),before);
console.log('Schema 4: 100 topics / 1400 source line slots / 300 branches, 60 normal + 39 walk specials + home S40, 15/15 actual ending paths, 700 seeded playthroughs, schema-2 restore, replay isolation passed');

const P=globalThis.OBD_EVENT0004_POLISH;
assert.equal(Object.keys(P).length,76);
let revisedPairs=0;for(const [id,alternatives] of Object.entries(P)){for(let ch=1;ch<=2;ch++){let cursor=D.dialogueStart(id,'story-polished');for(let i=0;i<4;i++)cursor=D.dialogueStep(cursor,i===2?ch:0);assert.deepEqual([cursor.history[3].player,cursor.history[3].reply],alternatives[ch-1]);revisedPairs++;}}
assert.equal(revisedPairs,152);
const earlier=W.blank(900,3);assert(W.act(earlier,'opening',0));assert(W.act(earlier,'invite',true));play(earlier,'n01',1);assert.equal(earlier.schema,3);assert.equal(earlier.history.filter(h=>h.id==='n01')[3].player,'まずは学校に慣れたいな。');assert.deepEqual(W.restore(earlier),earlier);
const revised=start(0);play(revised,'n01',1);assert.equal(revised.schema,4);assert.equal(revised.history.filter(h=>h.id==='n01')[3].player,P.n01[0][0]);assert.deepEqual(W.restore(revised),revised);
const declined=W.blank();assert(W.act(declined,'opening',0));assert(W.act(declined,'invite',false));assert.equal(declined.ending,14);assert.equal(declined.history.at(-1).player,'今日は別々に帰ろうか。');assert.equal(declined.history.at(-1).type,'transition');
const silent=W.blank();assert(W.act(silent,'opening',23));assert.equal(silent.history.length,1);
const early=start(0);assert(W.act(early,'leave'));assert.equal(early.history.at(-1).type,'transition');
console.log('Editorial branch-specific continuations 152/152; schema 3 preservation, refusal and early exit passed');

const farewell=start(0);play(farewell,'n31');assert(W.act(farewell,'farewell'));assert.equal(farewell.ending,10);assert.equal(farewell.phase,'closing');finish(farewell);assert.equal(farewell.history.filter(h=>h.type==='ending').length,3);assert.deepEqual(W.restore(farewell),farewell);
const shortFarewell=start(0);play(shortFarewell,'n31');assert(W.act(shortFarewell,'farewell'));assert(W.act(shortFarewell,'stopFarewell'));assert.equal(shortFarewell.status,'result');assert.equal(shortFarewell.history.filter(h=>h.type==='ending').length,1);
console.log('Optional early farewell and stop handling passed');
