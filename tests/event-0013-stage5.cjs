'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const A=require('../data/event-0013-audio.js'),P=require('../data/event-0013-presentation.js'),ends=require('../data/event-0013-stage4-endings.json');
assert.equal(A.title,P.TITLE);assert.equal(A.key,'Eb major');assert.equal(A.quarterBpm,82);assert.deepEqual(A.meter,[4,4]);assert.equal(A.score.length,60);assert.equal(A.totalSteps,480);assert.ok(Math.abs(A.seconds-60*4*60/82)<1e-9);
assert.ok(A.score.every((b,i)=>b.bar===i+1&&b.notes.length===8&&b.notes[0]>0&&b.section>=0&&b.section<5));
assert.equal(A.score[0].bass%12,3);assert.equal(A.score[59].bass%12,3);
const kinds=new Set();for(let i=0;i<A.totalSteps;i++){const notes=A.eventsAt(i);for(const n of notes){kinds.add(n.instrument);assert.ok(n.duration>0&&n.volume>0&&n.volume<.2);assert.ok(n.note===null||Number.isInteger(n.note)&&n.note>=0&&n.note<=127)}assert.deepEqual(A.eventsAt(i+480),notes)}
assert.deepEqual([...kinds].sort(),['brush','piano','strings','woodBass']);
assert.ok(P.verifiedPaths.every(p=>fs.existsSync(path.resolve(__dirname,'..',p))));
for(const e of ends){const m=P.resultModel(e,{score:null});assert.equal(m.id,e.id);assert.equal(m.title,e.title);assert.equal(m.rank,'保留');assert.equal(m.line,e.line)}
assert.equal(P.resultModel({id:'ED31'},{}),null);assert.equal(P.resultModel(ends[29],{score:19}).rank,'E');
assert.equal(P.sprite(true,'worried').path,P.assets.worried);assert.equal(P.sprite(true,'laugh').fallback,true);assert.equal(P.sprite(false,'shy').path,P.assets.reactions);
assert.equal(P.faceFor({'警戒心':65}), 'worried');
console.log('Stage5: original score, 480-step loop, four synth voices, 8 asset paths and 30 ending models verified.');
