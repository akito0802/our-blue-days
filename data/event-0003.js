/* EVENT 0003: first-encounter policy and Shiori state machine. */
const E3_TITLE='風と栞の譚詩曲',E3_BOOK='花の名前を知らない君へ',E3_PLACE='schoolbench',E3_END_MINUTE=1050;
const E3_STANCES=[
['お礼を伝えて別れる',4,0,'話せてよかった。ありがとう。','こちらこそ、ありがとうございました。'],
['おすすめの本を紹介し合う',8,1,'今度、おすすめの本を教えてよ。','……はい。'],
['静かな時間を過ごす',6,2,'こういう静かな時間もいいね。','そうですね。'],
['また話したいと伝える',5,3,'学校で会ったら、また話そうね。','……はい、機会があれば。'],
['学校で挨拶する約束',6,4,'学校で会ったら挨拶しよう。','……はい。'],
['会釈して別れる',0,5,'（小さく会釈した。）','（栞も会釈した。）'],
['普通に挨拶して別れる',0,6,'じゃあ、また。','はい、また。'],
['緊張して短く返事する',-2,7,'あ、うん……。','……はい。'],
['そろそろ帰ると伝える',0,8,'そろそろ帰ろうかな。','そうですね。'],
['小説の続きを話す約束',5,9,'また本の話を聞かせてね。','はい。'],
['話題を変えてもう少し話す',0,-1,'',''],
['話を遮ってしまう',-15,10,'もうその話はいいよ。','……分かりました。'],
['距離を詰めすぎる',-15,11,'もっと近くで話そうよ。','……ここで大丈夫です。'],
['黙ってしまう',-8,12,'……。','……。'],
['趣味を否定する',-15,13,'読書って退屈じゃない？','……私は好きです。'],
['誤解を解き、無理せず別れる',3,14,'ごめんね。今日はありがとう。','……はい。']];
const E3_RANK=n=>Math.max(0,Math.min(4,Math.floor(n/20)));
const E3_SCORE=(a,n)=>a.score=Math.max(0,Math.min(100,a.score+n));
const E3_REWARD=[2,2,1,0];
function e3Blank(at=900,schema=3){return {schema,status:'active',phase:'opening',score:50,at,opening:null,topics:[],stance:null,ending:null,known:false,block:[],cursor:0,history:[],log:[],applied:null,carry:null}}
function e3Block(a,phase,rows){if(a.schema>=3&&phase==='closing'&&a.opening!==22){const stance=a.stance;const closing={0:['今日は、しおりを拾ってくださってありがとうございました。','うん、こちらこそ。'],1:['よろしければ、次にお会いしたときに本のお話を。','うん、おすすめを考えておくね。'],2:['静かな時間も、いいものですね。','うん、少し落ち着いたよ。'],3:['また機会があれば、お話しできたら。','うん、また会ったらね。'],4:['それでは、学校でお会いしたら。','うん、挨拶するね。'],9:['また、あの本のお話ができたら。','うん、続きも聞かせてね。'],11:['……それでは、失礼します。','……うん。'],12:['……今日はここまでにしますね。','分かった。'],13:['……それでは。','……また。'],14:['……私は、本を読むのが好きなので。失礼します。','……うん。'],15:['……ありがとうございました。','うん、またね。']}[stance];if(closing){rows[3][1]=closing[0];rows[4][0]=closing[1];if([11,12,13,14].includes(stance))rows[4][1]='（栞は静かに頭を下げた。）';}}if(a.schema>=2&&phase==='intro'){const handed=[0,1,2,18,21,23].includes(a.opening);if(handed){rows[1][0]='（彼女が受け取ったしおりを確かめる。）';rows[1][1]=[1,18,23].includes(a.opening)?'大切にしているものなので、なくさずに済んでよかったです。':'風で飛んでいかなくて、ほっとしました。';}if(a.opening===10){rows[4][0]='白石さんも、ここでひと休み？';}if(a.opening===14)rows[1][0]='（風に飛ばされないよう、しおりを手渡した。）';}a.phase=phase;a.cursor=0;a.block=rows.map(r=>({p:r[0],n:r[1],who:r[2]||'shiori',face:r[3]||'neutral',cue:r[4]||'',reveal:!!r[5]}));return true}
function e3Impressions(a){const i=E3_OPEN[a.opening]?.[4]??19,n=a.score,x=new Set([i]);if(a.topics.some(t=>t<30)&&n>=40)x.add(6);if(n>=60){x.add(8);x.add(9)}if(n>=80)x.add(0);if(n<40)x.add(19);if(n<20)x.add(29);const st=a.stance;
if(st===11)x.add(23);if(st===12)x.add(21);if(st===13)x.add(28);if(st===14)x.add(24);if(st===15)x.add(14);
if(a.opening===20)x.add(22);if(a.opening===21)x.add(25);if(a.opening===22)x.add(26);
if([2,11,13].includes(a.opening))x.add(10);if(a.opening===19)x.add(17);if(a.opening===14)x.add(16);if(a.opening===3)x.add(11);if(a.opening===12)x.add(15);if(a.opening===17)x.add(4);
if(a.topics.includes(58))x.add(12);if(a.topics.includes(49))x.add(17);if(a.topics.includes(55))x.add(16);if(a.topics.includes(59))x.add(18);if(a.opening===20&&n<40)x.add(29);
return [...x].map(i=>E3_IMPRESSIONS[i])}
function e3Ending(a){const s=E3_STANCES[a.stance],n=a.score;if(a.opening===22)return 8;if(s[2]>=10){if(n<60)return s[2];return s[2]===14?9:8}if(n>=60)return s[2]<5?s[2]:s[2]===9?4:0;if(n<20)return 10;if(n<40)return s[2]===7?12:14;return s[2]>=5?s[2]:5+s[2]}
function e3Reward(a){return a.score>=80?[2,2,1,0]:a.score>=60?[1,1,1,0]:a.score>=40?[0,1,0,0]:a.score>=20?[0,0,0,0]:[-1,0,-1,0]}
// One follow-up per topic. Preserve four exchanges for existing saved cursors.
const E3_FOLLOW=[
 ["目線ひとつで伝わることもあるよね。", "はい。前のページに戻って、確かめたくなります。"],
 ["最初の一行で決めたこともある？", "あります。声に出してみたくなる文章でした。"],
 ["今の季節だと、どこが気になる？", "やっぱり、庭に最初の花が咲くところです。"],
 ["庭に行くたび、続きを読みたくなりそうだ。", "はい。次はどんな花が咲くのかなって。"],
 ["口数と、考えてることの多さは別だもんね。", "……そういうところを分かってもらえると、嬉しいです。"],
 ["その子には、大きな一歩だったんだろうな。", "はい。その一言までが、長かったんです。"],
 ["今日はどう聞こえた？", "知らない場所でも、大丈夫って言われた気がしました。"],
 ["本を閉じてからも、まだ物語の中にいる感じ？", "ええ。しばらく、そこにいたくて。"],
 ["僕も後になって言いたいことが浮かぶんだ。", "私も、家に帰ってからよく思い出します。"],
 ["読み終わったら、その先の話も聞かせて。", "はい。そのときは、遠慮なくお話しできますね。"],
 ["昔の本も、まだ手元にある？", "ええ。背がすっかり日に焼けていますけど。"],
 ["寝る前って、続きが気にならない？", "つい、あと一章だけって思ってしまいます。"],
 ["今日はしおりまで飛んだもんね。", "ふふ。今度はちゃんと押さえておきます。"],
 ["本屋で予定より長く過ごしそうだね。", "はい。一冊だけのつもりが、なかなか決まらなくて。"],
 ["その押し花も、ページを開くたびに見られるし。", "ええ。少しずつ色が変わるんですよ。"],
 ["最初は主人公ばかり追っちゃうからなあ。", "二度目は、周りの人の言葉が気になったりします。"],
 ["顔を上げたら、同じ景色が広がってたりして。", "今も、ちょうどそんな感じでした。"],
 ["僕も歌詞の響きが耳に残ることがあるよ。", "言葉だけでも、音が聞こえる気がしますよね。"],
 ["言えなかった言葉まで気になりそう。", "はい。むしろ、そちらが気になることもあります。"],
 ["始まりは、しおりが風に飛ばされるところかな。", "……それなら、最初の一行はもう書けそうです。"],
 ["僕なら、まず地図が見たいな。", "見返しに地図があると、何度も開いてしまいます。"],
 ["知らない花の名前が出てくることもある？", "あります。写真を探すのも楽しみなんです。"],
 ["同じ庭を二人が別々に見たら、面白そうだね。", "片方だけが覚えている花も、あるかもしれません。"],
 ["自分の気持ちにぴったりの一文を見つけると嬉しいよね。", "ええ。私が言いたかったのはこれだって。"],
 ["自分だったらどうするか、とか？", "はい。すぐには答えが出ないこともあります。"],
 ["自分のために書くのもいいと思うよ。", "……はい。書いていると、少し気持ちが整理できるんです。"],
 ["最初の一冊って迷うな。", "いつも読み返す本があれば、それを知りたいです。"],
 ["好きな場面を一つずつ選んでみたいな。", "同じ場面でも、理由は違うかもしれませんね。"],
 ["まずは小説の棚を探そうかな。", "私も、きっとそこから見てしまいます。"],
 ["黙ってても、隣でページをめくる音がするのっていいな。", "……一人のときとは、少し違いますね。"],
 ["式が終わって、やっと肩の力が抜けたよ。", "私もです。それで、ここで本を開いたんです。"],
 ["新しいお気に入りが見つかるといいね。", "はい。最初に何を借りるか、今から迷っています。"],
 ["でも、こうして一人と話せたよ。", "……私もです。少しほっとしました。"],
 ["まずは隣の席の人からかな。", "明日は、私からも挨拶してみたいです。"],
 ["同じ市内でも、知らない人って多いね。", "ええ。校門を入ったとき、知らない顔ばかりでした。"],
 ["もう、しおりを見るたびに思い出しそうだよ。", "……今日は特に、そうかもしれませんね。"],
 ["僕も言葉を探すのに時間がかかるんだ。", "そう聞くと、少し安心します。"],
 ["最初の一言がいちばん難しかったよ。", "声をかけてくださって、助かりました。"],
 ["挨拶できる人が増えるだけでも嬉しいな。", "廊下ですれ違うのも楽しみになりますね。"],
 ["好きなものが違っても、話は聞いてみたいな。", "自分では選ばない本にも出会えそうです。"],
 ["僕は一人だとギターを弾くことが多いよ。", "好きなことに集中できる時間ですね。"],
 ["さっきから、葉っぱの音まで聞こえるよ。", "……本当ですね。風が通っていきます。"],
 ["この中庭も秋には違って見えそうだ。", "その頃に、同じ場所から眺めてみたいです。"],
 ["足元を見て歩くのも楽しそうだね。", "はい。昨日はなかった花を見つけたりして。"],
 ["色まで覚えるのは大変そうだね。", "気になった花だけ、少しずつ調べています。"],
 ["本に挟んでも、かさばらないように？", "はい。ページに跡がつかないようにしています。"],
 ["冬の本に春の花を挟むのもいいかも。", "春を待ちながら読むんですね。"],
 ["今日はどんな気分で選んだの？", "入学式なので、明るい色がいいかなって。"],
 ["校舎から少し離れるだけで静かだね。", "ここなら、ゆっくり読めそうです。"],
 ["ううん。風が先に結末を読みたがってるみたいだ。", "ふふっ。私より、せっかちですね。"],
 ["僕も考え事をするときはよく歩くよ。", "歩いているうちに、頭の中が静かになりますよね。"],
 ["僕は温かいココアが好きだな。", "焼き菓子にも合いそうですね。"],
 ["僕はカレーが好きだけど、辛さは控えめでもおいしいよね。", "甘口なら、私も食べられます。"],
 ["散歩の途中で本を読むこともある？", "はい。鞄には、たいてい一冊入っています。"],
 ["僕は物語の続きを想像するのが好きなんだ。", "同じ文章でも、人によって続きが変わりそうですね。"],
 ["歌詞を読むと、短い物語みたいな曲もあるよ。", "今度は、言葉にも耳を澄ませてみます。"],
 ["僕は軽音楽部を見てみたいんだ。", "演奏を聴けるといいですね。"],
 ["僕も、この学校で好きなことを続けたいな。", "好きなことから、誰かと知り合えるといいですね。"],
 ["今は最初より、少し話しやすい気がするよ。", "……私も、さっきほど緊張していません。"],
 ["次は僕からも声をかけるね。", "……はい。私も、気づいたらご挨拶します。"]
];
function e3TopicRows(a,t){
 const id=a.topics.at(-1),low=a.score<40,extra=a.topics.length>1;
 const [p,n]=E3_FOLLOW[id];
 let [,question,answer,follow,reply]=t;
 if(id===55)follow='ロックの曲が多いかな。弾き語りも練習してるよ。';
 if(id===59)follow='それだけでも、ちょっと安心するよ。';
 if(id===45&&a.opening===5)question='さっきの押し花、乾かすのに何日もかかるの？';
 if(id===30&&a.opening===16)question='式の間も、ずっと緊張してた？';
 if(id===29&&a.topics.includes(41))answer=a.schema>=2?'さっきお話しした静かな時間のように、何も話さず本を読むのも好きです。':'さっきみたいに、何も話さずに過ごすのも好きです。';
 if(id===41&&a.topics.includes(29))answer='さっきお話しした読書の時間も、そうですね。';
 if(id===55&&a.topics.includes(56))question=a.schema>=2?'さっき部活の話をしたけど、僕はギターを弾いてるんだ。':'僕が軽音楽部を見たいのは、ギターを弾いてるからなんだ。';
 let finalQuestion=id===56&&a.topics.includes(55)?'僕はギターを続けたいから、軽音楽部を見に行くつもりだよ。':p;
 if(a.schema>=3){if(id===2){question='さっきの本、今のお気に入りなの？';answer='はい。季節が変わると読み返したくなる本です。';follow='何度も読んでいるんだね。';reply='はい。読む時期で印象が変わるんです。';}if(id===19&&a.opening===19)finalQuestion='さっきの冗談みたいに、しおりが風に乗るところから始まったりして。';if(id===36&&a.topics.includes(58)){question='さっきも少し話したけど、僕も初対面だと緊張するんだ。';answer='……私もです。少しずつ慣れていけたらと思います。';}if(id===58&&a.topics.includes(36)){question='さっき人見知りだって話したけど、少し似ているのかな。';answer='……そうかもしれませんね。';}if(id===59)finalQuestion='次に見かけたら、僕からも挨拶するね。';}
 return [[question,low?'……'+answer.replace(/^……/,''):answer,'shiori',low?'neutral':'shy','本に視線を落とす'],
 [follow,reply,'shiori','neutral','言葉を選ぶ'],
 [finalQuestion,n,'shiori',low?'neutral':'shy','本の表紙をそっと撫でる'],
 [extra?'（栞がしおりを指でなぞった。）':'（栞がふと顔を上げた。）',a.schema>=3?'……少し、いいですか？':low?'……あの。':extra?'もうひとつだけ、いいですか……。':'あの、私……。','shiori','neutral','言葉を探す']];
}
function e3Do(a,k,v){if(a.status!=='active')return false;let ok=false;
if(k==='opening'&&a.phase==='opening'&&Number.isInteger(v)&&E3_OPEN[v]){const o=E3_OPEN[v];a.opening=v;E3_SCORE(a,o[1]);if(v===22){a.stance=8;a.ending=8;ok=e3Block(a,'closing',[[o[2],o[3],'shiori','shy','会釈する'],['（僕は中庭を離れることにした。）',E3_END[8][2],'player']])}
else{
 const low=a.score<40;
 const first=v===20?'ごめん、急にいろいろ聞いて。まず、これをどうぞ。':
  [0,1,2,3,12,18,21,23].includes(v)?'（彼女がしおりを両手で受け取った。）':'（拾ったしおりを、彼女にそっと手渡した。）';
 const thanks=v===20?'ありがとうございます。……私も、一度に答えられなくてすみません。':[1,12,13,18,23].includes(v)?'大切にしているものなので、見つかってよかったです。':'ありがとうございます。飛んでいってしまうかと思いました。';
 ok=e3Block(a,'intro',[[o[2],o[3],'shiori','shy','視線をそらす',v===10],[first,thanks,'shiori','neutral','しおりを見つめる'],
 ['もしかして、君も1年生？','はい。1年B組です。'],
 [v===9?'僕はA組だよ。君の名前も聞いていい？':v===10?'僕はA組の{playerName}。よろしくね。':'僕はA組の{playerName}。名前を聞いてもいい？',v===10?'……よろしくお願いします。':'……白石栞、です。','shiori','shy','言葉を選ぶ',true],
 [v===10?'白石さんも、ここでひと休み？':'白石さん、よろしくね。',v===10?'はい。{playerSurname}さんもですか？':'……{playerSurname}さん、よろしくお願いします。'],
 [v===17?'（さっき勧めてもらった席に腰を下ろす。）':v===10?'うん。隣に座ってもいいかな？':'隣に座ってもいいかな？',v===17?'（栞は膝の上に本を置いた。）':low?'少しだけなら。':'はい、どうぞ。','shiori','neutral','両手を重ねる'],['（本を開いたまま、少し間が空いた。）','……。','shiori','neutral','本を胸元に抱える'],[v===7?'さっき教えてくれた本、素敵な題名だね。':'どんな本を読んでるの？',v===7?'私も、その題名に惹かれて手に取ったんです。':'『花の名前を知らない君へ』です。','shiori','neutral','本の表紙を見せる']])}}
else if(k==='topic'&&['topic','topic2'].includes(a.phase)&&Number.isInteger(v)&&E3_TOPICS[v]&&!a.topics.includes(v)){const extra=a.phase==='topic2';a.topics.push(v);E3_SCORE(a,v<30?6:4);ok=e3Block(a,extra?'extra':'mid',e3TopicRows(a,E3_TOPICS[v]))}
else if(k==='response'&&a.phase==='response'&&Number.isInteger(v)&&v>=0&&v<=2){E3_SCORE(a,[10,0,-15][v]);const rank=E3_RANK(a.score),extra=a.topics.length>1;ok=e3Block(a,'responseLines',[[['ゆっくりで大丈夫だよ。','うん、どうしたの？','もう、その話はいいよ。'][v],['……ありがとうございます。','ええと……。','……分かりました。'][v],'shiori',v===0?'shy':'neutral','言葉を探す'],['（少し間を置いた。）',v===2?'（栞は言いかけた言葉を飲み込んだ。）':a.schema>=3?(extra?'……こうして、いろいろお話しできたのは久しぶりです。':rank>=3?'最初は緊張していたんですけど、今は少し、ほっとしています。':'……あの、先ほどはしおりを拾ってくださってありがとうございました。'):extra?'……気づいたら、ずいぶん長くお話ししていましたね。':rank>=3?'最初は緊張していたんですけど、今は少し、ほっとしています。':'……しおりを拾っていただけて、よかったです。','shiori','neutral','本に視線を落とす']])}
else if(k==='stance'&&a.phase==='stance'&&Number.isInteger(v)&&E3_STANCES[v]){if(v===10){if(a.topics.length>=2)return false;a.phase='topic2';ok=true}else{a.stance=v;E3_SCORE(a,E3_STANCES[v][1]);a.ending=e3Ending(a);const end=E3_END[a.ending],high=a.ending<5,low=a.ending>=10;ok=e3Block(a,'closing',[[E3_STANCES[v][3],E3_STANCES[v][4],'shiori',low?'neutral':'shy','言葉を探す'],['（中庭の時計に目を向けた。）','もう、こんな時間なんですね……。','shiori','neutral','遠くの景色を眺める'],['（校舎の方から、下校する生徒たちの声が聞こえた。）','私も、そろそろ本をしまいますね。','shiori','neutral','本を閉じる'],['（栞がしおりを挟み直す。）',end[1],'shiori',high?'shy':'neutral','しおりを眺める'],[({1:'うん。僕も一冊、選んでおくね。',2:'うん。僕も落ち着いたよ。',3:'もちろん。また話そう。',4:'うん、また明日。'})[a.ending]||(high?'じゃあ、また明日。':'それじゃあ。'),high?'（栞は小さく微笑み、手を振った。）':'（栞は静かに頭を下げた。）','shiori','neutral','軽く会釈する'],['（春の風が木々を揺らした。）',end[2],'player']])}}
else if(k==='next'&&a.block[a.cursor]){const row=a.block[a.cursor++];a.known||=row.reveal;a.history.push({...row,known:a.known,rank:E3_RANK(a.score)});if(a.cursor===a.block.length){const phase=a.phase;a.block=[];a.cursor=0;if(phase==='intro')a.phase='topic';else if(phase==='mid'||phase==='extra')a.phase='response';else if(phase==='responseLines')a.phase='stance';else if(phase==='closing'){a.phase='result';a.status='result'}}ok=true}
if(ok)a.log.push([k,v]);return ok}
function e3Carry(a){return {metAt:a.at,ending:a.ending,impressions:e3Impressions(a),currentImpressions:e3Impressions(a),topics:[...a.topics],book:E3_BOOK,bookmark:{kind:'押し花',season:'春',owner:'shiori',gifted:false},promises:a.schema>=3?(a.opening!==22?({1:['おすすめの本'],4:['挨拶'],9:['小説の続き']}[a.stance]||[]):[]):a.schema>=2?(a.opening!==22&&a.ending<5?({1:['おすすめの本'],3:['再会時の会話'],4:['挨拶'],9:['小説の続き']}[a.stance]||[]):[]):a.ending<5&&a.opening!==22?[a.stance===1?'おすすめの本':a.stance===9?'小説の続き':a.stance===2?'一緒に読書':'挨拶']:[],diary:[{day:0,text:'中庭でしおりを拾ってもらった。'+E3_END[a.ending][3],private:true}],visits:0,lastDay:-1,repairCount:0,lastTopic:null,unresolved:a.score<40||a.ending>=10,closeness:35,comfort:35,interest:35,initiative:a.score>=80?1:0,crushExperience:0}}
function e3Metrics(a){const n=a.score,p=Math.max(0,n-50),m=Math.max(0,50-n),r=a.applied||e3Reward(a),v=[...r.slice(0,3),Math.round(30+p*.2),Math.round(35+p*.2),0,35+p*.4,35+p*.4,40+p*.5,40+p*.5,50+m*.4-p*.2,35+m*.5,35,25,30+m*.5,10+m*.6,40+m*.4,30+p*.3,25+p*.2,35+p*.4,35+p*.3,35+p*.5,60-p*.3,35+p*.4,n,40+p*.4,25+a.topics.length*10,35+p*.3,35+p*.4,25+Math.abs(n-50)*.3,a.history.length,35+p*.3,Math.abs(n-50),Math.round((n-50)/10),n>=60?'控えめな好印象':n<40?'慎重':'自然',n>=80?1:0,a.topics.length,e3Impressions(a).join('・'),30+p*.3,0];return Object.fromEntries(E1_SPEC.metrics.map((k,i)=>[k.replaceAll('海音','栞'),typeof v[i]==='number'&&![0,1,2,5,30,33,35,36,39].includes(i)?Math.round(Math.max(0,Math.min(100,v[i]))):v[i]]))}
function e3Clean(raw){if(!raw||![1,2,3].includes(raw.schema)||!Number.isInteger(raw.at)||raw.at<900||raw.at>1040||!Array.isArray(raw.log)||raw.log.length>80)return null;const a=e3Blank(raw.at,raw.schema);for(const x of raw.log)if(!Array.isArray(x)||!e3Do(a,x[0],x[1]))return null;if(a.status==='result'){if(!Array.isArray(raw.applied)||raw.applied.length!==4||raw.applied.some((x,i)=>!Number.isInteger(x)||Math.abs(x)>E3_REWARD[i]))return null;a.applied=[...raw.applied];a.carry=e3Carry(a);const c=raw.carry||{};for(const k of ['visits','lastDay','repairCount','closeness','comfort','interest','initiative','crushExperience'])if(Number.isInteger(c[k]))a.carry[k]=Math.max(k==='lastDay'?-1:0,Math.min(['visits','lastDay','repairCount'].includes(k)?100000:k==='initiative'?1:100,c[k]));if(typeof c.unresolved==='boolean')a.carry.unresolved=c.unresolved;if(typeof c.lastTopic==='string'&&c.lastTopic.length<40)a.carry.lastTopic=c.lastTopic;if(Array.isArray(c.currentImpressions))a.carry.currentImpressions=c.currentImpressions.filter(x=>E3_IMPRESSIONS.includes(x)).slice(0,30);if(Array.isArray(c.diary))a.carry.diary=c.diary.filter(x=>Number.isInteger(x.day)&&x.day>=0&&typeof x.text==='string'&&x.text.length<=400).slice(-400).map(x=>({day:x.day,text:x.text,private:true}));if(raw.status==='completed'){a.status='completed';a.phase='completed'}}return a}
function installEvent0003(){
 const active=()=>state?.event0003&&['active','result'].includes(state.event0003.status)?state.event0003:null;
 function begin(s){if(s.event0003||s.event0002?.status!=='completed'||s.elapsed<900||s.elapsed>1040||WORLD.places[s.location]?.kind!=='school'||s.relations.shiori.player.met||s.phone.appointments.some(x=>x.status==='active')||s.school?.seatStory?.active||q10(s).active)return false;s.event0003=e3Blank(s.elapsed);s.location=E3_PLACE;s.visited=[...new Set([...s.visited,E3_PLACE])];return true}
 const baseValidate=validate;validate=function(s){const raw=s.event0003,v=baseValidate(s);if(raw){const a=e3Clean(raw);if(!a||a.status!=='completed'&&(v.elapsed!==a.at||v.location!==E3_PLACE))throw Error('EVENT 0003 保存内容が不正です');v.event0003=a}return v};
 function apply3(s,a){if(a.status!=='result'||a.applied)return false;const r=s.relations.shiori.player,rev=s.relations.player.shiori,delta=e3Reward(a);a.applied=['affection','friendship','trust','love'].map((k,i)=>{const before=r[k];r[k]=clamp(before+delta[i]);return r[k]-before});r.met=rev.met=true;a.carry=e3Carry(a);remember(s.npcs.shiori,a.at,E3_TITLE+'：'+E3_END[a.ending][0],'player');const rec=personConversation(s,'shiori'),topic=a.topics.some(i=>i<30)?'hobby':'greet',result=a.score>=60?'positive':a.score<40?'negative':'neutral',entry={id:'shiori',topic,minute:a.at,location:E3_PLACE,line:playerText(s,E3_OPEN[a.opening][2]),reply:E3_END[a.ending][1],result,affection:a.applied[0],friendship:a.applied[1],trust:a.applied[2]};rec.history.push(entry);rec.total++;rec.counts[topic]=(rec.counts[topic]||0)+1;if(rec.day!==0){rec.day=0;rec.daily={}}rec.daily[topic]=(rec.daily[topic]||0)+1;if(result==='positive')rec.lastPositive=topic;if(result==='negative')rec.lastNegative=a.at;s.conversation.history.push(entry);s.conversation.last=entry;s.npcs.shiori.counters.talks++;collect(s);return true}
 let rendered=false,artKey='',spriteKey='';
 const txt=x=>playerText(state,x);
 function action(k,v){if(storageBusy||pendingCut)return;const a=active();if(!a||!e3Do(a,k,v))return;if(a.status==='result')apply3(state,a);save(true);draw()}
 function draw(){const a=active();if(!a)return;cancelCut();e1CleanupPro();showGame();audioStop();rendered=true;$('nav').hidden=true;const p=$('panel'),art=$('sceneArt'),person=$('scenePerson');$('game').classList.add('obd-event0001');document.body.classList.toggle('large',state.settings.largeText);$('date').textContent='2027年4月7日（水）';$('grade').textContent='高校1年・放課後';const time=a.opening===22?a.at:Math.min(E3_END_MINUTE,a.at+Math.floor((E3_END_MINUTE-a.at)*Math.min(1,a.history.length/16))),env=environment(time);$('clock').textContent=String(Math.floor(time/60)).padStart(2,'0')+':'+String(time%60).padStart(2,'0');$('weatherInfo').textContent=WEATHER[env.weather]||'';$('place').textContent='中庭のベンチ';$('status').textContent='';$('dialogue').onclick=null;$('dialogue').style.fontStyle='';
 const key=env.light+env.weather;if(artKey!==key||!art.dataset.e3){const cfg=talkSetting(E3_PLACE,env);paintScene(art,E3_PLACE,time,state.settings.effects,cfg?'assets/backgrounds/dialogue/'+cfg.file+'.webp':null);if(cfg&&env.light==='sunset'&&!['rain','cloud','snow'].includes(env.weather))art.querySelector('.gate-background')?.style.setProperty('filter','sepia(.15) saturate(1.1) brightness(.9)');if(['rain','cloud','snow'].includes(env.weather))art.querySelector('.gate-background')?.style.setProperty('filter','saturate(.65) brightness(.87)');artKey=key;art.dataset.e3='yes'}
 const row=a.block[a.cursor],face=row?.face||'neutral',who=row?.who||'shiori',pk=who+':'+face+':'+a.known;if(spriteKey!==pk||!person.firstChild){person.replaceChildren();if(who==='shiori'){const fi=Math.max(0,faceChoices('shiori').findIndex(f=>f.key===face)),sprite=castImage(PEOPLE.find(x=>x.id==='shiori'),fi,false,false,'uniform',true);if(!a.known)sprite.querySelector('img')?.setAttribute('alt','女子生徒');person.append(sprite)}spriteKey=pk}
 p.replaceChildren();head(p,E3_TITLE,'EVENT 0003｜'+a.history.length+'往復');const control=(label,k,v)=>btn(label,()=>action(k,v),'choice');
 if(a.phase==='opening'){$('speaker').textContent='女子生徒';$('dialogue').textContent='……あっ。';p.append(node('p',(['rain','snow'].includes(env.weather)?'中庭の屋根のあるベンチで、女子生徒が本を読んでいた。':'放課後の中庭。ベンチに座った女子生徒が本を読んでいた。')+'春風に押し花のしおりが舞い、僕の足元に落ちた。'));E3_OPEN.forEach((o,i)=>p.append(control(o[0],'opening',i)))}
 else if(['topic','topic2'].includes(a.phase)){$('speaker').textContent='白石栞';$('dialogue').textContent='……何か、お話ししますか？';for(const [label,start] of [['読書・文学',0],['学校生活・日常',30]]){const d=node('details',undefined,'card');d.append(node('summary',label+'（30話題）'));E3_TOPICS.slice(start,start+30).forEach((t,j)=>{if(!a.topics.includes(start+j))d.append(control(t[0],'topic',start+j))});p.append(d)}}
 else if(a.phase==='response'){$('speaker').textContent='ナレーション';$('dialogue').textContent=a.phase==='response'?'栞が次の言葉を探している。':'僕は栞の様子を見ながら、次の言葉を考えた。';['ゆっくりで大丈夫だよ。','うん、どうしたの？','もう、その話はいいよ。'].forEach((t,i)=>p.append(control(t,'response',i)))}
 else if(a.phase==='stance'){$('speaker').textContent='ナレーション';$('dialogue').textContent=a.phase==='response'?'栞が次の言葉を探している。':'僕は栞の様子を見ながら、次の言葉を考えた。';E3_STANCES.forEach((t,i)=>{if(i!==10||a.topics.length<2)p.append(control(t[0],'stance',i))})}
 else if(a.status==='result'){$('speaker').textContent='ナレーション';$('dialogue').textContent=E3_TITLE+' — '+E3_END[a.ending][0];p.append(node('h3',E3_END[a.ending][0]),node('p','第一印象：'+e3Impressions(a).join('・')),node('small','会話評価 '+['D','C','B','A','S'][E3_RANK(a.score)]+' / '+a.score));const finish=home=>{if(storageBusy)return;apply3(state,a);a.status='completed';a.phase='completed';if(a.opening!==22&&state.elapsed<E3_END_MINUTE)tick(state,E3_END_MINUTE-state.elapsed);setNPCPlan(PEOPLE.find(x=>x.id==='shiori'),state.npcs.shiori,state.elapsed,false);state.speaker='ナレーション';state.dialogue='中庭での会話が終わった。';tab='action';if(home)travel(state,'home');save(true);render()};if(typeof firstDayRouteApplies==='function'&&firstDayRouteApplies(state))p.append(btn('下校の案内へ進む',()=>finish(false),'primary'));else p.append(btn('中庭に残る',()=>finish(false),'primary'),btn('下校する',()=>finish(true),'choice'))}
 else if(row){$('speaker').textContent=who==='player'?'僕':/^（.*）$/u.test(row.n)?'ナレーション':a.known||row.reveal?'白石栞':'女子生徒';$('dialogue').textContent=txt(row.n);if(row.cue)p.append(node('small','（'+row.cue+'）','muted'));p.append(btn('次へ',()=>action('next',null),'primary'));$('dialogue').onclick=()=>action('next',null)}
 p.append(btn('途中セーブ',()=>save(true)),btn('タイトルへ（保存）',async()=>{await save(true);show('title')}));presentPair('e3',a,row);p.scrollTop=0}
 const baseRender=render;render=function(){if(!proActive()&&!e1Active()&&state&&!['active','result'].includes(state.event0002?.status)){if(begin(state))save(true);if(active()){draw();return}}if(rendered){rendered=false;artKey='';spriteKey='';$('game').classList.remove('obd-event0001');$('sceneArt').dataset.e3='';$('sceneArt').dataset.key='';$('sceneArt').dataset.mobKey='';$('scenePerson').dataset.key='';$('scenePerson').replaceChildren();$('dialogue').onclick=null;$('nav').hidden=false}return baseRender()};
 const basePanel=renderPanel;renderPanel=function(){if(active())return draw();return basePanel()};
 const baseCollection=renderCollection;renderCollection=function(p){baseCollection(p);const a=state.event0003;if(a?.status!=='completed')return;const d=node('details',undefined,'card');d.append(node('summary','EVENT 0003｜'+E3_TITLE+'・'+E3_END[a.ending][0]),node('small','2027年4月7日／'+e3Impressions(a).join('・')));for(const row of a.history)d.append(node('p',txt(row.p)),node('p',(row.who==='player'?'僕':row.known?'白石栞':'女子生徒')+'：'+txt(row.n)));p.append(d)};
 const baseReply=personalReply;personalReply=function(s,id,topic,out,rec){const first=!s.relations[id].player.met,a=s.event0003,c=a?.carry,old=id==='amane'?s.event0001?.carry:id==='kazune'?s.event0002?.carry:null,early=old&&old.visits<3;out=baseReply(s,id,topic,out,rec);if(first){const d=firstEncounterDelta([out.affection,out.friendship,out.trust,0]);[out.affection,out.friendship,out.trust]=d}if(early&&topic==='greet'&&out.result!=='negative')out.reply=id==='amane'?'おはよう。': 'あ、おはよう！';if(id!=='shiori'||a?.status!=='completed'||!c)return out;const day=Math.floor(s.elapsed/DAY),positive=out.result==='positive';if(topic==='greet'&&c.lastDay!==day&&out.result!=='negative')out.reply=a.opening===22&&c.visits===0?'……先日はありがとうございました。白石栞です。':c.unresolved?'……おはようございます。':a.score>=80?playerText(s,'あっ……{playerSurname}さん、おはようございます。'):'……おはようございます。';if(topic==='hobby'&&positive&&c.lastTopic!=='hobby')out.reply=c.topics.some(t=>t<30)?'中庭で本のお話をしましたね。最近、何か読まれましたか？':'最近、どんな本を読まれますか？';if(topic==='memory'&&out.result!=='negative')out.reply='中庭でしおりを拾っていただいたこと、覚えています。';if(topic==='apology'&&positive&&c.unresolved){c.unresolved=false;c.repairCount++;out.reply='……ありがとうございます。'}if(!['space','bye'].includes(topic)){c.visits++;c.lastDay=day;c.lastTopic=topic;const d=positive?1:out.result==='negative'?-2:0;for(const k of ['closeness','comfort','interest'])c[k]=clamp(c[k]+d);if(c.visits>=3&&positive)c.currentImpressions=['少し話しやすい人'];if(c.visits>=3&&out.result==='negative')c.currentImpressions=['まだよく分からない人'];}return out};
 const baseTick=tick;tick=function(s,mins){const before=Math.floor(s.elapsed/DAY),ret=baseTick(s,mins),c=s.event0003?.carry;if(c&&s.event0003.status==='completed'){const after=Math.floor(s.elapsed/DAY);for(let d=Math.max(1,before);d<after;d++){if(c.diary.some(x=>x.day===d))continue;const notes=s.npcs.shiori.memories.filter(m=>Math.floor(m.minute/DAY)===d).slice(-2).map(m=>m.text);c.diary.push({day:d,text:notes.length?notes.join('。'):'今日は本を読み、学校生活のことを考えた。',private:true})}c.diary=c.diary.slice(-400)}return ret};
}
