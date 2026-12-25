/* EVENT 0006: 100 presentation presets using existing sprites and CSS only. */
(function(root){
const groups=[[["自然な微笑み",2,0,0,0],["呼吸を整える",0,0,1,0],["照れた表情",4,-1,0,-0.4],["真剣な眼差し",1,0,0,0],["相手に合わせる",0,1,0,0.3],["驚いて目を向ける",0,-2,-1,0],["穏やかな微笑み",2,0,0,0.2],["ボールを確かめる",1,0,1,-0.2],["周囲に目を配る",0,2,0,0.3],["控えめな会釈",0,0,2,0.5],["会話が弾む笑顔",2,0,-1,0.3],["楽しげな笑い",2,1,-1,-0.3],["感謝の笑顔",2,0,1,0.2],["話を聞く真剣さ",1,0,0,-0.2],["努力への共感",1,0,-1,0.2],["戸惑い",4,-1,1,-0.4],["考え込む",0,0,1,-0.3],["静かな配慮",0,1,0,0],["気まずい表情",3,-1,1,0.3],["穏やかな別れ",2,0,0,0]],[["駆け寄る",-4,-2,-0.5],["立ち止まる",0,0,0],["受け取る",0,2,0.3],["ボールを止める",1,1,-0.2],["蹴り返しに反応",-2,-1,0.5],["待ってくれたことに反応",1,1,0],["相手を気遣う",0,1,0.5],["軽くうなずく",0,2,0.2],["前に出る",-1,-1,0],["冗談に笑う",1,-2,-0.5],["自己紹介",0,0,0.3],["身構えず話す",0,1,0],["小さく会釈",0,2,0.5],["距離を保つ",2,0,0],["見送る",3,0,-0.2]],[["目の前を向く",0],["相手に目を向ける",-1],["足元のボールを見る",0],["グラウンドに視線を戻す",2],["周囲を確認",3],["少し視線をそらす",-2],["真剣に聞く",0],["考えを巡らせる",1],["遠くを見やる",2],["別れ際に振り向く",1]],[["転がるボール","#f2f7dc"],["ボール到着","#e5f1d4"],["受け渡し","#daeacb"],["足元で止める","#d1e9d4"],["パスの余韻","#d6ecd7"],["持ち主へ戻る","#e8f4dc"],["プレーの話","#d9eddf"],["練習の話","#e6f1d2"],["チームへの共感","#d6e8e5"],["スポーツ以外の話","#edf4e9"]],[["春の昼休み","rgba(229,249,218,.06)"],["グラウンドへ","rgba(199,235,212,.06)"],["校庭の端","rgba(223,238,208,.07)"],["春の陽光","rgba(255,247,191,.09)"],["柔らかな空","rgba(222,238,251,.08)"],["風の気配","rgba(223,247,233,.07)"],["雨の校庭","rgba(108,145,169,.09)"],["静かな会話","rgba(229,242,218,.04)"],["昼休み後半","rgba(248,232,201,.07)"],["校庭を離れる","rgba(221,238,219,.08)"]],[["晴れ・前半","rgba(255,239,173,.08)"],["晴れ・後半","rgba(255,229,159,.07)"],["曇り・前半","rgba(167,192,207,.06)"],["曇り・後半","rgba(154,180,200,.08)"],["雨・前半","rgba(121,158,186,.08)"],["雨・後半","rgba(101,140,170,.09)"],["雪・前半","rgba(232,245,255,.12)"],["雪・後半","rgba(209,229,250,.11)"],["強風・前半","rgba(218,241,233,.08)"],["強風・後半","rgba(190,223,219,.08)"]],[["初対面の緊張","#a5b6ba"],["感謝","#9abca5"],["親近感","#86b6a2"],["共感","#8fb7b3"],["安心感","#b0c8a4"],["真剣な交流","#92aaa3"],["興味","#a2b9c6"],["戸惑い","#bdaf9f"],["距離を保つ","#aeb8c2"],["別れの余韻","#a4bca7"]],[["12:15・出会い","#96bda0"],["昼休み前半","#a4c5a7"],["昼休み中盤","#b8c8a1"],["昼休み後半","#c5bfa0"],["昼休み終了間近","#c6ab8c"]],[["タイトル表示","#f5faf2"],["物語開始","#edf6eb"],["会話の余白","#f4f8f0"],["終了前の余韻","#e8f2e5"],["エンディングカード","#e4f0e8"]],[["名前を交わす","#9abfc4"],["音楽の話","#b0b5cf"],["前の話題を深める","#a4c4b2"],["再会の希望","#a6c0a2"],["早期の別れ","#b9bfc4"]]], names=['表情','仕草','視線','スポーツ','環境','天候','心理','時間','開始終了','特殊'];
const presets=groups.flatMap((g,k)=>g.map((v,i)=>({id:names[k]+'-'+String(i+1).padStart(2,'0'),name:v[0],kind:names[k],value:v.slice(1)})));
function choose(a,row,e){
 const text=row?.line||'',initial=a.turn===0,opening=a.opening,reaction=a.reaction??0,ending=row?.speaker==='result',title=row?.speaker==='title',last=a.history.at(-1),answer=a.topic>=0?a.answers[a.topic]:undefined,late=a.elapsed>=23;
 let f=initial?(opening<0?0:reaction%10):ending?19:a.score<35?18:answer===2?17:answer===1?15:a.group===0?14:a.group===3?13:a.askedAgain?16:a.score>80?11:a.score>65?10:12;
 if(title)f=0;
 let m=title?1:ending?14:opening<0?0:initial?(opening===2?3:opening===3?4:opening===4?5:opening===14?9:opening===15?10:opening>=18?12:opening>=6&&opening<=10?6:opening===8?8:2):answer===2?13:answer===1?7:11;
 let g=ending?9:opening<0?2:initial?reaction%10:answer===2?5:answer===1?7:a.group===0?3:a.group===6?8:6;
 const sport=opening<0?(text.includes('転が')?0:1):initial?(opening===2?3:opening===3?4:opening===23?5:2):a.group===0?(a.topic>=5&&a.topic<=6?7:a.topic>=7&&a.topic<=8?8:6):9;
 const wx=['clear','cloud','rain','snow','wind'].indexOf(e.weather),w=Math.max(0,wx)*2+(late?1:0);
 const en=ending?9:late?8:e.weather==='rain'?6:e.weather==='wind'?5:e.weather==='cloud'?4:initial?1:row?.speaker==='choice'?7:a.turn<=3?2:3;
 const p=ending?9:title?0:initial?1:answer===2?8:answer===1?7:a.score>80?2:a.group===0?3:a.group===3?5:a.score>60?4:6;
 const t=a.elapsed===0?0:a.elapsed<12?1:a.elapsed<24?2:a.elapsed<38?3:4;
 const b=title?0:ending?4:a.stage==='result'?3:opening<0?1:2;
 const sp=a.early?4:a.askedAgain?2:a.topic===38?1:a.topic===95||a.topic===96?3:a.stage==='name'||text.includes('名前')?0:null;
 const ix=[f,m,g,sport,en,w,p,t,b,sp];
 return {ids:ix.flatMap((v,k)=>v===null?[]:[names[k]+'-'+String(v+1).padStart(2,'0')]),face:groups[0][f][1],x:groups[0][f][2]+groups[1][m][1]+groups[2][g][1],y:groups[0][f][3]+groups[1][m][2],rotate:groups[0][f][4]+groups[1][m][3],sport:groups[3][sport][1],environment:groups[4][en][1],weather:groups[5][w][1],psychology:groups[6][p][1],time:groups[7][t][1],card:groups[8][b][1],special:sp===null?groups[6][p][1]:groups[9][sp][1]};
}
function apply(game,style,enabled){
 game.dataset.e6Cues=style.ids.join(' ');
 const values={'--e6-x':(enabled?style.x:0)+'px','--e6-y':(enabled?style.y:0)+'px','--e6-rotation':(enabled?style.rotate:0)+'deg','--e6-weather':enabled?style.weather:'transparent','--e6-environment':enabled?style.environment:'transparent','--e6-psychology':style.psychology,'--e6-time':style.time,'--e6-sport':style.sport,'--e6-card':style.card,'--e6-special':style.special};
 for(const [key,value] of Object.entries(values))game.style.setProperty(key,value);
}
function clear(game){delete game.dataset.e6Cues;for(const key of ['x','y','rotation','weather','environment','psychology','time','sport','card','special'])game.style.removeProperty('--e6-'+key)}
root.OBDEvent6Presentation={presets,choose,apply,clear};
})(typeof globalThis==='object'?globalThis:this);
