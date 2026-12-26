/* 100 presentation presets, existing artwork only. */
(function(root){
const families=[
['開始終了',['タイトル','導入','初動','自己紹介','話題選択','学習開始','学習終了','別れ','結果','再開']],
['背景環境',['本棚','参考書','静かな席','共同閲覧','個別学習','窓辺','静寂','夕方','返却','図書室出口']],
['光時間',['16:00','16:06','16:12','16:18','16:24','16:30','16:36','16:42','16:48','16:54以降']],
['表情',['通常','困り顔','笑顔','驚き','慎重','思考','解説','感謝','安心','別れ']],
['視線心理',['本を見る','相手を見る','目をそらす','考える','感謝','関心','慎重','尊重','距離','別れ']],
['学習',['参考書選択','数式','正答','誤答','ヒント','解説','理解','保留','別解','共同学習']],
['文字選択',['語り','主人公','紗月','初期行動','自己紹介','分類','話題','返答','問題','理解度']],
['環境音',['晴れ','曇り','雨','雪','風','静かな図書室','思考の間','閲覧の間','会釈','別れの間']],
['操作',['タイトル','通常送り','主人公送り','選択','数学選択','理解選択','長文','途中保存','再開','結果']],
['余韻',['知性','努力','信頼','安心','友情','関心','中立','戸惑い','距離','静かな別れ']]
];
const colors=['#9db6d1','#b5c5d6','#a2b0c2','#d3b9ab','#b1aac5','#aec9bf','#c3c5d4','#d8c5aa','#b7bec9','#a9bbc9'];
const presets=families.flatMap(([kind,labels],g)=>labels.map((name,i)=>({id:'e7-'+g+'-'+i,kind,name,accent:colors[(g+i)%10],shift:(i%5-2)*1.5})));
function choose(a,r,env={},mode='normal'){
 const last=a.history.at(-1),stage=a.stage,opening=a.opening,ending=a.ending,known=a.known,quiz=a.quiz[a.topic],reaction=root.OBDEvent7.REACTIONS[a.reaction],face=r.speaker==='result'?a.score>=60?2:0:r.speaker==='title'?0:!a.turn&&reaction?reaction.face:stage==='quiz'?0:quiz?.correct===false?1:a.score>=65?2:a.score<42?1:0;
 const boundary=mode==='resume'?9:r.speaker==='title'?0:r.speaker==='result'?8:stage==='result'?7:stage==='openingGroup'?1:stage==='opening'?2:stage==='name'?3:stage==='category'?4:stage==='quiz'?5:stage==='understanding'?6:4;
 const bg=r.speaker==='result'?9:stage==='result'?8:a.elapsed>40?7:a.topic===41?5:a.book==='shared'?3:stage==='quiz'?4:opening<0?0:stage==='topics'?1:stage==='category'?2:6;
 const gaze=stage==='result'?9:a.score<40?8:stage==='quiz'?3:stage==='understanding'?7:reaction&&a.turn===0?reaction.id%10:a.score>70?4:a.turn%6;
 const learning=stage==='quiz'?a.hint?4:a.answers[a.topic]?.kind==='alt'?8:1:stage==='understanding'?quiz?.correct===true?2:quiz?.correct===false?3:5:quiz?.understood===true?6:quiz?.selfReport==='later'?7:a.shared?9:0;
 const dialogue=r.speaker==='narrator'?0:r.speaker==='player'?1:r.speaker==='satsuki'?2:stage==='opening'||stage==='openingGroup'?3:stage==='name'?4:stage==='category'?5:stage==='topics'?6:stage==='answer'?7:stage==='quiz'?8:stage==='understanding'?9:0;
 const w=['clear','cloud','rain','snow','wind'].indexOf(env.weather),amb=stage==='result'?9:r.line.includes('会釈')?8:stage==='quiz'?6:a.shared?7:r.speaker==='narrator'||w<0?5:w;
 const ui=mode==='save'?7:mode==='resume'?8:r.speaker==='title'?0:r.speaker==='result'?9:r.line.length>36&&r.speaker!=='choice'?6:r.speaker==='player'?2:stage==='quiz'?4:stage==='understanding'?5:r.speaker==='choice'?3:1;
 const result=ending===null?6:ending<3?0:ending<5?1:ending===6||ending===7?3:ending<10?2:ending<15?4:ending<20?5:ending<25?6:ending<28?7:ending===28?8:9;
 const fs=stage==='result'?9:stage==='quiz'?5:stage==='understanding'?6:a.score<42||reaction?.kind==='慎重'&&a.turn===0?4:r.speaker==='satsuki'&&r.line.includes('ありがとう')?7:face===2?2:face===1?1:face===3?3:a.score>=60?8:0;
 const idx=[boundary,bg,Math.min(9,Math.floor(a.elapsed/6)),fs,gaze,learning,dialogue,amb,ui,result];
 const selected=idx.map((i,g)=>presets[g*10+i]);return {ids:selected.map(p=>p.id),face,accent:mode==='save'||mode==='resume'?selected[8].accent:selected[4].accent,shift:selected[3].shift+selected[4].shift,light:a.elapsed>=35?'rgba(238,188,125,.12)':'rgba(154,190,225,.06)',weather:env.weather==='rain'?'rgba(111,150,181,.10)':env.weather==='snow'?'rgba(220,236,255,.15)':env.weather==='wind'?'rgba(192,222,215,.06)':env.weather==='cloud'?'rgba(155,165,183,.08)':'transparent',label:selected[5].name,mode};
}
function apply(game,cue,enabled){game.dataset.e7Cues=cue.ids.join(' ');game.dataset.e7Mode=cue.mode;game.style.setProperty('--e7-accent',cue.accent);game.style.setProperty('--e7-shift',enabled?cue.shift+'px':'0px');game.style.setProperty('--e7-light',enabled?cue.light:'transparent');game.style.setProperty('--e7-weather',enabled?cue.weather:'transparent')}
function clear(game){delete game.dataset.e7Cues;delete game.dataset.e7Mode;for(const v of ['accent','shift','light','weather'])game.style.removeProperty('--e7-'+v)}
root.OBDEvent7Presentation={presets,choose,apply,clear};
})(typeof globalThis==='object'?globalThis:this);
