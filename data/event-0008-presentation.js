/* Existing-art presentation: 10 families x 10 cues. */
(function(root){
const families=[
['開始',['開始画面','タイトル','人物画像','名前','日時','場所','テーマ色','フェード','事前読み込み','場面転換']],
['環境',['図書室','午前','窓光','本棚','天候','晴れ','曇り','雨','春','背景同期']],
['初対面',['本落下','資料落下','驚き','しゃがむ','本回収','資料回収','接近','申し出','反応','整理完了']],
['表情',['通常','冷静','微笑み','驚き','困惑','照れ','真剣','警戒','安心','思考']],
['仕草',['姿勢','会釈','視線','目をそらす','ため息','髪','資料','確認','頷き','振り返る']],
['心理',['冷静','責任','強がり','恥ずかしさ','信頼','警戒','安心','親近感','内面','沈黙']],
['音響',['既存BGM','開始','終了','落下','紙','足音','環境','ページ','操作','静寂']],
['会話',['玲奈枠','主人公枠','発言者','速度','同期','選択肢','選択反応','履歴','重なり防止','スマホ']],
['時間',['開始','経過','授業','予定','終了接近','短時間','段階','保存','再開','復帰']],
['終了',['結末','タイトル','最終表情','画像','最後の会話','心理','記録','クリア','回想','フェード']]
];
const colors=['#8a8cba','#9698bf','#b8b9da','#9d9fc3','#a69dbc','#8386b2','#b0b2d1','#9294b8','#a8aaca','#777a98'];
const presets=families.flatMap(([kind,labels],g)=>labels.map((name,i)=>({id:'e8-'+g+'-'+i,kind,name,accent:colors[(i+g)%10]})));
function choose(a,r,env={},mode='normal'){
 const p=a.psy,t=p['信頼度'],w=p['警戒心'],reaction=(a.schema===2?root.OBDEvent8V2:root.OBDEvent8).REACTIONS[a.reaction],last=a.history.at(-1);
 let face=r.speaker==='title'?0:r.speaker==='result'?(a.ending<15?2:a.ending>=25?4:0):a.stage==='intro'?1:a.stage==='opened'?reaction?.face??0:w>65?4:r.line.includes('恥ずか')||r.line.includes('ふふ')?3:t>=50?2:0;
 if(a.stage==='intro'&&a.cursor<3)face=0;
 const b=r.speaker==='title'?0:mode==='resume'?9:a.stage==='intro'?7:a.stage==='openingGroup'?1:a.stage==='opening'?8:a.stage==='name'?3:a.stage==='work'?5:a.stage==='result'?9:6;
 const weather={clear:5,cloud:6,rain:7,snow:4,wind:4}[env.weather]??4;
 const bg=a.stage==='intro'?a.cursor===1?3:1:a.stage==='worked'?9:weather;
 const encounter=a.stage==='intro'?Math.min(3,a.cursor):a.stage==='opened'?a.opening%10:a.stage==='work'?7:a.stage==='worked'?9:a.book?4:a.paper?5:6;
 const fs=face===0?1:face===1?3:face===2?t>60?8:2:face===3?5:7;
 const gaze=a.stage==='opened'?Math.max(0,a.reaction%10):a.stage==='result'?9:r.speaker==='narrator'?6:a.stage==='work'?7:w>65?2:face===3?3:a.turn%10;
 const psy=w>65?5:face===3?3:t>=70?6:t>=50?4:a.stage==='intro'?2:a.turn%10;
 const sound=r.speaker==='title'?1:r.speaker==='result'?2:a.stage==='intro'&&a.cursor===2?3:a.stage==='worked'?4:r.speaker==='choice'?8:a.turn%2===0?6:9;
 const dialog=r.speaker==='player'?1:r.speaker==='rena'?0:r.speaker==='choice'?5:r.speaker==='result'?7:a.turn%10;
 const time=mode==='save'?7:mode==='resume'?8:r.speaker==='title'?0:r.speaker==='result'?9:a.elapsed>=45?4:a.elapsed===0?2:Math.min(6,Math.floor(a.elapsed/8)+1);
 const end=a.ending===null?6:r.speaker==='result'?7:a.ending%10;
 // Concurrent cues describe the actual scene instead of hiding weather or boundary details behind one cue per family.
 const ids=[b,bg,encounter,fs,gaze,psy,sound,dialog,time,end].map((i,g)=>presets[g*10+i].id);
 const add=(g,...indices)=>indices.forEach(i=>{const id=presets[g*10+i].id;if(!ids.includes(id))ids.push(id)});
 add(1,0,4,8,weather);add(7,8,9);
 if(r.speaker==='title'){add(0,1,2,3,4,5,6,8);add(6,0);add(3,0);add(1,2);}
 if(a.history.length)add(7,7);
 if(r.speaker==='result'){add(0,2);add(9,0,1,2,3,4,5,6,7,8);add(8,9);}
 if(mode==='return'){add(8,9);add(9,9);}
 if(r.speaker==='narrator'&&/考え|迷い|戸惑/.test(r.line))add(3,4,9);
 if(r.speaker==='rena'&&/考え|思う|かしら/.test(r.line)&&face===0)add(3,9);
 if(w>=65)add(3,6,7);
 if(a.psy['親近感']>=35)add(5,7);
 if(r.speaker==='narrator'&&/間を置|静か|沈黙/.test(r.line))add(5,9);
 if(r.speaker==='rena'&&r.line.startsWith('……'))add(5,8);

 return {ids,face,accent:colors[psy],shift:(gaze%3-1)*1.5,light:'rgba(232,224,251,.08)',weather:env.weather==='rain'?'rgba(106,137,170,.15)':env.weather==='cloud'?'rgba(135,140,160,.10)':'transparent',mode,sound};
}
function apply(game,cue,enabled){game.dataset.e8Cues=cue.ids.join(' ');game.dataset.e8Mode=cue.mode;game.style.setProperty('--e8-accent',cue.accent);game.style.setProperty('--e8-shift',enabled?cue.shift+'px':'0px');game.style.setProperty('--e8-light',enabled?cue.light:'transparent');game.style.setProperty('--e8-weather',enabled?cue.weather:'transparent')}
function clear(game){delete game.dataset.e8Cues;delete game.dataset.e8Mode;for(const k of ['accent','shift','light','weather'])game.style.removeProperty('--e8-'+k)}
root.OBDEvent8Presentation={families,presets,choose,apply,clear};
})(typeof globalThis==='object'?globalThis:this);
