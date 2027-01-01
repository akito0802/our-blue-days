/* Stage 3 draft engine. Isolated Node harness; no production hookup or approved-list substitution. */
'use strict';
const F=require('./event-0013-foundation.js');
const S2=require('./event-0013-stage2.cjs');
const R=require('./event-0013-stage2-reactions.json');
const T=require('./event-0013-stage2-topics.json');
const D=require('./event-0013-stage3-followups.json');
const revision22Lines={"R007":"こんにちは。いらっしゃいませ。","R017":"こんにちは。ご注文が決まりましたらお声掛けくださいね。","R037":"ありがとうございます。どうぞごゆっくり。","R041":"おすすめなら、飲み物に合わせて選ぶのも楽しいですよ。ご案内しますね！","R042":"苦みや甘さはどのくらいがお好みですか？ それに合わせてご提案しますね。","R043":"どんな味がお好きなのか、よかったら教えてください。","R046":"おすすめがいくつかあって迷いますね……お好みから一緒に絞りましょうか。","R047":"こちらがメニューです。気になる商品があればご説明しますね。","R051":"コーヒーって香りも味も奥が深いんです。豆の違いを知るのも楽しいですよ！","R052":"苦みが苦手でしたら、ミルク入りなど飲みやすいものから選べますよ。","R054":"コーヒーに興味を持ってくださって嬉しいです。","R064":"スイーツのお話、嬉しいです。気になるものはありますか？","R065":"お好みの甘さに合わせて、飲み物との組み合わせを考えましょう。","R066":"焼き菓子が好きで……つい自分の好みを話しすぎちゃいましたね。","R067":"スイーツの一覧はこちらです。材料などは必要に応じて確認しますね。","R071":"ありがとうございます！ この雰囲気を気に入っていただけて嬉しいです。","R072":"落ち着いて過ごせると聞けて、私も安心しました。","R073":"どんな内装がお好きなんですか？ 色合いや照明でしょうか。","R074":"お店に好意的な感想をくださって、ありがとうございます。","R076":"そこまで褒めてくださると、なんだか照れますね。","R077":"ありがとうございます。ゆっくりお過ごしください。","R083":"私は家庭料理が好きです。よかったら、得意な料理を教えてください。","R084":"料理の趣味に興味を持ってくださって嬉しいです。","R086":"得意と言うほどかは分かりませんけど……家庭料理を工夫するのは好きです。","R087":"普段は家庭料理やお菓子作りが好きです。","R090":"料理の話ならできますが、家での詳しい生活については今は控えますね。","R091":"料理をされたことがあるんですね。どんな経験だったのか聞くのが楽しみです。","R093":"よく作る料理や、印象に残った調理の経験はありますか？","R095":"材料を無駄にしない工夫や、味付けの工夫を話し合えたら楽しそうですね。","R099":"そうなんですね。料理のお話、ありがとうございます。","R101":"カフェ巡り、楽しいですよね。お店ごとに雰囲気が違うのも好きです。","R102":"カフェ巡りがお好きなら、共通の話題があって話しやすいですね。","R103":"どんな雰囲気のお店がお好きなんですか？","R105":"飲み物や照明、居心地のよさなど、お店ごとの魅力を話したいですね。","R106":"そんなに熱心に話されると、私までちょっと照れますね。","R107":"私もカフェに行くのは好きです。","R108":"そういう基準でお店を選ぶんですね。意外で面白いです。","R109":"カフェのお話、いいですね。続きは手が空いてからにしましょう。","R111":"食事を大切にする考え方、素敵ですね。","R112":"食べる人を思いやる考え方を聞くと、安心してお話しできます。","R113":"料理をする理由について、どんなことを大事にしていますか？","R116":"深いお話ですね……私も少し考えてみたいです。","R117":"食事については、違う考え方があってもいいと思います。","R118":"そういう視点もあるんですね。自分にはなかった考えです。","R119":"お話ありがとうございます。そろそろ業務に戻りますね。","R121":"アルバイトの話なら、私も少しお話しできますよ。","R125":"引き受けた仕事を丁寧にすることは大切ですよね。","R126":"仕事についてですか……何からお話ししたらいいでしょう。","R128":"そこまで具体的に仕事に関心があるんですね。","R129":"今は勤務中なので、担当していることだけ簡単にお伝えしますね。","R131":"責任を持って取り組んでいるところを見てくださって嬉しいです。","R132":"努力していることを理解してくださると、ほっとします。","R134":"仕事ぶりを評価してくださって、ありがとうございます。","R136":"そんなふうに直接褒められると、少し照れますね。","R138":"細かなところまで見ていらしたんですね。驚きました。","R140":"ありがとうございます。ただ、丁寧に接するのは私の仕事でもありますからね。","R141":"アルバイトの経験談を聞くのは楽しいです。どんなお仕事でしたか？","R143":"以前はどんな業務を担当されていたんですか？","R145":"経験したことを聞かせてください。共感できるところがあるかもしれませんね。","R146":"経験が多いと聞くと少し圧倒されますね。無理なく話せる範囲で大丈夫です。","R148":"違う職種を経験されたんですね。どんなところが違いましたか？","R149":"どんなお仕事だったんですか？ 短くなら伺えますよ。","R151":"協力しようとしてくださって嬉しいです。まず担当を確認しましょうね。","R152":"周りのことを気にかけてくださると安心します。作業は担当者に確認しますね。","R153":"どの範囲なら協力できるか、担当と権限を確認してからにしましょう。","R154":"助けようとしてくださる気持ち、ありがとうございます。","R155":"担当者として許可された作業があるか確認して、必要なら分担しましょう。","R156":"あっ、ありがとうございます。急なことなので、まず状況を確認しますね。","R157":"今の作業に手伝いが必要か、担当者と確認しておきますね。","R158":"自分から協力を申し出てくださるなんて。ありがとうございます、まず確認しますね。","R159":"今必要なことだけ、担当と権限を確認してからお伝えしますね。","R160":"お気持ちはありがたいですが、お客様は業務に入らずお席でお待ちくださいね。","R161":"（微笑んで）お気遣いありがとうございます。","R162":"無理に話さなくていいと言ってくださると、安心します。","R163":"周囲の様子をよく見ていらっしゃるんですね。何か気づいたことがありましたか？","R164":"優しく声をかけてくださってありがとうございます。","R165":"仕事の都合を分かってくださって助かります。手が空いたときにお話ししましょう。","R166":"心配してくださったんですね……少し照れますけど、ありがとうございます。","R167":"ありがとうございます。大丈夫ですので、どうぞごゆっくり。","R168":"忙しさまで気づいてくださったんですね。ありがとうございます。","R169":"お気遣いありがとうございます。それでは接客に戻りますね。","R170":"心配してくださる気持ちはありがたいですが、仕事は私たちに任せてくださいね。","R171":"優しいと言っていただけて嬉しいです。","R172":"自然な対応を受け入れてくださると、ほっとします。","R173":"どんなところを優しいと感じてくださったんですか？","R174":"そう言ってくださってありがとうございます。嬉しい言葉です。","R175":"相手の負担にならない気遣いを大事にしたいですね。","R176":"直接そう言われると、ちょっと照れちゃいますね。","R177":"ありがとうございます。接客として丁寧な対応を心掛けています。","R178":"あっ、そんなふうに言ってくださるなんて、少し驚きました。","R179":"ありがとうございます。では、仕事に戻りますね。","R180":"嬉しい言葉ですが、今は接客として受け取らせてくださいね。","R181":"最後まで聞いてくださると嬉しいです。","R182":"ゆっくり聞いてくださるので、安心して話せます。","R183":"私の話ばかりになりましたね。あなたはどう思いますか？","R184":"話に耳を傾けてくださってありがとうございます。","R185":"お互いの考えを大切にしながらお話しできるといいですね。","R186":"そんなに丁寧に聞いてくださると、ちょっと照れますね。","R187":"そうですね。では、もう少しこの話をしましょうか。","R188":"一つずつ丁寧に聞いてくださるなんて、驚きました。","R189":"必要なことだけお伝えして、仕事に戻りますね。","R190":"聞いてくださってありがとうございます。でも話したくないことは控えさせてくださいね。","R191":"（穏やかに微笑む）お気遣い、ありがとうございます。","R192":"業務を優先させてくださると安心します。","R193":"店内の状況にも気づいていらしたんですね。周りを見るのがお上手ですね。","R194":"待ってくださるお気持ちに感謝します。","R195":"今は業務を優先するという判断、ありがたいです。","R196":"気を遣わせてしまいましたね……ありがとうございます。","R197":"承知しました。それでは接客に戻りますね。","R198":"自分から配慮してくださるなんて、ありがとうございます。","R199":"助かります。では業務に戻りますね。","R200":"分かりました。ここでお話を終えましょうね。","R201":"（柔らかく微笑む）こんにちは。慌てなくて大丈夫ですよ。","R202":"無理に言葉にしなくても大丈夫ですよ。","R203":"ゆっくりでいいですよ。何か伝えたいことがありますか？","R204":"緊張しながらも挨拶してくださって、ありがとうございます。","R205":"急がなくていいですよ。ご自分のペースでどうぞ。","R206":"あっ、私も少し緊張しちゃいました。落ち着いてからで大丈夫です。","R207":"ご注文やご挨拶は、準備ができてからで大丈夫ですよ。","R208":"あれ……大丈夫ですか？ 言葉を急がなくていいですよ。","R209":"ご注文ならメニューから選べますよ。ゆっくりご覧ください。","R210":"無理に話さなくて大丈夫です。ここで会話を終えても構いませんよ。","R211":"ふふっ、注文を忘れる前にメニューをお渡ししますね。","R212":"穏やかな冗談だと、少し緊張がほぐれますね。","R213":"面白い言い方ですね。どんな注文を考えていたんですか？","R214":"ふふ、場の雰囲気が和らぎましたね。","R215":"じゃあ、忘れないうちにメニューをお渡ししますね。","R216":"あっ、冗談だったんですね。少し戸惑いました。","R217":"ふふ、そうなんですね。","R218":"予想していなかった言葉で、ちょっと驚きました。","R219":"（軽く微笑んで）それでは仕事に戻りますね。","R220":"冗談でも、相手が不快になる言い方は控えてくださいね。","R221":"また無理のない範囲でお話しできたらと思います。ただ、今は距離を保ってくださいね。","R222":"ありがとうございます。今は適切な距離で接していただけると安心します。","R224":"丁寧に伝えてくださってありがとうございます。今すぐ親しくなるのは控えたいです。","R225":"お互いのことは少しずつ知れたらいいですね。今は距離を保ちましょう。","R226":"急にそう言われると戸惑ってしまいます。少し距離を取ってくださいね。","R227":"今はお客様として、通常の接客に戻らせてください。","R228":"そんなに積極的に言われると思わなくて……今は距離を保ってくださいね。","R229":"勤務中ですから、ここでお話を区切らせてください。","R230":"申し訳ありませんが、これ以上の接近は望んでいません。","R231":"（笑顔で）ご挨拶ありがとうございます。お気をつけて。","R232":"自然に挨拶を交わせてよかったです。お気をつけて。","R233":"また来るかどうかはご自由ですからね。今日はありがとうございました。","R234":"ご挨拶してくださってありがとうございます。","R235":"お互いの時間を大切にしましょうね。それでは。","R236":"あっ、もうお帰りなんですね。ご挨拶ありがとうございます。","R237":"ありがとうございました。お気をつけて。","R238":"短いご挨拶だったんですね。お気をつけてお帰りください。","R239":"ご挨拶ありがとうございます。それでは業務に戻りますね。","R240":"ご挨拶だけで大丈夫です。引き止めませんので、お気をつけて。"};
const clamp=v=>Math.max(0,Math.min(100,v));
const num=(v,def=0)=>Number.isFinite(v)?clamp(v):def;
const metrics=T.psychology.map(p=>p.name);
const impressionSignals=[
'bright','polite','natural','approachable','calm','care','awareness','burden','kindness','time','honest','reliable','responsibility','promiseKept','consistent','workUnderstanding','cooperation','effort','judgment','teamwork','cookingInterest','cookingVerified','foodValues','lifeVerified','independent','cafeShared','foodCulture','valuesShared','differenceRespect','hobbyShared','listening','naturalTalk','goodQuestion','humor','safeTalk','friendInterest','curiosity','personalInterest','specialInterest','reunionInterest','unknownPerson','nervous','reserved','customerMeeting','lowEvidence','rushing','workDisruption','valuePressure','guard','distanceRequest'];
const impressionRules=R.impressions.map((x,i)=>({...x,signal:impressionSignals[i],min:i>=45?1:2}));
const profileKeys=['joy','safety','curiosity','gratitude','cooperation','shyness','neutral','surprise','busy','guard'];
const actionBase=[6,0,6,3,2,2,2,0,2,2,2,4,2,3,2,4,1,5,4,1,5,7,9,6];
const actionLines=[
'こんにちは。','こんにちは！','僕の名前は、{playerFull}です。よろしくお願いします。','接客してくださってありがとうございます。','おすすめのメニューを教えてください。','コーヒーについて聞いてもいいですか？','スイーツについて聞いてもいいですか？','落ち着く雰囲気のお店ですね。','得意な料理について聞いてもいいですか？','料理の経験について話してもいいですか？','カフェ巡りについて話したいな。','食事で大切にしていることについて話したいです。','アルバイトについて聞いてもいいですか？','丁寧に仕事をしているんですね。','アルバイト経験について話してもいいですか？','担当の範囲で何か協力できることはありますか？','忙しそうですね。無理に話さなくて大丈夫です。','優しい対応ですね。','（相手の話に耳を傾ける。）','今は仕事を優先してくださいね。','あの……こんにちは。','ちょっと緊張して、注文まで忘れそうです。','もう少し仲良くなりたいです。','こんにちは。それでは失礼します。'];
const openingSignals=[
['polite'],['bright','approachable'],['polite','natural'],['kindness'],['goodQuestion'],['goodQuestion'],['goodQuestion'],['curiosity'],['cookingInterest'],['cookingInterest'],['curiosity'],['foodValues'],['workUnderstanding'],['kindness'],[],['cooperation','workUnderstanding'],['care','awareness','burden','time'],['kindness'],['listening'],['time','judgment','workUnderstanding'],['nervous'],['humor'],['rushing'],['reserved']];
const categorySignals=[[],[],[],[],[],[],[],[],[],[]];
const categoryMetric=['喜び','安心感','質問への関心','感謝','共感','照れ','落ち着き','驚き','業務優先意識','警戒心'];
// Draft topic-specific psychological observation channels. A topic is not evidence of player skill or agreement.
const topicMetrics=[
'話題への興味','自己紹介への安心','人物理解','話しやすさ','緊張','落ち着き','時間尊重への安心','会話意欲','感謝','話題転換への安心',
'カフェへの関心','食材への好奇心','カフェへの関心','食材への好奇心','質問への関心','楽しさ','料理談義の満足','食材への好奇心','カフェへの関心','話題への興味',
'料理への関心','料理談義の満足','相互尊重','生活への共感','料理への関心','料理経験への興味','食材への好奇心','努力への共感','思いやりへの反応','食事への価値観',
'仕事への集中','質問への関心','責任感','新人への配慮','協力への意欲','業務への安心','混雑時の負担','責任感への評価','休息意欲','感謝',
'趣味の共有意欲','生活への共感','楽しさ','生活への共感','話題への興味','質問への関心','喜び','感情の安定','生活への共感','自立性の尊重',
'人物理解','質問への関心','努力への共感','努力への共感','協調への安心','親近感','趣味の共有意欲','自立性の尊重','休息意欲','話題への興味',
'誠実さへの評価','優しさへの反応','責任感への評価','約束への安心','価値観相違への理解','自立性の尊重','努力への共感','時間尊重への安心','感謝','協調への安心',
'緊張','疲労','自己開示意欲','安心感','心理回復','不安','嬉しさ','自己開示意欲','心理的距離','本人意思の尊重',
'友情度','信頼度','友情と恋愛の識別','本人意思の尊重','特別感','恋愛への慎重さ','照れ','相互尊重','距離尊重への安心','交流への期待',
'内面的理解','料理への関心','接客と好意の識別','勤務上の境界','趣味の共有意欲','相手への配慮','再会への期待','会話満足','会話終了への納得','交流への期待'];
// These channels index relevance only: actual state is updated by specific observations, not by every question.
function create(ctx={}){
 const s=S2.create(ctx);
 const abilities={};for(const k of ['cooking','work','social','life','study'])abilities[k]=Number.isFinite(ctx.abilities?.[k])?num(ctx.abilities[k]):null;
 return {...s,ctx:{...([5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(ctx.policy)?{policy:ctx.policy}:{}),...(ctx.policy===21&&ctx.dialogueRevision===22?{dialogueRevision:22}:{}),...(ctx.policy===21&&ctx.lifeRevision===24?{lifeRevision:24}:{}),...(ctx.policy===21&&ctx.detailRevision25===25?{detailRevision25:25}:{}),...(ctx.policy===21&&ctx.auditRevision26===26?{auditRevision26:26}:{}),playerName:typeof ctx.playerName==='string'?ctx.playerName.slice(0,100):null,abilities,authorized:ctx.authorized===true,workExperience:ctx.workExperience===true,personalInterest:ctx.personalInterest===true,profile:Object.fromEntries(profileKeys.map(k=>[k,num(ctx.profile?.[k])])),availableMinutes:Number.isInteger(ctx.availableMinutes)?Math.max(0,Math.min(180,ctx.availableMinutes)):null},signals:{},evidence:[],stage:'認識',groupOffset:0};
}
function observe(s,name,value,source){
 if(!metrics.includes(name)||!Number.isFinite(value)||!source)return false;
 s.psychology[name]=clamp(value);
 s.observations.push({name,value:s.psychology[name],source});
 return true;
}
function rel(s,name,delta,source){
 if(!F.change(s,name,delta))return false;
 if(metrics.includes(name))observe(s,name,s.relationship[name],source);
 return true;
}
function evidence(s,signal,source,amount=1){
 if(!impressionSignals.includes(signal)||typeof source!=='string'||!source||s.evidence.some(e=>e.signal===signal&&e.source===source))return false;
 s.evidence.push({signal,source,amount});s.signals[signal]=(s.signals[signal]||0)+amount;
 const rule=impressionRules.find(r=>r.signal===signal);
 if(rule&&s.signals[signal]>=rule.min&&!s.impressions.some(i=>i.id===rule.id))s.impressions.push({id:rule.id,name:rule.name,approval:rule.approval,source});
 return true;
}
// Explicit event evidence bridge for the future game adapter. These are developer-side
// event identifiers, not player text, personality declarations or unverified ability scores.
const verifiedKinds=[
'friendlyGreeting','politeGreeting','naturalExchange','approachableExchange','calmExchange','considerateAction','noticedOthers','respectedBurden','kindAction','respectedTime',
'honestAction','reliableAction','responsibleAction','keptPromise','consistentAction','understoodWork','authorizedHelp','observedEffort','soundJudgment','coordinatedTask',
'cookingQuestion','verifiedCooking','foodValueStatement','verifiedLifeSkill','independentAction','confirmedCafeCommonality','foodCultureExchange','confirmedValueCommonality','respectedDifference','confirmedHobbyCommonality',
'listened','naturalDialogue','appropriateQuestion','appropriateHumor','safeExchange','mutualFriendInterest','expressedCuriosity','mashiroPersonalInterest','mashiroSpecialInterest','mashiroReunionInterest',
'unknownIdentity','observedNervousness','reservedGreeting','customerEncounter','insufficientEvidence','rushedApproach','disruptedWork','imposedValues','observedGuard','explicitDistanceRequest'];
const verifiedMetrics=[
'喜び','自己紹介への安心','話しやすさ','親近感','落ち着き','思いやりへの反応','相手への配慮','負担への理解','優しさへの反応','時間尊重への安心',
'誠実さへの評価','信頼度','責任感への評価','約束への安心','感情の安定','業務への安心','業務上の信頼','努力への共感','業務優先意識','協調への安心',
'料理への関心','料理経験への興味','食事への価値観','生活への共感','自立性の尊重','カフェへの関心','食材への好奇心','価値観への共鳴','価値観相違への理解','共通の趣味への喜び',
'傾聴への安心','会話の相互性','質問への関心','楽しさ','安心感','友情度','主人公への興味','個人的な好意','特別感','再会への期待',
'未観測状態','緊張','心理的距離','接客と好意の識別','心理の確信度','過干渉への警戒','業務妨害への負担','不快感','警戒心','拒否意欲'];
function recordVerifiedEvent(s,event){
 if(s.phase==='ended'||!event||typeof event.id!=='string'||!event.id.trim()||s.evidence.some(e=>e.eventId===event.id))return false;
 const i=verifiedKinds.indexOf(event.kind);
 if(i<0||!Number.isFinite(event.value)||event.value<0||event.value>100)return false;
 if([16,19].includes(i)&&(s.role==='customer'||!s.working||!s.ctx.authorized))return false;
 if([35,37,38,39].includes(i)&&(s.working||s.ctx.personalInterest!==true||event.actor!=='mashiro'))return false;
 if([21,23].includes(i)&&event.demonstrated!==true)return false;
 if(i===13&&event.fulfilled!==true)return false;
 if([25,27,29].includes(i)&&event.mutual!==true)return false;
 if(i===43&&s.role!=='customer')return false;
 const source='verified:'+event.id;
 const metric=verifiedMetrics[i];
 s.evidence.push({eventId:event.id,kind:event.kind,source});
 evidence(s,impressionSignals[i],source,2);
 // Relationship fields retain the existing measured value unless an explicit
 // relationship transition has been computed. All other values are source-tagged.
 observe(s,metric,Object.hasOwn(s.relationship,metric)?s.relationship[metric]:event.value,source);
 return true;
}
function recordMeasuredPsychology(s,measurement){
 // Called only by trusted game simulation after it measures a named metric.
 // This does not generate observations for absent evidence or overwrite relationships.
 if(s.phase==='ended'||!measurement||typeof measurement.id!=='string'||!measurement.id.trim()||!metrics.includes(measurement.name)||!Number.isFinite(measurement.value)||measurement.value<0||measurement.value>100||s.evidence.some(e=>e.measurementId===measurement.id))return false;
 if(Object.hasOwn(s.relationship,measurement.name)&&s.relationship[measurement.name]!==measurement.value)return false;
 s.evidence.push({measurementId:measurement.id,source:'measured:'+measurement.id});
 return observe(s,measurement.name,measurement.value,'measured:'+measurement.id);
}
function psychologySnapshot(s){return T.psychology.map(p=>({...p,value:s.psychology[p.name],observed:s.psychology[p.name]!==null,source:s.observations.findLast(o=>o.name===p.name)?.source??null}));}
function majorImpressions(s){if([20,21].includes(s.ctx.policy))return [...s.impressions].sort((a,b)=>(b.strength||0)-(a.strength||0)||a.id.localeCompare(b.id)).slice(0,4);return [...s.impressions].sort((a,b)=>(s.signals[impressionRules.find(x=>x.id===b.id).signal]||0)-(s.signals[impressionRules.find(x=>x.id===a.id).signal]||0)||a.id.localeCompare(b.id)).slice(0,4)}
function canOpen(s,a){
 if(s.phase!=='opening'||!Number.isInteger(a)||a<1||a>24)return false;
 if(a===16&&(s.role==='customer'||!s.ctx.authorized||!s.working))return false;
 return true;
}
// Context-derived reaction scores for newly started encounters; no random or fabricated prior relationship.
function profileFromNPC(n,policy=5){
 const e=n?.emotions||{}, h=num(e.happiness,65), stress=num(e.stress,15), anger=num(e.anger,5), sadness=num(e.sadness,8), lonely=num(e.loneliness,15), energy=num(n?.energy,85);
 if([9,10,11,12,13,14,15,16,17,18,19,20,21].includes(policy))return {joy:h*.48,safety:(100-stress)*.42,curiosity:(h+energy)*.22+(100-anger)*.06,gratitude:(100-stress)*.38+h*.06,cooperation:energy*.42,shyness:stress*.38+sadness*.43,neutral:30+Math.max(0,60-energy)*.22,surprise:lonely*.46+stress*.18,busy:0,guard:Math.min(74,stress*.42+anger*.42)};
 if([7,8].includes(policy))return {joy:h*.48,safety:(100-stress)*.42,curiosity:(h+energy)*.22,gratitude:(100-stress)*.38,cooperation:energy*.42,shyness:stress*.38+sadness*.43,neutral:30+Math.max(0,60-energy)*.22,surprise:lonely*.46+stress*.18,busy:0,guard:Math.min(74,stress*.42+anger*.42)};
 if(policy===6)return {joy:h*.48,safety:(100-stress)*.42,curiosity:(h+energy)*.22,gratitude:(100-stress)*.38,cooperation:energy*.42,shyness:stress*.38+sadness*.37,neutral:30+Math.max(0,60-energy)*.22,surprise:lonely*.46+stress*.18,busy:0,guard:Math.min(74,stress*.42+anger*.42)};
 return {joy:h*.48,safety:(100-stress)*.42,curiosity:(h+energy)*.22,gratitude:(100-stress)*.38,cooperation:energy*.42,shyness:stress*.38+sadness*.12,neutral:30+Math.max(0,60-energy)*.22,surprise:lonely*.36+stress*.18,busy:0,guard:Math.min(74,stress*.42+anger*.42)};
}
function category(s,a){
 if(s.working&&s.crowded)return 8;
 const p=s.ctx.profile;
 if(p.guard>=80||s.relationship.警戒心>=70)return 9;
 const scores=profileKeys.map(k=>p[k]);
 if([5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(s.ctx.policy)){
  // Courtesy and demonstrated concern are separate from personal attraction.
  const affinities=[[1,6],[0,7],[1,5],[3,0],[2,6],[2,3],[2,0],[0,2],[2,4],[2,7],[2,0],[4,2],[2,6],[3,4],[2,7],[4,3],[3,1],[3,5],[1,4],[4,3],[5,1],[7,5],[9,9],[6,1]];
  // Strong pre-existing gratitude can outweigh the greeting/question affinity, but not a safety boundary.
  if([14,15,16,17,18,19,20,21].includes(s.ctx.policy)&&p.gratitude>=35){const dominant=[1,3,19].includes(a),near=[5,7,9,10,11,13,15].includes(a);if((dominant||near)&&p.gratitude>=Math.max(...scores.slice(0,8))-(dominant?0:2))scores[3]+=dominant?16:2;}
  const [primary,secondary]=affinities[a-1];const softer=[12,13,14,15,16,17,18,19,20,21].includes(s.ctx.policy)&&[4,5,6,13,16,17,20,24].includes(a);const selected=[13,14,15,16,17,18,19,20,21].includes(s.ctx.policy)?({"2":[4,6],"4":[4,4],"8":[4,0],"12":[6,0],"14":[4,6],"16":[8,4],"18":[4,6],"20":[8,4],"21":[16,0],"24":[12,0]})[a]:null;scores[primary]+=selected?selected[0]:softer?(a===17?8:12):16;scores[secondary]+=selected?selected[1]:softer?4:6;
  if(s.ctx.policy===21&&a===10&&s.ctx.abilities.cooking!==null&&s.ctx.abilities.cooking>0)scores[2]+=Math.min(10,s.ctx.abilities.cooking*.1);
  scores[8]=-1;if(a===23){if(![9,10,11,12,13,14,15,16,17,18,19,20,21].includes(s.ctx.policy))return 9;/* All such reactions still lead to boundary; exclude an invitation to deepen conversation. */if([15,16,17,18,19,20,21].includes(s.ctx.policy)&&p.curiosity>Math.max(...profileKeys.filter(k=>k!=='curiosity'&&k!=='busy').map(k=>p[k]),p.guard+8)){return 2;}scores[2]=-1; scores[9]=p.guard+8;}
  // Do not equate an ordinary greeting with unwanted intimacy just because stress is high.
  if(scores[9]>=Math.max(...scores.slice(0,9))&&p.guard<65)scores[9]=-1;
  return scores.indexOf(Math.max(...scores));
 }
 scores[8]=-1;
 scores[actionBase[a-1]]+=12;
 if(a===16&&s.ctx.abilities.work!==null)scores[4]+=s.ctx.abilities.work*.15;
 if([9,10,11,12,13,14].includes(a)&&s.ctx.abilities.cooking!==null)scores[2]+=s.ctx.abilities.cooking*.1;
 if(a===23&&Math.max(...scores)<40)return 9;
 return scores.indexOf(Math.max(...scores));
}
function finish(s,reason='voluntary'){
 if(s.phase==='ended')return false;
 s.phase='ended';s.status='ended';s.pending=null;s.stopReason=reason;
 if(reason==='voluntary'||reason==='greeting-only')observe(s,'会話終了への納得',60,'end:'+reason);
 if(s.turn<=2)evidence(s,'lowEvidence','end:'+reason,2);
 return true;
}
function checkTime(s){return s.ctx.availableMinutes!==null&&s.minutes>=s.ctx.availableMinutes}
function stage(s){
 const r=s.relationship;
 s.stage=r.信頼度>=50&&r.安心感>=60?'安心・信頼':r.友情度>=15?'親近感':r.主人公への興味>=20?'興味':'認識';
 // Initial encounter never establishes a romance or relationship merely from service.
}
function open(s,a){
 if(!canOpen(s,a))return false;
 const c=category(s,a),r=S2.getReaction(a,c);
 s.openingReaction=r.id;s.turn=1;s.status='draft-opened';
 const name=a===3&&s.ctx.playerName?'僕の名前は、'+s.ctx.playerName+'です。よろしくお願いします。':actionLines[a-1];
 const officialDraft=[19,20,21].includes(s.ctx.policy)?({"R004":"丁寧にご挨拶くださって、ありがとうございます。感じのいい方ですね。","R024":"自分から名乗ってくださって嬉しいです。私は橘真白です。よろしくお願いします。","R044":"おすすめを相談してくださって嬉しいです。どんな味がお好みですか？","R104":"カフェ巡りのお話ができて嬉しいです。お店ごとの違いって楽しいですよね。","R124":"働いている姿に関心を持ってくださって嬉しいです。仕事の話なら少しできますよ。","R223":"どうして、もう少し親しくなりたいと思ったんですか？ 今は少し距離を保ってくださいね。"})[r.id]:null;const revised=[20,21].includes(s.ctx.policy)?({"R001":"（柔らかく微笑んで）こんにちは。いらっしゃいませ。","R002":"丁寧にご挨拶くださると、こちらも安心します。こんにちは。","R003":"こんにちは。今日はどんなご用件でいらしたんですか？","R005":"（落ち着いた声で）こんにちは。どうぞごゆっくり。","R006":"あっ、そんなに改まって……こちらこそ、こんにちは。","R008":"まあ、そんなに丁寧にご挨拶くださるなんて。こんにちは。","R009":"こんにちは。すみません、先にこちらの注文を済ませますね。","R010":"こんにちは。こちらからご用件を伺いますね。","R011":"（明るく微笑んで）こんにちは！","R012":"明るく声をかけてくださると、こちらも話しやすいですね。","R013":"元気ですね。今日は何かいいことがあったんですか？","R014":"明るい挨拶だと、お店の雰囲気も明るくなりますね。","R015":"こんにちは！ こちらも元気にお迎えしますね。","R016":"わっ、元気ですね。ちょっとびっくりしました。","R018":"わっ、元気な声ですね！","R019":"こんにちは！ すみません、すぐ業務に戻りますね。","R020":"店内なので、少し声を落としていただけると助かります。","R021":"こんにちは！ 私は橘真白です。よろしくお願いします。","R022":"誠実に名乗ってくださって安心しました。橘真白です。","R023":"お名前を教えてくださってありがとう。学生さんですか？ 私は橘真白です。","R025":"今は接客中なので簡単に。橘真白です。","R026":"あ、えっと……橘真白です。初対面だと少し緊張しますね。","R027":"橘真白です。よろしくお願いします。","R028":"あっ、突然の自己紹介で驚きました。橘真白です。","R029":"橘真白です。すみません、仕事に戻りますね。","R030":"橘真白です。詳しい個人情報は今は控えますね。","R031":"（笑顔で）ありがとうございます。嬉しいです。","R032":"お役に立てたと分かって安心しました。","R033":"ありがとうございます。どんなところが良かったですか？","R034":"仕事への感謝の言葉、嬉しいです。ありがとうございます。","R035":"こちらこそ、丁寧に接してくださってありがとうございます。","R036":"えへへ、直接そう言われると少し照れますね。","R038":"あっ、わざわざお礼を伝えてくださるなんて。ありがとうございます。","R039":"ありがとうございます。では、業務に戻りますね。","R040":"ありがとうございます。接客としてお役に立てたなら嬉しいです。","R060":"分からない豆や焙煎の情報は、確認してからお伝えしますね。","R070":"アレルギーのことでしたら、材料を確認してからお答えしますね。"})[r.id]:null;const policy21Line=s.ctx.policy===21?({"R045":"お好みとご予算を伺って、その範囲でおすすめを考えますね。","R048":"珍しい味の組み合わせがお好きなんですね。どんな味をお探しですか？","R049":"人気の商品でしたら、メニューの印を付けたものからご覧くださいね。","R050":"申し訳ありません。特別扱いやお受けできない注文はご遠慮くださいね。","R053":"コーヒー豆や焙煎の違いも気になりますか？","R055":"香りや酸味の感じ方は人それぞれですから、好みを聞きながら選びたいですね。","R056":"専門的なことですね。少し考えさせてください。確認してお答えします。","R057":"豆や焙煎によって香りと苦みが変わるんですよ。","R058":"豆の違いにも関心がおありなんですか？ 詳しいこともお聞きしてみたいです。","R059":"手短に言うと、苦みが強いものと酸味が際立つものがありますよ。","R061":"（笑顔で）スイーツでしたら、お飲み物に合わせておすすめをご案内しますね。","R062":"苦手な食材があれば先に教えてください。材料を確認しますね。","R063":"甘さは控えめとしっかり甘いもの、どちらがお好みですか？","R068":"珍しい組み合わせですね。どんな味になるか気になります。","R069":"ご注文に必要な種類と在庫を確認しますね。","R075":"居心地のよさって大切ですよね。落ち着ける場所だと私も嬉しいです。","R078":"内装の細かなところにも目を留めてくださったんですね。","R079":"お褒めいただきありがとうございます。それでは注文の確認に戻りますね。","R080":"お店の雰囲気を気に入ってくださって嬉しいです。お店への評価と私個人への気持ちは別に考えたいですね。","R081":"料理の話は楽しいですね。普段は家で作りやすい料理を工夫するのが好きです。","R082":"料理の話なら落ち着いてお話しできそうです。","R085":"食べる人や材料に合わせて、作り方を工夫するのも楽しいですよね。","R088":"珍しい料理にも興味がおありなんですか？ どんな料理でしょう。","R089":"料理の詳しい話は、手が空いてからにしましょうね。","R092":"家で料理をすることにも関心があるんですね。無理なく続けられるといいですね。","R094":"料理を続けるための工夫や努力のお話、聞いてみたいです。","R096":"いろいろな技術のお話になりそうですね。私も分からないことは教えてください。","R097":"料理の経験に合わせて、無理なく話せる範囲で聞かせてくださいね。","R098":"どんな調理を経験したのか、ちょっと気になります。","R100":"技術を比べて競うより、お互いの工夫を尊重したいです。","R110":"普段どこに出かけるかなど、個人的な行動範囲は今は控えますね。","R114":"食べる人のことを考えるお話を聞けて嬉しいです。","R115":"食事の時間を大事にする考え方について、お互いに話せたらいいですね。","R120":"食事の考え方は人それぞれです。押しつけ合わないでいたいですね。","R122":"勤務の都合を理解してくださると、安心してお話しできます。","R123":"お仕事の経験について、差し支えない範囲で聞いてもいいですか？","R127":"接客ではご注文の確認やご案内、片付けなどを担当しています。","R130":"お店の内部情報や個人の勤務予定はお伝えできません。","R133":"仕事のどんなところに気づいてくださったんですか？","R135":"引き受けた担当を責任を持って終えることを大事にしたいですね。","R137":"ありがとうございます。担当として丁寧に進めたいと思っています。","R139":"（少し照れ笑いして）ありがとうございます。次の作業に戻りますね。","R142":"仕事で分からないことは、確認することが大事ですよね。","R144":"経験の中で努力したことについても、聞いてみたいです。","R147":"ご経験があってもなくても、このお店の担当は一緒に確認しましょうね。","R150":"経験のある仕事と初めての業務は別ですから、できることは確認していきましょう。"})[r.id]:null;const shownLine=(s.ctx.dialogueRevision===22?revision22Lines[r.id]:null)||policy21Line||revised||officialDraft||([15,16,17,18,19,20,21].includes(s.ctx.policy)&&r.id==='R223'?'何を話したいのかは気になりますが、今は少し距離を保ってくださいね。':r.line);s.history.push({speaker:'player',line:name,actionId:a},{speaker:'mashiro',line:shownLine,reactionId:r.id});
 if(a===3){s.knownName=true;s.knownHerName=([20,21].includes(s.ctx.policy)?shownLine:r.line).includes('橘真白');}
 if(s.role==='customer')evidence(s,'customerMeeting',r.id,2);
 for(const key of openingSignals[a-1])evidence(s,key,r.id,2);
 for(const key of categorySignals[c])evidence(s,key,r.id+':reaction',1);
 const metric=categoryMetric[c]; if(Object.hasOwn(s.relationship,metric))observe(s,metric,s.relationship[metric],r.id);else observe(s,metric,Math.max(10,s.ctx.profile[profileKeys[c]]),r.id);
 if(c!==9&&[1,3,4,17,19,20].includes(a)){rel(s,'信頼度',3,r.id);rel(s,'安心感',3,r.id);}
 if(a===16&&s.ctx.authorized&&c!==9){rel(s,'業務上の信頼',3,r.id);}
 if(a===24)return finish(s,'greeting-only');
 if(a===23||c===9&&!([20,21].includes(s.ctx.policy)&&[6,7].includes(a))){s.boundary=true;s.phase='boundary';s.history.push({speaker:'mashiro',line:'今はこれ以上距離を縮めないでくださいね。',source:r.id});rel(s,'警戒心',4,r.id);observe(s,'拒否意欲',60,r.id);return true;}
 if(checkTime(s))return finish(s,'time-limit');
 s.phase=s.working&&s.crowded?'paused':'conversation';stage(s);return true;
}
function allowed(s,t){
 if(!t||s.phase!=='conversation'||s.pending||s.turn>=100||s.used.includes(t.id)||checkTime(s))return false;
 if([16,17,18,19,20,21].includes(s.ctx.policy)&&s.ctx.availableMinutes!==null&&s.ctx.availableMinutes-s.minutes<2)return false; // leave time for the reply
 if(s.relationship.信頼度<t.trustMin)return false;
 if(s.working&&(s.crowded||t.personal))return false;
 if(t.id==='T094'&&s.role==='customer')return false;
 if(t.id==='T002'&&s.knownName)return false;
 return true;
}
const officialTopicExtensions=[{"id":"T101","officialId":"Q007-008","group":"基本・自己紹介","name":"お互いの性格","question":"普段、どんな性格だと周りの人に言われますか？","reply":"丁寧に接したいと思っていますけど、私も慌てることはありますよ。","followup":"あなたはどんなところが自分らしいと思いますか？","response":"性格は一度会っただけでは分からないですよね。","trustMin":0,"personal":false,"metric":"人物理解","approval":"official-topic-name-draft-dialogue"},{"id":"T102","officialId":"Q007-013","group":"飲み物・カフェ正式追加","name":"コーヒー豆と焙煎","question":"コーヒー豆や焙煎の違いって面白いですね。","reply":"豆や焙煎によって香りや苦みが変わるので、飲み比べるのも楽しいですね。","followup":"どんな香りがお好きですか？","response":"分からない豆の特徴は確認してからお話ししますね。","trustMin":0,"personal":false,"metric":"食材への好奇心","approval":"official-topic-name-draft-dialogue"},{"id":"T103","officialId":"Q007-020","group":"飲み物・カフェ正式追加","name":"理想のカフェ","question":"理想のカフェってどんなところですか？","reply":"忙しい日にも、無理なく落ち着ける場所だと嬉しいですね。","followup":"どんな空間で過ごすのが好きですか？","response":"居心地のよさも人によって違いますね。","trustMin":0,"personal":false,"metric":"カフェへの関心","approval":"official-topic-name-draft-dialogue"},{"id":"T104","officialId":"Q007-022","group":"料理正式追加","name":"主人公の料理経験","question":"僕の料理経験についてお話ししてもいいですか？","reply":"もちろん、経験が多くても少なくても、工夫してきたことを聞くのは好きです。","followup":"どんな料理を作ったことがありますか？","response":"話してくれてありがとう。実際に作った料理をいつか聞かせてくださいね。","trustMin":0,"personal":false,"metric":"料理経験への興味","approval":"official-topic-name-draft-dialogue"},{"id":"T105","officialId":"Q007-032","group":"仕事正式追加","name":"初めて働いたときの思い出","question":"初めて働いたときの思い出を聞いてもいいですか？","reply":"最初は担当を覚えるだけでも緊張しますよね。","followup":"仕事で最初に覚えたいことは何ですか？","response":"初めてのことは分からなくて当然です。確認しながら覚えたいですね。","trustMin":10,"personal":false,"metric":"新人への配慮","approval":"official-topic-name-draft-dialogue"},{"id":"T106","officialId":"Q007-044","group":"趣味・日常正式追加","name":"好きな映画や作品","question":"好きな映画や作品について話しませんか？","reply":"作品によって気持ちが変わることもありますよね。","followup":"どんな作品を楽しむことが多いですか？","response":"好みが違っても、作品の魅力を聞くのは楽しいですね。","trustMin":10,"personal":true,"metric":"趣味の共有意欲","approval":"official-topic-name-draft-dialogue"},{"id":"T107","officialId":"Q007-046","group":"趣味・日常正式追加","name":"お気に入りの服装","question":"お気に入りの服装はありますか？","reply":"自分が落ち着けて、その日の予定に合った服がいいと思います。","followup":"どんな服が着やすいですか？","response":"服装も、自分の好みと過ごしやすさを大事にしたいですね。","trustMin":10,"personal":true,"metric":"話題への興味","approval":"official-topic-name-draft-dialogue"},{"id":"T108","officialId":"Q007-070","group":"価値観正式追加","name":"人生で大切にしたいこと","question":"人生で大切にしたいことって何ですか？","reply":"周りへの思いやりも、自分の生活を大切にすることも忘れたくないですね。","followup":"あなたはどんな考え方を大切にしたいですか？","response":"お互いの考えを尊重しながら、少しずつ知り合えるといいですね。","trustMin":20,"personal":true,"metric":"価値観への共鳴","approval":"official-topic-name-draft-dialogue"},{"id":"T109","officialId":"Q007-076","group":"内面正式追加","name":"仕事で感じるプレッシャー","question":"仕事でプレッシャーを感じることはありますか？","reply":"混雑しているときは焦らず担当を確認したいです。","followup":"プレッシャーを感じたとき、どうしていますか？","response":"無理に打ち明けなくて大丈夫です。休めるときは休みたいですね。","trustMin":35,"personal":true,"metric":"負担への理解","approval":"official-topic-name-draft-dialogue"},{"id":"T110","officialId":"Q007-094","group":"未来正式追加","name":"自分のカフェを持つことへの関心","question":"いつか自分のカフェを持つことには関心がありますか？","reply":"自分のお店を持つには、料理だけでなく経営や責任も考えないといけませんね。","followup":"どんな店なら通いたくなりますか？","response":"今はまだ将来の可能性として考えるくらいでいいと思います。","trustMin":20,"personal":true,"metric":"カフェへの関心","approval":"official-topic-name-draft-dialogue"}];
const policy21Topics=[{"n":40,"id":"T111","question":"将来、仕事を選ぶとき何を大切にしたいですか？","reply":"自分の生活を守りながら、引き受けた仕事に責任を持てるといいですね。","followup":"どんな働き方を大事にしたいですか？","response":"働き方は人それぞれなので、少しずつ考えていきたいですね。","metric":"責任感への評価","officialId":"Q007-040","name":"将来の仕事に対する考え方","group":"将来・正式追加","trustMin":20,"personal":true,"approval":"official-topic-name-draft-dialogue"},{"n":95,"id":"T112","question":"これから身につけたい能力はありますか？","reply":"料理の工夫や、人に分かりやすく伝える力を少しずつ伸ばしたいです。","followup":"あなたはどんな力を伸ばしたいですか？","response":"できることを一つずつ増やせると嬉しいですね。","metric":"努力への共感","officialId":"Q007-095","name":"将来身につけたい能力","group":"将来・正式追加","trustMin":20,"personal":true,"approval":"official-topic-name-draft-dialogue"},{"n":97,"id":"T113","question":"未来の自分には、どんなことを期待していますか？","reply":"忙しいときにも、自分や周りを大切にできる人になっていたいです。","followup":"あなたはどんな自分になっていたいですか？","response":"焦らず、自分で選んだことを大切にしていけるといいですね。","metric":"生活への共感","officialId":"Q007-097","name":"未来の自分への期待","group":"将来・正式追加","trustMin":20,"personal":true,"approval":"official-topic-name-draft-dialogue"}];
const revision24Topics={"T028":{"name":"料理で失敗した経験","question":"料理で失敗した経験はありますか？","reply":"火加減を強くしすぎて、思ったより焦がしてしまったことがあります。","followup":"うまくいかなかったときは、どうやって次に生かしますか？","response":"一度に全部直そうとせず、火加減や時間を一つずつ確かめたいですね。"},"T040":{"name":"仕事で嬉しかったこと","question":"働いていて嬉しかったことはありますか？","reply":"お客様がゆっくり過ごせたと伝えてくださると、丁寧に仕事をしてよかったと思います。","followup":"あなたはどんなときに仕事のやりがいを感じますか？","response":"小さな仕事でも、誰かの役に立てると嬉しいですね。"},"T066":{"name":"自立することの大切さ","question":"自立することについて、どう考えていますか？","reply":"自分で選んで生活できるようになりたいです。でも必要な助けまで断りたくはありません。","followup":"自分でできるようになりたいことはありますか？","response":"自分で考えて決めることも、困ったときに助けを求めることも大切ですね。"},"T075":{"name":"失敗したときの気持ち","question":"失敗したときは、どんな気持ちになりますか？","reply":"また同じ失敗をしないか不安になることがあります。少し落ち着いてから原因を考えるようにしています。","followup":"あなたは失敗したあと、どう気持ちを整えますか？","response":"できなかったことだけで自分の価値を決めず、次の工夫を考えたいですね。"},"T078":{"name":"自分の弱さを見せられる相手","question":"どんな相手なら、自分の弱さを見せられると思いますか？","reply":"話を急かさず、打ち明けたことを大切にしてくれる人ですね。今はまだ話しにくいこともあります。","followup":"無理に話さずにいられる関係を、どう思いますか？","response":"話すかどうかは自分で決められると安心します。"}};
const detail25Topics={"T030":{"name":"食事を大切にする理由","question":"食事を大切にしているのは、どうしてですか？","reply":"体を支えるだけでなく、季節の食材や家ごとの食べ方を楽しめる時間だからです。","followup":"あなたは食事の時間で何を大切にしていますか？","response":"それぞれの家庭や地域の食べ方を知るのも楽しいですね。"},"T038":{"name":"仕事への責任感","question":"仕事への責任感について、どう考えていますか？","reply":"担当した仕事を丁寧に終えることと、できないことを正直に伝えることを大切にしています。","followup":"引き受ける前に何を確認しますか？","response":"担当や時間を確かめて、無理のない範囲で責任を持ちたいですね。"},"T072":{"name":"疲れたときの過ごし方","question":"疲れたときはどんなふうに過ごしますか？","reply":"静かな場所で温かい飲み物を飲んだり、早めに休んだりします。","followup":"あなたは疲れたとき、どうやって休みますか？","response":"休む時間を自分で選べると、気持ちも少し落ち着きますよね。"},"T109":{"reply":"混雑すると、注文を間違えないか緊張することがあります。焦ったときほど担当を確かめたいです。","response":"忙しいときは会話を切り上げてもらえると、落ち着いて仕事に集中できます。"}};
const audit26Topics={"T067":{"name":"努力することの意味","question":"努力することには、どんな意味があると思いますか？","reply":"結果だけでなく、前よりできることが増えたと気づけるのも大切だと思います。","followup":"頑張ったことで自分を認められた経験はありますか？","response":"休むことも含めて、自分の歩みを大切にしたいですね。"},"T073":{"name":"悩みとの向き合い方","question":"悩みがあるとき、どう向き合っていますか？","reply":"考え続けて気持ちが疲れることもあるので、一度離れて休むことがあります。","followup":"話を聞いてほしいときと、一人で考えたいときはありますか？","response":"話すことも休むことも、自分で選べるといいですね。"}};
function activeTopics(s){const topics=s.ctx.policy===21?[...T.topics,...officialTopicExtensions,...policy21Topics]:s.ctx.policy===20?[...T.topics,...officialTopicExtensions]:T.topics;const revised=s.ctx.lifeRevision===24?topics.map(t=>revision24Topics[t.id]?{...t,...revision24Topics[t.id]}:t):topics;const detailed=s.ctx.detailRevision25===25?revised.map(t=>detail25Topics[t.id]?{...t,...detail25Topics[t.id]}:t):revised;return s.ctx.auditRevision26===26?detailed.map(t=>audit26Topics[t.id]?{...t,...audit26Topics[t.id]}:t):detailed;}
function choices(s,group=null){
 const all=activeTopics(s).filter(t=>allowed(s,t)&&(!group||t.group===group));
 return all.slice(0,10);
}
function groups(s){return [...new Set(activeTopics(s).filter(t=>allowed(s,t)).map(t=>t.group))]}
function tick(s){s.turn++;s.minutes++;if(s.turn>=100)return finish(s,'turn-limit');if(checkTime(s))return finish(s,'time-limit');return false}
function talk(s,id){
 const t=activeTopics(s).find(x=>x.id===id);
 if(!allowed(s,t))return false;
 s.used.push(id);s.pending=id;
 const question=['T001','T002','T003'].includes(id)?({T001:'来店した目的について話してもいいですか？',T002:'お互いの呼び方について話しませんか？',T003:'学校の話をしてもいいですか？'}[id]):t.question;
 s.history.push({speaker:'player',line:question,topicId:id},{speaker:'mashiro',line:t.reply+' '+t.followup,topicId:id});
 observe(s,'話題への興味',Math.min(100,10+s.used.length),id);
 // Topic channels are relevance metadata, not scores inferred from the player's questions.
 s.evidence.push({signal:'topic-relevance',source:id,metric:t.metric||topicMetrics[Number(id.slice(1))-1]});
 tick(s);return true;
}
function respond(s,op){
 if(s.phase!=='conversation'||!s.pending||!op||!['answer','listen','skip','respect','pressure'].includes(op.kind)||checkTime(s))return false;
 const id=s.pending;
 if(op.kind==='answer'&&(typeof op.line!=='string'||!op.line.trim()||op.line.length>400))return false;
 const idx=Number(id.slice(1))-1;
 const t=activeTopics(s).find(x=>x.id===id);if(!t)return false;const followup=D.responses[idx]?.reply||t.response||t.reply;
 let line,reply;
 if(op.kind==='answer'){line=op.line.trim();reply=followup; /* Unclassified free text never awards personality or affection points. */}
 if(op.kind==='listen'){line='（相手の話を丁寧に聞く。）';reply='最後まで聞いてくださってありがとう。'+followup;evidence(s,'listening',id,1);rel(s,'信頼度',2,id);observe(s,'傾聴への安心',s.relationship.信頼度,id);}
 if(op.kind==='respect'){line='話せる範囲で大丈夫ですよ。';reply='気遣ってくださってありがとうございます。'+followup;evidence(s,'care',id,1);evidence(s,'differenceRespect',id,1);rel(s,'信頼度',3,id);rel(s,'安心感',2,id);rel(s,'警戒心',-1,id);observe(s,'相互尊重',s.relationship.安心感,id);}
 if(op.kind==='skip'){line='この話題はここまでにしよう。';reply='はい、無理に続けなくて大丈夫ですよ。';}
 if([5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(s.ctx.policy)&&['listen','respect'].includes(op.kind)){
  const contextual={T001:'来店の理由は無理に聞きません。ごゆっくりどうぞ。',T002:'呼び方は、お互いに分かってから決めましょう。',T007:'ありがとうございます。仕事の様子を見ながらお話ししますね。',T008:'お決まりになったらお声掛けください。',T031:'経験があるかどうかにかかわらず、店の決まりは確認したいですね。',T035:'担当の確認が先ですね。協力していただく場合も、店のルールに沿いましょう。',T064:'約束が守れなくなったら、早めに伝え合えるといいですね。',T072:'休息は大切ですよね。無理に話を続けなくても大丈夫です。',T079:'今のように、お互いが話しやすい距離を大事にしたいですね。',T083:'友情も恋愛も、本人同士の気持ちを確かめることが大切ですね。',T093:'ご来店はいつでも歓迎です。個人的な約束とは別に考えましょうね。',T097:'また自然に会えたときに、無理のない範囲でお話ししましょう。'};
  if(contextual[id])reply=contextual[id];
  if([6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(s.ctx.policy)){const additional={"T003":"学校の話も、話せる範囲で少しずつ聞かせてくださいね。","T004":"ありがとうございます。手が空いている間なら、ゆっくりお話しできますよ。","T005":"初めて会ったばかりですし、緊張しなくて大丈夫ですよ。","T006":"落ち着いて過ごせる席だといいですね。","T009":"丁寧に声をかけてくださって、こちらこそありがとうございます。","T010":"料理や飲み物なら、私も気楽に話せそうです。","T011":"苦手なものがあれば、注文前に遠慮なく教えてくださいね。","T012":"コーヒーは香りと苦みのバランスで印象が変わりますね。","T013":"紅茶なら香りの違いも楽しめます。好みは人それぞれですね。","T014":"ミルクで口当たりが変わるので、気分に合わせて選ぶといいですよ。","T015":"甘さは無理に合わせず、自分がおいしいと感じる程度でいいと思います。","T016":"焼き菓子も冷たいデザートも、飲み物との組み合わせが楽しいですよね。","T017":"味の強さを合わせたり、あえて違う風味にしたりするのも面白いですね。","T018":"手になじむ器だと、飲む時間まで少し心地よくなりますね。","T019":"お店ごとの工夫を見つけると、カフェ巡りがもっと楽しくなります。","T020":"温かい飲み物か冷たい飲み物か、体調や気分で選んでくださいね。","T021":"料理は作る過程も楽しいんです。得意かどうかは気にしなくていいですよ。","T022":"おいしかったものを思い出すだけでも、次の献立の参考になりますね。","T023":"苦手なものは無理に食べなくて大丈夫です。","T024":"普段の食事なら、身近な材料で無理なく作れるのがいいですね。","T025":"お菓子作りは分量や温度を確かめると、失敗も次に生かせますね。","T026":"経験の長さより、楽しみながら少しずつ覚えることも大切ですね。","T027":"鮮度と使い切れる量を考えると、食材を大切にできますね。","T028":"うまくいかなかった理由を一つずつ考えると、次に試しやすいですね。","T029":"誰かに作るなら、その人の好みや食べられないものを先に聞きたいです。","T030":"おいしさも大事ですけど、無理なく食べられることも大切ですよね。","T032":"働き始める理由は人それぞれですし、無理に決めなくてもいいと思います。","T033":"丁寧さと相手の様子を見ることを忘れないようにしたいです。","T034":"分からないことを確認するのは恥ずかしいことではないですよ。","T036":"片付けは次に使う人のことも考えて、担当に沿って進めたいですね。","T037":"混んでいるときは注文と安全を優先して、会話は後でも大丈夫です。","T038":"引き受ける前にできることを確かめるのも責任だと思います。","T039":"休憩は決められた時間に取るようにしたいですね。","T040":"手伝ってもらったら、きちんとお礼を伝えたいです。","T041":"休日の過ごし方は無理に合わせなくても、それぞれ楽しめるといいですね。","T042":"朝の準備は余裕があると気持ちも落ち着きますよね。","T043":"散歩は自分のペースで歩けるところがいいですね。","T044":"必要なものを選んで長く使えると嬉しいです。","T045":"曲の好みは人それぞれですよね。落ち着く音楽があるといいですね。","T046":"本を読む時間って、自分のペースで楽しめるのがいいですよね。","T047":"季節ごとの食べ物や景色を楽しめると、日常も少し変わりますね。","T048":"生活のリズムは、自分に無理のない形で続けたいです。","T049":"家事は一度に全部やろうとせず、できるところからでいいですよね。","T050":"一人で過ごす時間も、誰かと過ごす時間も大切にしたいです。"};if(additional[id])reply=additional[id];}
  if([7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(s.ctx.policy)){const remaining={"T051":"学校では勉強も休み時間もありますし、無理なく過ごせるといいですね。","T052":"好きな科目は、興味を持てたところから学ぶのも楽しそうですね。","T053":"苦手な科目は分かるところを一つずつ増やせたら十分だと思います。","T054":"集中できる時間に合わせて、休む時間も取れるといいですね。","T055":"行事では、得意なことを生かしながら協力できると嬉しいですよね。","T056":"友人とは無理に話を合わせず、気楽に過ごせる時間も大事だと思います。","T057":"部活動は自分で選んだことに取り組めるのがいいですね。","T058":"学校と仕事を両立するなら、予定と休息の両方を確かめたいです。","T059":"試験前も睡眠は削りすぎず、自分に合った勉強法を探したいですね。","T060":"将来学びたいことは、今から少しずつ探しても遅くないと思います。","T061":"できることを正直に伝える人なら、少しずつ信頼できそうですね。","T062":"相手が望むことを聞いてから手を差し伸べるのも、優しさだと思います。","T063":"責任を持つことと、一人で抱え込むことは別ですよね。","T065":"違う意見を聞いても、すぐに同じ考えにする必要はありませんよね。","T066":"自分で決めることも、必要なときに助けを求めることも大切ですね。","T067":"頑張るだけでなく、休んで方法を変えることも努力だと思います。","T068":"相手の都合も聞いてから予定を決められると安心しますね。","T069":"小さなことでも、ありがとうと言葉にできるといいですね。","T070":"協力するときは、自分の意見だけでなく相手の話も聞きたいです。","T071":"緊張したら急いで話さなくても大丈夫ですよ。","T073":"悩みを話すかどうかは、自分で決めていいと思います。","T074":"お互いが安心して話せるよう、急がずにいきたいですね。","T075":"失敗しても、自分を責め続けずに次の工夫を考えたいです。","T076":"不安なことは、言葉にできるときだけ話してくださいね。","T077":"小さな嬉しいことも覚えていられると、毎日が少し温かくなりますね。","T078":"個人的な話は、話したくなったときだけでいいですよ。","T080":"嫌なことを伝えても大丈夫な関係を大切にしたいです。","T081":"友人としても、自然に話せる関係を少しずつ築けるといいですね。","T082":"信頼は言葉だけでなく、日々の行動で少しずつ育つものだと思います。","T084":"好意は相手がどう感じるかも大事ですし、急がなくていいですよね。","T085":"特別な存在かどうかは、一度会っただけで決めなくてもいいと思います。","T086":"お互いの気持ちを知ってから、恋愛を考えたいですね。","T087":"褒め言葉には、無理に気の利いた返事をしなくてもいいですよね。","T088":"親しくなっても、自分の時間と相手の生活を大切にしたいです。","T089":"断られたら、その意思を受け止めるのが大切だと思います。","T090":"仲良くなる速度は人それぞれですし、焦らず知り合いたいです。","T091":"将来のことは、興味を持ったことから少しずつ考えていけるといいですね。","T092":"料理の話は、また自然に会えたときに続けられるといいですね。","T094":"同じ勤務になったら、まず担当と店の決まりを確認しましょうね。","T095":"共通の趣味が見つかったら、無理のない時間に話せるといいですね。","T096":"学校や仕事の予定を確認して、無理のない日程を選びたいです。","T098":"今日知ったことを、次の会話に生かせるといいですね。","T099":"今日はありがとうございました。どうぞお気をつけて。","T100":"引き止めず、お互い気持ちよく別れられるといいですね。"};if(remaining[id])reply=remaining[id];}
 }
 if(s.ctx.lifeRevision===24&&revision24Topics[id]&&['listen','respect','answer'].includes(op.kind))reply=revision24Topics[id].response;
 if(s.ctx.detailRevision25===25&&detail25Topics[id]&&['listen','respect','answer'].includes(op.kind))reply=detail25Topics[id].response;
 if(s.ctx.auditRevision26===26&&audit26Topics[id]&&['listen','respect','answer'].includes(op.kind))reply=audit26Topics[id].response;
 if(op.kind==='pressure'){line='答えたくなくても答えてほしい。';reply='ごめんなさい。答えたくないことは聞かないでください。';evidence(s,'guard',id,2);evidence(s,'valuePressure',id,2);rel(s,'警戒心',8,id);rel(s,'信頼度',-4,id);s.boundary=true;}
 s.pending=null;s.history.push({speaker:'player',line,topicId:id},{speaker:'mashiro',line:reply,topicId:id});
 if(op.kind==='answer'||op.kind==='listen'||op.kind==='respect'){
   if(!s.working&&s.relationship.信頼度>=20&&op.kind==='respect')rel(s,'友情度',1,id);
 }
 if([16,17,18,19,20,21].includes(s.ctx.policy)&&op.kind==='pressure'){s.turn++;s.minutes++;s.phase='boundary';}else if(!tick(s)&&op.kind==='pressure')s.phase='boundary';
 stage(s);return true;
}
function updateWork(s,ctx){
 if(s.phase==='ended'||!ctx||typeof ctx.working!=='boolean'||typeof ctx.crowded!=='boolean')return false;
 s.working=ctx.working;s.crowded=ctx.crowded;
 if(Number.isInteger(ctx.availableMinutes))s.ctx.availableMinutes=s.minutes+Math.max(0,ctx.availableMinutes);
 if(checkTime(s))return finish(s,'time-limit');
 if(s.phase==='conversation'&&s.working&&(s.crowded||activeTopics(s).find(t=>t.id===s.pending)?.personal)){s.phase='paused';if(s.crowded)observe(s,'混雑時の負担',60,'work:'+s.turn)}
 return true;
}
function resume(s,ctx){
 if(s.phase!=='paused'||ctx?.willing!==true||ctx.crowded!==false||ctx.timeAvailable!==true)return false;
 if(!updateWork(s,{working:ctx.working!==false,crowded:false,availableMinutes:ctx.availableMinutes}))return false;
 if(s.phase==='ended'||(s.working&&activeTopics(s).find(t=>t.id===s.pending)?.personal))return false;
 s.phase='conversation';return true;
}
function boundary(s,respect){
 if(s.phase!=='boundary'||typeof respect!=='boolean')return false;
 if(respect){s.history.push({speaker:'player',line:'ごめんなさい。これ以上は聞きません。'});observe(s,'距離尊重への安心',50,'boundary-respected');return finish(s,'boundary-respected')}
 s.ignoredRefusal=true;rel(s,'警戒心',15,'boundary-ignored');s.history.push({speaker:'mashiro',line:'これ以上はお話しできません。'});return finish(s,'boundary-ignored')
}
module.exports={create,canOpen,category,profileFromNPC,open,choices,groups,talk,respond,updateWork,resume,boundary,finish,majorImpressions,psychologySnapshot,recordVerifiedEvent,recordMeasuredPsychology,verifiedKinds,verifiedMetrics,impressionRules,topicMetrics,metrics};
