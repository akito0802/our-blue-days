/* EVENT 0004 — chapter 1 domain core. Not yet wired into index.html.
 * Provisional numerical balance; existing game saves are not modified here. */
(function(root){
'use strict';
const initial=Object.freeze({affection:75,trust:90,closeness:85,friendship:95,latentLove:35,awareness:0,comfort:95,guard:5,possessiveness:25,jealousy:20,interest:80,changeAnxiety:30,nostalgia:95,initiative:15,dependence:20});
const draftOpenings=[
['笑顔で挨拶する','お疲れ！ 高校初日、どうだった？',{comfort:1}],
['いつも通り返事する','あはは、いつも通りだね！',{}],
['美咲の名前を呼ぶ','はーい、美咲です！',{friendship:1}],
['一緒に帰ろうと誘う','もちろん！ 帰ろっか。',{friendship:1}],
['入学式について聞く','ちょっと緊張したけど、楽しかったよ！',{interest:1}],
['新しいクラスについて聞く','まだ名前覚えてる途中だよ。',{interest:1}],
['友達について聞く','少し話せた子がいるよ。',{interest:1}],
['制服を褒める','えっ、そう？ ありがと！',{latentLove:2,affection:1}],
['冗談を言う','ふふ、相変わらずだね。',{comfort:1}],
['からかう','もう、そういうこと言う！',{}],
['昔の思い出を話す','懐かしいね！ よく覚えてたね。',{nostalgia:1}],
['高校生活への期待を話す','これから楽しみだね。',{interest:1}],
['高校生活への不安を話す','私も少し不安。無理しないでね。',{trust:1}],
['美咲のことを尋ねる','私？ 元気だよ。聞いてくれてありがと。',{affection:1}],
['肩を叩かれて驚く','ごめんごめん、びっくりした？',{}],
['照れながら返事する','どうしたの？ いつもと違うね。',{latentLove:1}],
['素っ気なく返事する','……何かあった？',{changeAnxiety:2}],
['疲れたと伝える','初日だもんね。ゆっくり帰ろう。',{comfort:1}],
['今日の予定を聞く','今日はまっすぐ帰るつもり！',{}],
['寄り道に誘う','今日はまっすぐ帰ろうよ。また今度ね。',{}],
['ほかの友達との予定を話す','そっか、予定があるなら無理しないでね。',{}],
['待っていてと頼む','いいよ、ここで待ってるね。',{}],
['一人で帰ると伝える','そっか。じゃあ、また明日ね。',{}],
['何も言わず立ち去る','……あれ？ また明日ね。',{changeAnxiety:2}]];
const approved=root.OBD_EVENT0004_APPROVED;
const openings=approved?approved.openings.map((o,i)=>[o.title,o.reply,draftOpenings[i][2],o.player,o.cue]):draftOpenings;
const ends=['いつも通りの帰り道','深まる友情','新しい約束','懐かしい思い出','最高の理解者','小さな胸の高鳴り','いつもと違う君','名前のない感情','別れたくない夕暮れ','言えなかった一言','少しの寂しさ','すれ違う気持ち','揺れる幼なじみ','仲直りの帰り道','一人で帰る日'];
const closing=['じゃ、また明日！','やっぱり一緒に帰ると楽しいね！','明日の待ち合わせ、忘れないでね！','昔のこと、また話そうね。','話を聞いてくれてありがとう。','なんか今日、ちょっと楽しかったな。','今日はいつもと少し違ったね。','……ううん、なんでもない！','もう着いちゃったね。','……また、明日ね。','今日はちょっと寂しかったな。','少し考えたいな。','なんだろう、落ち着かないな。','話せてよかった。ごめんね。','じゃあ、またね。'];
const places=['昇降口','校舎前・校門','通学路','住宅街','自宅付近'];
const effects={kind:{affection:1,friendship:1,trust:1},neutral:{},nostalgia:{nostalgia:1,friendship:1},compliment:{latentLove:1,affection:1},awkward:{changeAnxiety:2},hurt:{trust:-1,friendship:-1,changeAnxiety:3},apology:{trust:1,changeAnxiety:-2},promise:{trust:1},listen:{trust:1,comfort:1}};
const catalog=root.OBD_EVENT0004_TOPICS||[];
function available(a){return catalog.filter(t=>!a.topics.includes(t.id)&&(t.kind!=='apology'||a.conflict)&&(t.kind!=='promise'||!a.promise)&&(!t.special||a.topics.length>=1&&(t.kind!=='compliment'||a.stats.latentLove>=36)&&(t.kind!=='awkward'||a.stats.changeAnxiety>=32||a.stats.latentLove>=37)));}
const cap=n=>Math.max(0,Math.min(100,n));
function blank(at=900){if(!Number.isInteger(at)||at<0||at>=1440)throw Error('invalid start time');return {schema:1,status:'active',phase:'opening',at,minute:at,stage:0,stats:{...initial},opening:null,topics:[],history:[],log:[],promise:false,conflict:false,repaired:false,ending:null};}
function apply(a,delta){for(const [k,v] of Object.entries(delta)){if(k in initial&&k!=='awareness')a.stats[k]=cap(a.stats[k]+v);}}
function finish(a,early=false){if(early&&a.stage===0)a.ending=14;else if(a.repaired)a.ending=13;else if(a.conflict)a.ending=11;else if(a.stats.changeAnxiety>=34)a.ending=12;else if(a.stats.latentLove>=39)a.ending=a.promise?8:7;else if(a.stats.latentLove>=37)a.ending=a.stats.interest>80?6:5;else if(a.promise)a.ending=2;else if(a.stats.trust>=93)a.ending=4;else if(a.stats.nostalgia>=97)a.ending=3;else if(a.stats.friendship>=98)a.ending=1;else if(early)a.ending=10;else if(a.stats.changeAnxiety>=32)a.ending=9;else a.ending=0;a.status='result';a.phase='result';a.history.push({type:'ending',line:closing[a.ending]});}
function advance(a,n){a.minute=Math.min(1439,a.minute+n);a.stage=Math.min(4,1+Math.floor((a.minute-a.at)/7));if(a.stage===4)finish(a);}
function act(a,k,v=null){
 if(a.status!=='active')return false;
 if(k==='opening'&&a.phase==='opening'&&Number.isInteger(v)&&openings[v]){
 a.opening=v;const o=openings[v];apply(a,o[2]);a.history.push({type:'opening',id:v,line:o[1],...(o[3]?{player:o[3],cue:o[4]}:{})});if(v===20||v===22||v===23)finish(a,true);else a.phase='invite';
 }else if(k==='invite'&&a.phase==='invite'&&typeof v==='boolean'){if(!v)finish(a,true);else{a.phase='walk';advance(a,2);}}
 else if(k==='topic'&&a.phase==='walk'&&v&&available(a).some(t=>t.id===v.id&&t.kind===v.kind)){
 if(v.kind==='apology'&&!a.conflict)return false;if(v.kind==='promise'&&a.promise)return false;
 a.topics.push(v.id);apply(a,effects[v.kind]);if(v.kind==='hurt')a.conflict=true;if(v.kind==='apology'){a.conflict=false;a.repaired=true;}if(v.kind==='promise')a.promise=true;const t=catalog.find(x=>x.id===v.id);a.history.push({type:'topic',id:v.id,kind:v.kind,player:t.line,line:t.reply});advance(a,3);
 }else if(k==='silence'&&a.phase==='walk'){a.history.push({type:'silence'});advance(a,3);}
 else if(k==='leave'&&a.phase==='walk'){finish(a,true);}
 else return false;
 a.log.push([k,k==='topic'?{id:v.id,kind:v.kind}:v]);return true;
}
function restore(raw){if(!raw||raw.schema!==1||!Array.isArray(raw.log)||raw.log.length>30)return null;try{const a=blank(raw.at);for(const x of raw.log)if(!Array.isArray(x)||!act(a,x[0],x[1]))return null;return a;}catch{return null;}}
function rank(a){const n=(a.stats.trust-initial.trust)*2+(a.stats.friendship-initial.friendship)+(a.stats.affection-initial.affection)-(a.stats.changeAnxiety-initial.changeAnxiety);return n>=6?'S':n>=3?'A':n>=0?'B':n>=-3?'C':'D';}
function snapshot(a){return JSON.parse(JSON.stringify(a));}
root.OBD_EVENT0004_CORE=Object.freeze({initial,openings,ends,places,catalog,available,blank,act,restore,rank,snapshot});
})(typeof globalThis!=='undefined'?globalThis:window);
