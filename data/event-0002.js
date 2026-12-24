/* EVENT 0002 — 最初の狂想曲 / authored independent encounter */
const E2_COLLISION_TEXT="廊下の角を曲がった瞬間、向かいから来た女子生徒とぶつかった。どさっ！ 鞄を挟んで二人とも転び、資料が床に散らばった。";
const E2_COLLISION_REPLY="いったた……。びっくりしたぁ！ ……ねえ、君、大丈夫？ ふふ、入学初日からすごい出会い方だね。";
const E2_OPEN=[["すぐに謝る",8,"ご、ごめん！","大丈夫だって！ そんなに慌てなくても。","repair","誠実な人"],["和音に怪我がないか確認する",12,"怪我してない？","うん、平気！ 君のほうは？ 心配してくれてありがと。","trust","思いやりがある人"],["立ち上がるために手を差し伸べる",8,"立てる？","ありがと！ よいしょっと。助かったぁ。","trust","頼りになりそうな人"],["慌てて距離を取る",3,"わっ、ごめん！","あはは、そんなに飛びのかなくても大丈夫だよ！","shy","慌てやすい人"],["自分の怪我を確認する",0,"僕は……大丈夫そうだ。","そっか。私も平気だった！","ordinary","まだ判断できない人"],["恥ずかしくなって顔をそらす",2,"（恥ずかしくて顔をそらす）","あれれ？ もしかして照れてる？","shy","照れ屋な人"],["緊張して言葉が出なくなる",-2,"あ……その……。","ん？ 大丈夫？ ゆっくりでいいよ。","shy","不器用だけど一生懸命な人"],["落ちた資料を拾う",8,"これ、君の資料だよね。","わっ、ありがと！ これないと困るとこだった！","trust","気遣いができる人"],["周囲の状況を確認する",3,"他の人にはぶつかってないかな。","うん、よかった。通り道、空けよっか。","ordinary","冷静な人"],["冗談を言って場を和ませる",5,"入学初日から大事件だね。","あはは！ もう伝説作っちゃったね！","joy","面白い人"],["自分の不注意を認める",10,"前を見てなかった。僕の不注意だ。","ちゃんと言えるの、いいね。私も気をつける！","repair","素直な人"],["和音の不注意を指摘する",-10,"君も前を見てよ。","……うん。でも、こっちだけのせいにされても困るな。","mismatch","失礼な人"],["お互いの不注意だったと伝える",2,"お互い気をつけよう。","そだね！ 次は安全運転ってことで！","ordinary","真面目な人"],["和音が話し始めるのを待つ",0,"（相手の言葉を待つ）","えっと……立てそう？ まず落ち着こ！","quiet","何を考えているか分からない人"],["保健室に行くか尋ねる",8,"保健室、行ったほうがいい？","平気平気！ 心配性だね。でもありがと。","trust","優しい人"],["制服や持ち物が汚れていないか尋ねる",6,"制服とか、汚れてない？","セーフ！ 資料も大丈夫。よかったぁ。","trust","気遣いができる人"],["入学式に遅れないか心配する",-2,"式に遅れないかな……。","確かに。でもまず落ち着いてね。","later","不注意な人"],["ぎこちなく自己紹介する",2,"あ、僕は{playerName}……。","おっ、自己紹介から？ ふふ、面白いね。","shy","少し変わった人"],["何も言わず立ち上がる",-6,"（黙って立ち上がる）","……あの、何か言ってくれてもいいんじゃない？","silence","頼りない人"],["その場から立ち去ろうとする",-15,"（立ち去ろうとする）","待って。せめて資料は拾ってよ。","boundary","自分勝手な人"],["冷静に状況を整理する",5,"怪我はなさそうだね。資料を集めよう。","うん！ なんか手際いいね！","ordinary","安心できる人"],["驚いて思わず笑ってしまう",-4,"（驚いて思わず笑う）","えっ、笑うところ？ ……私もびっくりしたけど。","mismatch","空気が読めない人"],["謝罪と怪我の確認を同時に行う",15,"本当にごめん！ 怪我はない？","だいじょうぶ！ ちゃんと気にしてくれるんだね。ありがと！","trust","優しい人"],["和音の反応を見ながら対応する",10,"びっくりしたよね。ゆっくり立とう。","うん。ふふ、落ち着いてきた。助かったよ！","trust","安心できる人"]];
const E2_TOPICS=[["好きな音楽ジャンル","どんなジャンルが好き？","ロック！ リズムが気持ちいい曲、つい聴いちゃう！","曲によって違う楽しさがあるよね。","そうそう！ イントロのドラムで好きになることもあるよ。"],["好きなアーティスト","よく聴くアーティストは？","その日の気分で変わるんだ。君のおすすめも気になる！","聴いたことない曲も知りたいな。","じゃあ今度、お互いのおすすめ教え合お！"],["好きな楽曲","好きな曲ってある？","サビまで待てないくらい盛り上がる曲が好き！","何回も聴きたくなる曲ってあるよね。","ある！ 気づくとずっとリピートしてるんだよね。"],["普段の音楽の聴き方","いつ音楽を聴くの？","通学とか、部屋でのんびりしてるとき！","楽器の音を意識して聴く？","うん、ドラムばっかり追ってることある！"],["音楽を好きになったきっかけ","どうして音楽が好きになったの？","体が勝手にリズム取っちゃうくらい楽しくてさ！","自然と好きになったんだね。","そう！ 気づいたら叩いてみたいって思ってた。"],["ライブへの興味","ライブって興味ある？","あるある！ 会場のみんなが一緒に盛り上がるの最高じゃん！","生の音は迫力あるよね。","低音がお腹に響く感じ、あれ好き！"],["和音のドラム経験","ドラムやってるんだ？","うん！ まだまだ練習中だけどね！","両手両足を使うの難しそう。","最初は足が迷子になったよ、あはは！"],["主人公のギター経験","僕、ギターを弾くんだ。","えっ、ほんと!? どんな曲弾くの？","中学から独学で練習してる。","すごいじゃん！ 独学で続けるって根気いるでしょ。"],["楽器を始めた理由","ドラムを始めた理由は？","かっこいいって思ったの！ 音を支えるのも面白いし。","好きな音を自分で出せるのっていいよね。","うん！ 初めて叩けたとき、すっごく嬉しかった！"],["普段の練習方法","普段どうやって練習してる？","メトロノームに合わせて、できないところを繰り返す！","ゆっくりから始めるといいよね。","そう！ 焦って速くすると全部崩れちゃうもん。"],["得意な演奏スタイル","得意な演奏は？","元気なビート！ つい力が入りすぎることもあるけど。","勢いがある演奏っていいね。","でしょ？ でもちゃんと周りの音も聴くようにしてる！"],["苦手な演奏技術","苦手な技術ってある？","細かい音を均等に鳴らすの、難しいんだよね。","僕も弾けないフレーズがある。","一緒だ！ できるまで少しずつ練習しよ。"],["ギターへの興味","ギターにも興味ある？","ある！ でも指があんなに動くの不思議！","コードから始めると楽しいよ。","へえ、今度ちょっと教えてよ！"],["ドラムへの興味","ドラム、僕も気になるんだ。","おっ、仲間発見！ 最初は８ビートからだね！","どうやってリズムを取るの？","まず口で数えてみて。いち、に、さん、し！"],["お互いの演奏を聴いてみたい気持ち","いつか演奏を聴かせてね。","いいよ！ 君のギターも聴きたい！","まだ上手いとは言えないけど。","そんなの気にしない！ 音楽は楽しんだもん勝ち！"],["リズム感について","リズム感って大切だよね。","うん！ つい机でもトントンしちゃうんだ。","今も指が動いてるよ。","あっ、バレた？ 無意識だった！"],["作詞・作曲への興味","曲を作るのも興味ある？","ある！ 自分たちだけの曲ってワクワクするよね！","メロディーから考えたりするんだ。","じゃあ私はリズムから考えてみよっかな！"],["楽器や機材について","機材も気になる？","スティックの重さとか、音の違いとか面白いよ！","ギターも機材で音が変わるよ。","へえ！ 機材の話、奥が深そう！"],["軽音楽部への入部希望","軽音楽部に入りたい？","もちろん気になってる！ ドラムがあるといいな！","僕も見学したいと思ってる。","やった！ じゃあ見学の日が楽しみだね！"],["部活動見学の予定","部活見学はどうする？","まず軽音！ それから校内も見て回りたい！","まだ予定は確認してないんだ。","私も！ 案内が出たらチェックしよ！"],["先輩たちへの期待","先輩たちってどんな人だろう。","優しくて演奏が上手い先輩だと嬉しいな！","練習方法を教えてもらえたらいいね。","うん、まずちゃんと挨拶しなくちゃ！"],["文化祭での演奏","文化祭で演奏できたらいいね。","絶対楽しそう！ お客さんが手拍子してくれたり！","まだ入学したばかりだけどね。","あはは、気が早いね私たち！"],["一緒に練習する可能性","一緒に練習できたらいいね。","いいね！ 音が合う瞬間、想像しただけで楽しい！","まずは基礎をしっかりやりたい。","賛成！ 土台がしっかりしてると安心だし。"],["音楽仲間を作りたい気持ち","音楽仲間ができるといいな。","私も！ 好きな曲を語れる人、増えたら嬉しい！","一人で練習するのとは違うよね。","うん！ 知らない音楽も教えてもらえるしね。"],["バンドを組むことへの憧れ","バンドを組んでみたいんだ。","わかる！ みんなでせーのって音を出したい！","まだバンド経験はないけど。","初めてなら初めて同士、少しずつやろ！"],["オリジナル曲の制作","オリジナル曲も作ってみたい。","わあ、私たちの音が形になるんだね！","まずは短いフレーズからかな。","それいいね！ ドラムのパターン考えてみたい！"],["人前で演奏する夢","人前で演奏するの、憧れるな。","私も！ でも本番はきっとドキドキする！","練習の成果が出せるといいよね。","うん！ みんなで成功したら絶対嬉しい！"],["音楽を通じた友情","音楽で仲良くなれたら素敵だね。","うん！ 言葉がなくても音で伝わることあるもん！","一緒に練習すると相手のことも知れそう。","いいね、その考え方！"],["お互いの音楽に対する価値観","音楽で何を大事にしてる？","楽しむこと！ でも真剣に練習するのも同じくらい大事。","楽しさと努力は両方必要だね。","そう！ 適当にやるのとは違うんだよね。"],["将来一緒にステージに立つ可能性","いつか同じステージに立てたら。","わっ、いいね！ まだ部活も始まってないけど！","夢は大きく持ちたいな。","あはは！ まずは今日の入学式からだね！"],["転倒した出来事","さっきは本当にびっくりしたね。","ね！ 入学初日から二人で転ぶなんて！","こんな出会い、初めてだよ。","あはは！ 忘れられない朝だね。"],["主人公の慌てた反応","僕、慌てすぎたかな。","ふふ、顔に出てたよ！ でもまあ私もびっくりしたし。","急なことに弱いんだ。","大丈夫、次からは深呼吸しよ！"],["お互いの第一印象","僕の第一印象ってどう？","まだ会ったばっかりじゃん！ でも印象には残ったよ。","僕も忘れなさそう。","あはは、そりゃそうだ！"],["和音の冗談やからかい","冗談言うの好きなんだね。","うん！ でも嫌だったらちゃんと言ってね。","面白いけど、少しびっくりする。","そっか、じゃあほどほどにする！"],["お互いの名前の由来","和音って素敵な名前だね。","ありがと！ 音楽っぽいでしょ？","名前を聞いたとき覚えやすいと思った。","やった！ じゃあ忘れないでよね！"],["主人公の人見知り","僕、人見知りでさ。","そっか！ じゃあ無理しなくていいよ。","話すのに少し時間がかかる。","うん。ゆっくり話せばいいじゃん！"],["お互いのクラス","僕は1年A組なんだ。","私はC組！ 近いね！","休み時間に会えるかも。","うん、見かけたら声かけて！"],["出身中学校","どこの中学だった？","中学のときとは雰囲気が違うね。ここだと知らない人も多くてさ。","僕も新しい顔ばかりで緊張する。","だよね！ 少しずつ覚えていこ！"],["入学式への緊張","入学式、緊張するね。","実はさ、昨日なかなか眠れなかったんだ。楽しみだけど、やっぱり緊張するよね。","僕も似たような感じだった。","よかった、私だけじゃなかった！"],["高校生活への期待","高校生活、何が楽しみ？","新しい友達！ 部活！ あとは行事！","楽しみがいっぱいだね。","うん！ せっかくならいろいろやりたい！"],["楽しみにしている学校行事","楽しみな学校行事は？","文化祭かな！ みんなで準備するの楽しそう！","体育祭も盛り上がりそう。","あっ、それもいいね！ 忙しくなりそう！"],["得意科目・苦手科目","好きな科目とかある？","音楽！ でも難しい計算はちょっと苦手かも。","得意なことは人それぞれだね。","うん、困ったら教え合えるといいな！"],["好きな食べ物","好きな食べ物は？","おいしいもの食べると元気出るよね！","学校の近くにもお店がありそう。","いいね！ 今度どんなお店があるか探したいな。"],["苦手な食べ物","苦手な食べ物ってある？","すごく苦いものはちょっと構えちゃうかも。","無理に食べなくてもいいよね。","でしょ！ 少しずつ慣れればいいし！"],["休日の過ごし方","休日は何してる？","音楽聴いたり、のんびりしたり！","練習する日もある？","うん、気づくと時間が過ぎてることもあるよ。"],["音楽以外の趣味","音楽以外で好きなことは？","友達と話したり、お出かけしたりするの好き！","気分転換も大事だよね。","そう！ ずっと練習だけだと頭がいっぱいになるし。"],["好きな場所","好きな場所ってある？","気持ちよく風が吹くところ！ 海とかいいよね。","この学校からも海が見えるね。","ほんと！ 景色きれいで嬉しいな。"],["好きな季節","どの季節が好き？","春！ 新しいことが始まる感じが好きなんだ。","ちょうど入学式だね。","うん！ 今日はまさに始まりの日！"],["明るい性格について","いつもそんなに元気なの？","あはは、楽しいことがあるとついね！","すごいな、僕は緊張しがちだから。","人それぞれでいいじゃん！"],["努力することの大切さ","努力って大切だよね。","うん！ できなかったことができると嬉しいもん！","少しずつ積み重ねたいな。","そうだね！ 一歩ずつ行こう！"],["褒められたときの反応","和音さんって話しやすいね。","えっ、急に？ ちょっと、そういうの照れるって！","本当にそう思ったから。","……ありがと！ ふふ、嬉しいな。"],["お互いの性格の違い","僕たち、性格が違うよね。","君と私って正反対かもね。でも、なんか面白いじゃん！","違うから話せることもあるのかな。","うん！ 同じじゃなくていいんだよ。"],["友達に求めるもの","どんな友達がいいと思う？","一緒にいて楽しい人！ あと、お互い無理しない人かな。","自然に話せるといいね。","そうそう！ 気楽なのが一番！"],["新しいことへの挑戦","何か新しいことに挑戦したい？","いっぱいあるよ！ まず新しい学校に慣れなくちゃ！","一つずつやってみよう。","うん！ 失敗しても次があるもんね。"],["新しい友達への期待","新しい友達、できるかな。","できるよ！ 今日もこうして話してるし！","少し安心した。","よかった！ まず挨拶からだね！"],["海音について","海音さんと同じクラスなんだ。","へえ！ どんな子？","僕の隣の席の子だよ。話してみたら、ちゃんと自分の考えを持ってるなって。","へえ、私も話してみたいな！"],["三人の共通点","海音さんも音楽に興味があるんだ。","ほんと？ じゃあ三人で話せることありそう！","部活で会えるかもね。","うん！ 楽しみが増えた！"],["放課後の過ごし方","放課後はどう過ごしたい？","部活が始まったら練習かな。友達とも話したい！","まだ校内もよく知らないしね。","少しずつ探検しよ！"],["高校生活で叶えたい目標","高校で叶えたい目標は？","好きなことに本気で挑戦する！ まずドラムをもっと上手くなりたい！","僕もギターを頑張りたい。","よし、お互い頑張ろうね！"],["これからの再会への期待","また学校で会えるといいね。","もちろん！ 見かけたら絶対声かけてよね！","うん、また話そう。","やった！ 約束ね！"]];
const E2_DEEP=[["ビートの強い曲は元気が出るね。","ね！ 朝に聴くと目が覚めるんだ。","静かな曲も聴く？","もちろん！ ゆったりした音も好きだよ。"],["同じ曲でも人によって好きなところが違うよね。","私はまずドラムの音に耳が行くんだよね。","僕はギターの音を追っちゃう。","あはは、楽器によって聴き方が違うんだね！"],["曲のどの部分が好きか考えるのも楽しい。","落ちサビから盛り上がるところとか好き！","展開が変わるとわくわくするね。","うん！ 次の一音を待っちゃう。"],["通学中は景色も違って見えるね。","わかる！ 曲によって歩くテンポまで変わる。","速い曲だと急ぎ足になるかも。","あはは、廊下では走らないようにしなくちゃ！"],["最初に楽器の音を鳴らしたとき、どうだった？","思ったより大きな音でびっくりした！","それでも続けたんだね。","うん、できることが増えるのが楽しくて。"],["観客の反応を見られるのも楽しそう。","手拍子とか掛け声とか、演奏する側も元気もらえそう！","いつか経験してみたいな。","まずは部活だね、今から楽しみ！"],["練習で苦労したところは？","右手と左手で違うリズムを刻むところ！","少しずつできるようになった？","うん！ できたときは思わずガッツポーズしたよ。"],["最初はコードを押さえるのが大変だったよ。","あれ指が痛くなりそう！","今は少し慣れたかな。","続けた成果だね！ 今度どんな音か聴きたいな。"],["音を支えるって大切だね。","テンポが揺れるとみんな困るもんね。","責任も大きいね。","うん。でもそこがドラムの面白さでもあるんだ！"],["メトロノームは少しずつ速くする？","そうそう、安定してからね！","焦ると力が入っちゃう。","私も！ 一回力を抜くの、大事だよね。"],["音の強弱も意識するんだ。","うん、全部全力で叩くとメリハリなくなっちゃう。","歌が聴こえるように支えるんだね。","そういうこと！ ちゃんと合わせられるようになりたい。"],["録音すると課題が分かるよね。","うっ、聞き返すとミスが見つかるんだよね！","でも改善につながる。","うん！ 落ち込むより練習あるのみ！"],["弦を鳴らす感覚が面白いんだ。","ドラムと全然違うね！","楽器を交換してみたら新鮮かも。","いいね！ まずは簡単なのからお願い！"],["足でリズムを取るのも難しそう。","最初は手と一緒に動いちゃうんだよね。","慣れるまでゆっくりかな。","うん、焦らず一つずつ！"],["人に聴かせるのはちょっと緊張する。","私も緊張するよ！ 最初は気楽にね。","練習の途中でもいい？","もちろん！ 完成してなくても音楽だもん。"],["一定のテンポを保てるといいな。","私もまだ練習中！ 気づくと速くなっちゃう。","一緒に合わせると気づけそう。","そうだね！ お互い聴いてみたい！"],["言葉から曲を作ることもあるよ。","へえ、歌詞で雰囲気が変わるんだ！","リズムとメロディーもつながるしね。","うわ、曲作りって奥深いなぁ。"],["スティックで音が違うんだ。","素材とか重さで感触が変わるよ！","ギターも弦の種類で変わる。","へえ！ いろいろ試したくなるね。"],["部室の雰囲気も気になる。","先輩がどんな練習してるのか見たい！","見学日を確認しよう。","うん、案内が出るの待ち遠しい！"],["見学で何を聞く？","練習できる時間と楽器のことかな！","活動内容も知りたいね。","そうだね！ 聞きたいことメモしとこうかな。"],["先輩の演奏を見てみたい。","うん、近くで見ると勉強になるよね。","質問できる雰囲気だといいな。","まずは自分から元気に挨拶するぞ！"],["どんな曲を演奏するか考えるのも楽しみ。","みんなで決めたいね！ きっと迷うけど。","練習時間も必要だね。","本番までに仕上げられるよう頑張ろ！"],["合わせる練習って初めてなんだ。","大丈夫、私も教え合いながらやりたい。","最初はゆっくりでいいよね。","うん！ 音を合わせるところから！"],["違う楽器の話も勉強になりそう。","そうそう、知らない音の世界を教えてもらえる！","部活以外でも話せたらいいね。","うん！ 休み時間とかね！"],["メンバーそれぞれの音が合うといいな。","ドラムだけじゃ曲にならないもんね。","みんなで聴き合いたい。","そういうバンド、憧れる！"],["最初は短いリフでもいいよね。","うん！ そこにビート乗せたら面白そう。","一曲にするまで時間かかりそう。","完成したときの喜びも大きいよ！"],["本番で緊張したらどうしよう。","私も絶対緊張すると思う！","でも練習して自信をつけたい。","よし、お互い頑張ろう！"],["一緒に演奏すると人柄も分かりそう。","ね！ 相手の音を聴くって大事だよね。","話すのとは違う交流だ。","うん、音で返事するみたいで面白い！"],["楽しさだけじゃなく努力も大事。","うん、上手くなったらもっと楽しくなる！","音を大切にしたいね。","私も！ そのために練習するんだ。"],["いつか観客に届けたいね。","うん！ みんなの音が一つになる瞬間が楽しみ。","まずは新入生として一歩ずつ。","あはは、第一歩は廊下で転んだけどね！"],["次は曲がり角に気をつける。","私も！ 二人で学習したね。","もう転ばないようにしよう。","うん！ 今日は一回で十分！"],["急に話しかけられると焦っちゃう。","あ、ごめん！ 私ちょっと勢いあるもんね。","悪い意味じゃないよ。","そっか！ じゃあ少しずつ慣れてね。"],["出会い方の印象が強すぎるね。","あはは、名前より先に覚えちゃいそう！","ちゃんと名前も覚えたよ。","おっ、優秀！ 私も覚えた！"],["冗談は相手も笑えるのがいいね。","そうだね！ 嫌な気持ちになったら本末転倒だもん。","お互い気楽に話そう。","賛成！"],["和音って音が重なる意味もあるよね。","そう！ 音楽の話にぴったりだよね！","覚えやすくていいな。","名前、気に入ってもらえたなら嬉しい！"],["知らない人に声かけるのは苦手で。","最初は挨拶だけでもいいじゃん！","少しずつ頑張る。","うん！ 私からも話しかけるね。"],["教室が違うと授業中は会わないね。","でも廊下ですれ違うかも！","今度はぶつからないように。","あはは！ それ大事！"],["知らない顔が多いね。","うん、名前もまだ覚えきれないよ。","まずはクラスからだね。","よし、少しずつ顔を覚えよ！"],["式の流れ、資料に書いてあったね。","うん、ちゃんと持ってきてよかった！","迷わないようにしよう。","だね、先生の案内を聞こう！"],["新しい教室も楽しみだね。","うん！ どんなクラスになるかな。","少し不安もあるけど。","最初はみんなそうかもね。"],["みんなで準備するのも楽しそう。","うん、当日までの時間も思い出になりそう！","どんな役割になるかな。","できることを見つけたいな！"],["教え合うのもいいね。","うん！ 得意な人に聞くと分かりやすいもん。","僕も苦手なところあるし。","お互い様だね！"],["お昼ごはんも楽しみだね。","あっ、そういえばお腹空いてきた！","まだ朝だよ。","あはは！ 気が早かった！"],["好みは人それぞれだよね。","そうそう！ 無理に合わせなくていいもんね。","新しい味も試したい。","少しずつなら楽しそう！"],["休日はゆっくり休むのも大切。","うん！ 練習したらちゃんと休まなくちゃ。","気分転換も必要だね。","だね！"],["趣味の話もたくさんできそう。","知らないこと聞くと面白いしね。","新しい趣味も見つけたいな。","高校生活、楽しみ増えるね！"],["海を見ると落ち着くね。","うん、風が気持ちいいと最高！","校舎からも見えるのいいな。","ちょっと得した気分だね！"],["春は桜もきれいだよね。","うん！ 新しい制服と桜っていい組み合わせ！","今日の景色、覚えておきたいな。","私も！"],["僕はもう少し落ち着いて話したいな。","それもいいじゃん！ 私、話すの好きだから。","お互いのペースでね。","うん！"],["練習の記録を残すと成長が見えるね。","あっ、それいい！ 昔できなかったところ見返したい。","少しずつ積み重ねる。","よし、頑張ろう！"],["話していて楽しいから。","もー、さらっと言うなぁ！","ご、ごめん。","謝らなくていいって！ 嬉しいから！"],["違う意見も聞けるしね。","そうそう、私が気づかないこともありそう。","僕も和音さんから学べるかも。","あはは、そんな大げさじゃなくてもいいよ！"],["無理せず話せるのっていいよね。","うん、気を遣いすぎると疲れちゃうもんね。","自然に仲良くなれたらいいな。","そうだね。"],["新しいことは失敗もあるよね。","うん！ でもやってみないと分かんないし。","できるところから。","そうそう！"],["いきなりたくさん友達を作らなくてもいいよね。","うん、少しずつ知っていけばいいよ！","まずは挨拶から。","よし！ 私も頑張る！"],["後で会えるかもしれないね。","うん！ 会ったら挨拶してみたい！","僕もまだ知り合ったばかりなんだ。","そっか、みんな初日だもんね！"],["楽器は違っても音楽が好きなのは同じだね。","うん！ いろんな話ができそう！","いつか部室で会えたらいいな。","楽しみだね！"],["放課後に校内を見て回りたい。","うん、どこに何があるか覚えたい！","迷わないようにしなくちゃ。","あはは、私も迷いそう！"],["目標があると頑張れそう。","うん！ 昨日より一歩進めたら嬉しいよね。","お互い続けよう。","約束ね！"],["次は普通に挨拶からだね。","あはは、衝突なしでね！","うん、気をつける。","また話せるといいね！"]];
const E2_END=[["騒がしくも楽しい出会い",[4,7,4,0],"あはは！ 朝から楽しかった！","騒がしい朝だったな。"],["未来の音楽仲間",[5,8,4,0],"いつか一緒に演奏できたら、絶対楽しいよね！","これから、どんな毎日が待っているんだろう。"],["笑顔がつなぐ友情",[6,6,8,0],"気を遣わず話せるっていいね！","不思議と話しやすかった。"],["不思議と気になる存在",[5,3,2,1],"なんだろう……君と話してると飽きないね！","高原和音……なんだか忘れられそうにない名前だ。"],["三人の青春の始まり",[4,5,3,0],"なんか高校生活、楽しくなりそうじゃん！","これから、どんな毎日が待っているんだろう。"],["忘れられないハプニング",[2,3,2,0],"朝からすごかったね！","入学初日から、ずいぶん騒がしいことになったな……。"],["新しい知り合い",[1,2,2,0],"また見かけたら声かけてね！","これから、どんな毎日が待っているんだろう。"],["ぎこちない自己紹介",[1,1,0,0],"ふふ、名前覚えたよ。","僕とは正反対の性格みたいだ。"],["正反対な二人",[4,6,3,0],"君と私って正反対かもね。でも、なんか面白いじゃん！","僕とは正反対の性格なのに、不思議と話しやすかった。"],["また会う日まで",[0,1,0,0],"そろそろ行こっか。またね！","これから、どんな毎日が待っているんだろう。"],["気まずい入学初日",[-2,-1,-2,0],"……とりあえず式に行こう。","入学初日から、ずいぶん騒がしいことになったな……。"],["笑顔の裏の不満",[-4,-2,-4,0],"うん。今日はここまでにしよっか。","高原和音……印象に残る名前だった。"],["すれ違う第一印象",[-2,0,-1,0],"……今度、落ち着いて話せたらいいね。","これから、どんな毎日が待っているんだろう。"],["残された誤解",[-3,-2,-3,0],"そういうつもりじゃなかったんだけどな。","入学初日から、ずいぶん騒がしいことになったな……。"],["次の機会に",[0,1,0,0],"じゃあまたね。","これから、どんな毎日が待っているんだろう。"]];
const E2_IMPRESSIONS=["優しい人","思いやりがある人","誠実な人","頼りになりそうな人","面白い人","話しやすそうな人","一緒にいると楽しそうな人","気遣いができる人","素直な人","安心できる人","照れ屋な人","慌てやすい人","不器用だけど一生懸命な人","天然な人","真面目な人","冷静な人","少し変わった人","印象に残る人","どこか気になる人","もっと知りたい人","不注意な人","頼りない人","自分勝手な人","責任感に欠ける人","失礼な人","空気が読めない人","距離感が近すぎる人","信用できるか分からない人","何を考えているか分からない人","まだ判断できない人"];
const E2_STANCES=[
["明るく冗談を返す",8,"joy","僕も朝から笑っちゃったよ。","あはは！ 面白い冗談だね！"],
["音楽の話を深めたい",10,"music","今度、もっと音楽の話をしたいな。","もちろん！ いっぱい話そ！"],
["友達として仲良くしたい",8,"friend","これからも仲良くできたら嬉しい。","うん！ こちらこそよろしく！"],
["もっと話してみたい",7,"interest","君ともっと話してみたいな。","ふふ、私も！"],
["三人でまた話したい",6,"common","海音さんも一緒に、また話そう。","いいね！ 楽しそう！"],
["素直にお礼を言う",5,"trust","話してくれてありがとう。","ううん、こちらこそ！"],
["少し照れながら返事する",0,"shy","あ、うん……。","ふふ、緊張しなくていいよ。"],
["自分のペースで話す",0,"quiet","少しずつ慣れていけたらいいな。","うん、無理しないでいこ！"],
["そろそろ式へ向かう",-2,"later","そろそろ時間かな。","あっ、そうだね。"],
["話題を変えてもう少し話す",0,"extra","",""],
["冗談が苦手だと伝える",-3,"mismatch","あんまりからかわれるのは苦手かも。","そっか、ごめん。気をつけるね。"],
["誤解を解きたい",8,"repair","さっきのこと、悪かったと思ってる。","うん。ちゃんと話してくれてありがと。"],
["相手の話を遮る",-12,"boundary","もうその話はいいよ。","……分かった。"],
["よく分からないまま返す",-8,"misunderstanding","別に、どうでもいいかな。","……そうなんだ。"],
["黙ってしまう",-7,"silence","……。","あれ？ どうしたの？"]];
const E2_RANK=n=>Math.max(0,Math.min(4,Math.floor(n/20)));
const E2_SCORE=(a,n)=>a.score=Math.max(0,Math.min(100,a.score+n));

