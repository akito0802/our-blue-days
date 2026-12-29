/* EVENT 0011: approved first encounter; development-stage isolated engine. */
(function(root){root.OBDEvent11=(function event11(){
'use strict';
const TITLE='光彩のアラベスク',PERSON='iroha',PLACE='artroom',MAX=100,CAP=40;
const OPEN=[
['丁寧に挨拶する','こんにちは。お邪魔してもいいですか？','こんにちは。どうぞ、絵を見ているところなの。'],
['明るく声を掛ける','こんにちは！ 綺麗な絵ですね。','こんにちは。元気な声だね。'],
['自己紹介する','僕は一年の{playerName}です。','私は七瀬彩葉。二年生だよ。よろしくね。'],
['静かに会釈する','（静かに会釈する。）','（彩葉は小さく会釈を返した。）'],
['未完成の絵を褒める','まだ途中なのに、すごく綺麗です。','ふふっ、ありがとう。まだ色を探しているところなの。'],
['絵の題材について尋ねる','これはどんな風景なんですか？','春の放課後の景色だよ。'],
['絵に込めた意味を尋ねる','どんな気持ちを込めているんですか？','いつもの景色が少し特別に見えた瞬間を描きたいの。'],
['黙って作品を鑑賞する','（少し離れて絵を眺める。）','ゆっくり見ていいよ。'],
['色彩の美しさを褒める','色の重なりが綺麗ですね。','ありがとう。薄い色を何度も重ねたんだ。'],
['配色について意見を伝える','少し青を入れても面白そうですね。','青かぁ。夕日の温かさが引き立つかもしれないね。'],
['絵画の技法について尋ねる','この光はどうやって表現するんですか？','白い紙を残したり、薄い色を重ねたりするんだよ。'],
['自分の芸術的な感性を語る','僕には音楽が聞こえるような景色に感じます。','音楽が聞こえる絵……面白い感じ方だね。'],
['画材の整理を手伝う','この筆、片付けてもいいですか？','ありがとう。乾いた筆だけ、そこのケースにお願いできる？'],
['作品の構想を一緒に考える','この絵の続きを少し考えてみてもいいですか？','うん。どんな景色が浮かぶのかな。'],
['スケッチのモデルを申し出る','もし必要なら、モデルになりますよ。','ありがとう。今は風景を描いているけど、気持ちは嬉しいな。'],
['自分も絵を描いてみる','僕も少し描いてみたいです。','空いている紙があるよ。自由に描いてみてね。'],
['絵から感じた感情を伝える','温かいのに、少し寂しい気持ちもします。','……そう感じたんだ。私が大切にしたいのも、その両方なんだよ。'],
['彩葉が絵を描く理由を尋ねる','先輩はどうして絵を描くんですか？','言葉にできないものを、色なら残せる気がするからかな。'],
['好きな風景について話す','僕は夕暮れの街の景色が好きです。','同じ場所でも、夕方は全然違う表情になるよね。'],
['音楽と絵画の共通点を語る','音楽にも絵にも、光や影のような変化がありますよね。','うん。響きと色の重なりって、似ているのかもしれないね。'],
['緊張して言葉に詰まる','あの、その……。','大丈夫。ゆっくりでいいよ。'],
['芸術には詳しくないと伝える','僕、絵にはあまり詳しくなくて。','難しく考えなくていいよ。感じたことを大切にしてね。'],
['率直に作品を批評する','僕なら構図を少し変えると思います。','そうなんだね。私は今の構図も大切にしたいな。'],
['邪魔をしないよう立ち去る','（制作の邪魔をしないよう、その場を離れる。）','（彩葉は静かに筆を動かし続けた。）']
];
const GROUPS=['基本交流・自己紹介','絵画・作品鑑賞','色彩・芸術的感性','音楽と美術','創作活動・共同制作','趣味・日常生活','学校・人間関係','心理・感情・価値観','恋愛・親密な関係','将来・夢・再会'];
const CUT=Array.from({length:11},(_,i)=>i*10);
const topicText=[
`名前と呼び方|私は七瀬彩葉。君はなんて呼ばれたい？
学年とクラス|私は二年生だよ。入学したばかりなのかな？
主人公の第一印象|まだ知らないことばかりだけど、落ち着いて話せるね。
彩葉の自己紹介|七瀬彩葉。美術部で絵を描いているよ。
美術室を訪れた理由|ここに来たのは絵に興味があったから？
入学後の学校生活|新しい場所って、慣れるまで少し時間がかかるよね。
先輩と後輩の関係|学年が違っても、お互い自然に話せたらいいな。
お互いの性格|私は考え始めると時間を忘れちゃうことがあるの。
放課後の過ごし方|放課後はよくここで絵を描いているよ。
会話のきっかけ|絵を見て立ち止まってくれたのが嬉しかったな。`,
`制作中の絵|夕暮れの色がなかなか決まらなくてね。
作品の題材|春の学校の窓から見える景色を描いているの。
絵に込めた意味|いつもの風景が特別に思える瞬間を残したいんだ。
好きな画家|光の表現が印象的な作品を見るのが好きだよ。
好きな絵画作品|見るたびに違う感情が湧く作品に惹かれるかな。
油絵と水彩画|油絵は重ねる楽しさ、水彩は滲む色が魅力だね。
デッサン|輪郭だけじゃなくて、明るさの違いも観察するんだ。
抽象画|形がないからこそ自由に感じられることがあるよ。
風景画|同じ場所でも、季節や時刻で別の絵になるの。
人物画|表情だけじゃなく、その人らしい姿勢も描けたらいいな。`,
`好きな色|今日は柔らかなテラコッタ色が気になるな。
色と感情の関係|同じ青でも、安心したり寂しくなったりするよね。
夕焼けの色彩|橙色だけじゃなく、紫や薄い青も混ざっているんだよ。
光と影の表現|影があるから、光の温かさも伝わる気がするの。
暖色と寒色|温度を感じる色の組み合わせって面白いね。
季節ごとの色|春は淡い色、秋は深い色が目に留まりやすいな。
色彩の組み合わせ|隣に置く色によって、同じ色も違って見えるよ。
心象風景|実際の景色と心に浮かぶ景色は同じとは限らないよね。
見る人による解釈の違い|違う感想も、その絵の魅力の一つだと思う。
美しさの定義|整っているものだけが綺麗とは限らないと思うな。`,
`主人公の音楽経験|どんな音楽を経験してきたのか、聞いてもいい？
ピアノの演奏|音が消えていく余韻って、絵の余白に似ているね。
好きな作曲家|作曲家ごとに色のような個性がある気がするな。
クラシック音楽|旋律が重なっていくところを聴くのが好き。
絵を描くときに聴く音楽|静かな曲を聴くと筆の動きもゆっくりになるんだ。
音から感じる色|高い音に透明な色を感じることがあるよ。
絵画から感じる旋律|絵の中の視線の流れも旋律みたいだね。
音楽と感情表現|言葉にしにくい気持ちも音なら伝わるのかな。
演奏から着想を得る絵画|演奏の強弱から構図を考えるのも面白そう。
音楽と美術の共同作品|二つの表現が一つになったら、どんな作品になるんだろう。`,
`絵を描き始めた理由|小さな頃から、見た景色を紙に残すのが好きだったよ。
制作時のこだわり|最初に感じた気持ちを忘れないようにしているの。
画材への愛着|使い慣れた筆は、手の動きが自然になるんだ。
スケッチのモデル|形だけじゃなく、その人らしさも描けたら素敵だね。
共同制作の構想|違う得意分野が重なる作品には可能性を感じるな。
作品のタイトル|描き終えてから名前が浮かぶこともあるよ。
創作の行き詰まり|色を決められない時は、一度絵から離れてみるの。
芸術的な失敗と成長|失敗した色から新しい表現が見つかることもあるよ。
文化祭での展示|展示の並べ方でも作品の印象は変わるね。
将来の共同創作|いつか色んな分野の人と作品を作れたら素敵だな。`,
`写真撮影|写真だと一瞬の光をそのまま残せるのがいいね。
美術館巡り|一つの作品の前でゆっくり立ち止まる時間が好き。
好きな風景|人の少ない夕方の街並みが落ち着くかな。
読書|文章から浮かぶ風景を想像するのが楽しいよ。
映画鑑賞|画面の色や構図に思わず見入っちゃうことがあるの。
休日の過ごし方|散歩しながら気になる景色を探したりするよ。
好きな食べ物|温かいお茶と甘い焼き菓子があると嬉しいな。
好きな季節|春は少しずつ色が増えていくところが好き。
街歩き|小さな路地にも面白い光が見つかることがあるよ。
落ち着ける場所|窓から空が見える静かな場所が好きだな。`,
`美術部の活動|それぞれが自分の作品に取り組む時間が多いんだ。
部活動を選んだ理由|絵を描き続けられる場所が欲しかったの。
得意な教科|やっぱり美術が楽しいね。
苦手な教科|急いで答えを出す問題は少し苦手かな。
友人関係|気を遣いすぎず話せる友達って大切だよね。
学校行事|みんなで準備する時間にも面白い発見があるよ。
授業中の過ごし方|ノートの端に小さな絵を描きたくなる時があるの。
先輩としての気持ち|困った時に少し役に立てる先輩でいたいな。
学校内のお気に入りの場所|光がよく入るこの美術室が気に入っているよ。
高校生活の目標|自分らしい作品を少しずつ増やしたいな。`,
`大切にしている価値観|感じ方が違っても、お互いに尊重できることかな。
自分らしさ|誰かの正解に合わせすぎないでいたいの。
他人からの評価|感想は大切だけど、最後は自分で決めたいな。
孤独と一人の時間|一人の時間があると、気持ちが整理できるよ。
感情を表現する方法|話すより、描く方が伝えやすいこともあるの。
喜びを感じる瞬間|思い描いた色が偶然できた時は嬉しいな。
悩みとの向き合い方|今は話せることだけ、少しずつ話したいな。
努力と才能|才能も大切だけど、観察を続けることが大事だと思う。
他者との違いを認めること|違う感性に触れるのは、新しい色を知るみたいだね。
心から信頼できる人|無理に答えを求めず待ってくれる人は安心できるな。`,
`魅力を感じる性格|自分と相手の両方を大切にできる人って素敵だね。
理想的な人間関係|お互いの時間や考え方を尊重できたらいいな。
一緒にいて落ち着く人|話さなくても気まずくならない人は心地いいよね。
恋愛に対する考え方|急いで答えを決めなくてもいいと思っているよ。
好きな人との距離感|近づく時も、一人でいたい時も大事にしたいな。
芸術的感性への共感|同じ感想でなくても、分かろうとしてくれると嬉しいよ。
お互いの趣味の尊重|違う趣味を持っていることも魅力だと思う。
特別な思い出|何でもない景色が忘れられなくなることってあるよね。
また会いたいという気持ち|楽しかった会話は、あとから思い出すことがあるね。
少しずつ縮まる心の距離|時間をかけて知っていく関係も素敵だと思うな。`,
`将来の夢|これからも自分の感じたことを絵にできたらいいな。
芸術分野への進学|美術をもっと深く学ぶことには興味があるよ。
画家への憧れ|自分の表現を持ち続ける人に憧れるな。
将来描きたい作品|見た人がそれぞれ何かを感じられる絵を描きたいの。
理想の生活|好きなものを大事にして暮らせたらいいね。
主人公の将来の目標|君が大切にしたいことは何かな？
お互いの夢への応援|好きなことを続ける気持ちは大切にしたいね。
美術室での再会|ここで描いている時間は私にとって大切なんだ。
展覧会への誘い|展覧会には普段出会えない作品があるよね。
今日の出会いの余韻|今日の話から、新しい見方を思いついた気がするな。`
];
const TOPICS=topicText.flatMap(x=>x.split('\n').map(s=>s.split('|')));
const tendencies=['強い芸術的共鳴','感性への好意','創作意欲の刺激','知的好奇心','穏やかな喜び','照れ・戸惑い','自然な中立','意外性への驚き','感性のすれ違い','心理的警戒'];
const suffix=['君の見方、もう少し聞いてみたいな。','そういう感じ方も素敵だね。','何か新しい発想が浮かびそう。','どうしてそう思ったのかな？','ふふっ。','……少し驚いたかも。','','意外だったな。','私は少し違う感じ方をするかな。','今は自分のペースで描いていたいな。'];
const REACTIONS=OPEN.flatMap((o,i)=>tendencies.map((t,j)=>({id:i*10+j,opening:i,tendency:t,line:i===23?o[2]:i===3||i===7?o[2]:o[2]+(suffix[j]?' '+suffix[j]:''),face:[1,1,1,0,1,3,0,2,4,4][j]})));
const ENDS=[
'二人だけの色彩','旋律とキャンバス','新しい世界への扉','夕暮れに生まれた共鳴','運命を感じた一枚',
'胸に残る夕焼け','名前のない感情','もう一度会いたい','心に描かれた君','淡い恋の下描き',
'二人の未完成作品','音楽と絵画の約束','次のキャンバス','文化祭への小さな伏線','君を描いてみたい',
'心地よい放課後','信頼の第一歩','感性の異なる友人','穏やかな美術室','また話そうね',
'ありふれた出会い','まだ知らない君','静かな別れ','未完成の第一印象','いつかまた',
'交わらなかった色彩','言葉のすれ違い','閉ざされたキャンバス','少し遠い心','残された違和感'
].map((name,i)=>[name,['S','A','A','B','C','D'][Math.floor(i/5)]]);
const clamp=n=>Math.max(0,Math.min(100,n));
const initial={好感度:20,信頼度:15,親密度:5,恋愛感情:0,主人公への興味:25,芸術的共鳴:10,創作意欲:55,安心感:20,警戒心:30,再会への期待:10};
function say(speaker,line,face=0){return {speaker,line,face}}
function block(a,stage,q){a.stage=stage;a.queue=q}
function choice(a,stage,x){block(a,stage,[{speaker:'choice',line:'どうする？',ids:x.map(z=>z[0]),options:x.map(z=>z[1])}])}
function blank(ctx={}){return {schema:1,status:'active',ctx:{seed:Number.isInteger(ctx.seed)?clamp(ctx.seed)%10:6,music:clamp(Number(ctx.music)||0),social:clamp(Number(ctx.social)||0),weather:ctx.weather||'clear'},ops:[],history:[],turn:0,elapsed:0,opening:null,reaction:null,met:false,named:false,herNamed:false,lastFace:0,group:0,page:0,topic:null,answers:{},follow:{},blocked:{},silent:0,flags:{},psy:{...initial},ending:null,agreements:{},contactExchanged:false,stage:'title',queue:[say('title',TITLE)]}}
function row(a){return a.queue[0]}
function bump(a,d){for(const [k,v] of Object.entries(d))a.psy[k]=clamp(a.psy[k]+v)}
function advance(a){a.turn++;a.elapsed=Math.min(CAP,Math.ceil(a.turn/3)+a.silent)}
function available(a,g){return Array.from({length:10},(_,i)=>10*g+i).filter(i=>!a.blocked[i]&&(!a.answers[i]||!a.follow[i])&&(i<70||a.psy.信頼度>=25)&&(i<80||i>=90||a.psy.信頼度>=40))}
function category(a){if(a.turn>=MAX||a.elapsed>=CAP||a.psy.警戒心>=85)return finish(a);const x=GROUPS.map((g,i)=>[i,g]).filter(([i])=>available(a,i).length);if(!a.named)x.push(['name','自己紹介する']);x.push(['quiet','静かに絵を眺める'],['end','そろそろ失礼する']);a.categoryPage=0;categoryPage(a,x)}
function categoryPage(a,x){if(!x){x=GROUPS.map((g,i)=>[i,g]).filter(([i])=>available(a,i).length);if(!a.named)x.push(['name','自己紹介する']);x.push(['quiet','静かに絵を眺める'],['end','そろそろ失礼する'])}const items=x.filter(z=>z[0]!=='end'),end=x.find(z=>z[0]==='end');const page=a.categoryPage||0,opts=items.slice(page*7,page*7+7);if(page>0)opts.push(['catprev','前の分類']);if(items.length>(page+1)*7)opts.push(['catnext','次の分類']);if(end)opts.push(end);choice(a,'category',opts)}
function topics(a){const ids=available(a,a.group),x=ids.slice(a.page*7,a.page*7+7).map(i=>[i,TOPICS[i][0]+(a.answers[i]?'（続き）':'')]);if(a.page>0)x.push(['prev','前の話題']);if(ids.length>(a.page+1)*7)x.push(['next','次の話題']);x.push(['back','分類に戻る']);choice(a,'topics',x)}
function answers(a){const i=a.topic,t=TOPICS[i][0];const x=[['ask',t+'について聞かせてください。'],['different','僕は少し違う考えですが、先輩の感性も尊重します。'],['care','無理に話さなくても大丈夫です。'],['skip','別の話題にしましょう。']];if(i>=30&&i<40&&a.ctx.music>=8)x.push(['music','僕は音楽の表現にも似たところがあると思います。']);if(i>=10&&i<50)x.push(['art','先輩の表現を大切にしたいです。']);if(i>=10&&i<50)x.push(['push','僕の考え通りにするべきですよ。']);x.push(['end','そろそろ失礼します。']);choice(a,'answer',x)}
const CLOSING=[
'君の感じ方、私の絵に新しい色を残してくれた気がするな。','音と色が重なるって、こんなに面白いことなんだね。','違う見方があるって、すごく素敵なことだね。','今日の夕焼け、今までとは少し違って見えるな。','この絵のこと、きっと今日の出会いと一緒に思い出すよ。',
'帰ってからも、今日の景色を思い出しそうだな。','……なんだろう。うまく言葉にできない気持ちだな。','またどこかで会えたら、嬉しいかもしれないな。','君の表情、なんだか絵に残してみたくなるな。','ふふっ。今日会ったばかりなのに、少し不思議だね。',
'色々な表現が重なる作品って、想像するだけで楽しいね。','音楽と絵が出会う作品って、素敵な可能性だね。','作品の名前を考えるだけでも、新しい景色が浮かぶね。','文化祭にはどんな作品が並ぶのかな。楽しみだね。','人を描くとき、その人らしさを残せたら素敵だな。',
'今日は楽しかったよ。気をつけて帰ってね。','気遣ってくれてありがとう。落ち着いて話せたよ。','違う感じ方があるのも、面白いことだね。','静かに絵を見る時間って、心地いいね。','色々話せて嬉しかったよ。それじゃあね。',
'うん。今日はありがとう。','まだ君のことはあまり知らないけど、こんにちはって言えてよかった。','（静かな美術室に、筆の音が戻った。）','君の名前、覚えておくね。気をつけて。','静かに過ごせてよかったよ。それじゃあね。',
'私は私の感じ方で描きたいの。','色の感じ方は一つじゃないと思うな。','今は自分の表現を大切にしたいの。','今日はこれ以上は話さないでおくね。','……ごめんね。少し一人でいたいかな。'];
function finish(a){const p=a.psy,ids=Object.keys(a.answers).map(Number).filter(i=>!['skip','push'].includes(a.answers[i].kind)),art=ids.filter(i=>i>=10&&i<50).length,music=ids.filter(i=>i>=30&&i<40).length,creative=ids.filter(i=>i>=40&&i<50).length,push=a.flags.push||0,pushTopic=Object.keys(a.answers).map(Number).find(i=>a.answers[i].kind==='push')??10;let group=4,variant=0;
if(a.opening===23)variant=2;
else if(p.警戒心>=45||push){group=5;variant=push>=3?4:push===2?3:pushTopic<20?0:pushTopic<30?1:2}
else if(p.恋愛感情>=25&&p.信頼度>=40){group=1;variant=Math.min(4,Math.floor((p.恋愛感情-25)/10))}
else if(creative>=2&&p.芸術的共鳴>=30){group=2;variant=ids.includes(48)?3:ids.includes(43)?4:ids.includes(39)?1:ids.includes(45)?2:0}
else if(art>=3&&p.芸術的共鳴>=35){group=0;variant=music?1:ids.includes(22)?3:ids.includes(16)?4:ids.some(i=>i>=20&&i<30)?2:0}
else if(p.信頼度>=25){group=3;variant=Math.min(4,Math.floor((p.信頼度-25)/10))}
else variant=a.named?3:a.silent?4:a.turn<=1?1:0;
a.ending=group*5+variant;block(a,'closing',a.met?[say(a.ending===22?'narrator':'iroha',CLOSING[a.ending],group===5?4:1)]:[say('narrator','静かに美術室を後にした。')])}
function next(a){switch(a.stage){case 'title':block(a,'intro',[say('narrator','放課後の美術室。窓辺で一人の女子生徒が絵を描いている。'),say('iroha','あれ……？ こんにちは。美術室に何か用かな？')]);break;case 'intro':choice(a,'openingGroup',['基本交流','作品鑑賞','芸術・色彩','共同制作・協力','感情・価値観','特殊・消極的行動'].map((x,i)=>[i,x]));break;case 'opening':if(a.opening===23)finish(a);else category(a);break;case 'replied':category(a);break;case 'closing':block(a,'result',[say('result',ENDS[a.ending][0])]);break;default:throw Error(a.stage)}}
function step(a,p){const r=row(a);if(!r||r.speaker==='result')return false;if(r.speaker!=='choice'){if(p!==null)return false;if(r.speaker!=='title')a.history.push([r.speaker,r.line]);if(r.speaker==='iroha'){a.lastFace=r.face;if(r.line.includes('七瀬彩葉'))a.herNamed=true}a.queue.shift();if(!a.queue.length)next(a);return true}if(!Number.isInteger(p)||p<0||p>=r.ids.length)return false;const id=r.ids[p];
if(a.stage==='openingGroup'){choice(a,'openingAction',OPEN.slice(id*4,id*4+4).map((x,j)=>[id*4+j,x[0]]));return true}
if(a.stage==='openingAction'){a.opening=id;a.reaction=id*10+a.ctx.seed;a.met=id!==23;a.named=id===2;const rr=REACTIONS[a.reaction];if(a.met){advance(a);bump(a,{好感度:2,信頼度:2,安心感:2,芸術的共鳴:id>=4&&id<=19?6:0,警戒心:rr.face===4?4:-1})}block(a,'opening',[say('player',OPEN[id][1]),say(id===23||id===3?'narrator':'iroha',rr.line,rr.face),...(id!==2&&id!==23?[say('iroha','私は七瀬彩葉。よろしくね。')]:[])]);return true}
if(a.stage==='category'){if(id==='catnext'||id==='catprev'){a.categoryPage+=(id==='catnext'?1:-1);categoryPage(a);return true}if(id==='end'){finish(a);return true}if(id==='quiet'){a.silent++;a.elapsed=Math.min(CAP,Math.ceil(a.turn/3)+a.silent);if(a.silent<=2)bump(a,{安心感:2});block(a,'replied',[say('narrator','静かにキャンバスを眺めた。')]);return true}if(id==='name'){a.named=true;advance(a);block(a,'replied',[say('player','僕は一年の{playerName}です。'),say('iroha','よろしくね、{playerSurname}君。',1)]);return true}a.group=id;a.page=0;topics(a);return true}
if(a.stage==='topics'){if(id==='back'){category(a);return true}if(id==='prev'||id==='next'){a.page+=id==='next'?1:-1;topics(a);return true}a.topic=id;answers(a);return true}
if(a.stage==='answer'){if(id==='end'){finish(a);return true}const i=a.topic,deep=!!a.answers[i],t=TOPICS[i],line=r.options[p];let response=t[1],face=1;if(id==='skip'){a.blocked[i]=true;response='うん、別の話にしようか。';face=0}else if(id==='push'){a.flags.push=(a.flags.push||0)+1;a.blocked[i]=true;bump(a,{信頼度:-9,安心感:-8,警戒心:17,芸術的共鳴:-7,好感度:-5});response='……ごめんね。最後は自分の感じ方で決めたいの。';face=4}else if(id==='different'){bump(a,{信頼度:3,安心感:2,警戒心:-1});response='感じ方が違うのも面白いね。尊重してくれてありがとう。'}else if(id==='care'){bump(a,{信頼度:4,安心感:4,警戒心:-2});response='気遣ってくれてありがとう。'}else {if(deep)response='うん。その話をもう少し考えてみたいな。 '+t[1];if(id==='music'){response='音楽と絵の表現って、やっぱりつながるところがあるね。 '+t[1]}bump(a,{好感度:2,信頼度:2,安心感:2,警戒心:-1,主人公への興味:2,芸術的共鳴:i>=10&&i<50?4:0,創作意欲:i>=10&&i<50?2:0,再会への期待:1,恋愛感情:a.psy.信頼度>=40&&a.psy.好感度>=45?1:0})}if(i===0&&id==='ask')a.herNamed=true;(deep?a.follow:a.answers)[i]={kind:id,line,response};advance(a);block(a,'replied',[say('player',line),say('iroha',response,face)]);return true}return false}
function metrics(a){return {...a.psy}}
function memory(a){return {eventId:'0011',date:'2027-04-14',time:'16:00',place:PLACE,weather:a.ctx.weather,opening:a.opening,reaction:a.reaction,history:a.history.map(x=>[...x]),topics:Object.keys(a.answers).map(i=>TOPICS[i][0]),answers:{...a.answers},follow:{...a.follow},metrics:metrics(a),ending:a.ending,named:a.named,herNamed:a.herNamed,agreements:{},contactExchanged:false,elapsed:a.elapsed,turn:a.turn}}
return {TITLE,PERSON,PLACE,MAX,CAP,OPEN,GROUPS,CUT,TOPICS,REACTIONS,ENDS,blank,row,step,metrics,memory};
})();})(globalThis);
