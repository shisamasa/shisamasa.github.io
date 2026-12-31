// 1行に1語: 単語|意味|例文(出題語を * で囲む)|意味の漢字のよみ(漢字のまとまりごとに , で区切る)|例文の訳|訳の漢字のよみ
const WORDS = {
"動詞": `
accept|~を受け入れる、受け取る|She *accepted* the present with a smile.|う,い,う,と|彼女は笑顔でプレゼントを受け取った。|かのじょ,えがお,う,と
agree|賛成する、同意する|I *agree* with your idea.|さんせい,どうい|あなたの考えに賛成です。|かんが,さんせい
allow|~を許す|My parents don't *allow* me to stay out late.|ゆる|両親は私が遅くまで外にいるのを許してくれない。|りょうしん,わたし,おそ,そと,ゆる
answer|~に答える|Please *answer* my question.|こた|私の質問に答えてください。|わたし,しつもん,こた
appear|現れる、~のように見える|A rabbit *appeared* from behind the tree.|あらわ,み|木の後ろからウサギが現れた。|き,うし,あらわ
arrive|到着する|The train *arrived* at the station at seven.|とうちゃく|電車は7時に駅に到着した。|でんしゃ,じ,えき,とうちゃく
attack|~を攻撃する、襲う|A bear *attacked* the farmer's sheep.|こうげき,おそ|クマが農家の羊を襲った。|のうか,ひつじ,おそ
attend|~に出席する|About fifty people *attended* the meeting.|しゅっせき|約50人がその会議に出席した。|やく,にん,かいぎ,しゅっせき
become|~になる|He wants to *become* a scientist.||彼は科学者になりたいと思っている。|かれ,かがくしゃ,おも
begin|始まる、~を始める|The concert will *begin* at six.|はじ,はじ|コンサートは6時に始まる。|じ,はじ
believe|~を信じる|I can't *believe* the news.|しん|私はその知らせが信じられない。|わたし,し,しん
belong|(belong toで)~に所属する|I *belong* to the tennis club.|しょぞく|私はテニス部に所属している。|わたし,ぶ,しょぞく
blow|(風が)吹く|A strong wind is *blowing* today.|かぜ,ふ|今日は強い風が吹いている。|きょう,つよ,かぜ,ふ
boil|~をゆでる、(湯)をわかす|*Boil* the eggs for ten minutes.|ゆ|卵を10分間ゆでなさい。|たまご,ぷんかん
borrow|~を借りる|Can I *borrow* your umbrella?|か|かさを借りてもいいですか。|か
break|~を壊す、割る|Who *broke* this window?|こわ,わ|だれがこの窓を割ったのですか。|まど,わ
bring|~を持ってくる、連れてくる|*Bring* your lunch tomorrow.|も,つ|明日は昼食を持ってきなさい。|あした,ちゅうしょく,も
build|~を建てる|This temple was *built* 500 years ago.|た|この寺は500年前に建てられた。|てら,ねんまえ,た
burn|燃える、~を燃やす|We *burned* old wood in the fireplace.|も,も|私たちは暖炉で古い木を燃やした。|わたし,だんろ,ふる,き,も
buy|~を買う|My aunt *bought* me a new bike.|か|おばが私に新しい自転車を買ってくれた。|わたし,あたら,じてんしゃ,か
carry|~を運ぶ|Could you *carry* this box for me?|はこ|この箱を運んでもらえますか。|はこ,はこ
catch|~を捕まえる、(乗り物)に間に合う|He *caught* a big fish in the river.|つか,の,もの,ま,あ|彼は川で大きな魚を捕まえた。|かれ,かわ,おお,さかな,つか
celebrate|~を祝う|We *celebrated* my sister's birthday.|いわ|私たちは姉の誕生日を祝った。|わたし,あね,たんじょうび,いわ
change|~を変える、変わる|She *changed* her plans.|か,か|彼女は計画を変えた。|かのじょ,けいかく,か
check|~を確かめる、調べる|Please *check* your answers again.|たし,しら|もう一度答えを確かめてください。|いちどこた,たし
cheer|~を応援する、元気づける|We *cheered* our team loudly.|おうえん,げんき|私たちは大声でチームを応援した。|わたし,おおごえ,おうえん
choose|~を選ぶ|You can *choose* any color you like.|えら|好きな色をどれでも選べます。|す,いろ,えら
clean|~を掃除する、きれいにする|I *clean* my room every Sunday.|そうじ|私は毎週日曜日に部屋を掃除する。|わたし,まいしゅうにちようび,へや,そうじ
climb|~に登る|Have you ever *climbed* Mt. Fuji?|のぼ|富士山に登ったことがありますか。|ふじさん,のぼ
close|~を閉める、閉まる|The shop *closes* at eight.|し,し|その店は8時に閉まる。|みせ,じ,し
collect|~を集める|My brother *collects* old coins.|あつ|兄は古いコインを集めている。|あに,ふる,あつ
communicate|意思を伝え合う|They *communicate* in English.|いし,つた,あ|彼らは英語で意思を伝え合っている。|かれ,えいご,いし,つた,あ
compare|~を比べる|*Compare* these two pictures.|くら|この2枚の絵を比べなさい。|まい,え,くら
connect|~をつなぐ|This bridge *connects* the two towns.||この橋は2つの町をつないでいる。|はし,まち
contact|~に連絡する|Please *contact* me by e-mail.|れんらく|メールで私に連絡してください。|わたし,れんらく
continue|~を続ける、続く|The rain *continued* until morning.|つづ,つづ|雨は朝まで続いた。|あめ,あさ,つづ
cook|~を料理する|My father *cooks* dinner on Saturdays.|りょうり|父は土曜日に夕食を料理する。|ちち,どようび,ゆうしょく,りょうり
copy|~を写す、コピーする|I *copied* the words into my notebook.|うつ|私はその単語をノートに写した。|わたし,たんご,うつ
cost|(金額が)かかる|This jacket *cost* fifty dollars.|きんがく|このジャケットは50ドルした。|
cover|~をおおう|The mountain is *covered* with snow.||その山は雪でおおわれている。|やま,ゆき
create|~を創造する、作り出す|The artist *created* a new style.|そうぞう,つく,だ|その芸術家は新しい様式を作り出した。|げいじゅつか,あたら,ようしき,つく,だ
cross|~を横切る、渡る|Be careful when you *cross* the street.|よこぎ,わた|通りを渡るときは気をつけなさい。|とお,わた,き
cry|泣く、叫ぶ|The baby *cried* all night.|な,さけ|その赤ちゃんは一晩中泣いた。|あか,ひとばんじゅうな
cut|~を切る|She *cut* the cake into eight pieces.|き|彼女はケーキを8つに切った。|かのじょ,き
damage|~に損害を与える、傷つける|The storm *damaged* many houses.|そんがい,あた,きず|嵐は多くの家に損害を与えた。|あらし,おお,いえ,そんがい,あた
decide|~を決める|I *decided* to study abroad.|き|私は留学することに決めた。|わたし,りゅうがく,き
decorate|~を飾る|They *decorated* the room with flowers.|かざ|彼らは部屋を花で飾った。|かれ,へや,はな,かざ
deliver|~を配達する|The man *delivers* newspapers every morning.|はいたつ|その男性は毎朝新聞を配達している。|だんせい,まいあさしんぶん,はいたつ
describe|~を言葉で説明する、描写する|Can you *describe* the man you saw?|ことば,せつめい,びょうしゃ|あなたが見た男性の特徴を説明できますか。|み,だんせい,とくちょう,せつめい
design|~をデザインする、設計する|She *designs* clothes for children.|せっけい|彼女は子ども服をデザインしている。|かのじょ,こ,ふく
develop|~を発達させる、開発する|The company *developed* a new robot.|はったつ,かいはつ|その会社は新しいロボットを開発した。|かいしゃ,あたら,かいはつ
die|死ぬ|My grandfather *died* five years ago.|し|祖父は5年前に死んだ。|そふ,ねんまえ,し
disappear|見えなくなる、消える|The moon *disappeared* behind the clouds.|み,き|月は雲の後ろに消えた。|つき,くも,うし,き
discover|~を発見する|Scientists *discovered* a new star.|はっけん|科学者たちは新しい星を発見した。|かがくしゃ,あたら,ほし,はっけん
discuss|~について話し合う|We *discussed* the problem in class.|はな,あ|私たちは授業でその問題について話し合った。|わたし,じゅぎょう,もんだい,はな,あ
draw|(線や絵)をかく|He *drew* a map to his house.|せん,え|彼は自分の家までの地図をかいた。|かれ,じぶん,いえ,ちず
dream|夢を見る|She *dreams* of becoming a singer.|ゆめ,み|彼女は歌手になることを夢見ている。|かのじょ,かしゅ,ゆめみ
drive|~を運転する|My mother *drives* to work.|うんてん|母は車を運転して仕事に行く。|はは,くるま,うんてん,しごと,い
drop|~を落とす、落ちる|I *dropped* my phone on the floor.|お,お|私は電話を床に落とした。|わたし,でんわ,ゆか,お
elect|~を選挙で選ぶ|She was *elected* captain of the team.|せんきょ,えら|彼女はチームのキャプテンに選ばれた。|かのじょ,えら
enjoy|~を楽しむ|Did you *enjoy* the party?|たの|パーティーは楽しかったですか。|たの
enter|~に入る|Please knock before you *enter* the room.|はい|部屋に入る前にノックしてください。|へや,はい,まえ
escape|逃げる|A monkey *escaped* from the zoo.|に|サルが動物園から逃げた。|どうぶつえん,に
examine|~を調べる、診察する|The doctor *examined* my throat.|しら,しんさつ|医者は私ののどを診察した。|いしゃ,わたし,しんさつ
excuse|~を許す|Please *excuse* me for being late.|ゆる|遅れたことを許してください。|おく,ゆる
exchange|~を交換する|We *exchanged* e-mail addresses.|こうかん|私たちはメールアドレスを交換した。|わたし,こうかん
expect|~を予想する、期待する|We *expect* a lot of rain this week.|よそう,きたい|今週は大雨が予想される。|こんしゅう,おおあめ,よそう
explain|~を説明する|He *explained* the rules of the game.|せつめい|彼はその試合の規則を説明した。|かれ,しあい,きそく,せつめい
express|(考えや気持ち)を表す|Music can *express* our feelings.|かんが,きも,あらわ|音楽は私たちの気持ちを表すことができる。|おんがく,わたし,きも,あらわ
fail|失敗する、(試験)に落ちる|He *failed* the test, but he tried again.|しっぱい,しけん,お|彼は試験に落ちたが、もう一度挑戦した。|かれ,しけん,お,いちどちょうせん
fall|落ちる、転ぶ|Leaves *fall* from the trees in autumn.|お,ころ|秋には木から葉が落ちる。|あき,き,は,お
feed|~に食べ物を与える|I *feed* my dog twice a day.|た,もの,あた|私は1日に2回、犬にえさを与える。|わたし,にち,かい,いぬ,あた
feel|~と感じる|I *feel* cold in this room.|かん|この部屋は寒く感じる。|へや,さむ,かん
fight|戦う|They *fought* for freedom.|たたか|彼らは自由のために戦った。|かれ,じゆう,たたか
fill|~を満たす、いっぱいにする|She *filled* the glass with water.|み|彼女はグラスを水で満たした。|かのじょ,みず,み
find|~を見つける|I *found* my key under the bed.|み|私はベッドの下でかぎを見つけた。|わたし,した,み
finish|~を終える|Have you *finished* your homework?|お|宿題を終えましたか。|しゅくだい,お
fix|~を修理する、固定する|My uncle *fixed* my computer.|しゅうり,こてい|おじが私のコンピューターを修理してくれた。|わたし,しゅうり
follow|~について行く、従う|You must *follow* the rules.|い,したが|規則に従わなければならない。|きそく,したが
forget|~を忘れる|Don't *forget* to lock the door.|わす|ドアにかぎをかけるのを忘れないで。|わす
forgive|(人やあやまち)を許す|She *forgave* him for breaking her cup.|ひと,ゆる|彼女はカップを割った彼を許した。|かのじょ,わ,かれ,ゆる
freeze|凍る、~を凍らせる|The lake *freezes* in winter.|こお,こお|その湖は冬に凍る。|みずうみ,ふゆ,こお
gather|集まる、~を集める|Many people *gathered* in the park.|あつ,あつ|多くの人が公園に集まった。|おお,ひと,こうえん,あつ
graduate|卒業する|My sister *graduated* from college last year.|そつぎょう|姉は去年大学を卒業した。|あね,きょねんだいがく,そつぎょう
greet|~にあいさつする|The teacher *greeted* us at the door.||先生はドアのところで私たちにあいさつした。|せんせい,わたし
grow|育つ、~を栽培する|My grandmother *grows* tomatoes.|そだ,さいばい|祖母はトマトを栽培している。|そぼ,さいばい
guess|~を推測する、言い当てる|Can you *guess* how old he is?|すいそく,い,あ|彼が何歳か言い当てられますか。|かれ,なんさい,い,あ
guide|~を案内する、案内人|He *guided* us around the old city.|あんない,あんないにん|彼は私たちに古い街を案内してくれた。|かれ,わたし,ふる,まち,あんない
happen|起こる|What *happened* to your leg?|お|あなたの足に何が起こったのですか。|あし,なに,お
hate|~をひどく嫌う|My brother *hates* carrots.|きら|弟はニンジンをひどく嫌っている。|おとうと,きら
hear|~が聞こえる、~を聞く|I *heard* a strange sound last night.|き,き|昨夜、変な音が聞こえた。|さくや,へん,おと,き
hide|隠れる、~を隠す|The cat is *hiding* under the sofa.|かく,かく|そのネコはソファの下に隠れている。|した,かく
hit|~を打つ、たたく|He *hit* the ball over the fence.|う|彼はボールを打ってフェンスを越えさせた。|かれ,う,こ
hold|~を手に持つ、(会など)を開く|The festival is *held* every August.|て,も,かい,ひら|その祭りは毎年8月に開かれる。|まつ,まいとし,がつ,ひら
hope|~を望む、願う|I *hope* you get well soon.|のぞ,ねが|早くよくなるよう願っています。|はや,ねが
hunt|~を狩る|Lions *hunt* other animals at night.|か|ライオンは夜にほかの動物を狩る。|よる,どうぶつ,か
hurry|急ぐ|We have to *hurry*, or we'll miss the bus.|いそ|急がないとバスに乗り遅れるよ。|いそ,の,おく
hurt|~を傷つける、痛む|I fell down and *hurt* my knee.|きず,いた|私は転んでひざを痛めた。|わたし,ころ,いた
imagine|~を想像する|*Imagine* a world without cars.|そうぞう|車のない世界を想像してごらん。|くるま,せかい,そうぞう
improve|~を改善する、上達する|I want to *improve* my English.|かいぜん,じょうたつ|私は英語を上達させたい。|わたし,えいご,じょうたつ
increase|増える、~を増やす|The number of tourists is *increasing*.|ふ,ふ|観光客の数が増えている。|かんこうきゃく,かず,ふ
introduce|~を紹介する|Let me *introduce* my friend Ken.|しょうかい|友達のケンを紹介させてください。|ともだち,しょうかい
invent|~を発明する|Who *invented* the telephone?|はつめい|だれが電話を発明したのですか。|でんわ,はつめい
invite|~を招待する|She *invited* me to her house.|しょうたい|彼女は私を家に招待してくれた。|かのじょ,わたし,いえ,しょうたい
join|~に参加する、加わる|Would you like to *join* our game?|さんか,くわ|私たちのゲームに加わりませんか。|わたし,くわ
jump|跳ぶ|The dog *jumped* over the fence.|と|その犬はフェンスを跳び越えた。|いぬ,と,こ
keep|~を保つ、持ち続ける|*Keep* your hands clean.|たも,も,つづ|手を清潔に保ちなさい。|て,せいけつ,たも
kill|~を殺す|The cold weather *killed* the flowers.|ころ|寒さがその花を枯らした。|さむ,はな,か
knock|ノックする、たたく|Someone is *knocking* on the door.||だれかがドアをノックしている。|
laugh|(声を出して)笑う|Everyone *laughed* at his joke.|こえ,だ,わら|みんなが彼の冗談に笑った。|かれ,じょうだん,わら
lead|~を導く、率いる|The girl *led* the old man to the station.|みちび,ひき|少女はその老人を駅まで導いた。|しょうじょ,ろうじん,えき,みちび
leave|~を去る、置いていく|He *left* the house at six.|さ,お|彼は6時に家を出た。|かれ,じ,いえ,で
lend|~を貸す|Could you *lend* me a pen?|か|ペンを貸してもらえますか。|か
lie|横になる、うそをつく|He is *lying* on the grass.|よこ|彼は芝生の上に横になっている。|かれ,しばふ,うえ,よこ
lift|~を持ち上げる|I can't *lift* this heavy bag.|も,あ|この重いかばんは持ち上げられない。|おも,も,あ
lose|~を失う、(試合)に負ける|I *lost* my wallet yesterday.|うしな,しあい,ま|私は昨日、財布をなくした。|わたし,きのう,さいふ
marry|~と結婚する|He *married* a woman from Canada.|けっこん|彼はカナダ出身の女性と結婚した。|かれ,しゅっしん,じょせい,けっこん
mean|~を意味する|What does this word *mean*?|いみ|この単語は何を意味しますか。|たんご,なに,いみ
meet|~に会う|Let's *meet* in front of the library.|あ|図書館の前で会いましょう。|としょかん,まえ,あ
miss|~に乗り遅れる、~がいなくてさびしい|I *missed* the last train.|の,おく|私は最終電車に乗り遅れた。|わたし,さいしゅうでんしゃ,の,おく
move|動く、引っ越す|We *moved* to Osaka last month.|うご,ひ,こ|私たちは先月大阪に引っ越した。|わたし,せんげつおおさか,ひ,こ
notice|~に気がつく|I *noticed* a small hole in my shirt.|き|私はシャツの小さな穴に気がついた。|わたし,ちい,あな,き
offer|~を提供する、申し出る|He *offered* me a cup of tea.|ていきょう,もう,で|彼は私にお茶を1杯出してくれた。|かれ,わたし,ちゃ,ぱいだ
order|~を注文する、命令する|I *ordered* a pizza and a salad.|ちゅうもん,めいれい|私はピザとサラダを注文した。|わたし,ちゅうもん
own|~を所有する|My uncle *owns* three restaurants.|しょゆう|おじはレストランを3軒所有している。|げんしょゆう
pack|~に荷物を詰める|Have you *packed* your suitcase?|にもつ,つ|スーツケースに荷物を詰めましたか。|にもつ,つ
paint|~にペンキを塗る、(絵の具で)~をかく、絵の具|We *painted* the wall white.|ぬ,え,ぐ,え,ぐ|私たちは壁を白く塗った。|わたし,かべ,しろ,ぬ
pass|~を手渡す、(試験)に合格する|I'm sure you'll *pass* the exam.|てわた,しけん,ごうかく|あなたはきっと試験に合格するよ。|しけん,ごうかく
pay|~を支払う|I *paid* ten dollars for the ticket.|しはら|私はチケットに10ドル支払った。|わたし,しはら
perform|~を演じる、演奏する|The band will *perform* on the stage tonight.|えん,えんそう|そのバンドは今夜、舞台で演奏する。|こんや,ぶたい,えんそう
pick|~を摘む、選ぶ|We *picked* strawberries at the farm.|つ,えら|私たちは農場でイチゴを摘んだ。|わたし,のうじょう,つ
plant|~を植える|The students *planted* trees near the school.|う|生徒たちは学校の近くに木を植えた。|せいと,がっこう,ちか,き,う
point|指し示す|She *pointed* at the clock.|さ,しめ|彼女は時計を指し示した。|かのじょ,とけい,さ,しめ
practice|~を練習する|I *practice* the piano every day.|れんしゅう|私は毎日ピアノを練習する。|わたし,まいにち,れんしゅう
prepare|準備する|They are *preparing* for the school festival.|じゅんび|彼らは文化祭の準備をしている。|かれ,ぶんかさい,じゅんび
print|~を印刷する|Please *print* this page.|いんさつ|このページを印刷してください。|いんさつ
produce|~を生産する|This area *produces* a lot of rice.|せいさん|この地域は多くの米を生産している。|ちいき,おお,こめ,せいさん
promise|~を約束する|He *promised* to call me.|やくそく|彼は私に電話すると約束した。|かれ,わたし,でんわ,やくそく
protect|~を守る、保護する|We must *protect* wild animals.|まも,ほご|私たちは野生動物を保護しなければならない。|わたし,やせいどうぶつ,ほご
pull|~を引く|*Pull* the door to open it.|ひ|ドアを開けるには引いてください。|あ,ひ
push|~を押す|*Push* this button to start the machine.|お|機械を動かすにはこのボタンを押しなさい。|きかい,うご,お
raise|~を上げる、育てる|*Raise* your hand if you know the answer.|あ,そだ|答えがわかったら手を上げなさい。|こた,て,あ
reach|~に着く、届く|We *reached* the top of the mountain at noon.|つ,とど|私たちは正午に山頂に着いた。|わたし,しょうご,さんちょう,つ
realize|~に気づく、~を実現する|I *realized* that I was wrong.|き,じつげん|私は自分が間違っていることに気づいた。|わたし,じぶん,まちが,き
receive|~を受け取る|I *received* a letter from my friend.|う,と|私は友達から手紙を受け取った。|わたし,ともだち,てがみ,う,と
recommend|~を勧める|Can you *recommend* a good restaurant?|すす|よいレストランを勧めてくれますか。|すす
recycle|~を再生利用する|We *recycle* paper and cans.|さいせいりよう|私たちは紙や缶を再生利用している。|わたし,かみ,かん,さいせいりよう
relax|くつろぐ|I like to *relax* at home on weekends.||私は週末に家でくつろぐのが好きだ。|わたし,しゅうまつ,いえ,す
remember|~を覚えている、思い出す|I can't *remember* his name.|おぼ,おも,だ|私は彼の名前が思い出せない。|わたし,かれ,なまえ,おも,だ
repair|(機械や建物など)を直す|He *repaired* the broken roof.|きかい,たてもの,なお|彼は壊れた屋根を直した。|かれ,こわ,やね,なお
repeat|~を繰り返す|Could you *repeat* that, please?|く,かえ|もう一度繰り返していただけますか。|いちどく,かえ
reply|返事をする|She hasn't *replied* to my e-mail yet.|へんじ|彼女はまだ私のメールに返事をしていない。|かのじょ,わたし,へんじ
report|~を報告する、報告書、レポート|He *reported* the accident to the police.|ほうこく,ほうこくしょ|彼はその事故を警察に報告した。|かれ,じこ,けいさつ,ほうこく
respect|~を尊敬する|I *respect* my grandfather.|そんけい|私は祖父を尊敬している。|わたし,そふ,そんけい
rest|休む|You should *rest* for a while.|やす|あなたは少し休むべきだ。|すこ,やす
return|戻る、~を返す|I have to *return* this book today.|もど,かえ|私は今日この本を返さなければならない。|わたし,きょう,ほん,かえ
ride|~に乗る|He *rides* his bike to school.|の|彼は自転車に乗って学校に行く。|かれ,じてんしゃ,の,がっこう,い
ring|(ベルなどが)鳴る、指輪|The phone *rang* during dinner.|な,ゆびわ|夕食の間に電話が鳴った。|ゆうしょく,あいだ,でんわ,な
rise|(太陽が)昇る、上がる|The sun *rises* in the east.|たいよう,のぼ,あ|太陽は東から昇る。|たいよう,ひがし,のぼ
save|~を救う、節約する、(お金)をためる|The doctor *saved* the boy's life.|すく,せつやく,かね|医者はその少年の命を救った。|いしゃ,しょうねん,いのち,すく
search|さがす、検索する|They *searched* for the lost child.|けんさく|彼らは迷子をさがした。|かれ,まいご
seem|~のように思われる|He *seems* tired today.|おも|彼は今日疲れているように思われる。|かれ,きょうつか,おも
sell|~を売る|They *sell* fresh vegetables here.|う|ここでは新鮮な野菜を売っている。|しんせん,やさい,う
send|~を送る|I'll *send* you some pictures.|おく|写真を何枚か送ります。|しゃしん,なんまい,おく
serve|(食事など)を出す、~に仕える|This restaurant *serves* great curry.|しょくじ,だ,つか|このレストランはすばらしいカレーを出す。|だ
shake|~を振る、揺れる|*Shake* the bottle before you open it.|ふ,ゆ|開ける前にびんを振りなさい。|あ,まえ,ふ
share|~を分け合う、共有する|I *share* a room with my sister.|わ,あ,きょうゆう|私は妹と部屋を共有している。|わたし,いもうと,へや,きょうゆう
shine|輝く|The stars are *shining* brightly.|かがや|星が明るく輝いている。|ほし,あか,かがや
shout|叫ぶ、大声で言う|Don't *shout* in the library.|さけ,おおごえ,い|図書館で大声を出してはいけません。|としょかん,おおごえ,だ
show|~を見せる|*Show* me your passport, please.|み|パスポートを見せてください。|み
shut|(戸や目など)を閉じる|*Shut* your eyes and listen.|と,め,と|目を閉じて聞きなさい。|め,と,き
sink|沈む|The ship *sank* in the storm.|しず|その船は嵐で沈んだ。|ふね,あらし,しず
smell|~のにおいがする|This soup *smells* good.||このスープはいいにおいがする。|
solve|(問題)を解く、解決する|Nobody could *solve* the problem.|もんだい,と,かいけつ|だれもその問題を解けなかった。|もんだい,と
sound|~に聞こえる|That *sounds* like a good idea.|き|それはよい考えに聞こえる。|かんが,き
spend|(お金や時間)を使う、過ごす|We *spent* a week in Hawaii.|かね,じかん,つか,す|私たちはハワイで1週間を過ごした。|わたし,しゅうかん,す
spread|広がる、~を広げる|The news *spread* quickly.|ひろ,ひろ|その知らせはすぐに広まった。|し,ひろ
steal|~を盗む|Someone *stole* my bike.|ぬす|だれかが私の自転車を盗んだ。|わたし,じてんしゃ,ぬす
stay|滞在する、とどまる|I *stayed* with a family in London.|たいざい|私はロンドンである家族の家に滞在した。|わたし,かぞく,いえ,たいざい
succeed|成功する|He *succeeded* in climbing the mountain.|せいこう|彼はその山に登ることに成功した。|かれ,やま,のぼ,せいこう
suggest|~を提案する|She *suggested* going to the museum.|ていあん|彼女は博物館に行くことを提案した。|かのじょ,はくぶつかん,い,ていあん
support|~を支える、支援する|My family always *supports* me.|ささ,しえん|家族はいつも私を支えてくれる。|かぞく,わたし,ささ
surprise|~を驚かせる|The news *surprised* everyone.|おどろ|その知らせはみんなを驚かせた。|し,おどろ
taste|~の味がする|This cake *tastes* sweet.|あじ|このケーキは甘い味がする。|あま,あじ
teach|~を教える|She *teaches* math at a high school.|おし|彼女は高校で数学を教えている。|かのじょ,こうこう,すうがく,おし
tell|~を話す、伝える|Please *tell* me about your trip.|はな,つた|旅行について話してください。|りょこう,はな
throw|~を投げる|He *threw* the ball to me.|な|彼は私にボールを投げた。|かれ,わたし,な
tie|~を結ぶ、ネクタイ|*Tie* your shoes before you run.|むす|走る前に靴ひもを結びなさい。|はし,まえ,くつ,むす
touch|~にさわる|Don't *touch* the paintings.||絵にさわらないでください。|え
translate|~を翻訳する|She *translated* the book into Japanese.|ほんやく|彼女はその本を日本語に翻訳した。|かのじょ,ほん,にほんご,ほんやく
travel|旅行する|I want to *travel* around the world.|りょこう|私は世界中を旅行したい。|わたし,せかいじゅう,りょこう
trust|~を信頼する|You can *trust* him.|しんらい|彼を信頼してだいじょうぶですよ。|かれ,しんらい
try|~を試す、努力する|I'd like to *try* Mexican food.|ため,どりょく|私はメキシコ料理を試してみたい。|わたし,りょうり,ため
turn|曲がる、~を回す|*Turn* left at the next corner.|ま,まわ|次の角を左に曲がりなさい。|つぎ,かど,ひだり,ま
understand|~を理解する|I don't *understand* this sentence.|りかい|私はこの文が理解できない。|わたし,ぶん,りかい
wake|目を覚ます、~を起こす|I usually *wake* up at six thirty.|め,さ,お|私はふつう6時半に目を覚ます。|わたし,じはん,め,さ
waste|~をむだにする|Don't *waste* water.||水をむだにしてはいけません。|みず
wear|~を着ている、身につけている|She is *wearing* a red dress.|き,み|彼女は赤いドレスを着ている。|かのじょ,あか,き
win|~に勝つ、(賞など)を獲得する|Our team *won* the game.|か,しょう,かくとく|私たちのチームは試合に勝った。|わたし,しあい,か
wish|~であればよいと思う、祈る|I *wish* you good luck.|おも,いの|幸運を祈ります。|こううん,いの
wonder|~だろうかと思う|I *wonder* where she lives.|おも|彼女はどこに住んでいるのだろうかと思う。|かのじょ,す,おも
worry|心配する|Don't *worry* about the test.|しんぱい|テストのことは心配しないで。|しんぱい
take|~を連れていく、持っていく、(時間が)かかる|It *takes* ten minutes to walk to school.|つ,も,じかん|学校まで歩いて10分かかる。|がっこう,ある,ぷん
put|~を置く、入れる|*Put* the books on the desk.|お,い|本を机の上に置きなさい。|ほん,つくえ,うえ,お
think|考える、~と思う|I *think* this answer is right.|かんが,おも|私はこの答えが正しいと思う。|わたし,こた,ただ,おも
work|働く|My mother *works* at a hospital.|はたら|母は病院で働いている。|はは,びょういん,はたら
peel|~の皮をむく|She is *peeling* an apple.|かわ|彼女はリンゴの皮をむいている。|かのじょ,かわ
carve|~を彫る、刻む|He *carved* a bear out of wood.|ほ,きざ|彼は木でクマを彫った。|かれ,き,ほ
announce|~を発表する、知らせる|They will *announce* the result tomorrow.|はっぴょう,し|彼らは明日、結果を発表する。|かれ,あした,けっか,はっぴょう
manage|~を経営する、管理する|My aunt *manages* a small hotel.|けいえい,かんり|おばは小さなホテルを経営している。|ちい,けいえい
attach|~を添付する、取り付ける|I *attached* a photo to the e-mail.|てんぷ,と,つ|私はメールに写真を添付した。|わたし,しゃしん,てんぷ
breathe|呼吸する、息をする|Fish can *breathe* in water.|こきゅう,いき|魚は水の中で呼吸できる。|さかな,みず,なか,こきゅう
tackle|~にタックルする、(問題)に取り組む|He *tackled* the player with the ball.|もんだい,と,く|彼はボールを持った選手にタックルした。|かれ,も,せんしゅ
visit|~を訪れる、訪問する|I'm going to *visit* my uncle this weekend.|おとず,ほうもん|私は今週末におじを訪問する予定だ。|わたし,こんしゅうまつ,ほうもん,よてい
add|~を加える、足す|*Add* a little salt to the soup.|くわ,た|スープに塩を少し加えなさい。|しお,すこ,くわ`,
"名詞": `
accident|事故|There was a car *accident* near my house.|じこ|家の近くで自動車事故があった。|いえ,ちか,じどうしゃじこ
activity|活動|We enjoyed many outdoor *activities*.|かつどう|私たちはたくさんの野外活動を楽しんだ。|わたし,やがいかつどう,たの
actor|俳優|He is a famous *actor*.|はいゆう|彼は有名な俳優だ。|かれ,ゆうめい,はいゆう
address|住所|Please write your name and *address*.|じゅうしょ|名前と住所を書いてください。|なまえ,じゅうしょ,か
adult|大人|The ticket is ten dollars for *adults*.|おとな|チケットは大人10ドルです。|おとな
advice|助言|Thank you for your *advice*.|じょげん|助言をありがとうございます。|じょげん
age|年齢|She started skating at the *age* of five.|ねんれい|彼女は5歳でスケートを始めた。|かのじょ,さい,はじ
air|空気、空中|Open the window and let in some fresh *air*.|くうき,くうちゅう|窓を開けて新鮮な空気を入れなさい。|まど,あ,しんせん,くうき,い
airport|空港|We arrived at the *airport* two hours early.|くうこう|私たちは2時間早く空港に着いた。|わたし,じかんはや,くうこう,つ
ambulance|救急車|Someone called an *ambulance*.|きゅうきゅうしゃ|だれかが救急車を呼んだ。|きゅうきゅうしゃ,よ
apartment|アパート、マンション|She lives in a new *apartment*.||彼女は新しいアパートに住んでいる。|かのじょ,あたら,す
area|地域、区域|There are few shops in this *area*.|ちいき,くいき|この地域には店がほとんどない。|ちいき,みせ
artist|芸術家、画家|The *artist* painted this picture in 1900.|げいじゅつか,がか|その画家は1900年にこの絵をかいた。|がか,ねん,え
aunt|おば|My *aunt* lives in Nagoya.||おばは名古屋に住んでいる。|なごや,す
bakery|パン屋|This *bakery* sells delicious bread.|や|このパン屋はとてもおいしいパンを売っている。|や,う
bank|銀行、(川の)土手|I went to the *bank* to get some money.|ぎんこう,かわ,どて|私はお金をおろしに銀行へ行った。|わたし,かね,ぎんこう,い
basement|地下室、地階|The restaurant is in the *basement*.|ちかしつ,ちかい|そのレストランは地階にある。|ちかい
beach|浜辺|We walked along the *beach*.|はまべ|私たちは浜辺を歩いた。|わたし,はまべ,ある
beginning|初め、始まり|I liked the *beginning* of the story.|はじ,はじ|私はその物語の始まりが好きだった。|わたし,ものがたり,はじ,す
bottle|びん、ボトル|He drank a *bottle* of water.||彼はボトル1本の水を飲んだ。|かれ,ぽん,みず,の
bottom|底、いちばん下|The ship is at the *bottom* of the sea.|そこ,した|その船は海の底にある。|ふね,うみ,そこ
bridge|橋|They are building a new *bridge*.|はし|彼らは新しい橋を建設している。|かれ,あたら,はし,けんせつ
building|建物|That tall *building* is a hotel.|たてもの|あの高い建物はホテルです。|たか,たてもの
business|仕事、事業|My father went to New York on *business*.|しごと,じぎょう|父は仕事でニューヨークへ行った。|ちち,しごと,い
capital|首都|Paris is the *capital* of France.|しゅと|パリはフランスの首都だ。|しゅと
captain|船長、(チームの)主将|The *captain* of the ship was very kind.|せんちょう,しゅしょう|その船の船長はとても親切だった。|ふね,せんちょう,しんせつ
care|世話、注意|She takes good *care* of her dog.|せわ,ちゅうい|彼女は犬の世話をよくしている。|かのじょ,いぬ,せわ
castle|城|This *castle* is 400 years old.|しろ|この城は建てられて400年になる。|しろ,た,ねん
ceiling|天井|There is a spider on the *ceiling*.|てんじょう|天井にクモがいる。|てんじょう
center|中心、中央|The park is in the *center* of the city.|ちゅうしん,ちゅうおう|その公園は市の中心にある。|こうえん,し,ちゅうしん
century|世紀|This church was built in the 18th *century*.|せいき|この教会は18世紀に建てられた。|きょうかい,せいき,た
ceremony|儀式、式典|The graduation *ceremony* is in March.|ぎしき,しきてん|卒業式は3月にある。|そつぎょうしき,がつ
chance|機会、可能性|I had a *chance* to talk with her.|きかい,かのうせい|私は彼女と話す機会があった。|わたし,かのじょ,はな,きかい
clerk|店員、事務員|The *clerk* helped me find a shirt.|てんいん,じむいん|店員がシャツを見つけるのを手伝ってくれた。|てんいん,み,てつだ
climate|気候|The *climate* here is mild.|きこう|ここの気候は穏やかだ。|きこう,おだ
clothes|衣服|I want to buy some new *clothes*.|いふく|私は新しい服を買いたい。|わたし,あたら,ふく,か
cloud|雲|There isn't a *cloud* in the sky.|くも|空には雲ひとつない。|そら,くも
coast|海岸、沿岸|They live on the west *coast*.|かいがん,えんがん|彼らは西海岸に住んでいる。|かれ,にしかいがん,す
college|大学|My cousin goes to *college* in Boston.|だいがく|いとこはボストンの大学に通っている。|だいがく,かよ
company|会社|He works for a computer *company*.|かいしゃ|彼はコンピューター会社で働いている。|かれ,かいしゃ,はたら
competition|競争、競技会|She won the swimming *competition*.|きょうそう,きょうぎかい|彼女は水泳の競技会で優勝した。|かのじょ,すいえい,きょうぎかい,ゆうしょう
concert|コンサート、演奏会|The *concert* starts at seven.|えんそうかい|コンサートは7時に始まる。|じ,はじ
contest|コンテスト、競技会|I entered a speech *contest*.|きょうぎかい|私はスピーチコンテストに出場した。|わたし,しゅつじょう
conversation|会話|We had a long *conversation* on the phone.|かいわ|私たちは電話で長い会話をした。|わたし,でんわ,なが,かいわ
corner|角、すみ|The post office is on the *corner*.|かど|郵便局は角にある。|ゆうびんきょく,かど
costume|衣装|She made a *costume* for the play.|いしょう|彼女は劇のための衣装を作った。|かのじょ,げき,いしょう,つく
country|国、いなか|Which *country* do you want to visit?|くに|どの国を訪れたいですか。|くに,おとず
couple|1組の男女、夫婦|A young *couple* lives next door.|くみ,だんじょ,ふうふ|隣に若い夫婦が住んでいる。|となり,わか,ふうふ,す
cousin|いとこ|My *cousin* is two years older than me.||いとこは私より2歳年上だ。|わたし,さいとしうえ
culture|文化|I want to learn about Japanese *culture*.|ぶんか|私は日本の文化について学びたい。|わたし,にほん,ぶんか,まな
custom|慣習、風習|It is a Japanese *custom* to eat soba on New Year's Eve.|かんしゅう,ふうしゅう|大みそかにそばを食べるのは日本の風習だ。|おお,た,にほん,ふうしゅう
customer|(店の)客|There were many *customers* in the shop.|みせ,きゃく|その店には客がたくさんいた。|みせ,きゃく
danger|危険|These animals are in *danger*.|きけん|これらの動物は危険にさらされている。|どうぶつ,きけん
date|日付、日にち|What's the *date* today?|ひづけ,ひ|今日は何日ですか。|きょう,なんにち
daughter|娘|They have two *daughters* and a son.|むすめ|彼らには娘が2人と息子が1人いる。|かれ,むすめ,り,むすこ,り
dentist|歯医者|I have to go to the *dentist* today.|はいしゃ|私は今日、歯医者に行かなければならない。|わたし,きょう,はいしゃ,い
department|(会社などの)部、(店の)売り場|Where is the toy *department*?|かいしゃ,ぶ,みせ,う,ば|おもちゃ売り場はどこですか。|う,ば
desert|砂漠|It is very hot in the *desert*.|さばく|砂漠はとても暑い。|さばく,あつ
dessert|デザート|We had ice cream for *dessert*.||私たちはデザートにアイスクリームを食べた。|わたし,た
dictionary|辞書|Look up the word in your *dictionary*.|じしょ|その単語を辞書で調べなさい。|たんご,じしょ,しら
difference|違い|What is the *difference* between the two?|ちが|その2つの違いは何ですか。|ちが,なん
direction|方向、(directionsで)道順|We are walking in the wrong *direction*.|ほうこう,みちじゅん|私たちは間違った方向に歩いている。|わたし,まちが,ほうこう,ある
disease|病気|The doctor studies heart *disease*.|びょうき|その医者は心臓の病気を研究している。|いしゃ,しんぞう,びょうき,けんきゅう
earth|地球、地面|The *earth* goes around the sun.|ちきゅう,じめん|地球は太陽の周りを回っている。|ちきゅう,たいよう,まわ,まわ
earthquake|地震|There was a big *earthquake* last night.|じしん|昨夜、大きな地震があった。|さくや,おお,じしん
education|教育|*Education* is important for every child.|きょういく|教育はすべての子どもにとって重要だ。|きょういく,こ,じゅうよう
electricity|電気、電力|We should save *electricity*.|でんき,でんりょく|私たちは電気を節約するべきだ。|わたし,でんき,せつやく
elementary school|小学校|My brother goes to *elementary school*.|しょうがっこう|弟は小学校に通っている。|おとうと,しょうがっこう,かよ
elevator|エレベーター|Let's take the *elevator* to the fifth floor.||エレベーターで5階に行きましょう。|かい,い
end|終わり、端|My birthday is at the *end* of May.|お,はし|私の誕生日は5月の終わりだ。|わたし,たんじょうび,がつ,お
enemy|敵|The two countries were once *enemies*.|てき|その2国はかつて敵同士だった。|こく,てきどうし
energy|エネルギー、元気|We need to use less *energy*.|げんき|私たちはエネルギーの使用を減らす必要がある。|わたし,しよう,へ,ひつよう
entrance|入り口、入学|I'll wait for you at the *entrance*.|い,ぐち,にゅうがく|入り口であなたを待っています。|い,ぐち,ま
environment|環境|We must protect the *environment*.|かんきょう|私たちは環境を守らなければならない。|わたし,かんきょう,まも
event|行事、出来事|The sports day is a big *event* at our school.|ぎょうじ,できごと|運動会は私たちの学校の大きな行事だ。|うんどうかい,わたし,がっこう,おお,ぎょうじ
exam|試験|I have a math *exam* tomorrow.|しけん|私は明日、数学の試験がある。|わたし,あした,すうがく,しけん
example|例|Can you give me an *example*?|れい|例を挙げてもらえますか。|れい,あ
exercise|運動、練習問題|Walking is good *exercise*.|うんどう,れんしゅうもんだい|歩くことはよい運動だ。|ある,うんどう
experience|経験|He has a lot of *experience* as a teacher.|けいけん|彼は教師としての経験が豊富だ。|かれ,きょうし,けいけん,ほうふ
experiment|実験|We did an *experiment* in science class.|じっけん|私たちは理科の授業で実験をした。|わたし,りか,じゅぎょう,じっけん
fact|事実|This story is based on *facts*.|じじつ|この物語は事実に基づいている。|ものがたり,じじつ,もと
factory|工場|My uncle works at a car *factory*.|こうじょう|おじは自動車工場で働いている。|じどうしゃこうじょう,はたら
farm|農場|There are many cows on the *farm*.|のうじょう|その農場には牛がたくさんいる。|のうじょう,うし
farmer|農家の人、農場経営者|The *farmer* gets up at five.|のうか,ひと,のうじょうけいえいしゃ|その農家の人は5時に起きる。|のうか,ひと,じ,お
festival|祭り|The summer *festival* is next week.|まつ|夏祭りは来週だ。|なつまつ,らいしゅう
fever|(病気の)熱|I had a *fever* yesterday.|びょうき,ねつ|私は昨日、熱があった。|わたし,きのう,ねつ
field|野原、畑、競技場|The children are playing in the *field*.|のはら,はたけ,きょうぎじょう|子どもたちが野原で遊んでいる。|こ,のはら,あそ
flight|飛行機の便、空の旅|My *flight* to London was late.|ひこうき,びん,そら,たび|私の乗るロンドン行きの便は遅れた。|わたし,の,い,びん,おく
floor|床、階|My room is on the second *floor*.|ゆか,かい|私の部屋は2階にある。|わたし,へや,かい
forest|森林|A lot of birds live in this *forest*.|しんりん|この森林には多くの鳥がすんでいる。|しんりん,おお,とり
friendship|友情|Our *friendship* will never end.|ゆうじょう|私たちの友情は決して終わらない。|わたし,ゆうじょう,けっ,お
furniture|家具|We bought some new *furniture*.|かぐ|私たちは新しい家具を買った。|わたし,あたら,かぐ,か
future|未来、将来|I want to be a vet in the *future*.|みらい,しょうらい|私は将来、獣医になりたい。|わたし,しょうらい,じゅうい
garbage|ごみ、生ごみ|Please take out the *garbage*.|なま|ごみを出してください。|だ
gate|門|Let's meet at the school *gate*.|もん|校門で会いましょう。|こうもん,あ
gesture|身ぶり|He used *gestures* to explain it.|み|彼はそれを説明するために身ぶりを使った。|かれ,せつめい,み,つか
gift|贈り物、才能|This is a *gift* for you.|おく,もの,さいのう|これはあなたへの贈り物です。|おく,もの
goal|目標、ゴール|My *goal* is to speak English well.|もくひょう|私の目標は英語を上手に話すことだ。|わたし,もくひょう,えいご,じょうず,はな
government|政府|The *government* made a new law.|せいふ|政府は新しい法律を作った。|せいふ,あたら,ほうりつ,つく
grade|学年、成績|I'm in the ninth *grade*.|がくねん,せいせき|私は9年生です。|わたし,ねんせい
grandparent|祖父、祖母|I visit my *grandparents* every summer.|そふ,そぼ|私は毎年夏に祖父母を訪ねる。|わたし,まいとしなつ,そふぼ,たず
grass|草、芝生|Keep off the *grass*.|くさ,しばふ|芝生に入ってはいけません。|しばふ,はい
ground|地面|The *ground* was covered with leaves.|じめん|地面は葉でおおわれていた。|じめん,は
guest|(招かれた)客、宿泊客|We have ten *guests* for dinner tonight.|まね,きゃく,しゅくはくきゃく|今夜は夕食に10人の客が来る。|こんや,ゆうしょく,にん,きゃく,く
habit|(個人の)習慣、くせ|Getting up early is a good *habit*.|こじん,しゅうかん|早起きはよい習慣だ。|はやお,しゅうかん
half|半分|*Half* of the students walk to school.|はんぶん|生徒の半分は歩いて通学している。|せいと,はんぶん,ある,つうがく
headache|頭痛|I have a bad *headache*.|ずつう|ひどい頭痛がします。|ずつう
health|健康|Smoking is bad for your *health*.|けんこう|喫煙は健康に悪い。|きつえん,けんこう,わる
heart|心、心臓|She has a kind *heart*.|こころ,しんぞう|彼女は優しい心を持っている。|かのじょ,やさ,こころ,も
heat|熱、暑さ|The *heat* of the sun melted the snow.|ねつ,あつ|太陽の熱が雪を溶かした。|たいよう,ねつ,ゆき,と
height|高さ、身長|What is the *height* of this tower?|たか,しんちょう|この塔の高さはどれくらいですか。|とう,たか
hero|英雄、主人公|He became a national *hero*.|えいゆう,しゅじんこう|彼は国民的英雄になった。|かれ,こくみんてきえいゆう
history|歴史|This town has a long *history*.|れきし|この町には長い歴史がある。|まち,なが,れきし
hole|穴|There is a *hole* in my sock.|あな|私の靴下に穴があいている。|わたし,くつした,あな
holiday|休日、祝日|Tomorrow is a national *holiday*.|きゅうじつ,しゅくじつ|明日は国民の祝日だ。|あした,こくみん,しゅくじつ
hometown|故郷、生まれた町|My *hometown* is famous for its castle.|こきょう,う,まち|私の故郷は城で有名だ。|わたし,こきょう,しろ,ゆうめい
horizon|地平線、水平線|The sun went down below the *horizon*.|ちへいせん,すいへいせん|太陽が地平線の下に沈んだ。|たいよう,ちへいせん,した,しず
hospital|病院|She was in the *hospital* for a week.|びょういん|彼女は1週間入院していた。|かのじょ,しゅうかんにゅういん
housework|家事|I help my parents with the *housework*.|かじ|私は両親の家事を手伝う。|わたし,りょうしん,かじ,てつだ
human|人間|Can robots think like *humans*?|にんげん|ロボットは人間のように考えることができますか。|にんげん,かんが
husband|夫|Her *husband* is a good cook.|おっと|彼女の夫は料理が上手だ。|かのじょ,おっと,りょうり,じょうず
idea|考え、アイデア|That's a great *idea*!|かんが|それはすばらしい考えだ。|かんが
information|情報|I found the *information* on the Internet.|じょうほう|私はインターネットでその情報を見つけた。|わたし,じょうほう,み
instrument|楽器、器具|Can you play any musical *instruments*?|がっき,きぐ|何か楽器を演奏できますか。|なに,がっき,えんそう
interview|面接、インタビュー|I have a job *interview* tomorrow.|めんせつ|私は明日、仕事の面接がある。|わたし,あした,しごと,めんせつ
invention|発明(品)|The light bulb was a great *invention*.|はつめい,ひん|電球は偉大な発明だった。|でんきゅう,いだい,はつめい
invitation|招待(状)|Thank you for the *invitation*.|しょうたい,じょう|ご招待ありがとうございます。|しょうたい
island|島|Japan has many small *islands*.|しま|日本には小さな島がたくさんある。|にほん,ちい,しま
item|品物、項目|You can buy three *items* for ten dollars.|しなもの,こうもく|品物を3つ10ドルで買えます。|しなもの,か
joke|冗談|My uncle often tells *jokes*.|じょうだん|おじはよく冗談を言う。|じょうだん,い
journalist|記者、ジャーナリスト|The *journalist* wrote about the war.|きしゃ|その記者は戦争について書いた。|きしゃ,せんそう,か
journey|(長い)旅|It was a long *journey* across the desert.|なが,たび|それは砂漠を横断する長い旅だった。|さばく,おうだん,なが,たび
kindness|親切|I'll never forget your *kindness*.|しんせつ|あなたの親切を決して忘れません。|しんせつ,けっ,わす
kitchen|台所|My mother is in the *kitchen*.|だいどころ|母は台所にいる。|はは,だいどころ
lake|湖|We went fishing at the *lake*.|みずうみ|私たちは湖へ釣りに行った。|わたし,みずうみ,つ,い
land|土地、陸|He bought some *land* in Hokkaido.|とち,りく|彼は北海道に土地を買った。|かれ,ほっかいどう,とち,か
language|言語、言葉|How many *languages* can you speak?|げんご,ことば|あなたはいくつの言語を話せますか。|げんご,はな
law|法律|Everyone must follow the *law*.|ほうりつ|だれもが法律に従わなければならない。|ほうりつ,したが
lawyer|弁護士|Her dream is to be a *lawyer*.|べんごし|彼女の夢は弁護士になることだ。|かのじょ,ゆめ,べんごし
leaf|葉|A red *leaf* fell on my shoulder.|は|赤い葉が私の肩に落ちた。|あか,は,わたし,かた,お
lesson|授業、レッスン|I have a piano *lesson* on Fridays.|じゅぎょう|私は金曜日にピアノのレッスンがある。|わたし,きんようび
library|図書館、図書室|I borrowed two books from the *library*.|としょかん,としょしつ|私は図書館で本を2冊借りた。|わたし,としょかん,ほん,さつか
life|生活、生命、人生|He enjoyed his *life* in Australia.|せいかつ,せいめい,じんせい|彼はオーストラリアでの生活を楽しんだ。|かれ,せいかつ,たの
line|線、列|People are waiting in *line*.|せん,れつ|人々が列を作って待っている。|ひとびと,れつ,つく,ま
luck|運、幸運|Good *luck* on your test!|うん,こううん|テストの幸運を祈ります。|こううん,いの
magazine|雑誌|I read about it in a *magazine*.|ざっし|私はそれについて雑誌で読んだ。|わたし,ざっし,よ
matter|事柄、問題|This is an important *matter*.|ことがら,もんだい|これは重要な問題だ。|じゅうよう,もんだい
mayor|市長、町長|The *mayor* gave a speech.|しちょう,ちょうちょう|市長がスピーチをした。|しちょう
meal|食事|We had a nice *meal* at the hotel.|しょくじ|私たちはホテルでおいしい食事をした。|わたし,しょくじ
medicine|薬、医学|Take this *medicine* after dinner.|くすり,いがく|夕食後にこの薬を飲みなさい。|ゆうしょくご,くすり,の
member|一員、メンバー|She is a *member* of the art club.|いちいん|彼女は美術部の一員だ。|かのじょ,びじゅつぶ,いちいん
memory|記憶、思い出|I have good *memories* of the trip.|きおく,おも,で|私にはその旅行のよい思い出がある。|わたし,りょこう,おも,で
message|伝言、メッセージ|Can I leave a *message*?|でんごん|伝言をお願いできますか。|でんごん,ねが
middle|真ん中、中央|He stood in the *middle* of the room.|ま,なか,ちゅうおう|彼は部屋の真ん中に立っていた。|かれ,へや,ま,なか,た
midnight|真夜中、午前0時|The party ended at *midnight*.|まよなか,ごぜん,じ|パーティーは真夜中に終わった。|まよなか,お
mistake|間違い、誤り|He made the same *mistake* again.|まちが,あやま|彼はまた同じ間違いをした。|かれ,おな,まちが
moment|瞬間、ちょっとの間|Please wait a *moment*.|しゅんかん,あいだ|ちょっとお待ちください。|ま
mountain|山|The *mountain* is 2,000 meters high.|やま|その山は高さ2,000メートルだ。|やま,たか
museum|博物館、美術館|The *museum* is closed on Mondays.|はくぶつかん,びじゅつかん|その博物館は月曜日は閉まっている。|はくぶつかん,げつようび,し
musician|音楽家|He is a talented *musician*.|おんがくか|彼は才能のある音楽家だ。|かれ,さいのう,おんがくか
nature|自然、性質|I love walking in *nature*.|しぜん,せいしつ|私は自然の中を歩くのが大好きだ。|わたし,しぜん,なか,ある,だいす
neighbor|隣人、近所の人|Our *neighbors* are very friendly.|りんじん,きんじょ,ひと|私たちの隣人はとても親しみやすい。|わたし,りんじん,した
newspaper|新聞|My grandfather reads the *newspaper* every morning.|しんぶん|祖父は毎朝新聞を読む。|そふ,まいあさしんぶん,よ
noise|騒音、物音|Don't make so much *noise*.|そうおん,ものおと|そんなに騒音を立てないで。|そうおん,た
noon|正午|We'll have lunch at *noon*.|しょうご|私たちは正午に昼食をとる。|わたし,しょうご,ちゅうしょく
north|北|The birds fly *north* in spring.|きた|その鳥たちは春に北へ飛ぶ。|とり,はる,きた,と
nurse|看護師|My sister works as a *nurse*.|かんごし|姉は看護師として働いている。|あね,かんごし,はたら
ocean|大洋、海|The Pacific is the largest *ocean*.|たいよう,うみ|太平洋は最も大きい海だ。|たいへいよう,もっと,おお,うみ
office|事務所、会社|My mother's *office* is near the station.|じむしょ,かいしゃ|母の会社は駅の近くにある。|はは,かいしゃ,えき,ちか
opinion|意見|What is your *opinion* about school uniforms?|いけん|制服についてあなたの意見はどうですか。|せいふく,いけん
page|ページ|Open your textbook to *page* 20.||教科書の20ページを開きなさい。|きょうかしょ,ひら
pain|痛み、苦痛|I have a *pain* in my back.|いた,くつう|私は背中に痛みがある。|わたし,せなか,いた
pair|1組、1対|I need a new *pair* of shoes.|くみ,つい|私は新しい靴が1足必要だ。|わたし,あたら,くつ,そくひつよう
parent|親|My *parents* are both teachers.|おや|私の両親は2人とも教師だ。|わたし,りょうしん,り,きょうし
part|部分、役|The first *part* of the book is interesting.|ぶぶん,やく|その本の最初の部分はおもしろい。|ほん,さいしょ,ぶぶん
passenger|乗客|All the *passengers* got off the bus.|じょうきゃく|乗客全員がバスを降りた。|じょうきゃくぜんいん,お
peace|平和|We all hope for world *peace*.|へいわ|私たちはみな世界平和を願っている。|わたし,せかいへいわ,ねが
performance|公演、演技、演奏|Her *performance* on the piano was great.|こうえん,えんぎ,えんそう|彼女のピアノの演奏はすばらしかった。|かのじょ,えんそう
phrase|句、言い回し|I learned a useful English *phrase*.|く,い,まわ|私は役に立つ英語の言い回しを覚えた。|わたし,やく,た,えいご,い,まわ,おぼ
piece|1つ、一片|Would you like a *piece* of cake?|いっぺん|ケーキを1ついかがですか。|
pilot|操縦士、パイロット|The *pilot* landed the plane safely.|そうじゅうし|操縦士は飛行機を安全に着陸させた。|そうじゅうし,ひこうき,あんぜん,ちゃくりく
planet|惑星|The earth is a beautiful *planet*.|わくせい|地球は美しい惑星だ。|ちきゅう,うつく,わくせい
pocket|ポケット|He put the key in his *pocket*.||彼はかぎをポケットに入れた。|かれ,い
poem|詩|She wrote a *poem* about the sea.|し|彼女は海についての詩を書いた。|かのじょ,うみ,し,か
police|警察|Call the *police* right away.|けいさつ|すぐに警察を呼びなさい。|けいさつ,よ
pollution|汚染、公害|Air *pollution* is bad for our health.|おせん,こうがい|大気汚染は私たちの健康に悪い。|たいきおせん,わたし,けんこう,わる
population|人口|What is the *population* of this city?|じんこう|この市の人口はどれくらいですか。|し,じんこう
prefecture|県、府|I live in Chiba *Prefecture*.|けん,ふ|私は千葉県に住んでいる。|わたし,ちばけん,す
president|大統領、社長|The *president* visited Japan last week.|だいとうりょう,しゃちょう|大統領は先週、日本を訪れた。|だいとうりょう,せんしゅう,にほん,おとず
price|価格、値段|The *price* of eggs went up.|かかく,ねだん|卵の値段が上がった。|たまご,ねだん,あ
prize|賞、賞品|She won first *prize* in the contest.|しょう,しょうひん|彼女はコンテストで1等賞をとった。|かのじょ,とうしょう
problem|問題|We have a big *problem*.|もんだい|私たちは大きな問題を抱えている。|わたし,おお,もんだい,かか
professor|教授|He is a *professor* of history.|きょうじゅ|彼は歴史学の教授だ。|かれ,れきしがく,きょうじゅ
program|番組、計画|This is my favorite TV *program*.|ばんぐみ,けいかく|これは私がいちばん好きなテレビ番組だ。|わたし,す,ばんぐみ
purpose|目的|What is the *purpose* of your visit?|もくてき|訪問の目的は何ですか。|ほうもん,もくてき,なん
quarter|4分の1、15分|It's a *quarter* past three.|ぶん,ふん|3時15分です。|じ,ふん
question|質問、問題|May I ask you a *question*?|しつもん,もんだい|質問をしてもいいですか。|しつもん
reason|理由|Tell me the *reason* for your decision.|りゆう|あなたの決心の理由を教えて。|けっしん,りゆう,おし
recipe|レシピ、調理法|This is my grandmother's soup *recipe*.|ちょうりほう|これは祖母のスープのレシピです。|そぼ
restroom|(公共の建物の)トイレ、お手洗い|Excuse me, where is the *restroom*?|こうきょう,たてもの,てあら|すみません、お手洗いはどこですか。|てあら
result|結果|I'm waiting for the *result* of the test.|けっか|私はテストの結果を待っている。|わたし,けっか,ま
river|川|The Shinano is the longest *river* in Japan.|かわ|信濃川は日本でいちばん長い川だ。|しなのがわ,にほん,なが,かわ
roof|屋根|There is a cat on the *roof*.|やね|屋根の上にネコがいる。|やね,うえ
rule|規則、ルール|It's against the *rules*.|きそく|それは規則に反している。|きそく,はん
sale|販売、特売|This T-shirt was on *sale*.|はんばい,とくばい|このTシャツは特売だった。|とくばい
sauce|ソース|This tomato *sauce* is delicious.||このトマトソースはとてもおいしい。|
schedule|予定(表)|What's your *schedule* for tomorrow?|よてい,ひょう|明日の予定はどうなっていますか。|あした,よてい
science|科学、理科|*Science* is my favorite subject.|かがく,りか|理科は私のいちばん好きな教科だ。|りか,わたし,す,きょうか
scientist|科学者|The *scientist* studies whales.|かがくしゃ|その科学者はクジラを研究している。|かがくしゃ,けんきゅう
season|季節|Which *season* do you like best?|きせつ|どの季節がいちばん好きですか。|きせつ,す
seat|座席、席|Please have a *seat*.|ざせき,せき|どうぞ席にお座りください。|せき,すわ
secret|秘密|Can you keep a *secret*?|ひみつ|秘密を守れますか。|ひみつ,まも
section|部分、区域、(店の)コーナー|Milk is in the next *section*.|ぶぶん,くいき,みせ|牛乳は隣のコーナーにあります。|ぎゅうにゅう,となり
sentence|文|Read this *sentence* aloud.|ぶん|この文を声に出して読みなさい。|ぶん,こえ,だ,よ
shape|形|The cake was in the *shape* of a heart.|かたち|そのケーキはハートの形をしていた。|かたち
sickness|(乗り物酔いなどの)体調不良|He was absent because of *sickness*.|の,ものよ,たいちょうふりょう|彼は体調不良のため欠席した。|かれ,たいちょうふりょう,けっせき
side|側、側面|The bank is on the other *side* of the street.|がわ,そくめん|銀行は通りの反対側にある。|ぎんこう,とお,はんたいがわ
sign|標識、看板、合図|The *sign* says "No Parking."|ひょうしき,かんばん,あいず|標識には「駐車禁止」と書いてある。|ひょうしき,ちゅうしゃきんし,か
site|場所、用地、サイト|This is a famous historic *site*.|ばしょ,ようち|ここは有名な史跡だ。|ゆうめい,しせき
size|大きさ、サイズ|Do you have this in a larger *size*?|おお|これのもっと大きいサイズはありますか。|おお
sky|空|The *sky* turned red in the evening.|そら|夕方、空が赤くなった。|ゆうがた,そら,あか
society|社会|We live in an aging *society*.|しゃかい|私たちは高齢化社会に生きている。|わたし,こうれいかしゃかい,い
soldier|兵士|The *soldiers* came home after the war.|へいし|兵士たちは戦争のあと故郷に帰った。|へいし,せんそう,こきょう,かえ
son|息子|Her *son* is in the soccer club.|むすこ|彼女の息子はサッカー部に入っている。|かのじょ,むすこ,ぶ,はい
south|南|The hotel is *south* of the station.|みなみ|そのホテルは駅の南にある。|えき,みなみ
souvenir|みやげ、記念品|I bought some *souvenirs* for my family.|きねんひん|私は家族におみやげを買った。|わたし,かぞく,か
space|宇宙、空間|She wants to travel in *space*.|うちゅう,くうかん|彼女は宇宙を旅したがっている。|かのじょ,うちゅう,たび
speech|演説、スピーチ|His *speech* moved many people.|えんぜつ|彼の演説は多くの人を感動させた。|かれ,えんぜつ,おお,ひと,かんどう
stadium|競技場、スタジアム|The *stadium* was full of fans.|きょうぎじょう|スタジアムはファンでいっぱいだった。|
stage|舞台、段階|The singer came onto the *stage*.|ぶたい,だんかい|歌手が舞台に登場した。|かしゅ,ぶたい,とうじょう
stair|(stairsで)階段|She ran up the *stairs*.|かいだん|彼女は階段を駆け上がった。|かのじょ,かいだん,か,あ
statue|像|The *Statue* of Liberty is in New York.|ぞう|自由の女神像はニューヨークにある。|じゆう,めがみぞう
stomach|胃、おなか|My *stomach* hurts.|い|おなかが痛い。|いた
storm|嵐|The *storm* lasted all night.|あらし|嵐は一晩中続いた。|あらし,ひとばんじゅうつづ
stranger|見知らぬ人|A *stranger* spoke to me at the station.|みし,ひと|駅で見知らぬ人が私に話しかけてきた。|えき,みし,ひと,わたし,はな
subject|教科、主題|Math is a difficult *subject* for me.|きょうか,しゅだい|数学は私には難しい教科だ。|すうがく,わたし,むずか,きょうか
suit|スーツ|My father wears a *suit* to work.||父はスーツを着て仕事に行く。|ちち,き,しごと,い
suitcase|スーツケース|This *suitcase* is too small.||このスーツケースは小さすぎる。|ちい
sunrise|日の出|We got up early to see the *sunrise*.|ひ,で|私たちは日の出を見るために早く起きた。|わたし,ひ,で,み,はや,お
sunset|日没、夕焼け|The *sunset* was beautiful.|にちぼつ,ゆうや|夕焼けは美しかった。|ゆうや,うつく
symbol|象徴、記号|The dove is a *symbol* of peace.|しょうちょう,きごう|ハトは平和の象徴だ。|へいわ,しょうちょう
technology|科学技術|*Technology* has changed our lives.|かがくぎじゅつ|科学技術は私たちの生活を変えた。|かがくぎじゅつ,わたし,せいかつ,か
temperature|温度、気温、体温|The *temperature* will go up tomorrow.|おんど,きおん,たいおん|明日は気温が上がるだろう。|あした,きおん,あ
temple|寺|There are many old *temples* in Nara.|てら|奈良には古い寺がたくさんある。|なら,ふる,てら
theater|劇場、映画館|The *theater* is next to the bank.|げきじょう,えいがかん|その劇場は銀行の隣にある。|げきじょう,ぎんこう,となり
thousand|千、1,000|This bag was five *thousand* yen.|せん|このかばんは5千円だった。|せんえん
tool|道具|A computer is a useful *tool*.|どうぐ|コンピューターは便利な道具だ。|べんり,どうぐ
topic|話題、テーマ|Let's change the *topic*.|わだい|話題を変えましょう。|わだい,か
tour|旅行、見学|We took a *tour* of the factory.|りょこう,けんがく|私たちは工場を見学した。|わたし,こうじょう,けんがく
tourist|観光客|Many *tourists* visit Kyoto in fall.|かんこうきゃく|秋には多くの観光客が京都を訪れる。|あき,おお,かんこうきゃく,きょうと,おとず
tournament|トーナメント、勝ち抜き試合|Our team won the *tournament*.|か,ぬ,しあい|私たちのチームはトーナメントで優勝した。|わたし,ゆうしょう
tower|塔、タワー|You can see the whole city from the *tower*.|とう|その塔から市全体が見える。|とう,しぜんたい,み
tradition|伝統|Tea ceremony is an old Japanese *tradition*.|でんとう|茶道は日本の古い伝統だ。|さどう,にほん,ふる,でんとう
traffic|交通(量)|The *traffic* is heavy in the morning.|こうつう,りょう|朝は交通量が多い。|あさ,こうつうりょう,おお
trash|くず、ごみ|Put the paper in the *trash*.||その紙をごみ箱に捨てなさい。|かみ,はこ,す
treasure|宝物|They found *treasure* on the island.|たからもの|彼らはその島で宝物を見つけた。|かれ,しま,たからもの,み
trouble|困難、心配事|She helped me when I was in *trouble*.|こんなん,しんぱいごと|私が困っていたとき、彼女が助けてくれた。|わたし,こま,かのじょ,たす
uncle|おじ|My *uncle* is a truck driver.||おじはトラックの運転手だ。|うんてんしゅ
uniform|制服、ユニフォーム|We wear a *uniform* at school.|せいふく|私たちは学校で制服を着ている。|わたし,がっこう,せいふく,き
university|(総合)大学|She studies science at the *university*.|そうごう,だいがく|彼女は大学で科学を勉強している。|かのじょ,だいがく,かがく,べんきょう
vacation|休暇|Where did you go during the summer *vacation*?|きゅうか|夏休みの間にどこへ行きましたか。|なつやす,あいだ,い
vegetable|野菜|You should eat more *vegetables*.|やさい|もっと野菜を食べるべきだ。|やさい,た
view|ながめ、景色、意見|The room has a nice *view* of the sea.|けしき,いけん|その部屋からは海のよいながめが見える。|へや,うみ,み
village|村|About 300 people live in this *village*.|むら|この村には約300人が住んでいる。|むら,やく,にん,す
visitor|訪問者、観光客|The zoo has many *visitors* on Sundays.|ほうもんしゃ,かんこうきゃく|その動物園は日曜日に多くの来園者がある。|どうぶつえん,にちようび,おお,らいえんしゃ
voice|声|She has a beautiful *voice*.|こえ|彼女は美しい声をしている。|かのじょ,うつく,こえ
volunteer|ボランティア|I worked as a *volunteer* at the hospital.||私は病院でボランティアとして働いた。|わたし,びょういん,はたら
war|戦争|The *war* ended in 1945.|せんそう|その戦争は1945年に終わった。|せんそう,ねん,お
weather|天気、天候|The *weather* was bad yesterday.|てんき,てんこう|昨日は天気が悪かった。|きのう,てんき,わる
wedding|結婚式|I went to my cousin's *wedding*.|けっこんしき|私はいとこの結婚式に行った。|わたし,けっこんしき,い
weekend|週末|What did you do last *weekend*?|しゅうまつ|先週末は何をしましたか。|せんしゅうまつ,なに
weight|重さ、体重|What is the *weight* of this box?|おも,たいじゅう|この箱の重さはどれくらいですか。|はこ,おも
wheelchair|車いす|He moves around in a *wheelchair*.|くるま|彼は車いすで動き回る。|かれ,くるま,うご,まわ
wife|妻|His *wife* is from Brazil.|つま|彼の妻はブラジル出身だ。|かれ,つま,しゅっしん
winner|勝者、受賞者|The *winner* will get a trip to Okinawa.|しょうしゃ,じゅしょうしゃ|勝者は沖縄旅行がもらえる。|しょうしゃ,おきなわりょこう
wood|木材、(woodsで)森|This table is made of *wood*.|もくざい,もり|このテーブルは木材でできている。|もくざい
world|世界|He is the fastest runner in the *world*.|せかい|彼は世界でいちばん速い走者だ。|かれ,せかい,はや,そうしゃ
writer|作家|She is my favorite *writer*.|さっか|彼女は私のいちばん好きな作家だ。|かのじょ,わたし,す,さっか
chef|料理長、料理人|The *chef* cooked a special dinner for us.|りょうりちょう,りょうりにん|料理長は私たちに特別な夕食を作ってくれた。|りょうりちょう,わたし,とくべつ,ゆうしょく,つく
judge|審査員、裁判官|The *judges* chose the best picture.|しんさいん,さいばんかん|審査員たちは最もよい絵を選んだ。|しんさいん,もっと,え,えら
doctor|医者|The *doctor* told me to stay in bed.|いしゃ|医者は私に寝ているように言った。|いしゃ,わたし,ね,い
coach|コーチ、監督|Our *coach* teaches us how to kick the ball.|かんとく|コーチは私たちにボールのけり方を教えてくれる。|わたし,かた,おし
florist|花屋|I bought some roses from the *florist*.|はなや|私は花屋でバラを買った。|わたし,はなや,か
assistant|助手、アシスタント|The scientist needs an *assistant*.|じょしゅ|その科学者は助手を必要としている。|かがくしゃ,じょしゅ,ひつよう
scissors|はさみ|Cut the paper with these *scissors*.||このはさみで紙を切りなさい。|かみ,き
stamp|切手|I put a *stamp* on the letter.|きって|私は手紙に切手をはった。|わたし,てがみ,きって
socks|靴下|He was wearing blue *socks*.|くつした|彼は青い靴下をはいていた。|かれ,あお,くつした
apron|エプロン|My father wears an *apron* when he cooks.||父は料理をするときエプロンをつける。|ちち,りょうり
toy|おもちゃ|The child is playing with a *toy* train.||その子はおもちゃの電車で遊んでいる。|こ,でんしゃ,あそ
stapler|ホッチキス|May I use your *stapler*?||ホッチキスを使ってもいいですか。|つか
fan|扇風機、うちわ、ファン|It's hot. Please turn on the *fan*.|せんぷうき|暑いです。扇風機をつけてください。|あつ,せんぷうき
gloves|手袋|Put on your *gloves*. It's cold outside.|てぶくろ|手袋をしなさい。外は寒いよ。|てぶくろ,そと,さむ
map|地図|We looked at the *map* to find the museum.|ちず|私たちは博物館をさがすために地図を見た。|わたし,はくぶつかん,ちず,み
mirror|鏡|She looked at herself in the *mirror*.|かがみ|彼女は鏡で自分の姿を見た。|かのじょ,かがみ,じぶん,すがた,み
novel|小説|I'm reading a *novel* about a young doctor.|しょうせつ|私は若い医者についての小説を読んでいる。|わたし,わか,いしゃ,しょうせつ,よ
package|小包、荷物|A *package* arrived from my grandmother.|こづつみ,にもつ|祖母から小包が届いた。|そぼ,こづつみ,とど
alarm|目覚まし時計、警報|I set the *alarm* for six o'clock.|めざ,どけい,けいほう|私は目覚まし時計を6時に合わせた。|わたし,めざ,どけい,じ,あ
aquarium|水族館|We saw dolphins at the *aquarium*.|すいぞくかん|私たちは水族館でイルカを見た。|わたし,すいぞくかん,み
planetarium|プラネタリウム|We learned about stars at the *planetarium*.||私たちはプラネタリウムで星について学んだ。|わたし,ほし,まな
plan|計画、予定|Do you have any *plans* for Sunday?|けいかく,よてい|日曜日は何か予定がありますか。|にちようび,なに,よてい
turnip|カブ|She put a *turnip* in the soup.||彼女はスープにカブを入れた。|かのじょ,い
pumpkin|カボチャ|This *pumpkin* is too big to carry.||このカボチャは大きすぎて運べない。|おお,はこ
bonfire|(屋外の大きな)たき火|We sat around the *bonfire* and sang songs.|おくがい,おお,び|私たちはたき火を囲んで座り、歌を歌った。|わたし,び,かこ,すわ,うた,うた
shell|貝殻、殻|I found a pretty *shell* on the beach.|かいがら,から|私は浜辺できれいな貝殻を見つけた。|わたし,はまべ,かいがら,み
fire|火、火事|There was a *fire* near the station last night.|ひ,かじ|昨夜、駅の近くで火事があった。|さくや,えき,ちか,かじ
candy|キャンディー、あめ|Don't eat too much *candy*.||キャンディーを食べすぎてはいけません。|た
dancer|ダンサー、踊る人|She is the best *dancer* in our class.|おど,ひと|彼女は私たちのクラスでいちばん上手なダンサーだ。|かのじょ,わたし,じょうず
baker|パン職人|The *baker* starts work at four in the morning.|しょくにん|そのパン職人は朝4時に仕事を始める。|しょくにん,あさ,じ,しごと,はじ
way|方法、道|This is the best *way* to learn English.|ほうほう,みち|これは英語を学ぶ最もよい方法だ。|えいご,まな,もっと,ほうほう
baggage|手荷物|Where can I leave my *baggage*?|てにもつ|手荷物はどこに預けられますか。|てにもつ,あず
weekday|平日|The library is open until eight on *weekdays*.|へいじつ|図書館は平日は8時まで利用できる。|としょかん,へいじつ,じ,りよう
hobby|趣味|My *hobby* is taking pictures of trains.|しゅみ|私の趣味は電車の写真をとることだ。|わたし,しゅみ,でんしゃ,しゃしん
city hall|市役所|The *city hall* is across from the park.|しやくしょ|市役所は公園の向かいにある。|しやくしょ,こうえん,む
hall|会館、ホール|The concert *hall* was full of people.|かいかん|コンサートホールは人でいっぱいだった。|ひと
speaker|話す人、演説者|The next *speaker* is a famous doctor.|はな,ひと,えんぜつしゃ|次に話す人は有名な医者だ。|つぎ,はな,ひと,ゆうめい,いしゃ
cell phone|携帯電話|I left my *cell phone* at home.|けいたいでんわ|私は携帯電話を家に置いてきた。|わたし,けいたいでんわ,いえ,お
bus stop|バス停|There is a *bus stop* in front of the school.|てい|学校の前にバス停がある。|がっこう,まえ,てい
pet|ペット|Do you have any *pets*?||ペットを飼っていますか。|か
present|贈り物、プレゼント|I gave her a birthday *present*.|おく,もの|私は彼女に誕生日のプレゼントをあげた。|わたし,かのじょ,たんじょうび
job|仕事、職|My brother is looking for a new *job*.|しごと,しょく|兄は新しい仕事をさがしている。|あに,あたら,しごと
playground|運動場、遊び場|The children are running in the *playground*.|うんどうじょう,あそ,ば|子どもたちが運動場で走っている。|こ,うんどうじょう,はし
gym|体育館、ジム|We play basketball in the *gym*.|たいいくかん|私たちは体育館でバスケットボールをする。|わたし,たいいくかん
bookstore|書店|I bought this dictionary at the *bookstore*.|しょてん|私は書店でこの辞書を買った。|わたし,しょてん,じしょ,か
convenience store|コンビニエンスストア|He bought a drink at the *convenience store*.||彼はコンビニエンスストアで飲み物を買った。|かれ,の,もの,か
runner|走者、ランナー|She is the fastest *runner* on the team.|そうしゃ|彼女はチームでいちばん速い走者だ。|かのじょ,はや,そうしゃ
classroom|教室|We clean our *classroom* every day.|きょうしつ|私たちは毎日教室を掃除する。|わたし,まいにちきょうしつ,そうじ
classmate|同級生|I went to the movies with my *classmates*.|どうきゅうせい|私は同級生たちと映画に行った。|わたし,どうきゅうせい,えいが,い
delivery|配達|The *delivery* will arrive before noon.|はいたつ|配達は正午前に届く。|はいたつ,しょうごまえ,とど
manager|店長、経営者、マネージャー|The *manager* of the shop is very kind.|てんちょう,けいえいしゃ|その店の店長はとても親切だ。|みせ,てんちょう,しんせつ
staff|職員、スタッフ|The hotel *staff* helped us a lot.|しょくいん|ホテルの職員は私たちをたくさん助けてくれた。|しょくいん,わたし,たす
worker|働く人、労働者|The factory has 200 *workers*.|はたら,ひと,ろうどうしゃ|その工場には200人の労働者がいる。|こうじょう,にん,ろうどうしゃ
file|ファイル|Please open the *file* on your computer.||コンピューターでそのファイルを開いてください。|ひら
coin|硬貨、コイン|I found an old *coin* under the sofa.|こうか|私はソファの下で古い硬貨を見つけた。|わたし,した,ふる,こうか,み
key chain|キーホルダー|I bought a *key chain* as a souvenir.||私はおみやげにキーホルダーを買った。|わたし,か
childhood|子ども時代|He spent his *childhood* in France.|こ,じだい|彼は子ども時代をフランスで過ごした。|かれ,こ,じだい,す
minute|(時間の)分、ちょっとの間|The bus will come in five *minutes*.|じかん,ふん,あいだ|バスはあと5分で来る。|ふん,く
hour|1時間|I waited for him for an *hour*.|じかん|私は彼を1時間待った。|わたし,かれ,じかんま
match|試合、マッチ|We watched a tennis *match* on TV.|しあい|私たちはテレビでテニスの試合を見た。|わたし,しあい,み
robot|ロボット|This *robot* can clean the floor.||このロボットは床を掃除できる。|ゆか,そうじ
Internet|インターネット|I looked for the answer on the *Internet*.||私はインターネットで答えをさがした。|わたし,こた
homework|宿題|I have a lot of *homework* today.|しゅくだい|今日は宿題がたくさんある。|きょう,しゅくだい
album|アルバム|She showed me her photo *album*.||彼女は私に写真のアルバムを見せてくれた。|かのじょ,わたし,しゃしん,み
band|バンド、楽団|My brother plays the drums in a *band*.|がくだん|兄はバンドでドラムをたたいている。|あに
marathon|マラソン|She ran her first *marathon* last year.||彼女は去年、初めてマラソンを走った。|かのじょ,きょねん,はじ,はし
course|課程、講座、進路|I'm taking an English *course* this summer.|かてい,こうざ,しんろ|私はこの夏、英語の講座を受けている。|わたし,なつ,えいご,こうざ,う
silk|絹、シルク|This scarf feels soft because it is *silk*.|きぬ|このスカーフは絹なので、手ざわりがやわらかい。|きぬ,て
community|地域社会、共同体|Our *community* has a small library.|ちいきしゃかい,きょうどうたい|私たちの地域には小さな図書館がある。|わたし,ちいき,ちい,としょかん
flute|フルート|She practices the *flute* after dinner.||彼女は夕食のあとにフルートを練習する。|かのじょ,ゆうしょく,れんしゅう
signal|信号、合図|Wait here until the *signal* changes.|しんごう,あいず|信号が変わるまでここで待ちなさい。|しんごう,か,ま
base|(野球の)塁、土台|He ran to first *base*.|やきゅう,るい,どだい|彼は一塁に走った。|かれ,いちるい,はし
smartphone|スマートフォン|I took this photo with my *smartphone*.||私はこの写真をスマートフォンでとった。|わたし,しゃしん
brush|ブラシ、筆|I washed the *brush* after painting.|ふで|私は絵をかいたあと、筆を洗った。|わたし,え,ふで,あら
pancake|パンケーキ|I put honey on my *pancake*.||私はパンケーキにはちみつをかけた。|わたし
chapter|(本の)章|The last *chapter* is very sad.|ほん,しょう|最後の章はとても悲しい。|さいご,しょう,かな
button|ボタン|Which *button* turns on the light?||どのボタンで明かりがつきますか。|あ
fitting room|試着室|The *fitting room* is next to the mirror.|しちゃくしつ|試着室は鏡の隣にあります。|しちゃくしつ,かがみ,となり
copying machine|コピー機|The *copying machine* is out of paper.|き|コピー機の紙が切れている。|き,かみ,き
theme|テーマ、主題|The *theme* of my speech is water.|しゅだい|私のスピーチのテーマは水です。|わたし,みず
coupon|クーポン券、割引券|I used a *coupon* to buy the pizza.|けん,わりびきけん|私はそのピザを買うのにクーポン券を使った。|わたし,か,けん,つか
skill|技術、腕前|You need *skill* to make this chair.|ぎじゅつ,うでまえ|このいすを作るには技術が必要だ。|つく,ぎじゅつ,ひつよう
committee|委員会|The *committee* meets every Monday.|いいんかい|その委員会は毎週月曜日に集まる。|いいんかい,まいしゅうげつようび,あつ
location|場所、位置|Tell me the *location* of the hospital.|ばしょ,いち|病院の場所を教えてください。|びょういん,ばしょ,おし
viewer|(テレビなどを)見る人、視聴者|The program has many young *viewers*.|み,ひと,しちょうしゃ|その番組には若い視聴者がたくさんいる。|ばんぐみ,わか,しちょうしゃ
spot|場所、地点|This is a good *spot* for fishing.|ばしょ,ちてん|ここは釣りによい場所だ。|つ,ばしょ
choice|選択、選択肢|You have two *choices*, tea or coffee.|せんたく,せんたくし|紅茶かコーヒーの2つの選択肢があります。|こうちゃ,せんたくし
safety|安全|Wear a helmet for your *safety*.|あんぜん|安全のためにヘルメットをかぶりなさい。|あんぜん
guard|警備員、見張り|A *guard* is standing at the gate.|けいびいん,みは|警備員が門のところに立っている。|けいびいん,もん,た
clothing|衣類、衣服|That store sells warm *clothing*.|いるい,いふく|あの店は暖かい衣類を売っている。|みせ,あたた,いるい,う
pride|誇り、自尊心|He talked about his town with *pride*.|ほこ,じそんしん|彼は誇りをもって自分の町のことを話した。|かれ,ほこ,じぶん,まち,はな
fee|料金、会費|The *fee* for the lesson is ten dollars.|りょうきん,かいひ|そのレッスンの料金は10ドルです。|りょうきん
website|ウェブサイト|You can see the map on their *website*.||彼らのウェブサイトで地図を見ることができる。|かれ,ちず,み
hiking|ハイキング|We went *hiking* near the lake.||私たちは湖の近くへハイキングに行った。|わたし,みずうみ,ちか,い
list|一覧表、リスト|Mom made a shopping *list*.|いちらんひょう|お母さんは買い物のリストを作った。|かあ,か,もの,つく
textbook|教科書|Open your *textbook* to page ten.|きょうかしょ|教科書の10ページを開きなさい。|きょうかしょ,ひら
salesclerk|店員|The *salesclerk* found my size.|てんいん|店員が私のサイズを見つけてくれた。|てんいん,わたし,み
grandson|孫息子|Her *grandson* is three years old.|まごむすこ|彼女の孫息子は3歳です。|かのじょ,まごむすこ,さい
poster|ポスター|There is a *poster* on the wall.||壁にポスターがはってある。|かべ
pasta|パスタ|I had *pasta* and salad for lunch.||私は昼食にパスタとサラダを食べた。|わたし,ちゅうしょく,た
can|缶、(助動詞で)~できる|He opened a *can* of beans.|かん,じょどうし|彼は豆の缶を開けた。|かれ,まめ,かん,あ
scarf|スカーフ、マフラー|She wore a red *scarf* around her neck.||彼女は首に赤いマフラーを巻いていた。|かのじょ,くび,あか,ま
counter|(店などの)カウンター|Please pay at the *counter*.|みせ|カウンターでお支払いください。|しはら
crossing|横断歩道、交差点|Be careful at the *crossing*.|おうだんほどう,こうさてん|横断歩道では気をつけなさい。|おうだんほどう,き
similarity|似ている点、類似点|I found a *similarity* between the two stories.|に,てん,るいじてん|私はその2つの話に似ている点を見つけた。|わたし,はなし,に,てん,み
chorus|合唱、合唱部|Our *chorus* won first prize.|がっしょう,がっしょうぶ|私たちの合唱部は優勝した。|わたし,がっしょうぶ,ゆうしょう
blackboard|黒板|The teacher wrote a word on the *blackboard*.|こくばん|先生は黒板に単語を1つ書いた。|せんせい,こくばん,たんご,か
glasses|めがね|My grandfather wears *glasses* when he reads.||祖父は本を読むときにめがねをかける。|そふ,ほん,よ
title|題名、タイトル|I forgot the *title* of the song.|だいめい|私はその歌の題名を忘れた。|わたし,うた,だいめい,わす
rugby|ラグビー|They play *rugby* on Sundays.||彼らは日曜日にラグビーをする。|かれ,にちようび
campaign|(社会的な)運動、キャンペーン|The town started a *campaign* to save water.|しゃかいてき,うんどう|町は水を節約する運動を始めた。|まち,みず,せつやく,うんどう,はじ
basket|かご、バスケット|She put the eggs in a *basket*.||彼女は卵をかごに入れた。|かのじょ,たまご,い
score|得点、点数|The final *score* was three to one.|とくてん,てんすう|最終の得点は3対1だった。|さいしゅう,とくてん,たい
sheet|(紙などの)1枚、シーツ|Write your name on this *sheet* of paper.|かみ,まい|この紙に名前を書きなさい。|かみ,なまえ,か`,
"形容詞": `
absent|欠席の|Three students are *absent* today.|けっせき|今日は3人の生徒が欠席している。|きょう,にん,せいと,けっせき
afraid|怖がって、恐れて|I'm *afraid* of snakes.|こわ,おそ|私はヘビが怖い。|わたし,こわ
alive|生きている|The fish is still *alive*.|い|その魚はまだ生きている。|さかな,い
alone|ひとりで、ただ~だけ|She lives *alone* in a small house.||彼女は小さな家にひとりで住んでいる。|かのじょ,ちい,いえ,す
amazing|驚くほどすばらしい|The view from the top was *amazing*.|おどろ|頂上からのながめは驚くほどすばらしかった。|ちょうじょう,おどろ
ancient|古代の|I'm interested in *ancient* Egypt.|こだい|私は古代エジプトに興味がある。|わたし,こだい,きょうみ
angry|怒った|My father was *angry* with me.|おこ|父は私に怒っていた。|ちち,わたし,おこ
asleep|眠って|The baby is *asleep* in the bed.|ねむ|赤ちゃんはベッドで眠っている。|あか,ねむ
beautiful|美しい|Kyoto has many *beautiful* gardens.|うつく|京都には美しい庭がたくさんある。|きょうと,うつく,にわ
boring|退屈な、つまらない|The movie was long and *boring*.|たいくつ|その映画は長くて退屈だった。|えいが,なが,たいくつ
brave|勇敢な|The *brave* girl saved the child.|ゆうかん|その勇敢な少女は子どもを救った。|ゆうかん,しょうじょ,こ,すく
bright|明るい、輝いている|The moon is very *bright* tonight.|あか,かがや|今夜は月がとても明るい。|こんや,つき,あか
broken|壊れた|This clock is *broken*.|こわ|この時計は壊れている。|とけい,こわ
busy|忙しい、にぎやかな|I'm *busy* with my homework.|いそが|私は宿題で忙しい。|わたし,しゅくだい,いそが
careful|注意深い|Be *careful* with that knife.|ちゅういぶか|そのナイフには注意してください。|ちゅうい
cheap|安い|These shoes were very *cheap*.|やす|この靴はとても安かった。|くつ,やす
clear|はっきりした、晴れた|The sky is *clear* today.|は|今日は空が晴れている。|きょう,そら,は
clever|利口な|My dog is very *clever*.|りこう|私の犬はとても利口だ。|わたし,いぬ,りこう
common|よくある、共通の|Smith is a *common* name in America.|きょうつう|スミスはアメリカではよくある名前だ。|なまえ
comfortable|ここちよい|This chair is very *comfortable*.||このいすはとてもここちよい。|
convenient|便利な|The new station is *convenient* for us.|べんり|新しい駅は私たちにとって便利だ。|あたら,えき,わたし,べんり
crowded|混雑した|The train was *crowded* this morning.|こんざつ|今朝は電車が混雑していた。|けさ,でんしゃ,こんざつ
daily|毎日の、日常の|Computers are part of our *daily* life.|まいにち,にちじょう|コンピューターは私たちの日常生活の一部だ。|わたし,にちじょうせいかつ,いちぶ
dangerous|危険な|It is *dangerous* to swim in this river.|きけん|この川で泳ぐのは危険だ。|かわ,およ,きけん
dark|暗い|It gets *dark* early in winter.|くら|冬は早く暗くなる。|ふゆ,はや,くら
dead|死んでいる|I found a *dead* bird in the garden.|し|私は庭で死んだ鳥を見つけた。|わたし,にわ,し,とり,み
deep|深い|This lake is very *deep*.|ふか|この湖はとても深い。|みずうみ,ふか
delicious|とてもおいしい|The soup was *delicious*.||そのスープはとてもおいしかった。|
different|違った、異なる|We have *different* opinions.|ちが,こと|私たちは異なる意見を持っている。|わたし,こと,いけん,も
difficult|難しい|This question is too *difficult* for me.|むずか|この質問は私には難しすぎる。|しつもん,わたし,むずか
dirty|汚い|Put your *dirty* clothes here.|きたな|汚い服をここに入れなさい。|きたな,ふく,い
double|2倍の、二重の|I'd like a *double* cheeseburger.|ばい,にじゅう|ダブルチーズバーガーをください。|
dry|乾いた|The air is *dry* in winter.|かわ|冬は空気が乾いている。|ふゆ,くうき,かわ
easy|簡単な、やさしい|The test was *easy* for her.|かんたん|そのテストは彼女には簡単だった。|かのじょ,かんたん
elderly|年配の|He gave his seat to an *elderly* woman.|ねんぱい|彼は年配の女性に席をゆずった。|かれ,ねんぱい,じょせい,せき
electric|電気の|My father bought an *electric* car.|でんき|父は電気自動車を買った。|ちち,でんきじどうしゃ,か
empty|からの|The box was *empty*.||その箱はからだった。|はこ
excellent|すばらしい、優れた|You did an *excellent* job.|すぐ|あなたはすばらしい仕事をした。|しごと
excited|興奮した、わくわくした|The children are *excited* about the trip.|こうふん|子どもたちは旅行にわくわくしている。|こ,りょこう
exciting|(物事が)わくわくさせる|It was an *exciting* game.|ものごと|それはわくわくさせる試合だった。|しあい
expensive|(値段が)高い|This watch is too *expensive*.|ねだん,たか|この腕時計は高すぎる。|うでどけい,たか
famous|有名な|He is a *famous* baseball player.|ゆうめい|彼は有名な野球選手だ。|かれ,ゆうめい,やきゅうせんしゅ
favorite|お気に入りの、いちばん好きな|What is your *favorite* subject?|き,い,す|あなたのいちばん好きな教科は何ですか。|す,きょうか,なん
foreign|外国の|She can speak two *foreign* languages.|がいこく|彼女は2つの外国語を話せる。|かのじょ,がいこくご,はな
free|自由な、ひまな、無料の|Are you *free* this afternoon?|じゆう,むりょう|今日の午後はひまですか。|きょう,ごご
fresh|新鮮な|I bought some *fresh* fruit.|しんせん|私は新鮮な果物を買った。|わたし,しんせん,くだもの,か
friendly|親しみやすい|The people in the town were *friendly*.|した|その町の人々は親しみやすかった。|まち,ひとびと,した
full|いっぱいの、満腹の|The bus was *full* of students.|まんぷく|バスは生徒でいっぱいだった。|せいと
funny|おかしい、こっけいな|He told us a *funny* story.||彼は私たちにこっけいな話をした。|かれ,わたし,はなし
glad|うれしい|I'm *glad* to see you.||お会いできてうれしいです。|あ
global|地球規模の、世界的な|Pollution is a *global* problem.|ちきゅうきぼ,せかいてき|汚染は地球規模の問題だ。|おせん,ちきゅうきぼ,もんだい
healthy|健康な、健康によい|Eating vegetables is *healthy*.|けんこう,けんこう|野菜を食べることは健康によい。|やさい,た,けんこう
heavy|重い、(雨などが)激しい|This desk is too *heavy* to move.|おも,あめ,はげ|この机は重すぎて動かせない。|つくえ,おも,うご
helpful|役に立つ|Your advice was very *helpful*.|やく,た|あなたの助言はとても役に立った。|じょげん,やく,た
honest|正直な|He is an *honest* boy.|しょうじき|彼は正直な少年だ。|かれ,しょうじき,しょうねん
huge|巨大な|There is a *huge* tree in the park.|きょだい|公園に巨大な木がある。|こうえん,きょだい,き
hungry|空腹の|I'm so *hungry* that I can't walk.|くうふく|私は空腹すぎて歩けない。|わたし,くうふく,ある
important|重要な|Sleep is *important* for your health.|じゅうよう|睡眠は健康にとって重要だ。|すいみん,けんこう,じゅうよう
impossible|不可能な|It is *impossible* to finish this today.|ふかのう|これを今日終えるのは不可能だ。|きょうお,ふかのう
interesting|興味深い|I read an *interesting* book about space.|きょうみぶか|私は宇宙についての興味深い本を読んだ。|わたし,うちゅう,きょうみぶか,ほん,よ
international|国際的な|English is an *international* language.|こくさいてき|英語は国際的な言語だ。|えいご,こくさいてき,げんご
kind|親切な|The nurse was *kind* to everyone.|しんせつ|その看護師はみんなに親切だった。|かんごし,しんせつ
large|(大きさや数量が)大きい、広い|They live in a *large* house.|おお,すうりょう,おお,ひろ|彼らは大きな家に住んでいる。|かれ,おお,いえ,す
lazy|怠惰な、なまけた|My *lazy* cat sleeps all day.|たいだ|なまけ者の私のネコは一日中眠っている。|もの,わたし,いちにちじゅうねむ
local|地元の|We ate *local* food in the village.|じもと|私たちはその村で地元の食べ物を食べた。|わたし,むら,じもと,た,もの,た
lonely|孤独な、さびしい|He felt *lonely* in the new town.|こどく|彼は新しい町でさびしく感じた。|かれ,あたら,まち,かん
lost|道に迷った、失われた|We got *lost* in the forest.|みち,まよ,うしな|私たちは森で道に迷った。|わたし,もり,みち,まよ
loud|(音や声が)大きい|The music is too *loud*.|おと,こえ,おお|その音楽は音が大きすぎる。|おんがく,おと,おお
low|低い|The table is too *low* for me.|ひく|そのテーブルは私には低すぎる。|わたし,ひく
lucky|幸運な|I was *lucky* to get the ticket.|こううん|そのチケットが手に入って幸運だった。|て,はい,こううん
main|主な|What is the *main* idea of this story?|おも|この話の主な内容は何ですか。|はなし,おも,ないよう,なん
modern|現代の、近代的な|She likes *modern* art.|げんだい,きんだいてき|彼女は現代美術が好きだ。|かのじょ,げんだいびじゅつ,す
narrow|(幅が)狭い|This street is very *narrow*.|はば,せま|この通りはとても狭い。|とお,せま
natural|自然の、当然の|This drink is made from *natural* fruits.|しぜん,とうぜん|この飲み物は自然の果物から作られている。|の,もの,しぜん,くだもの,つく
necessary|必要な|It is *necessary* to wear a helmet.|ひつよう|ヘルメットをかぶることが必要だ。|ひつよう
nervous|緊張した、不安な|I was *nervous* before the speech.|きんちょう,ふあん|私はスピーチの前に緊張していた。|わたし,まえ,きんちょう
noisy|騒がしい|My classmates are sometimes *noisy*.|さわ|私の同級生はときどき騒がしい。|わたし,どうきゅうせい,さわ
official|公式の|English is the *official* language of the country.|こうしき|英語はその国の公用語だ。|えいご,くに,こうようご
perfect|完璧な|His English is *perfect*.|かんぺき|彼の英語は完璧だ。|かれ,えいご,かんぺき
polite|礼儀正しい、ていねいな|The boy was very *polite* to us.|れいぎただ|その少年は私たちにとても礼儀正しかった。|しょうねん,わたし,れいぎただ
poor|貧しい、かわいそうな|She helped many *poor* people.|まず|彼女は多くの貧しい人々を助けた。|かのじょ,おお,まず,ひとびと,たす
popular|人気のある|Soccer is *popular* all over the world.|にんき|サッカーは世界中で人気がある。|せかいじゅう,にんき
possible|可能な|Is it *possible* to change the date?|かのう|日にちを変えることは可能ですか。|ひ,か,かのう
proud|誇りに思って|I'm *proud* of my son.|ほこ,おも|私は息子を誇りに思っている。|わたし,むすこ,ほこ,おも
public|公共の|Don't use your phone in *public* places.|こうきょう|公共の場所で電話を使わないで。|こうきょう,ばしょ,でんわ,つか
quiet|静かな|Please be *quiet* in the hospital.|しず|病院では静かにしてください。|びょういん,しず
ready|用意ができた|Dinner is *ready*.|ようい|夕食の用意ができましたよ。|ゆうしょく,ようい
real|本当の、本物の|Is this a *real* diamond?|ほんとう,ほんもの|これは本物のダイヤモンドですか。|ほんもの
rich|金持ちの、豊かな|He became *rich* after he sold his company.|かねも,ゆた|彼は会社を売ったあと金持ちになった。|かれ,かいしゃ,う,かねも
sad|悲しい|I felt *sad* when my friend moved away.|かな|友達が引っ越したとき、私は悲しかった。|ともだち,ひ,こ,わたし,かな
safe|安全な|Keep this key in a *safe* place.|あんぜん|このかぎを安全な場所に保管しなさい。|あんぜん,ばしょ,ほかん
same|同じ|We go to the *same* school.|おな|私たちは同じ学校に通っている。|わたし,おな,がっこう,かよ
serious|深刻な、まじめな|Water pollution is a *serious* problem.|しんこく|水質汚染は深刻な問題だ。|すいしつおせん,しんこく,もんだい
several|いくつかの|I have been there *several* times.||私はそこに何度か行ったことがある。|わたし,なんど,い
sharp|鋭い|This knife is very *sharp*.|するど|このナイフはとても鋭い。|するど
shy|内気な、恥ずかしがりの|My sister is too *shy* to sing in public.|うちき,は|妹は内気すぎて人前で歌えない。|いもうと,うちき,ひとまえ,うた
sick|病気の|He was *sick* in bed yesterday.|びょうき|彼は昨日、病気で寝ていた。|かれ,きのう,びょうき,ね
similar|よく似た|Your bag is *similar* to mine.|に|あなたのかばんは私のとよく似ている。|わたし,に
simple|単純な、簡素な|The answer was very *simple*.|たんじゅん,かんそ|答えはとても単純だった。|こた,たんじゅん
sleepy|眠い|I felt *sleepy* after lunch.|ねむ|私は昼食後に眠くなった。|わたし,ちゅうしょくご,ねむ
special|特別な|Today is a *special* day for us.|とくべつ|今日は私たちにとって特別な日だ。|きょう,わたし,とくべつ,ひ
strange|奇妙な、見知らぬ|I had a *strange* dream last night.|きみょう,みし|昨夜、奇妙な夢を見た。|さくや,きみょう,ゆめ,み
strict|厳しい|Our coach is very *strict*.|きび|私たちのコーチはとても厳しい。|わたし,きび
strong|強い|He is *strong* enough to carry the box.|つよ|彼はその箱を運べるほど力が強い。|かれ,はこ,はこ,ちから,つよ
sudden|突然の|There was a *sudden* change in the weather.|とつぜん|天気に突然の変化があった。|てんき,とつぜん,へんか
sure|確信して|Are you *sure* about that?|かくしん|それは確かですか。|たし
surprised|驚いた|I was *surprised* at the news.|おどろ|私はその知らせに驚いた。|わたし,し,おどろ
terrible|ひどい|I had a *terrible* headache.||私はひどい頭痛がした。|わたし,ずつう
thick|厚い、太い|This dictionary is very *thick*.|あつ,ふと|この辞書はとても厚い。|じしょ,あつ
thin|薄い、細い|Cut the ham into *thin* pieces.|うす,ほそ|ハムを薄く切りなさい。|うす,き
thirsty|のどがかわいた|I'm *thirsty*. Can I have some water?||のどがかわきました。水をもらえますか。|みず
tired|疲れた|I was too *tired* to study.|つか|私は疲れすぎて勉強できなかった。|わたし,つか,べんきょう
traditional|伝統的な|A kimono is *traditional* Japanese clothing.|でんとうてき|着物は日本の伝統的な衣服だ。|きもの,にほん,でんとうてき,いふく
useful|有用な、役立つ|This app is *useful* for learning words.|ゆうよう,やくだ|このアプリは単語を学ぶのに役立つ。|たんご,まな,やくだ
usual|いつもの|I got up earlier than *usual*.||私はいつもより早く起きた。|わたし,はや,お
warm|暖かい、温かい|It is getting *warm*.|あたた,あたた|だんだん暖かくなってきている。|あたた
weak|弱い|I'm *weak* in math.|よわ|私は数学が弱い。|わたし,すうがく,よわ
wet|ぬれた|My shoes are *wet* because of the rain.||雨のせいで靴がぬれている。|あめ,くつ
whole|全体の、~全部|He ate the *whole* pizza.|ぜんたい,ぜんぶ|彼はそのピザを全部食べた。|かれ,ぜんぶた
wide|(幅が)広い|This river is very *wide*.|はば,ひろ|この川はとても幅が広い。|かわ,はば,ひろ
wild|野生の|We saw *wild* deer in the mountains.|やせい|私たちは山で野生のシカを見た。|わたし,やま,やせい,み
wonderful|すばらしい|We had a *wonderful* time.||私たちはすばらしい時間を過ごした。|わたし,じかん,す
wooden|木製の|They crossed a *wooden* bridge.|もくせい|彼らは木製の橋を渡った。|かれ,もくせい,はし,わた
worse|より悪い|The weather is getting *worse*.|わる|天気はより悪くなっている。|てんき,わる
wrong|間違った|You took the *wrong* bus.|まちが|あなたは間違ったバスに乗りました。|まちが,の
young|若い|She looks *young* for her age.|わか|彼女は年のわりに若く見える。|かのじょ,とし,わか,み
correct|正しい、正確な|Choose the *correct* answer.|ただ,せいかく|正しい答えを選びなさい。|ただ,こた,えら
enough|十分な|We don't have *enough* time.|じゅうぶん|私たちには十分な時間がない。|わたし,じゅうぶん,じかん
such|そのような、そんなに|I have never seen *such* a big dog.||私はそんなに大きい犬を見たことがない。|わたし,おお,いぬ,み
another|もう1つの、別の|Would you like *another* cup of tea?|べつ|お茶をもう1杯いかがですか。|ちゃ,ぱい
tight|(服などが)きつい|These jeans are too *tight* for me.|ふく|このジーンズは私にはきつすぎる。|わたし
silent|静かな、無言の|Everyone was *silent* during the test.|しず,むごん|テストの間、みんな静かだった。|あいだ,しず
little|(a littleで)少量の、小さい|There is a *little* milk in the glass.|しょうりょう,ちい|グラスに少し牛乳が入っている。|すこ,ぎゅうにゅう,はい
professional|プロの、専門的な|He wants to be a *professional* soccer player.|せんもんてき|彼はプロのサッカー選手になりたがっている。|かれ,せんしゅ
unknown|知られていない、未知の|The name of the writer is *unknown*.|し,みち|その作家の名前は知られていない。|さっか,なまえ,し
well-known|よく知られた|He is a *well-known* singer in Japan.|し|彼は日本でよく知られた歌手だ。|かれ,にほん,し,かしゅ
sliced|薄く切った、スライスした|I put *sliced* tomatoes on the bread.|うす,き|私は薄く切ったトマトをパンにのせた。|わたし,うす,き
colorful|色彩豊かな、カラフルな|She was wearing a *colorful* dress.|しきさいゆた|彼女は色彩豊かなドレスを着ていた。|かのじょ,しきさいゆた,き
light|軽い、明るい|This bag is very *light*.|かる,あか|このかばんはとても軽い。|かる
nearest|最も近い、最寄りの|Where is the *nearest* post office?|もっと,ちか,もよ|最寄りの郵便局はどこですか。|もよ,ゆうびんきょく
worst|最も悪い、最悪の|It was the *worst* day of my life.|もっと,わる,さいあく|それは人生で最悪の日だった。|じんせい,さいあく,ひ
cloudy|くもった|It was *cloudy*, but it didn't rain.||くもっていたが、雨は降らなかった。|あめ,ふ
under|~の下に、~未満の|The cat is sleeping *under* the table.|した,みまん|ネコがテーブルの下で眠っている。|した,ねむ
no one|だれも~ない|*No one* knows his real name.||だれも彼の本当の名前を知らない。|かれ,ほんとう,なまえ,し
unique|独特な、ほかにない|This bird has a *unique* voice.|どくとく|この鳥は独特な声をしている。|とり,どくとく,こえ
further|それ以上の、さらに|I have no *further* questions.|いじょう|私にはこれ以上の質問はありません。|わたし,いじょう,しつもん
latest|最新の|This is the *latest* news about the storm.|さいしん|これが嵐についての最新のニュースです。|あらし,さいしん
familiar|よく知られた、見覚えのある|I saw a *familiar* face at the party.|し,みおぼ|私はパーティーで見覚えのある顔を見た。|わたし,みおぼ,かお,み
upset|取り乱した、腹を立てた|She was *upset* because she lost her ring.|と,みだ,はら,た|彼女は指輪をなくして取り乱していた。|かのじょ,ゆびわ,と,みだ
nobody|だれも~ない|*Nobody* answered the phone.||だれも電話に出なかった。|でんわ,で
everything|すべてのこと、何もかも|He told me *everything* about the accident.|なに|彼はその事故についてすべてを私に話した。|かれ,じこ,わたし,はな
few|(a fewで)少しの、ほとんどない|*Few* people know this beach.|すこ|この浜辺を知っている人はほとんどいない。|はまべ,し,ひと`,
"副詞・前置詞など": `
abroad|外国に、外国で|My brother is studying *abroad*.|がいこく,がいこく|兄は外国で勉強している。|あに,がいこく,べんきょう
across|~を横切って|He swam *across* the river.|よこぎ|彼は川を泳いで渡った。|かれ,かわ,およ,わた
actually|実は、実際に|*Actually*, I don't like coffee.|じつ,じっさい|実は、私はコーヒーが好きではない。|じつ,わたし,す
against|~に反対して、~に対抗して|We played *against* a strong team.|はんたい,たいこう|私たちは強いチームと対戦した。|わたし,つよ,たいせん
ago|(今から)~前に|I came here three years *ago*.|いま,まえ|私は3年前にここに来た。|わたし,ねんまえ,き
almost|ほとんど、もう少しで|It's *almost* time for dinner.|すこ|もう少しで夕食の時間だ。|すこ,ゆうしょく,じかん
along|~に沿って|We walked *along* the river.|そ|私たちは川に沿って歩いた。|わたし,かわ,そ,ある
already|すでに、もう|I have *already* eaten lunch.||私はもう昼食を食べた。|わたし,ちゅうしょく,た
although|~だけれども|*Although* it was raining, we went out.||雨が降っていたけれども、私たちは出かけた。|あめ,ふ,わたし,で
among|(3つ以上)の間で、~の中で|This song is popular *among* young people.|いじょう,あいだ,なか|この歌は若者の間で人気がある。|うた,わかもの,あいだ,にんき
anymore|(否定文で)もう~ない|I don't live there *anymore*.|ひていぶん|私はもうそこに住んでいない。|わたし,す
anytime|いつでも|You can call me *anytime*.||いつでも私に電話していいですよ。|わたし,でんわ
anyway|とにかく、いずれにせよ|It was cold, but we went swimming *anyway*.||寒かったが、とにかく私たちは泳ぎに行った。|さむ,わたし,およ,い
anywhere|(疑問文で)どこかに、(否定文で)どこにも|I can't find my glasses *anywhere*.|ぎもんぶん,ひていぶん|めがねがどこにも見つからない。|み
apart|離れて|They live far *apart*.|はな|彼らは遠く離れて住んでいる。|かれ,とお,はな,す
because|~なので、なぜなら|I stayed home *because* I was sick.||病気だったので、私は家にいた。|びょうき,わたし,いえ
behind|~の後ろに|The dog is *behind* the door.|うし|その犬はドアの後ろにいる。|いぬ,うし
below|~より下に|The temperature is *below* zero.|した|気温は0度より下だ。|きおん,ど,した
beside|~のそばに|She sat *beside* her mother.||彼女は母親のそばに座った。|かのじょ,ははおや,すわ
between|(2つ)の間に|The shop is *between* the bank and the station.|あいだ|その店は銀行と駅の間にある。|みせ,ぎんこう,えき,あいだ
carefully|注意深く|Listen *carefully* to the teacher.|ちゅういぶか|先生の話を注意深く聞きなさい。|せんせい,はなし,ちゅういぶか,き
during|~の間(ずっと)、~の間に|I visited Kyoto *during* the holidays.|あいだ,あいだ|私は休日の間に京都を訪れた。|わたし,きゅうじつ,あいだ,きょうと,おとず
early|早く|He gets up *early* every day.|はや|彼は毎日早く起きる。|かれ,まいにちはや,お
easily|簡単に|She answered the question *easily*.|かんたん|彼女はその質問に簡単に答えた。|かのじょ,しつもん,かんたん,こた
either|(否定文で)~もまた…ない|I don't like tennis, *either*.|ひていぶん|私もテニスが好きではない。|わたし,す
else|そのほかに|Would you like anything *else*?||ほかに何かいかがですか。|なに
especially|特に|I like fruit, *especially* peaches.|とく|私は果物、特に桃が好きだ。|わたし,くだもの,とく,もも,す
even|~でさえ|*Even* a child can answer that.||子どもでさえそれに答えられる。|こ,こた
ever|(疑問文で)今までに|Have you *ever* been to Canada?|ぎもんぶん,いま|今までにカナダに行ったことがありますか。|いま,い
exactly|正確に、ちょうど|It's *exactly* ten o'clock.|せいかく|ちょうど10時です。|じ
except|~を除いて|The shop is open every day *except* Monday.|のぞ|その店は月曜日を除いて毎日開いている。|みせ,げつようび,のぞ,まいにちあ
far|遠くに|The school is not *far* from here.|とお|学校はここから遠くない。|がっこう,とお
finally|ついに、最後に|We *finally* found the hotel.|さいご|私たちはついにホテルを見つけた。|わたし,み
forever|永遠に|I want to stay here *forever*.|えいえん|私は永遠にここにいたい。|わたし,えいえん
hard|熱心に、激しく|She studies very *hard*.|ねっしん,はげ|彼女はとても熱心に勉強する。|かのじょ,ねっしん,べんきょう
however|しかしながら|He ran fast. *However*, he missed the bus.||彼は速く走った。しかしながら、バスに乗り遅れた。|かれ,はや,はし,の,おく
if|もし~なら|*If* it rains tomorrow, we'll stay home.||もし明日雨が降ったら、私たちは家にいる。|あしたあめ,ふ,わたし,いえ
instead|その代わりに|There was no tea, so I drank water *instead*.|か|お茶がなかったので、代わりに水を飲んだ。|ちゃ,か,みず,の
just|ちょうど、たった今|I have *just* finished my homework.|いま|私はたった今、宿題を終えたところだ。|わたし,いま,しゅくだい,お
later|あとで|I'll call you *later*.||あとで電話します。|でんわ
maybe|もしかすると~かもしれない|*Maybe* she is at home.||もしかすると彼女は家にいるかもしれない。|かのじょ,いえ
nearly|もう少しで、ほぼ|He *nearly* missed the train.|すこ|彼はもう少しで電車に乗り遅れるところだった。|かれ,すこ,でんしゃ,の,おく
never|決して~ない、一度も~ない|I have *never* seen snow.|けっ,いちど|私は一度も雪を見たことがない。|わたし,いちど,ゆき,み
once|一度、かつて|I have been to Paris *once*.|いちど|私は一度パリに行ったことがある。|わたし,いちど,い
outside|外に、外で|The children are playing *outside*.|そと,そと|子どもたちは外で遊んでいる。|こ,そと,あそ
perhaps|ことによると、おそらく|*Perhaps* he forgot the meeting.||おそらく彼は会議のことを忘れたのだろう。|かれ,かいぎ,わす
probably|たぶん、十中八九|It will *probably* snow tonight.|じっちゅうはっく|今夜はたぶん雪が降るだろう。|こんや,ゆき,ふ
quickly|すばやく、急いで|She finished her lunch *quickly*.|いそ|彼女は急いで昼食を終えた。|かのじょ,いそ,ちゅうしょく,お
quite|かなり、まったく|The movie was *quite* good.||その映画はかなりよかった。|えいが
rather|むしろ、いくぶん|It's *rather* cold today.||今日はいくぶん寒い。|きょう,さむ
recently|最近|I have been busy *recently*.|さいきん|私は最近忙しい。|わたし,さいきんいそが
since|~以来、~から|I have known him *since* 2020.|いらい|私は2020年から彼を知っている。|わたし,ねん,かれ,し
slowly|ゆっくりと|Please speak more *slowly*.||もっとゆっくり話してください。|はな
somewhere|(肯定文で)どこかに|I left my umbrella *somewhere*.|こうていぶん|私はどこかにかさを置き忘れた。|わたし,お,わす
soon|まもなく、すぐに|Spring will come *soon*.||まもなく春が来る。|はる,く
still|まだ、今でも|It is *still* raining.|いま|まだ雨が降っている。|あめ,ふ
suddenly|突然に|*Suddenly*, the lights went out.|とつぜん|突然、明かりが消えた。|とつぜん,あ,き
therefore|それゆえに、したがって|He was sick. *Therefore*, he didn't come.||彼は病気だった。それゆえ、来なかった。|かれ,びょうき,こ
though|~にもかかわらず|He went to work *though* he was tired.||彼は疲れていたにもかかわらず仕事に行った。|かれ,つか,しごと,い
through|~を通り抜けて|The train went *through* a tunnel.|とお,ぬ|電車はトンネルを通り抜けた。|でんしゃ,とお,ぬ
together|一緒に|Let's eat lunch *together*.|いっしょ|一緒に昼食を食べましょう。|いっしょ,ちゅうしょく,た
toward|~のほうへ|She walked *toward* the station.||彼女は駅のほうへ歩いた。|かのじょ,えき,ある
twice|2回、2倍|I brush my teeth *twice* a day.|かい,ばい|私は1日に2回歯をみがく。|わたし,にち,かいは
unless|~でない限り|I'll go *unless* it rains.|かぎ|雨が降らない限り、私は行く。|あめ,ふ,かぎ,わたし,い
until|~まで(ずっと)|I waited *until* five.||私は5時まで待った。|わたし,じ,ま
while|~している間に|He came *while* I was sleeping.|あいだ|私が眠っている間に彼が来た。|わたし,ねむ,あいだ,かれ,き
without|~なしで|I can't live *without* music.||私は音楽なしでは生きられない。|わたし,おんがく,い
yet|(否定文で)まだ、(疑問文で)もう|I haven't finished it *yet*.|ひていぶん,ぎもんぶん|私はまだそれを終えていない。|わたし,お
anything|(疑問文で)何か、(否定文で)何も|I didn't eat *anything* this morning.|ぎもんぶん,なに,ひていぶん,なに|私は今朝、何も食べなかった。|わたし,けさ,なに,た
clearly|はっきりと、明らかに|Please speak more *clearly*.|あき|もっとはっきりと話してください。|はな
mainly|主に|The visitors are *mainly* from China.|おも|訪問者は主に中国から来ている。|ほうもんしゃ,おも,ちゅうごく,き
also|~もまた|She plays the piano. She *also* sings well.||彼女はピアノをひく。歌もまた上手だ。|かのじょ,うた,じょうず
originally|もともとは、最初は|This building was *originally* a school.|さいしょ|この建物はもともとは学校だった。|たてもの,がっこう
heavily|(雨や雪などが)激しく|It snowed *heavily* last night.|あめ,ゆき,はげ|昨夜は激しく雪が降った。|さくや,はげ,ゆき,ふ
safely|安全に、無事に|They arrived home *safely*.|あんぜん,ぶじ|彼らは無事に家に着いた。|かれ,ぶじ,いえ,つ
everywhere|どこでも、いたるところに|I looked *everywhere* for my key.||私はかぎをいたるところでさがした。|わたし
someday|(未来の)いつか|I want to live in Hawaii *someday*.|みらい|私はいつかハワイに住みたい。|わたし,す
tonight|今夜|What are you going to do *tonight*?|こんや|今夜は何をする予定ですか。|こんや,なに,よてい
per|~につき|The room is 80 dollars *per* night.||その部屋は1泊につき80ドルだ。|へや,ぱく
both|両方とも、どちらも|*Both* of my brothers like baseball.|りょうほう|私の兄は両方とも野球が好きだ。|わたし,あに,りょうほう,やきゅう,す
partly|部分的に、一部は|The story is *partly* true.|ぶぶんてき,いちぶ|その話は一部は本当だ。|はなし,いちぶ,ほんとう
certainly|確かに、(返事で)承知しました|She will *certainly* pass the exam.|たし,へんじ,しょうち|彼女は確かに試験に受かるだろう。|かのじょ,たし,しけん,う
ahead|前方に、先に|I can see a bridge *ahead*.|ぜんぽう,さき|前方に橋が見える。|ぜんぽう,はし,み
softly|やわらかく、静かに|She sang *softly* to the baby.|しず|彼女は赤ちゃんに静かに歌った。|かのじょ,あか,しず,うた
lightly|軽く|He touched my arm *lightly*.|かる|彼は私の腕に軽くさわった。|かれ,わたし,うで,かる
possibly|もしかすると、ひょっとしたら|It is *possibly* the oldest tree in the town.||それはもしかすると町でいちばん古い木かもしれない。|まち,ふる,き
away|離れて、去って|The bird flew *away*.|はな,さ|その鳥は飛び去った。|とり,と,さ`,
"熟語": `
a few|少数の、2、3の|I stayed there for *a few* days.|しょうすう|私はそこに2、3日滞在した。|わたし,にちたいざい
a kind of|一種の~|A tomato is *a kind of* fruit.|いっしゅ|トマトは一種の果物だ。|いっしゅ,くだもの
a lot of|たくさんの~|He has *a lot of* friends.||彼にはたくさんの友達がいる。|かれ,ともだち
a pair of|1組の~、1足の~|I bought *a pair of* socks.|くみ,そく|私は靴下を1足買った。|わたし,くつした,そくか
according to|~によると|*According to* the news, it will snow.||ニュースによると、雪が降るそうだ。|ゆき,ふ
after a while|しばらくして|*After a while*, the bus came.||しばらくして、バスが来た。|き
agree with|(人や考え)に賛成する|I *agree with* you.|ひと,かんが,さんせい|私はあなたに賛成です。|わたし,さんせい
all day long|一日中|It rained *all day long*.|いちにちじゅう|一日中雨が降った。|いちにちじゅうあめ,ふ
all over the world|世界中で|This song is known *all over the world*.|せかいじゅう|この歌は世界中で知られている。|うた,せかいじゅう,し
all the way|はるばる、ずっと|He came *all the way* from Brazil.||彼ははるばるブラジルから来た。|かれ,き
arrive at|(場所)に到着する|We *arrived at* the hotel late.|ばしょ,とうちゃく|私たちは遅くにホテルに到着した。|わたし,おそ,とうちゃく
as ~ as possible|できるだけ~|Please come *as soon as possible*.||できるだけ早く来てください。|はや,き
as soon as|~するとすぐに|Call me *as soon as* you get home.||家に着いたらすぐに電話して。|いえ,つ,でんわ
as usual|いつものように|He was late *as usual*.||彼はいつものように遅刻した。|かれ,ちこく
as well as|~だけでなく|She speaks French *as well as* English.||彼女は英語だけでなくフランス語も話す。|かのじょ,えいご,ご,はな
ask for|~を求める、頼む|He *asked for* some help.|もと,たの|彼は助けを求めた。|かれ,たす,もと
at first|最初は|*At first*, I didn't like him.|さいしょ|最初は、私は彼が好きではなかった。|さいしょ,わたし,かれ,す
at last|とうとう、ついに|*At last*, we reached the top.||とうとう、私たちは頂上に着いた。|わたし,ちょうじょう,つ
at least|少なくとも|You need *at least* eight hours of sleep.|すく|少なくとも8時間の睡眠が必要だ。|すく,じかん,すいみん,ひつよう
at once|すぐに、同時に|Go to bed *at once*.|どうじ|すぐに寝なさい。|ね
at the end of|~の終わりに|The test is *at the end of* this month.|お|そのテストは今月の終わりにある。|こんげつ,お
at the same time|同時に|They spoke *at the same time*.|どうじ|彼らは同時に話した。|かれ,どうじ,はな
be able to|~することができる|You will *be able to* swim soon.||あなたはすぐに泳げるようになるよ。|およ
be absent from|~を欠席している|He *was absent from* school yesterday.|けっせき|彼は昨日、学校を欠席した。|かれ,きのう,がっこう,けっせき
be afraid of|~を怖がる|She *is afraid of* dogs.|こわ|彼女は犬を怖がっている。|かのじょ,いぬ,こわ
be born|生まれる|I *was born* in Yokohama.|う|私は横浜で生まれた。|わたし,よこはま,う
be covered with|~でおおわれている|The car *was covered with* snow.||その車は雪でおおわれていた。|くるま,ゆき
be different from|~と違っている|My idea *is different from* yours.|ちが|私の考えはあなたのと違っている。|わたし,かんが,ちが
be famous for|~で有名である|The town *is famous for* its hot springs.|ゆうめい|その町は温泉で有名だ。|まち,おんせん,ゆうめい
be full of|~でいっぱいである|The box *is full of* toys.||その箱はおもちゃでいっぱいだ。|はこ
be good at|~が得意である|My sister *is good at* drawing.|とくい|姉は絵をかくのが得意だ。|あね,え,とくい
be in trouble|困っている|Please help me. I'*m in trouble*.|こま|助けてください。困っています。|たす,こま
be interested in|~に興味がある|I *am interested in* history.|きょうみ|私は歴史に興味がある。|わたし,れきし,きょうみ
be late for|~に遅れる|Don't *be late for* school.|おく|学校に遅れてはいけません。|がっこう,おく
be made from|(原料)から作られる|Cheese *is made from* milk.|げんりょう,つく|チーズは牛乳から作られる。|ぎゅうにゅう,つく
be made of|(見てわかる材料)でできている|This ring *is made of* gold.|み,ざいりょう|この指輪は金でできている。|ゆびわ,きん
be proud of|~を誇りに思う|I *am proud of* my father.|ほこ,おも|私は父を誇りに思っている。|わたし,ちち,ほこ,おも
be ready for|~の準備ができている|*Are* you *ready for* the trip?|じゅんび|旅行の準備はできていますか。|りょこう,じゅんび
be sick in bed|病気で寝ている|He *is sick in bed* today.|びょうき,ね|彼は今日、病気で寝ている。|かれ,きょう,びょうき,ね
be similar to|~に似ている|This word *is similar to* a French word.|に|この単語はあるフランス語の単語に似ている。|たんご,ご,たんご,に
be surprised at|~に驚く|We *were surprised at* the size of the dog.|おどろ|私たちはその犬の大きさに驚いた。|わたし,いぬ,おお,おどろ
be tired of|~に飽きている|I'*m tired of* this game.|あ|私はこのゲームに飽きている。|わたし,あ
because of|~のために、~が原因で|The game was stopped *because of* rain.|げんいん|雨のために試合は中止になった。|あめ,しあい,ちゅうし
belong to|~に所属している|I *belong to* the brass band.|しょぞく|私は吹奏楽部に所属している。|わたし,すいそうがくぶ,しょぞく
between A and B|AとBの間に|Come *between* two *and* three o'clock.|あいだ|2時から3時の間に来てください。|じ,じ,あいだ,き
both A and B|AもBも両方とも|*Both* my father *and* mother like tea.|りょうほう|父も母もお茶が好きだ。|ちち,はは,ちゃ,す
break down|故障する|Our car *broke down* on the way.|こしょう|私たちの車は途中で故障した。|わたし,くるま,とちゅう,こしょう
by mistake|間違って|I took his bag *by mistake*.|まちが|私は間違って彼のかばんを取った。|わたし,まちが,かれ,と
by myself|自分ひとりで|I made this cake *by myself*.|じぶん|私はひとりでこのケーキを作った。|わたし,つく
by the way|ところで|*By the way*, what time is it?||ところで、何時ですか。|なんじ
call back|~に電話をかけ直す|I'll *call* you *back* later.|でんわ,なお|あとで電話をかけ直します。|でんわ,なお
change trains|電車を乗りかえる|*Change trains* at Tokyo Station.|でんしゃ,の|東京駅で電車を乗りかえなさい。|とうきょうえき,でんしゃ,の
cheer up|~を元気づける、元気を出す|We tried to *cheer* her *up*.|げんき,げんき,だ|私たちは彼女を元気づけようとした。|わたし,かのじょ,げんき
clean up|~をきれいに片づける|Let's *clean up* the classroom.|かた|教室を片づけましょう。|きょうしつ,かた
come back|戻ってくる|She will *come back* next week.|もど|彼女は来週戻ってくる。|かのじょ,らいしゅうもど
come true|(夢などが)実現する|Your dream will *come true*.|ゆめ,じつげん|あなたの夢は実現するでしょう。|ゆめ,じつげん
cut down|~を切り倒す|They *cut down* the old tree.|き,たお|彼らはその古い木を切り倒した。|かれ,ふる,き,き,たお
do well|うまくいく、成績がよい|I *did well* on the exam.|せいせき|私は試験がうまくいった。|わたし,しけん
do my best|全力を尽くす|I'll *do my best* in the game.|ぜんりょく,つ|私は試合で全力を尽くします。|わたし,しあい,ぜんりょく,つ
each other|おたがい|They helped *each other*.||彼らはおたがいに助け合った。|かれ,たす,あ
either A or B|AかBのどちらか|You can have *either* tea *or* coffee.||お茶かコーヒーのどちらかを飲めます。|ちゃ,の
enough to|~するのに十分なほど|He is old *enough to* drive.|じゅうぶん|彼は運転できる年齢だ。|かれ,うんてん,ねんれい
exchange A for B|AをBと交換する|Can I *exchange* this shirt *for* a larger one?|こうかん|このシャツをもっと大きいものと交換できますか。|おお,こうかん
fall asleep|眠りに落ちる|I *fell asleep* during the movie.|ねむ,お|私は映画の間に眠ってしまった。|わたし,えいが,あいだ,ねむ
fall down|転ぶ、倒れる|The old man *fell down* on the stairs.|ころ,たお|その老人は階段で転んだ。|ろうじん,かいだん,ころ
fall in love with|~に恋をする|He *fell in love with* her.|こい|彼は彼女に恋をした。|かれ,かのじょ,こい
feel better|気分がよくなる|Do you *feel better* today?|きぶん|今日は気分がよくなりましたか。|きょう,きぶん
feel like|~したい気がする|I don't *feel like* eating now.|き|今は食べたい気がしない。|いま,た,き
fill out|(用紙)に記入する|Please *fill out* this form.|ようし,きにゅう|この用紙に記入してください。|ようし,きにゅう
find out|(調べて)~を知る|I want to *find out* the answer.|しら,し|私はその答えを知りたい。|わたし,こた,し
for example|たとえば|I like sports, *for example*, tennis.||私はスポーツ、たとえばテニスが好きだ。|わたし,す
for free|無料で|Children can enter *for free*.|むりょう|子どもは無料で入れます。|こ,むりょう,い
for the first time|初めて|I ate sushi *for the first time*.|はじ|私は初めてすしを食べた。|わたし,はじ,た
get along with|~と仲よくやっていく|She *gets along with* her classmates.|なか|彼女は同級生と仲よくやっている。|かのじょ,どうきゅうせい,なか
get better|(病気などが)よくなる|I hope you *get better* soon.|びょうき|早くよくなるといいですね。|はや
get home|家に着く|What time did you *get home*?|いえ,つ|何時に家に着きましたか。|なんじ,いえ,つ
get lost|道に迷う|We *got lost* in the city.|みち,まよ|私たちは街で道に迷った。|わたし,まち,みち,まよ
get married|結婚する|They *got married* last June.|けっこん|彼らはこの前の6月に結婚した。|かれ,まえ,がつ,けっこん
get off|(バスや電車など)を降りる|*Get off* the bus at the next stop.|でんしゃ,お|次の停留所でバスを降りなさい。|つぎ,ていりゅうじょ,お
get on|(バスや電車など)に乗る|We *got on* the wrong train.|でんしゃ,の|私たちは間違った電車に乗った。|わたし,まちが,でんしゃ,の
get out of|~から外に出る|He *got out of* the taxi.|そと,で|彼はタクシーから降りた。|かれ,お
get to|~に着く|How can I *get to* the station?|つ|駅へはどうやって行けますか。|えき,い
get up|起きる|I *get up* at six every day.|お|私は毎日6時に起きる。|わたし,まいにち,じ,お
give a speech|演説をする|She *gave a speech* in English.|えんぜつ|彼女は英語で演説をした。|かのじょ,えいご,えんぜつ
give up|~をあきらめる、やめる|Don't *give up* your dream.||夢をあきらめないで。|ゆめ
go abroad|外国に行く|I want to *go abroad* someday.|がいこく,い|私はいつか外国に行きたい。|わたし,がいこく,い
go on a trip|旅行に出かける|We *went on a trip* to Nagano.|りょこう,で|私たちは長野へ旅行に出かけた。|わたし,ながの,りょこう,で
go out|外出する|I didn't *go out* yesterday.|がいしゅつ|私は昨日外出しなかった。|わたし,きのうがいしゅつ
go to bed|寝る|What time do you *go to bed*?|ね|何時に寝ますか。|なんじ,ね
graduate from|~を卒業する|He *graduated from* high school.|そつぎょう|彼は高校を卒業した。|かれ,こうこう,そつぎょう
grow up|成長する、大人になる|I *grew up* in a small village.|せいちょう,おとな|私は小さな村で育った。|わたし,ちい,むら,そだ
hand in|~を提出する|Did you *hand in* your report?|ていしゅつ|レポートを提出しましたか。|ていしゅつ
have a chance to|~する機会がある|I *had a chance to* meet him.|きかい|私は彼に会う機会があった。|わたし,かれ,あ,きかい
have been to|~に行ったことがある|I *have been to* Okinawa twice.|い|私は沖縄に2回行ったことがある。|わたし,おきなわ,かいい
have to|~しなければならない|I *have to* get up early tomorrow.||私は明日早く起きなければならない。|わたし,あしたはや,お
hear about|~について聞く|Did you *hear about* the accident?|き|その事故について聞きましたか。|じこ,き
hear from|~から便りがある|I haven't *heard from* him recently.|たよ|最近、彼から便りがない。|さいきん,かれ,たよ
help A with B|AのBを手伝う|I *helped* my mother *with* the cooking.|てつだ|私は母の料理を手伝った。|わたし,はは,りょうり,てつだ
how to|~のしかた|I don't know *how to* use this machine.||私はこの機械の使い方がわからない。|わたし,きかい,つか,かた
hurry up|急ぐ|*Hurry up*, or you'll be late.|いそ|急がないと遅れるよ。|いそ,おく
in a hurry|急いで、あわてて|She left home *in a hurry*.|いそ|彼女はあわてて家を出た。|かのじょ,いえ,で
in fact|実は、実際には|*In fact*, he is my brother.|じつ,じっさい|実は、彼は私の兄です。|じつ,かれ,わたし,あに
in front of|~の前に|There is a tree *in front of* my house.|まえ|私の家の前に木がある。|わたし,いえ,まえ,き
in line|列になって|We stood *in line* for an hour.|れつ|私たちは1時間、列に並んだ。|わたし,じかん,れつ,なら
in the end|結局は、最後には|*In the end*, we decided to stay.|けっきょく,さいご|結局、私たちは残ることに決めた。|けっきょく,わたし,のこ,き
in the future|将来は|I want to be a doctor *in the future*.|しょうらい|私は将来、医者になりたい。|わたし,しょうらい,いしゃ
in the middle of|~の真ん中に、~の最中に|He woke up *in the middle of* the night.|ま,なか,さいちゅう|彼は真夜中に目を覚ました。|かれ,まよなか,め,さ
instead of|~の代わりに|I drank milk *instead of* coffee.|か|私はコーヒーの代わりに牛乳を飲んだ。|わたし,か,ぎゅうにゅう,の
keep in touch|連絡を取り合う|Let's *keep in touch* by e-mail.|れんらく,と,あ|メールで連絡を取り合いましょう。|れんらく,と,あ
keep ~ing|~し続ける|She *kept running* for an hour.|つづ|彼女は1時間走り続けた。|かのじょ,じかんはし,つづ
laugh at|~を(あざけって)笑う|Don't *laugh at* him.|わら|彼を笑ってはいけません。|かれ,わら
leave for|~に向かって出発する|He will *leave for* London tomorrow.|む,しゅっぱつ|彼は明日ロンドンに向けて出発する。|かれ,あした,む,しゅっぱつ
listen to|~を聞く、~に耳を傾ける|I *listen to* the radio every night.|き,みみ,かたむ|私は毎晩ラジオを聞く。|わたし,まいばん,き
look after|~の世話をする|I *look after* my little brother.|せわ|私は弟の世話をする。|わたし,おとうと,せわ
look for|~をさがす|I'm *looking for* my cap.||私は帽子をさがしている。|わたし,ぼうし
look forward to|~を楽しみに待つ|I'm *looking forward to* the trip.|たの,ま|私は旅行を楽しみにしている。|わたし,りょこう,たの
look like|~に似ている、~のように見える|That cloud *looks like* a fish.|に,み|あの雲は魚のように見える。|くも,さかな,み
look up|(辞書などで)~を調べる|*Look up* the word in a dictionary.|じしょ,しら|その単語を辞書で調べなさい。|たんご,じしょ,しら
lose my way|道に迷う|I *lost my way* in the snow.|みち,まよ|私は雪の中で道に迷った。|わたし,ゆき,なか,みち,まよ
make a mistake|間違える|Everyone *makes a mistake* sometimes.|まちが|だれでもときどき間違える。|まちが
make a speech|スピーチをする|He *made a speech* at the wedding.||彼は結婚式でスピーチをした。|かれ,けっこんしき
make friends with|~と友達になる|I *made friends with* a boy from India.|ともだち|私はインド出身の男の子と友達になった。|わたし,しゅっしん,おとこ,こ,ともだち
make money|お金をかせぐ|He *makes money* by selling pictures.|かね|彼は絵を売ってお金をかせいでいる。|かれ,え,う,かね
make sure|~を確かめる|*Make sure* the windows are closed.|たし|窓が閉まっているか確かめなさい。|まど,し,たし
more than|~より多い、~以上|*More than* 100 people came.|おお,いじょう|100人より多くの人が来た。|にん,おお,ひと,き
most of|~の大部分|*Most of* the students like the teacher.|だいぶぶん|生徒の大部分はその先生が好きだ。|せいと,だいぶぶん,せんせい,す
move to|~に引っ越す|Her family *moved to* Sapporo.|ひ,こ|彼女の家族は札幌に引っ越した。|かのじょ,かぞく,さっぽろ,ひ,こ
need to|~する必要がある|You *need to* rest.|ひつよう|あなたは休む必要がある。|やす,ひつよう
next to|~の隣に|The bank is *next to* the hospital.|となり|銀行は病院の隣にある。|ぎんこう,びょういん,となり
no longer|もはや~ない|He *no longer* works here.||彼はもうここで働いていない。|かれ,はたら
not ~ at all|まったく~ない|I do*n't* like coffee *at all*.||私はコーヒーがまったく好きではない。|わたし,す
not only A but also B|AだけでなくBもまた|He speaks *not only* English *but also* Chinese.||彼は英語だけでなく中国語も話す。|かれ,えいご,ちゅうごくご,はな
on business|仕事で|She went to Osaka *on business*.|しごと|彼女は仕事で大阪へ行った。|かのじょ,しごと,おおさか,い
on foot|歩いて、徒歩で|I go to school *on foot*.|ある,とほ|私は徒歩で通学している。|わたし,とほ,つうがく
on my way to|~へ行く途中で|I met him *on my way to* school.|い,とちゅう|私は学校へ行く途中で彼に会った。|わたし,がっこう,い,とちゅう,かれ,あ
on sale|特売で、売られて|These shoes are *on sale* now.|とくばい,う|この靴は今、特売中だ。|くつ,いま,とくばいちゅう
on the other hand|他方では|*On the other hand*, some people like rain.|たほう|他方では、雨が好きな人もいる。|たほう,あめ,す,ひと
on time|時間どおりに|The train arrived *on time*.|じかん|電車は時間どおりに到着した。|でんしゃ,じかん,とうちゃく
on vacation|休暇で|They are in Guam *on vacation*.|きゅうか|彼らは休暇でグアムにいる。|かれ,きゅうか
once a week|週に1回|I play tennis *once a week*.|しゅう,かい|私は週に1回テニスをする。|わたし,しゅう,かい
one after another|次々に|The guests came *one after another*.|つぎつぎ|客が次々にやって来た。|きゃく,つぎつぎ,き
over there|向こうに、あそこに|Who is that man *over there*?|む|向こうにいるあの男性はだれですか。|む,だんせい
pay for|~の代金を支払う|I'll *pay for* the lunch.|だいきん,しはら|私が昼食の代金を支払います。|わたし,ちゅうしょく,だいきん,しはら
pick up|~を拾う、(車で)~を迎えに行く|Can you *pick* me *up* at five?|ひろ,くるま,むか,い|5時に迎えに来てくれますか。|じ,むか,き
put on|~を身につける、着る|*Put on* your coat.|み,き|コートを着なさい。|き
right away|すぐに、ただちに|I'll do it *right away*.||すぐにそれをします。|
run away|逃げる|The cat *ran away* from the dog.|に|そのネコは犬から逃げた。|いぬ,に
save money|お金をためる、節約する|I'm *saving money* for a new bike.|かね,せつやく|私は新しい自転車のためにお金をためている。|わたし,あたら,じてんしゃ,かね
say hello to|~によろしくと言う|Please *say hello to* your parents.|い|ご両親によろしくお伝えください。|りょうしん,つた
see a doctor|医者にみてもらう|You should *see a doctor*.|いしゃ|あなたは医者にみてもらうべきだ。|いしゃ
sell out|(sold outで)売り切れる|The tickets were *sold out*.|う,き|チケットは売り切れだった。|う,き
shake hands|握手をする|They *shook hands* and smiled.|あくしゅ|彼らは握手をしてほほえんだ。|かれ,あくしゅ
slow down|速度を落とす|*Slow down*. You're driving too fast.|そくど,お|速度を落として。運転が速すぎるよ。|そくど,お,うんてん,はや
so ~ that|とても~なので…|I was *so tired that* I went to bed early.||私はとても疲れていたので早く寝た。|わたし,つか,はや,ね
sound like|~のように聞こえる|That *sounds like* fun.|き|それは楽しそうに聞こえる。|たの,き
speak to|~に話しかける|A man *spoke to* me in English.|はな|男性が英語で私に話しかけてきた。|だんせい,えいご,わたし,はな
spend A on B|A(お金など)をBに使う|He *spends* a lot of money *on* books.|かね,つか|彼は本にたくさんのお金を使う。|かれ,ほん,かね,つか
stay up late|夜ふかしをする|Don't *stay up late* tonight.|よ|今夜は夜ふかしをしてはいけません。|こんや,よ
such as|~のような|I like sports *such as* soccer.||私はサッカーのようなスポーツが好きだ。|わたし,す
take a trip|旅行をする|We *took a trip* to Kyushu.|りょこう|私たちは九州へ旅行をした。|わたし,きゅうしゅう,りょこう
take care of|~の世話をする、~を大事にする|I *take care of* the rabbits at school.|せわ,だいじ|私は学校でウサギの世話をしている。|わたし,がっこう,せわ
take off|~を脱ぐ、(飛行機が)離陸する|*Take off* your shoes here.|ぬ,ひこうき,りりく|ここで靴を脱ぎなさい。|くつ,ぬ
take part in|~に参加する|She *took part in* the volunteer work.|さんか|彼女はボランティア活動に参加した。|かのじょ,かつどう,さんか
take place|(行事などが)行われる、起こる|The concert will *take place* on Sunday.|ぎょうじ,おこな,お|コンサートは日曜日に行われる。|にちようび,おこな
thanks to|~のおかげで|*Thanks to* your help, I finished it.||あなたの助けのおかげで、それを終えました。|たす,お
these days|近ごろ|I'm very busy *these days*.|ちか|私は近ごろとても忙しい。|わたし,ちか,いそが
think of|~を思いつく、~のことを考える|He *thought of* a good idea.|おも,かんが|彼はよい考えを思いついた。|かれ,かんが,おも
throw away|~を捨てる|Don't *throw away* these bottles.|す|これらのびんを捨てないで。|す
too ~ to|~すぎて…できない|I was *too busy to* eat lunch.||私は忙しすぎて昼食を食べられなかった。|わたし,いそが,ちゅうしょく,た
try on|~を試着する|May I *try on* this jacket?|しちゃく|このジャケットを試着してもいいですか。|しちゃく
turn down|(音量など)を下げる|Please *turn down* the TV.|おんりょう,さ|テレビの音を小さくしてください。|おと,ちい
turn off|(電気など)を消す、(水道など)を止める|*Turn off* the light when you leave.|でんき,け,すいどう,と|出るときは電気を消しなさい。|で,でんき,け
turn on|(電気など)をつける|Can you *turn on* the heater?|でんき|暖房をつけてもらえますか。|だんぼう
used to|以前は~したものだ|I *used to* play the violin.|いぜん|私は以前バイオリンを弾いていた。|わたし,いぜん,ひ
wait for|~を待つ|I'm *waiting for* my friend.|ま|私は友達を待っている。|わたし,ともだち,ま
wake up|目を覚ます、~を起こす|Please *wake* me *up* at seven.|め,さ,お|7時に私を起こしてください。|じ,わたし,お
without ~ing|~しないで|He left *without saying* goodbye.||彼はさよならを言わないで去った。|かれ,い,さ
work for|(会社など)に勤めている|My brother *works for* a bank.|かいしゃ,つと|兄は銀行に勤めている。|あに,ぎんこう,つと
worry about|~について心配する|Don't *worry about* me.|しんぱい|私のことは心配しないで。|わたし,しんぱい
would like to|~したいのですが|I *would like to* see the menu.||メニューを見たいのですが。|み
write back|返事を書く|Please *write back* soon.|へんじ,か|すぐに返事を書いてください。|へんじ,か
over a long time|長い時間をかけて|The town changed *over a long time*.|なが,じかん|その町は長い時間をかけて変わった。|まち,なが,じかん,か
name A after B|BにちなんでAに名前をつける|They *named* the baby *after* his grandfather.|なまえ|彼らは祖父にちなんでその赤ちゃんに名前をつけた。|かれ,そふ,あか,なまえ
thousands of|何千もの~|*Thousands of* people came to the festival.|なんぜん|何千もの人がその祭りに来た。|なんぜん,ひと,まつ,き
how often|どのくらいの頻度で|*How often* do you go swimming?|ひんど|どのくらいの頻度で泳ぎに行きますか。|ひんど,およ,い
how long|どのくらいの長さ、どのくらいの間|*How long* did you stay in Kyoto?|なが,あいだ|京都にはどのくらいの間滞在しましたか。|きょうと,あいだたいざい
how many|いくつの~|*How many* pens do you have?||ペンをいくつ持っていますか。|も
what kind of|どんな種類の~|*What kind of* music do you like?|しゅるい|どんな種類の音楽が好きですか。|しゅるい,おんがく,す
plan to|~するつもりである|We *plan to* go camping in July.||私たちは7月にキャンプに行くつもりだ。|わたし,がつ,い
after school|放課後|Let's play soccer *after school*.|ほうかご|放課後にサッカーをしましょう。|ほうかご
Here it is.|はい、どうぞ。|"Can I see your ticket?" "*Here it is.*"||「チケットを見せてもらえますか。」「はい、どうぞ。」|み
No problem.|かまいませんよ、お安いご用です|"Can you help me?" "Sure. *No problem.*"|やす,よう|「手伝ってくれますか。」「もちろん。お安いご用です。」|てつだ,やす,よう
Why don't you|(提案して)~してはどうですか|*Why don't you* ask your teacher?|ていあん|先生に聞いてみてはどうですか。|せんせい,き
Would you like to|(ていねいに誘って)~しませんか|*Would you like to* have dinner with us?|さそ|私たちと一緒に夕食をとりませんか。|わたし,いっしょ,ゆうしょく
I'd love to.|(誘いに答えて)喜んで|"Can you come to the party?" "*I'd love to.*"|さそ,こた,よろこ|「パーティーに来られますか。」「喜んで。」|こ,よろこ
Shall I|(申し出て)~しましょうか|*Shall I* open the window?|もう,で|窓を開けましょうか。|まど,あ
let me|私に~させてください|*Let me* carry your bag.|わたし|あなたのかばんを私に運ばせてください。|わたし,はこ
right now|今すぐ、ちょうど今|I have to leave *right now*.|いま,いま|私は今すぐ出発しなければならない。|わたし,いま,しゅっぱつ
day off|休みの日|Tomorrow is my *day off*.|やす,ひ|明日は私の休みの日だ。|あした,わたし,やす,ひ
take a picture|写真をとる|Could you *take a picture* of us?|しゃしん|私たちの写真をとってもらえますか。|わたし,しゃしん
go shopping|買い物に行く|I *went shopping* with my mother.|か,もの,い|私は母と買い物に行った。|わたし,はは,か,もの,い
hold on|(電話を切らずに)待つ|*Hold on*, please. I'll get him.|でんわ,き,ま|切らずにお待ちください。彼を呼んできます。|き,ま,かれ,よ
play catch|キャッチボールをする|I *played catch* with my father.||私は父とキャッチボールをした。|わたし,ちち
a little|少し、少量の|I can speak *a little* French.|すこ,しょうりょう|私はフランス語を少し話せる。|わたし,ご,すこ,はな
pick out|~を選び出す|She *picked out* a tie for her father.|えら,だ|彼女は父親のためにネクタイを選び出した。|かのじょ,ちちおや,えら,だ
the other day|先日|I saw your sister *the other day*.|せんじつ|先日、あなたのお姉さんを見かけました。|せんじつ,ねえ,み
take a break|休憩する|Let's *take a break* for ten minutes.|きゅうけい|10分間休憩しましょう。|ぷんかんきゅうけい
divide A into B|AをBに分ける|The teacher *divided* us *into* four groups.|わ|先生は私たちを4つのグループに分けた。|せんせい,わたし,わ
be popular with|~に人気がある|This game *is popular with* children.|にんき|このゲームは子どもたちに人気がある。|こ,にんき
far away from|~から遠く離れて|My school is *far away from* my house.|とお,はな|私の学校は家から遠く離れている。|わたし,がっこう,いえ,とお,はな
in time|間に合って|We arrived *in time* for the show.|ま,あ|私たちはショーに間に合って着いた。|わたし,ま,あ,つ
leave a message|伝言を残す|Can I *leave a message* for Ms. White?|でんごん,のこ|ホワイトさんに伝言を残してもいいですか。|でんごん,のこ
turn right|右に曲がる|*Turn right* at the next corner.|みぎ,ま|次の角で右に曲がりなさい。|つぎ,かど,みぎ,ま
knock on|~をノックする|Please *knock on* the door before you come in.||入る前にドアをノックしてください。|はい,まえ
talk to myself|ひとりごとを言う|I often *talk to myself* when I study.|い|私は勉強するとき、よくひとりごとを言う。|わたし,べんきょう,い
at my desk|机に向かって、席について|I ate lunch *at my desk*.|つくえ,む,せき|私は自分の席で昼食を食べた。|わたし,じぶん,せき,ちゅうしょく,た
have no idea|まったくわからない|I *have no idea* where he lives.||彼がどこに住んでいるのか、まったくわからない。|かれ,す
take a bath|ふろに入る|I *take a bath* before I go to bed.|はい|私は寝る前にふろに入る。|わたし,ね,まえ,はい
wash the dishes|皿を洗う|It's your turn to *wash the dishes*.|さら,あら|あなたが皿を洗う番です。|さら,あら,ばん
be invited to|~に招待される|I *was invited to* her birthday party.|しょうたい|私は彼女の誕生日パーティーに招待された。|わたし,かのじょ,たんじょうび,しょうたい
tell A to|Aに~するように言う|My father *told* me *to* go to bed early.|い|父は私に早く寝るように言った。|ちち,わたし,はや,ね,い
ask A to|Aに~するように頼む|I *asked* my sister *to* open the window.|たの|私は姉に窓を開けるように頼んだ。|わたし,あね,まど,あ,たの
want A to|Aに~してほしい|I *want* you *to* read this letter.||私はあなたにこの手紙を読んでほしい。|わたし,てがみ,よ
it is ~ to|…することは~だ|*It is* fun *to* learn new words.||新しい言葉を覚えることは楽しい。|あたら,ことば,おぼ,たの
what to|何を~すればよいか|I didn't know *what to* say.|なに|私は何を言えばよいかわからなかった。|わたし,なに,い
thank you for|~をありがとう|*Thank you for* your help.||手伝ってくれてありがとう。|てつだ
Will you|(頼んで)~してくれますか|*Will you* carry this bag?|たの|このかばんを運んでくれますか。|はこ
Could you|(ていねいに頼んで)~していただけますか|*Could you* speak more slowly?|たの|もっとゆっくり話していただけますか。|はな
May I|(許可を求めて)~してもよいですか|*May I* use your pen?|きょか,もと|あなたのペンを使ってもよいですか。|つか
Do you want to|(誘って)~しませんか、~したいですか|*Do you want to* play cards?|さそ|トランプをしませんか。|
Why don't we|(いっしょに)~しませんか|*Why don't we* eat outside?||いっしょに外で食べませんか。|そと,た
What about|~はどうですか|I like red. *What about* you?||私は赤が好きです。あなたはどうですか。|わたし,あか,す
How about|(すすめて)~はどうですか|*How about* a cup of tea?||お茶を1杯どうですか。|ちゃ,ぱい
Would you like|(食べ物などをすすめて)~はいかがですか|*Would you like* some more soup?|た,もの|スープをもう少しいかがですか。|すこ
Get well soon.|早くよくなってね|I heard you are sick. *Get well soon*.|はや|病気だと聞きました。早くよくなってね。|びょうき,き,はや
have a cold|かぜをひいている|I *have a cold*, so I can't swim today.||かぜをひいているので、今日は泳げません。|きょう,およ
feel well|体の具合がよい|I didn't *feel well* this morning.|からだ,ぐあい|今朝は体の具合がよくなかった。|けさ,からだ,ぐあい
What's wrong?|どうしたのですか|You look sad. *What's wrong*?||悲しそうですね。どうしたのですか。|かな
What's the matter?|どうかしましたか|*What's the matter*? Why are you crying?||どうかしましたか。なぜ泣いているのですか。|な
Where can I find|~はどこにありますか|*Where can I find* the dictionaries?||辞書はどこにありますか。|じしょ
For here or to go?|店内で食べますか、持ち帰りですか|One hot dog, please. - *For here or to go*?|てんない,た,も,かえ|ホットドッグを1つください。— 店内で食べますか、持ち帰りですか。|てんない,た,も,かえ
I hope not.|そうでないといいな|Will the game be canceled? - *I hope not*.||試合は中止になるかな。— そうでないといいな。|しあい,ちゅうし
That sounds great.|それはいいですね|Let's go to the zoo. - *That sounds great*.||動物園に行こう。— それはいいですね。|どうぶつえん,い
I'm afraid not.|残念ながらそうではありません|Can you come with us? - *I'm afraid not*.|ざんねん|いっしょに来られますか。— 残念ながら行けません。|こ,ざんねん,い
Probably not.|たぶんそうではないでしょう|Is he coming today? - *Probably not*.||彼は今日来ますか。— たぶん来ないでしょう。|かれ,きょうき,こ
I'm not sure.|よくわかりません|When does the shop close? - *I'm not sure*.||その店はいつ閉まりますか。— よくわかりません。|みせ,し
My pleasure.|どういたしまして、喜んで|Thank you for the ride. - *My pleasure*.|よろこ|車で送ってくれてありがとう。— どういたしまして。|くるま,おく
Go ahead.|(許可して)どうぞ|May I sit here? - Sure, *go ahead*.|きょか|ここに座ってもいいですか。— もちろん、どうぞ。|すわ
Just a minute.|ちょっと待ってください|*Just a minute*. I'll get my coat.|ま|ちょっと待ってください。コートを取ってきます。|ま,と
Not so good.|あまりよくありません|How are you today? - *Not so good*.||今日の調子はどう。— あまりよくありません。|きょう,ちょうし
How was|~はどうでしたか|*How was* the concert last night?||昨夜のコンサートはどうでしたか。|さくや
Help yourself.|自由に取って食べてください|There are cookies on the table. *Help yourself*.|じゆう,と,た|テーブルにクッキーがあります。自由に取って食べてください。|じゆう,と,た
Why not?|なぜだめなのですか、なぜそうしないのですか|I don't want to go. - *Why not*?||行きたくないよ。— なぜ行きたくないの。|い,い
How do you like|~は気に入りましたか、~をどう思いますか|*How do you like* your new bike?|き,い,おも|新しい自転車は気に入りましたか。|あたら,じてんしゃ,き,い
show A the way|Aに道を案内する|A kind man *showed* me *the way*.|みち,あんない|親切な男性が私に道を案内してくれた。|しんせつ,だんせい,わたし,みち,あんない
I think so.|そう思います|Is this answer right? - Yes, *I think so*.|おも|この答えは合っていますか。— はい、そう思います。|こた,あ,おも
Good luck.|がんばって、幸運を祈ります|*Good luck* on your test tomorrow!|こううん,いの|明日のテスト、がんばって。|あした
That's very kind of you.|ご親切にありがとうございます|You can use my umbrella. - *That's very kind of you*.|しんせつ|私のかさを使っていいですよ。— ご親切にありがとうございます。|わたし,つか,しんせつ
Anything else?|ほかに何かありますか|Two apples, please. - *Anything else*?|なに|りんごを2つください。— ほかに何かありますか。|なに
Not yet.|まだです|Did you finish lunch? - *Not yet*.||昼食は終わったの。— まだです。|ちゅうしょく,お
be left|残っている|Only one egg *is left* in the box.|のこ|箱には卵が1つだけ残っている。|はこ,たまご,のこ
go back|戻る、帰る|I have to *go back* to the office.|もど,かえ|私は会社に戻らなければならない。|わたし,かいしゃ,もど
be held|(行事などが)開かれる|The festival *is held* every spring.|ぎょうじ,ひら|その祭りは毎年春に開かれる。|まつ,まいとしはる,ひら
for more information|くわしく知りたい場合は|*For more information*, call this number.|し,ばあい|くわしく知りたい場合は、この番号に電話してください。|し,ばあい,ばんごう,でんわ
let A know|Aに知らせる|Please *let* me *know* your new address.|し|あなたの新しい住所を私に知らせてください。|あたら,じゅうしょ,わたし,し
stay at|(場所)に泊まる|We *stayed at* my uncle's house.|ばしょ,と|私たちはおじの家に泊まった。|わたし,いえ,と
give A a ride|Aを車に乗せてあげる|My uncle *gave* me *a ride* to the airport.|くるま,の|おじは私を空港まで車に乗せてくれた。|わたし,くうこう,くるま,の
break my promise|約束をやぶる|I will never *break my promise*.|やくそく|私は決して約束をやぶらない。|わたし,けっ,やくそく
be filled with|~で満たされている|The room *was filled with* smoke.|み|その部屋は煙でいっぱいだった。|へや,けむり
a slice of|1切れの~|Can I have *a slice of* cheese?|き|チーズを1切れもらえますか。|き
a couple of|2、3の~、2つの~|I bought *a couple of* notebooks.||私はノートを2、3冊買った。|わたし,さつか
first of all|まず最初に|*First of all*, wash your hands.|さいしょ|まず最初に、手を洗いなさい。|さいしょ,て,あら
just in time|ちょうど間に合って|He got to the gate *just in time*.|ま,あ|彼はちょうど間に合って門に着いた。|かれ,ま,あ,もん,つ`
};
// 意味が近く、同じ問題の選択肢に並べない組
const NEAR = `allow,forgive,excuse,accept|appear,seem,show|answer,reply,solve|attack,fight,hit,hunt,kill,hurt,damage|begin,create|become,grow,change,turn,move|break,cut,damage,hurt,drop|bring,carry,send,deliver|build,create,produce,design,develop,invent|buy,sell,pay,order|celebrate,cheer,wish,hope|check,examine,search,notice,find,discover|choose,elect,decide,pick|climb,ride,rise|close,shut|connect,tie,join|cook,boil,burn|copy,print|cry,shout|describe,explain,tell,express,show,introduce,suggest|die,disappear|dream,wish,hope,imagine|drop,fall,lose,sink|escape,hide|exchange,change|expect,guess,imagine,wonder,hope,believe|fail,lose,miss|feel,seem,sound,smell,taste|fix,repair|gather,collect,increase|guide,lead,teach|hold,keep,own|hope,wish,wonder|increase,spread|knock,hit|leave,escape|lie,rest,relax|mean,understand|prepare,practice|raise,lift,rise|reach,arrive|receive,accept|recommend,suggest,offer|remember,realize,notice|return,reply|save,protect,support|seem,appear,sound|share,exchange|spend,waste|touch,feel,hit|trust,believe,respect|try,practice|wake,raise|amazing,excellent,wonderful,perfect|boring,lazy|bright,clear|busy,crowded,noisy|careful,nervous|common,usual,popular,daily,similar|dead,sick|funny,interesting,exciting,strange|glad,excited,lucky|helpful,useful,convenient|huge,large,wide|kind,friendly,polite|large,huge,loud,wide,heavy|lonely,sad,alone|lost,wrong|same,similar|simple,easy|surprised,amazing,excited|terrible,worse,serious|thin,narrow|weak,thin|famous,popular|strange,sudden|adult,parent|trash,garbage|gift,prize,treasure,souvenir|sickness,disease,headache,fever,pain|vacation,holiday,weekend|journey,tour,flight|custom,habit,tradition,culture|guest,customer,visitor,passenger,tourist|contest,competition,tournament,performance|college,university|coast,beach|ocean,lake|field,ground,land,farm|problem,question,matter,trouble,subject,topic|moment,chance|shape,size,height,weight|memory,experience|example,sign,symbol|part,piece,section,half,quarter|idea,opinion,view|end,result,goal,purpose,bottom|beginning,entrance|entrance,gate|hero,captain,winner|site,area,space|stage,theater|storm,weather,climate|law,rule|sentence,phrase,poem,speech,conversation|actually,exactly|almost,nearly,quite,exactly,just|already,yet|perhaps,maybe,probably|although,though,however|finally,therefore|soon,later,quickly,just|once,ever|because,since,therefore|while,during|except,without,unless|somewhere,anywhere|anyway,however|behind,beside|along,through,across|never,forever|instead,rather|at once,right away,as soon as,in a hurry|hurry up,in a hurry,right away,at once|at last,in the end,at first|take off,put on,try on|take care of,look after|take part in,belong to,work for|be tired of,be afraid of|get off,get out of,get to,get on|get to,arrive at,get home|look like,be similar to,sound like|throw away,hand in|find out,look up,look for|agree with,be ready for|because of,thanks to|no longer,not ~ at all|more than,as well as,not only A but also B,both A and B|take place,be ready for|a few,a lot of|such as,for example,a kind of|over there,next to,in front of|wake up,get up,stay up late|go out,get out of,leave for|fall down,break down|be able to,have a chance to|feel like,would like to,think of|slow down,turn down|in fact,by the way|a pair of,a few,a kind of|have to,need to|get lost,lose my way|go abroad,go on a trip,take a trip,have been to|give a speech,make a speech,speak to|feel better,get better,do well|come true,come back|run away,leave for|these days,all day long|go to bed,fall asleep,be sick in bed|already,yet,still|take,bring,carry,send,deliver,guide,lead|think,believe,guess,wonder,imagine,expect|tight,narrow|such,same,similar,another,different|enough,full|little,thin,a few|anything,anywhere|clearly,exactly,carefully|judge,professor,lawyer|assistant,clerk,nurse,volunteer,member|package,gift,item|alarm,noise|novel,poem|plan,schedule,goal,purpose|cost,take|job,business,office|hall,city hall,theater|gift,present,package,prize,souvenir|hobby,habit|staff,worker,member,clerk|manager,captain,coach,mayor,president|baggage,package,suitcase|way,direction|match,tournament,contest,competition|minute,hour,moment|speaker,writer|fire,bonfire,heat|mainly,especially|everywhere,anywhere,somewhere|someday,later,soon,once|originally,actually|heavily,hard|well-known,famous,popular,common|light,bright,easy|unknown,strange|sliced,thin|carve,cut,draw|announce,report,tell,explain,show,express,introduce|attach,connect,tie|tackle,attack,try|right now,at once,right away,as soon as,in a hurry|hold on,wait for,keep ~ing|a little,a few|the other day,these days|Would you like to,Why don't you,Shall I,would like to,I'd love to.,let me|Here it is.,No problem.,I'd love to.|pick out,pick up|how often,how long,how many,what kind of,how to|plan to,would like to|take a break,be tired of,feel better|after school,day off|location,spot,area|clothing,clothes|fee,price,cost|textbook,dictionary|theme,subject,topic|guard,guide|worst,worse,terrible|certainly,probably,maybe,possibly|Will you,Could you|May I,Shall I|Do you want to,Why don't we,Why don't you,Would you like to,Shall I|What about,How about,Would you like,How was,How do you like|What's wrong?,What's the matter?|I hope not.,I'm afraid not.,Probably not.,I'm not sure.,have no idea,Not yet.,I think so.|That sounds great.,Good luck.,My pleasure.,No problem.,I'd love to.,Go ahead.,Here it is.|Just a minute.,hold on,wait for|Get well soon.,feel better,get better,feel well|be left,keep ~ing|go back,come back,return|be held,take place|tell A to,ask A to,want A to,let A know,let me|what to,how to,it is ~ to|far away from,be absent from|knock on,knock|talk to myself,by myself|in time,on time,just in time|Help yourself.,Go ahead.,For here or to go?|thank you for,thanks to|nobody,no one|everything,anything|few,little,a few,a little|a couple of,a few,a pair of,couple|at first,first of all|be filled with,be full of,be covered with|a slice of,a pair of,sheet,piece|unique,special|upset,angry,nervous|score,point|softly,lightly|crossing,corner|further,more than|title,theme,subject|campaign,event|unique,strange`.split('|').map(g => g.split(','));
// 接頭語(p)・接尾語(s)。種類|つづり|意味|意味の漢字のよみ|付いている単語
const AFFIX = `p|im|否定|ひてい|impossible
p|in|中に|なか|increase,invent,invention,invitation
p|re|再び・元へ|ふたた,もと|recycle,repeat,return,reply
p|dis|否定・逆にする|ひてい,ぎゃく|disappear,discover
p|inter|間に・互いに|あいだ,たが|international,interview
p|pre|前に・前もって|まえ,まえ|prepare
p|ex|外へ|そと|exchange,express,expect,except
p|en|~にする||enjoy
s|er|~する人|ひと|farmer,stranger,writer,winner,dancer,baker,speaker,runner,manager,worker,viewer
s|or|~する人|ひと|actor,visitor
s|ist|~する人・専門の人|ひと,せんもん,ひと|artist,scientist,journalist,tourist,dentist,florist
s|ian|~する人・専門の人|ひと,せんもん,ひと|musician
s|ful|~に満ちた・~の性質がある|み,せいしつ|beautiful,careful,helpful,useful,wonderful,colorful
s|ly|~の性質がある|せいしつ|friendly,daily,elderly
s|ly|~に(副詞にする)|ふくし|actually,carefully,easily,especially,exactly,finally,nearly,probably,quickly,recently,slowly,suddenly,clearly,mainly,originally,heavily,safely,partly,certainly,softly,lightly,possibly
s|ous|~の性質がある|せいしつ|dangerous,famous
s|al|~の・~に関する|かん|natural,traditional,international,global,official,professional
s|able|~できる・~の性質がある|せいしつ|comfortable
s|ible|~できる||possible,impossible
s|y|~の多い・~の性質がある|おお,せいしつ|healthy,lucky,noisy,sleepy,thirsty,hungry,funny,dirty,cloudy
s|en|~でできた||wooden
s|ant|~している・~の性質がある|せいしつ|important
s|ent|~している・~の性質がある|せいしつ|different,excellent
s|tion|~すること(名詞にする)|めいし|competition,conversation,direction,education,information,invention,invitation,population,pollution
s|ment|~すること・その結果(名詞にする)|けっか,めいし|government
s|ness|~であること(名詞にする)|めいし|kindness,sickness
s|ity|~であること(名詞にする)|めいし|activity,electricity,similarity
s|ance|~すること(名詞にする)|めいし|entrance,performance
s|ence|~であること(名詞にする)|めいし|difference
s|th|~であること(名詞にする)|めいし|health
s|ship|状態・関係|じょうたい,かんけい|friendship
p|un|否定|ひてい|unknown
s|hood|状態・時期|じょうたい,じき|childhood`.split('\n').map(l => l.split('|'));
// 本に出てくる単語。まとまりの名前|単語
const BOOK = `Day 1 単語|chef,scientist,artist,actor,guide,judge,musician,doctor,coach,florist,customer,assistant,scissors,stamp,socks,recipe,apron,garbage,toy,stapler,fan,gloves,map,mirror,ring,novel,package,alarm,aquarium,college,stadium,sign,seat,elevator,leaf,planetarium,accident,anything,symbol,difference,floor,memory,plan,advice,capital,entrance,goal,message,habit,reason,secret,tournament,speech,flight,build,hurt,cry,catch,follow,bring,take,meet,grow,put,miss,answer,think,invite,choose,work,return,believe,contact,peel,taste,cross,happen,waste,explain,boil,order,relax,pay,pick,forget,reach,raise,finish,pass,hold,be born,angry,clever,expensive,cheap,correct,wrong,dirty,shy,excited,crowded,dangerous,enough,sure,nervous,full,boring,real,such,another,tight,public,silent,little,professional,a few,abroad,finally,carefully,clearly,yet,across,behind,below,without,between,among,nobody,glad,special,further,anytime,everything,newspaper,unique,foreign,familiar,dream,scarf,glasses,field,crossing,beside,counter,pasta,can,bottle,draw,similarity,chorus,thirsty,warm,softly,possibly,lightly,later,away,view,spend,wonderful,title,rugby,blackboard,latest,manager,add,save,absent,sound,planet,shape,through,alone,instead,repeat,expect,spread,be covered with,come true,few
Day 2 熟語|a pair of,be full of,all the way,take part in,grow up,in a hurry,either A or B,be popular with,at the end of,be sick in bed,be able to,each other,so ~ that,be interested in,far away from,get off,in time,leave a message,on business,turn right,be made of,shake hands,write back,be covered with,knock on,talk to myself,lose my way,throw away,at my desk,be tired of,agree,band,fan,marathon,course,plan to,law,novel,report,trouble,half,catch,nearest,silk,schedule,no one,boring,do my best,get up,wake up,speak to,Why don't you,tie,worry about,give A a ride,make a speech,run away,get on,pay for,take care of,break my promise,make a mistake,look forward to,be afraid of,be filled with,be ready for,be proud of,be different from,a slice of,a couple of,a little,first of all,both A and B,at first,most of,as usual,just in time,for the first time,on my way to,campaign,instead,basket,suitcase,excited,exam,score,sheet,promise,experience,upset,absent,ahead
Day 3 文法|tell A to,ask A to,want A to,it is ~ to,too ~ to,how to,what to,thank you for,line,report,community,exam,miss,paint,gate,passenger,heavy,easily,quite,still,flute,signal,mean,result,base,yet,on foot,smartphone,wash the dishes,brush,enter,contest,have been to,worst,worse,partly,cloudy,phrase,have no idea,take a bath,be born,each other,wrong,be invited to,steal
Day 4 会話表現|Will you,Could you,May I,try on,Do you want to,Why don't you,Why don't we,What about,How about,Would you like,Get well soon.,have a cold,feel well,What's wrong?,What's the matter?,Where can I find,For here or to go?,certainly,I hope not.,That sounds great.,I'm afraid not.,Probably not.,I'm not sure.,My pleasure.,Go ahead.,Just a minute.,Not so good.,agree,give up,How was,Help yourself.,Why not?,How do you like,show A the way,I think so.,Good luck.,That's very kind of you.,Anything else?,Not yet.,noisy,convenience store,delicious,be left,result,fitting room,sauce,report,crowded,storm,wedding,get married,speech,pancake,chapter,elevator,copying machine,button,turn down,borrow,headache,go out,customer,salesclerk,grandson,husband,wife,stranger,advice,do my best,because of,textbook,go back,do well,sell out,expensive
Day 5 長文|unknown,over a long time,well-known,instead of,wear,costume,custom,celebrate,turnip,carve,bonfire,common,spread,believe,history,thousands of,change,however,vegetable,tradition,century,beginning,at first,fire,candy,pumpkin,compare,move to,grow,become,already,a few,popular,another,end,exactly,several,sliced,similar,mainly,bright,excellent,dessert,name A after B,dancer,baker,farmer,writer,light,hard,shell,way,gift,these days,meal,recipe,be proud of,anymore,delicious,piece,imagine,jump,air,colorful,until,during,fee,website,for more information,information,contact,enter,contest,be interested in,under,theme,announce,coupon,skill,committee,invite,design,winner,ceremony,be held,location,attend,viewer,volunteer,runner,safety,guard,official,clothing,pride,area,spot,choice,traditional,excited,hiking,list,the other day,let A know,stay at,introduce,connect,invitation,wonderful,surprised,understand,poster
Day 6 ライティング|how often,how long,how many,what kind of,reason,question,favorite,season,science,almost,also,because,exciting,be good at,all over the world,after school,heavy,be late for,hear,plan to,vacation,language
Day 7 リスニング|Here it is.,No problem.,Why don't you,Would you like to,I'd love to.,Shall I,let me,right now,day off,elevator,kind,baggage,stay,cell phone,check,borrow,pick up,go out,practice,weekday,weekend,happen,grow up,hospital,surprised,angry,sad,hobby,take a picture,collect,forest,mountain,look forward to,tonight,bus stop,city hall,hall,lose,program,travel,foreign,university,a pair of,gloves,go shopping,speaker,announce,winner,grandparent,abroad,pet,present,drive,office,ride,company,job,leave,playground,gym,classroom,weather,event,plan,forget,wrong,enough,make a mistake,schedule,once,twice,invite,move,runner,bookstore,convenience store,magazine,actor,tour,teach,send,visit
本番直前模試|real,almost,full,robot,order,hold,pay,reach,continue,invite,decide,build,match,flight,sign,accident,floor,airport,follow,find,bring,museum,explain,exchange,believe,get on,without,below,between,among,homework,dictionary,as usual,heavily,early,grow up,cousin,ready,be ready for,glad,thirsty,proud,do my best,speech,hold on,be sick in bed,play catch,classmate,over there,beautiful,ocean,interesting,Internet,husband,wife,crowded,agree,stranger,at least,how to,delivery,manager,manage,per,hour,staff,worker,weekday,attach,file,album,pick out,copy,the other day,remember,especially,special,be covered with,such as,coin,key chain,useful,take a break,someday,receive,childhood,novel,divide A into B,breathe,tackle,originally,field,enter,touch,safely,loud,simple,both,rule,minute,everywhere,a little,area,different,side,shout,quiet`.split('\n').map(l => l.split('|')).map(([n, w]) => [n, w.split(',')]);
