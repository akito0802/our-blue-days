
/* EVENT 0009 presentation specifications. Only existing assets are requested. */
(function(root){'use strict';
const names=`イベント開始フェード|専用タイトル表示|イベント番号表示|恋曲のキャラクター画像表示|鍵盤モチーフ表示|音符モチーフ表示|日時・場所表示|体育館背景への切り替え|主人公への呼びかけ演出|通常会話への移行
体育館の背景表示|体育館の床面反射|窓から差し込む光|体育館の奥行き表現|周辺生徒の気配|放課後の活動風景|実在する案内物の表示|楽器がある場合の背景連動|背景の緩やかな移動|背景素材の自然な切り替え
16時の午後光|時間経過による光の変化|夕暮れの暖色光|日陰の色彩変化|晴天時の光|曇天時の柔らかな光|雨天時の暗い光|雨音との連動|天候による背景色調変化|イベント終了時刻との連動
恋曲の登場フェード|キャラクターの自然な拡大|会話時の表示位置調整|表情差分切り替え|驚きの小さな動き|笑顔への自然な移行|照れによる視線演出|考え込む際の静止演出|別れ際の退場演出|終了時の表情保持
音符の装飾演出|鍵盤の装飾演出|楽器紹介の視覚演出|音楽談義の強調|バンド活動紹介の演出|リズムを表現する画面効果|演奏を思い出す場面の演出|音楽的共感の演出|体験入部案内の強調|音楽交流の余韻演出
喜びの柔らかな光|驚きの瞬間演出|楽しさの軽快な効果|照れの淡い色彩変化|安心感の暖色演出|困惑時の短い間|寂しさを表す静かな演出|強がりの笑顔との対比|本音を語る際の静寂|信頼関係の深まりを表す演出
既存BGMの開始制御|BGMのフェードイン|BGMのフェードアウト|会話時の音量調整|重要会話時の音量低下|体育館の環境音|周辺生徒の話し声|足音の再生制御|利用可能な既存効果音との連動|終了時の音響復帰
主人公の専用会話枠|恋曲の専用会話枠|話者名の切り替え|文章表示速度の調整|会話枠の自然な切り替え|選択肢の表示演出|選択時の反応表示|心理条件による選択肢変化|会話履歴の表示|長時間会話時のUI安定化
初期行動確定演出|音楽経験の共有演出|共通の趣味発見演出|人物理解の進展演出|本音の開示演出|体験入部への合意演出|勧誘辞退時の自然な移行|実際に成立した約束の記録演出|重要な第一印象の形成演出|終了分岐への移行
専用終了画面|恋曲のキャラクター画像表示|エンディング名称表示|評価ランク表示|鍵盤モチーフの終了演出|関係性変化の表示|体験入部状況の表示|エンディング記録演出|後続イベントへの情報引き継ぎ|通常ゲーム画面への復帰`.split(/[|\n]/);
const unavailable=new Set([11,14,16,17,18,65,66,67,73]); // No fabricated photo assets, recorded ambient voices, footsteps or text animation.
const presets=names.map((name,i)=>({id:'e9-'+String(i+1).padStart(3,'0'),name,index:i,support:unavailable.has(i)?'asset-or-engine-pending':'existing-or-css'}));
function choose(a,r,env={},mode='normal',settings={}){const start=r.speaker==='title',end=r.speaker==='result',dialog=r.speaker==='koko'||r.speaker==='player',her=r.speaker==='koko',choice=r.speaker==='choice',t=a.topic,active=a.stage==='replied',f=r.face||0,ex=r.expression??0,ids=new Set();const add=(...x)=>x.forEach(i=>{if(!unavailable.has(i))ids.add(i)});
add(10,13,15,19,28,32,74,79);if(start)add(0,1,2,3,4,5,6,7,30,31);if(a.stage==='intro')add(8,9);if(a.elapsed===0)add(20);else add(21);if(env.light==='sunset')add(22);if(env.weather==='clear')add(24);if(env.weather==='cloud')add(25);if(env.weather==='rain'){add(26);if(settings.ambient)add(27)}
if(her)add(33,71,72);if(dialog)add(63,74);if(r.speaker==='player')add(70,72);if(choice)add(75,77);if(a.history.length)add(78);if(a.turn>=60)add(79);if(a.stage==='opening')add(80,88);if(a.guitar)add(81,82);if(active){add(76,83);if(t>=25&&t<40)add(40,41,42,43);if(t>=40&&t<55)add(44,45,46);if(t>=55&&t<65)add(43,47);if(t<25)add(48);if(a.disclosed.length&&t>=78&&t<=82)add(58,84);if(a.agreements.trial)add(85);if(a.club==='declined')add(86);if(Object.keys(a.agreements).length)add(87);}
if(f===1)add(35,50,52);if(f===2)add(34,51);if(f===3)add(36,53);if(f===4)add(37,56);if(ex===5)add(55);if(ex===54||ex===18)add(54,59);if(ex===52)add(56,57);if(settings.bgm&&start)add(60,61);if(settings.bgm&&end)add(62);if(settings.bgm&&a.disclosed.length&&active)add(64);if(settings.sfx)add(68);if(a.stage==='closing')add(38,49,89);if(end)add(29,39,69,90,91,92,93,94,95,96,97,98,99);
const light=env.weather==='rain'?'#68708c33':env.light==='sunset'?'#e6a16a44':f===4?'#b9a9c82b':f===3?'#f2aac13b':'#f4dce633';
return {ids:[...ids].sort((a,b)=>a-b).map(i=>presets[i].id),light,mood:f===4?'quiet':f===1?'joy':f===3?'shy':'neutral',mode};}
root.OBDEvent9Presentation={presets,choose};
})(globalThis);
