/* Q065–Q068 approved definitions and isolated candidate evaluator.
 * Not wired to the legacy draft yet. Evidence flags must be derived from actual play. */
(function(root){'use strict';
const psychology=[
  {
    "id": 1,
    "name": "友情への愛着",
    "trigger": "楽しい会話や共有体験",
    "adjustments": {
      "friendship": [
        1,
        2
      ]
    },
    "decay": "友情を否定する発言"
  },
  {
    "id": 2,
    "name": "信頼感",
    "trigger": "誠実な発言や約束の尊重",
    "adjustments": {
      "trust": [
        1,
        3
      ]
    },
    "decay": "嘘や約束違反"
  },
  {
    "id": 3,
    "name": "親密さ",
    "trigger": "個人的な話題や相互理解",
    "adjustments": {
      "closeness": [
        1,
        2
      ]
    },
    "decay": "無理な詮索"
  },
  {
    "id": 4,
    "name": "安心感",
    "trigger": "自然な交流や意思の尊重",
    "adjustments": {
      "comfort": [
        1,
        3
      ]
    },
    "decay": "威圧的な態度"
  },
  {
    "id": 5,
    "name": "親しみ",
    "trigger": "幼なじみらしい冗談や挨拶",
    "adjustments": {
      "friendship": [
        1,
        1
      ]
    },
    "decay": "交流の気まずさ"
  },
  {
    "id": 6,
    "name": "感謝",
    "trigger": "具体的な気遣いや協力",
    "adjustments": {
      "affection": [
        1,
        2
      ]
    },
    "decay": "感謝の余韻が薄れる"
  },
  {
    "id": 7,
    "name": "共感",
    "trigger": "気持ちや価値観への理解",
    "adjustments": {
      "trust": [
        1,
        1
      ],
      "closeness": [
        1,
        1
      ]
    },
    "decay": "気持ちを否定される"
  },
  {
    "id": 8,
    "name": "心の支え",
    "trigger": "悩みを話し、尊重される",
    "adjustments": {
      "trust": [
        1,
        2
      ]
    },
    "decay": "過剰な干渉"
  },
  {
    "id": 9,
    "name": "無自覚なときめき",
    "trigger": "普段と異なる優しさや褒め言葉",
    "adjustments": {
      "latentLove": [
        1,
        2
      ]
    },
    "decay": "時間経過"
  },
  {
    "id": 10,
    "name": "照れ",
    "trigger": "意外な褒め言葉や親密な発言",
    "adjustments": {
      "affection": [
        0,
        1
      ]
    },
    "decay": "話題変更・時間経過"
  },
  {
    "id": 11,
    "name": "異性としての意識",
    "trigger": "主人公の新しい一面を発見",
    "adjustments": {
      "latentLove": [
        1,
        1
      ]
    },
    "decay": "普段の交流に戻る"
  },
  {
    "id": 12,
    "name": "特別感",
    "trigger": "共有する思い出や深い相互理解",
    "adjustments": {
      "closeness": [
        1,
        2
      ]
    },
    "decay": "特別な状況の終了"
  },
  {
    "id": 13,
    "name": "恋愛への好奇心",
    "trigger": "恋愛について自然に話す",
    "adjustments": {
      "interest": [
        1,
        1
      ]
    },
    "decay": "話題変更"
  },
  {
    "id": 14,
    "name": "会いたい気持ち",
    "trigger": "楽しい交流の終了",
    "adjustments": {
      "interest": [
        1,
        2
      ]
    },
    "decay": "再会・別の活動"
  },
  {
    "id": 15,
    "name": "名残惜しさ",
    "trigger": "別れ際に楽しかった時間を振り返る",
    "adjustments": {
      "latentLove": [
        0,
        1
      ]
    },
    "decay": "帰宅後の時間経過"
  },
  {
    "id": 16,
    "name": "感情への戸惑い",
    "trigger": "友情とときめきが同時に強まる",
    "adjustments": {
      "changeAnxiety": [
        1,
        2
      ]
    },
    "decay": "気持ちの整理"
  },
  {
    "id": 17,
    "name": "軽い嫉妬",
    "trigger": "既知の他ヒロインとの交流",
    "adjustments": {
      "jealousy": [
        1,
        3
      ]
    },
    "decay": "時間経過・安心の回復"
  },
  {
    "id": 18,
    "name": "独占したい気持ち",
    "trigger": "共有時間が減ることへの寂しさ",
    "adjustments": {
      "possessiveness": [
        1,
        2
      ]
    },
    "decay": "自立した活動・安心"
  },
  {
    "id": 19,
    "name": "比較意識",
    "trigger": "他者との違いが気になる",
    "adjustments": {
      "changeAnxiety": [
        1,
        1
      ]
    },
    "decay": "自己肯定・相互理解"
  },
  {
    "id": 20,
    "name": "疎外感",
    "trigger": "交流から取り残されたと感じる",
    "adjustments": {
      "changeAnxiety": [
        1,
        2
      ]
    },
    "decay": "状況の理解・交流"
  },
  {
    "id": 21,
    "name": "友情と恋愛の葛藤",
    "trigger": "潜在的なときめきと友情の混在",
    "adjustments": {
      "changeAnxiety": [
        1,
        1
      ]
    },
    "decay": "時間経過・内面の整理"
  },
  {
    "id": 22,
    "name": "関係を失う恐れ",
    "trigger": "今までの関係が変わる可能性",
    "adjustments": {
      "changeAnxiety": [
        1,
        3
      ]
    },
    "decay": "信頼の回復"
  },
  {
    "id": 23,
    "name": "素直になれない気持ち",
    "trigger": "照れと戸惑いが重なる",
    "adjustments": {
      "interest": [
        0,
        1
      ]
    },
    "decay": "落ち着いた会話"
  },
  {
    "id": 24,
    "name": "心の迷い",
    "trigger": "複数の感情が矛盾する",
    "adjustments": {
      "changeAnxiety": [
        1,
        2
      ]
    },
    "decay": "心理的な整理"
  },
  {
    "id": 25,
    "name": "心配",
    "trigger": "主人公の疲労や普段と違う態度",
    "adjustments": {
      "interest": [
        1,
        1
      ]
    },
    "decay": "事情の確認・休息"
  },
  {
    "id": 26,
    "name": "寂しさ",
    "trigger": "交流の終了や予定の不一致",
    "adjustments": {
      "changeAnxiety": [
        0,
        1
      ]
    },
    "decay": "時間経過・再会"
  },
  {
    "id": 27,
    "name": "警戒",
    "trigger": "不快な発言や強引な態度",
    "adjustments": {
      "guard": [
        2,
        5
      ]
    },
    "decay": "誠実な対応・時間経過"
  },
  {
    "id": 28,
    "name": "不満",
    "trigger": "意思や気持ちを軽視される",
    "adjustments": {
      "trust": [
        -3,
        -1
      ]
    },
    "decay": "問題の理解・改善"
  },
  {
    "id": 29,
    "name": "怒り",
    "trigger": "明確に傷つく発言や行動",
    "adjustments": {
      "trust": [
        -5,
        -2
      ]
    },
    "decay": "謝罪・問題解消"
  },
  {
    "id": 30,
    "name": "悲しみ",
    "trigger": "大切な気持ちや思い出の否定",
    "adjustments": {
      "affection": [
        -4,
        -1
      ]
    },
    "decay": "時間経過・心理的な回復"
  },
  {
    "id": 31,
    "name": "気まずさ",
    "trigger": "冗談の失敗や未解決の誤解",
    "adjustments": {
      "comfort": [
        -3,
        -1
      ]
    },
    "decay": "話し合い・自然な交流"
  },
  {
    "id": 32,
    "name": "失望",
    "trigger": "不誠実な行動や約束違反",
    "adjustments": {
      "trust": [
        -5,
        -2
      ]
    },
    "decay": "誠実な行動の積み重ね"
  },
  {
    "id": 33,
    "name": "楽しさ",
    "trigger": "冗談や楽しい話題",
    "adjustments": {
      "affection": [
        1,
        1
      ],
      "friendship": [
        1,
        1
      ]
    },
    "decay": "時間経過"
  },
  {
    "id": 34,
    "name": "懐かしさ",
    "trigger": "幼少期や過去の出来事の回想",
    "adjustments": {
      "nostalgia": [
        1,
        2
      ]
    },
    "decay": "話題変更・時間経過"
  },
  {
    "id": 35,
    "name": "好奇心",
    "trigger": "新しい趣味や相手の新しい一面",
    "adjustments": {
      "interest": [
        1,
        2
      ]
    },
    "decay": "情報の取得・時間経過"
  },
  {
    "id": 36,
    "name": "期待",
    "trigger": "学校生活や未来についての会話",
    "adjustments": {
      "affection": [
        0,
        1
      ]
    },
    "decay": "予定の実現・変更"
  },
  {
    "id": 37,
    "name": "自己肯定感",
    "trigger": "努力や成長を認められる",
    "adjustments": {
      "comfort": [
        1,
        1
      ]
    },
    "decay": "否定的な経験"
  },
  {
    "id": 38,
    "name": "成長意欲",
    "trigger": "目標や夢を語り合う",
    "adjustments": {},
    "decay": "疲労・目標の達成"
  },
  {
    "id": 39,
    "name": "自立への意識",
    "trigger": "互いの趣味や交友関係を尊重",
    "adjustments": {
      "dependence": [
        -1,
        0
      ]
    },
    "decay": "過度な依存状態"
  },
  {
    "id": 40,
    "name": "疲労・休息欲求",
    "trigger": "長時間の活動や学校生活",
    "adjustments": {},
    "decay": "休息・睡眠"
  }
];
const impressions=[
  {
    "id": 1,
    "name": "信頼できる人",
    "initial": 90,
    "strengthen": "誠実な発言・約束を守る",
    "weaken": "嘘・不誠実な行動"
  },
  {
    "id": 2,
    "name": "一緒にいると安心する人",
    "initial": 95,
    "strengthen": "自然な会話・意思の尊重",
    "weaken": "威圧的な態度・強引な行動"
  },
  {
    "id": 3,
    "name": "自分を理解してくれる人",
    "initial": 85,
    "strengthen": "共感・価値観への理解",
    "weaken": "気持ちの否定・決めつけ"
  },
  {
    "id": 4,
    "name": "楽しい時間を過ごせる人",
    "initial": 90,
    "strengthen": "冗談・楽しい会話・共有体験",
    "weaken": "相手を傷つける冗談"
  },
  {
    "id": 5,
    "name": "頼りになる人",
    "initial": 80,
    "strengthen": "適切な気遣い・協力",
    "weaken": "無責任な態度・約束違反"
  },
  {
    "id": 6,
    "name": "大切な親友",
    "initial": 95,
    "strengthen": "友情の尊重・思い出の共有",
    "weaken": "友情の否定・重大な裏切り"
  },
  {
    "id": 7,
    "name": "以前より大人っぽくなった人",
    "initial": 30,
    "strengthen": "落ち着いた対応・成長した言動",
    "weaken": "無責任な言動"
  },
  {
    "id": 8,
    "name": "以前より優しくなった人",
    "initial": 35,
    "strengthen": "昔とは異なる細やかな気遣い",
    "weaken": "冷淡な態度"
  },
  {
    "id": 9,
    "name": "自分の考えを持っている人",
    "initial": 55,
    "strengthen": "主体的な発言・将来の目標",
    "weaken": "自分の意思を持たない態度"
  },
  {
    "id": 10,
    "name": "努力を続けられる人",
    "initial": 75,
    "strengthen": "受験の思い出・努力の積み重ね",
    "weaken": "実際の努力を放棄する行動"
  },
  {
    "id": 11,
    "name": "知らない一面を持つ人",
    "initial": 25,
    "strengthen": "新しい趣味や価値観の発見",
    "weaken": "新鮮さの減衰"
  },
  {
    "id": 12,
    "name": "お互い成長できる人",
    "initial": 65,
    "strengthen": "夢や目標の応援・相互理解",
    "weaken": "相手の成長を妨げる行動"
  },
  {
    "id": 13,
    "name": "ほかの友達とは違う特別な人",
    "initial": 65,
    "strengthen": "長い付き合い・特別な思い出",
    "weaken": "共有する関係への否定"
  },
  {
    "id": 14,
    "name": "異性として少し気になる人",
    "initial": 15,
    "strengthen": "新鮮な制服姿・新しい一面",
    "weaken": "普段の交流へ戻る"
  },
  {
    "id": 15,
    "name": "褒められると照れてしまう人",
    "initial": 20,
    "strengthen": "自然で意外な褒め言葉",
    "weaken": "褒め言葉への慣れ"
  },
  {
    "id": 16,
    "name": "ふとした優しさが心に残る人",
    "initial": 35,
    "strengthen": "思いやりのある言動",
    "weaken": "不誠実な気遣い"
  },
  {
    "id": 17,
    "name": "もっと知りたいと思う人",
    "initial": 40,
    "strengthen": "知らなかった一面や考え方",
    "weaken": "好奇心の充足"
  },
  {
    "id": 18,
    "name": "今までとは少し違って見える人",
    "initial": 10,
    "strengthen": "複数の新しい印象・潜在的なときめき",
    "weaken": "新鮮さの減衰"
  },
  {
    "id": 19,
    "name": "無理をしていないか心配な人",
    "initial": 15,
    "strengthen": "疲労・普段と異なる態度",
    "weaken": "休息・事情の確認"
  },
  {
    "id": 20,
    "name": "気持ちを読み取りにくい人",
    "initial": 10,
    "strengthen": "曖昧な発言・急な態度の変化",
    "weaken": "誠実な説明・自然な会話"
  },
  {
    "id": 21,
    "name": "少し遠くに感じる人",
    "initial": 5,
    "strengthen": "交流の減少・心理的な距離",
    "weaken": "再会・相互理解"
  },
  {
    "id": 22,
    "name": "変わってしまうかもしれない人",
    "initial": 25,
    "strengthen": "関係や環境の変化への不安",
    "weaken": "変化への理解・安心の回復"
  },
  {
    "id": 23,
    "name": "つい気にしてしまう人",
    "initial": 30,
    "strengthen": "既知の交友関係・主人公への関心",
    "weaken": "自立した活動・気持ちの整理"
  },
  {
    "id": 24,
    "name": "心配でも意思を尊重したい人",
    "initial": 55,
    "strengthen": "自立性の尊重・相互理解",
    "weaken": "不誠実な行動・信頼の低下"
  },
  {
    "id": 25,
    "name": "少し素っ気ない人",
    "initial": 5,
    "strengthen": "繰り返される冷たい返答",
    "weaken": "事情の理解・態度の改善"
  },
  {
    "id": 26,
    "name": "冗談が行き過ぎることがある人",
    "initial": 10,
    "strengthen": "傷つく冗談・配慮不足",
    "weaken": "謝罪・再発防止"
  },
  {
    "id": 27,
    "name": "気持ちを分かってくれない人",
    "initial": 5,
    "strengthen": "感情の否定・話を聞かない態度",
    "weaken": "理解・誠実な対話"
  },
  {
    "id": 28,
    "name": "約束を守るか不安な人",
    "initial": 5,
    "strengthen": "約束違反・不誠実な対応",
    "weaken": "約束を守る行動の積み重ね"
  },
  {
    "id": 29,
    "name": "意見が違っても話し合える人",
    "initial": 75,
    "strengthen": "意見の尊重・喧嘩後の対話",
    "weaken": "一方的な決めつけ"
  },
  {
    "id": 30,
    "name": "簡単には説明できない存在",
    "initial": 10,
    "strengthen": "友情・親密さ・戸惑いの混在",
    "weaken": "感情の整理・関係の明確化"
  }
];
const clamp=n=>Math.max(0,Math.min(100,n));
const strength=n=>Math.min(4,Math.floor(clamp(n)/20));
const initialImpressions=()=>Object.fromEntries(impressions.map(x=>[x.id,x.initial]));
const rank=n=>n>=90?'S':n>=75?'A':n>=60?'B':n>=40?'C':'D';
const impressionRanges={daily:[0,1],memorable:[1,3],special:[2,5],discovery:[3,6],minorConflict:[1,3],hurt:[3,8],repair:[1,5]};
// Phase-1 predicate only: caller must supply actual, validated event evidence.
// Undefined evidence never satisfies a condition.
function ending(e){
 const s=e.stats||{},b=e.initial||{},p=e.psychology||{},i=e.impressions||{},i0=e.initialImpressions||{};
 const love=s.latentLove-b.latentLove,trust=s.trust-b.trust;
 if(e.walkStarted===false)return 15;
 if(e.openIssue&&s.changeAnxiety>=50&&trust<=-5)return 13;
 if(e.openIssue&&(p[31]>=40||p[28]>=40))return 12;
 if(!e.openIssue&&e.repairConfirmed===true)return 14;
 if(e.unsaidTopicCompleted&&e.unsaidUnresolved)return 10;
 if(love>=4&&p[16]>=40&&e.mixedFeelingRecorded)return 8;
 if(e.nearHome&&p[15]>=50&&love>=2)return 9;
 if(e.newValidAgreement===true)return 3;
 if(e.deepDialogue&&s.trust>=93&&i[3]>=88)return 5;
 if(e.newSideDiscovered&&i[18]-i0[18]>=4)return 7;
 if(e.flutterEvidence&&love>=2&&p[9]>=30)return 6;
 if(e.lonelyReason&&p[26]>=35&&!e.seriousConflict)return 11;
 if(e.childhoodTopicCount>=2&&p[34]>=40)return 4;
 if(e.positiveFriendshipCount>=2&&(s.friendship>=98||s.friendship-b.friendship>=3)&&!e.seriousOpenIssue)return 2;
 return 1;
}
// Immutable cursor: only the third exchange branches. Stops immediately on approved stop/deferral variants.
// Exact original later lines remain in the source catalog for audit.
function approvedDialogue(id){return [...(root.OBD_EVENT0004_APPROVED_NORMAL||[]),...(root.OBD_EVENT0004_APPROVED_SPECIAL_EARLY||[]),...(root.OBD_EVENT0004_APPROVED_SPECIAL||[]),...(root.OBD_EVENT0004_REAUTHORED_NORMAL||[]),...(root.OBD_EVENT0004_REAUTHORED_SPECIAL||[])].find(t=>t.id===id);}
function dialogueStart(id,mode,context){const t=approvedDialogue(id);return t?{id,round:0,status:'active',history:[],...(mode?{mode}: {}),...(context?{context}: {})}:null;}
function dialogueStep(cursor,choice=0){
 if(!cursor||cursor.status!=='active'||!Number.isInteger(cursor.round)||cursor.round<0||cursor.round>4||!Array.isArray(cursor.history)||cursor.history.length!==cursor.round||!Number.isInteger(choice)||choice<0||choice>2||(cursor.round!==2&&choice!==0))return null;
 const t=approvedDialogue(cursor.id);if(!t)return null;
 const r=cursor.round,third=cursor.history.find(h=>h.round===3)?.choice||0;let selected=choice?t.alternatives[choice-1]:t.pairs[r];
 if(['story','story-polished'].includes(cursor.mode)&&r===4&&t.id==='s24')selected=['そろそろ、お別れの場所だね。','……うん。今日は本当にありがとう。'];
 if(['story','story-polished'].includes(cursor.mode)&&r===4&&t.id==='s39'&&third===0)selected=['明日のことは、また予定を確認してからだね。','うん！ 今日話せてよかったな。'];
 if(['story','story-polished'].includes(cursor.mode)&&r===4&&t.id==='s26'&&third!==1&&cursor.context?.nearHome===false)selected=['少し歩いてから、また話そうか。','……うん。今は静かに歩きたいな。'];
 if(['story','story-polished'].includes(cursor.mode)&&r>=3&&third&&t.id==='s39'){selected=third===1?(r===3?['じゃあ、明日の予定を確認してからだね。','うん。無理に決めなくても大丈夫だよ。']:['学校で会ったときに話そうか。','そうだね！']):(r===3?['今日はありがとう。','こちらこそ！ また時間が合ったらね。']:['うん。お互いの予定を大事にしよう。','ふふっ、そうだね。']);}
 if(['story','story-polished'].includes(cursor.mode)&&r>=3&&third&&t.id==='s26'&&third===1){selected=r===3?['……。','……今は、少し静かに歩きたいな。']:['分かった。','……うん。'];}
 if(cursor.mode==='story-polished'&&r===3&&third&&root.OBD_EVENT0004_POLISH?.[t.id])selected=root.OBD_EVENT0004_POLISH[t.id][third-1];
 // The approved question about an unclear word must not imply an actual confession.
 if(cursor.mode==='story-polished'&&r===3&&t.id==='s20'&&third===1)selected=['ごめん、冗談のつもりだったんだ。','ふふっ、分かってるよ。びっくりしただけ。'];
 if(cursor.mode==='story-polished'&&r===3&&t.id==='s30'&&third===1)selected=['冗談で笑ってほしかったけど、嫌な言い方になったと思う。','……そっか。そういうつもりだったんだね。'];
 const stop=r===2&&choice===2&&['s17','s30','s40'].includes(t.id);
 return {...cursor,round:r+1,status:stop?'stopped':r===4?'completed':'active',history:[...cursor.history,{round:r+1,choice,player:selected[0],reply:selected[1],psychology:choice?selected[2]:null}]};
}
root.OBD_EVENT0004_DETAIL=Object.freeze({psychology,impressions,initialImpressions,strength,rank,impressionRanges,ending,dialogueStart,dialogueStep});
})(globalThis);