/* Dialogue continuity pass. Schema 1 remains replayable verbatim. */
function e2Continuity(a,phase,rows){
 const set=(i,p,n,face)=>{rows[i][0]=p;rows[i][1]=n;if(face)rows[i][4]=face;};
 const low=a.score<40,high=a.score>=60;
 if(phase==='intro'){
  const after=[
   ['（ほっとして立ち上がり、床の資料を拾う。）','私も前を見てなかったしね。ありがと！'],
   ['（二人とも怪我がないことを確認し、資料を拾う。）','うん、どこも痛くないよ。君も平気そうでよかった！'],
   ['（差し出した手を彼女がつかみ、二人で立ち上がる。）','助かったぁ。あっ、資料も拾わなきゃ！'],
   ['（少し距離を取り、散らばった資料を拾う。）','もう平気だよ。君も落ち着いた？'],
   ['（立ち上がり、女子生徒の方を確認する。）','じゃあ、資料を集めよっか。'],
   ['（気まずさをごまかすように資料を拾う。）','ふふっ、ありがと。もう大丈夫だよ。'],
   ['（言葉の代わりに床の資料を拾う。）','あ、手伝ってくれるんだ。ありがと。'],
   ['（残りの資料を集め、女子生徒に渡す。）','これで全部かな。助かったよ！'],
   ['（廊下の端に寄り、資料を集める。）','うん、ここなら通れるね。'],
   ['（笑いながら散らばった資料を拾う。）','でも次はちゃんと前を見ようね！'],
   ['（資料を拾い、二人とも立ち上がる。）','私もごめんね。怪我なくてよかった！'],
   ['（少し気まずいまま資料を拾う。）','……とりあえず、怪我がなくてよかった。'],
   ['（お互いに怪我がないか確かめる。）','よし、平気だね。資料も集めよ！'],
   ['（うなずいて立ち上がり、資料を拾う。）','うん、慌てなくていいよ。'],
   ['（立ち上がり、女子生徒の様子を確認する。）','本当に平気だよ。資料も拾えば大丈夫！'],
   ['（制服を整え、落ちていた資料を拾う。）','うん、これで全部だね。'],
   ['（時計を気にしながら資料を拾う。）','まだ間に合いそう。慌てず行こうね。'],
   ['（自己紹介の途中で、床の資料に気づく。）','あっ、先に資料だけ拾っちゃおうか。'],
   ['（立ち上がって、床の資料に手を伸ばす。）','……ありがと。怪我はない？'],
   ['（足を止め、落ちた資料を拾う。）','……うん、ありがとう。'],
   ['（二人で資料を集め、廊下の端に寄る。）','これで通り道も空いたね。'],
   ['（気まずくなり、床に散った資料を拾う。）','……まあ、怪我がなかったのはよかった。'],
   ['（互いの無事を確かめて、資料を集める。）','うん、もう大丈夫。心配してくれてありがと！'],
   ['（相手の様子に合わせて立ち上がり、資料を拾う。）','うん、落ち着いたよ。ありがと！']
  ][a.opening];
  set(1,...after,'neutral');
  if(a.opening===1)set(1,'僕も大丈夫。散らばった資料、拾うね。','よかった！ じゃあ、そっちの分をお願いしてもいい？');
  if(a.opening===2)set(0,'（手を差し出す。）立てる？','うん、ありがとう。ちょっと手を貸してね。');
  if(a.opening===18)set(1,'（黙ったまま、足元に落ちた資料を拾って渡す。）','……ありがとう。とりあえず、動けるみたいでよかった。');
  set(2,'（二人で資料を揃えると、女子生徒が顔を上げた。）',low?'……私、高原和音。君は？':a.opening===17?'そうだ、まだ私の名前を言ってなかったね。高原和音！ よろしく！':'そういえば、名前まだだったね！ 私、高原和音。君は？',low?'neutral':'laugh');
  if(a.opening===17){set(3,'うん、よろしくね。',low?'うん。':'うん、覚えたよ！');}
  else set(3,'{playerName}だよ。よろしく。',low?'うん、よろしく。':'{playerGivenName}くんね！ よろしく！');
  if([11,18,19,21].includes(a.opening))set(4,'（制服の裾を整え、少し間を置く。）','……次は、お互い気をつけようね。','neutral');
  set(6,'僕はA組だよ。',low?'そっか。A組なんだね。':'近いじゃん！ 休み時間にすれ違うかもね。');
  set(7,'（和音が指先で小さくリズムを刻む。）',low?'あ、ごめん。つい癖で。ドラムの練習をしてるんだ。':'あ、またリズム取っちゃった！ 私、ドラムやってるんだ。音楽が好きでさ。','neutral');
 }
 if(phase==='mid'||phase==='extra'){
  const id=a.topics.at(-1),t=E2_TOPICS[id],d=E2_DEEP[id],extra=phase==='extra';
  // Preserve the actual answer; low affinity must not turn a question into a refusal followed by unrelated lines.
  set(0,t[1],t[2],low?'neutral':'laugh');set(1,t[3],t[4],low?'neutral':'laugh');
  set(2,d[0],d[1],'neutral');set(3,d[2],d[3],'neutral');
  if(id===7)set(1,'ロックとかをよく弾くよ。中学から独学で練習してるんだ。','へえ、ロック！ 独学で続けてるんだね。すごいじゃん！');
  if(id===14)set(0,'僕もギターを弾くんだ。いつか和音さんの演奏も聴いてみたいな。','えっ、ギター弾くんだ！ いいね、君の音も聴いてみたい！');
  if(id===28)set(2,'練習で行き詰まったときはどうしてる？','少し休んでから、できないところをゆっくりやるかな。');
  if(id===36){set(0,'さっきC組って言ってたね。教室は近いのかな。','うん、A組なら同じ学年だし、廊下で会うかもね！');}
  if(id===37)set(0,'中学校の頃と比べて、高校ってどんな感じ？','まだ初日だからかな。知らない人が多くて、少し落ち着かないかも。');
  if(id===42)set(0,'好きな食べ物は？','うーん、今はこれって一つに絞れないな。おいしいものなら元気出るよね！');
  if(id===49)set(3,'記録を見返すと自信にもなりそう。','いいね！ 昨日より進めたって分かるもん。');
  if(id===55)set(0,'同じクラスに藤井海音さんって子がいるんだ。','へえ、藤井海音さん？ どんな子？');
  if(id===56)set(0,'同じクラスに藤井海音さんって子がいるんだ。音楽の話、三人でしてみたいな。','いいね！ 私、音楽の話ならいくらでもできるよ！');
  if(id===58)set(3,'お互い自分のペースで続けようね。','うん！ 無理せず頑張ろ！');
  if(id===59)set(1,'見かけたら挨拶するね。','うん、楽しみにしてる！');
  if(id===56)set(2,'僕はギターなんだ。和音さんのドラムと合わせたら楽しそうだね。','うん！ 楽器は違っても、同じ曲を演奏できるもんね。');
  const previous=a.topics[0];
  if(extra&&[7,14].includes(previous)&&id===56)set(2,'僕のギターと和音さんのドラムなら、同じ曲を合わせられるね。','うん！ まずは曲選びからだね。');
  if(extra&&[7,56].includes(previous)&&id===14)set(0,'僕のギターと和音さんのドラム、いつか合わせてみたいな。','いいね！ まずはお互いの演奏、聴いてみようよ！');
  if(extra&&[14,56].includes(previous)&&id===7)set(0,'さっき言ったギター、始めた頃は苦戦したよ。','今はどんな曲を弾いてるの？');
  if(extra&&previous===55&&id===56)set(0,'さっきの藤井さんも交えて、三人で音楽の話ができたらいいね。','うん！ どんな曲が好きなのか聞いてみたいな！');
  if(extra&&previous===56&&id===55)set(0,'さっき話した藤井さん、今ごろ式の準備をしてるかな。','藤井さんってどんな子なの？');
  if(extra){
   set(4,'話題を変えてみてよかった。',low?'……うん。少し気分が変わったかな。':'ね！ さっきとは違う話も聞けて面白かった！');
   set(5,'（二人は廊下の端に寄り、通り道を空ける。）','そろそろ人が増えてきたね。');
   set(6,'先生の案内があったら移動しよう。','うん、聞き逃さないようにしなくちゃ。');
   set(7,'もう少し話せたね。',low?'うん。ありがとう。':'ふふっ、話してると時間が早いね！');
  }else{
   set(4,id===38?'僕だけじゃないって分かって、少し安心した。':'こうして話してると、少し緊張がほぐれるな。',low?'……そうなんだね。':'うん、初日って何かと緊張するもんね！');
   set(5,'（廊下を行き交う生徒を眺める。）','みんな新しい制服だね。');
   set(6,'そろそろ入学式の案内があるかな。','うん。先生の声、聞こえるようにしとこうね。');
   set(7,'話を聞かせてくれてありがとう。',low?'うん。':'ふふっ、こちらこそ！');
  }
 }
 if(phase==='closing'){
  const kind=a.stance[2],music=a.topics.some(i=>i<30||i===55||i===56||i===58),unresolved=['boundary','misunderstanding','silence'].includes(kind)||low;
  if(kind==='joy')set(0,'朝から二人で転ぶなんて、なかなかないよね。','あはは！ 本当だよ。次は普通に会おうね！');
  if(kind==='repair')set(0,'朝のこと、改めてごめん。','うん。ちゃんと言ってくれてありがとう。');
  if(kind==='shy')set(0,'あ、えっと……話せてよかった。','ふふっ、無理に話さなくてもいいよ。');
  if(kind==='misunderstanding')set(0,'うまく言えないけど、今はその話はいいかな。','……そっか。分かった。','neutral');
  if(kind==='music'&&!music)set(0,'さっきドラムをやってるって言ってたよね。今度、音楽の話も聞いていい？','うん、時間が合ったら話そう！');
  set(2,'（海音が廊下にやって来る。）','そろそろ行こう。……あれ、知り合い？','neutral');
  set(3,'廊下で知り合った高原和音さん。ドラムをやってるんだって。こちらは同じクラスの藤井さん。','藤井海音。よろしくね。');
  if(music||kind==='music'||kind==='common')set(4,'音楽の話なら、三人でもできそうだね。',unresolved?'そうなんだ。よろしくね。':'いいね！ また話せるといいね！',unresolved?'neutral':'laugh');
  else set(4,'和音さんはC組なんだって。',unresolved?'うん。よろしく。':'うん、C組！ よろしくね！',unresolved?'neutral':'laugh');
  set(6,'（体育館に着き、クラスごとの座席に向かう。）',E2_END[a.ending][2],unresolved?'neutral':high?'laugh':'neutral');
  set(7,'（A組の席に向かう。）',unresolved?'じゃあ、また。':'またあとでね！');
  set(8,'（入学式が始まった。）','僕はA組の席で、式の進行に耳を傾けた。');
  set(9,'（校長先生の話が続く。）','体育館には静かな時間が流れている。');
  set(10,'（式典が終わり、廊下で和音と再会した。）',unresolved?'お疲れさま。':'終わったぁ〜！ なんだか緊張しちゃった！',unresolved?'neutral':'laugh');rows[10][3]='corridor';
  set(11,'少し緊張したね。','ふふ、入学式って独特の雰囲気だね。');rows[11][3]='corridor';
  set(12,'（和音が海音の隣に立つ。）',unresolved?'そろそろ教室に戻るね。':'朝はびっくりしたけど、無事に式が終わってよかったね！',unresolved?'neutral':'laugh');rows[12][3]='corridor';
  set(13,'これから高校生活が始まるんだね。',unresolved?'そうだね。':high?'なんか楽しみになってきた！':'うん、そうだね。');
  set(14,'そろそろ教室に戻ろうか。',unresolved?'うん。じゃあね。':high?'うん！ また会ったら話そうね！':'うん、またね。',unresolved?'neutral':'shy');
  set(15,'またね。',unresolved?'（和音は軽く会釈して、C組へ戻った。）':'（和音は手を振り、C組へ戻った。）');
  set(16,unresolved?'朝は少し気まずくなっちゃったな。':'和音さん、元気な子だね。',unresolved?'そっか。次に会ったとき、落ち着いて話せるといいね。':music||kind==='music'||kind==='common'?'うん。ドラムやってるんだね。':'うん。C組なんだね。');
  set(17,music||kind==='music'||kind==='common'?'軽音楽部で会えるかもしれないね。':'廊下でまた会うかもしれないね。',unresolved?'そうだね。無理に急がなくてもいいんじゃない？':'そうだね。また機会があれば話せるといいね。');
  set(18,'（A組の教室に戻る。）',E2_END[a.ending][3]);
  set(19,'（教室の自分の席に着いた。）','これから、新しい高校生活が始まる。');
 }
 return rows;
}

