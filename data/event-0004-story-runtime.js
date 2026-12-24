/* EVENT 0004 story-first schema 3. Reauthored sources retain provenance; schema 1/2 replay unchanged. */
(function(root){'use strict';
const old=root.OBD_EVENT0004_CORE,D=root.OBD_EVENT0004_DETAIL,A=root.OBD_EVENT0004_APPROVED,S=root.OBD_EVENT0004_APPROVED_SPECIAL;
const initial=old.initial, cap=x=>Math.max(0,Math.min(100,x)), id=(p,n)=>p+String(n).padStart(2,'0');
const names=["入学式の感想","新しいクラス","担任の先生","新しい友達","クラスメイトの印象","学校の施設","部活動","委員会活動","今後の授業","高校生活の目標","初めて出会った日の思い出","幼稚園時代","小学校時代","中学校時代","昔の登下校","秘密基地","夏祭りの思い出","花火大会の思い出","家族旅行の思い出","幼少期に交わした約束","趣味について","お菓子作り","好きな食べ物","散歩","休日の過ごし方","家族について","普段の生活習慣","最近の出来事","お互いの好み","帰宅後の予定","幼なじみという関係","親友としての関係","異性の友達","友情と恋愛の違い","恋愛への憧れ","好きな人について","恋愛相談","ほかの友達との関係","お互いの魅力","これからの二人の関係","将来の夢","自分自身の成長","性格について","高校生活への期待","高校生活への不安","悩み事について","自分らしさ","大切にしたいもの","環境の変化と心境","未来の自分たち","高校の制服姿","春の風景","いつもの帰り道の景色","お互いの呼び方","普段は言わない感謝","昔の冗談と笑い話","懐かしい写真","明日の登校","少しの沈黙","今日という日の思い出"], mapping=[1,2,4,3,0,0,9,0,8,42,0,11,12,13,26,15,16,0,17,20,29,21,23,22,25,27,24,0,0,30,32,31,36,35,34,0,33,38,39,50,41,44,0,6,7,46,0,43,48,0,5,51,53,55,56,58,14,54,57,59], missing=["初めて出会った日の回想","昔と変わらない帰り道","幼少期の約束を思い出す","秘密基地について語る","昔の恥ずかしい失敗談","家族ぐるみの思い出","受験勉強を一緒にした思い出","幼なじみでよかったと伝える","お互いの制服姿を改めて意識する","高校生になった実感を語る","新しい友達について語る","同じ高校に進学できた喜び","今後の登下校について相談する","高校生活でやりたいことを語る","三年間の新しい約束","お互いの成長を実感する"], conditions=["出会いに関する通常会話を経験","通学路を歩行中・懐かしさが高まる","幼少期の約束について会話済み","秘密基地の思い出が話題に上がる","安心感が高く、冗談を交わせる状態","家族や家族旅行について会話済み","中学校・受験について会話済み","友情や感謝が高まる","制服について会話済み・新鮮さを感じる","入学式や新しい環境について会話済み","新しい交友関係について会話済み","中学校の思い出や進学について会話済み","通学路を歩行中・双方に相談の意思がある","高校生活への期待が高まる","将来の話題を経験・双方の意思が一致","相手の成長について肯定的な会話を経験"];
// Import gate: no invented approval. Exact source entries must have canonical ID/title and five complete pairs plus two alternatives.
const validSource=t=>Array.isArray(t?.pairs)&&t.pairs.length===5&&t.pairs.every(p=>Array.isArray(p)&&p.length===2&&p.every(x=>typeof x==='string'&&x.trim()))&&Array.isArray(t.alternatives)&&t.alternatives.length===2&&t.alternatives.every(p=>Array.isArray(p)&&p.length===3&&p.every(x=>typeof x==='string'&&x.trim()))&&typeof t.approval==='string';
function sourceRows(list,base){const seen=new Set();for(const t of list){if(!validSource(t)||seen.has(t.id)||!base.some(b=>b.id===t.id&&b.title===t.title))throw Error('Invalid or mismatched approved dialogue source: '+t.id);seen.add(t.id);}return base.map(b=>{const t=list.find(t=>t.id===b.id);return t?{...b,...t,special:b.special,source:t.source==='reauthored'?'reauthored':'approved',context:b.special?'walk':undefined}:b;});}
const normalBase=names.map((title,i)=>({id:id('n',i+1),title,special:false,source:'missing',previewId:mapping[i]?'t'+mapping[i]:null}));
const specialBase=missing.map((title,i)=>({id:id('s',i+1),title,condition:conditions[i],special:true,source:'missing'}));
const registry=[...sourceRows(root.OBD_EVENT0004_REAUTHORED_NORMAL||[],normalBase),...sourceRows(root.OBD_EVENT0004_REAUTHORED_SPECIAL||[],specialBase),...S.map(t=>({...t,special:true,source:'approved'}))];
const catalog=registry.flatMap(t=>{
 if(t.source==='approved'||t.source==='reauthored')return [{...t,kind:t.kind||'approved',line:t.pairs[0][0],reply:t.pairs[0][1]}];
 const p=old.legacyCatalog.find(x=>x.id===t.previewId);
 return p?[{...t,source:'provisional',kind:p.kind,line:p.line,reply:p.reply}]:[];
});
const stageNames=old.places;
function blank(at=900,schema=4){if(schema===1)return old.restore({schema:1,at,log:[]});if(schema===2)return old.blank(at);if(!Number.isInteger(at)||at<0||at>=1440)throw Error('invalid start');return {schema,status:'active',phase:'opening',at,minute:at,seconds:0,walkSeconds:0,stage:0,stats:{...initial},psychology:Object.fromEntries(D.psychology.map(x=>[x.id,0])),impressions:D.initialImpressions(),initialImpressions:D.initialImpressions(),opening:null,topics:[],history:[],log:[],cursor:null,promise:false,conflict:false,repaired:false,ending:null,closingIndex:0,score:75,evidence:{walkStarted:false,positiveFriendshipCount:0,childhoodTopicCount:0},memory:[],adjustments:[],seen:[],decayClock:0};}
const has=(a,...ids)=>ids.some(x=>a.topics.includes(x));
function gates(a,n){
 const p=a.psychology,e=a.evidence,s=a.stats,i=a.impressions;
 switch(n){
 case 1:return has(a,'n11');case 2:return a.stage>=2&&p[34]>=20;case 3:return has(a,'n20');case 4:return has(a,'n16');case 5:return s.comfort>=80&&e.joke;case 6:return has(a,'n19','n26');case 7:return has(a,'n14')&&e.examDiscussed;case 8:return p[1]>=20||p[6]>=20;
 case 9:return has(a,'n51')&&i[18]>10;case 10:return has(a,'n01','n02','n49');case 11:return has(a,'n04','n38');case 12:return has(a,'n14')&&e.sameSchoolDiscussed;case 13:return a.stage>=2&&e.scheduleConsultWilling;case 14:return p[36]>=20;case 15:return has(a,'n41','n50')&&e.mutualLongTermIntent;case 16:return e.newSideDiscovered;
 case 17:return e.compliment===true;case 18:return has(a,'n34');case 19:return p[13]>=20&&s.comfort>=80;case 20:return has(a,'n34','n35','n37')&&e.joke&&s.comfort>=80;case 21:return e.knownGirlDiscussed===true;case 22:return e.care===true&&s.latentLove>initial.latentLove;case 23:return p[16]>=20&&p[9]>=20;case 24:return a.stage===4&&e.positiveFriendshipCount>=2&&p[15]>=20;
 case 25:return e.curt===true;case 26:return a.conflict&&e.hurtJoke===true;case 27:return e.childhoodQuarrelKnown===true;case 28:return s.changeAnxiety>=33&&has(a,'n04','n38','n49');case 29:return s.trust>=85&&e.worryDisclosureWilling===true;case 30:return a.conflict&&e.misunderstanding===true;case 31:return a.conflict&&e.bothAtFault===true&&e.repairWilling===true;case 32:return s.changeAnxiety>=32||p[1]>=30;
 case 33:return e.keepsakeDiscussed===true;case 34:return has(a,'n41','n50')&&i[3]>=86;case 35:return has(a,'n50','n41','n40');case 36:return has(a,'n17');case 37:return e.birthdayDiscussed===true;case 38:return p[16]>=25&&e.unsaidImpulse===true;case 39:return a.stage===4&&e.scheduleCheckPossible===true;case 40:return false;
 default:return false;}
}
function available(a){if(a.schema!==3&&a.schema!==4)return old.available(a);if(a.phase!=='walk')return [];return catalog.filter(t=>!a.topics.includes(t.id)&&!a.memory.some(m=>m.id===t.id)&&a.walkSeconds+(t.special?150:100)<=1680&&(!a.conflict||['s26','s30','s31'].includes(t.id))&&(!t.special||t.context==='walk'&&gates(a,Number(t.id.slice(1)))));}
function impact(a,key,psych,imps={},score=0,extra={}){
 if(a.seen.includes(key))return;
 a.seen.push(key);const delta={};
 // One strongest same-direction adjustment per metric, not additive across emotions.
 for(const [pid,intensity] of psych){const def=D.psychology[pid-1];a.psychology[pid]=cap(a.psychology[pid]+intensity);for(const [k,[lo,hi]] of Object.entries(def.adjustments)){const v=lo>=0?hi<2?hi:Math.min(2,hi):hi<=0?lo:0;if(!(k in delta)||Math.abs(v)>Math.abs(delta[k]))delta[k]=v;}}
 for(const [k,v] of Object.entries(extra))if(!(k in delta)||Math.abs(v)>Math.abs(delta[k]))delta[k]=v;
 for(const [k,v] of Object.entries(delta)){if(k!=='awareness'&&k in a.stats)a.stats[k]=cap(a.stats[k]+v);}
 for(const [k,v] of Object.entries(imps))a.impressions[k]=cap(a.impressions[k]+v);
 a.score=cap(a.score+score);a.adjustments.push({key,at:a.minute,psych,impressions:imps,delta});
}
function effects(a,key,kind){
 const e=a.evidence;
 if(kind==='compliment'){impact(a,key,[[9,34],[10,24]],{14:2,15:3,18:2},2);e.compliment=true;e.flutterEvidence=true;}
 else if(kind==='nostalgia'){impact(a,key,[[1,14],[34,25]],{6:1,13:1},2);e.positiveFriendshipCount++;}
 else if(kind==='listen'){impact(a,key,[[2,18],[7,22],[8,20]],{1:2,3:3,16:2},3);e.deepDialogue=true;e.care=true;}
 else if(kind==='kind'){impact(a,key,[[1,18],[4,15],[6,18]],{2:1,6:2},3);e.positiveFriendshipCount++;e.care=true;}
 else if(kind==='hurt'){impact(a,key,[[27,20],[28,45],[29,25],[31,45],[22,24]],{1:-5,2:-4,26:6,27:3},-20,{changeAnxiety:5});a.conflict=true;a.repaired=false;e.hurtJoke=true;e.seriousConflict=true;}
 else if(kind==='neutral'){impact(a,key,[[35,12],[36,10]],{},1);}
 else if(kind==='promise'){impact(a,key,[[36,18]],{},1);e.scheduleConsultWilling=true;}
}
function openingEffects(a,v){
 if(v===7)effects(a,'opening','compliment');
 else if(v===10){impact(a,'opening',[[34,22],[1,12]],{6:1},2);a.evidence.positiveFriendshipCount++;}
 else if(v===12||v===13){effects(a,'opening','listen');a.evidence.worryDisclosureWilling=true;}
 else if(v===16||v===17||v===23){impact(a,'opening',[[25,30],[26,10]],{19:2},0);a.evidence.curt=v===16||v===23;}
 else if(v===8||v===9||v===14){effects(a,'opening','kind');a.evidence.joke=true;}
 else if([0,1,2,3].includes(v))effects(a,'opening','kind');
 else if(v===11)impact(a,'opening',[[36,25]],{},2);
}
function clock(a,seconds,walking=false){
 a.seconds+=seconds;if(walking)a.walkSeconds+=seconds;
 a.minute=Math.min(1439,a.at+Math.floor(a.seconds/60));
 if(walking){a.stage=a.walkSeconds>=1440?4:a.walkSeconds>=960?3:a.walkSeconds>=300?2:1;}
 const decay=Math.floor(a.seconds/300)-a.decayClock;
 if(decay>0){for(const n of [9,10,11,13,16,17,23,25,26,33,34,35,36])a.psychology[n]=cap(a.psychology[n]-decay*2);a.decayClock+=decay;}
 if(a.stage===4&&a.evidence.positiveFriendshipCount>=2&&!a.evidence.arrival){a.evidence.arrival=true;impact(a,'arrival',[[14,20],[15,25]],{},0);}
}
function finish(a,early=false,withFarewell=false){
 if(a.phase==='closing'||a.status!=='active')return;
 const e=a.evidence;
 if(early&&e.walkStarted&&a.walkSeconds<1440&&e.positiveFriendshipCount>0){e.lonelyReason=true;impact(a,'shortWalk',[[26,36]],{},0);}
 e.nearHome=a.stage===4;e.openIssue=a.conflict;e.repairConfirmed=a.repaired&&!a.conflict;e.seriousOpenIssue=a.conflict&&e.seriousConflict;
 a.ending=D.ending({...e,stats:a.stats,initial,psychology:a.psychology,impressions:a.impressions,initialImpressions:a.initialImpressions})-1;
 if(a.cursor){a.memory.push({id:a.cursor.id,at:a.minute,completed:false,choice:a.cursor.history.find(x=>x.round===3)?.choice||0,source:catalog.find(t=>t.id===a.cursor.id)?.source||'approved'});}a.cursor=null;
 // Do not force closing dialogue after refusal, silent departure or a request to stop.
 if(!e.walkStarted||early&&!withFarewell){a.status='result';a.phase='result';return;}
 if(early&&withFarewell)e.earlyFarewell=true;
 a.phase='closing';a.closingIndex=0;closePair(a);
}
function closePair(a){
 let pair=A.endings[a.ending].pairs[a.closingIndex];if(!pair)return;
 if(a.schema===4&&a.evidence.earlyFarewell&&a.ending===0&&a.closingIndex===0)pair=['今日は、この辺で別れようか。','うん。分かった！ 気をつけて帰ってね。'];
 if(a.schema===4&&a.ending===4&&a.closingIndex===0&&!a.topics.some(id=>['n45','n46','s29'].includes(id))){pair=['今日は、いろんな考えを話せてよかった。','うん。いつもより君のことが分かった気がする。'];}
 a.history.push({type:'ending',id:a.ending+1,round:a.closingIndex+1,player:pair[0],line:pair[1],cue:A.endings[a.ending].cue});
 clock(a,30);a.closingIndex++;if(a.closingIndex===3){a.status='result';a.phase='result';}
}
function completeTopic(a,t,choice,stopped){
 const e=a.evidence,n=Number(t.id.slice(1)),key=t.id;
 if(stopped){if(a.schema===4&&t.id==='s30'&&choice===2)e.apologyAcknowledged=false;a.memory.push({id:t.id,at:a.minute,completed:false,choice,source:t.source});if(t.id==='s17'&&choice===2)impact(a,t.id,[[10,18]],{},0);return;}
 a.topics.push(t.id);
 if(!t.special){
 effects(a,key,t.kind);
 if(n>=11&&n<=20&&t.kind==='nostalgia')e.childhoodTopicCount++;
 if(n===34||n===35||n===37)impact(a,key+':interest',[[13,25]],{},0);
 // n42 provisional line describes Misaki, not a newly discovered protagonist trait.
 if(n===45||n===46)e.worryDisclosureWilling=true;
 if(n===56)e.joke=true;
 // Photo discussion is not proof that a specific keepsake was discussed.
 // A tentative invitation is not a scheduled appointment.
 if(n===58||n===15||n===40)e.scheduleConsultWilling=true;
 if(n===14){e.examDiscussed=true;e.sameSchoolDiscussed=true;}
 if(n===40||n===32)e.mutualLongTermIntent=true;
 if(n===42){e.newSideDiscovered=true;impact(a,key+':discovery',[[11,24]],{18:4},2);}
 if(n===57)e.keepsakeDiscussed=true;
 if(n===56&&choice===1)e.childhoodQuarrelKnown=true;
 if(n===38&&choice===1)e.knownGirlDiscussed=true;
 if(n===26&&choice===2)e.birthdayDiscussed=true;
 if(n===58||n===15||n===13)e.scheduleCheckPossible=true;
 if(n===38&&choice===2||n===49&&choice===1)impact(a,key+':anxiety',[[22,24],[26,18]],{22:2},0);
 }else{
 switch(n){
 case 1:case 2:case 3:case 4:case 5:case 6:case 7:case 12:effects(a,key,'nostalgia');break;
 case 8:case 11:effects(a,key,'kind');break;
 case 9:effects(a,key,'compliment');e.newSideDiscovered=a.impressions[18]-a.initialImpressions[18]>=4;break;
 case 10:case 14:effects(a,key,'neutral');break;
 case 13:effects(a,key,'promise');break;
 case 15:if(choice===0){a.promise=true;e.newValidAgreement=true;a.agreement={kind:'longTerm',text:'困ったときは、話したいときに相談し合う',status:'agreed',minute:a.minute};}effects(a,key,'promise');break;
 case 16:effects(a,key,'listen');e.newSideDiscovered=true;impact(a,key+':discovery',[[11,24]],{18:4},2);break;
 case 17:effects(a,key,choice===1?'listen':'compliment');if(choice===0&&e.compliment&&a.impressions[18]-a.initialImpressions[18]>=4)e.newSideDiscovered=true;break;
 case 18:case 32:effects(a,key,'kind');if(choice===1)impact(a,key+':mixed',[[16,24],[21,15]],{30:2},0);break;
 case 19:case 20:effects(a,key,choice===1?'compliment':'kind');break;
 case 21:impact(a,key,[[17,20],[35,10]],{23:2},0);break;
 case 22:effects(a,key,choice===1?'compliment':'listen');break;
 case 23:impact(a,key,[[16,25],[23,15],[4,15]],{30:3},2);e.mixedFeelingRecorded=true;e.unsaidImpulse=true;break;
 case 24:impact(a,key,[[15,34],[14,18]],{},2);break;
 case 25:impact(a,key,choice===1?[[25,15],[26,20]]:[[4,20],[7,10]],{19:choice===1?2:-2},choice===1?0:2);break;
 case 26:if(choice===1){effects(a,key,'hurt');impact(a,key+':dismissal',[[22,45],[28,20]],{1:-2,27:3},-8,{changeAnxiety:15});}else {impact(a,key,[[7,15]],{29:2},2);if(choice===0)e.apologyAcknowledged=true;}break;
 case 27:effects(a,key,'nostalgia');e.childhoodTopicCount++;break;
 case 28:case 29:effects(a,key,'listen');break;
 case 30:impact(a,key,[[7,15]],{29:2},2);e.apologyAcknowledged=true;break;
 case 31:impact(a,key,[[2,20],[7,20]],{29:3},3);if(choice!==2)e.apologyAcknowledged=true;else if(a.schema===4)e.apologyAcknowledged=false;break;
 case 33:effects(a,key,'nostalgia');break;
 case 34:case 35:effects(a,key,'listen');break;
 case 36:case 37:impact(a,key,[[36,24]],{},1);break;
 case 38:e.unsaidTopicCompleted=true;e.unsaidUnresolved=true;impact(a,key,[[16,20]],{30:2},1);break;
 case 39:if(choice===0)e.scheduleConsultWilling=true;break;
 }
 }
 if(a.psychology[1]>=20&&a.psychology[9]>=20){impact(a,key+':mixedState',[[16,18],[21,10]],{30:2},0);e.mixedFeelingRecorded=true;e.unsaidImpulse=true;}
 a.memory.push({id:t.id,at:a.minute,completed:true,choice,source:t.source});
}
function speak(a,choice){
 const t=catalog.find(t=>t.id===a.cursor.id);
 const next=D.dialogueStep(a.cursor,choice);if(!next)return false;
 a.cursor=next;const p=next.history.at(-1);a.history.push({type:'topic',id:t.id,kind:t.kind,round:p.round,choice:p.choice,player:p.player,line:p.reply,cue:t.cue,source:t.source});
 clock(a,t.special?30:20,true);
 if(next.status!=='active'){const chosen=next.history.find(x=>x.round===3)?.choice||0;completeTopic(a,t,chosen,next.status==='stopped');a.cursor=null;a.phase='walk';if(a.walkSeconds>=1680||(['s24','s39'].includes(t.id)||t.id==='s26'&&chosen===1&&a.stats.changeAnxiety>=50)&&next.status==='completed')finish(a);}
 return true;
}
// Keep the invitation in the transcript so replay and the live scene agree.
function openingReply(i,reply){
 if([3,4,5,6,15,16,18,20,21,22,23].includes(i))return reply;
 if(i===17)return 'そっか。入学式だったもんね。よかったら、ゆっくり一緒に帰らない？';
 if(i===19)return '今日はまっすぐ帰りたいな。途中まで一緒に歩くのはどう？';
 return reply+'　ねえ、一緒に帰ろうよ！';
}
function departure(a,together){
 const answers={
  5:'僕のクラスにも、少し話せた子がいるよ。',
  6:'僕も、今日話した子と少しずつ仲良くなれたらいいな。',
  15:'ちょっとぼんやりしてた。声をかけてくれてありがとう。',
  16:'うん、大丈夫。ちょっと気が抜けただけだよ。',
  18:'帰り道、少し話せたらと思って。',
  21:a.evidence.waitAnswered?'うん、もう準備できたよ。':'ごめん、もう大丈夫だった。'
 };
 if(!together){
  const change={3:'ごめん、自分から誘ったのに。今日はやっぱり一人で帰ってもいい？',18:'帰りに誘おうかと思ったけど、また今度にするね。',21:a.evidence.waitAnswered?'待ってもらったのにごめん。今日は別々に帰ろう。':'やっぱり時間がかかりそうだから、先に帰ってて。'};
  return [change[a.opening]||((answers[a.opening]||'')+'今日は別々に帰ろうか。'),'そっか、分かった！ また時間が合う日にね。'];
 }
 if(a.opening===3)return ['じゃあ、行こうか。','うん！'];
 if(a.opening===4)return ['うん、歩きながら聞かせて。','じゃあ、靴を履き替えたら出発ね！'];
 if(a.opening===19)return ['うん、寄り道はまた今度にしよう。','決まり！ じゃあ、帰ろっか。'];
 if(answers[a.opening])return [answers[a.opening]+'一緒に帰らない？','うん！ じゃあ、帰ろっか。'];
 return ['うん、一緒に帰ろう。','やった。じゃあ、帰ろっか！'];
}
function act(a,k,v=null){
 if(a.schema!==3&&a.schema!==4)return old.act(a,k,v);
 if(a.status!=='active')return false;
 if(k==='opening'&&a.phase==='opening'&&Number.isInteger(v)&&old.openings[v]){
 a.opening=v;const o=A.openings[v];a.history.push({type:'opening',id:v,player:o.player,line:a.schema===4?openingReply(v,o.reply):o.reply,cue:o.cue});openingEffects(a,v);clock(a,60);if([20,22,23].includes(v))finish(a,true);else a.phase='invite';
 }else if(k==='wait'&&a.phase==='invite'&&a.opening===21&&!a.evidence.waitAnswered&&[1,3].includes(v)&&a.minute+v<=1110){a.evidence.waitAnswered=true;a.history.push({type:'transition',player:v===1?'一分くらいで戻れるよ。':'三分くらい待ってもらえる？',line:'うん、それくらいなら大丈夫。準備ができたら声かけてね。',source:'reauthored'});clock(a,v*60);a.history.push({type:'transition',player:'お待たせ、美咲。',line:'おかえり！ 準備できた？',source:'reauthored'});
 }else if(k==='invite'&&a.phase==='invite'&&typeof v==='boolean'){
 if(a.schema===4){
  const [player,line]=departure(a,v);
  a.history.push({type:'transition',player,line,source:'reauthored'});
 }
 if(!v)finish(a,true);
 else {a.evidence.walkStarted=true;a.phase='walk';a.stage=1;}
 }else if(k==='topic'&&a.phase==='walk'&&v&&typeof v.id==='string'){
 const t=available(a).find(t=>t.id===v.id);if(!t)return false;
 if(t.source==='approved'||t.source==='reauthored'){a.cursor=D.dialogueStart(t.id,a.schema===4?'story-polished':'story',{nearHome:a.stage===4});a.phase='dialogue';if(!speak(a,0))return false;}
 else {a.history.push({type:'topic',id:t.id,kind:t.kind,player:t.line,line:t.reply,provisional:true});clock(a,100,true);completeTopic(a,t,0,false);if(a.walkSeconds>=1680)finish(a);}
 v={id:t.id};
 }else if(k==='next'&&a.phase==='dialogue'&&Number.isInteger(v)&&speak(a,v)){}
 else if(k==='hurtJoke'&&a.phase==='walk'&&a.evidence.joke&&!a.conflict&&!a.seen.includes('hurtJoke')){
 const t=old.legacyCatalog.find(x=>x.id==='t92');if(!t)return false;
 a.history.push({type:'topic',id:'draft-hurt',kind:'hurt',player:t.line,line:t.reply,source:'reauthored'});
 effects(a,'hurtJoke','hurt');clock(a,30);
 }else if(k==='clarify'&&a.phase==='walk'&&a.conflict&&a.evidence.hurtJoke&&!a.seen.includes('clarify')){
 a.history.push({type:'topic',id:'story-clarify',kind:'listen',player:'ごめん。ふざけたつもりだったけど、嫌な言い方になったね。',line:'……私も、わざと傷つけようとしてるって決めつけちゃった。少し落ち着いて話せる？',source:'reauthored'});
 a.evidence.misunderstanding=true;a.evidence.bothAtFault=true;a.evidence.repairWilling=true;
 impact(a,'clarify',[[7,12]],{29:2},1);clock(a,30);
 }else if(k==='repair'&&a.phase==='walk'&&a.conflict&&a.evidence.apologyAcknowledged===true&&!a.seen.includes('repairConfirm')){
 // Draft-only bridge: actual prior hurt, completed apology and explicit acceptance.
 a.history.push({type:'topic',id:'draft-repair',kind:'apology',player:'ごめん、次は気をつけるね。もう話しても大丈夫？',line:'うん、分かってくれてありがとう。少しずついつも通りにしよう。',source:'reauthored'});
 impact(a,'repairConfirm',[[2,18],[7,15],[4,15]],{29:3,26:-2},5);
 a.conflict=false;a.repaired=true;a.evidence.apologyAcknowledged=false;a.psychology[31]=Math.max(0,a.psychology[31]-20);a.psychology[28]=Math.max(0,a.psychology[28]-15);clock(a,30);
 }else if(k==='stopTopic'&&a.phase==='dialogue'){const t=catalog.find(t=>t.id===a.cursor.id);completeTopic(a,t,0,true);a.cursor=null;a.phase='walk';if(a.walkSeconds>=1680)finish(a);}
 else if(k==='silence'&&a.phase==='walk'){a.history.push({type:'silence'});clock(a,Math.min(60,1680-a.walkSeconds),true);if(a.walkSeconds>=1680)finish(a);}
 else if(k==='farewell'&&a.schema===4&&a.phase==='walk'){finish(a,true,true);}
 else if(k==='leave'&&['walk','dialogue'].includes(a.phase)){if(a.schema===4){a.history.push({type:'transition',player:'今日はこの辺で別れようか。',line:a.conflict?'……うん。少し考える時間が欲しいな。じゃあね。':'そっか。分かった！ 気をつけて帰ってね。',source:'reauthored'});}finish(a,true);}
 else if(k==='closeNext'&&a.phase==='closing'){closePair(a);}
 else if(k==='stopFarewell'&&a.schema===4&&a.phase==='closing'){a.status='result';a.phase='result';}
 else return false;
 a.log.push([k,v]);return true;
}
function restore(raw){if(raw?.schema===1||raw?.schema===2)return old.restore(raw);if(!raw||![3,4].includes(raw.schema)||!Array.isArray(raw.log)||raw.log.length>512)return null;try{const a=blank(raw.at,raw.schema);for(const x of raw.log){if(!Array.isArray(x)||!act(a,x[0],x[1]))return null;}return a;}catch{return null;}}
root.OBD_EVENT0004_CORE=Object.freeze({...old,registry,catalog,legacyCatalog:old.legacyCatalog,available,blank,act,restore,rank:a=>a.schema!==3&&a.schema!==4?old.rank(a):D.rank(a.score),gates});
})(globalThis);
