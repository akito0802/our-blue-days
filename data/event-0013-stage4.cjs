/* Stage 4 isolated result, evidence, memory and replay harness. Not loaded by index.html. */
'use strict';
const F=require('./event-0013-foundation.js');
const E=require('./event-0013-stage3.cjs');
const L=require('./event-0013-approved-ledger.json').approved;
const R=require('./event-0013-stage2-reactions.json');
const endings=require('./event-0013-stage4-endings.json');
const cp=x=>JSON.parse(JSON.stringify(x));
const scoreOK=x=>Number.isFinite(x)&&x>=0&&x<=100;
const row=(names,i)=>({id:String(i+1).padStart(3,'0'),name:names[i],status:'unobserved',value:null,source:null});
const weights=Object.keys(F.data.weights);
// Candidate grouping of the 90 scored fields. Last 10 are output/quality metadata, not points.
const groupByItem=[
1,1,6,6,3,3,3,6,5,1, 0,0,0,0,0,0,3,0,0,3,
2,2,2,2,2,2,2,2,2,2, 4,4,4,4,4,4,4,4,4,4,
1,1,1,1,2,5,5,1,5,5, 5,5,5,0,5,5,1,5,5,5,
3,3,3,3,2,3,3,3,3,3, 4,4,4,5,0,5,3,5,5,5,
6,6,6,6,6,6,7,7,7,3
];
if(groupByItem.length!==90)throw Error('score grouping count');
const autoEval={1:'好感度',2:'信頼度',3:'親密度',4:'友情度',5:'安心感',6:'警戒心',7:'心理的距離',8:'主人公への興味',9:'人物理解',11:'思いやりへの反応',12:'優しさへの反応',14:'負担への理解',15:'感謝',16:'時間尊重への安心',19:'共感',20:'相互尊重',21:'業務への安心',22:'責任感への評価',30:'業務上の信頼',31:'料理への関心',36:'料理・趣味への共鳴',40:'料理談義の満足',42:'誠実さへの評価',44:'努力への共感',46:'価値観への共鳴',47:'価値観相違への理解',48:'約束への安心',51:'話しやすさ',54:'傾聴への安心',55:'話題転換への安心',56:'深掘り意欲',59:'会話の相互性',60:'会話終了への納得',61:'安心感',64:'本人意思の尊重',68:'心理的負担',69:'共感',70:'心理回復',71:'カフェへの関心',72:'生活への共感',73:'趣味の共有意欲',77:'自己開示への配慮',78:'会話満足',81:'友情度',82:'個人的な好意',83:'恋愛的関心',84:'特別感',85:'友情と恋愛の識別',86:'接客と好意の識別',87:'再会への期待',88:'個人的交流意欲',90:'相互尊重'};
// Reverse risk indicators for positive scoring. Unmapped or unobserved fields remain null.
const inverse=new Set([6,7,68]);
function setRow(rows,n,value,source,status='observed'){
 if(!Number.isInteger(n)||n<1||n>rows.length||!source)return false;
 rows[n-1]={...rows[n-1],status,value:cp(value),source};return true;
}
function make(ctx={}){
 const initial=cp(ctx);const s=E.create(initial);if(initial.policy===21)initializeOfficialPsychology(s,initial);if(initial.policy===21&&initial.psychologyRevision===23)for(const name of revision23Channels)s.psychology[name]=null;if(initial.policy===21&&initial.lifeRevision===24)for(const name of revision24Channels)s.psychology[name]=null;if(initial.policy===21&&initial.psychologyRevision25===25)for(const name of revision25Channels)s.psychology[name]=null;if(initial.policy===21&&initial.detailRevision25===25)for(const name of detail25Channels)s.psychology[name]=null;if(initial.policy===21&&initial.auditRevision26===26)for(const name of audit26Channels)s.psychology[name]=null;
 return {schema:1,event:'0013',initial,state:s,ops:[],evaluationInputs:{},memoryInputs:{},initialPsych:cp(s.psychology),initialRelationship:cp(s.relationship),initialWork:{working:s.working,crowded:s.crowded,role:s.role},final:null};
}
// The adapter may submit a measured score only for a specific recorded source.
// These calls are internal simulation inputs, not player dialogue or self-rating.
function sourceExists(w,source){const s=w.state;return typeof source==='string'&&source.length>0&&(s.history.some(h=>h.reactionId===source||h.topicId===source||h.source===source)||s.observations.some(o=>o.source===source)||s.evidence.some(e=>e.source===source));}
function evalInput(w,o){
 if(w.state.phase==='ended'||!Number.isInteger(o.item)||o.item<1||o.item>90||!scoreOK(o.value)||!sourceExists(w,o.source)||w.evaluationInputs[o.item]?.source===o.source)return false;
 w.evaluationInputs[o.item]={value:o.value,source:o.source};return true;
}
// Fact-bearing slots only; system-generated rows cannot be overridden. Identity is not inferred from placeholder text.
const factSlots=new Set([5,7,8,9,10,21,22,23,24,25,26,27,28,29,30,31,32,36,45,46,47,48,49,58,59,60,71,73,74,75,76,77,78]);
function memoryInput(w,o){
 if(w.state.phase==='ended'||!factSlots.has(o.item)||!sourceExists(w,o.source)||typeof o.value!=='string'||!o.value.trim()||o.value.length>400||!['observed','reported','inferred','pending'].includes(o.status))return false;
 if([7,8,9,10,11,12,13,14].includes(o.item)&&!w.state.knownName)return false;
 if(o.item===9&&!w.state.knownHerName)return false;
 if([76,77].includes(o.item))return false; // No appointment writer yet; do not fabricate agreement.
 const prior=w.memoryInputs[o.item];if(prior?.source===o.source&&prior.value===o.value&&prior.status===o.status)return false;
 w.memoryInputs[o.item]={value:o.value.trim(),source:o.source,status:o.status};return true;
}
// Provisional event-authored break, not a shift completion or promise. Mashiro may offer it
// only once to a customer, after demonstrated trust and with time left.
function canBreak(w){
 const s=w.state;return s.phase==='conversation'&&!s.pending&&s.role==='customer'&&s.working&&!s.crowded&&s.relationship.信頼度>=35&&s.ctx.availableMinutes!==null&&s.ctx.availableMinutes-s.minutes>=6&&!w.ops.some(o=>o.type==='break');
}
function takeBreak(w){
 if(!canBreak(w))return false;
 const s=w.state;s.history.push({speaker:'mashiro',line:'少し休憩に入るので、よかったら、もう少しお話ししましょうか。',source:'break-offer'});
 return E.updateWork(s,{working:false,crowded:false,availableMinutes:Math.min(10,s.ctx.availableMinutes-s.minutes)});
}
// Provisional authored player choices. Only the actual selected statement becomes a fact.
const statements={
 T012:{line:'僕もコーヒーの香りが好きです。',reply:'香りが好きなんですね。私も楽しんでいます。',slot:22,value:'コーヒーの香りが好き',kind:'confirmedCafeCommonality'},
 T019:{line:'僕もカフェ巡りが好きです。',reply:'同じ趣味なんですね。お店ごとの違いを見つけるのは楽しいです。',slot:29,value:'カフェ巡りが共通の趣味',kind:'confirmedCafeCommonality'},
 T021:{line:'僕も料理を楽しむことが好きです。',reply:'料理が好きなんですね。共通の話題があって嬉しいです。',slot:29,value:'料理を楽しむことが共通の趣味',kind:'confirmedHobbyCommonality'},
 T030:{line:'僕も無理なくおいしく食べることを大切にしたいです。',reply:'同じ考え方なんですね。食事の時間を楽しみたいです。',slot:28,value:'無理なくおいしく食べる',kind:'confirmedValueCommonality'},
 T035:{line:'担当を確認してから協力することが大事ですね。',reply:'そうですね。確認してくださると安心できます。',slot:36,value:'担当確認と声掛けを尊重',kind:'understoodWork'},
 T061:{line:'僕もできることとできないことを正直に伝えたいです。',reply:'その考え方、私も大切にしたいです。',slot:58,value:'できることとできないことを正直に伝える',kind:'confirmedValueCommonality'},
 T062:{line:'僕も相手が望むことを先に聞くようにしたいです。',reply:'お互いに気持ちを確かめるって大切ですね。',slot:58,value:'相手が望むことを確かめる',kind:'confirmedValueCommonality'},
 T065:{line:'意見が違っても、まず相手の話を聞きたいです。',reply:'私もそう思います。違いを尊重できると安心します。',slot:59,value:'違いを尊重して話を聞く',kind:'respectedDifference'},
 T068:{line:'僕も相手の時間を大切にしたいです。',reply:'ありがとうございます。無理なく話せると嬉しいです。',slot:58,value:'相手の時間を尊重する',kind:'confirmedValueCommonality'}
};
const extraStatements={
 T013:{line:'僕は香りのよい紅茶が好きです。',reply:'香りのよい紅茶がお好きなんですね。',slot:23,value:'香りのよい紅茶が好き'},
 T015:{line:'僕は甘さ控えめの飲み物が好きです。',reply:'甘さ控えめがお好みなんですね。',slot:21,value:'甘さ控えめの飲み物'},
 T016:{line:'僕は焼き菓子が好きです。',reply:'焼き菓子がお好きなんですね。',slot:24,value:'焼き菓子が好き'},
 T023:{line:'僕は辛い食べ物が少し苦手です。',reply:'そうなんですね。無理に食べなくて大丈夫ですよ。',slot:26,value:'辛い食べ物が苦手'},
 T045:{line:'僕は音楽を聴くのが好きです。',reply:'音楽が趣味なんですね。どんな曲を聴くのか、また聞かせてください。',slot:45,value:'音楽を聴くこと'},
 T091:{line:'僕はこれから料理をもっと勉強したいです。',reply:'素敵な目標ですね。自分のペースで続けられるといいですね。',slot:48,value:'料理をもっと勉強したい'}
};
function statementFor(w){
 const id=w.state.pending;
 if([3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&id==='T002'&&w.initial.playerName&&w.initial.playerFamily&&w.initial.playerGiven&&!w.state.knownName)return {line:'僕は'+w.initial.playerName+'です。よろしくお願いします。',reply:'私は橘真白です。'+w.initial.playerFamily+'さんですね。よろしくお願いします。',identity:true};
 if([7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&id==='T081'&&!w.state.working&&w.state.relationship.信頼度>=50&&w.state.relationship.警戒心<=25)return {line:'無理のない範囲で、友達として少しずつ知り合えたら嬉しいです。',reply:'私も友達として少しずつお話しできたら嬉しいです。',slot:49,value:'友達として少しずつ交流する意向を確認',friend:true};
 if([10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&id==='T024')return {line:'僕も、家では身近な材料を無駄にせず使いたいです。',reply:'私もそう思います。毎日続けられる工夫が大切ですよね。',slot:47,value:'身近な材料を無駄にしない暮らし方',kind:'confirmedValueCommonality',lifeValues:true};
 if([10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&id==='T038')return {line:'僕も、引き受ける前に担当とできることを確かめたいです。',reply:'そうですね。無理に引き受けず、責任を持つ考え方は私も大切にしています。',slot:36,value:'担当とできることを確かめて責任を持つ',kind:'understoodWork',workValues:true};
 if([11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&id==='T085'&&!w.state.working&&w.state.relationship.信頼度>=50&&w.state.relationship.警戒心<=20)return {line:'今日の会話が心に残りそうです。急いで関係を決めずに、また話せたら嬉しいです。',reply:'私も今日のお話は印象に残りそうです。お互い無理せず、またお話ししましょうね。',slot:60,value:'双方が今日の会話を印象深いと明示した',specialMemory:true};
 if([16,17,18,19,20,21].includes(w.initial.policy)&&id==='T074'&&!w.state.working&&w.state.relationship.信頼度>=40&&w.state.relationship.安心感>=35&&w.state.relationship.警戒心<=20&&!w.state.boundary&&!w.ops.some(o=>o.type==='respond'&&['pressure','workPressure','valuePressure'].includes(o.kind)))return {line:'話せる範囲をお互いに大切にできると、僕も安心します。',reply:'ここまで急かさず聞いてくださったので、私も安心して話せました。ありがとうございます。',slot:60,value:'真白が急かされず安心して話せたと明示した',safetyFeedback:true};
 if([18,19,20,21].includes(w.initial.policy)&&id==='T082'&&!w.state.working&&w.state.relationship.信頼度>=50&&w.state.relationship.安心感>=45&&w.state.relationship.警戒心<=20&&w.state.evidence.some(e=>e.kind==='confirmedValueCommonality'||e.kind==='mutualSafetyFeedback')&&!w.ops.some(o=>o.type==='respond'&&['pressure','workPressure','valuePressure'].includes(o.kind)))return {line:'信頼はこれからも、小さな約束や相手への配慮を積み重ねて育てたいです。',reply:'そうですね。今日のお話で、急がずに信頼を育てたいという気持ちが伝わりました。',slot:60,value:'信頼を急がず行動の積み重ねで育てる意向を双方で確認',trustFeedback:true};
 if([19,20,21].includes(w.initial.policy)&&id==='T027')return {line:'僕は鮮度を見て、使い切れる量を選ぶことを大切にしたいです。',reply:'私も、食材を無駄にしない選び方を大切にしたいです。',slot:47,value:'鮮度と使い切れる量を考えて食材を選ぶ',kind:'confirmedValueCommonality',ingredientValues:true};
 if([19,20,21].includes(w.initial.policy)&&id==='T029')return {line:'誰かに料理を作るなら、苦手なものや食べられないものを先に聞きたいです。',reply:'そうですね。相手の希望を確かめてから作るのは大切だと思います。',slot:58,value:'料理を作る前に相手の好みや食べられないものを確認する',kind:'confirmedValueCommonality',foodCare:true};
 if([20,21].includes(w.initial.policy)&&id==='T108')return {line:'僕も人を思いやりながら、自分の生活や目標も大切にしていきたいです。',reply:'私も、お互いが無理をしないで大切なことを守れるといいと思います。',slot:58,value:'周囲への思いやりと自分の生活や目標を両立する',kind:'confirmedValueCommonality',lifePrinciple:true};
 if(w.initial.policy===21&&id==='T104'&&w.state.ctx.abilities.cooking>0)return {line:'僕も家で料理を作った経験があります。まだ少しずつ覚えているところです。',reply:'実際に作った経験があるんですね。どんな工夫をしたか、また聞かせてください。',slot:27,value:'自宅で料理を作った経験があると本人が話した',cookingReport:true};
 if(w.initial.policy===21&&w.initial.lifeRevision===24&&id==='T049'&&w.state.ctx.abilities.life>0)return {line:'僕も家で身の回りのことを少しずつ自分でやっています。',reply:'日頃から生活のことを自分でやっているんですね。どんな工夫をしているのか聞いてみたいです。',slot:47,value:'自宅で生活に関する作業を行っていると本人が話した'};
 if(w.initial.policy===21&&w.initial.detailRevision25===25&&id==='T030')return {line:'僕も家庭や地域ごとの食べ方を知りながら、無理なくおいしく食べることを大切にしたいです。',reply:'私もいろいろな食べ方を知るのは楽しいと思います。食事の時間を大切にしたいですね。',slot:28,value:'家庭や地域の食べ方を知り、無理なくおいしく食べる',kind:'confirmedValueCommonality'};
 if(w.initial.policy===21&&id==='T112')return {line:'僕も料理や人に伝える力を少しずつ伸ばしたいです。',reply:'お互いに、自分のペースで身につけていけるといいですね。',slot:48,value:'料理と人に伝える力を伸ばしたい',growthPlan:true};
 return statements[id]||([3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)?extraStatements[id]:null)||null;
}
function express(w){
 const s=w.state,id=s.pending,t=statementFor(w);if(!t||s.phase!=='conversation')return false;
 // Let the normal conversation engine advance its clock and enforce limits.
 if(!E.respond(s,{kind:'answer',line:t.line}))return false;
 s.history[s.history.length-1].line=t.reply;
 const source=id+':statement';s.history.at(-1).source=source;
 if(t.identity){s.knownName=true;s.knownHerName=true;w.address='surname';w.memoryInputs[7]={value:w.initial.playerFamily,source,status:'reported'};w.memoryInputs[8]={value:w.initial.playerGiven,source,status:'reported'};w.memoryInputs[9]={value:t.reply,source,status:'observed'};w.memoryInputs[71]={value:w.initial.playerFamily+'さん',source,status:'observed'};return true;}
 const previous=w.memoryInputs[t.slot];
 w.memoryInputs[t.slot]={value:[7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&previous&&previous.value!==t.value?[...(Array.isArray(previous.value)?previous.value:[{value:previous.value,source:previous.source}]),{value:t.value,source}]:t.value,source,status:'reported'};
 if([7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&t.friend){s.evidence.push({kind:'explicitFriendAgreement',source});F.change(s,'友情度',3);s.psychology.友情度=s.relationship.友情度;s.observations.push({name:'友情度',value:s.relationship.友情度,source});return true;}
 if([7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&id==='T035'&&s.role!=='customer'&&s.ctx.authorized&&s.working&&s.history.some(h=>h.actionId===16)){s.evidence.push({kind:'agreedWorkCoordination',source});}
 if([10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&t.lifeValues)s.evidence.push({kind:'mutualLifeValues',source});if([10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&t.workValues)s.evidence.push({kind:'mutualWorkValues',source});
 if([11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&t.specialMemory){s.evidence.push({kind:'mutualMemorableExchange',source});F.change(s,'特別感',4);s.psychology.特別感=s.relationship.特別感;s.observations.push({name:'特別感',value:s.relationship.特別感,source});}
 if([12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){const channel={T024:'生活への共感',T038:'責任感への評価',T065:'価値観相違への理解',T068:'時間尊重への安心',T030:'食事への価値観',T045:'趣味の共有意欲'}[id];if(channel){const prev=s.psychology[channel];const value=Math.min(100,Math.max(0,Number.isFinite(prev)?prev+8:65));s.psychology[channel]=value;s.observations.push({name:channel,value,source});}}
 if([18,19,20,21].includes(w.initial.policy)&&t.trustFeedback){s.evidence.push({kind:'mutualTrustFeedback',source});for(const [metric,amount] of [['信頼度',4],['安心感',3]]){F.change(s,metric,amount);s.psychology[metric]=s.relationship[metric];s.observations.push({name:metric,value:s.relationship[metric],source});}w.memoryInputs[60].status='observed';return true;}
 if([16,17,18,19,20,21].includes(w.initial.policy)&&t.safetyFeedback){s.evidence.push({kind:'mutualSafetyFeedback',source});for(const [metric,delta] of [['信頼度',4],['安心感',5]]){F.change(s,metric,delta);s.psychology[metric]=s.relationship[metric];s.observations.push({name:metric,value:s.relationship[metric],source});}s.psychology['会話満足']=80;s.observations.push({name:'会話満足',value:80,source});w.memoryInputs[60].status='observed';return true;}
 if([18,19,20,21].includes(w.initial.policy)&&['confirmedValueCommonality','confirmedCafeCommonality','confirmedHobbyCommonality','respectedDifference','understoodWork'].includes(t.kind)&&!s.boundary&&!s.ignoredRefusal){const prior=w.ops.filter(o=>o.type==='express').length;if(prior<6){for(const [metric,amount] of [['信頼度',2],['安心感',2]]){F.change(s,metric,amount);s.psychology[metric]=s.relationship[metric];s.observations.push({name:metric,value:s.relationship[metric],source});}}}
 if([19,20,21].includes(w.initial.policy)&&(t.ingredientValues||t.foodCare)){const key=t.ingredientValues?'confirmedIngredientValues':'confirmedFoodCare';s.evidence.push({kind:key,source});const metric=t.ingredientValues?'食事への価値観':'相手への配慮';const value=Math.min(100,(Number.isFinite(s.psychology[metric])?s.psychology[metric]:50)+8);s.psychology[metric]=value;s.observations.push({name:metric,value,source});}
 if([20,21].includes(w.initial.policy)&&t.lifePrinciple)s.evidence.push({kind:'mutualLifePrinciple',source});
 if(w.initial.policy===21&&t.cookingReport)s.evidence.push({kind:'reportedCookingExperience',source});if(w.initial.policy===21&&t.growthPlan)s.evidence.push({kind:'reportedGrowthPlan',source});
 if(!t.kind)return true;
 // Shared opinions/hobbies follow the two explicit statements; they never establish practical ability.
 const event={id:source,kind:t.kind,value:75,mutual:true};
 if(s.phase!=='ended')E.recordVerifiedEvent(s,event);
 else s.evidence.push({kind:t.kind,source,eventId:source});
 const metric=t.kind==='confirmedValueCommonality'?'価値観への共鳴':t.kind==='confirmedCafeCommonality'||t.kind==='confirmedHobbyCommonality'?'料理・趣味への共鳴':null;
 if(metric){F.change(s,metric,8);s.psychology[metric]=s.relationship[metric];s.observations.push({name:metric,value:s.relationship[metric],source})}
 return true;
}
function addressOptions(w){
 const s=w.state;if(s.phase!=='conversation'||s.pending||!s.knownName||!w.initial.playerFamily||!w.initial.playerGiven)return [];
 const opts=!w.address?['surname']:w.address==='surname'&&!s.working&&s.relationship.信頼度>=45&&!w.addressDecided?['given','keep']:[];
 if([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&s.knownHerName&&!w.herAddress)opts.push('herSurname');
 return opts;
}
function address(w,o){
 if(!addressOptions(w).includes(o.value))return false;
 const s=w.state,source='address:'+o.value;
 if(o.value==='herSurname'){
  w.herAddress='橘さん';s.history.push({speaker:'player',line:'橘さんとお呼びしてもいいですか？',source},{speaker:'mashiro',line:'はい、橘さんで大丈夫ですよ。',source});
  w.memoryInputs[71]={value:{mashiroToPlayer:w.address==='given'?w.initial.playerGiven+'さん':w.address==='surname'?w.initial.playerFamily+'さん':null,playerToMashiro:w.herAddress},source,status:'observed'};
  if([6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){const previous=w.memoryInputs[73];w.memoryInputs[73]={value:[...(previous?(Array.isArray(previous.value)?previous.value:[{decision:previous.value,source:previous.source}]):[]),{decision:'真白本人が苗字呼びを了承',source}],source,status:'observed'};}
  return advanceSocialMinute(s);
 }
 if(o.value==='surname'){w.address='surname';s.history.push({speaker:'player',line:'苗字で呼んでください。',source},{speaker:'mashiro',line:w.initial.playerFamily+'さんですね。よろしくお願いします。',source});}
 else{w.addressDecided=true;if(o.value==='given'){w.address='given';s.history.push({speaker:'player',line:'名前で呼んでもらえると嬉しいです。',source},{speaker:'mashiro',line:'では、'+w.initial.playerGiven+'さんと呼びますね。',source})}else{s.history.push({speaker:'player',line:'苗字のままでお願いします。',source},{speaker:'mashiro',line:'分かりました。今までの呼び方にしますね。',source})}}
 w.memoryInputs[71]={value:w.herAddress?{mashiroToPlayer:w.address==='given'?w.initial.playerGiven+'さん':w.initial.playerFamily+'さん',playerToMashiro:w.herAddress}:w.address==='given'?w.initial.playerGiven+'さん':w.initial.playerFamily+'さん',source,status:'observed'};
 const choice=o.value==='keep'?'名前呼びを保留':'双方が了承';
 const previous=w.memoryInputs[73];
 w.memoryInputs[73]={value:[6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&previous?[...(Array.isArray(previous.value)?previous.value:[{decision:previous.value,source:previous.source}]),{decision:choice,source}]:choice,source,status:'observed'};
 return advanceSocialMinute(s);
}
function advanceSocialMinute(s){s.minutes++;s.turn++;if(s.turn>=100)return E.finish(s,'turn-limit');if(s.ctx.availableMinutes!==null&&s.minutes>=s.ctx.availableMinutes)return E.finish(s,'time-limit');return true}
function promiseOptions(w){
 const s=w.state;if(s.phase!=='conversation'||s.pending||s.working||s.relationship.信頼度<40||w.promiseDecision||w.concreteDecision)return [];
 return ['accept','hold','decline'];
}
function promise(w,o){
 if(!promiseOptions(w).includes(o.value))return false;
 const s=w.state,source='promise:'+o.value;w.promiseDecision=o.value;
 // A non-scheduled intention is not a concrete appointment. Keep calendar untouched.
 s.history.push({speaker:'mashiro',line:'また自然に会えたら、今日の話の続きをしてもいいですか？',source},{speaker:'player',line:({accept:'はい、自然に会えたときに。',hold:'今は決めずにおきたいです。',decline:'今は遠慮しておきます。'})[o.value],source});
 w.memoryInputs[78]={value:({accept:'再会の意向に同意（日時未確定）',hold:'保留',decline:'拒否'})[o.value],source,status:'observed'};
 if(o.value==='accept')w.memoryInputs[75]={value:'自然な再会への希望',source,status:'reported'};
 return advanceSocialMinute(s);
}
// A concrete in-person offer is separate from a wish to meet again.
function appointmentCandidate(w){
 const a=w.initial.appointmentCandidate;
 return a&&a.place==='cafe'&&Number.isSafeInteger(a.start)&&a.start>=17*1440+840+1440&&a.start<=17*1440+840+8*1440&&a.duration===90&&typeof a.label==='string'&&a.label.length<=80?a:null;
}
function concreteOptions(w){
 const s=w.state;
 if(!appointmentCandidate(w)||s.phase!=='conversation'||s.pending||s.working||s.relationship.信頼度<45||s.relationship.警戒心>25||w.concreteDecision||['hold','decline'].includes(w.promiseDecision)||s.ctx.availableMinutes!==null&&s.ctx.availableMinutes-s.minutes<2)return [];
 return ['accept','hold','decline'];
}
function concrete(w,o){
 if(!concreteOptions(w).includes(o.value))return false;
 const s=w.state,a=appointmentCandidate(w),source='concrete:'+o.value;
 w.concreteDecision=o.value;
 s.history.push({speaker:'mashiro',line:a.label+'に、このカフェでまたお話ししませんか？ 私も予定を空けられそうです。',source},{speaker:'player',line:({accept:'はい、その日時にここでお会いしましょう。',hold:'予定を確認してからにしたいです。',decline:'今回は遠慮しておきます。'})[o.value],source});
 const decision=o.value==='accept'?'双方が日時・場所に合意':o.value==='hold'?'具体的な約束を保留':'具体的な約束を拒否';
 const prior=w.memoryInputs[78];
 w.memoryInputs[78]={value:[5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&prior?[{decision:prior.value,source:prior.source},{decision,source}]:decision,source,status:'observed'};
 if([6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&o.value!=='accept'&&w.promiseDecision==='accept')w.memoryInputs[75]={value:'自然な再会への意向は同意済み・具体的な約束は'+(o.value==='hold'?'保留':'辞退'),source,status:'observed'};
 if(o.value==='accept'){
   s.appointment={person:'mashiro',place:a.place,start:a.start,duration:a.duration,kind:'outing',source:'event0013-in-person'};
   w.memoryInputs[75]={value:'双方が再会を希望',source,status:'observed'};
 }
 return advanceSocialMinute(s);
}
function cooperationOptions(w){const s=w.state;return [8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&s.phase==='conversation'&&!s.pending&&s.working&&!s.crowded&&s.role!=='customer'&&s.ctx.authorized&&s.relationship.警戒心<=25&&s.evidence.some(e=>e.kind==='agreedWorkCoordination')&&!w.ops.some(o=>o.type==='cooperate')&&s.ctx.availableMinutes!==null&&s.ctx.availableMinutes-s.minutes>=3?['check','decline']:[];}
function cooperate(w,o){if(!cooperationOptions(w).includes(o.value))return false;const s=w.state,source='cooperation:'+o.value; s.history.push({speaker:'mashiro',line:'担当内の空いているトレーを一緒に確認してもらえますか？',source},{speaker:'player',line:o.value==='check'?'はい。使ったトレーと未使用のトレーを分けて確認します。':'今は担当の作業を優先しますね。',source},{speaker:'mashiro',line:o.value==='check'?'確認できました。担当を守って手伝ってくださってありがとうございます。':'分かりました。無理にお願いしませんね。',source});if(o.value==='check'){F.change(s,'業務上の信頼',8);F.change(s,'信頼度',5);F.change(s,'安心感',4);for(const k of ['業務上の信頼','信頼度','安心感']){s.psychology[k]=s.relationship[k];s.observations.push({name:k,value:s.relationship[k],source})}E.recordVerifiedEvent(s,{id:source,kind:'authorizedHelp',value:85});s.evidence.push({kind:'completedTrayCheck',source});w.memoryInputs[[10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)?35:38]={value:'担当範囲のトレー確認を真白と完了（イベント内）',source,status:'observed'};if([10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy))w.memoryInputs[38]={value:'真白の申し出を受け、担当範囲を守って協力した',source,status:'observed'};}return advanceSocialMinute(s);}
function responseOptions(w){const s=w.state;if(s.phase!=='conversation'||!s.pending)return [];const a=['listen','respect','skip','pressure'];if([6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){if(s.working&&['T007','T031','T035','T037','T039','T094'].includes(s.pending))a.push('workPressure');if(Number(s.pending.slice(1))>=61&&Number(s.pending.slice(1))<=70)a.push('valuePressure')}return a;}
function response(w,o){const s=w.state;if(!['workPressure','valuePressure'].includes(o.kind))return E.respond(s,{kind:o.kind,line:o.line});if(!responseOptions(w).includes(o.kind))return false;const id=s.pending;if(!E.respond(s,{kind:'pressure'}))return false;const source=id+':'+o.kind;const pair=s.history.slice(-2);pair[0].line=o.kind==='workPressure'?'仕事より僕との話を優先してください。':'僕の考え方が正しいので、同じように考えてください。';pair[1].line=o.kind==='workPressure'?'仕事中ですので、今は業務を優先させてください。':'考え方は人それぞれです。押しつけないでくださいね。';s.evidence.push({kind:o.kind==='workPressure'?'disruptedWork':'imposedValues',source});return true;}
const allowedOps={cooperate, concrete, express, address, promise, break:takeBreak,open:(w,o)=>E.open(w.state,o.action),talk:(w,o)=>E.talk(w.state,o.id),respond:response,work:(w,o)=>E.updateWork(w.state,o.ctx),resume:(w,o)=>E.resume(w.state,o.ctx),boundary:(w,o)=>E.boundary(w.state,o.respect),finish:(w)=>!([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&w.state.phase==='boundary')&&E.finish(w.state,[16,17,18,19,20,21].includes(w.initial.policy)&&w.state.working&&!w.state.pending&&w.state.ctx.availableMinutes!==null&&w.state.ctx.availableMinutes-w.state.minutes<=1?'work-end':'voluntary'),verified:(w,o)=>E.recordVerifiedEvent(w.state,o.event),measure:(w,o)=>E.recordMeasuredPsychology(w.state,o.measurement),evaluateItem:evalInput,remember:memoryInput};
// Versioned simulation observations: existing pre-v3 replays retain their original behavior.
function observeChoice(w,op,before){
 if(![3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy))return;
 const s=w.state,source='choice:'+w.ops.length+':'+op.type;
 const put=(name,value)=>{if(!Object.hasOwn(s.psychology,name)||Object.hasOwn(s.relationship,name))return;s.psychology[name]=Math.max(0,Math.min(100,value));s.observations.push({name,value:s.psychology[name],source})};
 const delta=(name,value)=>{F.change(s,name,value);if(Object.hasOwn(s.psychology,name)){s.psychology[name]=s.relationship[name];s.observations.push({name,value:s.relationship[name],source})}};
 if(op.type==='respond'&&op.kind==='respect'){
  put('思いやりへの反応',65);put('本人意思の尊重',80);put('気遣いへの満足',65);
  if(before.pending==='T007'||before.pending==='T068')put('時間尊重への安心',80);
  if(before.pending==='T072')put('相手への配慮',75);
  if(before.pending==='T065')put('価値観相違への理解',75);
  if(!s.working){delta('好感度',1);delta('主人公への興味',1)}
 }
 if([15,16,17,18,19,20,21].includes(w.initial.policy)&&op.type==='respond'&&op.kind==='listen'){const metric={T018:'話題への興味',T025:'料理経験への興味',T040:'感謝',T055:'協調への安心',T077:'嬉しさ',T098:'会話満足'}[before.pending];if(metric){const prior=s.psychology[metric];put(metric,Math.min(100,(Number.isFinite(prior)?prior:60)+5));}}
 if(op.type==='respond'&&op.kind==='listen'){if([13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){const topicChannels={T005:'緊張',T011:'質問への関心',T026:'料理経験への興味',T034:'新人への配慮',T046:'話題への興味',T053:'努力への共感',T076:'負担への理解',T092:'料理への関心'};const metric=topicChannels[before.pending];if(metric){const prev=s.psychology[metric];put(metric,metric==='緊張'?Math.max(0,(Number.isFinite(prev)?prev:50)-5):Math.min(100,(Number.isFinite(prev)?prev:60)+5));}}put('会話の相互性',65);if(!s.working)delta('主人公への興味',1)}
 if([17,18,19,20,21].includes(w.initial.policy)&&op.type==='respond'&&op.kind==='respect'){const metric={T027:'食材への好奇心',T039:'業務優先意識',T064:'約束への安心',T071:'緊張',T089:'拒否意欲'}[before.pending];if(metric){const prior=s.psychology[metric];put(metric,Math.max(0,Math.min(100,(Number.isFinite(prior)?prior:50)+(['緊張','拒否意欲'].includes(metric)?-5:5))));}}
 if([18,19,20,21].includes(w.initial.policy)&&op.type==='respond'&&op.kind==='listen'){const metric={T069:'感謝',T070:'会話の相互性',T082:'誠実さへの評価',T096:'時間尊重への安心'}[before.pending];if(metric){const prev=s.psychology[metric];put(metric,Math.min(100,(Number.isFinite(prev)?prev:50)+5));}}
 if(op.type==='respond'&&['pressure','workPressure','valuePressure'].includes(op.kind)){put('不快感',75);put('心理的負担',70);put('過干渉への警戒',75)}
 if(op.type==='talk'&&op.id==='T008'){put('質問への関心',60);s.evidence.push({kind:'appropriateQuestion',source});}
 if(op.type==='express'){put('会話の相互性',70);if(['T012','T019','T021'].includes(before.pending))put('共通の趣味への喜び',75);if(!s.working)delta('主人公への興味',2)}
 if(op.type==='concrete'&&op.value==='accept'){delta('再会への期待',12);put('本人意思の尊重',80)}
 if(op.type==='boundary'&&op.respect){put('本人意思の尊重',90);put('距離尊重への安心',65)}
 if([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){
  if(op.type==='respond'&&op.kind==='skip'){put('話題転換への安心',65);if([14,15,16,17,18,19,20,21].includes(w.initial.policy)){put('拒否意欲',Math.max(0,(Number.isFinite(s.psychology.拒否意欲)?s.psychology.拒否意欲:20)-5));}}
  if([14,15,16,17,18,19,20,21].includes(w.initial.policy)&&op.type==='respond'&&op.kind==='respect'){const metric={T056:'自立性の尊重',T067:'努力への共感',T075:'心理回復',T080:'本人意思の尊重',T090:'心理的距離',T100:'会話終了への納得'}[before.pending];if(metric){const prev=s.psychology[metric];put(metric,metric==='心理的距離'?Math.max(0,(Number.isFinite(prev)?prev:50)-5):Math.min(100,(Number.isFinite(prev)?prev:60)+5));}}
  if(op.type==='respond'&&op.kind==='listen'&&before.pending==='T072')put('負担への理解',70);
  if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T079')put('距離尊重への安心',75);
  if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T080')put('本人意思の尊重',90);
  if(op.type==='break')put('休息意欲',70);
  if(op.type==='promise'&&op.value==='accept'){delta('再会への期待',8);put('交流への期待',65)}
  if(op.type==='concrete'&&op.value==='accept')put('約束への安心',75);
  if(op.type==='address'&&op.value==='keep')put('本人意思の尊重',85);
 }
 if([5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){
  if(op.type==='respond'&&op.kind==='listen'&&before.pending==='T007')put('時間尊重への安心',72);
  if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T031')put('勤務上の境界',75);
  if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T035')put('業務への安心',72);
  if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T064')put('約束への安心',70);
  if(op.type==='respond'&&op.kind==='listen'&&before.pending==='T083')put('友情と恋愛の識別',75);
  if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T093')put('接客と好意の識別',80);
  if(op.type==='address'&&op.value==='herSurname')put('自己紹介への安心',75);
  if([6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){if(op.type==='respond'&&op.kind==='workPressure')put('業務妨害への負担',85);if(op.type==='respond'&&op.kind==='valuePressure')put('価値観相違への理解',15);if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T029')put('相手への配慮',75);if(op.type==='respond'&&op.kind==='listen'&&before.pending==='T028')put('努力への共感',70);if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T049')put('生活への共感',70);if(op.type==='respond'&&op.kind==='listen'&&before.pending==='T033')put('責任感への評価',72);if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T038')put('業務への安心',75);if(op.type==='respond'&&op.kind==='listen'&&before.pending==='T040')put('感謝',72);}
  if(op.type==='concrete'&&op.value!=='accept')put('本人意思の尊重',80);
  if([8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){if(op.type==='cooperate'&&op.value==='check'){put('協調への安心',85);put('業務への安心',85);put('責任感への評価',85);put('感謝',80);}if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T062'){put('優しさへの反応',80);put('相手への配慮',80);}if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T088')put('自立性の尊重',80);if(op.type==='express'&&before.pending==='T065')put('価値観相違への理解',85);if(op.type==='respond'&&op.kind==='listen'&&before.pending==='T098')put('会話満足',75);if(op.type==='concrete'&&op.value==='accept')put('交流への期待',80);if([9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&op.type==='respond'&&op.kind==='respect'&&before.pending==='T063')put('責任感への評価',78);if([9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&op.type==='respond'&&op.kind==='listen'&&before.pending==='T070')put('協調への安心',78);if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T074')put('感情の安定',75);if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T084')put('恋愛への慎重さ',80);}
  if([7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){const contextual={T051:'人物理解',T053:'努力への共感',T058:'時間尊重への安心',T063:'責任感への評価',T066:'自立性の尊重',T070:'協調への安心',T071:'落ち着き',T073:'本人意思の尊重',T076:'負担への理解',T078:'本人意思の尊重',T085:'恋愛への慎重さ',T089:'距離尊重への安心',T096:'約束への安心'};if(op.type==='respond'&&op.kind==='respect'&&contextual[before.pending])put(contextual[before.pending],70);if(op.type==='express'&&before.pending==='T081')put('友情と恋愛の識別',85);}
 }
}

const officialImpressionNames=["明るく親しみやすい人","礼儀正しい人","自然体で話せる人","話しかけやすい人","穏やかで落ち着いた人","思いやりのある人","周囲に気を配れる人","相手の負担を理解できる人","優しさを自然に示せる人","相手の時間を尊重する人","誠実な人","信頼できそうな人","責任感のある人","約束を大切にする人","言動に一貫性がある人","仕事に理解がある人","協力しやすい人","努力を惜しまない人","状況判断ができる人","周囲と協調できる人","料理への関心が高い人","料理の経験が豊富な人","食事を大切にする人","生活力がある人","自立している人","カフェの趣味が合う人","食文化への感性が似ている人","価値観が合う人","異なる考えを尊重できる人","一緒に話題を楽しめる人","聞き上手な人","話していて安心できる人","緊張せずに話せる人","適切な距離感を保てる人","気持ちを理解してくれる人","友達になりたい人","もう少し知りたい人","また会えたら嬉しい人","少し特別に感じる人","淡い恋愛的関心を抱く人","一般的なお客様","仕事上の知り合い","まだよく分からない人","初対面で緊張している人","今後の交流で判断したい人","仕事への配慮が不足している人","価値観が合わない人","距離を縮めるのが早すぎる人","相手の希望を尊重しない人","距離を置きたい人"];
function reconcileImpressions(w){
 const s=w.state, out=[], opening=s.history.find(h=>h.actionId), src=opening?s.openingReaction:null;
 const add=(n,source,strength=2)=>{if(source&&!out.some(x=>x.id==='I'+String(n).padStart(2,'0')))out.push({id:'I'+String(n).padStart(2,'0'),name:officialImpressionNames[n-1],approval:'official-name-policy20',source,strength})};
 const ev=k=>s.evidence.findLast(e=>e.kind===k||e.signal===k),has=k=>ev(k)?.source;
 const observed=n=>s.observations.findLast(o=>o.name===n),pairs=w.ops.flatMap((o,i)=>w.ops[i-1]?.type==='talk'&&['respond','express'].includes(o.type)?[{id:w.ops[i-1].id,kind:o.type==='express'?'express':o.kind}]:[]);
 const pair=(id,k)=>pairs.find(x=>x.id===id&&x.kind===k),good=pairs.filter(x=>['listen','respect','express'].includes(x.kind)),bad=pairs.some(x=>['pressure','workPressure','valuePressure'].includes(x.kind));
 if(w.initial.policy===21){if(src==='R005')add(5,src,3);if(has('completedTrayCheck')){add(13,has('completedTrayCheck'),3);add(15,has('completedTrayCheck'),3);}if(has('mutualTrustFeedback'))add(12,has('mutualTrustFeedback'),3);}
 for(let j=0;j<29;j++){const rule=E.impressionRules[j];if((s.signals[rule.signal]||0)>=rule.min)add(j+1,has(rule.signal),s.signals[rule.signal]);}
 if(w.initial.policy===21&&w.initial.psychologyRevision===23&&!bad){
  if(pair('T061','express')&&has('confirmedValueCommonality'))add(11,'T061:statement',3);
  if(has('completedTrayCheck'))add(20,has('completedTrayCheck'),3);
 }
 if(w.initial.policy===21&&w.initial.detailRevision25===25&&!bad&&pair('T030','express')&&observed('食文化への共感')?.source==='T030:statement')add(27,'T030:statement',3);
 if(good.length>=3&&!bad)add(30,good.at(-1).id,3);
 if(has('listening'))add(31,has('listening'),s.signals.listening);
 if(has('mutualSafetyFeedback'))add(32,has('mutualSafetyFeedback'),4);
 const tension=observed('緊張');if(tension&&tension.value<=25&&!bad&&good.length>=2)add(33,tension.source);
 if(w.ops.some(o=>o.type==='boundary'&&o.respect))add(34,'boundary-respected',3);else if(pair('T079','respect'))add(34,'T079',3);
 if(has('mutualTrustFeedback')||has('confirmedFoodCare'))add(35,has('mutualTrustFeedback')||has('confirmedFoodCare'),3);
 if(has('explicitFriendAgreement'))add(36,has('explicitFriendAgreement'),4);
 if(has('expressedCuriosity')&&!s.working)add(37,has('expressedCuriosity'));
 if(w.concreteDecision==='accept'||(!w.concreteDecision&&w.promiseDecision==='accept'))add(38,'choice:'+w.ops.findIndex(o=>['promise','concrete'].includes(o.type)&&o.value==='accept')+':'+w.ops.find(o=>['promise','concrete'].includes(o.type)&&o.value==='accept').type,3);
 if(has('mutualMemorableExchange'))add(39,has('mutualMemorableExchange'),4);
 if(has('mashiroPersonalInterest')&&!s.working&&s.ctx.personalInterest&&s.relationship.恋愛感情>0)add(40,has('mashiroPersonalInterest'),4);
 if(s.role==='customer')add(41,src);else add(42,src);
 if(s.used.length<=1&&!s.knownName)add(43,src);
 if(has('nervous'))add(44,has('nervous'));
 if(s.phase==='ended'&&good.length<3&&!s.ignoredRefusal)add(45,'end:'+s.stopReason);
 if(has('disruptedWork'))add(46,has('disruptedWork'),4);
 // A difference of opinion alone does not establish incompatibility.
 if(has('confirmedIncompatibleValues'))add(47,has('confirmedIncompatibleValues'),3);
 if(has('rushing'))add(48,has('rushing'),4);
 if(s.ignoredRefusal)add(49,'boundary-ignored',5);
 if(s.ignoredRefusal||has('explicitDistanceRequest'))add(50,s.ignoredRefusal?'boundary-ignored':has('explicitDistanceRequest'),5);
 s.impressions=out;
}

function step(w,op){
 if(!op||!Object.hasOwn(allowedOps,op.type)||w.final||w.ops.length>=1500||w.state.phase==='ended')return false;
 // Atomic rejection: stage3 resume can change working state before returning false.
 const candidate=cp(w);
 let good=false;try{good=allowedOps[op.type](candidate,op)===true}catch{return false}
 if(!good)return false;
 observeChoice(candidate,op,w.state);if(candidate.initial.policy===21)officialDynamics(candidate,op,w.state);if(candidate.initial.policy===21&&candidate.initial.psychologyRevision===23)revision23Dynamics(candidate,op,w.state);if(candidate.initial.policy===21&&candidate.initial.lifeRevision===24)revision24Dynamics(candidate,op,w.state);if(candidate.initial.policy===21&&candidate.initial.psychologyRevision25===25)revision25Dynamics(candidate,op,w.state);if(candidate.initial.policy===21&&candidate.initial.detailRevision25===25)detail25Dynamics(candidate,op,w.state);if(candidate.initial.policy===21&&candidate.initial.auditRevision26===26)audit26Dynamics(candidate,op,w.state);candidate.ops.push(cp(op));if([20,21].includes(candidate.initial.policy))reconcileImpressions(candidate);Object.assign(w,candidate);return true;
}
function evaluate(w){
 const s=w.state,items=L.Q011.map((_,i)=>row(L.Q011,i));
 for(const [n,name] of Object.entries(autoEval)){
   const x=s.psychology[name],source=s.observations.findLast(o=>o.name===name)?.source;
   if(scoreOK(x)&&source)setRow(items,+n,inverse.has(+n)?100-x:x,source);
 }
 // Behavior scores are bounded draft rubrics, separate from the strength of an initial relationship.
 const responses=w.ops.filter(o=>o.type==='respond'),positive=responses.filter(o=>['respect','listen'].includes(o.kind)),pressure=responses.filter(o=>['pressure','workPressure','valuePressure'].includes(o.kind));
 const record=(ns,value,source)=>{for(const n of ns)setRow(items,n,value,source)};
 if(positive.length||pressure.length){
  const quality=Math.round(100*positive.length/(positive.length+pressure.length));
  record([11,17,20,54,77,90],quality,'observed-response-choices');
 }
 const opening=w.ops.find(o=>o.type==='open')?.action;
 if([1,2,3,4,17,19,20,24].includes(opening))record([41],90,'observed-polite-opening');
 if(opening===3)record([57],90,'observed-self-introduction');
 if([17,20].includes(opening))record([13,16,25,26],90,'observed-work-consideration');
 if(opening===4)record([15],90,'observed-thanks');
 if(s.evidence.some(e=>e.kind==='confirmedCafeCommonality'||e.kind==='confirmedHobbyCommonality'))record([71,73],85,'mutual-hobby-statement');
 if(s.evidence.some(e=>e.kind==='confirmedValueCommonality'))record([46,76],85,'mutual-value-statement');
 if(s.evidence.some(e=>e.kind==='understoodWork'))record([21,24],85,'explicit-role-respect');
 if(w.ops.some(o=>o.type==='boundary'&&o.respect===true))record([64,66,67],100,'observed-boundary-respect');
 if(w.promiseDecision||w.concreteDecision){
  if(![5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy))record([48],85,'observed-reunion-decision');
  else if(w.concreteDecision==='accept'||(!w.concreteDecision&&w.promiseDecision==='accept'))record([48],85,'observed-reunion-decision');
 }
 if([7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){const mapping={25:'混雑時の負担',26:'勤務上の境界',29:'業務妨害への負担',38:'自立性の尊重',45:'責任感への評価',49:'相手への配慮',62:'落ち着き',63:'負担への理解',66:'距離尊重への安心',67:'過干渉への警戒',74:'内面的理解',75:'共感'};for(const [n,name] of Object.entries(mapping)){const x=s.psychology[name],source=s.observations.findLast(o=>o.name===name)?.source;if(scoreOK(x)&&source)setRow(items,+n,[25,29,67].includes(+n)?100-x:x,source)}
 if(s.evidence.some(e=>e.kind==='agreedWorkCoordination'))record([14,15,16,17,18,19,20,21].includes(w.initial.policy)?[24]:[23,24],85,'explicit-coordination-agreement');if(s.evidence.some(e=>e.kind==='explicitFriendAgreement'))record([81,85],85,'explicit-friendship-agreement');}
 if([8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){if(s.evidence.some(e=>e.kind==='completedTrayCheck')){record([23,24,28],90,'observed-authorized-tray-check');}const mapping={12:'優しさへの反応',18:'気遣いへの満足',34:'食事への価値観',35:'食材への好奇心',39:'生活への共感',53:'質問への関心',65:'休息意欲',79:'共通の趣味への喜び',89:'交流への期待'};for(const [n,name] of Object.entries(mapping)){const x=s.psychology[name],source=s.observations.findLast(o=>o.name===name)?.source;if(scoreOK(x)&&source&&(![9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)||![18,53,65,89].includes(+n)))setRow(items,+n,x,source)}}
 if([9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){
  // Evaluate witnessed behavior rather than equating Mashiro's internal needs with player conduct.
  const respectTopic=id=>w.ops.some((o,i)=>o.type==='respond'&&o.kind==='respect'&&w.ops[i-1]?.type==='talk'&&w.ops[i-1]?.id===id);
  if(respectTopic('T007')||respectTopic('T068'))record([18],85,'observed-time-consideration');
  if(s.evidence.some(e=>e.kind==='appropriateQuestion'))record([53],85,'observed-context-appropriate-question');
  if(w.ops.some(o=>o.type==='break')&&!pressure.length)record([65],85,'observed-accepted-break-offer');
  if(w.concreteDecision==='accept'||(!w.concreteDecision&&w.promiseDecision==='accept'))record([89],85,'observed-mutual-reunion-intention');
 }
 if([11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){const explicit=(id)=>w.ops.some((o,i)=>o.type==='express'&&w.ops[i-1]?.type==='talk'&&w.ops[i-1]?.id===id);if(explicit('T024'))record([34,39],85,'observed-shared-daily-values');if(explicit('T038'))record([22,45],85,'observed-shared-responsibility');if(explicit('T065'))record([47],85,'observed-respect-for-differences');if(s.evidence.some(e=>e.kind==='mutualMemorableExchange'))record([79],85,'observed-mutual-memorable-exchange');}
 if([13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){const listened=id=>w.ops.some((o,i)=>o.type==='respond'&&o.kind==='listen'&&w.ops[i-1]?.type==='talk'&&w.ops[i-1]?.id===id);if(listened('T034')&&s.role==='new')record([27],85,'observed-new-staff-learning');if(![14,15,16,17,18,19,20,21].includes(w.initial.policy)&&listened('T053'))record([44],85,'observed-effort-understanding');if(listened('T076'))record([75],85,'observed-listening-to-concerns');}
 if([12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){const explicit=id=>w.ops.some((o,i)=>o.type==='express'&&w.ops[i-1]?.type==='talk'&&w.ops[i-1]?.id===id);if(explicit('T068'))record([16],90,'observed-explicit-time-respect');if(explicit('T030'))record([34],85,'observed-shared-food-values');if(explicit('T062'))record([14],85,'observed-consult-before-help');}
 if([14,15,16,17,18,19,20,21].includes(w.initial.policy)){const explicit=id=>w.ops.some((o,i)=>o.type==='express'&&w.ops[i-1]?.type==='talk'&&w.ops[i-1]?.id===id);const respectful=id=>w.ops.some((o,i)=>o.type==='respond'&&o.kind==='respect'&&w.ops[i-1]?.type==='talk'&&w.ops[i-1]?.id===id);if(explicit('T061')&&!pressure.length){record([42],85,'observed-explicit-honesty');if(explicit('T038')||s.evidence.some(e=>e.kind==='completedTrayCheck'))record([43],90,'observed-consistent-responsibility');}if(explicit('T062')&&respectful('T079')&&!pressure.length)record([12,49],90,'observed-care-and-distance-consistency');if(explicit('T091'))record([44],85,'observed-stated-learning-goal');}
 if([15,16,17,18,19,20,21].includes(w.initial.policy)){const acted=(id,kind)=>w.ops.some((o,i)=>o.type==='respond'&&o.kind===kind&&w.ops[i-1]?.type==='talk'&&w.ops[i-1]?.id===id);if(acted('T083','listen'))record([85],85,'observed-distinguishing-friendship-romance');if(acted('T093','respect'))record([86],85,'observed-distinguishing-service-affection');if(acted('T100','respect')&&s.stopReason==='voluntary')record([60],90,'observed-respectful-conclusion');}
 if([16,17,18,19,20,21].includes(w.initial.policy)&&!pressure.length){const mutual=s.evidence.some(e=>e.kind==='mutualSafetyFeedback');if(mutual&&s.relationship.安心感-w.initialRelationship.安心感>=20)record([61],90,'explicit-safety-feedback-and-observed-gain');if(mutual)record([69],85,'explicit-mutual-safety-feedback');const statements=w.ops.filter(o=>o.type==='express');if(statements.length>=3&&s.history.filter(h=>h.source?.endsWith(':statement')&&h.speaker==='mashiro').length>=3)record([59],90,'three-completed-explicit-exchanges');}
 if([17,18,19,20,21].includes(w.initial.policy)){
 const pairs=w.ops.flatMap((o,i)=>w.ops[i-1]?.type==='talk'&&['respond','express'].includes(o.type)?[{id:w.ops[i-1].id,kind:o.type==='express'?'express':o.kind}]:[]);
 const has=(id,kind)=>pairs.some(p=>p.id===id&&p.kind===kind),clear=n=>{items[n-1]=row(L.Q011,n-1)},witnessed=k=>s.evidence.some(e=>e.kind===k);
 if(!pairs.some(p=>p.kind==='listen'))clear(54);else record([54],Math.round(100*pairs.filter(p=>p.kind==='listen').length/pairs.filter(p=>p.kind==='listen'||['pressure','workPressure','valuePressure'].includes(p.kind)).length),'observed-listening-choices');
 const personal=pairs.filter(p=>Number(p.id.slice(1))>=61&&Number(p.id.slice(1))<=90);
 if(!personal.length)clear(77);else record([77],Math.round(100*personal.filter(p=>['listen','respect','express','skip'].includes(p.kind)).length/personal.length),'observed-personal-topic-disclosure-care');
 if(!w.ops.some(o=>o.type==='boundary'))clear(64);
 if(!witnessed('confirmedCafeCommonality'))clear(71);
 if(!witnessed('confirmedHobbyCommonality')&&!witnessed('confirmedCafeCommonality'))clear(73);
 if(!witnessed('completedTrayCheck'))clear(23);
 else if(!pressure.length){record([43],95,'observed-authorized-cooperation-consistent-with-agreement');}
 if(items[34].source&&!w.evaluationInputs[35])clear(35);
 if(!has('T091','express'))clear(44);
 if(!s.knownName)clear(57);
 if(!witnessed('mutualMemorableExchange')&&items[78].source?.startsWith('choice:'))clear(79);
 if(witnessed('mutualMemorableExchange'))record([79],95,'explicit-reciprocal-memorable-exchange');
 if(w.concreteDecision==='accept'||(!w.concreteDecision&&w.promiseDecision==='accept'))record([87],90,'explicit-reciprocal-reunion-intention');
 if(witnessed('mutualSafetyFeedback'))record([78],90,'explicit-reciprocal-safety-satisfaction');
 if(has('T065','express'))record([47],90,'explicit-respect-for-difference');
 if(has('T061','express')&&!pressure.length)record([42],90,'explicit-honesty-value');
 if(has('T038','express')&&has('T061','express')&&!pressure.length)record([43],95,'consistent-explicit-values');
 if(has('T079','respect'))record([66],95,'observed-distance-respect');
 if(has('T007','respect')&&!pressure.length)record([16],95,'observed-time-respect');
 if(has('T100','respect')&&s.stopReason==='voluntary')record([60],95,'observed-mutual-conclusion');
 if(pairs.some(p=>p.kind==='skip'))record([55],90,'observed-topic-transition');
 if(pairs.length>=4){const distinct=new Set(pairs.map(p=>Math.floor((Number(p.id.slice(1))-1)/10))).size;record([52],Math.min(100,distinct*20),'observed-topic-group-diversity');}
 }
 if([18,19,20,21].includes(w.initial.policy)){const confirmed=s.evidence.some(e=>e.kind==='mutualTrustFeedback');if(confirmed&&!pressure.length)record([80],90,'explicit-mutual-understanding-of-trust');if(s.evidence.some(e=>e.kind==='mutualWorkValues')&&s.evidence.some(e=>e.kind==='mutualLifeValues'))record([46],90,'confirmed-shared-life-and-work-values');}
 if([19,20,21].includes(w.initial.policy)){if(s.evidence.some(e=>e.kind==='confirmedIngredientValues'))record([35],85,'explicit-ingredient-selection-values');if(s.evidence.some(e=>e.kind==='confirmedFoodCare')&&!pressure.length)record([36],85,'explicit-mutual-food-care');}
 if([20,21].includes(w.initial.policy)&&s.evidence.some(e=>e.kind==='mutualLifePrinciple')&&!pressure.length)record([50],90,'explicit-mutual-life-principle');
 for(const [n,x] of Object.entries(w.evaluationInputs))setRow(items,+n,x.value,x.source);
 if(s.ignoredRefusal){setRow(items,64,0,'boundary-ignored');setRow(items,90,0,'boundary-ignored');}
 const buckets=Object.fromEntries(weights.map(k=>[k,[]]));
 for(let i=0;i<90;i++){const x=items[i];if(x.status==='observed'&&scoreOK(x.value))buckets[weights[groupByItem[i]]].push(x.value)}
 const groups=Object.fromEntries(Object.entries(buckets).map(([k,a])=>[k,a.length?a.reduce((u,v)=>u+v,0)/a.length:null]));
 const observedCount=items.slice(0,90).filter(x=>x.status==='observed').length;
 const groupCount=Object.values(groups).filter(v=>v!==null).length;
 // Provisional sufficiency: at least four observed metrics in at least two groups. Short/forced endings are never directly penalized.
 const sufficient=observedCount>=4&&groupCount>=2;
 const result=F.evaluate(groups,{sufficient,ignoredRefusal:s.ignoredRefusal});
 return {...result,items,groups,observedCount,groupCount,sufficient,ignoredRefusal:s.ignoredRefusal,policy:'draft-sufficiency-and-mapping'};
}
function facts(w){
 const s=w.state, sig=k=>(s.signals[k]||0)>=2, verified=k=>s.evidence.some(e=>e.kind===k), rel=s.relationship;
 const a=s.history.find(h=>h.actionId)?.actionId;
 const topics=new Set(s.used);const count=topics.size;
 const busy=s.stopReason==='time-limit'&&s.working||s.phase==='ended'&&s.crowded;
 const workEnd=busy||s.stopReason==='work-end';
 const commonFood=verified('confirmedCafeCommonality')||verified('confirmedHobbyCommonality')&&[...topics].some(t=>Number(t.slice(1))>=11&&Number(t.slice(1))<=30);
 const care=sig('care')||sig('kindness'), shared=verified('confirmedValueCommonality');
 const personal=!s.working&&s.ctx.personalInterest===true;
 const explicitReunion=[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&([6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)?(w.concreteDecision==='accept'||(!w.concreteDecision&&w.promiseDecision==='accept')):(w.concreteDecision==='accept'||w.promiseDecision==='accept'));
 const reunion=personal&&verified('mashiroReunionInterest')||explicitReunion;
 return {...([15,16,17,18,19,20,21].includes(w.initial.policy)?{specificS:true}:{}),...([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)?{explicitReunion}:{}),...([6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)?{explicitThanks:a===4&&count===0&&s.stopReason==='voluntary',explicitFuture:(topics.has('T097')||topics.has('T100'))&&!explicitReunion&&s.stopReason==='voluntary'}:{}),...([7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)?{distinctHobby:verified('confirmedHobbyCommonality')&&!verified('confirmedCafeCommonality'),explicitWork:verified('agreedWorkCoordination'),explicitFriend:verified('explicitFriendAgreement')}:{}),ignored:s.ignoredRefusal,pressure:([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)?w.ops.some(o=>o.type==='respond'&&['pressure','workPressure','valuePressure'].includes(o.kind)):s.stopReason!=='boundary-respected')&&s.boundary&&sig('guard')&&!s.ignoredRefusal,
 workDisruption:verified('disruptedWork'),imposed:verified('imposedValues'),guard:s.boundary||sig('guard'),
 careValues:care&&shared,mutualCare:care&&(verified('considerateAction')||[14,15,16,17,18,19,20,21].includes(w.initial.policy)&&w.ops.some((o,i)=>o.type==='express'&&w.ops[i-1]?.id==='T062')&&w.ops.some((o,i)=>o.type==='respond'&&o.kind==='respect'&&w.ops[i-1]?.id==='T079')||[8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&topics.has('T062')&&s.observations.some(o=>o.name==='優しさへの反応'&&o.source.startsWith('choice:')))&&sig('differenceRespect'),
 lifeWork:shared&&verified('verifiedLifeSkill')&&verified('understoodWork')||[10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&verified('mutualLifeValues')&&verified('mutualWorkValues'),
 deepTrust:rel.信頼度>=70&&rel.安心感>=70,specialReunion:(personal&&verified('mashiroSpecialInterest')||[11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&verified('mutualMemorableExchange'))&&reunion,
 foodHobby:commonFood,easyTalk:count>=6&&sig('listening'),gratitude:care&&sig('time'),
 hobbyMemory:verified('confirmedHobbyCommonality'),reunion,introduction:a===3&&s.knownName,
 cafeTalk:[...topics].some(t=>Number(t.slice(1))>=11&&Number(t.slice(1))<=20),
 workHelp:s.role!=='customer'&&(verified('authorizedHelp')||[7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&verified('agreedWorkCoordination'))&&rel.業務上の信頼>0,
 friend:personal&&verified('mutualFriendInterest')||[7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)&&verified('explicitFriendAgreement'),warm:rel.安心感>=30&&rel.警戒心<=25,
 shortWarm:s.turn<20&&care&&!s.boundary,order:topics.has('T008')&&verified('appropriateQuestion'),
 ordinary:s.turn>=3&&!s.boundary,busyCare:workEnd&&sig('time'),thanks:a===4,
 shortVisit:s.role==='customer'&&s.turn<=2,unknown:count<=1&&!s.knownName,greeting:a===24||a===1&&s.turn===1,
 workEnd,futureOpen:topics.has('T097')||topics.has('T100')};
}
// Specific semantic outcomes take precedence; band thresholds are provisional, not a forced one-ending-per-score mapping.
function chooseEnding(f,result){
 let ids=[];
 if(f.ignored)ids=[30];
 else if(f.workDisruption)ids=[27];
 else if(f.imposed)ids=[28];
 else if(f.pressure)ids=[26];
 else if(f.guard)ids=[29];
 else if(f.busyCare)ids=[19];
 else if(f.workEnd)ids=[24];
 else if(f.greeting)ids=[23];
 else if(f.explicitThanks)ids=[20];
 else if(f.explicitFuture)ids=[25];
 else{
 const score=result.score;
 if(score!==null&&score>=90)ids.push(...(f.specificS?[5,3,2,4,1]:[1,2,3,4,5]));
 if(score!==null&&score>=75){if(f.explicitReunion)ids.push(10);if(f.distinctHobby)ids.push(9);ids.push(6,7,8,9,10);}
 if(score!==null&&score>=60){if(f.explicitWork)ids.push(13);if(f.explicitFriend)ids.push(14);ids.push(11,12,13,14,15);}
 ids.push(16,17,20,25,21,22,18);
 }
 const n=ids.find(i=>f[endings[i-1].rule])||18;
 return cp(endings[n-1]);
}

const officialPsychologyNames=["喜び","悲しみ","怒り","驚き","楽しさ","不安","緊張","恥ずかしさ","安心","心の充足感","共感性","思いやり","他者への関心","相手への気遣い","感謝の気持ち","相手の負担への敏感さ","助けたい気持ち","優しさへの共鳴","理解された喜び","相互尊重意識","仕事への責任感","接客への意欲","業務への集中力","仕事への達成感","業務上の信頼","協調性","仕事上の緊張","混雑による心理的負担","失敗への不安","仕事への充実感","料理への関心","料理への楽しさ","食文化への共感","カフェへの愛着","主人公の料理経験への関心","生活能力への関心","共通の趣味への喜び","料理を通じた親近感","趣味を共有する意欲","新しい経験への好奇心","好感度","信頼度","親密度","友情度","安心感","警戒心","主人公への興味","心理的距離感","協力への意欲","再会への期待","自立心","自己肯定感","誠実さへの共鳴","価値観への共鳴","努力への共感","責任感への共感","弱さを見せることへの抵抗","自己開示への意欲","感情表現への抵抗","相互理解への期待","恋愛感情","恋愛への慎重さ","ときめき","恋愛的な照れ","特別感","個人的な関心","恋愛関係への期待","嫉妬心","恋愛対象としての意識","友情と恋愛の識別","会話への意欲","会話への満足度","話しやすさ","傾聴への安心感","ユーモアへの共感","話題への興味","会話の継続意欲","会話への心理的負担","距離感への満足度","会話終了後の余韻","身体的疲労","精神的疲労","対人疲労","休憩への欲求","一人の時間への欲求","不快感","過干渉への警戒","拒否の意思","業務妨害への不満","心理的回復度","心理変化の速度","感情の持続性","感情抑制の程度","勤務状態による心理補正","混雑度による心理補正","能力値による心理補正","記憶による心理補正","反復行動への慣れ","心理状態の時間変化","イベント終了時の心理記録"],officialPsychologyAliases={"悲しみ":"悲しさ","恥ずかしさ":"照れ","相手への気遣い":"相手への配慮","感謝の気持ち":"感謝","相互尊重意識":"相互尊重","業務への集中力":"仕事への集中","混雑による心理的負担":"混雑時の負担","主人公の料理経験への関心":"料理経験への興味","趣味を共有する意欲":"趣味の共有意欲","心理的距離感":"心理的距離","自己開示への意欲":"自己開示意欲","会話への意欲":"会話意欲","会話への満足度":"会話満足","傾聴への安心感":"傾聴への安心","休憩への欲求":"休息意欲","拒否の意思":"拒否意欲","心理的回復度":"心理回復"};

const audit26Channels=["自己肯定感","精神的疲労","勤務状態による心理補正","混雑度による心理補正","能力値による心理補正","イベント終了時の心理記録"];
function audit26Dynamics(w,op,before){
 const s=w.state,source='choice:'+w.ops.length+':'+op.type;
 const put=(name,value,origin)=>{if(!audit26Channels.includes(name)||!Number.isFinite(value)||!origin)return;s.psychology[name]=Math.max(0,Math.min(100,value));s.observations.push({name,value:s.psychology[name],source:origin});};
 if(op.type==='talk'&&op.id==='T067'&&s.history.some(h=>h.speaker==='mashiro'&&h.topicId==='T067'))put('自己肯定感',60,'T067');
 if(op.type==='talk'&&op.id==='T073'&&s.history.some(h=>h.speaker==='mashiro'&&h.topicId==='T073'))put('精神的疲労',55,'T073');
 // Record the actual opening-category modifier, not a claim about underlying ability.
 if(op.type==='open'&&op.action===10&&s.ctx.abilities.cooking>0&&!before.crowded&&before.ctx.profile.guard<80&&before.relationship.警戒心<70)put('能力値による心理補正',Math.min(10,s.ctx.abilities.cooking*.1),s.openingReaction);
 if(op.type==='open'||['work','resume','break'].includes(op.type)){
  const origin=op.type==='open'?s.openingReaction:source;
  // Binary context indicators, not assumed emotional scores.
  put('勤務状態による心理補正',s.working?100:0,origin);
  put('混雑度による心理補正',s.working&&s.crowded?100:0,origin);
 }
 if(s.phase==='ended'){
  const observed=officialPsychologySnapshot(s).filter(r=>r.name!=='イベント終了時の心理記録'&&r.observed).length;
  put('イベント終了時の心理記録',observed,source);
 }
}

const detail25Channels=["仕事上の緊張","食文化への共感","心理変化の速度"];
function detail25Dynamics(w,op,before){
 const s=w.state,put=(name,value,source)=>{if(!Number.isFinite(value)||!source)return;s.psychology[name]=Math.max(0,Math.min(100,value));s.observations.push({name,value:s.psychology[name],source});};
 if(op.type==='talk'&&op.id==='T109')put('仕事上の緊張',60,'T109');
 if(op.type==='express'&&before.pending==='T030'&&s.history.some(h=>h.source==='T030:statement'&&h.speaker==='mashiro'&&h.line.includes('食べ方'))&&s.evidence.some(e=>e.kind==='confirmedValueCommonality'&&['T030:statement','verified:T030:statement'].includes(e.source)))put('食文化への共感',75,'T030:statement');
 if(s.minutes>before.minutes){const excluded=['心理状態の時間変化','心理変化の速度'];const keys=Object.keys(before.psychology).filter(k=>!excluded.includes(k)&&Number.isFinite(before.psychology[k])&&Number.isFinite(s.psychology[k]));if(keys.length){const mean=keys.reduce((sum,k)=>sum+Math.abs(s.psychology[k]-before.psychology[k]),0)/keys.length;put('心理変化の速度',mean/(s.minutes-before.minutes),'choice:'+w.ops.length+':'+op.type);}}
}

const revision25Channels=["感情表現への抵抗","一人の時間への欲求","心理状態の時間変化"];
function revision25Dynamics(w,op,before){
 const s=w.state,put=(name,value,source)=>{if(!Number.isFinite(value)||!source)return;s.psychology[name]=Math.max(0,Math.min(100,value));s.observations.push({name,value:s.psychology[name],source});};
 // Explicit statements of reserve and preference, not assumed attraction.
 if(op.type==='talk'&&op.id==='T078')put('感情表現への抵抗',65,'T078');
 if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T078'&&Number.isFinite(before.psychology['感情表現への抵抗']))put('感情表現への抵抗',before.psychology['感情表現への抵抗']-5,'choice:'+w.ops.length+':respond');
 if(op.type==='talk'&&op.id==='T088')put('一人の時間への欲求',60,'T088');
 // Mean absolute change across comparable observed psychological channels over an elapsed operation.
 if(s.minutes>before.minutes){const deltas=Object.keys(before.psychology).filter(k=>k!=='心理状態の時間変化'&&Number.isFinite(before.psychology[k])&&Number.isFinite(s.psychology[k])).map(k=>Math.abs(s.psychology[k]-before.psychology[k]));if(deltas.length)put('心理状態の時間変化',deltas.reduce((a,b)=>a+b,0)/deltas.length,'choice:'+w.ops.length+':'+op.type);}
}

const revision24Channels=["失敗への不安","仕事への充実感","生活能力への関心","料理を通じた親近感","自立心","弱さを見せることへの抵抗"];
function revision24Dynamics(w,op,before){
 const s=w.state,put=(name,value,source)=>{if(!revision24Channels.includes(name)||!Number.isFinite(value)||!source)return;s.psychology[name]=Math.max(0,Math.min(100,value));s.observations.push({name,value:s.psychology[name],source});};
 if(op.type==='talk'){
  const values={T040:['仕事への充実感',65],T066:['自立心',70],T075:['失敗への不安',60],T078:['弱さを見せることへの抵抗',65]};
  if(values[op.id])put(...values[op.id],op.id);
 }
 if(op.type==='express'&&before.pending==='T021'&&s.evidence.some(e=>e.kind==='confirmedHobbyCommonality'&&(e.source==='verified:T021:statement'||e.source==='T021:statement'))&&s.history.some(h=>h.speaker==='mashiro'&&h.source==='T021:statement'))put('料理を通じた親近感',70,'T021:statement');
 if(op.type==='express'&&before.pending==='T049'&&s.history.some(h=>h.source==='T049:statement'))put('生活能力への関心',65,'T049:statement');
 if(op.type==='respond'&&op.kind==='respect'&&before.pending==='T078'&&Number.isFinite(before.psychology['弱さを見せることへの抵抗']))put('弱さを見せることへの抵抗',Math.max(0,before.psychology['弱さを見せることへの抵抗']-5),'choice:'+w.ops.length+':respond');
}

const revision23Channels=["安心","共感性","思いやり","他者への関心","相手の負担への敏感さ","助けたい気持ち","優しさへの共鳴","接客への意欲","ユーモアへの共感"];
function revision23Dynamics(w,op,before){
 const s=w.state;
 const put=(name,value,source)=>{if(!revision23Channels.includes(name)||!Number.isFinite(value)||!source)return;s.psychology[name]=Math.max(0,Math.min(100,value));s.observations.push({name,value:s.psychology[name],source});};
 const actual=(kind)=>s.evidence.findLast(e=>e.kind===kind)?.source;
 if(op.type==='open'){
  const r=s.openingReaction,has=ids=>ids.includes(r);
  // Interpret the actual spoken response, not the player's assumed intention.
  if(has(['R162','R182','R192']))put('安心',70,r);
  if(has(['R201','R202','R205','R207','R210']))put('思いやり',75,r);
  if(has(['R003','R023','R043','R053','R063','R083','R093','R103','R113','R123','R133','R143','R163','R173','R183']))put('他者への関心',65,r);
  if(has(['R162','R165','R192','R195']))put('相手の負担への敏感さ',75,r);
  if(has(['R172','R175','R181','R184']))put('優しさへの共鳴',70,r);
  if(s.working&&has(['R041','R042','R051','R052','R061','R064','R065']))put('接客への意欲',70,r);
  if(has(['R211','R212','R214','R215']))put('ユーモアへの共感',65,r);
 }
 if(op.type==='express'&&before.pending==='T029'&&actual('confirmedFoodCare')){put('共感性',75,actual('confirmedFoodCare'));put('思いやり',80,actual('confirmedFoodCare'));}
 if(op.type==='express'&&before.pending==='T074'&&actual('mutualSafetyFeedback'))put('安心',80,actual('mutualSafetyFeedback'));
 if(op.type==='cooperate'&&op.value==='check'&&actual('completedTrayCheck'))put('助けたい気持ち',70,actual('completedTrayCheck'));
}

const policy21Channels=["怒り","心の充足感","理解された喜び","仕事への責任感","仕事への達成感","協調性","料理への楽しさ","カフェへの愛着","新しい経験への好奇心","誠実さへの共鳴","責任感への共感","相互理解への期待","会話の継続意欲","会話への心理的負担","距離感への満足度","会話終了後の余韻","身体的疲労","業務妨害への不満"];
function officialPut(s,name,value,source){
 if(!policy21Channels.includes(name)||!Number.isFinite(value))return;
 s.psychology[name]=Math.max(0,Math.min(100,value));s.observations.push({name,value:s.psychology[name],source});
}
function initializeOfficialPsychology(s,initial){
 for(const name of policy21Channels)s.psychology[name]=null;
 const n=initial.npcBaseline;
 if(n&&Number.isFinite(n.anger))officialPut(s,'怒り',n.anger,'npc-daily-state:anger');
 if(n&&Number.isFinite(n.energy))officialPut(s,'身体的疲労',100-n.energy,'npc-daily-state:energy');
}
function officialDynamics(w,op,before){
 const s=w.state,source='choice:'+w.ops.length+':'+op.type,put=(name,value)=>officialPut(s,name,value,source);
 const ev=k=>s.evidence.some(e=>e.kind===k);
 if(op.type==='cooperate'&&op.value==='check'&&ev('completedTrayCheck')){put('仕事への責任感',75);put('仕事への達成感',80);put('協調性',80);}
 if(op.type==='express'){
  if(before.pending==='T021'&&ev('confirmedHobbyCommonality'))put('料理への楽しさ',75);
  if(before.pending==='T019'&&ev('confirmedCafeCommonality'))put('カフェへの愛着',70);
  if(before.pending==='T061'&&ev('confirmedValueCommonality'))put('誠実さへの共鳴',75);
  if(before.pending==='T038'&&ev('mutualWorkValues'))put('責任感への共感',75);
  if(before.pending==='T082'&&ev('mutualTrustFeedback')){put('理解された喜び',75);put('相互理解への期待',80);}
  if(before.pending==='T074'&&ev('mutualSafetyFeedback'))put('心の充足感',70);
  if(before.pending==='T085'&&ev('mutualMemorableExchange'))put('会話終了後の余韻',75);
 }
 if(op.type==='respond'&&op.kind==='listen'&&before.pending==='T102')put('新しい経験への好奇心',65);
 if(op.type==='break')put('会話の継続意欲',70);
 if(op.type==='boundary'&&op.respect)put('距離感への満足度',60);
 if(op.type==='respond'&&['pressure','valuePressure','workPressure'].includes(op.kind))put('会話への心理的負担',75);
 if(op.type==='respond'&&op.kind==='workPressure')put('業務妨害への不満',85);
}

function officialPsychologySnapshot(s){
 return officialPsychologyNames.map((name,i)=>{
 const runtimeName=officialPsychologyAliases[name]||name,ob=s.observations.findLast(o=>o.name===runtimeName);
 const value=ob&&Number.isFinite(ob.value)?ob.value:null;
 return {id:'P'+String(i+1).padStart(3,'0'),group:'正式心理 '+(Math.floor(i/10)+1),name,runtimeName:Object.hasOwn(s.psychology,runtimeName)?runtimeName:null,approval:'official-name-policy20',value,observed:value!==null,source:value!==null?ob.source:null};
 });
}

function buildMemory(w,result,ending){
 const s=w.state,m=L.Q018.map((_,i)=>row(L.Q018,i));
 const put=(n,v,source,status='observed')=>{if(v!==null&&v!==undefined)setRow(m,n,v,source,status)};
 const logs=s.history;const opening=logs.find(h=>h.actionId);
 const obs=name=>s.observations.filter(x=>x.name===name);
 const ev=k=>s.evidence.filter(x=>x.signal===k||x.kind===k);
 if(opening){
 put(1,F.data.date,'event-registry');put(2,'14:00','event-registry');put(3,F.data.location,'event-registry');
 put(4,{role:w.initialWork.role,working:w.initialWork.working,crowded:w.initialWork.crowded},'opening-context');put(6,s.role,'opening-context');
 put(11,{id:opening.actionId,label:F.data.actions[opening.actionId-1]},'opening-action');
 const reaction=R.reactions.find(x=>x.id===s.openingReaction);const shown=logs.find(h=>h.reactionId===s.openingReaction);put(12,[15,16,17,18,19,20,21].includes(w.initial.policy)&&reaction&&shown?{...reaction,line:shown.line}:reaction||null,'opening-reaction');
 if([1,2,21,24].includes(opening.actionId))put(15,opening.line,'opening-action','inferred');put(33,w.initialWork.crowded,'opening-context');put(34,w.initialWork.working?'working':'not-working','opening-context');put(32,w.initialWork.role,'opening-context');
 }
 if(s.impressions.length){put(14,s.impressions.map(x=>({id:x.id,source:x.source})), 'impression-evidence','inferred');put(13,E.majorImpressions(s),'impression-evidence','metadata');put(20,s.impressions,'impression-evidence','metadata')}
 for(const [n,key] of [[36,'workUnderstanding'],[37,'responsibility'],[38,'teamwork'],[39,'care'],[51,'care'],[52,'gratitude'],[53,'honest'],[54,'kindness'],[55,'listening'],[56,'time'],[57,'differenceRespect']]){const a=ev(key);if(a.length)put(n,a,'evidence:'+key,'inferred')}
 for(const [n,key] of [[16,'polite'],[17,'bright']]){const a=ev(key);if(a.length)put(n,a,'evidence:'+key,'inferred')}
 if(s.used.length)put(41,s.used,'topic-history');
 const players=logs.filter(h=>h.speaker==='player').map(h=>h.line.includes('{playerFull}')?{...h,line:'（主人公が自己紹介した。実名未記録）',identityUnresolved:true}:h),her=logs.filter(h=>h.speaker==='mashiro');
 if(players.length)put(42,players,'dialogue-history');if(her.length)put(43,her,'dialogue-history');
 if(logs.some(h=>h.topicId))put(44,logs.filter(h=>h.topicId),'dialogue-history');
 put(50,L.Q018.filter((_,i)=>m[i].status==='unobserved'),'memory-audit','metadata');
 put(61,w.initial.policy===21?officialPsychologySnapshot({...s,psychology:w.initialPsych,observations:s.observations.filter(o=>o.source.startsWith('npc-daily-state:'))}):w.initialPsych,'initial-snapshot','metadata');put(62,[20,21].includes(w.initial.policy)?officialPsychologySnapshot(s):E.psychologySnapshot(s),'final-snapshot','metadata');
 for(const [n,key] of [[40,'業務上の信頼'],[63,'好感度'],[64,'信頼度'],[65,'親密度'],[66,'友情度'],[67,'恋愛感情']]){const a=obs(key);if(a.length)put(n,a,'relationship-history')}
 const caution=s.observations.filter(x=>['安心感','警戒心'].includes(x.name));if(caution.length)put(68,caution,'relationship-history');
 put(72,{player:s.knownName,mashiro:s.knownHerName},'name-recognition','metadata');if(s.knownName&&w.initial.playerFamily&&w.initial.playerGiven){put(7,w.initial.playerFamily,'opening-introduction','reported');put(8,w.initial.playerGiven,'opening-introduction','reported')}if(s.knownHerName)put(9,her.find(h=>h.line.includes('橘真白'))?.line,'opening-reaction');
 if(s.appointment){put(76,s.appointment,'concrete:accept');put(77,{start:s.appointment.start,place:s.appointment.place,duration:s.appointment.duration},'concrete:accept');}
 if([10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){const openingSource=s.openingReaction;for(const [n,name] of [[18,'緊張'],[19,'安心感']]){const first=obs(name).find(x=>x.source===openingSource);if(first)put(n,first.value,first.source);}const special=s.observations.filter(x=>['特別感','主人公への興味','個人的な好意'].includes(x.name));if(special.length)put(69,special,'relationship-history');const distinction=obs('接客と好意の識別');if(distinction.length)put(70,distinction,'relationship-history');if(w.herAddress||w.address)put(74,{working:w.initialWork.working,atEnd:s.working,confirmed:{playerToMashiro:w.herAddress||null,mashiroToPlayer:w.address==='given'?w.initial.playerGiven+'さん':w.address==='surname'?w.initial.playerFamily+'さん':null}},'address-context','metadata');const reunion=obs('再会への期待');if(reunion.length)put(90,reunion,'relationship-history');}
 put(79,!s.personalContact,'Q017');put(80,'業務連絡とは独立して個人連絡先未交換','Q017');
 put(81,s.turn,'turn-counter');put(82,{start:'14:00',end:String(Math.floor((840+s.minutes)/60)).padStart(2,'0')+':'+String((840+s.minutes)%60).padStart(2,'0'),elapsedMinutes:s.minutes},'draft-clock');put(83,s.stopReason,'end-reason');
 put(84,result.items,'evaluation','metadata');put(85,{score:result.score,rank:result.rank},'evaluation','metadata');put(86,result.items.filter(x=>x.status==='unobserved').map(x=>x.id),'evaluation','metadata');
 put(87,ending.id,'ending');put(88,ending.title,'ending');put(89,s.relationship,'relationship-final','metadata');
 for(const [n,x] of Object.entries(w.memoryInputs))if(![76,77].includes(+n))put(+n,x.value,x.source,x.status);
 put(91,{date:F.data.date,source:'event:'+F.data.id},'event-registry','metadata');
 put(95,'updates not yet connected to later events','memory-schema','metadata');if([16,17,18,19,20,21].includes(w.initial.policy)){put(98,{topics:['hobby','memory'],allowedStatuses:['observed','reported'],policy:w.initial.policy,scope:'ordinary-conversation; no fabricated recall of unobserved facts'},'ordinary-recall-adapter','metadata');}
 if([10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)){put(92,m.filter(x=>['observed','reported'].includes(x.status)).map(x=>({id:x.id,priority:['007','008','009','035','071','073','076','077','078'].includes(x.id)?'high':'normal'})),'memory-priority-policy','metadata');put(93,m.filter(x=>x.status!=='unobserved').map(x=>({id:x.id,status:x.status,source:x.source})),'memory-source-audit','metadata');put(94,{recallableStatuses:['observed','reported'],exclude:['inferred','pending','metadata','unobserved']},'recall-policy','metadata');}
 put(96,'initial immutable snapshot; recognition updates separate','memory-schema','metadata');
 put(97,'unique item ID; one current value per slot','memory-schema','metadata');
 put(99,[10,11,12,13,14,15,16,17,18,19,20,21].includes(w.initial.policy)?'replay schema v1; production adapter validates operations; individual recovery tested separately':'replay schema v1; no production save adapter','save-schema','metadata');
 if(w.initial.policy===21&&w.initial.auditRevision26===26){const reports=s.history.filter(h=>h.speaker==='mashiro'&&['T049:statement','T104:statement'].includes(h.source));if(reports.length)put(98,{topics:['hobby','memory'],scope:'ordinary-conversation',reportSources:reports.map(h=>h.source),requiresSource:true,practicalSkillVerified:false},'ordinary-recall-adapter','metadata');}
 if([17,18,19,20,21].includes(w.initial.policy)){const entries=m.filter(x=>['observed','reported'].includes(x.status)&&x.source);put(94,{recallableStatuses:['observed','reported'],requiresSource:true,exclude:['inferred','pending','metadata','unobserved'],rejectAfterBoundary:true,observedFactIds:entries.map(x=>x.id)},'recall-policy','metadata');}
 put(50,m.filter(x=>x.status==='unobserved').map(x=>x.id),'memory-audit','metadata');
 return m;
}
function safeAppointment(w){return w.state.appointment?cp(w.state.appointment):null}
function finalize(w){
 if(w.final)return cp(w.final);if(w.state.phase!=='ended')return null;
 const result=evaluate(w),ending=chooseEnding(facts(w),result);
 const meta=[result.score,result.rank,ending.id,E.majorImpressions(w.state),[20,21].includes(w.initial.policy)?officialPsychologySnapshot(w.state):E.psychologySnapshot(w.state)];
 meta.forEach((v,i)=>setRow(result.items,91+i,v,'final-result',v===null?'pending':'metadata'));
 // Technical checks requiring actual production adapters remain unobserved (97–100).
 if(w.initial.policy===21&&w.initial.auditRevision26===26){const life=w.state.ctx.abilities.life,cooking=w.state.ctx.abilities.cooking;const history=w.state.history.filter(h=>h.speaker==='mashiro'&&['T049:statement','T104:statement'].includes(h.source));if(history.length)setRow(result.items,96,{lifeExperience:life,cookingExperience:cooking,reports:history.map(h=>h.source),practicalSkillVerified:false},'ability-report-audit','metadata');}
 const memory=buildMemory(w,result,ending);
 w.final={ending,result,memory,relationship:cp(w.state.relationship),contact:false,appointment:safeAppointment(w)};
 return cp(w.final);
}
function save(w){return JSON.stringify({schema:1,event:'0013',initial:w.initial,ops:w.ops,finalized:!!w.final})}
function load(raw){
 if(typeof raw!=='string'||raw.length>2000000)return null;
 try{
 const v=JSON.parse(raw);if(!v||v.schema!==1||v.event!=='0013'||!v.initial||typeof v.initial!=='object'||Array.isArray(v.initial)||!Array.isArray(v.ops)||v.ops.length>1500||typeof v.finalized!=='boolean')return null;
 const w=make(v.initial);for(const op of v.ops)if(!step(w,op))return null;
 if(v.finalized&&!finalize(w))return null;
 return w;
 }catch{return null}
}
function recall(w,item){
 const x=w.final?.memory[item-1];return x&&['observed','reported'].includes(x.status)?cp(x):null;
}
function laterRecall(w,topic){if([12,13,14,15,16,17,18,19,20,21].includes(w?.initial?.policy)){if(!w.final||w.state.ignoredRefusal||w.state.boundary)return null;if(w.initial.detailRevision25===25&&topic==='memory'){const x=recall(w,47),source='T049:statement';if(x&&w.final.memory[93]?.value?.observedFactIds?.includes(x.id)&&sourceExists(w,source)&&w.state.history.some(h=>h.speaker==='mashiro'&&h.source===source)){const entries=Array.isArray(x.value)?x.value:[{value:x.value,source:x.source}];if(entries.some(e=>typeof e.value==='string'&&e.source===source))return {item:47,line:'以前、家で身の回りのことを少しずつ自分でやっていると話してくれましたね。',source};}}const rules={T019:[29,'以前、カフェ巡りが好きだとお話ししましたね。'],T021:[29,'以前、料理やカフェの共通の趣味についてお話ししましたね。'],T045:[45,'以前、音楽を聴くのが好きだとお話ししてくれましたね。'],T012:[22,'以前、コーヒーの香りがお好きだと話してくれましたね。'],T013:[23,'以前、香りのよい紅茶がお好きだと話してくれましたね。'],T016:[24,'以前、焼き菓子がお好きだと話してくれましたね。'],T024:[47,'以前、暮らしの工夫についてお話ししましたね。'],T030:[28,'以前、食事で大切にしたいことについてお話ししましたね。'],T085:[60,'以前のカフェでのお話、心に残っています。'],T023:[26,'以前、辛い食べ物が少し苦手だと話してくれましたね。'],T015:[21,'以前、甘さ控えめの飲み物がお好きだと話してくれましたね。'],T091:[48,'以前、料理をもっと勉強したいと話してくれましたね。'],T061:[58,'以前、できることとできないことを正直に伝えたいと話しましたね。'],T065:[59,'以前、違う意見でも相手の話を聞きたいとお話ししましたね。'],T074:[60,'以前、無理に話を急がず、安心して話せましたね。'],T038:[36,'以前、引き受ける前に担当とできることを確かめたいとお話ししましたね。'],T082:[60,'以前、信頼は小さな行動の積み重ねで育てたいと話しましたね。'],T027:[47,'以前、鮮度と使い切れる量を考えて食材を選ぶと話しましたね。'],T029:[58,'以前、料理を作る前に相手の好みを確かめたいと話しましたね。'],T108:[58,'以前、思いやりと自分の生活を両方大切にしたいと話しましたね。'],T104:[27,'以前、家で料理を作った経験があると話してくれましたね。'],T112:[48,'以前、料理や人に伝える力を伸ばしたいと話してくれましたね。']};const keys=topic==='hobby'?([13,14,15,16,17,18,19,20,21].includes(w.initial.policy)?['T021','T019','T045','T012','T013','T016','T015']:['T021','T019','T045','T012','T013','T016']):topic==='memory'?([13,14,15,16,17,18,19,20,21].includes(w.initial.policy)?([14,15,16,17,18,19,20,21].includes(w.initial.policy)?([15,16,17,18,19,20,21].includes(w.initial.policy)?([16,17,18,19,20,21].includes(w.initial.policy)?([18,19,20,21].includes(w.initial.policy)?([19,20,21].includes(w.initial.policy)?([20,21].includes(w.initial.policy)?(w.initial.policy===21?['T085','T082','T074','T108','T112','T104','T024','T027','T029','T030','T021','T019','T091','T061','T065','T038','T023','T015']:['T085','T082','T074','T108','T024','T027','T029','T030','T021','T019','T091','T061','T065','T038','T023','T015']):['T085','T082','T074','T024','T027','T029','T030','T021','T019','T091','T061','T065','T038','T023','T015']):['T085','T082','T074','T024','T030','T021','T019','T091','T061','T065','T038','T023','T015']):['T085','T074','T024','T030','T021','T019','T091','T061','T065','T023','T015']):['T085','T024','T030','T021','T019','T091','T061','T065','T023','T015']):['T085','T024','T030','T021','T019','T091','T023','T015']):['T085','T024','T030','T021','T019','T023','T015']):['T085','T024','T030','T021','T019']):[];for(const key of keys){const [item,line]=rules[key],x=recall(w,item);if(!x||[17,18,19,20,21].includes(w.initial.policy)&&!w.final.memory[93]?.value?.observedFactIds?.includes(x.id))continue;const entries=Array.isArray(x.value)?x.value:[{value:x.value,source:x.source}];if(entries.some(e=>typeof e.value==='string'&&e.source===key+':statement'&&(![17,18,19,20,21].includes(w.initial.policy)||sourceExists(w,e.source))))return {item,line,source:key+':statement'};}return null;}
 if(w?.initial?.policy!==11||!w.final||w.state.ignoredRefusal||w.state.boundary)return null;const ids=topic==='hobby'?[29,45,22]:topic==='memory'?[60,29,47,28]:[];const lines={29:'以前、料理やカフェの共通の趣味についてお話ししましたね。',45:'以前、好きな音楽についてお話ししてくれましたね。',22:'以前、コーヒーの香りがお好きだと話してくれましたね。',60:'以前のカフェでのお話、心に残っています。',47:'以前、暮らしの工夫についてお話ししましたね。',28:'以前、食事で大切にしたいことについてお話ししましたね。'};for(const id of ids){const x=recall(w,id);if(x&&typeof x.value==='string'&&x.source&&/T\d{3}:statement/.test(x.source))return {item:id,line:lines[id],source:x.source};}return null;}
function recognition(w){
 if(!w.final)return null;
 return {schema:1,event:'0013',original:cp(w.final.memory),current:cp(w.final.memory),updates:[]};
}
function updateRecognition(r,op){
 if(!r||r.schema!==1||r.event!=='0013'||!op||![21,22,23,24,25,26,27,28,29,31,32,45,46,47,48,49].includes(op.item)||typeof op.value!=='string'||!op.value.trim()||op.value.length>400||typeof op.source!=='string'||!op.source.trim()||!['observed','reported'].includes(op.status)||r.updates.some(x=>x.source===op.source&&x.item===op.item))return false;
 r.updates.push(cp(op));setRow(r.current,op.item,op.value.trim(),op.source,op.status);return true;
}
module.exports={officialPsychologySnapshot,make,step,laterRecall,responseOptions,cooperationOptions,evaluate,facts,chooseEnding,finalize,save,load,recall,recognition,updateRecognition,canBreak,statementFor,addressOptions,promiseOptions,appointmentCandidate,concreteOptions,endings,groupByItem};