function e2Blank(schema=2){return {schema,status:'active',phase:'opening',score:50,opening:null,topics:[],stance:null,ending:null,known:false,block:[],cursor:0,history:[],log:[],applied:null,carry:null}}
function e2Block(a,phase,rows){if(a.schema===2)rows=e2Continuity(a,phase,rows);a.phase=phase;a.cursor=0;a.block=rows.map(r=>({p:r[0],n:r[1],who:r[2]||'kazune',scene:r[3]||'corridor',face:r[4]||'neutral'}));return true}
function e2Tags(a){return [E2_OPEN[a.opening]?.[4],...a.topics.map(i=>i<30?'music':i===30||i===33?'joy':i===35||i===38||i===52?'trust':i===50||i===56?'common':'friend'),a.stance?.[2]].filter(Boolean)}
function e2Impressions(a){const x=new Set([E2_OPEN[a.opening]?.[5]||'まだ判断できない人']),n=a.score,t=e2Tags(a);if(n>=60){x.add('話しやすそうな人');x.add('もっと知りたい人')}if(n>=80){x.add('一緒にいると楽しそうな人');x.add('どこか気になる人');x.add('印象に残る人')}if(t.includes('trust'))x.add('思いやりがある人');if(t.includes('joy'))x.add('面白い人');if(t.includes('boundary'))x.add('距離感が近すぎる人');if(t.includes('misunderstanding'))x.add('信用できるか分からない人');if(t.includes('silence'))x.add('責任感に欠ける人');if(a.opening===16)x.add('不注意な人');if(a.opening===6&&n<40)x.add('頼りない人');if(a.opening===9)x.add('天然な人');if(n>=60&&t.includes('repair'))x.add('誠実な人');if(n>=60&&t.includes('friend'))x.add('話しやすそうな人');if(a.opening===13)x.add('何を考えているか分からない人');if(n<20)x.add('失礼な人');if(n<40)x.add('まだ判断できない人');return [...x]}
function e2Ending(a){const t=a.stance[2],n=a.score;if(t==='boundary')return n<60?11:14;if(t==='misunderstanding')return n<60?13:14;if(t==='silence')return n<40?12:7;if(t==='mismatch')return n<40?10:8;if(t==='later')return n<40?14:9;if(n>=60){return ({joy:0,music:1,trust:2,interest:3,common:4,friend:2,repair:2,shy:7,quiet:8})[t]??5}if(n<20)return 10;if(n<40)return 12;return ({joy:5,music:6,trust:6,friend:6,interest:5,common:8,shy:7,quiet:7,repair:14})[t]??5}
function e2RankReply(a,t){const r=E2_RANK(a.score);return [ '……ごめん、今はその話を続ける気分じゃない。','うん、そうなんだね。','へえ！ '+t[4],'ふふ、'+t[4],'わあ！ '+t[4]+' また聞かせてね！'][r]}
function e2Do(a,k,v){if(a.status!=='active')return false;let ok=false;
if(k==='opening'&&a.phase==='opening'&&Number.isInteger(v)&&E2_OPEN[v]){const o=E2_OPEN[v];a.opening=v;E2_SCORE(a,o[1]);const low=a.score<40;ok=e2Block(a,'intro',[[o[2],o[3],'kazune','corridor',low?'angry':'surprise'],['（二人は立ち上がり、散らばった資料を集めた。）','よし、怪我はなさそう！','kazune','corridor'],['（女子生徒が明るく笑った。）','私、高原和音！ かずねって呼んでいいよ。君は？','kazune','corridor','laugh'],['{playerName}だよ。よろしく。',low?'うん、よろしく。':'{playerName}くんね！ よろしく！','kazune','corridor'],['（制服の裾を整える。）',low?'次はお互い気をつけよう。':'あはは！ 入学初日からこんな出会い方するなんて、面白すぎない？','kazune','corridor',low?'neutral':'laugh'],['もうすぐ入学式だね。','そうだね。私はC組なんだ！','kazune','corridor'],['僕はA組だよ。',low?'そっか。':a.score>=60?'近いじゃん！ 君ってさ、からかいがいがあるよね！':'近いじゃん！','kazune','corridor'],['（和音が指先でリズムを刻んでいる。）','あっ、ついリズム取っちゃった。何の話しようか？','kazune','corridor','shy']])}
else if(k==='topic'&&['topic','topic2'].includes(a.phase)&&Number.isInteger(v)&&E2_TOPICS[v]&&!a.topics.includes(v)){const t=E2_TOPICS[v];a.topics.push(v);E2_SCORE(a,v<30?8:5);const low=a.score<40,second=a.phase==='topic2';ok=e2Block(a,second?'extra':'mid',[[t[1],low?'……'+t[2].replace(/[！!]/g,'。'):t[2],'kazune','corridor',low?'neutral':'laugh'],[t[3],e2RankReply(a,t),'kazune','corridor',low?'neutral':'laugh'],[E2_DEEP[v][0],low?'……そうだね。':E2_DEEP[v][1],'kazune','corridor'],[E2_DEEP[v][2],low?'うん。':E2_DEEP[v][3],'kazune','corridor'],['今日はちょっと緊張してたんだ。','入学初日だもんね。','kazune','corridor'],['（廊下を行き交う生徒を眺める。）','みんな新しい制服だね。','kazune','corridor'],['そろそろ移動する人も増えてきた。','時間、見ておこうか。','kazune','corridor'],['話せてよかった。',low?'……うん。':'なんか話し始めると止まらないね！','kazune','corridor',low?'neutral':'laugh']])}
else if(k==='stance'&&a.phase==='stance'&&Number.isInteger(v)&&E2_STANCES[v]){if(v===9){if(a.topics.length>=2)return false;a.phase='topic2';ok=true}else{a.stance=[...E2_STANCES[v]];E2_SCORE(a,a.stance[1]);a.ending=e2Ending(a);const low=a.score<40,high=a.score>=60;ok=e2Block(a,'closing',[[a.stance[3],a.stance[4],'kazune','corridor',low?'neutral':'laugh'],['（先生が入学式への移動を促す。）','あっ、式が始まる！','kazune','corridor','surprise'],['（海音が廊下に現れた。）','そろそろ行こう。……あれ、知り合い？','amane','corridor'],['こちらは高原和音さん。','藤井海音。よろしくね。','amane','corridor'],['海音さんも音楽に興味があるんだ。',high?'わっ、そうなの？ 今度お話ししよ！':'そうなんだ。よろしくね。','kazune','corridor',high?'laugh':'neutral'],['三人で会場に向かおう。','うん、行こう！','kazune','corridor'],['（体育館に着き、それぞれの座席を探す。）',E2_END[a.ending][2],'kazune','gym',high?'laugh':'neutral'],['（席に着く。）',high?'またあとでね！':'じゃあ、また。','kazune','gym'],['（入学式が始まった。）',low?'和音は前を向いて式に集中している。':'ふと視線が合うと、和音が小さく微笑んだ。','narrator','gym'],['（校長先生の話が続く。）',low?'静かな時間が流れる。':'朝のことを思い出したらしく、和音は笑いをこらえている。','narrator','gym'],['（式典が終わり、生徒たちが立ち上がる。）',low?'お疲れさま。':'終わったぁ〜！ 校長先生の話、長くなかった？','kazune','gym',low?'neutral':'laugh'],['少し緊張したね。','ふふ、入学式って独特の雰囲気だね。','amane','gym'],['（海音も合流する。）',low?'朝はびっくりしたね。':'あはは！ 朝のこと、思い出しちゃった！','kazune','gym',low?'neutral':'laugh'],['これから高校生活が始まるんだね。',high?'なんか高校生活、楽しくなりそうじゃん！':'そうだね。','kazune','corridor'],['そろそろ教室に戻ろうか。',high?'あーあ、もう戻る時間かぁ。 また会ったら絶対話しかけてよね！ 約束！ 今日はびっくりしたね！':'じゃあね、また。','kazune','corridor',high?'shy':'neutral'],['またね。',low?'（和音は小さく手を振り、C組へ戻った。）':'（和音は明るく手を振り、C組へ戻った。）','narrator','corridor'],['和音さん、元気な子だね。','うん。音楽が好きなんだね。','amane','corridor'],['軽音楽部で会えるかもしれないね。','そうだね。また三人で話せたらいいね。','amane','corridor'],['（A組の教室に戻る。）',E2_END[a.ending][3],'player','classroom'],['（新しい学校生活が始まる。）',high?'入学初日に新しい知り合いができた。':'これから、どんな毎日が待っているんだろう。','player','classroom']])}}
else if(k==='next'&&a.block[a.cursor]){const row=a.block[a.cursor++];a.history.push({...row,rank:E2_RANK(a.score)});if(a.phase==='intro'&&a.cursor>=3)a.known=true;if(a.cursor===a.block.length){const phase=a.phase;a.block=[];a.cursor=0;if(phase==='intro')a.phase='topic';else if(phase==='mid'||phase==='extra')a.phase='stance';else if(phase==='closing'){a.phase='result';a.status='result'}}ok=true}
if(ok)a.log.push([k,v]);return ok}
function e2Clean(raw){if(!raw||![1,2].includes(raw.schema)||!Array.isArray(raw.log)||raw.log.length>100)return null;const a=e2Blank(raw.schema);for(const x of raw.log)if(!Array.isArray(x)||!e2Do(a,x[0],x[1]))return null;if(a.status==='result'){if(!Array.isArray(raw.applied)||raw.applied.length!==4||raw.applied.some(x=>!Number.isInteger(x)||Math.abs(x)>15))return null;a.applied=[...raw.applied];a.carry=e2Carry(a);const c=raw.carry||{};for(const k of ['visits','lastDay','repairCount','closeness','comfort','interest','initiative','crushExperience'])if(Number.isInteger(c[k]))a.carry[k]=Math.max(k==='lastDay'?-1:0,Math.min(k==='visits'||k==='lastDay'||k==='repairCount'?100000:k==='initiative'?3:100,c[k]));if(typeof c.unresolved==='boolean')a.carry.unresolved=c.unresolved;if(typeof c.lastTopic==='string'&&c.lastTopic.length<40)a.carry.lastTopic=c.lastTopic;if(raw.status==='completed'){a.status='completed';a.phase='completed'}}return a}
function e2Carry(a){return {metAt:480,ending:a.ending,impressions:e2Impressions(a),topics:[...a.topics],opening:a.opening,commonMusic:a.topics.some(i=>i<30),contact:false,unresolved:a.score<40||[10,11,12,13].includes(a.ending),visits:0,lastDay:-1,repairCount:0,closeness:e2Metrics(a)['親近感'],comfort:e2Metrics(a)['安心感'],interest:e2Metrics(a)['主人公への興味'],initiative:e2Metrics(a)['和音から話しかける頻度'],crushExperience:e2Metrics(a)['将来的な恋愛への影響'],lastTopic:null}}
function e2Metrics(a){const tags=e2Tags(a),has=t=>tags.includes(t)?1:0,n=a.score,positive=Math.max(0,n-50),negative=Math.max(0,50-n),music=has('music'),common=has('common'),trust=has('trust')+has('repair'),boundary=has('boundary'),quiet=has('quiet'),shy=has('shy'),bad=has('mismatch')+has('misunderstanding')+has('silence'),joy=has('joy'),interest=has('interest'),friend=has('friend'),clip=v=>Math.round(Math.max(0,Math.min(100,v))),reward=a.ending===null?[0,0,0,0]:E2_END[a.ending][1],ap=a.applied||reward;
const v=[ap[0],ap[1],ap[2],30+positive*.8+trust*8-negative*.5,40+positive*.8+interest*12+music*8,ap[3],35+music*20+common*20+positive*.5,45+trust*12+positive*.65-negative*.8-boundary*14,45+positive*.9+joy*16-bad*6,40+positive+music*10+joy*10,48-positive*.5+negative*.7+shy*12+boundary*8,38-positive*.45+negative*.8+bad*9,25+shy*18+interest*8+boundary*8,18+common*16+music*15+joy*12,25+negative*.7+bad*12+boundary*15,10+negative*.8+boundary*25+bad*12,35+negative*.7+boundary*18+bad*8-trust*10,35+positive*.8+friend*10+common*8,30+positive*.85+trust*10-boundary*15,40+positive*.8+music*10-quiet*12-negative*.6,38+positive*.8+interest*10+common*8,45+positive*.8+trust*10-negative*.6,55-positive*.7+boundary*18+negative*.5-trust*10,35+positive+friend*8+music*8-negative*.5, n,40+music*18+common*10+positive*.6,Math.min(100,(music+common)*25+positive*.5),35+trust*12+common*12+positive*.5,40+trust*15+positive*.7-negative*.5,20+Math.abs(n-50)*.8+interest*10+music*8,a.history.length,35+positive*.8+friend*8-negative*.6,Math.abs(n-50),positive-negative, n>=60?'親しげ':n<40?'慎重':'自然',n>=80?3:n>=60?2:n>=40?1:0,a.topics.length,e2Impressions(a).join('・'),30+positive*.9+friend*10-negative*.5,Math.max(0,Math.round(positive/10))+Math.max(0,ap[3])];
return Object.fromEntries(E1_SPEC.metrics.map((k,i)=>[k.replaceAll('海音','和音'),[0,1,2,5,30,33,34,35,36,37,39].includes(i)?v[i]:clip(v[i])]))}
/* integration */
function installEvent0002(){
 const txt=x=>playerText(state,x);
 const active=()=>state?.event0002&&['active','result'].includes(state.event0002.status)?state.event0002:null;
 const begin=s=>{if(!s.event0002&&s.event0001?.status==='completed'&&s.elapsed===480&&CLASSROOM_IDS.includes(s.location)&&!s.relations.kazune.player.met){s.event0002=e2Blank();return true}return false};
 const baseValidate=validate;validate=function(s){const raw=s.event0002,v=baseValidate(s);if(raw){const a=e2Clean(raw);if(!a||a.status!=='completed'&&(v.elapsed!==480||!CLASSROOM_IDS.includes(v.location)))throw Error('EVENT 0002 保存内容が不正です');v.event0002=a}return v};
 function apply(s,a){if(a.status!=='result'||a.applied)return false;const r=s.relations.kazune.player,rev=s.relations.player.kazune;a.applied=['affection','friendship','trust','love'].map((k,i)=>{const before=r[k];r[k]=clamp(before+firstEncounterDelta(E2_END[a.ending][1])[i]);return r[k]-before});r.met=rev.met=true;a.carry=firstEncounterCarry(e2Carry(a));const em=s.npcs.kazune.emotions,m=e2Metrics(a);em.happiness=clamp(em.happiness+Math.round((m['喜び']-45)/10));em.stress=clamp(em.stress+Math.round((m['緊張']-48)/10));em.anger=clamp(em.anger+Math.round((m['不快感']-10)/15));remember(s.npcs.kazune,480,'最初の狂想曲：'+E2_END[a.ending][0]+'／'+e2Impressions(a).join('・'),'player');const rec=personConversation(s,'kazune'),topic=a.carry.commonMusic?'hobby':'greet',result=a.score>=60?'positive':a.score<40?'negative':'neutral',entry={id:'kazune',topic,minute:480,location:s.location,line:playerText(s,E2_OPEN[a.opening][2]),reply:E2_END[a.ending][2],result,affection:a.applied[0],friendship:a.applied[1],trust:a.applied[2]};rec.history.push(entry);rec.total++;rec.counts[topic]=(rec.counts[topic]||0)+1;if(rec.day!==0){rec.day=0;rec.daily={}}rec.daily[topic]=(rec.daily[topic]||0)+1;if(result==='positive')rec.lastPositive=topic;if(result==='negative')rec.lastNegative=480;s.conversation.history.push(entry);s.conversation.last=entry;s.npcs.kazune.counters.talks++;collect(s);return true}
 const stages={
  corridor:{place:'classhall',label:'1年生教室前・廊下',time:480,art:'assets/backgrounds/dialogue/e2-corridor.webp'},
  gym:{place:'gym',label:'体育館・入学式',time:490,art:'assets/backgrounds/dialogue/e2-ceremony.webp'},
  classroom:{place:'classroom',label:'1年A組',time:510}
 };
 function stageFor(a){
  const scene=a.block[a.cursor]?.scene||(a.status==='result'?'classroom':'corridor');
  const stage=stages[scene];
  return {...stage,url:stage.art||roomArt(stage.place,stage.time)};
 }
 let rendered=false,artKey='',spriteKey='';
 function action(k,v){if(storageBusy||pendingCut)return;const a=active();if(!a||!e2Do(a,k,v))return;if(a.status==='result')apply(state,a);save(true);
  const {url}=stageFor(a);
  if(url===artKey)draw();else cutWhenReady([url],draw)}
 function draw(){const a=active();if(!a)return;cancelCut();e1CleanupPro();if(e1Rendered){e1Rendered=false;$('game').classList.remove('obd-event0001');$('sceneArt').dataset.e1='';$('sceneArt').dataset.key='';$('scenePerson').dataset.key=''}showGame();audioStop();rendered=true;$('nav').hidden=true;const p=$('panel'),art=$('sceneArt'),person=$('scenePerson');$('game').classList.add('obd-event0001');document.body.classList.toggle('large',state.settings.largeText);$('date').textContent='2027年4月7日（水）';$('grade').textContent='高校1年・入学式の朝';$('clock').textContent='08:00';$('status').textContent='';$('dialogue').onclick=null;$('dialogue').style.fontStyle='';
 const row=a.block[a.cursor],id=row?.who||(a.status==='result'?'narrator':'kazune'),face=row?.face||'surprise';
 const {place,label,time,url}=stageFor(a);
 $('place').textContent=label;
 if(artKey!==url||!art.dataset.e2||!art.querySelector('img')){
  paintScene(art,place,time,state.settings.effects,url);
  const img=art.querySelector('img'),fallback=roomArt(place,time);
  if(img&&fallback&&fallback!==url)img.onerror=()=>{
   if(art.contains(img))paintScene(art,place,time,state.settings.effects,fallback);
  };
  artKey=url;art.dataset.e2='yes';
 }
 const next=a.block.slice(a.cursor+1).find(f=>f.scene!==row?.scene);
 if(next)bufferArt(stages[next.scene].art||roomArt('classroom',510));
 const personData=PEOPLE.find(x=>x.id===id),key=id+':'+face+':'+a.known;if(spriteKey!==key||!person.firstChild){person.replaceChildren();if(personData){const fi=Math.max(0,faceChoices(id).findIndex(f=>f.key===face));const sprite=castImage(personData,fi,false,false,'uniform',true);if(id==='kazune'&&!a.known)sprite.querySelector('img')?.setAttribute('alt','女子生徒');person.append(sprite)}spriteKey=key}
 p.replaceChildren();head(p,'最初の狂想曲','EVENT 0002｜'+a.history.length+'往復');const control=(label,k,v)=>btn(label,()=>action(k,v),'choice');
 if(a.phase==='opening'){$('speaker').textContent='女子生徒';$('dialogue').textContent=E2_COLLISION_REPLY;p.append(node('small','どう反応しよう？'));E2_OPEN.forEach((o,i)=>p.append(control(o[0].replaceAll('和音','相手'),'opening',i)))}
 else if(['topic','topic2'].includes(a.phase)){$('speaker').textContent='高原和音';$('dialogue').textContent=a.schema===2?(a.phase==='topic2'?'じゃあ、違う話もしよっか？':'式まで少し時間があるね。何か話さない？'):'ねえ、何の話しよっか？';for(const [label,start] of [['音楽・楽器',0],['学校生活・日常',30]]){const d=node('details',undefined,'card');d.append(node('summary',label+'（30話題）'));E2_TOPICS.slice(start,start+30).forEach((t,j)=>{if(!a.topics.includes(start+j))d.append(control(t[0],'topic',start+j))});p.append(d)}}
 else if(a.phase==='stance'){$('speaker').textContent='高原和音';$('dialogue').textContent=a.schema===2?'そろそろ式に行く時間かな。どうする？':'そろそろどうしよっか？';E2_STANCES.forEach((t,i)=>{if(i!==9||a.topics.length<2)p.append(control(t[0],'stance',i))})}
 else if(a.status==='result'){$('speaker').textContent='ナレーション';$('dialogue').textContent='最初の狂想曲 — '+E2_END[a.ending][0];p.append(node('h3',E2_END[a.ending][0]),node('p','第一印象：'+e2Impressions(a).join('・')),node('small','評価 '+['D','C','B','A','S'][E2_RANK(a.score)]+' / '+a.score),btn('教室から学校生活を始める',()=>{if(storageBusy)return;apply(state,a);a.status='completed';a.phase='completed';if(state.elapsed===480)tick(state,30);state.speaker='ナレーション';state.dialogue='入学式が終わった。新しい学校生活が始まる。';save(true);tab='action';render()},'primary'))}
 else if(row){$('speaker').textContent=id==='player'?'僕':id==='narrator'?'ナレーション':id==='amane'?'藤井海音':a.known||a.phase==='intro'&&a.cursor===2?'高原和音':'女子生徒';$('dialogue').textContent=txt(row.n);p.append(...(id==='kazune'?[node('small',row.face==='laugh'?'（満面の笑顔）':row.face==='shy'?'（恥ずかしそうに目をそらす）':row.face==='angry'?'（表情を曇らせる）':row.face==='surprise'?'（驚いた表情）':'（落ち着いた表情）','muted')]:[]),btn('次へ',()=>action('next',null),'primary'));$('dialogue').onclick=()=>action('next',null)}
 p.append(btn('途中セーブ',()=>save(true)),btn('タイトルへ（保存）',async()=>{await save(true);show('title')}));if(a.phase==='opening')presentTurns('e2:arrival',[{speaker:'ナレーション',line:E2_COLLISION_TEXT}]);else presentPair('e2',a,row);p.scrollTop=0;
 }
 const baseRender=render;render=function(){if(!proActive()&&!e1Active()&&state){if(begin(state))save(true);if(active()){draw();return}}if(rendered){rendered=false;artKey='';spriteKey='';$('game').classList.remove('obd-event0001');$('sceneArt').dataset.e2='';$('sceneArt').dataset.key='';$('sceneArt').dataset.mobKey='';$('scenePerson').dataset.key='';$('scenePerson').replaceChildren();$('dialogue').onclick=null;$('nav').hidden=false}return baseRender()};
 const basePanel=renderPanel;renderPanel=function(){if(active())return draw();return basePanel()};
 const baseCollection=renderCollection;renderCollection=function(p){baseCollection(p);const a=state.event0002;if(a?.status!=='completed')return;const d=node('details',undefined,'card');d.append(node('summary','EVENT 0002｜最初の狂想曲・'+E2_END[a.ending][0]),node('small','2027年4月7日／'+e2Impressions(a).join('・')));for(const row of a.history)d.append(node('p',txt(row.p)),node('p',({kazune:'高原和音',amane:'藤井海音',player:'僕',narrator:'ナレーション'})[row.who]+'：'+txt(row.n)));p.append(d)};
 const baseReply=personalReply;personalReply=function(s,id,topic,out,rec){out=baseReply(s,id,topic,out,rec);const a=s.event0002,c=a?.carry;if(id!=='kazune'||a?.status!=='completed'||!c)return out;const day=Math.floor(s.elapsed/DAY),positive=out.result==='positive';if(topic==='greet'&&c.lastDay!==day)out.reply=c.unresolved?'……おはよう。今日は落ち着いて話そうね。':c.visits%2===0?'あっ！ '+playerText(s,'{playerGivenName}')+'くんじゃん！ また会えたね！':'今日はちゃんと前見て歩いてる？ あはは！';if(topic==='hobby'&&c.commonMusic&&positive)out.reply='入学式の日に音楽の話したよね！ 最近どんな曲弾いてる？';if(topic==='memory'&&out.result!=='negative'){const t=E2_TOPICS[c.topics[0]];out.reply=(c.unresolved?'朝は気まずかったね。':'あの日、廊下でぶつかったの覚えてる？')+(t?' 「'+t[0]+'」の話もしたよね。':'')};if(topic==='apology'&&positive&&c.unresolved){c.unresolved=false;c.repairCount++;out.reply='うん。ちゃんと話してくれてありがとう！ また少しずつ話そ。'}if(!['space','bye'].includes(topic)){c.visits++;c.lastDay=day;c.lastTopic=topic;const d=positive?2:out.result==='negative'?-3:0;c.closeness=clamp(c.closeness+d);c.comfort=clamp(c.comfort+d);c.interest=clamp(c.interest+d);if(positive)c.crushExperience=clamp(c.crushExperience+1)}return out};
}
