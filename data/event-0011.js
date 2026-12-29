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
function memoryBase(a){return {eventId:'0011',date:'2027-04-14',time:'16:00',place:PLACE,weather:a.ctx.weather,opening:a.opening,reaction:a.reaction,history:a.history.map(x=>[...x]),topics:Object.keys(a.answers).map(i=>TOPICS[i][0]),answers:{...a.answers},follow:{...a.follow},metrics:metrics(a),ending:a.ending,named:a.named,herNamed:a.herNamed,agreements:{},contactExchanged:false,elapsed:a.elapsed,turn:a.turn}}

const PSY=["喜び","悲しみ","怒り","驚き","楽しさ","不安","困惑","緊張","満足","平静","芸術的共鳴","色彩への共感","作品への愛着","美的感動","感性への理解","創造的好奇心","美意識の共有","表現への理解","新しい視点への関心","芸術的価値観の一致","創作意欲","インスピレーション","集中力","創作への自信","作品への不安","創作への満足感","表現への探究心","共同制作への期待","芸術的向上心","創作意欲の停滞","親近感","好感","信頼","安心感","尊敬","共感","心の距離","対人関心","警戒心","対人疲労","自己肯定感","自己表現への自信","孤独感","承認への期待","繊細さ","心の傷つきやすさ","内面的な葛藤","感情の抑制","理解されたい気持ち","自分らしさへの意識","恋愛的関心","ときめき","照れ","異性としての意識","特別感","親密さへの期待","相手への憧れ","再会への期待","恋愛への戸惑い","淡い恋心","会話への積極性","発言への自信","話題への興味","聞くことへの集中","沈黙への安心感","会話継続意欲","自己開示意欲","話題への抵抗感","言葉への感動","会話終了への寂しさ","不信感","価値観の不一致","感性のすれ違い","作品を否定された悲しみ","過度な干渉への抵抗","心理的疲労","失望","気まずさ","距離を置きたい気持ち","自己防衛意識","次回の会話への期待","共同作品への期待","友情形成意欲","趣味を共有したい気持ち","主人公への知的関心","相互理解への期待","関係を深めたい気持ち","文化祭への期待","将来の交流への期待","思い出を残したい気持ち","感情の持続時間","感情の自然減衰","心理変化の速度","感情の蓄積","感情の相互作用","表情と内面の差異","過去の会話による心理補正","主人公の能力による心理補正","状況・環境による心理補正","長期記憶への心理状態保存"],IMP=["芸術的な感性が豊かな人","自分の作品を理解してくれる人","独特な視点を持つ人","色彩への理解が深い人","芸術に純粋な興味を持つ人","創造力に優れた人","音楽的な才能を持つ人","新しい発想を与えてくれる人","一緒に作品を作りたい人","自分の創作意欲を刺激する人","優しい人","誠実な人","思いやりのある人","礼儀正しい人","自然体で接してくれる人","知的な人","思慮深い人","価値観が似ている人","異なる価値観を持つ魅力的な人","物事の本質を考える人","話していて楽しい人","もっと話してみたい人","聞き上手な人","沈黙も心地よい人","自分を表現するのが上手な人","安心して接することができる人","信頼できそうな人","自分の世界を尊重してくれる人","弱さを見せてもよさそうな人","心の距離を縮められそうな人","少し気になる人","不思議と惹かれる人","また会いたい人","もっと知りたいと思える人","恋愛対象として意識する人","自分と感性が似ている人","自分にない世界を持つ人","芸術を通じてつながれる人","忘れられない印象を残す人","新しい自分を発見させてくれる人","普通の後輩","まだよく分からない人","芸術には詳しくない人","少し緊張している人","今後の交流で判断したい人","価値観が合わない人","距離感が近すぎる人","作品への理解が浅い人","自分の意見を押し付ける人","距離を置きたい人"],EVAL=["好感度評価","信頼度評価","親密度評価","友情評価","尊敬度評価","親近感評価","安心感評価","心理的距離評価","警戒度評価","関係安定性評価","芸術的共鳴度","色彩感覚の相性","美意識の相性","作品理解度","芸術的価値観の一致度","音楽と美術の相性","創造性の相性","表現方法への理解","感性の相互尊重","芸術交流への満足度","誠実さ","優しさ","礼儀正しさ","知性","思いやり","積極性","聞き上手さ","自己表現力","独創性","他者への尊重","会話の自然さ","話題の豊富さ","発言の一貫性","質問の適切さ","回答の丁寧さ","話題の深掘り","感情への配慮","沈黙への対応","会話の相互性","会話終了時の印象","喜びの蓄積","感動の強さ","心理的安心感","自己開示の程度","理解された実感","創作への自信","不安の変化","心理的疲労","心の充足感","感情の余韻","恋愛的関心","ときめき","特別な存在としての意識","外見的魅力","内面的魅力","異性としての意識","恋愛への期待","恋愛への戸惑い","再会を望む気持ち","恋愛関係への発展可能性","共同制作意欲","創作への刺激","インスピレーション","協力関係の相性","役割分担の相性","作品構想への関心","創作活動への尊重","共同作品の実現可能性","文化祭連携の可能性","創作仲間としての評価","過度な干渉の判定","価値観の押し付け判定","不誠実な発言の判定","作品への無理解","心理的圧迫感","距離感への配慮不足","会話の不快感","信頼低下の判定","交流拒否の判定","関係修復の可能性","再会への期待","次回会話への関心","美術室訪問への期待","展覧会への関心","共同制作の約束","友情発展の可能性","恋愛ルート発展の可能性","思い出の重要度","後続イベント解放判定","長期関係への影響","総合評価点の算出","五段階評価判定","30種類のED連動","50種類の第一印象連動","100項目の心理状態連動","主人公能力値補正","重複行動による加点制限","評価矛盾の防止","長期記憶への保存","既存関係値システムとの統合"],MEM=["イベントID","初対面の日付","初対面の時刻","出会った場所","当日の天候","出会いのきっかけ","初対面の状況","交流時間","会話往復数","到達エンディング","主人公の苗字","主人公の名前","学年・クラス","第一印象","性格への印象","誠実さへの評価","音楽的才能","芸術への関心","趣味・嗜好","主人公の将来の夢","初期行動","主人公の挨拶","自己紹介の内容","選択した会話話題","印象的な発言","主人公からの質問","彩葉自身の発言","会話中の沈黙","意見の相違","別れ際の言葉","鑑賞した絵画","作品への感想","色彩に関する会話","好きな色","美意識への理解","絵画技法への関心","音楽と絵画の共通点","芸術的価値観","感性の共鳴体験","作品に対する解釈","未完成作品の状態","作品の題材","配色への意見","主人公から得た着想","創作意欲の変化","画材に関する交流","共同制作への関心","音楽から得た発想","文化祭への関心","将来的な作品構想","喜びを感じた瞬間","感動した言葉","安心感の変化","緊張した瞬間","照れを感じた場面","困惑した発言","警戒心の変化","理解された実感","心の距離の変化","イベント終了時の心理状態","好感度の変化","信頼度の変化","親密度の変化","芸術的共鳴度","恋愛的関心の変化","特別な存在としての認識","再会への期待","呼称の確定状態","再会の約束の有無","連絡先交換の有無","記憶の重要度評価","感情による重要度補正","印象の鮮明さ","記憶の保持期間","自然な記憶の減衰","重要記憶の保持","類似記憶の統合","記憶の重複防止","新しい経験による評価更新","記憶間の関連付け","再会時の挨拶への反映","過去の会話の参照","主人公の趣味の再認識","作品への感想の再参照","創作活動への影響","芸術的共鳴の引き継ぎ","友情ルートへの連携","恋愛ルートへの連携","関係修復への連携","回想イベントへの連携","キャラクター別記憶管理","イベント別記憶管理","時系列の整合性","未経験の記憶の生成防止","会話内容との矛盾防止","記憶データの永続保存","セーブ・ロード連携","旧セーブデータ互換性","他ヒロインとの記憶分離","記憶システムの動作検証"];
const mean=(...v)=>Math.round(v.reduce((s,x)=>s+x,0)/v.length);
function facts(a){const rows=Object.entries(a.answers).map(([i,v])=>[Number(i),v]),all=[...rows,...Object.entries(a.follow).map(([i,v])=>[Number(i),v])],count=(lo,hi)=>rows.filter(([i,v])=>i>=lo&&i<hi&&!['skip','push'].includes(v.kind)).length,kinds=k=>all.filter(([,v])=>v.kind===k).length;return {rows,all,count,kinds,art:count(10,50),color:count(20,30),music:count(30,40),creative:count(40,50),care:kinds('care'),different:kinds('different'),push:kinds('push'),ask:kinds('ask'),depth:Object.keys(a.follow).length}}
function psychology(a){const p=a.psy,f=facts(a),art=clamp(f.art*8),color=clamp(f.color*12),cre=clamp(f.creative*12),fat=clamp(a.turn*.55+a.silent*2),guard=p.警戒心,joy=mean(p.好感度,p.安心感),dis=clamp(f.push*24),like=p.恋愛感情,t=p.信頼度,interest=p.主人公への興味,e=p.芸術的共鳴,d=p.創作意欲,h=p.再会への期待;
const vals=[
[joy,dis,dis,a.lastFace===2?60:null,mean(joy,interest),guard,dis,guard,mean(joy,e),100-guard],
[e,color,null,mean(art,e),mean(e,t),interest,mean(color,e),mean(art,t),mean(art,interest),e],
[d,mean(art,d),100-fat,mean(d,t),guard,mean(d,joy),interest,mean(cre,e),d,100-d],
[mean(p.好感度,t),p.好感度,t,p.安心感,mean(t,e),mean(t,e),100-t,interest,guard,fat],
[null,mean(d,t),null,null,null,dis,mean(guard,dis),null,mean(interest,e),null],
[like,like,a.lastFace===3?60:like*.5,like,mean(like,e),p.親密度,mean(like,interest),h,mean(like,guard),like],
[interest,t,interest,100-fat,clamp(a.silent*10),mean(interest,100-fat),t,guard,mean(e,joy),mean(h,like)],
[guard,dis,dis,dis,dis,fat,dis,mean(dis,guard),guard,guard],
[h,mean(cre,e),t,mean(interest,e),interest,mean(t,e),mean(t,h),f.count(48,49)*50,h,mean(h,joy)],
[a.elapsed,null,null,joy,mean(joy,guard),null,null,a.ctx.music,null,a.status==='completed']].flat();
return Object.fromEntries(PSY.map((k,i)=>[k,vals[i]??null]))}
function impressionScores(a){const p=a.psy,f=facts(a),q=psychology(a),t=p.信頼度,h=p.好感度,e=p.芸術的共鳴,m=f.music?mean(a.ctx.music,e):0,d=clamp(f.different*12),care=clamp(f.care*12),warn=p.警戒心,l=p.恋愛感情,interest=p.主人公への興味,art=clamp(f.art*8),cre=clamp(f.creative*12),unknown=clamp(80-a.turn*5);
const v=[e,mean(e,t),mean(e,d),q.色彩への共感,art,cre,m,mean(cre,e),q.共同制作への期待,p.創作意欲,mean(care,t),t,mean(care,p.安心感),a.opening<4?65:t,h,interest,mean(t,interest),e,d,mean(art,interest),q.楽しさ,interest,care,q.沈黙への安心感,mean(art,d),p.安心感,t,mean(t,100-warn),t,mean(t,h),l,mean(l,e),p.再会への期待,interest,l,e,d,mean(e,art),mean(l,e,h),mean(cre,interest),unknown,unknown,a.opening===21?85:0,a.opening===20?85:warn,unknown,warn,warn,clamp(f.push*20),clamp(f.push*30),warn];return Object.fromEntries(IMP.map((k,i)=>[k,clamp(Math.round(v[i]??0))]))}
function impressions(a){if(!a.met)return [];const p=impressionScores(a);return Object.keys(p).sort((x,y)=>p[y]-p[x]).slice(0,4)}
function evaluation(a){const p=a.psy,q=psychology(a),f=facts(a),t=p.信頼度,e=p.芸術的共鳴,l=p.恋愛感情,h=p.好感度,care=clamp(f.care*12),art=clamp(f.art*8),cre=clamp(f.creative*12),dis=clamp(f.push*24),div=clamp(f.rows.length*3),deep=clamp(f.depth*8),respect=100-dis,hope=p.再会への期待;
const score=clamp(Math.round(e*.25+mean(t,respect)*.20+p.安心感*.15+mean(div,deep,care)*.10+q.楽しさ*.10+q.共同制作への期待*.10+l*.05+hope*.05-dis*.35)),rank=score>=90?'S':score>=75?'A':score>=60?'B':score>=40?'C':'D';
const vals=[
[h,t,p.親密度,mean(t,h),q.尊敬,q.親近感,p.安心感,q.心の距離,p.警戒心,mean(t,p.安心感)],
[e,q.色彩への共感,q.美意識の共有,art,e,clamp(f.music*12),cre,q.表現への理解,respect,q.創作への満足感],
[t,mean(t,care),a.opening<4?70:t,q.創造的好奇心,care,div,clamp(f.ask*6),mean(div,art),cre,respect],
[mean(div,respect),div,null,clamp(f.ask*6),respect,deep,care,q.沈黙への安心感,mean(div,deep),p.安心感],
[q.喜び,q.美的感動,p.安心感,q.自己開示意欲,q.感性への理解,q.創作への自信,q.不安,q.心理的疲労,q.満足,hope],
[l,q.ときめき,q.特別感,null,mean(t,h),l,l,q.恋愛への戸惑い,hope,mean(l,t)],
[q.共同制作への期待,p.創作意欲,q.インスピレーション,mean(t,e),null,cre,respect,null,f.count(48,49)>0,mean(e,t)],
[dis,dis,null,dis,dis,dis,dis,t<15,p.警戒心>=85,t<25?100-p.警戒心:null],
[hope,hope,hope,f.count(98,99)>0,false,mean(h,t),mean(l,t),Math.max(e,h),false,mean(t,hope)],
[score,rank,a.ending===null?null:ENDS[a.ending][0],impressions(a),PSY.length,a.ctx.music,true,null,a.status==='completed',null]].flat();
return {score,rank,fields:Object.fromEntries(EVAL.map((k,i)=>[k,vals[i]??null]))}}
function memory(a){const base=memoryBase(a),p=a.psy,q=psychology(a),f=facts(a),ev=evaluation(a),h=a.history,player=h.filter(x=>x[0]==='player').map(x=>x[1]),her=h.filter(x=>x[0]==='iroha').map(x=>x[1]),topic=i=>a.answers[i]?{...a.answers[i]}:null,topics=(lo,hi)=>f.rows.filter(([i])=>i>=lo&&i<hi).map(([i,v])=>({topic:TOPICS[i][0],...v})),fields=Object.fromEntries(MEM.map(k=>[k,null]));
Object.assign(fields,{'イベントID':'0011','初対面の日付':base.date,'初対面の時刻':base.time,'出会った場所':PLACE,'当日の天候':base.weather,'出会いのきっかけ':'美術室の未完成の絵','初対面の状況':a.met?'交流':'退室','交流時間':a.elapsed,'会話往復数':a.turn,'到達エンディング':a.ending===null?null:ENDS[a.ending][0],'主人公の苗字':a.named?'{playerSurname}':null,'主人公の名前':a.named?'{playerGivenName}':null,'学年・クラス':a.named?'一年':null,'第一印象':impressions(a),'性格への印象':impressions(a),'誠実さへの評価':p.信頼度,'芸術への関心':f.art,'初期行動':OPEN[a.opening]?.[0]??null,'主人公の挨拶':a.opening<4?player[0]??null:null,'自己紹介の内容':a.named?player.find(x=>x.includes('{playerName}'))??null:null,'選択した会話話題':base.topics,'印象的な発言':f.rows.filter(([i,v])=>i>=10&&i<50&&v.kind==='art').map(([,v])=>v.line),'主人公からの質問':player.filter(x=>x.endsWith('？')||x.includes('聞かせて')),'彩葉自身の発言':her,'会話中の沈黙':a.silent,'意見の相違':f.rows.filter(([,v])=>v.kind==='different').map(([,v])=>v.line),'別れ際の言葉':a.ending===null?null:her.at(-1)??null,'鑑賞した絵画':a.met?'制作中の風景画':null,'作品への感想':topics(10,13),'色彩に関する会話':topics(20,30),'好きな色':topic(20),'美意識への理解':q.美意識の共有,'絵画技法への関心':topics(15,17),'音楽と絵画の共通点':topics(30,40),'芸術的価値観':topic(29),'感性の共鳴体験':p.芸術的共鳴,'作品に対する解釈':topic(28),'未完成作品の状態':a.met?'制作中':null,'作品の題材':topic(11),'配色への意見':a.opening===9?OPEN[9][1]:null,'創作意欲の変化':p.創作意欲-initial.創作意欲,'画材に関する交流':topic(42),'共同制作への関心':topics(39,50),'音楽から得た発想':topic(38),'文化祭への関心':topic(48),'将来的な作品構想':topic(93),'安心感の変化':p.安心感-initial.安心感,'警戒心の変化':p.警戒心-initial.警戒心,'理解された実感':q.感性への理解,'心の距離の変化':initial.信頼度-p.信頼度,'イベント終了時の心理状態':a.ending===null?null:q,'好感度の変化':p.好感度-initial.好感度,'信頼度の変化':p.信頼度-initial.信頼度,'親密度の変化':p.親密度-initial.親密度,'芸術的共鳴度':p.芸術的共鳴,'恋愛的関心の変化':p.恋愛感情,'特別な存在としての認識':q.特別感,'再会への期待':p.再会への期待,'呼称の確定状態':a.named?'{playerSurname}君':'君','再会の約束の有無':false,'連絡先交換の有無':false,'記憶の重要度評価':ev.rank,'印象の鮮明さ':Math.max(p.好感度,p.芸術的共鳴,p.警戒心),'過去の会話の参照':base.topics,'作品への感想の再参照':topics(10,13),'芸術的共鳴の引き継ぎ':p.芸術的共鳴,'友情ルートへの連携':p.信頼度,'恋愛ルートへの連携':p.恋愛感情,'関係修復への連携':p.警戒心,'キャラクター別記憶管理':PERSON,'イベント別記憶管理':'0011','セーブ・ロード連携':true,'他ヒロインとの記憶分離':true});
return {...base,fields,impressions:impressions(a),evaluation:ev,psychology:q}}

return {TITLE,PERSON,PLACE,MAX,CAP,OPEN,GROUPS,CUT,TOPICS,REACTIONS,ENDS,PSY,IMP,EVAL,MEM,blank,row,step,metrics,psychology,impressions,impressionScores,evaluation,memory};
})();})(globalThis);
