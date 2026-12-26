/* EVENT 0007 指先のプレリュード — standalone deterministic first encounter. */
(function(root){
'use strict';
const TITLE='指先のプレリュード', PERSON='satsuki', PLACE='library';
const GROUPS=['数学・学習内容','勉強方法・学習習慣','学校生活・図書室','読書・趣味・特技','性格・価値観','友達・人間関係','食べ物・日常生活','過去・思い出','将来の夢・目標','今後の交流・再会'];
const START=[0,20,35,45,55,65,75,80,85,95,100];
const TOPICS=[
['数学Ⅰの参考書について','この参考書、使いやすそう？','例題の後に練習問題があるから、理解を確かめやすそうね。'],
['参考書を選んだ理由','どうしてこの本を選んだの？','説明の順序が整理されているから。目次も見やすいの。'],
['数学が好きかどうか','数学は好き？','筋道を立てて答えにたどり着くところが好きよ。'],
['数学の得意・苦手分野','数学で難しいと感じる分野はある？','条件を読み落とすことはあるわ。得意でも確認が必要ね。'],
['数と式','式の整理のコツってある？','同類項をまとめて、符号を一つずつ確かめることね。'],
['因数分解','因数分解はどう考える？','展開した結果を逆にたどると考えやすいわ。'],
['平方根','平方根の扱いは？','平方根の記号と、二乗した値の関係を確認しておきたいわね。'],
['一次不等式','不等式で気をつけることは？','負の数を掛けたり割ったりすると不等号が逆になるわ。'],
['集合と命題','集合と命題はどう整理する？','条件を言葉だけでなく集合の関係でも考えるといいわね。'],
['二次関数','二次関数の見方を知りたいな。','平方完成すると頂点が読み取りやすくなるわ。'],
['二次関数のグラフ','グラフを描くとき何から見る？','軸と頂点、それから開く向きを確認するの。'],
['最大値・最小値','最大値や最小値はどう求める？','定義域と頂点、端点を確認することが大切ね。'],
['図形と計量','図形の問題はどう解く？','分かっている長さと角度を図に書き込んでみましょう。'],
['三角比','三角比を覚えるコツは？','直角三角形で、角に対する辺の比を意識するの。'],
['データの分析','データを見るときに大事なことは？','平均だけでは散らばり方が分からないこともあるわ。'],
['数学の公式の覚え方','公式はどうやって覚える？','できれば導き方を理解してから練習に使いたいわね。'],
['問題の解き方の違い','違う解き方を比べるのも面白いね。','ええ。答えが同じでも発想が違うと勉強になるわ。'],
['計算ミスへの対処','計算ミスを減らすには？','途中式を残して、どこで間違えたか見つけられるようにするの。'],
['数学を学ぶ意味','数学を学ぶ意味って何だろう？','根拠を明確にする練習にもなると思うわ。'],
['一緒に練習問題を考える','練習問題を一問、一緒に考えてみない？','一問ならいいわ。考え方も比べてみましょう。'],
['普段の勉強時間','普段どれくらい勉強するの？','時間だけでなく、その日に終える内容を決めているわ。'],
['予習の方法','予習はどんなふうにする？','まず見出しを読んで、疑問点を残しておくの。'],
['復習の方法','復習で意識してることは？','何も見ずに説明できるか確かめるようにしているわ。'],
['ノートのまとめ方','ノートはどうまとめているの？','色を分けすぎず、重要な点だけ見つけやすくするの。'],
['参考書の活用方法','参考書はどう使ってる？','分からなかったところに印を付けて、後で戻るわ。'],
['問題集の選び方','問題集を選ぶ基準は？','今の理解度に合うかと、解説が十分かどうかね。'],
['暗記の方法','暗記がうまくいかないときは？','間隔を空けて思い出す練習をするといいと思うわ。'],
['集中力を保つ方法','集中するコツはある？','机の上を片付けて、今やることを一つに絞るの。'],
['勉強へのモチベーション','やる気が出ない日はどうする？','短い課題から始めるわ。無理に全部やろうとはしないの。'],
['学習計画の立て方','勉強の計画はどう立てる？','期限から逆算して、予定が崩れた時の余白も作るわ。'],
['苦手科目の克服','苦手な科目はどう克服する？','苦手な箇所を小さく分けると取り組みやすいわね。'],
['得意科目の伸ばし方','得意科目を伸ばすには？','基本を確認しながら、少し難しい問題にも挑戦したいわ。'],
['定期試験への準備','試験の準備は早めに始める？','範囲が分かったら、復習する日を確保しておきたいわね。'],
['勉強中の休憩','休憩はどう取る？','集中が途切れる前に少し休む方が効率的だと思うわ。'],
['人に教えることの難しさ','教えるのって難しいよね。','自分が分かることと相手に伝わることは別なのよね。'],
['入学式の感想','入学式はどうだった？','新しい環境に慣れるまでは少し緊張しそうね。'],
['新しいクラス','クラスには慣れた？','まだ顔と名前を覚えているところよ。'],
['担任の先生','担任の先生の印象は？','授業や話を聞いてから少しずつ知りたいわ。'],
['クラスメイト','クラスの人と話した？','挨拶から始めているところね。'],
['高校生活の第一印象','高校生活ってどんな印象？','自分で管理することが増えた気がするわ。'],
['図書室を利用する理由','図書室にはよく来る？','静かに勉強できるし、資料も探せるから便利ね。'],
['お気に入りの校内施設','校内で気になる場所は？','まずは図書室と自習できる場所を覚えたいわ。'],
['放課後の過ごし方','放課後は何をすることが多い？','その日の課題を確認してから予定を決めるわ。'],
['部活動・委員会への関心','部活や委員会は気になる？','実際の活動内容を見てから考えたいわね。'],
['高校の授業への期待','どんな授業が楽しみ？','今まで学んだことがどう広がるのか楽しみね。'],
['好きな本のジャンル','どんな本に興味がある？','知識を整理してくれる本は手に取りやすいわ。'],
['読書の楽しさ','読書のどんなところが面白い？','自分だけでは思いつかない視点に出会えるところね。'],
['印象に残った本','印象に残る本ってある？','一冊に絞るのは難しいわ。内容を振り返れる本がいいわね。'],
['本を選ぶ基準','本は何を見て選ぶ？','目次と説明の読みやすさを確認することが多いわ。'],
['休日の趣味','休日は何をしているの？','文房具を見たり、勉強の整理をしたりするの。'],
['音楽鑑賞','音楽を聴くことはある？','気分を切り替えたい時に聴くのもいいわね。'],
['主人公のギター経験','僕はギターを弾くんだ。','楽器の練習も積み重ねが大切なのね。'],
['映画・映像作品','映画はどういう作品が気になる？','新しい視点を得られる作品は興味深いわね。'],
['知識を増やす楽しさ','新しいことを知るのは楽しいね。','知らなかったことがつながる瞬間は嬉しいわ。'],
['新しく挑戦したい趣味','新しい趣味を始めるなら？','予定に余裕ができたら、興味のあるものを試してみたいわ。'],
['真面目に取り組む理由','真面目に取り組むのは大切だね。','納得できる結果を得るために、過程も大切にしたいの。'],
['努力することの意味','努力する意味って何だと思う？','結果だけでは見えない成長もあると思うわ。'],
['完璧を目指すこと','完璧を目指しすぎることはある？','全部計画通りにしたくなる時もあるけれど、余裕も必要ね。'],
['失敗への向き合い方','失敗したときはどうする？','原因を確かめて、次に変えられることを考えるわ。'],
['自分の長所','長所は何だと思う？','計画を立てて取り組むことは比較的得意かもしれないわ。'],
['自分の短所','短所を考えることってある？','予定にこだわりすぎないようにしたいと思っているわ。'],
['大切にしている価値観','大切にしたい考え方はある？','誠実に取り組むことと、人の考えを尊重することね。'],
['理性と感情について','理性と感情はどちらも大切だよね。','ええ。理由を考えることと気持ちを無視しないことは両立できるわ。'],
['他人と自分を比較すること','人と比べてしまうことはある？','参考になることもあるけれど、自分の進歩も見たいわね。'],
['自分らしく生きること','自分らしさって何だろう？','人の期待だけでなく、自分で納得して選ぶことかしら。'],
['友達の作り方','友達を作るときはどうする？','無理に急がず、挨拶や共通の話題から始めたいわ。'],
['初対面の人への接し方','初対面って少し緊張するよね。','ええ。相手が話しやすい距離を保ちたいわね。'],
['理想の友人関係','どんな友人関係がいいと思う？','お互いの時間と考えを尊重できる関係ね。'],
['人を信頼すること','信頼ってどうやってできるんだろう？','小さな言葉と行動が一致することの積み重ねだと思うわ。'],
['適切な距離感','距離感って大事だよね。','相手が答えたくないことまで聞かないようにしたいわ。'],
['一人で過ごす時間','一人の時間も必要だよね。','考えを整理したり休んだりする時間は大切ね。'],
['人に頼ること','人に頼るのは難しいこともあるね。','自分だけで抱え込まないことも必要だと思うわ。'],
['困っている人への接し方','困っている人にはどう接する？','まず、手伝いが必要か聞くのがいいわね。'],
['意見が異なるときの対応','意見が違うときはどうする？','理由を聞いてから、自分の考えを伝えたいわ。'],
['お互いを高め合う関係','互いに成長できる関係っていいね。','競い合うだけではなく、支え合えるといいわね。'],
['好きな食べ物','好きな食べ物ってある？','食事の話もいいわね。好みはその日の気分にもよるわ。'],
['好きな飲み物','勉強の休憩には何を飲む？','落ち着いて飲めるものがいいわね。ここでは飲食のルールに従いましょう。'],
['勉強中のおやつ','休憩のおやつはどう思う？','休む時に楽しむのはいいわね。図書室では食べないようにしましょう。'],
['朝の過ごし方','朝はどう過ごしているの？','予定と持ち物を確認してから出かけるわ。'],
['帰宅後の生活習慣','帰ったらまず何をする？','翌日の予定を確認して、必要なことを整理するの。'],
['幼少期の興味・関心','小さい頃から勉強に興味があった？','知らないことを調べるのは楽しいと感じるわ。昔の話はまた少しずつね。'],
['小学校時代の思い出','小学校のことを覚えてる？','懐かしいわね。今日はあまり昔の話は広げなくてもいいかしら。'],
['中学校時代の勉強','中学と高校の勉強は違うね。','高校では自分で考えて学ぶ場面も増えそうね。'],
['印象に残った学習経験','学習で印象に残る瞬間は？','分からなかったことが、順を追って理解できた時ね。'],
['高校入学前の気持ち','入学前はどんな気持ちだった？','準備を整えておきたいと思っていたわ。'],
['高校生活の目標','高校生活で何を目標にする？','学習も生活も、自分で納得できるように取り組みたいわ。'],
['学力向上の目標','学力を伸ばすなら何を意識する？','点数だけでなく、自力で考えられる範囲を広げたいわ。'],
['将来の夢','将来について考えてる？','学んだことを誰かの役に立てられたらいいわね。'],
['興味のある学問分野','気になる学問はある？','まだ幅広く知ってから考えたいわ。'],
['大学進学への考え方','大学進学は考えている？','選択肢を狭めないよう、今は基礎を大切にしたいの。'],
['将来の職業への関心','将来の職業はどう選びたい？','自分の得意なことと、社会で必要とされることを考えたいわね。'],
['尊敬する人物像','どんな人を尊敬する？','知識があっても謙虚に学び続ける人は素敵ね。'],
['克服したい苦手分野','克服したいことはある？','計画が変わっても柔軟に対応できるようになりたいわ。'],
['高校三年間で達成したいこと','三年間で何を達成したい？','学び方を身につけて、自分で選べるようになりたいわね。'],
['理想の自分自身','理想の自分ってどんな人？','真面目さを保ちながら、余裕も持てる人かしら。'],
['次に会ったときの挨拶','次に会ったら挨拶してもいい？','ええ。学校で会ったら挨拶しましょう。'],
['再び一緒に勉強すること','機会があったら一緒に勉強しない？','機会が合えば、一緒に考えましょう。'],
['参考書や本についての情報交換','良い参考書があったら情報交換しない？','ええ。見つけた時に教え合うのはいいわね。'],
['今後の学校生活での交流','学校でまた話せたらいいね。','そうね。無理のない範囲でお話ししましょう。'],
['自然な別れの挨拶','今日は話せてよかったよ。','こちらこそ。そろそろそれぞれの予定に戻りましょうか。']
];
const FOLLOW=["例題だけでなく、巻末の解答も確認しておきたいわね。","説明の順番が自分に合うか、実際に一問読んで確かめたいわ。","答えに至る理由を説明できると、もっと面白くなるわね。","難しい条件には下線を引くと読み落としが減りそうね。","項を移す前後で符号を確認する癖もつけたいわ。","展開して元の式に戻るか確かめると安心ね。","√aの値は非負でも、x²=aの解は二つになる場合があるわ。","不等号の向きは最後にもう一度見直しましょう。","命題の逆がいつも正しいとは限らないことも重要ね。","頂点の座標が分かればグラフの位置も想像しやすいわ。","係数の符号を見て、上に開くか下に開くか判断するの。","頂点が定義域の外にある場合は端点も忘れないようにね。","補助線が必要かどうかも、分かっている条件から考えたいわ。","sinとcosはどの角を基準にするかで対辺・隣辺が変わるわ。","中央値や四分位数も、分布を考える手掛かりになるわね。","公式を使える条件を覚えておくことも大切よ。","別解を比べると、どこで計算が短くなるか見えてくるわ。","最後に簡単な値を代入して検算する方法もあるわね。","日常でも根拠と結論を分ける習慣は役立つと思うわ。","一問解いたら、次は似た形で自力で解けるか試すといいわ。","長さより、終わった内容を記録できると振り返りやすいわ。","予習で分からないところがあっても、授業で確認すればいいわ。","間違えた問題だけ後日もう一度解くのも効果的ね。","ノートをきれいに作ること自体が目的にならないようにしたいわ。","参考書と問題集は使い分けるとよさそうね。","解答を隠して問題を解ける構成だと、自習しやすいわ。","思い出せなかった項目だけ繰り返す方法もあるわ。","集中が切れたら、いったん短い休憩を取るのもいいわね。","始めるまでの負担を小さくすると、取り掛かりやすいわ。","予定に予備時間を設けると気持ちに余裕が生まれるわ。","できる部分から確認すると、苦手な理由を見つけやすいわね。","得意な分野でも説明する練習は役立つわ。","試験直前に全部を詰め込まないようにしたいわね。","休憩の終わりを決めておくと再開しやすいわ。","相手がどこで迷ったか聞いてから説明したいわね。","新しい教室の雰囲気も、これから少しずつ分かるでしょうね。","まだ席の周りの人と挨拶するところからね。","先生ごとの授業の進め方も知っておきたいわ。","名前を覚えたら次は少し話せるといいわね。","生活のリズムを作るのも、新学期の大切な課題ね。","本を探す時間そのものも、落ち着いて過ごせるわ。","施設の利用方法も早めに覚えておきたいわね。","放課後の予定は授業が終わってから調整するの。","見学の時には活動時間も確かめたいわね。","授業で出てきた疑問はノートに残しておきたいわ。","詳しく知りたい内容があれば、目次から本を探せるわ。","読み終えた後に自分の考えを整理すると面白いわね。","印象に残った箇所を短くメモするのもよさそうね。","表紙だけでなく数ページ読んでみると判断しやすいわ。","使いやすい文房具を見つけるのは楽しいわ。","勉強と休憩で聴く音楽を変えるのもいいかもしれないわね。","ギターは指の動きとリズムを同時に考えるのかしら。練習には工夫が要りそうね。","作品を見終わってから感想を考えるのも楽しいわね。","学んだことが別の分野につながると嬉しいものね。","まず少し試して、自分に合うか考えたいわ。","丁寧に取り組むことと無理をすることは違うと思うわ。","小さな進歩を見つけると努力を続けやすいわね。","最初から全部を完璧にするより、見直す時間を取りたいわ。","失敗した時に何ができたかも見ておきたいわね。","長所を誰かの役に立てられたら嬉しいわ。","短所も工夫次第で扱いやすくなることがあるわね。","相手との約束を軽く扱わないことも大切にしたいわ。","感情にも理由があることを忘れないようにしたいわね。","他人を参考にしつつ、自分の目標は自分で決めたいわ。","選んだ理由を自分で説明できると納得しやすいわね。","挨拶を続けるだけでも、少しずつ話しやすくなると思うわ。","無理に話題を広げなくても、礼儀正しく接すればいいわね。","一人の時間もお互いに大切にできるといいわ。","小さな約束を守ることから信頼は始まると思うわ。","答えを急がせないのも配慮の一つね。","考えを整理する時間があると、人とも落ち着いて話せるわ。","相手の都合を聞いた上で頼るようにしたいわね。","手助けを断られた時は、その意思も尊重したいわ。","理由を聞いた上で違いが残ってもいいと思うわ。","互いに自分の目標を持てる関係が理想ね。","栄養やその日の予定も考えながら選びたいわ。","休憩に飲み物を用意しておくと落ち着くわね。","食べる時間と勉強する時間を分けたいわ。","朝は少し余裕を持って準備できるといいわね。","帰宅後は必要なことから片付けるようにしたいわ。","昔のことは無理に思い出さなくてもいいわね。","思い出は話したいときに話せばいいと思うわ。","中学で身につけた基礎も、高校で役立つでしょうね。","理解できた時の感覚を次の学習にも生かしたいわ。","準備しても分からないことはあるから、少しずつ慣れたいわね。","目標は状況に応じて見直してもいいと思うわ。","自力で説明できる範囲を増やすことも目標にしたいわ。","まだ決め切らなくても、考える材料を集められるわね。","気になる分野があれば入門書から読んでみたいわ。","進学先を考える時には、学びたい内容も大切にしたいわ。","職業についても、実際の仕事を知ってから考えたいわね。","尊敬する人から学んで、自分の方法を見つけたいわ。","苦手なことには、少し余裕を持って向き合いたいわね。","三年間を振り返って、できることが増えたと思えたらいいわ。","自分の長所も短所も理解して選べる人になりたいわ。","廊下などで会ったら、自然に挨拶できるといいわね。","お互いの予定を尊重して、都合が合う時にね。","見つけた本の題名や良かったところを伝えられるといいわ。","急いでいなければ、学校で少し話す機会もあるでしょうね。","それぞれの予定も大切にしましょう。"];
const OPEN=[
['すぐに手を引いて丁寧に謝る','ごめんなさい。','こちらこそ。驚かせてしまったわね。',2,'shelf'],
['軽く会釈して参考書を譲る',null,'ありがとう。先に見てもいいかしら。',2,'satsuki'],
['「先にどうぞ」と静かに伝える','先にどうぞ。','ありがとう。必要なところだけ確認するわ。',2,'satsuki'],
['落ち着いて謝り、相手の反応を待つ','失礼しました。','大丈夫よ。あなたもこの本を探していたの？',1,'shelf'],
['指先が痛くなかったか尋ねる','指、大丈夫だった？','ええ、大丈夫。気遣ってくれてありがとう。',3,'shelf'],
['驚かせてしまったことを謝る','驚かせてごめん。','少し驚いたけれど、大丈夫よ。',2,'shelf'],
['参考書を取って紗月に手渡す',null,'わざわざありがとう。借りる前に中身を確認するわ。',3,'satsuki'],
['紗月が急いでいるか気遣う','急いでいるなら先にどうぞ。','ありがとう。今は少し時間があるわ。',3,'satsuki'],
['同じ参考書を探していたのか尋ねる','君もこの参考書を探してた？','ええ。数学Ⅰの説明を確認したかったの。',1,'shelf'],
['数学Ⅰを勉強しているのか尋ねる','数学Ⅰを勉強しているの？','ええ、授業に備えておきたくて。',1,'shelf'],
['自分が数学の勉強をしていることを伝える','僕も数学を勉強しようと思って。','そうなのね。基礎を確認するにはよさそうな本よ。',2,'shelf'],
['参考書を一緒に閲覧することを提案する','よければ、一緒にこの本を見ない？','静かに見るなら構わないわ。空いている席へ行きましょう。',2,'shared'],
['自分から名前を名乗る','僕は{playerName}。よろしく。','私は水瀬紗月。よろしくね。',2,'shelf'],
['同じ一年生なのか尋ねる','同じ一年生かな？','ええ、一年生よ。あなたもなのね。',1,'shelf'],
['参考書の内容について意見を聞く','この参考書、どう思う？','例題と解説の順序が分かりやすそうね。',2,'shelf'],
['静かな冗談で気まずさを和らげる','人気の参考書みたいだね。','ふふ、同じ本を選ぶとは思わなかったわ。',1,'shelf'],
['恥ずかしそうに手を引いて謝る','あっ、ご、ごめん。','大丈夫よ。そんなに慌てなくても。',0,'shelf'],
['驚いて一瞬言葉に詰まる',null,'……大丈夫？ 私も少し驚いたわ。',0,'shelf'],
['視線をそらしながら参考書を譲る',null,'ありがとう。先に確認させてもらうね。',0,'satsuki'],
['少し緊張しながら話しかける','あの……この本、探してたの？','ええ。あなたも？ ゆっくり話して大丈夫よ。',1,'shelf'],
['無言で手を引いて参考書を譲る',null,'……ありがとう。',-1,'satsuki'],
['短く謝って別の参考書を探す','すみません。', 'いえ。ほかの本が見つかるといいわね。',0,'shelf'],
['素っ気なく参考書を譲る','どうぞ。','……ありがとう。',-2,'satsuki'],
['参考書を諦めてその場を立ち去る',null,'……失礼しました。',-1,'shelf']
];
const STYLES=[['冷静','小さくうなずく。','',0],['丁寧','静かに会釈する。','',0],['気遣い','相手の様子を確かめる。','慌てなくていいわ。',0],['驚き','一瞬目を見開く。','少し驚いたわ。',3],['緊張','一度息を整える。','',1],['知的関心','参考書に目を向ける。','',0],['安心','肩の力を抜く。','',0],['喜び','小さく微笑む。','',2],['慎重','少し距離を保つ。','',1],['控えめ','静かに視線を戻す。','',0]];
const REACTIONS=OPEN.flatMap((o,i)=>STYLES.map((v,j)=>({id:i*10+j,kind:v[0],gesture:v[1],line:o[2]+(i>=20?'':j===1?' お気遣いなく。':j===2&&i!==4?' 慌てなくていいわ。':j===4?' ……少し緊張したわね。':j===6&&i!==11?' 落ち着いて話しましょう。':j===8?' 図書室だから、静かにね。':''),face:v[3]})));
const QUIZ={
4:['3x+2x を整理すると？',['5x','6x','5x²'],0,'同類項の係数3と2を足すと5よ。','xの部分は変えずに係数を足してみて。'],
5:['x²+5x+6 を因数分解すると？',['(x+2)(x+3)','(x+1)(x+6)','(x-2)(x-3)'],0,'足すと5、掛けると6になる2と3を使うの。','積が6、和が5になる二つの数を考えて。'],
6:['√49 の値は？',['±7','7','49'],1,'√49は非負の平方根だから7よ。','√の記号は非負の平方根を表すわ。'],
7:['−2x > 6 を解くと？',['x > −3','x < −3','x < 3'],1,'負の数−2で割るから、不等号が逆になるわ。','両辺を−2で割るときの不等号に注意して。'],
8:['集合 A={1,2}, B={2,3} の共通部分は？',['{1,3}','{1,2,3}','{2}'],2,'両方に含まれる要素は2だけよ。','両方の集合にある数字を探して。'],
9:['y=x²−4x+5 の頂点は？',['(2,1)','(−2,1)','(2,5)'],0,'y=(x−2)²+1 だから頂点は(2,1)ね。','x²−4xを平方完成してみて。'],
10:['y=−x²+3 の軸は？',['x=3','x=0','y=0'],1,'頂点は(0,3)で、対称軸はx=0よ。','xと−xで同じ値になることを考えて。'],
11:['0≤x≤3 で y=x² の最大値は？',['0','3','9'],2,'この範囲ではx=3のとき最大で9ね。','定義域の端点を代入して。'],
12:['直角三角形の直角を挟む辺が3と4。斜辺は？',['5','7','√7'],0,'3²+4²=25、長さは5ね。','三平方の定理を使いましょう。'],
13:['直角三角形で角θの対辺3、斜辺5。sinθは？',['4/5','3/5','3/4'],1,'sinθは対辺÷斜辺だから3/5よ。','正弦は対辺と斜辺の比ね。'],
14:['2,4,6 の平均値は？',['3','4','6'],1,'合計12を個数3で割って4よ。','合計を個数で割って。'],
19:['x²−9 を因数分解すると？',['(x−3)(x+3)','(x−3)²','(x+3)²'],0,'平方の差 a²−b²=(a−b)(a+b) を使うわ。','9は3²と考えてみて。']
};
const ALT={4:'3x+2x=x+x+x+x+xと考えても5xになるわ。',5:'(x+2)(x+3)を展開して元の式に戻ることでも確認できるわ。',6:'7²=49で7は非負だから√49=7ね。',7:'−2x−6>0を−2(x+3)>0と見て、x+3<0と考えてもいいわ。',8:'それぞれの要素を照合すると、1はAだけ、3はBだけ、2だけが両方にあるわ。',9:'x²−4x+5=(x²−4x+4)+1と整理すると頂点が分かるわ。',10:'x=0を境にxと−xで同じ高さになることからも軸を確認できるわ。',11:'0以上ではx²はxの増加とともに増えるので、右端で最大ね。',12:'辺の長さが3:4:5の直角三角形としても確かめられるわ。',13:'相似な直角三角形では対辺と斜辺の比は一定なのよ。',14:'4を中心に2と6が同じだけ離れているので、平均は4と分かるわ。',19:'二つの式を展開するとx²−9になることを確かめられるわ。'};
const END_DATA=[
['知性が結んだ小さな縁','考え方を交わせて良かったわ。'],['解答の先にあるもの','答えまでの過程も大切だと感じたわ。'],['重なり合う思考','違う考え方を聞けて勉強になったわ。'],['学び合う二人','私にも新しい発見があったわ。ありがとう。'],['努力という共通点','真剣に考える姿勢、素敵だと思うわ。'],
['誠実さの余韻','丁寧に話してくれてありがとう。'],['静かな安心感','落ち着いて話せたわ。ありがとう。'],['優しさに触れた午後','気遣ってくれてありがとう。'],['信頼の最初の一頁','言葉を大切にする人なのね。'],['飾らない言葉','率直に話してくれて良かったわ。'],
['一冊の本がつなぐ縁','同じ本を選んだのも何かの縁ね。'],['放課後の小さな共通点','共通の話題が見つかって良かったわ。'],['心地よい沈黙','静かに過ごせる時間もいいものね。'],['新しい学友','学びについて話せて良かったわ。'],['次の会話が楽しみで','また機会があればお話ししましょう。'],
['名前のない関心','もう少し、あなたの考えを聞いてみたいわ。'],['忘れられない一言','今日の言葉、少し考えてみるわね。'],['予想外の一面','意外な話を聞けて面白かったわ。'],['もう少し知りたい人','また話す機会があれば嬉しいわ。'],['心に挟んだ栞','今日のことは、ふと思い出しそうね。'],
['ある放課後の出来事','今日はありがとう。'],['図書室の知り合い','それでは、失礼するわね。'],['それぞれの参考書','私は自分の勉強に戻るわ。'],['静かな別れの挨拶','お時間を取らせたわね。それでは。'],['またどこかで','また学校で会うこともあるでしょうね。'],
['ぎこちない一頁','少し緊張したわね。それでは。'],['すれ違う考え方','考え方は人それぞれね。今日はここまでにしましょう。'],['埋まらない余白','今日はこれくらいにしておきましょう。'],['閉じかけた心','すみません。これ以上は話せないわ。'],['触れ合った指先だけ','では、失礼します。']
];
const DOMAINS=['基本関係値','知性','努力','信頼','安心','感情','共感','潜在関心','警戒','再会意欲'];
const ASPECTS=['初期','現在','平均','変化','最高','最低','安定','応答','継続','総合'];
const IMP=[['礼儀正しい','丁寧','落ち着いた言葉','挨拶が自然','配慮がある'],['論理的','理解が早い','考え方が独特','質問が明確','知的好奇心がある'],['努力家','学習熱心','粘り強い','素直に学ぶ','計画を考える'],['優しい','気遣いがある','尊重してくれる','無理をさせない','穏やか'],['誠実','率直','約束を大切にする','信頼できそう','正直'],['冷静','慎重','話を整理する','静か','自然体'],['緊張している','照れ屋','不器用','控えめ','言葉が少ない'],['共感できる','会話が合う','異なる視点','趣味が合う','価値観を尊重する'],['まだ分からない','距離がある','慎重に接したい','話が合わない','今は離れたい'],['印象に残る','また話したい','学友になれそう','もっと知りたい','静かな関心']].flat();
const cap=(x,hi=100)=>Math.max(0,Math.min(hi,Math.round(x)));
const block=(a,stage,rows=[])=>{a.stage=stage;a.rows=rows;a.cursor=0};
const q=(line,options,ids)=>({speaker:'choice',line,options,ids});
const groupOf=i=>START.findIndex((x,j)=>j<10&&i>=x&&i<START[j+1]);
const unanswered=a=>TOPICS.map((_,i)=>i).filter(i=>!Object.hasOwn(a.answers,i));
const follows=a=>Object.keys(a.answers).map(Number).filter(i=>a.answers[i].kind==='talk'&&!a.follow[i]&&i!==81);
const available=(a,g)=>unanswered(a).filter(i=>groupOf(i)===g).concat(a.followCount<50?follows(a).filter(i=>groupOf(i)===g).map(i=>i+100):[]);
function blank(ctx={}){return {schema:1,status:'active',ctx:{seed:Math.max(0,Math.trunc(Number(ctx.seed)||0))%10,study:cap(Number(ctx.study)||0)},stage:'title',rows:[],cursor:0,ops:[],opening:-1,reaction:-1,group:0,page:0,topic:-1,followMode:false,turn:0,elapsed:0,score:50,known:false,book:'shelf',shared:false,agreed:[],answers:{},follow:{},followCount:0,quiz:{},hint:false,history:[],counts:[0,0,0,0],groups:Array(10).fill(0),early:false,ending:null,reason:null,signals:{courtesy:0,effort:0,respect:0,curiosity:0,care:0,correct:0,wrong:0,declined:0,quiet:0,disagree:0,rude:0,honest:0},trace:[]}}
function row(a){
 if(a.cursor<a.rows.length)return {speaker:a.rows[a.cursor][0],line:a.rows[a.cursor][1]};
 if(a.stage==='title')return {speaker:'title',line:TITLE};
 if(a.stage==='result')return {speaker:'result',line:END_DATA[a.ending][0]};
 if(a.stage==='openingGroup')return q('どう反応しよう？',['礼儀正しく','気遣いを見せる','参考書・勉強の話','積極的に話す','緊張しながら','控えめに行動']);
 if(a.stage==='opening')return q('指先が触れた直後、どうする？',OPEN.slice(a.group*4,a.group*4+4).map(x=>x[0]).concat('選び直す'));
 if(a.stage==='name')return q('自己紹介する？',['僕は{playerName}。よろしく。','苗字は{playerSurname}だよ。よろしく。','今は名乗らずに話す','ここで別れる']);
 if(a.stage==='category'){
  const gs=GROUPS.map((_,i)=>i).filter(i=>available(a,i).length);let ids=gs.slice(a.page*8,a.page*8+8);
  if(!ids.length&&gs.length)ids=gs.slice(0,8);
  const more=gs.length>8?['page']:[];ids=ids.concat(more,'end');
  if(ids.length===1)ids.unshift('endquiet');
  return q('次は何について話そう？',ids.map(i=>i==='page'?'ほかの話題':i==='end'?'会話を終える':i==='endquiet'?'静かに別れる':GROUPS[i]),ids);
 }
 if(a.stage==='topics'){
  const all=available(a,a.group),max=8,ids=all.slice(a.page*max,a.page*max+max);if(all.length>max)ids.push('page');ids.push('back');
  return q('話題を選ぶ',ids.map(i=>i==='page'?'次の候補':i==='back'?'話題分類へ戻る':i>=100?'もう少し話す：'+TOPICS[i-100][0]:TOPICS[i][0]),ids);
 }
 if(a.stage==='answer'){
  const t=TOPICS[a.topic];if(a.followMode)return q('「'+t[0]+'」について、どう話を続けよう？',['もう少し聞いてみたいな。','考え方を大切にしたいね。','この話はここまでにしよう。'],['follow','respect','decline']);
  const pairs=[[t[1],'talk'],['今はこの話題を保留しよう。','listen'],['別の話にしよう。','decline']];
  if(a.topic!==19&&QUIZ[a.topic]){pairs.push(['問題に挑戦する。','quiz']);if(a.ctx.study>=65)pairs.push(['別の解法も考えたい。','alt']);}
  if(a.topic===3||a.topic===30)pairs.push(['僕は数学が苦手なんだ。','mathWeak']);
  if(a.topic===45)pairs.push(['僕は読書が好きなんだ。','reader']);
  if(a.topic>=55&&a.topic<75)pairs.push(['その考え方には共感するよ。','respect'],['僕は少し違う考え方かな。','disagree']);
  if(a.topic>=20&&a.topic<35)pairs.push(['まだ自分の方法を見つけられていないんだ。','honest']);
  if(a.topic>=35&&a.topic<55)pairs.push(['話してくれてありがとう。','courtesy']);
  if(a.topic===69||a.topic===72)pairs.push(['無理して話さなくても大丈夫だよ。','care']);
  if(a.topic===70||a.topic===66)pairs.push(['その話、どうでもいいよ。','rude']);
  return q('話題：'+t[0]+'。どう話す？',pairs.map(x=>x[0]),pairs.map(x=>x[1]));
 }
 if(a.stage==='quiz'){const z=QUIZ[a.topic];return q(z[0],z[1].concat(a.hint?[]:['ヒントを聞く'],'解説を聞く','問題をやめる'),[0,1,2].concat(a.hint?[]:['hint'],'explain','skip'));}
 if(a.stage==='understanding')return q('解説を聞いて、どう感じた？',['理解できたと思う。','まだ少し分からない。','後で自分で復習したい。'],['yes','no','later']);
 return null;
}
function metricBases(a){const s=a.signals;return [a.score,cap(35+s.correct*5+s.curiosity*2-s.wrong),cap(35+s.effort*4),cap(35+s.courtesy*3+s.respect*3),cap(40+s.care*4+s.quiet*2-s.declined),cap(40+s.care*2+s.correct*2-s.declined),cap(35+s.respect*4),cap(Math.min(10,s.curiosity+Math.floor(s.respect/2)),10),cap(40-s.care*3-s.courtesy*2+s.declined*2),cap(25+a.agreed.length*10+s.curiosity*2)];}
function metrics(a){const init=[50,35,35,35,40,40,35,0,40,25],b=metricBases(a);return Object.fromEntries(DOMAINS.flatMap((d,i)=>{const h=[init[i],...a.trace.map(x=>x[i]),b[i]],avg=h.reduce((n,x)=>n+x,0)/h.length,v=[init[i],b[i],avg,50+b[i]-init[i],Math.max(...h),Math.min(...h),100-(Math.max(...h)-Math.min(...h)),50+b[i]-(h.at(-2)??init[i]),h.filter(x=>x>=init[i]).length/h.length*100,(b[i]+avg)/2];return ASPECTS.map((k,j)=>[d+'・'+k,cap(v[j])])}))}
function impressionScores(a){const s=a.signals,o=Math.max(0,a.opening),g=a.groups,known=a.known?10:0,v=[
[36+s.courtesy*6,35+s.courtesy*5,35+s.quiet*3,30+known+s.courtesy*3,30+s.care*6],
[35+s.correct*6,30+s.correct*7,30+s.respect*4,35+s.honest*6,32+s.curiosity*5],
[30+s.effort*4,32+g[0]*3,28+s.wrong*4+s.effort*2,32+s.honest*5,30+g[1]*5],
[30+s.care*6,32+s.care*7,32+s.respect*6,35+s.quiet*4,35+s.courtesy*4],
[34+s.courtesy*4,33+s.honest*7,30+a.agreed.length*12,33+s.respect*4,35+s.honest*6],
[35+(o<4?10:0),35+s.quiet*5,30+s.correct*4,36+s.quiet*4,35+s.courtesy*3],
[30+(o>=16?20:0),30+(o===16?22:0),30+(o===17?22:0),30+(o===18?22:0),30+(o>=20?25:0)],
[30+s.respect*5,30+g[2]*3+g[3]*3,30+s.disagree*5+s.respect*2,30+g[3]*5,30+g[4]*5],
[50-known,35+s.declined*4,35+s.rude*10,30+s.disagree*8,30+s.rude*15],
[30+a.turn/3,30+a.agreed.length*10,30+g[0]*4+g[1]*2,30+s.curiosity*4,30+s.respect*3+s.care*2]];
 return Object.fromEntries(v.flatMap((group,i)=>group.map((n,j)=>[IMP[i*5+j],cap(n)])));}
function impressions(a){const scores=impressionScores(a);return Array.from({length:10},(_,i)=>IMP.slice(i*5,i*5+5).reduce((best,x)=>scores[x]>scores[best]?x:best));}
function ending(a){const s=a.signals,n=a.turn,g=a.groups,has=i=>a.answers[i]?.kind==='talk',positive=a.score>=60;
 if(a.opening===23||!a.known&&n===0&&a.opening>=20)return 29;
 if(s.rude>=2)return 28;
 if(s.disagree>=2&&a.score<55)return 26;
 if(s.declined>=5&&a.score<48)return 27;
 if(n<3&&a.opening>=16)return 25;
 if(positive&&g[0]>=2&&s.effort>=2){if(a.shared&&s.correct>=1)return 3;if(has(16)&&s.respect>=1)return 2;if(s.wrong>0||s.effort>=5&&s.correct===0)return 4;if(s.correct>=1)return 1;return 0;}
 if(a.score>=58&&(s.care>=3||s.courtesy>=3||s.respect>=4||s.honest>=2||s.quiet>=3)){if(s.care>=3)return 7;if(s.respect>=4)return 8;if(s.honest>=2)return 9;if(s.courtesy>=3)return 5;return 6;}
 if(a.score>=58&&(g[2]+g[3]+g[5]>=2||a.agreed.length)){if(a.agreed.includes(96))return 13;if(a.agreed.includes(95)||a.agreed.includes(98))return 14;if(g[3]>=2)return 11;if(s.quiet>=2)return 12;return 10;}
 if(positive&&s.curiosity>=2){if(g[7]>1)return 17;if(g[4]>1)return 16;if(g[8]>1)return 18;if(n>=15)return 19;return 15;}
 if(a.agreed.length)return 24;if(a.book==='shared')return 20;if(a.book==='satsuki'||a.book==='player')return 22;if(n<3)return 23;return a.known?21:20;
}
function finish(a,reason,rows=[]){a.reason=reason;a.early=reason==='early';a.ending=ending(a);let last=[...rows];if(a.book==='shared'){last.push(['narrator','共同閲覧を終え、参考書を本棚に戻した。']);a.book='shelf';}else if(a.book==='satsuki'||a.book==='player'){last.push(['narrator','参考書はまだ図書室内にある。貸出の約束はしていない。']);}if(a.opening!==23)last.push(['satsuki',END_DATA[a.ending][1]]);last.push(['narrator','静かな放課後の出会いが終わった。']);block(a,'result',last);}
function turn(a,rows){a.turn++;a.elapsed=Math.min(60,Math.max(1,Math.floor(a.turn*0.4)));a.trace.push(metricBases(a));a.page=0;a.hint=false;if(a.turn>=150||a.elapsed>=60||a.topic===99&&a.answers[99]?.kind==='talk'||unanswered(a).length===0&&(a.followCount>=50||!follows(a).length)){finish(a,'complete',rows);}else block(a,'category',rows);}
function step(a,pick){
 const r=row(a);if(!r||r.speaker==='result')return false;
 if(r.speaker!=='choice'){if(pick!==null)return false;if(r.speaker==='title'){block(a,'openingGroup',[['narrator','四月九日、午後四時。放課後の静かな図書室。'],['narrator','数学Ⅰの参考書に手を伸ばした瞬間、隣の女子生徒の指先と軽く触れた。'],['satsuki','あっ……失礼しました。あなたも、この本を？']]);return true;}a.history.push([r.speaker,r.line]);a.cursor++;return true;}
 if(!Number.isInteger(pick)||pick<0||pick>=r.options.length)return false;
 const id=r.ids?.[pick];
 if(a.stage==='openingGroup'){a.group=pick;block(a,'opening');return true;}
 if(a.stage==='opening'){if(pick===4){block(a,'openingGroup');return true;}const i=a.group*4+pick,o=OPEN[i];a.opening=i;a.reaction=i*10+a.ctx.seed;a.book=o[4];a.shared=o[4]==='shared';a.score=cap(50+o[3]*3);a.signals.courtesy=i<4?2:i===5?1:0;a.signals.care=i>=4&&i<=7?2:0;a.signals.curiosity=i>=8&&i<=15?1:0;a.signals.quiet=i>=16?1:0;const v=REACTIONS[a.reaction],rows=[['narrator',o[0]+'。']];if(o[1])rows.push(['player',o[1]]);rows.push(['narrator',v.gesture],['satsuki',v.line]);if(i>=21){finish(a,'early',rows);return true;}if(i===12){a.known=true;block(a,'category',rows);}else block(a,'name',rows.concat([['satsuki','水瀬紗月です。よければ、お名前を聞いてもいい？']]));return true;}
 if(a.stage==='name'){if(pick===3){finish(a,'early',[['player','それでは、失礼するね。']]);return true;}a.known=pick<2;const rows=[['player',pick===2?'今は、少しだけ話してもいい？':r.options[pick]],['satsuki',a.known?'{playerSurname}くんね。よろしく。':'分かったわ。無理に聞かないから。']];a.page=0;block(a,'category',rows);return true;}
 if(a.stage==='category'){if(id==='end'||id==='endquiet'){finish(a,a.turn<20?'early':'complete',[['player','そろそろ失礼するね。']]);return true;}if(id==='page'){a.page=a.page?0:1;return true;}a.group=id;a.page=0;block(a,'topics');return true;}
 if(a.stage==='topics'){if(id==='back'){a.page=0;block(a,'category');return true;}if(id==='page'){a.page=(a.page+1)%Math.ceil(available(a,a.group).length/8);return true;}a.topic=id%100;a.followMode=id>=100;block(a,'answer');return true;}
 if(a.stage==='answer'){
  const i=a.topic,t=TOPICS[i],s=a.signals;let line='',player=r.options[pick];
  if(a.followMode){a.follow[i]=id;a.followCount++;if(id==='decline'){line='ええ、この話はここまでにしましょう。';s.quiet++;}else if(id==='respect'){line='考え方を尊重してくれてありがとう。 '+FOLLOW[i];s.respect++;a.score=cap(a.score+2);}else{line=FOLLOW[i];s.curiosity++;a.score=cap(a.score+1);}turn(a,[['player',player],['satsuki',line]]);return true;}
  a.answers[i]={kind:id,player};a.groups[groupOf(i)]++;a.counts[id==='listen'?1:id==='decline'?2:id==='quiz'||id==='alt'?3:0]++;
  if(id==='decline'){s.declined++;a.score=cap(a.score-1);line=['ええ、別の単元にしましょう。','分かったわ。ほかの勉強方法でもいいわね。','そうね、別の話にしましょう。','無理に趣味の話を続けなくてもいいわ。','考え方の話はここまでにしましょう。','分かったわ。答えにくいことは聞かないから。','ええ、日常の話はまた機会があれば。','昔の話はここまでにしましょう。','将来については、まだ考える時間があるわね。','ええ。今後のことは急がなくていいわ。'][groupOf(i)];}
  else if(id==='listen'){s.quiet++;line=['今すぐ考えなくても大丈夫よ。','あとで自分の勉強方法を振り返ってみてもいいわね。','ええ、まだ新学期だからね。','それなら、この話はひとまず置いておきましょう。','すぐに答えが出ることばかりではないわね。','無理に話す必要はないわ。','分かったわ。','今はここまでにしましょう。','まだ決めなくてもいいと思うわ。','そうね。予定は無理に決めなくていいわ。'][groupOf(i)];}
  else if(id==='quiz'||id==='alt'){s.effort++;if(id==='alt')s.respect++;block(a,'quiz',[['player',player],['satsuki',id==='alt'?'いいわね。まず一つ解いて、考え方も確かめましょう。':'では、一問考えてみましょう。']]);return true;}
  else if(id==='mathWeak'){s.honest++;s.effort++;a.score=cap(a.score+2);line='そうなのね。苦手だと素直に言えることも大切だと思うわ。無理なく基礎を確認してみましょう。';}
  else if(id==='reader'){s.curiosity++;a.score=cap(a.score+1);line='読書が好きなのね。図書室で気になる本に出会えるといいわね。';}
  else if(id==='respect'){s.respect++;a.score=cap(a.score+2);line='考え方を受け止めてくれてありがとう。';}
  else if(id==='disagree'){s.disagree++;a.score=cap(a.score-1);line='そうなのね。違う考え方があることも覚えておきたいわ。';}
  else if(id==='honest'){s.honest++;s.effort++;a.score=cap(a.score+2);line='無理に得意だと言う必要はないわ。 '+t[2];}
  else if(id==='courtesy'){s.courtesy++;a.score=cap(a.score+2);line='こちらこそ。丁寧に聞いてくれてありがとう。';}
  else if(id==='care'){s.care++;a.score=cap(a.score+3);line='そう言ってくれると安心するわ。ありがとう。';}
  else if(id==='rude'){s.rude++;a.score=cap(a.score-12);line='……その言い方は少し残念ね。';if(s.rude>=2){a.turn++;a.elapsed=Math.max(1,Math.floor(a.turn*.4));finish(a,'early',[['player',player],['satsuki',line]]);return true;}}
  else {s.curiosity++;if(i<35)s.effort++;if(i>=55&&i<75)s.respect++;if(i===68||i===72)s.care++;a.score=cap(a.score+1);line=t[2];if(i>=95&&i<=98)a.agreed.push(i);if(i===19){a.shared=true;a.book='shared';block(a,'quiz',[['player',player],['satsuki',line]]);return true;}}
  const pre=['respect','disagree','courtesy','care'].includes(id)?[['player',t[1]],['satsuki',t[2]]]:[];
  turn(a,[...pre,['player',player],['satsuki',line]]);return true;
 }
 if(a.stage==='quiz'){const i=a.topic,z=QUIZ[i],s=a.signals;if(id==='hint'){a.hint=true;s.effort++;block(a,'quiz',[['player','ヒントを教えて。'],['satsuki',z[4]]]);return true;}
  const correct=Number.isInteger(id)?id===z[2]:null;a.quiz[i]={answer:typeof id==='number'?z[1][id]:null,correct,hint:a.hint,explained:id!=='skip',understood:null};s.effort++;if(correct===true){s.correct++;a.score=cap(a.score+2);}else if(correct===false){s.wrong++;a.score=cap(a.score+1);}
  const line=id==='skip'?'分かったわ。問題はここまでにしましょう。':(correct===true?'正解ね。':correct===false?'惜しいわ。':'順を追って考えましょう。')+z[3]+(a.answers[i]?.kind==='alt'?' 別の見方もあるわ。'+ALT[i]:'');
  if(id==='skip'){turn(a,[['player','問題はここまでにするね。'],['satsuki',line]]);return true;}
  block(a,'understanding',[['player',typeof id==='number'?r.options[pick]:id==='explain'?'解説を教えて。':r.options[pick]],['satsuki',line]]);return true;}
 if(a.stage==='understanding'){a.quiz[a.topic].understood=id==='yes'?true:id==='no'?false:null;a.quiz[a.topic].selfReport=id;a.signals.effort++;turn(a,[['player',r.options[pick]],['satsuki',id==='yes'?'自分でもう一度解けるか確かめてみてね。':id==='no'?'分からない箇所を後で整理してみるといいわ。':'ええ。復習する時間を取ってみましょう。']]);return true;}
 return false;
}
function memory(a){const spoken=a.history.filter(x=>x[0]==='player'),topics=Object.keys(a.answers).map(Number),talked=topics.filter(i=>a.answers[i].kind==='talk'),declined=topics.filter(i=>a.answers[i].kind==='decline'),m=metrics(a);const sections=[
['初対面',{人物:'satsuki',場所:'library',日付:'2027-04-09',時刻:'16:00',初期行動:OPEN[a.opening]?.[0]??null,反応ID:a.reaction,反応:REACTIONS[a.reaction]?.kind??null,参考書:'数学Ⅰ',名前交換:a.known,初回発言:spoken[0]?.[1]??null}],
['会話',{往復:a.turn,履歴:a.history.slice(),話題回答:{...a.answers},話題一覧:topics.map(i=>TOPICS[i][0]),肯定話題:talked.map(i=>TOPICS[i][0]),辞退話題:declined.map(i=>TOPICS[i][0]),深掘り:{...a.follow},最後の発言:spoken.at(-1)?.[1]??null,分類回数:a.groups.slice(),選択回数:a.counts.slice()}],
['数学',{問題履歴:{...a.quiz},問題数:Object.keys(a.quiz).length,正解数:a.signals.correct,誤答数:a.signals.wrong,ヒント数:Object.values(a.quiz).filter(x=>x.hint).length,解説数:Object.values(a.quiz).filter(x=>x.explained).length,理解度確認:Object.fromEntries(Object.entries(a.quiz).map(([i,z])=>[i,z.understood])),単元: Object.keys(a.quiz).map(i=>TOPICS[i][0]),問題中止:Object.values(a.quiz).filter(x=>!x.explained).length,数学話題:talked.filter(i=>i<20).map(i=>TOPICS[i][0])}],
['学習',{開始学力:a.ctx.study,努力:a.signals.effort,知的関心:a.signals.curiosity,学習姿勢:m['努力・現在'],学習方法:talked.filter(i=>i>=20&&i<35).map(i=>TOPICS[i][0]),共同学習:a.shared,得意科目の自己申告:null,苦手科目の自己申告:[3,30].some(i=>a.answers[i]?.kind==='mathWeak')?'数学':null,計画の会話:talked.includes(29),学力への評価:m['知性・現在']}],
['人物',{ギター:talked.includes(51)?true:null,趣味の話:talked.filter(i=>i>=45&&i<55).map(i=>TOPICS[i][0]),価値観の話:talked.filter(i=>i>=55&&i<65).map(i=>TOPICS[i][0]),人間関係の話:talked.filter(i=>i>=65&&i<75).map(i=>TOPICS[i][0]),食事の話:talked.filter(i=>i>=75&&i<80).map(i=>TOPICS[i][0]),過去の話:talked.filter(i=>i>=80&&i<85).map(i=>TOPICS[i][0]),目標の話:talked.filter(i=>i>=85&&i<95).map(i=>TOPICS[i][0]),名前:a.known?'{playerSurname}':null,個人情報の追加開示:a.answers[45]?.kind==='reader'?{読書が好き:true}:null,共通点:talked.filter(i=>[53,55,56,69,74].includes(i)).map(i=>TOPICS[i][0])}],
['第一印象',{一覧:impressions(a),初期評価:50+(OPEN[a.opening]?.[3]||0)*3,終了評価:a.score,礼儀:a.signals.courtesy,配慮:a.signals.care,尊重:a.signals.respect,静けさ:a.signals.quiet,警戒:m['警戒・現在'],信頼:m['信頼・現在'],好感:a.score}],
['心理',{全指標:m,推移:a.trace.slice(),安心:m['安心・現在'],感情:m['感情・現在'],共感:m['共感・現在'],潜在関心:m['潜在関心・現在'],再会意欲:m['再会意欲・現在'],知性:m['知性・現在'],努力:m['努力・現在'],警戒:m['警戒・現在']}],
['参考書',{状態:a.book,共同閲覧:a.shared,貸出:false,返却約束:null,書名:'数学Ⅰの参考書',本棚:'library',提案: a.opening===11||talked.includes(19),共同問題:talked.includes(19),本の情報交換:a.agreed.includes(97),所在:a.book==='shelf'?'本棚':'図書室内'}],
['約束',{挨拶:a.agreed.includes(95),再学習:a.agreed.includes(96),情報交換:a.agreed.includes(97),学校交流:a.agreed.includes(98),日時:null,場所:null,連絡先:false,合意ID:a.agreed.slice(),終了挨拶:talked.includes(99),具体的な予定:null}],
['引継ぎ',{イベント:'0007',タイトル:TITLE,終了ID:a.ending,終了名:END_DATA[a.ending]?.[0]??null,経過分:a.elapsed,理由:a.reason,早期離脱:a.early,回避話題:declined.map(i=>TOPICS[i][0]),再会可能:a.known,後続イベント制作:false}]
];return {carry:Object.fromEntries(sections),history:a.history.slice(),ending:a.ending,known:a.known,metrics:m,impressions:impressions(a),impressionScores:impressionScores(a)};}
root.OBDEvent7={TITLE,PERSON,PLACE,GROUPS,TOPICS,FOLLOW,OPEN,REACTIONS,QUIZ,ENDS:END_DATA,IMP,blank,row,step,metrics,impressions,impressionScores,memory};
})(typeof globalThis==='object'?globalThis:this);
