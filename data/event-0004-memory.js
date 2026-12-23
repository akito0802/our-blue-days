/* Q070 isolated replay and memory. Main state is never replaced by replay state. */
(function(root){'use strict';
const E=root.OBD_EVENT0004_CORE,D=root.OBD_EVENT0004_DETAIL;
const clone=x=>JSON.parse(JSON.stringify(x)), periods=[7,30,180,365,Infinity];
function recallable(m,now){return !!m&&Number.isFinite(now)&&now>=m.minute&&(m.unresolved||m.validPromise||now-m.minute<=periods[Math.min(4,Math.floor(Math.max(0,Math.min(100,m.importance))/20))]*1440);}
function inspect(raw){
 const final=E.restore(raw);if(!final)return null;
 const a=raw.schema===1?E.restore({schema:1,at:raw.at,log:[]}):E.blank(raw.at,raw.schema);
 const rows=[];let cursor=0;
 for(const [k,v] of raw.log){if(!E.act(a,k,v))return null;for(const h of a.history.slice(cursor))rows.push({...clone(h),minute:a.minute,place:E.places[a.stage],source:h.provisional?'provisional':raw.schema===1?'legacy-draft':h.source||'approved-or-system'});cursor=a.history.length;}
 const records=[],seen=new Set();
 for(const h of rows){if(!['opening','topic','ending'].includes(h.type))continue;const key=h.type+':'+(h.id??final.ending);if(seen.has(key))continue;seen.add(key);
 const all=rows.filter(r=>r.type===h.type&&r.id===h.id),m=final.memory?.find(x=>x.id===h.id),issue=final.conflict&&(h.id==='s26'||h.id==='s30'||h.id==='s31'||h.kind==='hurt');
 records.push({id:key,minute:h.minute,place:h.place,importance:issue?70:h.type==='ending'?65:h.type==='opening'?45:m?.completed&&h.id?.startsWith?.('s')?55:25,unresolved:!!issue,validPromise:false,source:h.source,completed:h.type==='topic'?(m?.completed??final.topics.includes(h.id)):true,lines:all.map(r=>({player:r.player||'',reply:r.line||'',round:r.round??null,choice:r.choice??null,minute:r.minute,place:r.place}))});}
 return {state:final,records};
}
function discoveries(a){const out=[];if(a.opening!==null)out.push('o:'+a.opening);for(const h of a.history){if(h.type==='topic'&&!h.provisional&&h.round){out.push('t:'+h.id);if(h.round===3)out.push('b:'+h.id+':'+(h.choice||0));}}if(a.status==='result'||a.status==='completed')out.push('e:'+a.ending);if(a.status==='completed'&&a.homeLog?.length){const c=homeRestore(a.homeLog);if(c?.history.length){out.push('t:s40');const third=c.history.find(h=>h.round===3);if(third)out.push('b:s40:'+third.choice);}}return [...new Set(out)];}
function normalizeReplays(main,raw){if(!Array.isArray(raw))return [];const out=[],found=new Set(discoveries(main));for(const r of raw.slice(0,439)){const a=E.restore(r);if(!a||a.status!=='result'||a.at!==main.at||a.schema!==main.schema)continue;const d=discoveries(a);if(d.some(k=>!found.has(k))){out.push({schema:a.schema,at:a.at,log:clone(a.log)});d.forEach(k=>found.add(k));}}return out;}
function collection(main,replays=[]){const set=new Set(discoveries(main));for(const r of normalizeReplays(main,replays)){for(const k of discoveries(E.restore(r)))set.add(k);}return [...set].sort();}
function startReplay(main){return main.status!=='completed'?null:main.schema===1?E.restore({schema:1,at:main.at,log:[]}):E.blank(main.at,main.schema);}
function archiveReplay(main,replay){if(main.status!=='completed'||replay.status!=='result'||replay.at!==main.at||replay.schema!==main.schema)return false;const current=normalizeReplays(main,main.replays),next=normalizeReplays(main,[...current,{schema:replay.schema,at:replay.at,log:replay.log}]);if(next.length===current.length)return false;main.replays=next;return true;}
function homeEligible(main,ctx){return main?.status==='completed'&&main.schema>=2&&main.evidence.walkStarted&&!main.conflict&&![10,11,12,14].includes(main.ending)&&main.memory.some(m=>m.completed&&['approved','reauthored'].includes(m.source))&&ctx.playerHome&&ctx.misakiHome&&ctx.contact&&ctx.day===0&&!ctx.busy;}
function homeRestore(log){if(!Array.isArray(log)||log.length>5)return null;let cursor=D.dialogueStart('s40');for(const choice of log){cursor=D.dialogueStep(cursor,choice);if(!cursor)return null;}return cursor;}
root.OBD_EVENT0004_MEMORY=Object.freeze({inspect,recallable,discoveries,collection,normalizeReplays,startReplay,archiveReplay,homeEligible,homeRestore});
})(globalThis);
