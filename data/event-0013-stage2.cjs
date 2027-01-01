/* Isolated development harness. Not loaded by index.html.
 * Draft content is not an approved substitute for missing original lists. */
'use strict';
const F=require('./event-0013-foundation.js');
const R=require('./event-0013-stage2-reactions.json');
const T=require('./event-0013-stage2-topics.json');
const byName=new Map(T.psychology.map(p=>[p.name,p]));
const bounds=n=>Math.max(0,Math.min(100,n));
const clamp=n=>Number.isFinite(n)?bounds(n):null;
function create(ctx={}){
 const s=F.blank(ctx);
 return {...s,phase:'opening',used:[],psychology:Object.fromEntries(T.psychology.map(p=>[p.name,null])),impressions:[],observations:[],pending:null,openingReaction:null,stopReason:null,minutes:0};
}
function observe(s,name,value,source){
 if(!byName.has(name)||!Number.isFinite(value)||typeof source!=='string'||!source.trim())return false;
 s.psychology[name]=clamp(value);
 s.observations.push({name,value:s.psychology[name],source});
 return true;
}
function relation(s,name,delta,source){
 if(!F.change(s,name,delta))return false;
 if(byName.has(name))observe(s,name,s.relationship[name],source);
 return true;
}
function addImpression(s,id,source){
 const item=R.impressions.find(x=>x.id===id);
 if(!item||!source||s.impressions.some(x=>x.id===id))return false;
 s.impressions.push({id,name:item.name,approval:item.approval,source});
 return true;
}
function getReaction(action,category){
 return Number.isInteger(action)&&action>=1&&action<=24&&Number.isInteger(category)&&category>=0&&category<10?R.reactions[(action-1)*10+category]:null;
}
function chooseCategory(s,action){
 if(action===23)return 9;
 if(s.working&&s.crowded)return 8;
 if(action===17||action===20)return 1;
 if(action===4||action===14||action===18)return 3;
 if(action===16||action===19)return 4;
 if(action===21)return 5;
 if(action===2||action===22)return 0;
 if(action>=5&&action<=13)return 2;
 return 6;
}
function open(s,action){
 if(s.phase!=='opening'||!F.openingAllowed(s,action-1))return false;
 const reaction=getReaction(action,chooseCategory(s,action));
 if(!reaction)return false;
 s.history.push({speaker:'player',actionId:action,line:F.data.actions[action-1],kind:'action-label'},{speaker:'mashiro',reactionId:reaction.id,line:reaction.line});
 s.openingReaction=reaction.id;s.status='draft-opened';s.turn=1;
 if(action===3){s.knownName=true;s.knownHerName=true;}
 if(action===1||action===3)addImpression(s,'I02',reaction.id);
 if(action===17||action===20){relation(s,'信頼度',2,reaction.id);relation(s,'安心感',2,reaction.id);addImpression(s,'I06',reaction.id);addImpression(s,'I10',reaction.id)}
 if(action===23){relation(s,'警戒心',4,reaction.id);s.boundary=true;s.phase='boundary';return true}
 if(action===24)return finish(s,'greeting-only');
 if(s.working&&s.crowded){s.phase='paused';return true}
 s.phase='conversation';return true;
}
function allowed(s,t){
 if(!t||s.phase!=='conversation'||s.turn>=100||s.used.includes(t.id)||s.pending)return false;
 if(s.relationship.信頼度<t.trustMin)return false;
 if(s.working&&(s.crowded||t.personal))return false;
 if(t.name==='仕事の再会'&&s.role==='customer')return false;
 return true;
}
function choices(s){return T.topics.filter(t=>allowed(s,t)).slice(0,10)}
function talk(s,id){
 const t=T.topics.find(x=>x.id===id);
 if(!allowed(s,t))return false;
 s.used.push(id);s.turn++;s.minutes++;
 s.history.push({speaker:'player',topicId:id,line:t.question},{speaker:'mashiro',topicId:id,line:t.reply+' '+t.followup});
 // Talking about a subject is evidence of topic selection, not a claim of skill, preference or affection.
 observe(s,'話題への興味',Math.min(100,10+s.used.length),id);
 s.pending=id;
 if(s.turn>=100){s.pending=null;finish(s,'turn-limit')}
 return true;
}
function respond(s,line){
 if(s.phase!=='conversation'||!s.pending||typeof line!=='string'||!line.trim()||line.length>400||s.turn>=100)return false;
 const id=s.pending;s.pending=null;s.turn++;s.minutes++;
 s.history.push({speaker:'player',topicId:id,line:line.trim()},{speaker:'mashiro',topicId:id,line:'話してくださってありがとう。無理のない範囲でお話ししましょうね。'});
 if(s.turn>=100)finish(s,'turn-limit');
 return true;
}
function resume(s,ctx={}){
 if(s.phase!=='paused'||ctx.willing!==true||ctx.crowded!==false||ctx.timeAvailable!==true)return false;
 s.crowded=false;s.working=ctx.working!==false;s.phase='conversation';return true;
}
function respectBoundary(s,respect){
 if(s.phase!=='boundary'||typeof respect!=='boolean')return false;
 if(respect){s.history.push({speaker:'player',line:'ごめんなさい。距離を保ちます。'});return finish(s,'boundary-respected')}
 s.ignoredRefusal=true;s.history.push({speaker:'mashiro',line:'これ以上はお話しできません。'});return finish(s,'boundary-ignored');
}
function finish(s,reason='voluntary'){
 if(s.phase==='ended'||!['opening','conversation','paused','boundary'].includes(s.phase))return false;
 s.stopReason=reason;s.phase='ended';s.status='ended';s.pending=null;return true;
}
module.exports={create,observe,addImpression,getReaction,open,choices,talk,respond,resume,respectBoundary,finish};
