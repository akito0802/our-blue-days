'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),html=read('index.html');
function section(from,to){
 const i=html.indexOf(from),j=html.indexOf(to,i+1);
 assert.ok(i>=0&&j>i,from);
 return html.slice(i,j);
}
const core=new Function([
 section('const E1_DATA=','function e1Apply'),
 read('data/event-0002.js'),read('data/event-0003-content.js'),read('data/event-0003.js'),
 section('const FIRST_HOME_STORY=','function firstHomeEligible'),
 section('function firstHomeSay','function firstHomePick'),
 section('const DINNER_FAMILY=','function firstDinnerEligible'),
 section('function firstDinnerRows','function firstDinnerSay'),
 section('const HARUKA_TITLE=','function firstHarukaEligible'),
 section('function firstHarukaRows','function firstHarukaSay'),
 'const SISTER_ART={sisterOlder:{name:"遥"}};',
 'return {e1Blank,e1Do,e2Blank,e2Do,e3Blank,e3Do,e3Carry,firstHomeSay,firstDinnerRows,firstHarukaRows};'
].join('\n'))();
function run(id,steps){
 const a=core['e'+id+'Blank'](),act=core['e'+id+'Do'];
 for(const [k,v] of steps){
  while(a.block.length)assert.ok(act(a,'next',null));
  assert.ok(act(a,k,v));
 }
 return a.block;
}
const guitar=run(1,[['opening',19],['topic',23]]);
assert.match(guitar[0].p,/さっき/);
assert.match(guitar[1].p,/ロック/);
assert.match(run(1,[['opening',15]])[0].n,/ひも/);
assert.match(run(2,[['opening',2]])[0].p,/手を差し出す/);
for(const [first,second] of [[7,14],[14,7],[55,56],[56,55]]){
 const block=run(2,[['opening',22],['topic',first],['stance',9],['topic',second]]);
 assert.doesNotMatch(block[0].n,/えっ、ギター|ほんと!? |藤井海音さん？/);
}
const occurrences=(rows,re)=>rows.filter(r=>re.test(r.p+r.n)).length;
assert.equal(occurrences(run(3,[['opening',7]]),/花の名前を知らない君へ/),1);
assert.equal(occurrences(run(3,[['opening',9]]),/\{playerName\}/),1);
const follow=new Set();
for(let i=0;i<60;i++){
 const rows=run(3,[['opening',23],['topic',i]]);
 assert.equal(rows.length,4);
 assert.ok(rows.every(r=>r.p&&r.n));
 follow.add(rows[2].p);
}
assert.equal(follow.size,60);
for(const n of ['approved','content','core','approved-special','detail','runtime','story-n01-20','story-n21-40','story-n41-60','story-s01-16','polish','story-runtime'])require('../data/event-0004-'+n+'.js');
const W=globalThis.OBD_EVENT0004_CORE;
for(let i=0;i<24;i++)for(const accept of [true,false]){
 const a=W.blank(1050);
 assert.ok(W.act(a,'opening',i));
 if(a.phase==='invite')assert.ok(W.act(a,'invite',accept));
 assert.deepEqual(W.restore(a),a);
 if(i===4)assert.doesNotMatch(a.history[0].line,/一緒に帰ろうよ/);
 if(i===5)assert.match(a.history[1].player,/クラス/);
 if(i===16)assert.match(a.history[1].player,/大丈夫/);
}
const s={firstHomeStory:{id:'sisterOlder',phase:'choose'},prologue:{picks:{3:1}}};
core.firstHomeSay(s);assert.match(s.dialogue,/楽しみ/);
const home={phase:'completed',id:'sisterYounger',branch:2};
for(const people of [['parent1','sisterYounger'],['parent1','sisterOlder']]){
 const dinner={phase:'completed',people,picks:[0,0]};
 assert.equal(core.firstDinnerRows(dinner,home)[3][1].includes('少し休んだら'),people.includes(home.id));
 const rows=core.firstHarukaRows({room:'living',picks:[1,0,1]},{firstDinnerStory:dinner});
 assert.equal(rows[3][1].includes('夕食'),people.includes('sisterOlder'));
 assert.equal(rows[4][2][0],rows[5][1]);
}
console.log('PASS: introductions, music, 60 reading and school topics, departures, family knowledge');

 // New dialogue revisions are versioned so existing saves replay the original rows.
