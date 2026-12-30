/* EVENT 0013 foundation only; not connected to the production renderer.
 * Exact approved early lists Q003/005/006/007/008 require reconciliation.
 * Opening draft lines are new authoring, not the 240 approved reaction definitions. */
(function(root){
"use strict";
const data={
  "id": "0013",
  "character": "mashiro",
  "title": "琥珀のカンタービレ",
  "day": 17,
  "minute": 840,
  "location": "cafe",
  "date": "2027-04-24",
  "actions": [
    "丁寧に挨拶する",
    "明るく挨拶する",
    "自分から自己紹介する",
    "真白の接客に感謝する",
    "おすすめのメニューを尋ねる",
    "コーヒーについて尋ねる",
    "スイーツについて尋ねる",
    "店内の雰囲気を褒める",
    "得意料理について尋ねる",
    "自分の料理経験を語る",
    "カフェ巡りについて話す",
    "料理に対する価値観を語る",
    "アルバイトについて尋ねる",
    "仕事への責任感を褒める",
    "自分のアルバイト経験を語る",
    "状況に応じて業務への協力を申し出る",
    "忙しそうな真白を気遣う",
    "真白の優しさを褒める",
    "相手の話を丁寧に聞く",
    "混雑状況を考慮して会話を控える",
    "緊張して言葉に詰まる",
    "親しみやすく冗談を言う",
    "積極的に距離を縮めようとする",
    "挨拶だけして交流を終える"
  ],
  "openingDrafts": [
    "こんにちは！　ゆっくりしていってくださいね。",
    "こんにちは！　明るい挨拶、嬉しいです。",
    "私は橘真白です。よろしくお願いしますね。",
    "そう言ってもらえると嬉しいです。ありがとうございます！",
    "甘いものと飲み物、どちらからご案内しましょうか？",
    "香りや苦みのお好みはありますか？",
    "甘さの好みを聞いてもいいですか？",
    "落ち着いて過ごせる場所っていいですよね。",
    "料理は好きなんです。どんな料理が気になりますか？",
    "料理をするんですね！　どんなものを作りますか？",
    "カフェ巡り、楽しいですよね。どんなお店が好きですか？",
    "食べる人のことを考えながら作るのも楽しいですよね。",
    "仕事の話なら、落ち着いたときに少しお話しできますよ。",
    "ありがとうございます。目の前の仕事を丁寧にしたいんです。",
    "アルバイトの経験があるんですね。どんな仕事でしたか？",
    "ありがとうございます。お仕事は担当の範囲で確認しましょうね。",
    "気にかけてくださってありがとうございます。",
    "えへへ、そんなふうに言ってもらえると嬉しいです。",
    "丁寧に聞いてくださってありがとうございます。",
    "お気遣いありがとうございます。ゆっくりお過ごしくださいね。",
    "大丈夫ですよ。慌てなくてもいいですからね。",
    "ふふっ、面白いですね。",
    "ごめんなさい。まだ会ったばかりなので、少しずつお話しできたら嬉しいです。",
    "ありがとうございました。また機会があればお会いしましょうね。"
  ],
  "endings": [
    "心を満たす一杯",
    "優しさが織りなす時間",
    "二人で紡ぐ温かな日常",
    "心に灯るカフェの明かり",
    "微笑みの向こうにある絆",
    "午後のカフェラテ",
    "心ほどけるひととき",
    "笑顔に込めたありがとう",
    "香りに残る思い出",
    "また会いたくなる午後",
    "温かな自己紹介",
    "カップ越しの会話",
    "小さな協力、大きな笑顔",
    "いつもの場所、新しい出会い",
    "優しい午後の始まり",
    "木漏れ日のテーブル",
    "一杯のコーヒーと挨拶",
    "午後二時の出会い",
    "忙しさの合間に",
    "ささやかなありがとう",
    "通りすがりのカフェ",
    "まだ知らない君のこと",
    "小さな会釈",
    "仕事に戻る背中",
    "次の一杯はいつか",
    "冷めてしまったコーヒー",
    "届かなかった気遣い",
    "噛み合わない言葉",
    "曇った微笑み",
    "閉じられた心の扉"
  ],
  "initial": {
    "好感度": 10,
    "信頼度": 10,
    "親密度": 0,
    "友情度": 0,
    "恋愛感情": 0,
    "主人公への興味": 15,
    "安心感": 20,
    "警戒心": 25,
    "業務上の信頼": 0,
    "協力への意欲": 20,
    "価値観への共鳴": 0,
    "料理・趣味への共鳴": 0,
    "再会への期待": 0,
    "特別感": 0
  },
  "priorities": {
    "思いやり": 100,
    "誠実さ": 98,
    "責任感": 98,
    "協調性": 96,
    "気配り": 95,
    "優しさ": 95,
    "相手の意思の尊重": 94,
    "努力する姿勢": 92,
    "礼儀正しさ": 90,
    "信頼できる行動": 90,
    "生活能力": 88,
    "料理への関心": 85,
    "対人能力": 85,
    "自立心": 83,
    "仕事の能力": 80,
    "共通の趣味": 78,
    "知性": 70,
    "ユーモア": 65,
    "恋愛への積極性": 45,
    "外見": 40
  },
  "weights": {
    "思いやり・気遣い": 25,
    "誠実さ・信頼": 20,
    "仕事への理解・協調性": 15,
    "心理的安心・境界尊重": 15,
    "料理・カフェ・生活交流": 10,
    "会話品質・価値観": 5,
    "友情・恋愛的関心": 5,
    "再会・将来への期待": 5
  },
  "stages": [
    "認識",
    "興味",
    "親近感",
    "安心・信頼",
    "特別な存在",
    "淡い恋心",
    "恋愛感情の確立"
  ],
  "reactionCategories": [
    "親しみ・喜び",
    "安心・信頼",
    "興味・好奇心",
    "感謝・好感",
    "協調・共感",
    "照れ・戸惑い",
    "中立・通常対応",
    "驚き・意外性",
    "多忙・業務優先",
    "警戒・境界尊重"
  ],
  "music": {
    "key": "Eb major",
    "bpm": 82,
    "bars": 60,
    "meter": [
      4,
      4
    ],
    "instruments": [
      "piano",
      "wood bass",
      "brush drums",
      "strings"
    ]
  }
};
const freeze=o=>{if(o&&typeof o==="object"){Object.values(o).forEach(freeze);Object.freeze(o)}return o};
const clamp=n=>Math.max(0,Math.min(100,n));
function rank(n){return n===null?"保留":n>=90?"S":n>=75?"A":n>=60?"B":n>=40?"C":n>=20?"D":"E"}
function evaluate(observed,opts={}){
 let sum=0,weight=0;
 for(const [key,w] of Object.entries(data.weights)){
   const v=observed?.[key]; if(typeof v!=="number"||!Number.isFinite(v)||v<0||v>100)continue;
   sum+=w*v;weight+=w;
 }
 // Sufficiency must be explicitly established by the final 100-item evaluator.
 // A clear ignored refusal overrides an otherwise pending evaluation.
 if(opts.ignoredRefusal===true){const score=weight?Math.min(19,Math.round(sum/weight*10)/10):19;return {score,rank:rank(score),weight}}
 if(opts.sufficient!==true||!weight)return {score:null,rank:"保留",weight};
 const score=Math.round(sum/weight*10)/10;return {score,rank:rank(score),weight};
}
function blank(ctx={}){
 const role=["customer","new","staff"].includes(ctx.role)?ctx.role:"customer";
 return {schema:1,status:"ready",role,working:ctx.working!==false,crowded:ctx.crowded===true,relationship:{...data.initial},turn:0,history:[],knownName:false,knownHerName:false,personalContact:false,appointment:null,observed:{},ignoredRefusal:false};
}
function change(s,key,amount){if(!Object.hasOwn(data.initial,key)||!Number.isFinite(amount))return false;s.relationship[key]=clamp(s.relationship[key]+amount);return true}
function openingAllowed(s,i){return Number.isInteger(i)&&i>=0&&i<data.actions.length&&s.status==="ready"&&(i!==15||s.role!=="customer");}
function openDraft(s,i){
 if(!openingAllowed(s,i))return false;
 const busy=s.working&&s.crowded;
 let line=data.openingDrafts[i];
 if(busy&&![0,1,2,3,4,5,6,16,19,23].includes(i))line="ごめんなさい、今は注文が立て込んでいるので、仕事に戻りますね。";
 s.history.push({speaker:"player",actionId:i+1,line:data.actions[i]},{speaker:"mashiro",line});
 s.status=i===23||busy?"ended":"draft-opened";s.turn=1;
 if(i===2&&!busy)s.knownName=s.knownHerName=true;
 if(i===16||i===19){change(s,"信頼度",2);change(s,"安心感",2)}
 if(i===22){change(s,"警戒心",4);s.boundary=true}
 return true;
}
const api=freeze({data,rank,evaluate,blank,change,openingAllowed,openDraft});
root.OBDEvent13Foundation=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(globalThis);