for(const opening of [0,1,2,18,21,23]){
 const a=core.e3Blank(900,2);assert.ok(core.e3Do(a,'opening',opening));
 assert.match(a.block[1].p,/受け取ったしおりを確かめる/);
 const old=core.e3Blank(900,1);assert.ok(core.e3Do(old,'opening',opening));
 assert.doesNotMatch(old.block[1].p,/受け取ったしおりを確かめる/);
}
const rio=new Function('const DAY=1440,clamp=x=>Math.max(0,Math.min(100,x));\n'+section('const E5_TITLE=','function e5Metrics')+'\nreturn {e5Blank,e5Row,e5Core,e5TopicId,E5_FOLLOW_REPLIES};')();
assert.equal(rio.E5_FOLLOW_REPLIES.length,100);
let followChecks=0;
for(const schema of [1,2])for(let i=0;i<24;i++)for(const mode of [0,1,2]){
 const a=rio.e5Blank(schema),ops=[];let steps=0;
 while(rio.e5Row(a)?.speaker!=='result'&&steps++<1200){
  const row=rio.e5Row(a);let pick=null;
  if(row.speaker==='choice')pick=a.stage==='group'?Math.floor(i/8):a.stage==='sub'?Math.floor(i%8/3):a.stage==='opening'?i%8%3:mode;
  const follow=schema===2&&a.stage==='topic'&&row.speaker==='choice'&&a.turn>=100;
  const id=a.topicOrder[a.turn%100];
  if(follow){assert.ok(row.options[0].startsWith(a.call));assert.doesNotMatch(row.options[2],/教室/);}
  assert.ok(rio.e5Core(a,pick,{}));ops.push(pick);
  if(follow&&pick===0){assert.equal(a.rows[1][1],rio.E5_FOLLOW_REPLIES[id]);followChecks++;}
 }
 assert.equal(a.stage,'result');assert.equal(a.opening,i);
 const restored=rio.e5Blank(schema);for(const op of ops)assert.ok(rio.e5Core(restored,op,{}));
 assert.deepEqual(restored,a);
}
assert.equal(followChecks,1200);
console.log('PASS: revised handover, Rio follow-up responses, address and schema 1/2 replay');

let remembered=0,declined=0;
for(let i=0;i<24;i++)for(const mode of [0,1,2]){
 const a=rio.e5Blank(3),ops=[];let steps=0;
 while(rio.e5Row(a)?.speaker!=='result'&&steps++<1200){
  const row=rio.e5Row(a);let pick=null;
  if(row.speaker==='choice')pick=a.stage==='group'?Math.floor(i/8):a.stage==='sub'?Math.floor(i%8/3):a.stage==='opening'?i%8%3:a.stage==='topic'&&mode===1&&a.turn%7===1?2:a.stage==='topic'&&mode===2&&a.turn%5===1?1:0;
  if(a.stage==='topic'&&row.speaker==='choice'){
   if(a.turn<100&&pick===2)declined++;
   if(a.turn>=100){const id=rio.e5TopicId(a);assert.notEqual(a.topicAnswers[id],2);assert.ok(!a.followOrder.slice(0,a.turn-100).includes(id));remembered++;}
  }
  assert.ok(rio.e5Core(a,pick,{}));ops.push(pick);
 }
 assert.equal(a.stage,'result');
 const restored=rio.e5Blank(3);for(const op of ops)assert.ok(rio.e5Core(restored,op,{}));assert.deepEqual(restored,a);
}
assert.ok(declined>0);assert.equal(remembered,3600);
for(const stance of [0,1,2,3,4,9,11,12,13,14,15]){
 const a=core.e3Blank(900,3);
 const step=(k,v)=>{while(a.block.length)assert.ok(core.e3Do(a,'next',null));assert.ok(core.e3Do(a,k,v));};
 step('opening',20);step('topic',2);step('response',2);step('stance',stance);
 if([11,12,13,14].includes(stance))assert.doesNotMatch(a.block[4].p,/また明日|また話そう/);
 assert.deepEqual(core.e3Carry(a).promises,({1:['おすすめの本'],4:['挨拶'],9:['小説の続き']}[stance]||[]));
}
console.log('PASS: schema 3 refusal memory, non-repetition, stance-specific farewells and promises');
