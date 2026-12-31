// 1行に1語: 単語|意味|例文(出題語を * で囲む。なくてもよい)|意味の漢字のよみ(漢字のまとまりごとに , で区切る)|例文の訳|訳の漢字のよみ
const WORDS = {
"動詞": `
abolish|(制度など)を廃止する|The country voted to *abolish* the death penalty.|せいど,はいし|その国は投票で死刑の廃止を決めた。|くに,とうひょう,しけい,はいし,き
accelerate|加速する、~を促進する|The new policy may *accelerate* economic growth.|かそく,そくしん|新しい政策は経済成長を加速させるかもしれない。|あたら,せいさく,けいざいせいちょう,かそく
accumulate|~を蓄積する、たまる|Dust had *accumulated* on the old piano.|ちくせき|古いピアノにほこりがたまっていた。|ふる
acknowledge|~を(事実だと)認める|She *acknowledged* that she had made a mistake.|じじつ,みと|彼女は自分が間違えたことを認めた。|かのじょ,じぶん,まちが,みと
allege|(証拠なしに)~だと主張する|The report *alleges* that the mayor took bribes.|しょうこ,しゅちょう|その報告書は、市長が賄賂を受け取ったと主張している。|ほうこくしょ,しちょう,わいろ,う,と,しゅちょう
alleviate|(苦痛など)を和らげる|This medicine will *alleviate* the pain.|くつう,やわ|この薬は痛みを和らげてくれる。|くすり,いた,やわ
allocate|~を割り当てる|The city *allocated* more money to public schools.|わ,あ|市は公立学校により多くの予算を割り当てた。|し,こうりつがっこう,おお,よさん,わ,あ
anticipate|~を予期する|We did not *anticipate* such a large crowd.|よき|私たちはこれほど大勢の人が来るとは予期していなかった。|わたし,おおぜい,ひと,く,よき
assess|~を評価する、査定する|Experts were sent to *assess* the damage.|ひょうか,さてい|被害を評価するために専門家が派遣された。|ひがい,ひょうか,せんもんか,はけん
attain|(目標など)を達成する|He finally *attained* his goal of becoming a pilot.|もくひょう,たっせい|彼はついにパイロットになるという目標を達成した。|かれ,もくひょう,たっせい
boast|自慢する|He is always *boasting* about his expensive car.|じまん|彼はいつも自分の高級車を自慢している。|かれ,じぶん,こうきゅうしゃ,じまん
bribe|~に賄賂を贈る|The company tried to *bribe* a government official.|わいろ,おく|その会社は政府の役人に賄賂を贈ろうとした。|かいしゃ,せいふ,やくにん,わいろ,おく
cease|~をやめる、終わる|The factory *ceased* production last year.|お|その工場は昨年、生産をやめた。|こうじょう,さくねん,せいさん
coincide|同時に起こる、一致する|Her visit *coincided* with the summer festival.|どうじ,お,いっち|彼女の訪問は夏祭りと重なった。|かのじょ,ほうもん,なつまつ,かさ
collide|衝突する|Two trucks *collided* on the icy road.|しょうとつ|凍った道路で2台のトラックが衝突した。|こお,どうろ,だい,しょうとつ
compensate|~に補償する、埋め合わせる|The airline *compensated* passengers for the delay.|ほしょう,う,あ|航空会社は遅延について乗客に補償した。|こうくうがいしゃ,ちえん,じょうきゃく,ほしょう
compile|(資料など)を編集する、まとめる|She *compiled* a list of local volunteers.|しりょう,へんしゅう|彼女は地元のボランティアの名簿をまとめた。|かのじょ,じもと,めいぼ
comply|(規則などに)従う|All restaurants must *comply* with safety regulations.|きそく,したが|すべての飲食店は安全規則に従わなければならない。|いんしょくてん,あんぜんきそく,したが
conceal|~を隠す|He tried to *conceal* his disappointment.|かく|彼は失望を隠そうとした。|かれ,しつぼう,かく
condemn|~を激しく非難する|World leaders *condemned* the attack.|はげ,ひなん|世界の指導者たちはその攻撃を激しく非難した。|せかい,しどうしゃ,こうげき,はげ,ひなん
confine|~を限定する、閉じ込める|Please *confine* your comments to the main topic.|げんてい,と,こ|発言は主な議題に限ってください。|はつげん,おも,ぎだい,かぎ
confiscate|~を没収する|The teacher *confiscated* the student's phone.|ぼっしゅう|先生は生徒の電話を没収した。|せんせい,せいと,でんわ,ぼっしゅう
conform|(慣習などに)順応する|Some teenagers feel pressure to *conform*.|かんしゅう,じゅんのう|周りに合わせなければという圧力を感じる若者もいる。|まわ,あ,あつりょく,かん,わかもの
confront|~に立ち向かう、直面する|She decided to *confront* her fears.|た,む,ちょくめん|彼女は自分の恐怖に立ち向かうことにした。|かのじょ,じぶん,きょうふ,た,む
contaminate|~を汚染する|Chemicals from the plant *contaminated* the river.|おせん|その工場から出た化学物質が川を汚染した。|こうじょう,で,かがくぶっしつ,かわ,おせん
contradict|~と矛盾する|His statement *contradicts* the evidence.|むじゅん|彼の発言は証拠と矛盾している。|かれ,はつげん,しょうこ,むじゅん
convict|~に有罪を宣告する|He was *convicted* of robbery.|ゆうざい,せんこく|彼は強盗の罪で有罪を宣告された。|かれ,ごうとう,つみ,ゆうざい,せんこく
curb|~を抑制する|The government took steps to *curb* inflation.|よくせい|政府はインフレを抑えるための対策を取った。|せいふ,おさ,たいさく,と
deceive|~をだます|The advertisement *deceived* many customers.||その広告は多くの客をだました。|こうこく,おお,きゃく
decay|腐る、朽ちる|Without proper care, your teeth will *decay*.|くさ,く|きちんと手入れをしないと、歯は虫歯になる。|てい,は,むしば
dedicate|~をささげる|She *dedicated* her life to helping refugees.||彼女は難民を助けることに生涯をささげた。|かのじょ,なんみん,たす,しょうがい
deduct|~を差し引く|Taxes are *deducted* from your salary.|さ,ひ|税金は給料から差し引かれる。|ぜいきん,きゅうりょう,さ,ひ
defy|~に公然と反抗する|The workers *defied* the order to return to work.|こうぜん,はんこう|労働者たちは仕事に戻れという命令に公然と逆らった。|ろうどうしゃ,しごと,もど,めいれい,こうぜん,さか
demolish|(建物)を取り壊す|The old stadium will be *demolished* next month.|たてもの,と,こわ|その古い競技場は来月取り壊される。|ふる,きょうぎじょう,らいげつと,こわ
deny|~を否定する|He *denied* stealing the money.|ひてい|彼はお金を盗んだことを否定した。|かれ,かね,ぬす,ひてい
deplete|~を使い果たす、激減させる|Overfishing has *depleted* tuna stocks.|つか,は,げきげん|乱獲によってマグロの数が激減した。|らんかく,かず,げきげん
deport|~を国外追放する|He was *deported* for entering the country illegally.|こくがいついほう|彼は不法に入国したため国外追放された。|かれ,ふほう,にゅうこく,こくがいついほう
deprive|~から奪う|The noise *deprived* him of sleep.|うば|その騒音のせいで彼は眠れなかった。|そうおん,かれ,ねむ
designate|~を指定する|The area was *designated* as a national park.|してい|その地域は国立公園に指定された。|ちいき,こくりつこうえん,してい
deteriorate|悪化する|The patient's condition began to *deteriorate*.|あっか|患者の容体は悪化し始めた。|かんじゃ,ようだい,あっか,はじ
devastate|~を壊滅させる|The earthquake *devastated* the coastal town.|かいめつ|その地震は海沿いの町を壊滅させた。|じしん,うみぞ,まち,かいめつ
devise|~を考案する|They *devised* a plan to save the company.|こうあん|彼らは会社を救う計画を考え出した。|かれ,かいしゃ,すく,けいかく,かんが,だ
dictate|~を指図する、書き取らせる|You cannot *dictate* how I live my life.|さしず,か,と|私の生き方をあなたが指図することはできない。|わたし,い,かた,さしず
diminish|減少する、~を減らす|His influence has *diminished* over the years.|げんしょう,へ|彼の影響力は年々弱まってきた。|かれ,えいきょうりょく,ねんねんよわ
discard|~を捨てる|Please *discard* any food past its expiration date.|す|賞味期限の過ぎた食品は捨ててください。|しょうみきげん,す,しょくひん,す
disclose|~を公表する、明かす|The company refused to *disclose* the details.|こうひょう,あ|その会社は詳細を明かすことを拒んだ。|かいしゃ,しょうさい,あ,こば
dismiss|~を解雇する、退ける|The manager *dismissed* two employees for theft.|かいこ,しりぞ|店長は盗みを理由に二人の従業員を解雇した。|てんちょう,ぬす,りゆう,ふたり,じゅうぎょういん,かいこ
disperse|~を散らす、解散する|The crowd *dispersed* after the concert.|ち,かいさん|コンサートの後、群衆は散っていった。|あと,ぐんしゅう,ち
disrupt|~を混乱させる、中断させる|Heavy snow *disrupted* train services.|こんらん,ちゅうだん|大雪で列車の運行が乱れた。|おおゆき,れっしゃ,うんこう,みだ
distort|~をゆがめる|The article *distorted* the facts.||その記事は事実をゆがめていた。|きじ,じじつ
divert|~をそらす、迂回させる|Traffic was *diverted* because of the accident.|うかい|事故のため、車は別の道に迂回させられた。|じこ,くるま,べつ,みち,うかい
dominate|~を支配する|A few large firms *dominate* the market.|しはい|少数の大企業が市場を支配している。|しょうすう,だいきぎょう,しじょう,しはい
elicit|(反応など)を引き出す|The question failed to *elicit* a response.|はんのう,ひ,だ|その質問では反応を引き出せなかった。|しつもん,はんのう,ひ,だ
embrace|~を抱きしめる、受け入れる|The staff quickly *embraced* the new technology.|だ,う,い|職員たちは新しい技術をすぐに受け入れた。|しょくいん,あたら,ぎじゅつ,う,い
encounter|~に遭遇する|We *encountered* several problems during the trip.|そうぐう|私たちは旅行中にいくつかの問題に出くわした。|わたし,りょこうちゅう,もんだい,で
endorse|~を支持する、推奨する|The senator *endorsed* the young candidate.|しじ,すいしょう|その上院議員は若い候補者を支持した。|じょういんぎいん,わか,こうほしゃ,しじ
endure|~に耐える|The settlers *endured* a long, harsh winter.|た|開拓者たちは長く厳しい冬に耐えた。|かいたくしゃ,なが,きび,ふゆ,た
enforce|(法律など)を施行する|Police are *enforcing* the new speed limit.|ほうりつ,しこう|警察は新しい制限速度を守らせている。|けいさつ,あたら,せいげんそくど,まも
enhance|~を高める、向上させる|Good lighting can *enhance* the look of a room.|たか,こうじょう|よい照明は部屋の見栄えを高めてくれる。|しょうめい,へや,みば,たか
erode|~を浸食する、むしばむ|Waves have *eroded* the cliff.|しんしょく|波が崖を浸食してきた。|なみ,がけ,しんしょく
evacuate|~を避難させる|Residents were *evacuated* before the storm hit.|ひなん|嵐が来る前に住民は避難させられた。|あらし,く,まえ,じゅうみん,ひなん
evoke|(感情・記憶)を呼び起こす|The song *evoked* memories of her childhood.|かんじょう,きおく,よ,お|その歌は彼女の子供時代の記憶を呼び起こした。|うた,かのじょ,こどもじだい,きおく,よ,お
exaggerate|~を誇張する|He tends to *exaggerate* his achievements.|こちょう|彼は自分の業績を誇張しがちだ。|かれ,じぶん,ぎょうせき,こちょう
exempt|~を免除する|Students are *exempted* from paying the fee.|めんじょ|学生はその料金の支払いを免除されている。|がくせい,りょうきん,しはら,めんじょ
expel|~を追い出す、除名する|He was *expelled* from school for cheating.|お,だ,じょめい|彼はカンニングをして退学になった。|かれ,たいがく
exploit|~を搾取する、利用する|The company was accused of *exploiting* its workers.|さくしゅ,りよう|その会社は労働者を搾取していると非難された。|かいしゃ,ろうどうしゃ,さくしゅ,ひなん
flourish|栄える、繁茂する|Small businesses *flourished* in the area.|さか,はんも|その地域では小さな商売が栄えた。|ちいき,ちい,しょうばい,さか
forge|~を偽造する|She was arrested for *forging* a signature.|ぎぞう|彼女は署名を偽造して逮捕された。|かのじょ,しょめい,ぎぞう,たいほ
fluctuate|変動する|Vegetable prices *fluctuate* with the seasons.|へんどう|野菜の値段は季節によって変動する。|やさい,ねだん,きせつ,へんどう
halt|~を停止させる|Work on the bridge was *halted* by bad weather.|ていし|橋の工事は悪天候で中断された。|はし,こうじ,あくてんこう,ちゅうだん
hinder|~を妨げる|Strong winds *hindered* the rescue operation.|さまた|強風が救助活動を妨げた。|きょうふう,きゅうじょかつどう,さまた
imitate|~をまねる|Children often *imitate* their parents.||子供はよく親のまねをする。|こども,おや
impose|(税・義務など)を課す|The government *imposed* a new tax on sugar.|ぜい,ぎむ,か|政府は砂糖に新しい税を課した。|せいふ,さとう,あたら,ぜい,か
inherit|~を相続する|He *inherited* a farm from his uncle.|そうぞく|彼はおじから農場を相続した。|かれ,のうじょう,そうぞく
inspect|~を検査する|Officials *inspect* the kitchen twice a year.|けんさ|係官が年に2回、調理場を検査する。|かかりかん,ねん,かい,ちょうりば,けんさ
interrogate|~を尋問する|Detectives *interrogated* the suspect for hours.|じんもん|刑事たちは容疑者を何時間も尋問した。|けいじ,ようぎしゃ,なんじかん,じんもん
linger|長居する、なかなか消えない|The smell of smoke *lingered* in the room.|ながい,き|煙のにおいが部屋になかなか消えずに残っていた。|けむり,へや,き,のこ
manipulate|~を巧みに操る|He *manipulated* the data to support his theory.|たく,あやつ|彼は自分の理論を裏づけるためにデータを操作した。|かれ,じぶん,りろん,うら,そうさ
mimic|(声・しぐさ)の物まねをする|The bird can *mimic* human speech.|こえ,もの|その鳥は人間の言葉をまねることができる。|とり,にんげん,ことば
mourn|~を悼む、嘆き悲しむ|The whole nation *mourned* the death of the queen.|いた,なげ,かな|国中が女王の死を悼んだ。|くにじゅう,じょおう,し,いた
neglect|~を怠る、放置する|He *neglected* his duties as a father.|おこた,ほうち|彼は父親としての務めを怠った。|かれ,ちちおや,つと,おこた
obstruct|(道・進行)をふさぐ|A fallen tree *obstructed* the road.|どう,しんこう|倒れた木が道をふさいでいた。|たお,き,みち
penetrate|~を貫通する|The bullet did not *penetrate* the wall.|かんつう|その弾丸は壁を貫通しなかった。|だんがん,かべ,かんつう
persist|(困難にもかかわらず)続く、固執する|If the symptoms *persist*, see a doctor.|こんなん,つづ,こしつ|症状が続くようなら、医者に診てもらいなさい。|しょうじょう,つづ,いしゃ,み
plunge|急落する、飛び込む|The company's share price *plunged* overnight.|きゅうらく,と,こ|その会社の株価は一晩で急落した。|かいしゃ,かぶか,ひとばん,きゅうらく
postpone|~を延期する|The game was *postponed* because of rain.|えんき|試合は雨のため延期された。|しあい,あめ,えんき
prohibit|~を禁止する|Smoking is *prohibited* in this building.|きんし|この建物の中では喫煙が禁止されている。|たてもの,なか,きつえん,きんし
provoke|~を怒らせる、引き起こす|His remarks *provoked* an angry reaction.|おこ,ひ,お|彼の発言は怒りの反応を引き起こした。|かれ,はつげん,いか,はんのう,ひ,お
reconcile|~を和解させる、調和させる|The brothers were finally *reconciled*.|わかい,ちょうわ|その兄弟はついに仲直りした。|きょうだい,なかなお
refrain|(~するのを)控える|Please *refrain* from using your phone here.|ひか|ここでは電話の使用を控えてください。|でんわ,しよう,ひか
reinforce|~を補強する|The walls were *reinforced* with steel.|ほきょう|壁は鋼鉄で補強された。|かべ,こうてつ,ほきょう
resent|~に憤慨する、恨む|She *resented* being treated like a child.|ふんがい,うら|彼女は子供扱いされることに腹を立てた。|かのじょ,こどもあつか,はら,た
restrain|~を制止する、抑える|He had to be *restrained* by security guards.|せいし,おさ|彼は警備員に取り押さえられなければならなかった。|かれ,けいびいん,と,お
retain|~を保持する|The village has *retained* its traditional charm.|ほじ|その村は昔ながらの魅力を保っている。|むら,むかし,みりょく,たも
retrieve|~を取り戻す、回収する|Divers *retrieved* the plane's flight recorder.|と,もど,かいしゅう|潜水士たちがその飛行機の飛行記録装置を回収した。|せんすいし,ひこうき,ひこうきろくそうち,かいしゅう
scrutinize|~を綿密に調べる|Lawyers *scrutinized* every page of the contract.|めんみつ,しら|弁護士たちは契約書のすべてのページを綿密に調べた。|べんごし,けいやくしょ,めんみつ,しら
suppress|~を鎮圧する、抑圧する|The army was used to *suppress* the protests.|ちんあつ,よくあつ|抗議運動を鎮圧するために軍隊が使われた。|こうぎうんどう,ちんあつ,ぐんたい,つか
surpass|~を上回る、しのぐ|Sales *surpassed* our expectations.|うわまわ|売り上げは私たちの予想を上回った。|う,あ,わたし,よそう,うわまわ
undermine|~を徐々に弱める|The scandal *undermined* public trust.|じょじょ,よわ|そのスキャンダルは国民の信頼を損なった。|こくみん,しんらい,そこ
withstand|(力・圧力)に持ちこたえる|The building can *withstand* a strong earthquake.|ちから,あつりょく,も|その建物は強い地震に耐えられる。|たてもの,つよ,じしん,た
abandon|(計画・家など)を捨て去る、断念する|They had to *abandon* the ship.|けいかく,いえ,す,さ,だんねん|彼らは船を捨てなければならなかった。|かれ,ふね,す
abort|(計画など)を途中で打ち切る|The pilot decided to *abort* the landing.|けいかく,とちゅう,う,き|パイロットは着陸を中止することに決めた。|ちゃくりく,ちゅうし,き
abound|(場所に)たくさんいる(ある)|Wild birds *abound* in this forest.|ばしょ|この森には野鳥がたくさんいる。|もり,やちょう
absorb|~を吸収する|Plants *absorb* water through their roots.|きゅうしゅう|植物は根から水を吸収する。|しょくぶつ,ね,みず,きゅうしゅう
abstain|(酒などを)慎む、棄権する|Three members *abstained* from voting.|さけ,つつし,きけん|3人の議員が投票を棄権した。|にん,ぎいん,とうひょう,きけん
abuse|~を乱用する、虐待する|The manager was fired for *abusing* his power.|らんよう,ぎゃくたい|その部長は権力を乱用したため解雇された。|ぶちょう,けんりょく,らんよう,かいこ
acclaim|~を称賛する|Critics *acclaimed* the film as a masterpiece.|しょうさん|批評家たちはその映画を傑作だと称賛した。|ひひょうか,えいが,けっさく,しょうさん
accommodate|(人)を収容する|The hall can *accommodate* 500 people.|ひと,しゅうよう|そのホールは500人を収容できる。|にん,しゅうよう
accomplish|~を成し遂げる|She *accomplished* everything on her list.|な,と|彼女はリストにあることをすべて成し遂げた。|かのじょ,な,と
accuse|~を告発する、責める|He was *accused* of lying to the police.|こくはつ,せ|彼は警察にうそをついたと責められた。|かれ,けいさつ,せ
activate|~を作動させる|Press this button to *activate* the alarm.|さどう|警報を作動させるには、このボタンを押してください。|けいほう,さどう,お
adapt|(環境などに)適応する|The children quickly *adapted* to their new school.|かんきょう,てきおう|子供たちは新しい学校にすぐに慣れた。|こども,あたら,がっこう,な
address|(問題)に取り組む|The mayor promised to *address* the housing problem.|もんだい,と,く|市長は住宅問題に取り組むと約束した。|しちょう,じゅうたくもんだい,と,く,やくそく
adjust|~を調節する|You can *adjust* the height of the chair.|ちょうせつ|いすの高さは調節できます。|たか,ちょうせつ
administer|~を運営する、(薬)を投与する|The nurse *administered* the medicine to the patient.|うんえい,くすり,とうよ|看護師は患者に薬を投与した。|かんごし,かんじゃ,くすり,とうよ
admire|~に感心する、敬服する|I *admire* her courage.|かんしん,けいふく|私は彼女の勇気に感心する。|わたし,かのじょ,ゆうき,かんしん
admit|(しぶしぶ)~を認める|He *admitted* breaking the window.|みと|彼は窓を割ったことを認めた。|かれ,まど,わ,みと
admonish|~を諭す、たしなめる|The coach *admonished* the players for being late.|さと|監督は遅刻したことで選手たちをたしなめた。|かんとく,ちこく,せんしゅ
adopt|~を採用する、養子にする|The school *adopted* a new teaching method.|さいよう,ようし|その学校は新しい教育方法を採用した。|がっこう,あたら,きょういくほうほう,さいよう
adore|~が大好きである、敬愛する|The boy *adores* his older sister.|だいす,けいあい|その男の子はお姉さんが大好きだ。|おとこ,こ,ねえ,だいす
advance|前進する、~を進歩させる|The soldiers *advanced* toward the town.|ぜんしん,しんぽ|兵士たちは町に向かって前進した。|へいし,まち,む,ぜんしん
advocate|~を提唱する|The group *advocates* equal pay for women.|ていしょう|その団体は女性の同一賃金を提唱している。|だんたい,じょせい,どういつちんぎん,ていしょう
afflict|~を苦しめる|Millions of people are *afflicted* with the disease.|くる|何百万もの人々がその病気に苦しんでいる。|なんびゃくまん,ひとびと,びょうき,くる
aggravate|~をさらに悪くする|Scratching will only *aggravate* the itch.|わる|かくと、かゆみがひどくなるだけだ。|
agitate|~を動揺させる、かき混ぜる|The bad news clearly *agitated* him.|どうよう,ま|その悪い知らせは明らかに彼を動揺させた。|わる,し,あき,かれ,どうよう
agonize|(決断などに)ひどく悩む|She *agonized* over which college to choose.|けつだん,なや|彼女はどの大学を選ぶかでひどく悩んだ。|かのじょ,だいがく,えら,なや
alienate|~を遠ざける、疎外する|His rude comments *alienated* many of his friends.|とお,そがい|彼の失礼な発言で多くの友人が離れていった。|かれ,しつれい,はつげん,おお,ゆうじん,はな
align|~を一直線に並べる|Please *align* the desks in neat rows.|いっちょくせん,なら|机をきちんと列にそろえてください。|つくえ,れつ
alter|~を変える|We had to *alter* our travel plans.|か|私たちは旅行の計画を変えなければならなかった。|わたし,りょこう,けいかく,か
alternate|交互に起こる|Rainy days *alternated* with sunny ones.|こうご,お|雨の日と晴れの日が交互に続いた。|あめ,ひ,は,ひ,こうご,つづ
ameliorate|~を改善する|New laws were passed to *ameliorate* working conditions.|かいぜん|労働条件を改善するための新しい法律が可決された。|ろうどうじょうけん,かいぜん,あたら,ほうりつ,かけつ
amend|(法律など)を改正する、修正する|Congress voted to *amend* the law.|ほうりつ,かいせい,しゅうせい|議会は投票でその法律の改正を決めた。|ぎかい,とうひょう,ほうりつ,かいせい,き
amplify|~を増幅する|This device *amplifies* weak sounds.|ぞうふく|この装置は弱い音を増幅する。|そうち,よわ,おと,ぞうふく
amputate|(手足など)を切断する|Doctors had to *amputate* his injured finger.|てあし,せつだん|医師たちは彼のけがをした指を切断しなければならなかった。|いし,かれ,ゆび,せつだん
analyze|~を分析する|Scientists *analyzed* the water samples.|ぶんせき|科学者たちはその水の試料を分析した。|かがくしゃ,みず,しりょう,ぶんせき
animate|~に生命を吹き込む、活気づける|Her smile *animated* the whole room.|せいめい,ふ,こ,かっき|彼女の笑顔が部屋全体を明るくした。|
annotate|~に注釈をつける|The teacher *annotated* the text with useful notes.|ちゅうしゃく|先生は本文に役立つ注釈をつけた。|
annoy|~をいらいらさせる|The loud music *annoyed* the neighbors.||大きな音楽が近所の人をいらいらさせた。|
applaud|~に拍手を送る|The audience *applauded* the young pianist.|はくしゅ,おく|観客は若いピアニストに拍手を送った。|
apply|申し込む、~を適用する|She *applied* for a job at the library.|もう,こ,てきよう|彼女は図書館の仕事に申し込んだ。|
appreciate|~を正しく評価する、感謝する|I really *appreciate* your help.|ただ,ひょうか,かんしゃ|あなたの助けに本当に感謝しています。|
argue|言い争う、~だと主張する|The brothers *argued* about what to watch on TV.|い,あらそ,しゅちょう|兄弟はどのテレビ番組を見るかで言い争った。|
arise|(問題などが)生じる|A new problem *arose* during the project.|もんだい,しょう|計画の途中で新しい問題が生じた。|
arouse|(感情など)を刺激する、呼び起こす|His strange behavior *aroused* our curiosity.|かんじょう,しげき,よ,お|彼の奇妙な行動は私たちの好奇心を刺激した。|
ascend|(~を)登る、上昇する|The climbers *ascended* the mountain slowly.|のぼ,じょうしょう|登山者たちはゆっくりと山を登った。|
ascertain|~を確かめる、突き止める|The police tried to *ascertain* the cause of the accident.|たし,つ,と|警察は事故の原因を突き止めようとした。|
aspire|(~することを)熱望する|Many young players *aspire* to become professionals.|ねつぼう|多くの若い選手がプロになることを熱望している。|
assemble|~を組み立てる、集める|It took an hour to *assemble* the bookshelf.|く,た,あつ|本棚を組み立てるのに1時間かかった。|
assert|~を断言する|He *asserted* that he had done nothing wrong.|だんげん|彼は何も悪いことはしていないと断言した。|
assign|~を割り当てる、任命する|The teacher *assigned* a different task to each student.|わ,あ,にんめい|先生は生徒それぞれに違う課題を割り当てた。|
assimilate|(文化などに)同化する、~を吸収する|The family quickly *assimilated* into the local community.|ぶんか,どうか,きゅうしゅう|その家族はすぐに地域社会に溶け込んだ。|
associate|~を結びつけて考える、連想する|People often *associate* summer with the beach.|むす,かんが,れんそう|人々はよく夏と海辺を結びつけて考える。|
assort|~を分類する|The workers *assorted* the buttons by color.|ぶんるい|作業員たちはボタンを色別に分類した。|
assume|~だと思い込む、仮定する|I *assumed* that the shop was open on Sundays.|おも,こ,かてい|私はその店が日曜日も開いていると思い込んでいた。|
assure|~に保証する、請け合う|The doctor *assured* us that she would recover.|ほしょう,う,あ|医師は彼女が回復すると私たちに請け合った。|
attach|~を取りつける、添付する|Please *attach* a photo to the form.|と,てんぷ|用紙に写真を添付してください。|
attend|~に出席する|About 200 people *attended* the ceremony.|しゅっせき|約200人がその式典に出席した。|
attract|~を引きつける|The festival *attracts* visitors from all over the world.|ひ|その祭りは世界中から観光客を引きつける。|
attribute|~を(…の)せいにする|He *attributed* his success to hard work.||彼は自分の成功を努力のおかげだと考えた。|
authorize|~に権限を与える、許可する|The manager *authorized* the payment.|けんげん,あた,きょか|部長はその支払いを許可した。|
avail|役に立つ|All our efforts did not *avail*.|やく,た|私たちの努力はどれも役に立たなかった。|
ban|~を(法的に)禁止する|The school *banned* smartphones in class.|ほうてき,きんし|その学校は授業中のスマートフォンを禁止した。|
banish|~を追放する|The king *banished* the traitor from the country.|ついほう|王は裏切り者を国から追放した。|
bark|(犬が)ほえる|The dog *barks* at every stranger.|いぬ|その犬は知らない人みんなにほえる。|
bear|~に耐える、(実)をつける|I can't *bear* this heat any longer.|た,み|この暑さにはもう耐えられない。|
beckon|(~を)手招きする|She *beckoned* me to come closer.|てまね|彼女は私に、もっと近くに来るよう手招きした。|
beg|~に懇願する、物乞いをする|The boy *begged* his mother to buy the toy.|こんがん,ものご|その男の子は母親におもちゃを買ってと懇願した。|
behave|振る舞う|The children *behaved* well at the restaurant.|ふ,ま|子供たちはレストランで行儀よく振る舞った。|
betray|~を裏切る|He would never *betray* his friends.|うらぎ|彼は決して友人を裏切らないだろう。|
bewilder|~を当惑させる|The complicated rules *bewildered* the new players.|とうわく|複雑な規則が新しい選手たちを当惑させた。|
bind|~を縛る、束縛する|She *bound* the old newspapers with string.|しば,そくばく|彼女は古新聞をひもで縛った。|
blink|まばたきする|He *blinked* in the bright sunlight.||彼はまぶしい日差しの中でまばたきした。|
block|~をふさぐ、遮る|A large truck was *blocking* the road.|さえぎ|大きなトラックが道をふさいでいた。|
blur|~をぼやけさせる|Tears *blurred* her vision.||涙で彼女の視界がぼやけた。|
boost|~を押し上げる、増大させる|The new store will *boost* the local economy.|お,あ,ぞうだい|新しい店は地元の経済を活気づけるだろう。|
bounce|弾む、跳ね返る|The ball *bounced* over the fence.|はず,は,かえ|ボールは弾んで柵を越えた。|
bow|おじぎをする|The actors *bowed* to the audience.||俳優たちは観客におじぎをした。|
brace|(衝撃などに備えて)身構える|The passengers *braced* themselves for the landing.|しょうげき,そな,みがま|乗客たちは着陸に備えて身構えた。|
brag|(~を)鼻にかける、自慢する|He is always *bragging* about his test scores.|はな,じまん|彼はいつもテストの点数を自慢している。|
breed|(動物が)子を産む、~を飼育する|These birds *breed* in the spring.|どうぶつ,こ,う,しいく|この鳥たちは春に子を産む。|
browse|(本・店などを)ざっと見て回る|I spent an hour *browsing* in the bookstore.|ほん,みせ,み,まわ|私は本屋を見て回って1時間過ごした。|
bully|(弱い者)をいじめる|It is wrong to *bully* younger children.|よわ,もの|年下の子をいじめるのは間違っている。|
bump|ぶつかる|I *bumped* into a chair in the dark.||私は暗がりでいすにぶつかった。|
bury|~を埋める、埋葬する|The dog *buried* a bone in the garden.|う,まいそう|その犬は庭に骨を埋めた。|
buzz|(ハチなどが)ブンブンうなる|Bees were *buzzing* around the flowers.||ハチが花の周りでブンブンうなっていた。|
bypass|~を迂回する、回避する|The new road *bypasses* the town center.|うかい,かいひ|新しい道路は町の中心部を迂回している。|
captivate|~を魅了する、うっとりさせる|The singer's voice *captivated* the audience.|みりょう|その歌手の声は聴衆を魅了した。|
capture|~を捕まえる、捕らえる|The police *captured* the escaped prisoner.|つか,と|警察は逃げた囚人を捕まえた。|
carve|~を彫る、(肉など)を切り分ける|He *carved* a small bear out of wood.|ほ,にく,き,わ|彼は木で小さなクマを彫った。|
cater|(要求などに)応じる、料理を提供する|The hotel *caters* to families with small children.|ようきゅう,おう,りょうり,ていきょう|そのホテルは小さな子供のいる家族の要望に応じている。|
censor|~を検閲する|The government *censored* the newspapers.|けんえつ|政府は新聞を検閲した。|
centralize|~を中央に集める、集中させる|The company *centralized* its offices in Osaka.|ちゅうおう,あつ,しゅうちゅう|その会社は事務所を大阪に集中させた。|
certify|~を(正式に)証明する|This document *certifies* that you passed the exam.|せいしき,しょうめい|この書類はあなたが試験に合格したことを証明する。|
characterize|~を特徴づける|Tall buildings *characterize* the city.|とくちょう|高い建物がその都市を特徴づけている。|
chase|~を追いかける|The cat *chased* the mouse into the kitchen.|お|その猫はネズミを台所まで追いかけた。|
chatter|ぺちゃくちゃしゃべる|The girls *chattered* all the way home.||少女たちは家に着くまでずっとおしゃべりしていた。|
cherish|~を大切にする、心に抱く|I will always *cherish* these memories.|たいせつ,こころ,いだ|私はこの思い出をいつまでも大切にします。|
choke|息が詰まる、~を窒息させる|Small toys can *choke* babies.|いき,つ,ちっそく|小さなおもちゃは赤ん坊を窒息させることがある。|
circulate|循環する、(うわさなどが)広まる|Blood *circulates* through the body.|じゅんかん,ひろ|血液は体の中を循環する。|
cite|~を引用する、引き合いに出す|She *cited* several studies in her report.|いんよう,ひ,あ,だ|彼女は報告書でいくつかの研究を引用した。|
clarify|~を明確にする|Could you *clarify* your last point?|めいかく|最後の点をはっきり説明してもらえますか。|
classify|~を分類する|The books are *classified* by subject.|ぶんるい|その本は科目別に分類されている。|
clog|(管など)を詰まらせる|Leaves *clogged* the drain.|かん,つ|落ち葉が排水口を詰まらせた。|
clutch|~をぐいとつかむ、握りしめる|The child *clutched* her teddy bear.|にぎ|その子はクマのぬいぐるみを握りしめた。|
clutter|(場所)を散らかす|Old magazines *cluttered* his desk.|ばしょ,ち|古い雑誌が彼の机を散らかしていた。|
collaborate|共同で行う、協力する|The two artists *collaborated* on the painting.|きょうどう,おこな,きょうりょく|二人の芸術家が共同でその絵を描いた。|
collapse|崩壊する、倒れる|The old bridge *collapsed* in the flood.|ほうかい,たお|その古い橋は洪水で崩れた。|
colonize|~を植民地化する|Europeans *colonized* the island in the 17th century.|しょくみんちか|ヨーロッパ人は17世紀にその島を植民地にした。|
comfort|~を慰める|She *comforted* the crying baby.|なぐさ|彼女は泣いている赤ん坊をあやした。|
commemorate|~を記念する、祝う|The statue *commemorates* the town's founder.|きねん,いわ|その像は町の創設者を記念している。|
commence|~を開始する、始まる|The ceremony will *commence* at ten o'clock.|かいし,はじ|式は10時に始まります。|
commend|~を(公に)ほめる、推薦する|The mayor *commended* the firefighters for their bravery.|おおやけ,すいせん|市長は消防士たちの勇敢さをほめた。|
commit|(罪など)を犯す|He said he did not *commit* the crime.|つみ,おか|彼はその罪を犯していないと言った。|
commute|通勤する、通学する|She *commutes* to work by train.|つうきん,つうがく|彼女は電車で通勤している。|
compare|~を比べる|*Compare* the prices before you buy anything.|くら|何かを買う前に値段を比べなさい。|
compel|~に無理やりさせる、強いる|The rain *compelled* us to stay inside.|むり,つよ|雨のせいで私たちは中にいるしかなかった。|
compete|競争する|Ten schools will *compete* in the tournament.|きょうそう|10校がその大会で競う。|
complain|不平を言う|The guests *complained* about the noise.|ふへい,い|客たちは騒音について不平を言った。|
complement|~を補完する、引き立てる|The blue scarf *complements* her dress.|ほかん,ひ,た|その青いスカーフは彼女の服を引き立てている。|
complicate|~を複雑にする|The bad weather *complicated* the search.|ふくざつ|悪天候が捜索を難しくした。|
compose|~を構成する、作曲する|Mozart *composed* music as a small child.|こうせい,さっきょく|モーツァルトは幼い子供のころに作曲した。|
comprehend|~を理解する|It is hard to *comprehend* the size of the universe.|りかい|宇宙の大きさを理解するのは難しい。|
compress|~を圧縮する|You can *compress* the file before sending it.|あっしゅく|送る前にファイルを圧縮できます。|
comprise|(部分)から成る、~を含む|The team *comprises* players from six countries.|ぶぶん,な,ふく|そのチームは6か国の選手から成る。|
concede|(敗北など)を(しぶしぶ)認める、譲る|He finally *conceded* that he was wrong.|はいぼく,みと,ゆず|彼はついに自分が間違っていると認めた。|
conclude|~だと結論を下す、終える|The researchers *concluded* that the drug was safe.|けつろん,くだ,お|研究者たちはその薬は安全だと結論を下した。|
condense|~を凝縮する、要約する|She *condensed* the report into one page.|ぎょうしゅく,ようやく|彼女は報告書を1ページに要約した。|
confer|相談する、(称号など)を授与する|The judges *conferred* before announcing the winner.|そうだん,しょうごう,じゅよ|審査員たちは優勝者を発表する前に相談した。|
confess|(罪など)を告白する、白状する|He *confessed* that he had broken the vase.|つみ,こくはく,はくじょう|彼は花瓶を割ったことを白状した。|
confirm|~を確認する|Please call the hotel to *confirm* your reservation.|かくにん|ホテルに電話して予約を確認してください。|
congregate|(人・動物が)集まる|Birds *congregate* around the lake in winter.|ひと,どうぶつ,あつ|冬になると鳥が湖の周りに集まる。|
conquer|~を征服する、克服する|She *conquered* her fear of heights.|せいふく,こくふく|彼女は高い所への恐怖を克服した。|
conserve|~を保護する、節約する|We should turn off the lights to *conserve* energy.|ほご,せつやく|エネルギーを節約するために明かりを消すべきだ。|
consider|~をよく考える、考慮する|We are *considering* moving to a bigger house.|かんが,こうりょ|私たちはもっと大きな家への引っ越しを考えている。|
console|~を慰める|I tried to *console* him after the game.|なぐさ|私は試合の後、彼を慰めようとした。|
consolidate|~を強固にする、統合する|The company *consolidated* three offices into one.|きょうこ,とうごう|その会社は三つの事務所を一つに統合した。|
conspire|共謀する、陰謀を企てる|They *conspired* to steal the painting.|きょうぼう,いんぼう,くわだ|彼らはその絵を盗もうと共謀した。|
constitute|~を構成する|Women *constitute* half of the staff.|こうせい|女性が職員の半分を占めている。|
constrain|~を強いる、制約する|Our plans were *constrained* by a small budget.|つよ,せいやく|私たちの計画は少ない予算に制約された。|
consult|~に意見を聞く、(辞書など)を調べる|You should *consult* a doctor about the pain.|いけん,き,じしょ,しら|その痛みについて医者に相談するべきだ。|
consume|~を消費する|This car *consumes* very little fuel.|しょうひ|この車はほとんど燃料を消費しない。|
contemplate|~をじっくり考える、熟考する|He sat by the river, *contemplating* his future.|かんが,じゅっこう|彼は川辺に座って将来についてじっくり考えていた。|
contend|(~だと)主張する、争う|Some experts *contend* that the plan is too risky.|しゅちょう,あらそ|その計画は危険すぎると主張する専門家もいる。|
contest|~に異議を唱える、争う|The player *contested* the referee's decision.|いぎ,とな,あらそ|その選手は審判の判定に異議を唱えた。|
contribute|貢献する、寄付する|Everyone *contributed* to the success of the event.|こうけん,きふ|全員がその行事の成功に貢献した。|
convene|(会議など)を招集する|The president *convened* an emergency meeting.|かいぎ,しょうしゅう|大統領は緊急会議を招集した。|
converge|(1点に)集まる、合流する|The two roads *converge* near the station.|てん,あつ,ごうりゅう|その二つの道は駅の近くで合流する。|
convert|~を変える、転換する|They *converted* the old barn into a café.|か,てんかん|彼らは古い納屋をカフェに変えた。|
convey|(考えなど)を伝える、運ぶ|Words cannot *convey* how happy I am.|かんが,つた,はこ|私がどれほどうれしいか、言葉では伝えられない。|
convince|~を納得させる、確信させる|She *convinced* me that the story was true.|なっとく,かくしん|彼女はその話が本当だと私を納得させた。|
cooperate|協力する|The two countries agreed to *cooperate* on climate change.|きょうりょく|両国は気候変動について協力することで合意した。|
correlate|相互に関係がある|Good sleep *correlates* with good health.|そうご,かんけい|よい睡眠はよい健康と関係がある。|
corrode|(金属などが)腐食する|Salt water *corrodes* metal.|きんぞく,ふしょく|塩水は金属を腐食させる。|
counter|~に反論する、対抗する|She *countered* his argument with clear facts.|はんろん,たいこう|彼女は彼の主張に明確な事実で反論した。|
cram|~を詰め込む|He *crammed* all his clothes into one bag.|つ,こ|彼は服を全部一つのかばんに詰め込んだ。|
crave|~を切望する|After the long hike, I *craved* something sweet.|せつぼう|長いハイキングの後、私は甘いものが欲しくてたまらなかった。|
crawl|はう、のろのろ進む|The baby *crawled* across the floor.|すす|赤ん坊は床をはって進んだ。|
criticize|~を批判する|Many people *criticized* the new law.|ひはん|多くの人が新しい法律を批判した。|
crouch|しゃがむ、うずくまる|The boy *crouched* behind the sofa.||その男の子はソファの後ろにしゃがんだ。|
crumble|ぼろぼろに崩れる|The old wall is starting to *crumble*.|くず|その古い壁は崩れ始めている。|
cultivate|~を耕す、栽培する|Farmers *cultivate* rice in this valley.|たがや,さいばい|農家の人たちはこの谷で米を栽培している。|
cure|(病気など)を治す|This medicine may *cure* the disease.|びょうき,なお|この薬でその病気が治るかもしれない。|
dampen|~を湿らせる、(気持ち)をくじく|The rain did not *dampen* our spirits.|しめ,きも|雨が降っても私たちの気持ちはくじけなかった。|
decipher|~を解読する、判読する|I could not *decipher* his handwriting.|かいどく,はんどく|私は彼の手書きの文字を判読できなかった。|
declare|~を宣言する、申告する|The mayor *declared* the new bridge open.|せんげん,しんこく|市長は新しい橋の開通を宣言した。|
decline|減少する、~を断る|The number of children is *declining* in many towns.|げんしょう,ことわ|多くの町で子供の数が減っている。|
decode|(暗号)を解読する|The spy *decoded* the secret message.|あんごう,かいどく|そのスパイは秘密の伝言を解読した。|
decrease|減る、~を減らす|The number of accidents has *decreased* this year.|へ,へ|今年は事故の数が減った。|
deem|~を(…と)見なす|The bridge was *deemed* unsafe.|み|その橋は危険だと見なされた。|
define|~を定義する|How would you *define* success?|ていぎ|あなたは成功をどう定義しますか。|
deflate|(風船など)をしぼませる|He *deflated* the balloon and put it away.|ふうせん|彼は風船をしぼませて片づけた。|
deflect|~をそらす、(非難など)をかわす|The goalkeeper *deflected* the ball with his hand.|ひなん|ゴールキーパーは手でボールの方向をそらした。|
deform|~を変形させる、醜くする|Heat can *deform* plastic bottles.|へんけい,みにく|熱でペットボトルが変形することがある。|
degrade|~の品位を下げる、劣化させる|Sunlight *degrades* the paint over time.|ひんい,さ,れっか|日光は時間とともに塗料を劣化させる。|
demand|~を要求する|The customer *demanded* a refund.|ようきゅう|その客は返金を要求した。|
demote|~を降格させる|He was *demoted* after the serious mistake.|こうかく|彼は重大な失敗の後、降格させられた。|
denounce|~を(公然と)非難する|The leader *denounced* the use of violence.|こうぜん,ひなん|その指導者は暴力の使用を非難した。|
depart|出発する|The train *departs* from platform three.|しゅっぱつ|その列車は3番線から出発する。|
depict|~を描写する|The painting *depicts* life in a small village.|びょうしゃ|その絵は小さな村の生活を描いている。|
deploy|(軍隊など)を配備する|The country *deployed* troops near the border.|ぐんたい,はいび|その国は国境の近くに軍隊を配備した。|
descend|(~を)下りる|They *descended* the stairs in the dark.|お|彼らは暗闇の中で階段を下りた。|
deserve|~に値する|You *deserve* a rest after all that work.|あたい|あれだけ働いたのだから、休んで当然だ。|
despise|~を軽蔑する|She *despises* people who tell lies.|けいべつ|彼女はうそをつく人を軽蔑している。|
detach|~を取り外す、切り離す|*Detach* the bottom part of the form and return it.|と,はず,き,はな|用紙の下の部分を切り離して返送してください。|
detain|~を拘束する、引き留める|The police *detained* two men for questioning.|こうそく,ひ,と|警察は尋問のため二人の男を拘束した。|
detect|~を見つける、検知する|The machine can *detect* very small sounds.|み,けんち|その機械はとても小さな音を検知できる。|
detonate|~を爆発させる|The team safely *detonated* the old bomb.|ばくはつ|その部隊は古い爆弾を安全に爆発させた。|
devalue|~の価値を下げる|Too much copying may *devalue* the original work.|かち,さ|まねをしすぎると元の作品の価値を下げるかもしれない。|
devote|(時間など)をささげる|He *devoted* his free time to painting.|じかん|彼は空いた時間を絵を描くことにささげた。|
devour|~をむさぼり食う|The hungry boys *devoured* the pizza.|く|おなかをすかせた少年たちはピザをむさぼり食った。|
diagnose|~を(…と)診断する|The doctor *diagnosed* the illness quickly.|しんだん|医師はその病気をすぐに診断した。|
digest|~を消化する|It takes several hours to *digest* a big meal.|しょうか|たくさん食べると消化するのに数時間かかる。|
dilute|(液体)を薄める|*Dilute* the juice with a little water.|えきたい,うす|ジュースを少しの水で薄めなさい。|
dip|~をちょっと浸す|She *dipped* her toes in the cold water.|ひた|彼女はつま先を冷たい水にちょっと浸した。|
disarm|~の武器を取り上げる、武装を解除する|The officer *disarmed* the robber.|ぶき,と,あ,ぶそう,かいじょ|警官は強盗から武器を取り上げた。|
disband|(組織など)を解散する|The club *disbanded* because it had few members.|そしき,かいさん|そのクラブは会員が少ないので解散した。|
discern|~を見分ける、識別する|I could barely *discern* the ship through the fog.|みわ,しきべつ|霧の中で船をかろうじて見分けることができた。|
discharge|~を放出する、退院させる|She was *discharged* from the hospital yesterday.|ほうしゅつ,たいいん|彼女は昨日退院した。|
discourage|~を落胆させる、思いとどまらせる|Don't let one failure *discourage* you.|らくたん,おも|一度の失敗でくじけないで。|
discover|~を発見する|Scientists *discovered* a new kind of frog.|はっけん|科学者たちは新種のカエルを発見した。|
discredit|~の信用を傷つける|The scandal *discredited* the politician.|しんよう,きず|そのスキャンダルは政治家の信用を傷つけた。|
discriminate|差別する、区別する|It is illegal to *discriminate* against people because of their age.|さべつ,くべつ|年齢を理由に人を差別するのは違法だ。|
disguise|~を変装させる、偽る|The prince *disguised* himself as a farmer.|へんそう,いつわ|王子は農民に変装した。|
dislike|~を嫌う|Many children *dislike* bitter vegetables.|きら|多くの子供は苦い野菜を嫌う。|
dislocate|~を脱臼させる|He *dislocated* his shoulder in the game.|だっきゅう|彼は試合で肩を脱臼した。|
dismantle|~を分解する、解体する|The workers *dismantled* the stage after the show.|ぶんかい,かいたい|作業員たちはショーの後、舞台を解体した。|
disown|~と縁を切る、勘当する|The angry father threatened to *disown* his son.|えん,き,かんどう|怒った父親は息子と縁を切ると脅した。|
dispatch|~を派遣する、発送する|The company *dispatched* the package this morning.|はけん,はっそう|その会社は今朝、荷物を発送した。|
dispel|(疑いなど)を払いのける、一掃する|Her calm voice *dispelled* our fears.|うたが,はら,いっそう|彼女の落ち着いた声が私たちの不安を払いのけた。|
dispense|~を分配する、(薬)を調剤する|This machine *dispenses* hot drinks.|ぶんぱい,くすり,ちょうざい|この機械は温かい飲み物を出す。|
displace|~を立ち退かせる、取って代わる|The flood *displaced* thousands of families.|た,の,と,か|その洪水で何千もの家族が家を追われた。|
disprove|~の誤りを証明する、反証する|No one could *disprove* his theory.|あやま,しょうめい,はんしょう|だれも彼の理論の誤りを証明できなかった。|
disregard|~を無視する、軽視する|He *disregarded* the warning signs.|むし,けいし|彼は警告の標識を無視した。|
dissolve|溶ける、~を溶かす|Sugar *dissolves* easily in hot water.|と,と|砂糖はお湯に簡単に溶ける。|
distinguish|~を区別する|Can you *distinguish* a frog from a toad?|くべつ|カエルとヒキガエルを見分けられますか。|
distract|(注意など)をそらす、気を散らす|The noise *distracted* me from my homework.|ちゅうい,き,ち|その音で気が散って宿題に集中できなかった。|
distribute|~を配る、分配する|Volunteers *distributed* food to the victims.|くば,ぶんぱい|ボランティアが被災者に食料を配った。|
disturb|~の邪魔をする、かき乱す|Please do not *disturb* the sleeping baby.|じゃま,みだ|眠っている赤ん坊の邪魔をしないでください。|
diverge|(道・意見などが)分岐する、分かれる|The two paths *diverge* in the forest.|みち,いけん,ぶんき,わ|その二つの小道は森の中で分かれる。|
divide|~を分ける、分割する|The teacher *divided* the class into four groups.|わ,ぶんかつ|先生はクラスを四つの班に分けた。|
dodge|(素早く)~をよける、かわす|The boy *dodged* the ball.|すばや|その男の子はボールをよけた。|
domesticate|(動物)を飼いならす、家畜化する|People *domesticated* dogs thousands of years ago.|どうぶつ,か,かちくか|人間は何千年も前に犬を飼いならした。|
donate|~を寄付する|She *donated* her old books to the library.|きふ|彼女は古い本を図書館に寄付した。|
downplay|~を軽視する、控えめに扱う|The company *downplayed* the problem.|けいし,ひか,あつか|その会社はその問題を軽く扱った。|
drain|~の水を抜く、(体力など)を消耗させる|*Drain* the pasta and add the sauce.|みず,ぬ,たいりょく,しょうもう|パスタの水を切ってソースを加えなさい。|
dread|~をひどく恐れる|I *dread* going to the dentist.|おそ|私は歯医者に行くのがとても怖い。|
drift|漂う、漂流する|The empty boat *drifted* down the river.|ただよ,ひょうりゅう|空のボートが川を漂っていった。|
droop|(力なく)垂れ下がる、しおれる|The flowers *drooped* in the heat.|ちから,た,さ|花は暑さでしおれた。|
dump|(ごみなど)を投げ捨てる|Someone *dumped* old tires by the road.|な,す|だれかが道端に古いタイヤを捨てた。|
duplicate|~を複製する|It is illegal to *duplicate* this DVD.|ふくせい|このDVDを複製することは違法だ。|
ease|(苦痛など)を和らげる、軽くする|This cream will *ease* the pain.|くつう,やわ,かる|このクリームが痛みを和らげてくれる。|
eject|~を追い出す、取り出す|Press this button to *eject* the disc.|お,だ,と,だ|ディスクを取り出すにはこのボタンを押しなさい。|
elevate|~を高める、上げる|*Elevate* your injured leg on a pillow.|たか,あ|けがをした脚を枕に乗せて高くしなさい。|
eliminate|~を取り除く、除去する|We must *eliminate* unnecessary costs.|と,のぞ,じょきょ|私たちは不要な費用をなくさなければならない。|
embark|(事業などに)乗り出す、乗船する|He *embarked* on a new career as a writer.|じぎょう,の,だ,じょうせん|彼は作家として新しい仕事に乗り出した。|
emerge|現れる、明らかになる|The moon *emerged* from behind the clouds.|あらわ,あき|月が雲の後ろから現れた。|
emigrate|(他国へ)移住する|His family *emigrated* to Canada in 1990.|たこく,いじゅう|彼の家族は1990年にカナダへ移住した。|
emit|(光・熱など)を放つ、出す|The lamp *emits* a soft light.|ひかり,ねつ,はな,だ|そのランプは柔らかい光を放つ。|
empathize|共感する、感情移入する|I can *empathize* with new students.|きょうかん,かんじょういにゅう|私は新入生の気持ちに共感できる。|
emphasize|~を強調する|The teacher *emphasized* the importance of reading.|きょうちょう|先生は読書の大切さを強調した。|
empower|~に権限を与える、力をつけさせる|Education *empowers* people to change their lives.|けんげん,あた,ちから|教育は人々に人生を変える力を与える。|
emulate|~を見習う、まねようとする|Many young players try to *emulate* their heroes.|みなら|多くの若い選手が憧れの人を見習おうとする。|
enact|(法律)を制定する|Parliament *enacted* a law to protect forests.|ほうりつ,せいてい|議会は森林を守る法律を制定した。|
encase|~を(箱などに)入れる、包む|The old coin was *encased* in plastic.|はこ,い,つつ|その古い硬貨はプラスチックの箱に入れられていた。|
enchant|~をうっとりさせる、魔法をかける|The fairy tale *enchanted* the children.|まほう|そのおとぎ話は子供たちをうっとりさせた。|
enclose|~を同封する、囲む|I have *enclosed* a photo with this letter.|どうふう,かこ|この手紙に写真を同封しました。|
encode|~を暗号化する、符号化する|The computer *encodes* the data to keep it safe.|あんごうか,ふごうか|コンピューターは安全のためにデータを暗号化する。|
encourage|~を励ます、促す|My parents *encouraged* me to study abroad.|はげ,うなが|両親は私に留学するよう勧めた。|
endanger|~を危険にさらす|Smoking *endangers* your health.|きけん|喫煙は健康を危険にさらす。|
endow|~に(才能・資金など)を授ける|She is *endowed* with great musical talent.|さいのう,しきん,さず|彼女はすばらしい音楽の才能に恵まれている。|
engage|従事する、(注意など)を引く|The toy *engaged* the child's attention for hours.|じゅうじ,ちゅうい,ひ|そのおもちゃは何時間もその子の注意を引いた。|
enlarge|~を拡大する、大きくする|I want to *enlarge* this photo.|かくだい,おお|この写真を拡大したい。|
enlist|入隊する、(協力など)を得る|He *enlisted* in the army at eighteen.|にゅうたい,きょうりょく,え|彼は18歳で陸軍に入隊した。|
enrage|~を激怒させる|The unfair decision *enraged* the fans.|げきど|その不公平な判定はファンを激怒させた。|
enrich|~を豊かにする|Reading can *enrich* your life.|ゆた|読書は人生を豊かにしてくれる。|
enroll|入学する、登録する|She *enrolled* in a cooking class.|にゅうがく,とうろく|彼女は料理教室に登録した。|
ensue|(結果として)続いて起こる|An argument *ensued* after the accident.|けっか,つづ,お|事故の後、口論が起こった。|
ensure|~を確実にする|Please *ensure* that all the windows are closed.|かくじつ|必ずすべての窓を閉めてください。|
entangle|~をもつれさせる、巻き込む|The bird was *entangled* in a fishing net.|ま,こ|その鳥は漁網に絡まっていた。|
entice|~を誘惑する、誘い込む|The smell of bread *enticed* us into the bakery.|ゆうわく,さそ,こ|パンのにおいに誘われて、私たちはパン屋に入った。|
entitle|~に権利を与える、題をつける|This ticket *entitles* you to a free drink.|けんり,あた,だい|この券で飲み物が1杯無料になります。|
entrust|(責任など)を委ねる、任せる|She *entrusted* her keys to a neighbor.|せきにん,ゆだ,まか|彼女は隣の人に鍵を預けた。|
envelop|~を(すっかり)包む、覆う|Thick fog *enveloped* the town.|つつ,おお|濃い霧が町をすっかり包んだ。|
envision|(将来など)を心に描く、想像する|He *envisions* a world without war.|しょうらい,こころ,えが,そうぞう|彼は戦争のない世界を心に描いている。|
eradicate|~を根絶する|Doctors hope to *eradicate* the disease.|こんぜつ|医師たちはその病気を根絶したいと思っている。|
erect|~を建てる、直立させる|The city *erected* a statue in the park.|た,ちょくりつ|市は公園に像を建てた。|
erupt|噴火する、(暴動などが)勃発する|The volcano *erupted* last night.|ふんか,ぼうどう,ぼっぱつ|その火山は昨夜噴火した。|
escort|~を護衛する、送り届ける|A guard *escorted* the visitors to the gate.|ごえい,おく,とど|警備員が来訪者を門まで送った。|
estimate|~を見積もる|Experts *estimate* that repairs will take a month.|みつ|専門家は修理に1か月かかると見積もっている。|
evade|~を(巧みに)逃れる、回避する|The fox *evaded* the hunters.|たく,のが,かいひ|そのキツネは猟師たちからうまく逃れた。|
evaluate|~を評価する|Teachers *evaluate* the students twice a year.|ひょうか|先生たちは年に2回、生徒を評価する。|
evaporate|蒸発する|The water *evaporated* in the sun.|じょうはつ|水は日光で蒸発した。|
evolve|進化する、発展する|Birds *evolved* from dinosaurs.|しんか,はってん|鳥は恐竜から進化した。|
excavate|~を発掘する、掘る|The team is *excavating* an ancient tomb.|はっくつ,ほ|その調査隊は古代の墓を発掘している。|
exceed|(限度など)を超える、上回る|Do not *exceed* the speed limit.|げんど,こ,うわまわ|制限速度を超えてはいけない。|
excel|(~に)秀でている|She *excels* in math and science.|ひい|彼女は数学と理科に秀でている。|
exclaim|(驚いて)叫ぶ|"What a view!" she *exclaimed*.|おどろ,さけ|「なんてすばらしい景色」と彼女は叫んだ。|
exclude|~を除外する、締め出す|No one should be *excluded* from the game.|じょがい,し,だ|だれもゲームから仲間外れにされるべきではない。|
execute|~を実行する、処刑する|The team *executed* the plan perfectly.|じっこう,しょけい|そのチームは計画を完璧に実行した。|
exert|(力など)を行使する、発揮する|He *exerted* all his strength to open the door.|ちから,こうし,はっき|彼はドアを開けるために全力を出した。|
exhale|(息)を吐き出す|Breathe in deeply, then *exhale* slowly.|いき,は,だ|深く息を吸って、それからゆっくり吐き出しなさい。|
exhaust|~を使い果たす、疲れ果てさせる|The long walk *exhausted* the children.|つか,は,つか,は|長く歩いて子供たちは疲れ果てた。|
exist|存在する|Do you believe that ghosts *exist*?|そんざい|幽霊が存在すると思いますか。|
expend|(時間・金など)を費やす|Don't *expend* all your energy in the first half.|じかん,きん,つい|前半で力を全部使ってはいけない。|
expire|(期限が)切れる、満期になる|My passport *expires* next month.|きげん,き,まんき|私のパスポートは来月、期限が切れる。|
explode|爆発する|The fireworks *exploded* over the river.|ばくはつ|花火が川の上で爆発した。|
expose|~をさらす、暴露する|Do not *expose* your skin to strong sunlight.|ばくろ|肌を強い日光にさらしてはいけない。|
extend|~を延長する、広げる|The library *extended* its opening hours.|えんちょう,ひろ|その図書館は開館時間を延長した。|
exterminate|(害虫など)を駆除する、絶滅させる|They called a company to *exterminate* the ants.|がいちゅう,くじょ,ぜつめつ|彼らはアリを駆除してもらうために業者を呼んだ。|
extinguish|(火など)を消す|The firefighters *extinguished* the fire quickly.|ひ,け|消防士たちはすぐに火を消した。|
extract|~を抽出する、引き抜く|This machine *extracts* juice from oranges.|ちゅうしゅつ,ひ,ぬ|この機械はオレンジから果汁をしぼり出す。|
fabricate|(話など)をでっち上げる|He *fabricated* the whole story.|はなし,あ|彼はその話を全部でっち上げた。|
facilitate|~を容易にする、円滑に進める|The new software *facilitates* communication.|ようい,えんかつ,すす|新しいソフトは連絡を円滑にする。|
faint|気絶する|She *fainted* because of the heat.|きぜつ|彼女は暑さのせいで気絶した。|
falsify|(書類など)を改ざんする|He was fired for *falsifying* the report.|しょるい,かい|彼は報告書を改ざんして解雇された。|
familiarize|~に慣れさせる、習熟させる|*Familiarize* yourself with the rules first.|な,しゅうじゅく|まず規則をよく覚えなさい。|
fascinate|~を魅了する|Stars have always *fascinated* me.|みりょう|星はずっと私を魅了してきた。|
flare|ぱっと燃え上がる|The match *flared* in the dark.|も,あ|暗闇でマッチがぱっと燃え上がった。|
flatter|~にお世辞を言う|He *flattered* his boss to get a promotion.|せじ,い|彼は昇進するために上司にお世辞を言った。|
foil|(計画など)をくじく、失敗させる|The alarm *foiled* the robbery.|けいかく,しっぱい|警報が強盗を失敗に終わらせた。|
forbid|~を禁じる|My parents *forbid* me to go out at night.|きん|両親は私が夜に外出するのを禁じている。|
foresee|~を予見する、見越す|No one could *foresee* the accident.|よけん,みこ|だれもその事故を予見できなかった。|
foretell|~を予言する|The old woman claimed to *foretell* the future.|よげん|その老女は未来を予言できると言った。|
formalize|~を正式なものにする|The two companies *formalized* their agreement.|せいしき|両社は合意を正式なものにした。|
formulate|(計画など)を練り上げる、公式化する|The team *formulated* a plan to reduce waste.|けいかく,ね,あ,こうしきか|そのチームはごみを減らす計画を練り上げた。|
forsake|(友人など)を見捨てる、見放す|He would never *forsake* a friend in trouble.|ゆうじん,みす,みはな|彼は困っている友人を決して見捨てないだろう。|
foster|~を育成する、(里子として)育てる|Sports can *foster* team spirit.|いくせい,さとこ,そだ|スポーツは団結の精神を育てることができる。|
frighten|~を怖がらせる|The thunder *frightened* the puppy.|こわ|雷がその子犬を怖がらせた。|
frustrate|~を欲求不満にさせる、挫折させる|The slow computer *frustrated* him.|よっきゅうふまん,ざせつ|遅いコンピューターが彼をいらいらさせた。|
fumigate|~をいぶして消毒する、燻蒸する|The house was *fumigated* to kill the insects.|しょうどく,くんじょう|虫を殺すためにその家は燻蒸された。|
furnish|(部屋など)に家具を備えつける|They *furnished* the room with a bed and a desk.|へや,かぐ,そな|彼らはその部屋にベッドと机を備えつけた。|
fuse|(溶けて)融合する、~を融合させる|The two metals *fused* in the heat.|と,ゆうごう,ゆうごう|その二つの金属は熱で融合した。|
gargle|うがいをする|*Gargle* with warm water when you get home.||家に帰ったらぬるま湯でうがいをしなさい。|
gauge|~を測定する、判断する|It is hard to *gauge* how he feels.|そくてい,はんだん|彼がどう感じているかを判断するのは難しい。|
generalize|~を一般化する|You cannot *generalize* from one example.|いっぱんか|一つの例から一般化することはできない。|
generate|~を生み出す、発生させる|The dam *generates* electricity for the city.|う,だ,はっせい|そのダムは市のために電気を生み出す。|
germinate|(種が)発芽する|The seeds will *germinate* in a week.|たね,はつが|その種は1週間で発芽するだろう。|
glare|にらみつける|She *glared* at the noisy boys.||彼女は騒がしい少年たちをにらみつけた。|
glorify|~を美化する、賛美する|The film *glorifies* war.|びか,さんび|その映画は戦争を美化している。|
grab|~をひっつかむ|He *grabbed* his coat and ran out.||彼はコートをひっつかんで走って出た。|
graduate|(~を)卒業する|She *graduated* from college last spring.|そつぎょう|彼女はこの前の春に大学を卒業した。|
grant|(許可など)を与える、認める|The school *granted* him permission to leave early.|きょか,あた,みと|学校は彼に早退する許可を与えた。|
grasp|~をしっかりつかむ、理解する|He did not *grasp* the meaning of the question.|りかい|彼は質問の意味を理解しなかった。|
gravitate|(~に)引き寄せられる|Young people *gravitate* toward big cities.|ひ,よ|若者は大都市に引き寄せられる。|
graze|(家畜が)草を食べる|Cows were *grazing* in the field.|かちく,くさ,た|牛が野原で草を食べていた。|
grieve|深く悲しむ|The family is still *grieving* for their dog.|ふか,かな|その家族は今も飼い犬の死を悲しんでいる。|
grind|(穀物・豆など)をひく、すりつぶす|He *grinds* fresh coffee beans every morning.|こくもつ,まめ|彼は毎朝、新鮮なコーヒー豆をひく。|
grip|~をしっかり握る|She *gripped* the rope with both hands.|にぎ|彼女は両手でロープをしっかり握った。|
growl|(犬などが)うなる|The dog *growled* at the stranger.|いぬ|その犬は見知らぬ人にうなった。|
grumble|ぶつぶつ不平を言う|He *grumbled* about the cold food.|ふへい,い|彼は冷めた料理にぶつぶつ不平を言った。|
guarantee|~を保証する|I cannot *guarantee* that it will be sunny.|ほしょう|晴れるとは保証できない。|
gulp|~をごくごく飲む、飲み込む|He *gulped* down a glass of water.|の,の,こ|彼はコップ1杯の水をごくごく飲んだ。|
gush|(液体が)勢いよく流れ出る|Water *gushed* from the broken pipe.|えきたい,いきお,なが,で|壊れた管から水が勢いよく流れ出た。|
harass|~を(繰り返し)悩ませる、嫌がらせをする|The reporters *harassed* the singer with questions.|く,かえ,なや,いや|記者たちは質問攻めでその歌手を悩ませた。|
hatch|(卵が)かえる、ふ化する|The eggs will *hatch* in a few days.|たまご,か|その卵は数日でかえるだろう。|
haunt|(幽霊が)~に出る、(考えなどが)つきまとう|People say a ghost *haunts* this castle.|ゆうれい,で,かんが|この城には幽霊が出ると言われている。|
heed|(忠告など)に注意を払う|He did not *heed* my advice.|ちゅうこく,ちゅうい,はら|彼は私の忠告に注意を払わなかった。|
herald|~の到来を告げる|Cherry blossoms *herald* the arrival of spring.|とうらい,つ|桜の花は春の到来を告げる。|
hesitate|ためらう|Don't *hesitate* to ask questions.||ためらわずに質問してください。|
hibernate|冬眠する|Bears *hibernate* during the winter.|とうみん|クマは冬の間、冬眠する。|
highlight|~を目立たせる、強調する|The report *highlights* the need for more doctors.|めだ,きょうちょう|その報告書は医師を増やす必要性を強調している。|
horrify|~をぞっとさせる|The news *horrified* the whole town.||その知らせは町全体をぞっとさせた。|
hover|空中に停止する、うろつく|A helicopter *hovered* over the stadium.|くうちゅう,ていし|ヘリコプターが競技場の上空で停止していた。|
humiliate|~に恥をかかせる|He *humiliated* his brother in front of everyone.|はじ|彼はみんなの前で弟に恥をかかせた。|
identify|~を特定する、(身元)を確認する|Can you *identify* this bird?|とくてい,みもと,かくにん|この鳥が何かわかりますか。|
ignite|~に火をつける、発火する|A single spark can *ignite* dry grass.|ひ,はっか|たった一つの火花が枯れ草に火をつけることがある。|
illustrate|~を(例を挙げて)説明する、挿絵を入れる|The teacher *illustrated* the point with a story.|れい,あ,せつめい,さしえ,い|先生は物語を例に挙げてその点を説明した。|
immerse|~を没頭させる、浸す|She *immersed* herself in her new book.|ぼっとう,ひた|彼女は新しい本に没頭した。|
immigrate|(他国から)移住する|His grandparents *immigrated* to the United States.|たこく,いじゅう|彼の祖父母はアメリカに移住してきた。|
immunize|~に免疫を与える、予防接種をする|All babies are *immunized* against measles.|めんえき,あた,よぼうせっしゅ|赤ん坊は全員、はしかの予防接種を受ける。|
impair|(能力など)を損なう|Loud noise can *impair* your hearing.|のうりょく,そこ|大きな騒音は聴力を損なうことがある。|
impede|(進行など)を妨げる、遅らせる|Snow *impeded* the rescue work.|しんこう,さまた,おく|雪が救助作業を妨げた。|
implement|(計画など)を実行する、実施する|The school will *implement* the new rules in April.|けいかく,じっこう,じっし|学校は4月に新しい規則を実施する。|
imply|~をほのめかす、暗に意味する|Are you *implying* that I am lazy?|あん,いみ|私が怠け者だと言いたいのですか。|
impress|~に感銘を与える|Her speech *impressed* the judges.|かんめい,あた|彼女のスピーチは審査員に感銘を与えた。|
imprison|~を投獄する|The king *imprisoned* his enemies.|とうごく|王は敵を牢屋に入れた。|
improvise|即興で行う、間に合わせに作る|The actor forgot his lines and had to *improvise*.|そっきょう,おこな,ま,あ,つく|その俳優はせりふを忘れ、即興で演じるしかなかった。|
include|~を含む|The price *includes* breakfast.|ふく|その料金には朝食が含まれている。|
incorporate|~を組み込む、取り入れる|We *incorporated* your ideas into the plan.|く,こ,と,い|私たちはあなたの案を計画に取り入れた。|
increase|増える、~を増やす|The population of the city is *increasing*.|ふ,ふ|その都市の人口は増えている。|
incriminate|~に罪を負わせる、有罪に見せる|The letter *incriminated* two of the officers.|つみ,お,ゆうざい,み|その手紙で二人の役人の罪が疑われた。|
indicate|~を指し示す、示唆する|The sign *indicates* the way to the exit.|さ,しめ,しさ|その標識は出口への道を示している。|
induce|~を誘発する、説得して~させる|This medicine may *induce* sleep.|ゆうはつ,せっとく|この薬は眠気を誘うことがある。|
indulge|(快楽などに)ふける、~を甘やかす|She *indulged* in a piece of chocolate cake.|かいらく,あま|彼女はチョコレートケーキを一切れ楽しんだ。|
industrialize|~を工業化する|The country *industrialized* rapidly after the war.|こうぎょうか|その国は戦後、急速に工業化した。|
infect|~に感染させる|The virus *infected* hundreds of people.|かんせん|そのウイルスは数百人に感染した。|
inflate|~をふくらませる|He *inflated* the tires of his bicycle.||彼は自転車のタイヤに空気を入れた。|
inflict|(苦痛・損害など)を与える、負わせる|The storm *inflicted* heavy damage on the village.|くつう,そんがい,あた,お|嵐はその村に大きな被害を与えた。|
inform|~に知らせる|Please *inform* us of any changes.|し|変更があれば私たちに知らせてください。|
infuriate|~を激怒させる、憤慨させる|His rude reply *infuriated* her.|げきど,ふんがい|彼の失礼な返事は彼女を激怒させた。|
ingest|(食物・薬など)を摂取する|The dog became ill after *ingesting* the plant.|しょくもつ,くすり,せっしゅ|その犬はその植物を食べて具合が悪くなった。|
inhabit|~に住む、生息する|Many rare birds *inhabit* the island.|す,せいそく|多くの珍しい鳥がその島に生息している。|
inhale|(空気など)を吸い込む|She *inhaled* the fresh mountain air.|くうき,す,こ|彼女は新鮮な山の空気を吸い込んだ。|
inhibit|~を抑制する、妨げる|Cold weather *inhibits* the growth of plants.|よくせい,さまた|寒い天候は植物の成長を妨げる。|
initiate|(計画など)を始める、着手する|The mayor *initiated* a program to help the elderly.|けいかく,はじ,ちゃくしゅ|市長は高齢者を助ける計画を始めた。|
inject|~を注射する、注入する|The nurse *injected* the medicine into his arm.|ちゅうしゃ,ちゅうにゅう|看護師は彼の腕に薬を注射した。|
injure|~にけがをさせる、傷つける|Three people were *injured* in the accident.|きず|その事故で3人がけがをした。|
innovate|革新する、新しいものを取り入れる|Companies must *innovate* to survive.|かくしん,あたら,と,い|企業は生き残るために革新しなければならない。|
inquire|(~を)尋ねる、問い合わせる|She *inquired* about the price of the room.|たず,と,あ|彼女は部屋の料金について尋ねた。|
inspire|~を奮い立たせる、着想を与える|The coach's words *inspired* the team.|ふる,た,ちゃくそう,あた|監督の言葉はチームを奮い立たせた。|
instigate|~を扇動する、引き起こす|He was accused of *instigating* the riot.|せんどう,ひ,お|彼は暴動を扇動したとして訴えられた。|
instill|(思想など)を徐々に教え込む|Her parents *instilled* a love of books in her.|しそう,じょじょ,おし,こ|両親は彼女に本への愛情を教え込んだ。|
insult|~を侮辱する|I did not mean to *insult* you.|ぶじょく|あなたを侮辱するつもりはなかった。|
insure|~に保険をかける|They *insured* the house against fire.|ほけん|彼らは家に火災保険をかけた。|
integrate|~を統合する、融合させる|The course *integrates* reading and writing.|とうごう,ゆうごう|その講座は読むことと書くことを統合している。|
intensify|激しくなる、~を強化する|The storm *intensified* during the night.|はげ,きょうか|嵐は夜の間に激しくなった。|
interact|交流する、互いに影響し合う|The children *interacted* well with each other.|こうりゅう,たが,えいきょう,あ|子供たちは互いにうまく交流した。|
interfere|干渉する、邪魔をする|Don't *interfere* in other people's business.|かんしょう,じゃま|他人のことに干渉してはいけない。|
interrupt|~の話を遮る、中断する|It is rude to *interrupt* someone who is speaking.|はなし,さえぎ,ちゅうだん|話している人の話を遮るのは失礼だ。|
intersect|交差する、交わる|The two streets *intersect* near the bank.|こうさ,まじ|その二つの通りは銀行の近くで交差する。|
intervene|介入する、仲裁する|A teacher *intervened* to stop the fight.|かいにゅう,ちゅうさい|けんかを止めるために先生が間に入った。|
intimidate|~を脅す、怖がらせる|The big dog *intimidated* the children.|おど,こわ|その大きな犬は子供たちを怖がらせた。|
intrude|(人のことに)立ち入る、侵入する|I am sorry to *intrude* on your meeting.|ひと,た,い,しんにゅう|会議中にお邪魔してすみません。|
invade|~を侵略する、侵害する|The army *invaded* the neighboring country.|しんりゃく,しんがい|その軍隊は隣の国を侵略した。|
invent|~を発明する|Who *invented* the telephone?|はつめい|電話を発明したのはだれですか。|
invest|(~を)投資する|He *invested* his savings in a small company.|とうし|彼は貯金を小さな会社に投資した。|
investigate|~を調査する、捜査する|The police are *investigating* the cause of the fire.|ちょうさ,そうさ|警察は火事の原因を調べている。|
irrigate|(土地)に水を引く、かんがいする|Farmers *irrigate* the land with river water.|とち,みず,ひ|農家は川の水を土地に引いている。|
irritate|~をいら立たせる、ひりひりさせる|The smoke *irritated* my eyes.|だ|煙で目がひりひりした。|
isolate|~を孤立させる、隔離する|The heavy snow *isolated* the village.|こりつ,かくり|大雪がその村を孤立させた。|
judge|~を判断する、裁く|Don't *judge* people by their clothes.|はんだん,さば|服装で人を判断してはいけない。|
justify|~を正当化する|Nothing can *justify* such cruelty.|せいとうか|そのような残酷さを正当化できるものはない。|
kidnap|~を誘拐する|The gang planned to *kidnap* the rich man.|ゆうかい|その一味は金持ちの男性を誘拐する計画を立てた。|
lament|~を嘆き悲しむ|The poet *lamented* the loss of his youth.|なげ,かな|その詩人は若さを失ったことを嘆いた。|
launch|(事業など)を始める、打ち上げる|The company will *launch* a new product in May.|じぎょう,はじ,う,あ|その会社は5月に新製品を発売する。|
leak|漏れる、~を漏らす|Water is *leaking* from the roof.|も,も|屋根から水が漏れている。|
lean|寄りかかる、傾く|He *leaned* against the wall.|よ,かたむ|彼は壁に寄りかかった。|
legislate|法律を制定する|The government plans to *legislate* against spam email.|ほうりつ,せいてい|政府は迷惑メールを禁じる法律を作る計画だ。|
lessen|~を少なくする、減る|Exercise can *lessen* the risk of illness.|すく,へ|運動は病気の危険を減らすことができる。|
liberate|~を解放する、自由にする|The army *liberated* the city.|かいほう,じゆう|その軍隊は都市を解放した。|
limit|~を制限する|*Limit* your speech to five minutes.|せいげん|スピーチは5分以内にしてください。|
litter|(公共の場)をごみで散らかす|Do not *litter* in the park.|こうきょう,ば,ち|公園をごみで散らかしてはいけない。|
loathe|~をひどく嫌う|She *loathes* getting up early.|きら|彼女は早起きがひどく嫌いだ。|
lobby|(議員に)働きかける、陳情運動をする|The group *lobbied* for stronger safety laws.|ぎいん,はたら,ちんじょううんどう|その団体はより厳しい安全法を求めて働きかけた。|
lower|~を下げる、低くする|The store *lowered* its prices.|さ,ひく|その店は値段を下げた。|
lure|~を誘い出す、おびき寄せる|The bright flowers *lure* insects.|さそ,だ,よ|鮮やかな花は虫をおびき寄せる。|
magnify|~を(レンズなどで)拡大する|This lens *magnifies* objects ten times.|かくだい|このレンズは物を10倍に拡大する。|
maintain|~を維持する、主張する|It is hard to *maintain* a healthy weight.|いじ,しゅちょう|健康的な体重を維持するのは難しい。|
manufacture|~を製造する|The factory *manufactures* car parts.|せいぞう|その工場は車の部品を製造している。|
mediate|(争いなど)を調停する、仲裁する|A neutral country *mediated* between the two sides.|あらそ,ちょうてい,ちゅうさい|中立国が両者の間を仲裁した。|
meditate|瞑想する、深く考える|He *meditates* for ten minutes every morning.|めいそう,ふか,かんが|彼は毎朝10分間、瞑想する。|
mention|~に言及する、話に出す|She didn't *mention* her new job.|げんきゅう,はなし,だ|彼女は新しい仕事について話に出さなかった。|
merge|合併する、融合する|The two banks *merged* last year.|がっぺい,ゆうごう|その二つの銀行は昨年合併した。|
migrate|移住する、(鳥などが)渡る|These birds *migrate* south in the fall.|いじゅう,とり,わた|この鳥たちは秋に南へ渡る。|
mingle|混ざる、(人と)交わる|The host *mingled* with the guests.|ま,ひと,まじ|主催者は客たちと交わった。|
minimize|~を最小限にする|Wash your hands to *minimize* the risk of infection.|さいしょうげん|感染の危険を最小限にするために手を洗いなさい。|
mislead|~を誤解させる、欺く|The ad *misled* people about the price.|ごかい,あざむ|その広告は値段について人々を誤解させた。|
mobilize|(軍隊・人など)を動員する|The government *mobilized* the army to help flood victims.|ぐんたい,ひと,どういん|政府は洪水の被災者を助けるために軍隊を動員した。|
mock|~をあざける、ばかにする|It is unkind to *mock* his accent.||彼のなまりをばかにするのは思いやりがない。|
modernize|~を近代化する|The factory was *modernized* with new machines.|きんだいか|その工場は新しい機械で近代化された。|
modify|~を(部分的に)修正する、変更する|We *modified* the recipe to use less sugar.|ぶぶんてき,しゅうせい,へんこう|私たちは砂糖を減らすようにレシピを少し変えた。|
moisten|~を湿らせる、ぬらす|*Moisten* the cloth with warm water.|しめ|布をぬるま湯で湿らせなさい。|
monitor|~を監視する、観察する|Nurses *monitor* the patient's heart rate.|かんし,かんさつ|看護師は患者の心拍数を監視している。|
monopolize|~を独占する|One company *monopolizes* the market.|どくせん|一つの会社がその市場を独占している。|
motivate|~にやる気を起こさせる、動機を与える|Good teachers *motivate* their students.|き,お,どうき,あた|よい先生は生徒にやる気を起こさせる。|
muddle|~をごちゃ混ぜにする、混乱させる|The instructions only *muddled* me.|ま,こんらん|その説明書は私を混乱させただけだった。|
multiply|(数)を掛ける、増える|*Multiply* six by seven.|かず,か,ふ|6に7を掛けなさい。|
mumble|もぐもぐ言う、つぶやく|He *mumbled* something in his sleep.|い|彼は寝言で何かをつぶやいた。|
mutter|(不平などを)つぶやく、ぶつぶつ言う|She *muttered* about the long line.|ふへい,い|彼女は長い列にぶつぶつ言った。|
nationalize|~を国営化する、国有化する|The government *nationalized* the railways.|こくえいか,こくゆうか|政府は鉄道を国営化した。|
nauseate|~に吐き気を催させる|The smell of the garbage *nauseated* him.|は,け,もよお|ごみのにおいで彼は吐き気を催した。|
navigate|航行する、道案内をする|Sailors once *navigated* by the stars.|こうこう,みちあんない|船乗りはかつて星を頼りに航海した。|
negotiate|交渉する|The workers *negotiated* for better pay.|こうしょう|労働者たちは賃上げを求めて交渉した。|
nominate|~を(候補者に)指名する、推薦する|She was *nominated* for an award.|こうほしゃ,しめい,すいせん|彼女は賞の候補に指名された。|
note|~に注意する、書き留める|Please *note* that the museum is closed on Mondays.|ちゅうい,か,と|博物館は月曜日が休館ですのでご注意ください。|
notify|~に(正式に)通知する|*Notify* the police if you see anything strange.|せいしき,つうち|何か変わったものを見たら警察に知らせなさい。|
nourish|~に栄養を与える、養う|Good soil *nourishes* the plants.|えいよう,あた,やしな|よい土は植物に栄養を与える。|
nurture|~を養育する、育む|Parents *nurture* their children with love.|よういく,はぐく|親は愛情を持って子供を育てる。|
obey|~に従う、服従する|Soldiers must *obey* orders.|したが,ふくじゅう|兵士は命令に従わなければならない。|
obligate|~に義務を負わせる|The contract *obligates* him to finish by June.|ぎむ,お|その契約により、彼は6月までに終える義務がある。|
observe|~を観察する、(規則など)を守る|We *observed* the stars through a telescope.|かんさつ,きそく,まも|私たちは望遠鏡で星を観察した。|
obtain|~を手に入れる、獲得する|You need to *obtain* a permit to fish here.|て,い,かくとく|ここで釣りをするには許可証を手に入れる必要がある。|
occupy|(場所)を占める、占領する|The bed *occupies* half the room.|ばしょ,し,せんりょう|そのベッドは部屋の半分を占めている。|
occur|(出来事が)起こる、生じる|The accident *occurred* early this morning.|できごと,お,しょう|その事故は今朝早く起こった。|
offend|~の気分を害する、怒らせる|His joke *offended* some of the guests.|きぶん,がい,おこ|彼の冗談は一部の客の気分を害した。|
offset|~を相殺する、埋め合わせる|Higher sales *offset* the rise in costs.|そうさい,う,あ|売り上げの増加が費用の上昇を埋め合わせた。|
omit|~を省略する、除外する|You *omitted* a word in this sentence.|しょうりゃく,じょがい|あなたはこの文で単語を一つ抜かしている。|
oppose|~に反対する|Many residents *oppose* the new airport.|はんたい|多くの住民が新しい空港に反対している。|
oppress|~を虐げる、抑圧する|The cruel king *oppressed* his people.|しいた,よくあつ|残酷な王は国民を虐げた。|
opt|(~を)選ぶ、選択する|She *opted* to stay home.|えら,せんたく|彼女は家にいることを選んだ。|
originate|始まる、起こる|The game *originated* in China.|はじ,お|そのゲームは中国で始まった。|
outlive|~より長生きする|She *outlived* her husband by ten years.|ながい|彼女は夫より10年長生きした。|
outpace|~を(速度などで)追い越す、しのぐ|Demand is *outpacing* supply.|そくど,お,こ|需要が供給を上回っている。|
outrun|~より速く走る、上回る|A cheetah can easily *outrun* a human.|はや,はし,うわまわ|チーターは人間よりずっと速く走れる。|
outsmart|~を出し抜く、知恵で勝つ|The mouse *outsmarted* the cat.|だ,ぬ,ちえ,か|ネズミは猫を出し抜いた。|
outsource|(業務)を外部に委託する|The company *outsources* its cleaning work.|ぎょうむ,がいぶ,いたく|その会社は清掃の仕事を外部に委託している。|
outweigh|~より重要である、~に勝る|The benefits *outweigh* the risks.|じゅうよう,まさ|利点のほうが危険より大きい。|
overcome|~を克服する、打ち勝つ|She *overcame* her fear of water.|こくふく,う,か|彼女は水への恐怖を克服した。|
overestimate|~を過大評価する|Don't *overestimate* your own strength.|かだいひょうか|自分の力を過大評価してはいけない。|
overhaul|~を総点検する、徹底的に見直す|The school *overhauled* its computer system.|そうてんけん,てっていてき,みなお|その学校はコンピューターシステムを全面的に見直した。|
overlap|重なり合う、重複する|My vacation *overlaps* with hers.|かさ,あ,ちょうふく|私の休暇は彼女の休暇と重なっている。|
overload|~に荷を積みすぎる、負担をかけすぎる|Don't *overload* the washing machine.|に,つ,ふたん|洗濯機に詰め込みすぎてはいけない。|
overlook|~を見落とす、大目に見る|He *overlooked* a small mistake in the report.|みお,おおめ,み|彼は報告書の小さな間違いを見落とした。|
overplay|~を大げさに扱う|The media *overplayed* the story.|おお,あつか|マスコミはその話を大げさに扱った。|
overpower|~を(力で)打ち負かす、圧倒する|Two guards *overpowered* the thief.|ちから,う,ま,あっとう|二人の警備員が泥棒を取り押さえた。|
overrate|~を高く評価しすぎる|I think that movie is *overrated*.|たか,ひょうか|あの映画は高く評価されすぎだと思う。|
oversee|(仕事・人)を監督する|She *oversees* a team of ten workers.|しごと,ひと,かんとく|彼女は10人の作業員を監督している。|
overstate|~を大げさに言う、誇張する|He *overstated* the size of the problem.|おお,い,こちょう|彼は問題の大きさを誇張した。|
overtake|~を追い抜く、追いつく|A red car *overtook* us on the highway.|お,ぬ,お|幹線道路で赤い車が私たちを追い抜いた。|
overthrow|(政府など)を打倒する、転覆させる|The people *overthrew* the cruel ruler.|せいふ,だとう,てんぷく|人々は残酷な支配者を倒した。|
paralyze|~を麻痺させる|The snowstorm *paralyzed* the city.|まひ|吹雪が都市の機能を麻痺させた。|
paraphrase|~を言い換える|*Paraphrase* the sentence in your own words.|い,か|その文を自分の言葉で言い換えなさい。|
participate|(~に)参加する|Everyone *participated* in the discussion.|さんか|全員が話し合いに参加した。|
perceive|~に気づく、~を知覚する|I *perceived* a slight change in her voice.|き,ちかく|私は彼女の声のわずかな変化に気づいた。|
perch|(鳥が枝などに)とまる|A small bird *perched* on the branch.|とり,えだ|小さな鳥が枝にとまった。|
perish|(災害などで)死ぬ、滅びる|Many sailors *perished* in the storm.|さいがい,し,ほろ|多くの船乗りが嵐で命を落とした。|
permit|~を許可する|Smoking is not *permitted* here.|きょか|ここでは喫煙は許可されていません。|
perspire|汗をかく|He began to *perspire* in the hot room.|あせ|彼は暑い部屋で汗をかき始めた。|
pierce|~に穴を開ける、突き刺す|The needle *pierced* the thick cloth.|あな,あ,つ,さ|針が厚い布を突き刺した。|
pinch|~をつまむ、つねる|She *pinched* my arm to wake me up.||彼女は私を起こそうと腕をつねった。|
pinpoint|~を正確に示す、突き止める|Doctors *pinpointed* the cause of the illness.|せいかく,しめ,つ,と|医師たちはその病気の原因を突き止めた。|
plead|嘆願する、弁護する|He *pleaded* for more time.|たんがん,べんご|彼はもっと時間が欲しいと嘆願した。|
plot|(悪事)をたくらむ、陰謀を企てる|They were *plotting* against the king.|あくじ,いんぼう,くわだ|彼らは王に対して陰謀を企てていた。|
pluck|(花・羽など)を摘む、むしる|She *plucked* a flower from the garden.|はな,はね,つ|彼女は庭から花を1輪摘んだ。|
poach|~を密猟する|Hunters *poached* elephants for their ivory.|みつりょう|猟師たちは象牙のためにゾウを密猟した。|
pollute|~を汚染する|Factories *polluted* the lake.|おせん|工場がその湖を汚染した。|
populate|~に住む、人を住まわせる|The island is *populated* mainly by birds.|す,ひと,す|その島には主に鳥が住んでいる。|
portray|~を描く、演じる|The book *portrays* him as a hero.|えが,えん|その本は彼を英雄として描いている。|
pose|(問題・危険など)を引き起こす、もたらす|Plastic waste *poses* a threat to sea animals.|もんだい,きけん,ひ,お|プラスチックごみは海の動物に危険をもたらす。|
possess|~を所有する|He *possesses* a rare stamp.|しょゆう|彼は珍しい切手を所有している。|
praise|~をほめる、称賛する|The teacher *praised* her for her hard work.|しょうさん|先生は彼女の頑張りをほめた。|
precede|~に先立つ、先行する|A short speech *preceded* the concert.|さきだ,せんこう|コンサートの前に短いスピーチがあった。|
preclude|~を不可能にする、妨げる|His injury *precluded* him from playing.|ふかのう,さまた|彼はけがのために試合に出られなかった。|
predate|~より前に起こる、先行する|The church *predates* the castle by 100 years.|まえ,お,せんこう|その教会は城より100年古い。|
predict|~を予測する|Nobody can *predict* the future.|よそく|だれも未来を予測することはできない。|
prescribe|(薬)を処方する、規定する|The doctor *prescribed* some pills for my cough.|くすり,しょほう,きてい|医師は私のせきのために錠剤を処方した。|
preserve|~を保存する、保護する|Salt was used to *preserve* meat.|ほぞん,ほご|塩は肉を保存するために使われた。|
presume|~だと推定する、思い込む|I *presume* that you have met before.|すいてい,おも,こ|お二人は以前に会ったことがあると思います。|
pretend|~のふりをする|He *pretended* to be asleep.||彼は眠っているふりをした。|
prevail|普及している、打ち勝つ|This custom still *prevails* in the north.|ふきゅう,う,か|この習慣は北部でまだ広く行われている。|
prevent|~を防ぐ、妨げる|The fence *prevents* the dog from getting out.|ふせ,さまた|その柵は犬が外に出るのを防いでいる。|
prioritize|~を優先する、優先順位をつける|You should *prioritize* your health.|ゆうせん,ゆうせんじゅんい|あなたは健康を優先するべきだ。|
privatize|~を民営化する|The government *privatized* the postal service.|みんえいか|政府は郵便事業を民営化した。|
probe|(~を)徹底的に調べる、探る|Reporters *probed* into his past.|てっていてき,しら,さぐ|記者たちは彼の過去を徹底的に調べた。|
proceed|続行する、進む|Please *proceed* to gate five.|ぞっこう,すす|5番ゲートへお進みください。|
proclaim|~を(公式に)宣言する、公布する|The country *proclaimed* its independence.|こうしき,せんげん,こうふ|その国は独立を宣言した。|
produce|~を生産する、製造する|The farm *produces* fresh milk.|せいさん,せいぞう|その農場は新鮮な牛乳を生産している。|
profess|~だと(偽って)主張する、公言する|He *professed* to know nothing about it.|いつわ,しゅちょう,こうげん|彼はそれについて何も知らないと言い張った。|
project|~を予測する、映し出す|Sales are *projected* to rise next year.|よそく,うつ,だ|来年は売り上げが伸びると予測されている。|
prolong|~を長引かせる、延ばす|The new drug may *prolong* the patient's life.|ながび,の|その新薬は患者の命を延ばすかもしれない。|
promote|~を促進する、昇進させる|She was *promoted* to manager.|そくしん,しょうしん|彼女は部長に昇進した。|
pronounce|~を発音する、宣告する|How do you *pronounce* this word?|はつおん,せんこく|この単語はどう発音しますか。|
propel|~を推進する、前進させる|The boat is *propelled* by a small engine.|すいしん,ぜんしん|そのボートは小さなエンジンで進む。|
prosecute|~を起訴する|The company was *prosecuted* for breaking the law.|きそ|その会社は法律に違反して起訴された。|
prosper|繁栄する、成功する|The town *prospered* because of trade.|はんえい,せいこう|その町は貿易のおかげで栄えた。|
protect|~を守る、保護する|Sunglasses *protect* your eyes from strong light.|まも,ほご|サングラスは強い光から目を守る。|
prove|~を証明する、(~だと)判明する|Can you *prove* that you were at home?|しょうめい,はんめい|家にいたことを証明できますか。|
publicize|~を公表する、宣伝する|They *publicized* the event on social media.|こうひょう,せんでん|彼らはその行事をSNSで宣伝した。|
publish|~を出版する、発表する|Her first novel was *published* last month.|しゅっぱん,はっぴょう|彼女の最初の小説が先月出版された。|
pursue|~を追求する、追跡する|He *pursued* his dream of becoming a singer.|ついきゅう,ついせき|彼は歌手になるという夢を追い求めた。|
qualify|資格を得る、~に資格を与える|She *qualified* as a nurse last year.|しかく,え,しかく,あた|彼女は昨年、看護師の資格を取った。|
question|~に疑問を抱く、質問する|Nobody *questioned* his decision.|ぎもん,いだ,しつもん|だれも彼の決定に疑問を抱かなかった。|
quote|(言葉など)を引用する|The article *quoted* a famous scientist.|ことば,いんよう|その記事は有名な科学者の言葉を引用した。|
raise|~を育てる、上げる|They *raised* three children on the farm.|そだ,あ|彼らは農場で3人の子供を育てた。|
reap|(利益など)を得る、刈り取る|She *reaped* the rewards of her hard work.|りえき,え,か,と|彼女は努力の成果を手にした。|
rebel|反乱を起こす、反抗する|The people *rebelled* against the high taxes.|はんらん,お,はんこう|人々は高い税金に反乱を起こした。|
rebound|(株価などが)回復する、跳ね返る|The company's stock price *rebounded* quickly.|かぶか,かいふく,は,かえ|その会社の株価はすぐに回復した。|
recall|~を思い出す、(欠陥品)を回収する|I cannot *recall* his name.|おも,だ,けっかんひん,かいしゅう|彼の名前を思い出せない。|
recede|(洪水などが)引く、後退する|The flood waters finally *receded*.|こうずい,ひ,こうたい|洪水の水がようやく引いた。|
receive|~を受け取る|I *received* a letter from an old friend.|う,と|私は昔の友人から手紙を受け取った。|
reckon|~だと思う、計算する|I *reckon* it will rain soon.|おも,けいさん|もうすぐ雨が降ると思う。|
recognize|~だとわかる、認める|I *recognized* her voice at once.|みと|私はすぐに彼女の声だとわかった。|
recollect|(努力して)~を思い出す|I tried to *recollect* where I had seen him.|どりょく,おも,だ|彼をどこで見たのか思い出そうとした。|
reconstruct|~を再建する、復元する|The castle was *reconstructed* after the war.|さいけん,ふくげん|その城は戦後に再建された。|
recover|回復する、~を取り戻す|He *recovered* from the flu in a week.|かいふく,と,もど|彼は1週間でインフルエンザから回復した。|
recruit|(新人など)を募集する、採用する|The club is *recruiting* new members.|しんじん,ぼしゅう,さいよう|そのクラブは新しい会員を募集している。|
recur|再発する、繰り返し起こる|The same mistake keeps *recurring*.|さいはつ,く,かえ,お|同じ間違いが繰り返し起こっている。|
redeem|(商品券など)を引き換える、(名誉など)を取り戻す|You can *redeem* this coupon at any store.|しょうひんけん,ひ,か,めいよ,と,もど|このクーポンはどの店でも引き換えられます。|
reduce|~を減らす、縮小する|We must *reduce* the amount of plastic we use.|へ,しゅくしょう|私たちは使うプラスチックの量を減らさなければならない。|
refer|(~に)言及する、参照する|She *referred* to her notes during the speech.|げんきゅう,さんしょう|彼女はスピーチの間、メモを参照した。|
refine|~を精製する、洗練させる|The factory *refines* oil.|せいせい,せんれん|その工場は石油を精製している。|
refuse|~を断る、拒む|He *refused* to answer the question.|ことわ,こば|彼は質問に答えることを拒んだ。|
register|登録する、~を記録する|Students must *register* for classes by Friday.|とうろく,きろく|学生は金曜日までに授業の登録をしなければならない。|
regulate|~を規制する、調整する|This device *regulates* the temperature of the room.|きせい,ちょうせい|この装置は部屋の温度を調整する。|
rehearse|(劇など)の下稽古をする|The actors *rehearsed* the play every day.|げき,したげいこ|俳優たちは毎日、劇の稽古をした。|
reign|君臨する、統治する|The queen *reigned* for over fifty years.|くんりん,とうち|その女王は50年以上君臨した。|
reject|~を拒絶する、却下する|The committee *rejected* his proposal.|きょぜつ,きゃっか|委員会は彼の提案を却下した。|
rejoice|大いに喜ぶ|The whole town *rejoiced* at the victory.|おお,よろこ|町中がその勝利を大いに喜んだ。|
relay|(情報など)を中継する、伝える|Please *relay* this message to the others.|じょうほう,ちゅうけい,つた|この伝言をほかの人に伝えてください。|
release|~を解放する、発売する|They *released* the bird into the wild.|かいほう,はつばい|彼らはその鳥を野生に放した。|
relieve|(苦痛など)を取り除く、安心させる|This tea will *relieve* your sore throat.|くつう,と,のぞ,あんしん|このお茶はのどの痛みを和らげてくれる。|
relocate|移転する、~を移動させる|The company *relocated* to a smaller town.|いてん,いどう|その会社はもっと小さな町に移転した。|
remind|~に思い出させる、気づかせる|This song *reminds* me of my childhood.|おも,だ,き|この歌を聞くと子供時代を思い出す。|
remodel|~を改造する、改築する|They *remodeled* their kitchen last year.|かいぞう,かいちく|彼らは昨年、台所を改装した。|
remove|~を取り除く、撤去する|Please *remove* your shoes at the door.|と,のぞ,てっきょ|入り口で靴を脱いでください。|
renew|~を更新する、再開する|I need to *renew* my library card.|こうしん,さいかい|図書館のカードを更新する必要がある。|
renounce|(権利など)を正式に放棄する|The king *renounced* his throne.|けんり,せいしき,ほうき|王は王位を放棄した。|
renovate|(建物など)を改装する、修復する|The old theater was *renovated* last year.|たてもの,かいそう,しゅうふく|その古い劇場は昨年改装された。|
repeal|(法律)を無効にする、廃止する|Congress voted to *repeal* the law.|ほうりつ,むこう,はいし|議会は投票でその法律の廃止を決めた。|
repel|~を追い払う、はねつける|This spray *repels* mosquitoes.|お,はら|このスプレーは蚊を寄せつけない。|
replenish|~を補充する|The staff *replenished* the shelves with new goods.|ほじゅう|店員たちは棚に新しい商品を補充した。|
replicate|~を複製する、再現する|Other scientists could not *replicate* the results.|ふくせい,さいげん|ほかの科学者たちはその結果を再現できなかった。|
represent|~を代表する、象徴する|She will *represent* our school in the contest.|だいひょう,しょうちょう|彼女はその大会で私たちの学校を代表する。|
reprimand|~を叱責する、懲戒する|The boss *reprimanded* him for being late.|しっせき,ちょうかい|上司は遅刻した彼を厳しく叱った。|
reproduce|~を複製する、繁殖する|Rabbits *reproduce* quickly.|ふくせい,はんしょく|ウサギはすぐに繁殖する。|
require|~を必要とする、要求する|This job *requires* a lot of patience.|ひつよう,ようきゅう|この仕事はとても忍耐力を必要とする。|
resign|(職を)辞任する|The minister *resigned* after the scandal.|しょく,じにん|その大臣はスキャンダルの後、辞任した。|
resist|~に抵抗する、我慢する|I could not *resist* a second piece of cake.|ていこう,がまん|私はケーキのお代わりを我慢できなかった。|
resolve|(問題など)を解決する、決意する|They *resolved* the problem by talking.|もんだい,かいけつ,けつい|彼らは話し合って問題を解決した。|
resort|(手段に)訴える、頼る|We should not *resort* to violence.|しゅだん,うった,たよ|私たちは暴力に訴えるべきではない。|
respect|~を尊敬する、尊重する|I *respect* people who admit their mistakes.|そんけい,そんちょう|私は自分の間違いを認める人を尊敬する。|
restrict|~を制限する、限定する|The city *restricts* parking in this area.|せいげん,げんてい|市はこの地域での駐車を制限している。|
resume|~を再開する|The meeting will *resume* after lunch.|さいかい|会議は昼食後に再開する。|
retrace|(来た道)を引き返す、たどり直す|He *retraced* his steps to find his keys.|き,みち,ひ,かえ,なお|彼は鍵を見つけるために来た道をたどり直した。|
retreat|退却する、撤退する|The soldiers *retreated* into the forest.|たいきゃく,てったい|兵士たちは森の中へ退却した。|
reveal|(秘密など)を明らかにする、暴露する|She never *revealed* the secret.|ひみつ,あき,ばくろ|彼女は決してその秘密を明かさなかった。|
revise|~を改訂する、修正する|The author *revised* the book twice.|かいてい,しゅうせい|著者はその本を2度改訂した。|
revitalize|~を再活性化する、よみがえらせる|The new park helped *revitalize* the town.|さいかっせいか|新しい公園は町を活性化するのに役立った。|
revive|生き返る、~を復活させる|The rain *revived* the dying plants.|い,かえ,ふっかつ|雨が枯れかけた植物を生き返らせた。|
revoke|(免許など)を取り消す、無効にする|The police *revoked* his driver's license.|めんきょ,と,け,むこう|警察は彼の運転免許を取り消した。|
revolve|回転する、(中心の周りを)回る|The earth *revolves* around the sun.|かいてん,ちゅうしん,まわ,まわ|地球は太陽の周りを回っている。|
ridicule|~をあざ笑う、笑いものにする|The other boys *ridiculed* his idea.|わら,わら|ほかの少年たちは彼の考えをあざ笑った。|
ripen|熟する、~を熟させる|Tomatoes *ripen* quickly in the sun.|じゅく,じゅく|トマトは日なたですぐに熟す。|
rise|上がる、昇る|The sun *rises* in the east.|あ,のぼ|太陽は東から昇る。|
roam|(~を)歩き回る、ぶらつく|Deer *roam* freely in the park.|ある,まわ|シカがその公園を自由に歩き回っている。|
rot|腐る、朽ちる|The apples *rotted* on the ground.|くさ,く|リンゴは地面の上で腐った。|
rotate|回転する、交替する|The earth *rotates* once a day.|かいてん,こうたい|地球は一日に1回、回転する。|
row|(ボートを)こぐ|We *rowed* across the lake.||私たちはボートをこいで湖を渡った。|
ruin|~を台無しにする、破滅させる|The rain *ruined* our picnic.|だいな,はめつ|雨が私たちのピクニックを台無しにした。|
sacrifice|~を犠牲にする|He *sacrificed* his weekend to help me.|ぎせい|彼は週末を犠牲にして私を助けてくれた。|
safeguard|~を保護する、守る|New rules will *safeguard* children online.|ほご,まも|新しい規則はインターネット上で子供を保護する。|
salute|(~に)敬礼する|The soldier *saluted* the general.|けいれい|その兵士は将軍に敬礼した。|
sanitize|~を衛生的にする、消毒する|*Sanitize* your hands before you enter.|えいせいてき,しょうどく|入る前に手を消毒してください。|
saturate|~をずぶぬれにする、飽和させる|The heavy rain *saturated* the ground.|ほうわ|大雨で地面がびしょぬれになった。|
scan|~をざっと見る、綿密に調べる|She *scanned* the newspaper for job ads.|み,めんみつ,しら|彼女は求人広告を探して新聞にざっと目を通した。|
scatter|~をまき散らす、散らばる|The wind *scattered* the leaves.|ち,ち|風が木の葉をまき散らした。|
scorn|~を軽蔑する、さげすむ|He *scorned* their offer of help.|けいべつ|彼は彼らの助けの申し出をはねつけた。|
scrap|(計画など)を破棄する、くずにする|The city *scrapped* the plan for a new stadium.|けいかく,はき|市は新しい競技場の計画を取りやめた。|
scrape|~をこすり取る、すりむく|I *scraped* my knee when I fell.|と|私は転んだときにひざをすりむいた。|
scratch|~を引っかく、かく|The cat *scratched* my hand.|ひ|猫が私の手を引っかいた。|
scrub|~をごしごし洗う|He *scrubbed* the floor until it was clean.|あら|彼はきれいになるまで床をごしごし洗った。|
seal|~に封をする、密閉する|She *sealed* the envelope and put a stamp on it.|ふう,みっぺい|彼女は封筒に封をして切手を貼った。|
seize|~を(ぐいと)つかむ、押収する|He *seized* me by the arm.|おうしゅう|彼は私の腕をぐいとつかんだ。|
select|~を選ぶ|*Select* the best answer from the four choices.|えら|四つの選択肢から最もよい答えを選びなさい。|
settle|(問題など)を解決する、定住する|The two sides *settled* the dispute.|もんだい,かいけつ,ていじゅう|両者は争いを解決した。|
shatter|粉々に割れる、~を打ち砕く|The glass fell and *shattered* on the floor.|こなごな,わ,う,くだ|グラスが落ちて床で粉々に割れた。|
shield|~を保護する、かばう|She *shielded* her eyes from the sun.|ほご|彼女は手で日光から目を守った。|
shift|~を移す、変わる|He *shifted* the bag to his other hand.|うつ,か|彼はかばんをもう一方の手に移した。|
shove|~を乱暴に押す、突く|Don't *shove* people on the train.|らんぼう,お,つ|電車の中で人を押してはいけない。|
shred|~を細かく切り刻む、シュレッダーにかける|*Shred* the cabbage for the salad.|こま,き,きざ|サラダ用にキャベツを細かく切りなさい。|
shriek|金切り声を上げる|She *shrieked* when she saw the snake.|かなき,ごえ,あ|彼女はヘビを見て金切り声を上げた。|
shrink|縮む、減少する|My sweater *shrank* in the wash.|ちぢ,げんしょう|私のセーターは洗ったら縮んだ。|
shrug|(肩を)すくめる|He just *shrugged* and said nothing.|かた|彼は肩をすくめただけで何も言わなかった。|
sicken|~の気分を悪くさせる、うんざりさせる|The smell *sickened* me.|きぶん,わる|そのにおいで私は気分が悪くなった。|
signify|~を意味する、示す|A red light *signifies* danger.|いみ,しめ|赤い光は危険を意味する。|
simmer|とろとろ煮える、~を弱火で煮る|Let the soup *simmer* for twenty minutes.|に,よわび,に|スープを20分間、弱火で煮なさい。|
simulate|~を模擬実験する、まねる|The machine *simulates* an earthquake.|もぎじっけん|その機械は地震を模擬的に再現する。|
sizzle|(肉などが)ジュージューいう|The steak *sizzled* in the pan.|にく|ステーキがフライパンでジュージューと音を立てた。|
skim|(~を)ざっと読む、(液体の表面から)すくい取る|I only *skimmed* the book.|よ,えきたい,ひょうめん,と|私はその本をざっと読んだだけだ。|
slam|(ドアなど)をバタンと閉める|She *slammed* the door and left.|し|彼女はドアをバタンと閉めて出ていった。|
smash|~を打ち壊す、激しくぶつかる|The ball *smashed* the window.|う,こわ,はげ|ボールが窓を打ち壊した。|
smuggle|~を密輸する|He was caught *smuggling* gold.|みつゆ|彼は金塊を密輸して捕まった。|
snatch|~をひったくる|The monkey *snatched* the banana from my hand.||サルが私の手からバナナをひったくった。|
sneak|こっそり動く、忍び込む|The boys *sneaked* out of the house at night.|うご,しの,こ|少年たちは夜にこっそり家を抜け出した。|
sneeze|くしゃみをする|Cover your mouth when you *sneeze*.||くしゃみをするときは口を覆いなさい。|
soak|~を(液体に)浸す、ずぶぬれにする|*Soak* the beans in water overnight.|えきたい,ひた|豆を一晩、水に浸しなさい。|
soar|急上昇する、空高く舞い上がる|An eagle *soared* above the mountains.|きゅうじょうしょう,そらたか,ま,あ|ワシが山々の上を高く舞い上がった。|
sob|すすり泣く、泣きじゃくる|The little girl was *sobbing* in the corner.|な,な|小さな女の子が隅ですすり泣いていた。|
solve|(問題など)を解く、解決する|He *solved* the puzzle in five minutes.|もんだい,と,かいけつ|彼は5分でパズルを解いた。|
soothe|(人)をなだめる、(痛みなど)を和らげる|The music *soothed* the baby.|ひと,いた,やわ|その音楽が赤ん坊を落ち着かせた。|
spark|~の火つけ役となる、引き起こす|His comment *sparked* a heated debate.|ひ,やく,ひ,お|彼の発言は激しい議論を引き起こした。|
sparkle|きらきら輝く|The snow *sparkled* in the sunlight.|かがや|雪が日の光にきらきら輝いた。|
speculate|推測する、投機をする|People *speculated* about the cause of the fire.|すいそく,とうき|人々は火事の原因についてあれこれ推測した。|
spoil|~を台無しにする、甘やかす|Don't *spoil* the surprise.|だいな,あま|せっかくの驚きを台無しにしないで。|
sprain|(足首など)をくじく、捻挫する|She *sprained* her ankle while running.|あしくび,ねんざ|彼女は走っていて足首をくじいた。|
sprout|芽を出す、発芽する|The seeds *sprouted* after a few days.|め,だ,はつが|種は数日後に芽を出した。|
stabilize|~を安定させる|The government tried to *stabilize* prices.|あんてい|政府は物価を安定させようとした。|
stack|~を積み重ねる|He *stacked* the chairs in the corner.|つ,かさ|彼はいすを隅に積み重ねた。|
stagger|よろめく、~を動揺させる|The tired runner *staggered* to the finish line.|どうよう|疲れた走者はよろめきながらゴールに着いた。|
startle|~をびっくりさせる|The loud noise *startled* the horse.||大きな音がその馬をびっくりさせた。|
starve|飢える、餓死する|Many animals *starved* during the long winter.|う,がし|長い冬の間に多くの動物が飢え死にした。|
steer|~を操縦する、導く|She *steered* the boat toward the shore.|そうじゅう,みちび|彼女はボートを岸のほうへ操縦した。|
sterilize|~を殺菌する、消毒する|The nurse *sterilized* the needles.|さっきん,しょうどく|看護師は針を殺菌した。|
stimulate|~を刺激する、活気づける|Reading *stimulates* the imagination.|しげき,かっき|読書は想像力を刺激する。|
strand|~を立ち往生させる、座礁させる|The storm *stranded* hundreds of travelers.|た,おうじょう,ざしょう|嵐で数百人の旅行者が足止めされた。|
strangle|~を絞め殺す|Be careful, because the cord could *strangle* a child.|し,ころ|そのひもは子供の首を絞めるおそれがあるので注意しなさい。|
strengthen|~を強化する、強くする|Exercise *strengthens* your muscles.|きょうか,つよ|運動は筋肉を強くする。|
stress|~を強調する、力説する|She *stressed* the need for clean water.|きょうちょう,りきせつ|彼女はきれいな水の必要性を強調した。|
strive|懸命に努力する|We *strive* to give the best service.|けんめい,どりょく|私たちは最高のサービスを提供するよう努力している。|
stroll|ぶらぶら歩く、散歩する|They *strolled* along the beach.|ある,さんぽ|彼らは浜辺をぶらぶら歩いた。|
stumble|つまずく、よろめく|He *stumbled* on a stone and fell.||彼は石につまずいて転んだ。|
submerge|~を水中に沈める、潜水する|The flood *submerged* the fields.|すいちゅう,しず,せんすい|洪水で畑が水中に沈んだ。|
submit|~を提出する、服従する|*Submit* your report by Monday.|ていしゅつ,ふくじゅう|月曜日までに報告書を提出しなさい。|
subscribe|定期購読する、(サービスに)加入する|I *subscribe* to a science magazine.|ていきこうどく,かにゅう|私は科学雑誌を定期購読している。|
subsidize|~に補助金を与える|The city *subsidizes* the bus service.|ほじょきん,あた|市はそのバス事業に補助金を出している。|
subsist|(わずかな食料などで)生きていく、存続する|They *subsisted* on bread and water.|しょくりょう,い,そんぞく|彼らはパンと水で生き延びた。|
substitute|~を代わりに用いる、代理をする|You can *substitute* honey for sugar.|か,もち,だいり|砂糖の代わりにはちみつを使ってもよい。|
subtract|(数)を引く、減じる|*Subtract* four from ten.|かず,ひ,げん|10から4を引きなさい。|
succeed|成功する、(~の)後を継ぐ|She *succeeded* in finding a new job.|せいこう,あと,つ|彼女は新しい仕事を見つけることに成功した。|
sue|~を訴える、告訴する|He *sued* the company for damages.|うった,こくそ|彼は損害賠償を求めてその会社を訴えた。|
suffocate|窒息(死)する|Open a window, or we will *suffocate* in here.|ちっそく,し|窓を開けないと、ここで息が詰まってしまう。|
suggest|~を提案する、示唆する|He *suggested* going to the zoo.|ていあん,しさ|彼は動物園に行くことを提案した。|
suit|~に適する、似合う|That color *suits* you very well.|てき,にあ|その色はあなたにとてもよく似合う。|
summon|~を呼び出す、召喚する|The principal *summoned* the boy to his office.|よ,だ,しょうかん|校長はその少年を校長室に呼び出した。|
supervise|~を監督する、管理する|An adult must *supervise* the children in the pool.|かんとく,かんり|プールでは大人が子供を監督しなければならない。|
supplement|~を補う、補足する|She *supplements* her income by teaching piano.|おぎな,ほそく|彼女はピアノを教えて収入を補っている。|
surrender|降伏する、~を引き渡す|The enemy finally *surrendered*.|こうふく,ひ,わた|敵はついに降伏した。|
surround|~を取り囲む|High walls *surround* the garden.|と,かこ|高い壁がその庭を取り囲んでいる。|
survive|生き残る、~を切り抜ける|Only two people *survived* the crash.|い,のこ,き,ぬ|その墜落事故で生き残ったのは二人だけだった。|
suspect|~ではないかと疑う、怪しいと思う|I *suspect* that he is lying.|うたが,あや,おも|彼はうそをついているのではないかと思う。|
suspend|~を一時停止する、停学にする|Bus services were *suspended* because of the snow.|いちじていし,ていがく|雪のためバスの運行が一時停止された。|
sustain|~を持続させる、支える|The beams *sustain* the weight of the roof.|じぞく,ささ|その梁が屋根の重さを支えている。|
swap|~を交換する、取り換える|The boys *swapped* baseball cards.|こうかん,と,か|少年たちは野球カードを交換した。|
sway|揺れる、(意見など)を動かす|The trees *swayed* in the wind.|ゆ,いけん,うご|木々が風に揺れた。|
sweep|~を掃く、一掃する|She *swept* the floor with a broom.|は,いっそう|彼女はほうきで床を掃いた。|
swell|ふくらむ、腫れる|His ankle began to *swell*.|は|彼の足首が腫れ始めた。|
swerve|(車などが)急に向きを変える、それる|The car *swerved* to avoid a cat.|くるま,きゅう,む,か|その車は猫をよけるために急に向きを変えた。|
swindle|~をだまし取る、詐取する|He *swindled* the old man out of his savings.|と,さしゅ|彼は老人から貯金をだまし取った。|
sympathize|同情する、共鳴する|I *sympathize* with the victims of the flood.|どうじょう,きょうめい|私は洪水の被災者に同情する。|
synchronize|~を同時に行う、同期させる|The dancers *synchronized* their movements.|どうじ,おこな,どうき|踊り手たちは動きをぴったり合わせた。|
synthesize|~を合成する、総合する|Scientists *synthesized* a new material.|ごうせい,そうごう|科学者たちは新しい素材を合成した。|
tackle|(難問など)に取り組む|We must *tackle* the problem of food waste.|なんもん,と,く|私たちは食品ロスの問題に取り組まなければならない。|
taint|(名誉など)を汚す、汚染する|The scandal *tainted* his reputation.|めいよ,よご,おせん|そのスキャンダルは彼の評判を汚した。|
tame|(動物)を飼いならす、手なずける|It is difficult to *tame* a wild horse.|どうぶつ,か,て|野生の馬を飼いならすのは難しい。|
tease|~をからかう|My brother always *teases* me about my hair.||兄はいつも私の髪のことをからかう。|
tempt|~を誘惑する、そそのかす|The smell of cookies *tempted* me.|ゆうわく|クッキーのにおいが私を誘惑した。|
terminate|~を終わらせる、終結する|They decided to *terminate* the contract.|お,しゅうけつ|彼らは契約を終わらせることに決めた。|
terrify|~をひどく怖がらせる|Big spiders *terrify* my sister.|こわ|妹は大きなクモをひどく怖がる。|
testify|(法廷で)証言する、証明する|Two witnesses *testified* in court.|ほうてい,しょうげん,しょうめい|二人の目撃者が法廷で証言した。|
thaw|(雪・氷などが)解ける、解凍する|The ice on the lake is starting to *thaw*.|ゆき,こおり,と,かいとう|湖の氷が解け始めている。|
threaten|~を脅す、脅かす|The fire *threatened* nearby houses.|おど,おびや|その火事は近くの家を脅かした。|
thrive|(よく)育つ、繁栄する|These plants *thrive* in wet soil.|そだ,はんえい|この植物は湿った土でよく育つ。|
thrust|~をぐいと押す、突き刺す|She *thrust* a note into my hand.|お,つ,さ|彼女は私の手にメモをぐいと押し込んだ。|
tickle|~をくすぐる|The feather *tickled* my nose.||羽が私の鼻をくすぐった。|
tolerate|~を大目に見る、我慢する|I will not *tolerate* such rude behavior.|おおめ,み,がまん|私はそのような失礼な振る舞いを大目に見ない。|
trace|~をたどる、(起源など)を突き止める|The police *traced* the call to a hotel.|きげん,つ,と|警察はその電話がホテルからだと突き止めた。|
transcribe|~を書き写す、文字に起こす|She *transcribed* the interview.|か,うつ,もじ,お|彼女はそのインタビューを文字に起こした。|
transform|~を(すっかり)変える、変形させる|The new owner *transformed* the old house.|か,へんけい|新しい持ち主がその古い家をすっかり変えた。|
transmit|~を伝える、伝送する|Mosquitoes can *transmit* diseases.|つた,でんそう|蚊は病気をうつすことがある。|
transplant|~を移植する|He *transplanted* the young trees to the garden.|いしょく|彼は若い木を庭に植え替えた。|
tremble|(体・声が)震える|Her hands *trembled* with cold.|からだ,こえ,ふる|彼女の手は寒さで震えた。|
trespass|(土地などに)不法侵入する|The farmer shouted at the boys for *trespassing* on his land.|とち,ふほうしんにゅう|農夫は土地に無断で入った少年たちをどなった。|
trigger|~を誘発する、引き金となる|Dust can *trigger* an allergy.|ゆうはつ,ひ,がね|ほこりはアレルギーを引き起こすことがある。|
trim|~を切りそろえる、刈り込む|He *trimmed* the hedge last weekend.|き,か,こ|彼は先週末、生け垣を刈り込んだ。|
trip|つまずく|I *tripped* over the dog.||私は犬につまずいた。|
tumble|転ぶ、転げ落ちる|The boy *tumbled* down the hill.|ころ,ころ,お|その男の子は丘を転げ落ちた。|
twist|~をねじる、(事実など)を曲げる|She *twisted* the wire into a ring.|じじつ,ま|彼女は針金をねじって輪にした。|
typify|~の典型となる、特徴を示す|This building *typifies* the style of the 1920s.|てんけい,とくちょう,しめ|この建物は1920年代の様式の典型だ。|
uncover|(秘密など)を暴く、発見する|The reporter *uncovered* the truth.|ひみつ,あば,はっけん|その記者は真実を暴いた。|
underestimate|~を過小評価する|Never *underestimate* your opponent.|かしょうひょうか|決して相手を過小評価してはいけない。|
undergo|(変化・手術など)を経験する、受ける|She will *undergo* surgery next week.|へんか,しゅじゅつ,けいけん,う|彼女は来週、手術を受ける。|
underlie|~の根底にある、基礎となる|A simple idea *underlies* the whole theory.|こんてい,きそ|単純な考えがその理論全体の根底にある。|
underrate|~を低く評価しすぎる、見くびる|People often *underrate* the value of sleep.|ひく,ひょうか,み|人々はしばしば睡眠の価値を低く見すぎている。|
understate|~を控えめに言う|The report *understates* the danger.|ひか,い|その報告書は危険を控えめに述べている。|
unearth|~を発掘する、(事実など)を明るみに出す|Workers *unearthed* old coins under the street.|はっくつ,じじつ,あか,だ|作業員たちは通りの下から古い硬貨を掘り出した。|
unfold|(折り畳んだ物)を広げる、(話などが)展開する|He *unfolded* the map on the table.|お,たた,もの,ひろ,はなし,てんかい|彼は机の上に地図を広げた。|
unravel|(謎など)を解明する、(糸など)をほどく|The detective *unraveled* the mystery.|なぞ,かいめい,いと|その探偵は謎を解明した。|
unveil|(新製品など)を初公開する、(秘密など)を明かす|The company *unveiled* its new electric car.|しんせいひん,はつこうかい,ひみつ,あ|その会社は新しい電気自動車を初公開した。|
update|~を最新のものにする、更新する|Please *update* your address in our records.|さいしん,こうしん|登録されている住所を更新してください。|
upgrade|~の性能を高める、格上げする|The hotel *upgraded* our room for free.|せいのう,たか,かくあ|ホテルは無料で部屋を格上げしてくれた。|
uphold|(法・判決など)を支持する、守る|The judge *upheld* the original decision.|ほう,はんけつ,しじ,まも|裁判官は最初の判決を支持した。|
uproot|(木など)を根こそぎにする、立ち退かせる|The storm *uprooted* many trees.|き,ね,た,の|嵐は多くの木を根こそぎにした。|
urge|~に強く勧める、駆り立てる|The doctor *urged* him to stop smoking.|つよ,すす,か,た|医師は彼に禁煙するよう強く勧めた。|
utilize|~を利用する、活用する|The house *utilizes* energy from the sun.|りよう,かつよう|その家は太陽のエネルギーを利用している。|
utter|(声・言葉など)を発する|He did not *utter* a single word.|こえ,ことば,はっ|彼は一言も発しなかった。|
vacate|(部屋など)を明け渡す、立ち退く|Guests must *vacate* their rooms by ten.|へや,あ,わた,た,の|宿泊客は10時までに部屋を空けなければならない。|
vaccinate|~に予防接種をする|The children were *vaccinated* against the flu.|よぼうせっしゅ|子供たちはインフルエンザの予防接種を受けた。|
validate|~の正しさを立証する、有効にする|The test results *validated* his theory.|ただ,りっしょう,ゆうこう|実験の結果が彼の理論の正しさを立証した。|
vandalize|(公共物など)を故意に破壊する|Someone *vandalized* the bus stop.|こうきょうぶつ,こい,はかい|だれかがバス停をわざと壊した。|
vanish|(突然)消える、姿を消す|The rabbit *vanished* into the bushes.|とつぜん,き,すがた,け|そのウサギは茂みの中に消えた。|
vary|異なる、変わる|Prices *vary* from store to store.|こと,か|値段は店によって異なる。|
verify|~が正しいことを確かめる、立証する|Please *verify* your email address.|ただ,たし,りっしょう|あなたのメールアドレスが正しいことを確かめてください。|
vibrate|振動する|My phone *vibrated* in my pocket.|しんどう|私の電話がポケットの中で振動した。|
violate|(法律など)に違反する、侵害する|He was fined for *violating* the traffic rules.|ほうりつ,いはん,しんがい|彼は交通規則に違反して罰金を科された。|
vomit|(食べた物を)吐く、嘔吐する|The sick dog *vomited* on the carpet.|た,もの,は,おうと|具合の悪い犬がじゅうたんの上で吐いた。|
wag|(尾など)を振る|The dog *wagged* its tail happily.|お,ふ|その犬はうれしそうにしっぽを振った。|
wander|歩き回る、さまよう|We *wandered* around the old town.|ある,まわ|私たちは古い町を歩き回った。|
waver|(決心などが)揺らぐ、迷う|She never *wavered* in her decision.|けっしん,ゆ,まよ|彼女の決心は決して揺らがなかった。|
weaken|~を弱める、弱まる|The illness *weakened* his body.|よわ,よわ|その病気は彼の体を弱らせた。|
wield|(権力・武器など)を振るう、行使する|The president *wields* enormous power.|けんりょく,ぶき,ふ,こうし|大統領は大きな権力を行使する。|
withdraw|(預金)を引き出す、撤退する|I *withdrew* some money from the bank.|よきん,ひ,だ,てったい|私は銀行からお金を引き出した。|
wither|(植物が)しおれる、枯れる|The flowers *withered* without water.|しょくぶつ,か|花は水がなくて枯れた。|
worsen|悪化する、~を悪化させる|The weather *worsened* during the afternoon.|あっか,あっか|午後の間に天気が悪化した。|
worship|~を崇拝する|The ancient people *worshiped* the sun.|すうはい|古代の人々は太陽を崇拝した。|
wreck|~を(めちゃめちゃに)壊す、難破させる|The storm *wrecked* several boats.|こわ,なんぱ|嵐は何隻かのボートを壊した。|
yearn|(~を)切望する、恋しく思う|He *yearned* for his home country.|せつぼう,こい,おも|彼は故郷の国を恋しく思った。|
yield|~を産出する、(~に)屈する|These trees *yield* a lot of fruit.|さんしゅつ,くっ|この木は多くの実をつける。|`,
"名詞": `
adversary|敵、対戦相手|She defeated her main *adversary* in the election.|てき,たいせんあいて|彼女は選挙で最大の対戦相手を破った。|かのじょ,せんきょ,さいだい,たいせんあいて,やぶ
allegiance|忠誠|The soldiers swore *allegiance* to the king.|ちゅうせい|兵士たちは王に忠誠を誓った。|へいし,おう,ちゅうせい,ちか
ambiguity|あいまいさ|The contract contains some *ambiguity*.||その契約書にはあいまいなところがある。|けいやくしょ
ancestor|先祖|His *ancestors* came from Ireland.|せんぞ|彼の先祖はアイルランドの出身だ。|かれ,せんぞ,しゅっしん
anecdote|逸話|He told an amusing *anecdote* about his trip.|いつわ|彼は旅行についての面白い逸話を語った。|かれ,りょこう,おもしろ,いつわ,かた
antidote|解毒剤|There is no known *antidote* to this poison.|げどくざい|この毒に効く解毒剤は知られていない。|どく,き,げどくざい,し
apprentice|見習い|He worked as an *apprentice* to a carpenter.|みなら|彼は大工の見習いとして働いた。|かれ,だいく,みなら,はたら
asset|資産、強み|Her language skills are a great *asset* to the team.|しさん,つよ|彼女の語学力はチームにとって大きな強みだ。|かのじょ,ごがくりょく,おお,つよ
breakthrough|飛躍的進歩、大発見|Scientists made a *breakthrough* in cancer research.|ひやくてきしんぽ,だいはっけん|科学者たちはがんの研究で飛躍的な進歩を遂げた。|かがくしゃ,けんきゅう,ひやくてき,しんぽ,と
burden|負担、重荷|He did not want to be a *burden* on his family.|ふたん,おもに|彼は家族の重荷になりたくなかった。|かれ,かぞく,おもに
casualty|死傷者|The accident caused many *casualties*.|ししょうしゃ|その事故で多くの死傷者が出た。|じこ,おお,ししょうしゃ,で
coalition|連立、連合|Three parties formed a *coalition* government.|れんりつ,れんごう|3つの政党が連立政権を作った。|せいとう,れんりつせいけん,つく
commodity|商品、日用品|Oil is an important global *commodity*.|しょうひん,にちようひん|石油は世界的に重要な商品だ。|せきゆ,せかいてき,じゅうよう,しょうひん
compliment|ほめ言葉|He paid her a *compliment* on her cooking.|ことば|彼は彼女の料理をほめた。|かれ,かのじょ,りょうり
consensus|(意見の)一致、合意|The committee failed to reach a *consensus*.|いけん,いっち,ごうい|委員会は合意に達することができなかった。|いいんかい,ごうい,たっ
conspiracy|陰謀|Police uncovered a *conspiracy* to rob the bank.|いんぼう|警察は銀行強盗の陰謀を突き止めた。|けいさつ,ぎんこうごうとう,いんぼう,つ,と
controversy|論争|The decision caused considerable *controversy*.|ろんそう|その決定はかなりの論争を引き起こした。|けってい,ろんそう,ひ,お
corruption|汚職、腐敗|The minister resigned over a *corruption* scandal.|おしょく,ふはい|その大臣は汚職事件で辞任した。|だいじん,おしょくじけん,じにん
criterion|(判断の)基準|Price is not the only *criterion* for choosing a car.|はんだん,きじゅん|車を選ぶ基準は値段だけではない。|くるま,えら,きじゅん,ねだん
custody|親権、拘留|The mother was given *custody* of the children.|しんけん,こうりゅう|母親に子供たちの親権が与えられた。|ははおや,こども,しんけん,あた
deficit|赤字、不足|The government is trying to reduce the budget *deficit*.|あかじ,ふそく|政府は財政赤字を減らそうとしている。|せいふ,ざいせいあかじ,へ
deficiency|欠乏(症)|A vitamin *deficiency* can cause serious illness.|けつぼう,しょう|ビタミン不足は重い病気の原因になることがある。|ふそく,おも,びょうき,げんいん
descendant|子孫|She is a direct *descendant* of the famous poet.|しそん|彼女はその有名な詩人の直系の子孫だ。|かのじょ,ゆうめい,しじん,ちょっけい,しそん
dilemma|板挟み、ジレンマ|He faced a *dilemma* over which job to accept.|いたばさ|彼はどちらの仕事を引き受けるかで板挟みになった。|かれ,しごと,ひ,う,いたばさ
discrepancy|食い違い|There was a *discrepancy* between the two reports.|く,ちが|2つの報告書の間に食い違いがあった。|ほうこくしょ,あいだ,く,ちが
disposal|処分、処理|The safe *disposal* of nuclear waste is difficult.|しょぶん,しょり|核廃棄物の安全な処分は難しい。|かくはいきぶつ,あんぜん,しょぶん,むずか
drawback|欠点、難点|The main *drawback* of the plan is its cost.|けってん,なんてん|その計画の主な欠点は費用だ。|けいかく,おも,けってん,ひよう
epidemic|(病気の)流行、まん延|The flu *epidemic* spread across the country.|びょうき,りゅうこう,えん|インフルエンザの流行が国中に広がった。|りゅうこう,くにじゅう,ひろ
famine|飢饉|The drought led to a severe *famine*.|ききん|その干ばつは深刻な飢饉をもたらした。|かん,しんこく,ききん
fatigue|疲労|Lack of sleep causes *fatigue*.|ひろう|睡眠不足は疲労の原因になる。|すいみんふそく,ひろう,げんいん
feat|偉業、離れ業|Climbing the mountain alone was a remarkable *feat*.|いぎょう,はな,わざ|一人でその山に登ったのは見事な偉業だった。|ひとり,やま,のぼ,みごと,いぎょう
flaw|(本質的な)欠陥、傷|There is a serious *flaw* in your argument.|ほんしつてき,けっかん,きず|あなたの議論には重大な欠陥がある。|ぎろん,じゅうだい,けっかん
fraud|詐欺|He was arrested for insurance *fraud*.|さぎ|彼は保険金詐欺で逮捕された。|かれ,ほけんきんさぎ,たいほ
friction|摩擦、不和|There was *friction* between the two departments.|まさつ,ふわ|2つの部署の間に不和があった。|ぶしょ,あいだ,ふわ
grievance|苦情、不平の種|Workers met the manager to discuss their *grievances*.|くじょう,ふへい,たね|労働者たちは不満について話し合うために経営者と会った。|ろうどうしゃ,ふまん,はな,あ,けいえいしゃ,あ
habitat|生息地|Pandas are losing their natural *habitat*.|せいそくち|パンダは自然の生息地を失いつつある。|しぜん,せいそくち,うしな
heir|相続人、跡継ぎ|He is the only *heir* to the family fortune.|そうぞくにん,あとつ|彼はその一家の財産のただ一人の相続人だ。|かれ,いっか,ざいさん,ひとり,そうぞくにん
hostage|人質|The robbers held two people *hostage*.|ひとじち|強盗たちは二人を人質に取った。|ごうとう,ふたり,ひとじち,と
hygiene|衛生|Good *hygiene* prevents the spread of disease.|えいせい|よい衛生状態は病気が広がるのを防ぐ。|えいせいじょうたい,びょうき,ひろ,ふせ
incentive|動機づけ、奨励金|Bonuses give workers an *incentive* to do better.|どうき,しょうれいきん|ボーナスがあると、労働者はもっと頑張ろうという気になる。|ろうどうしゃ,がんば,き
inmate|(刑務所の)受刑者|Several *inmates* escaped from the prison.|けいむしょ,じゅけいしゃ|数人の受刑者がその刑務所から脱走した。|すうにん,じゅけいしゃ,けいむしょ,だっそう
integrity|誠実さ、高潔|She is respected as a judge of great *integrity*.|せいじつ,こうけつ|彼女はとても誠実な裁判官として尊敬されている。|かのじょ,せいじつ,さいばんかん,そんけい
intuition|直感|Her *intuition* told her that something was wrong.|ちょっかん|彼女の直感は、何かがおかしいと告げていた。|かのじょ,ちょっかん,なに,つ
legislation|法律、立法|Parliament passed new *legislation* on gun control.|ほうりつ,りっぽう|議会は銃規制に関する新しい法律を可決した。|ぎかい,じゅうきせい,かん,あたら,ほうりつ,かけつ
liability|(法的)責任、負債|The company denied *liability* for the accident.|ほうてき,せきにん,ふさい|その会社は事故に対する責任を否定した。|かいしゃ,じこ,たい,せきにん,ひてい
milestone|画期的な出来事、節目|The treaty was a *milestone* in world history.|かっきてき,できごと,ふしめ|その条約は世界史における画期的な出来事だった。|じょうやく,せかいし,かっきてき,できごと
momentum|勢い、はずみ|The campaign is gaining *momentum*.|いきお|その運動は勢いを増している。|うんどう,いきお,ま
nuisance|迷惑な人(物)|The barking dog is a *nuisance* to the neighbors.|めいわく,ひと,もの|そのほえる犬は近所の迷惑になっている。|いぬ,きんじょ,めいわく
obligation|義務|You have a legal *obligation* to pay taxes.|ぎむ|あなたには税金を納める法的な義務がある。|ぜいきん,おさ,ほうてき,ぎむ
obstacle|障害(物)|Lack of money is the main *obstacle* to the project.|しょうがい,もの|資金不足がその計画の主な障害だ。|しきんふそく,けいかく,おも,しょうがい
outbreak|(病気・戦争の)突発、発生|There was an *outbreak* of food poisoning at the school.|びょうき,せんそう,とっぱつ,はっせい|その学校で食中毒が発生した。|がっこう,しょくちゅうどく,はっせい
patent|特許|He applied for a *patent* for his invention.|とっきょ|彼は自分の発明の特許を出願した。|かれ,じぶん,はつめい,とっきょ,しゅつがん
peril|(重大な)危険|The crew was in great *peril* during the storm.|じゅうだい,きけん|嵐の間、乗組員は大きな危険にさらされていた。|あらし,あいだ,のりくみいん,おお,きけん
pledge|誓約、公約|The president kept his *pledge* to cut taxes.|せいやく,こうやく|大統領は減税の公約を守った。|だいとうりょう,げんぜい,こうやく,まも
precaution|用心、予防策|Take *precautions* against sunburn at the beach.|ようじん,よぼうさく|海辺では日焼けをしないように用心しなさい。|うみべ,ひや,ようじん
predecessor|前任者|The new principal is stricter than her *predecessor*.|ぜんにんしゃ|新しい校長は前任者より厳しい。|あたら,こうちょう,ぜんにんしゃ,きび
prejudice|偏見|The law aims to fight racial *prejudice*.|へんけん|その法律は人種的な偏見と闘うことを目的としている。|ほうりつ,じんしゅてき,へんけん,たたか,もくてき
prestige|名声、威信|The university has great international *prestige*.|めいせい,いしん|その大学は国際的に高い名声を得ている。|だいがく,こくさいてき,たか,めいせい,え
prosperity|繁栄|The country enjoyed a period of peace and *prosperity*.|はんえい|その国は平和と繁栄の時代を享受した。|くに,へいわ,はんえい,じだい,きょうじゅ
ransom|身代金|The kidnappers demanded a large *ransom*.|みのしろきん|誘拐犯たちは多額の身代金を要求した。|ゆうかいはん,たがく,みのしろきん,ようきゅう
remedy|治療法、改善策|Honey is a traditional *remedy* for a sore throat.|ちりょうほう,かいぜんさく|はちみつは、のどの痛みに効く昔ながらの治療法だ。|いた,き,むかし,ちりょうほう
remnant|残り、名残|The walls are *remnants* of an ancient castle.|のこ,なごり|その壁は古代の城の名残だ。|かべ,こだい,しろ,なごり
revenue|歳入、収益|The city gets most of its *revenue* from tourism.|さいにゅう,しゅうえき|その市は歳入の大部分を観光から得ている。|し,さいにゅう,だいぶぶん,かんこう,え
sanction|制裁、認可|The UN imposed economic *sanctions* on the country.|せいさい,にんか|国連はその国に経済制裁を科した。|こくれん,くに,けいざいせいさい,か
scarcity|乏しさ、希少性|The *scarcity* of water is a serious problem here.|とぼ,きしょうせい|ここでは水の不足が深刻な問題だ。|みず,ふそく,しんこく,もんだい
setback|挫折、後退|The team suffered a *setback* when its captain was injured.|ざせつ,こうたい|キャプテンがけがをして、チームは痛手を受けた。|いたで,う
shortcoming|(人・制度の)短所|Despite its *shortcomings*, the system works well.|ひと,せいど,たんしょ|欠点はあるものの、その制度はうまく機能している。|けってん,せいど,きのう
skeptic|懐疑的な人|*Skeptics* doubt that the plan will succeed.|かいぎてき,ひと|懐疑的な人たちは、その計画が成功するとは思っていない。|かいぎてき,ひと,けいかく,せいこう,おも
surplus|余剰、黒字|The farm sells its *surplus* vegetables.|よじょう,くろじ|その農場は余った野菜を売っている。|のうじょう,あま,やさい,う
testimony|証言|Her *testimony* helped convict the thief.|しょうげん|彼女の証言は泥棒を有罪にするのに役立った。|かのじょ,しょうげん,どろぼう,ゆうざい,やくだ
thrift|倹約|His grandparents taught him the value of *thrift*.|けんやく|祖父母は彼に倹約の大切さを教えた。|そふぼ,かれ,けんやく,たいせつ,おし
transition|移行、推移|The *transition* from school to work can be hard.|いこう,すいい|学校から仕事への移行は大変なことがある。|がっこう,しごと,いこう,たいへん
turmoil|(社会的な)騒動、動揺|The country was in political *turmoil*.|しゃかいてき,そうどう,どうよう|その国は政治的な混乱の中にあった。|くに,せいじてき,こんらん,なか
verdict|(陪審の)評決|The jury reached a *verdict* of not guilty.|ばいしん,ひょうけつ|陪審は無罪の評決に達した。|ばいしん,むざい,ひょうけつ,たっ
abnormality|異常|The test showed an *abnormality* in his blood.|いじょう|検査で彼の血液に異常が見つかった。|けんさ,かれ,けつえき,いじょう,み
abolition|(制度などの)廃止|They fought for the *abolition* of slavery.|せいど,はいし|彼らは奴隷制度の廃止のために闘った。|かれ,どれいせいど,はいし,たたか
abortion|妊娠中絶|The country changed its law on *abortion*.|にんしんちゅうぜつ|その国は妊娠中絶に関する法律を変えた。|くに,にんしんちゅうぜつ,かん,ほうりつ,か
absorption|吸収|Vitamin D helps the *absorption* of calcium.|きゅうしゅう|ビタミンDはカルシウムの吸収を助ける。|きゅうしゅう,たす
abstraction|抽象(概念)|To small children, time is only an *abstraction*.|ちゅうしょう,がいねん|幼い子供にとって、時間は抽象的な概念でしかない。|おさな,こども,じかん,ちゅうしょうてき,がいねん
abundance|豊富さ|The island has an *abundance* of fresh fruit.|ほうふ|その島には新鮮な果物が豊富にある。|しま,しんせん,くだもの,ほうふ
acceptance|受け入れ、受諾|Her *acceptance* of the job offer pleased everyone.|う,い,じゅだく|彼女がその仕事の申し出を受けたことを、みんなが喜んだ。|かのじょ,しごと,もう,で,う,よろこ
acclamation|大かっさい、歓呼|The winning team was greeted with *acclamation*.|だい,かんこ|優勝チームは大かっさいで迎えられた。|ゆうしょう,だい,むか
accommodation|宿泊施設|The price includes flights and *accommodation*.|しゅくはくしせつ|その料金には航空券と宿泊が含まれている。|りょうきん,こうくうけん,しゅくはく,ふく
accomplishment|業績、達成|Winning the prize was a great *accomplishment*.|ぎょうせき,たっせい|その賞を取ったのは大きな業績だった。|しょう,と,おお,ぎょうせき
accord|(国家間などの)協定、合意|The two countries signed a peace *accord*.|こっかかん,きょうてい,ごうい|その2か国は和平協定に署名した。|こく,わへいきょうてい,しょめい
accordance|(規則などとの)一致、合致|The work was done in *accordance* with the rules.|きそく,いっち,がっち|その作業は規則に従って行われた。|さぎょう,きそく,したが,おこな
accumulation|蓄積|The *accumulation* of snow made the roads dangerous.|ちくせき|雪が積もって道路が危険になった。|ゆき,つ,どうろ,きけん
accuracy|正確さ|The reporter checked the *accuracy* of the story.|せいかく|記者はその話の正確さを確かめた。|きしゃ,はなし,せいかく,たし
accusation|告発、非難|He angrily denied the *accusation*.|こくはつ,ひなん|彼は怒ってその非難を否定した。|かれ,おこ,ひなん,ひてい
acid|酸|The *acid* burned a hole in the cloth.|さん|酸で布に穴があいた。|さん,ぬの,あな
acid rain|酸性雨|*Acid rain* has damaged many forests.|さんせいう|酸性雨は多くの森に被害を与えてきた。|さんせいう,おお,もり,ひがい,あた
acknowledgment|承認、感謝のしるし|She received an award in *acknowledgment* of her work.|しょうにん,かんしゃ|彼女は功績を認められて賞を受けた。|かのじょ,こうせき,みと,しょう,う
acoustics|音響効果|The *acoustics* of the new concert hall are excellent.|おんきょうこうか|その新しいコンサートホールの音響効果はすばらしい。|あたら,おんきょうこうか
activation|作動、活性化|Follow these steps for the *activation* of your card.|さどう,かっせいか|カードを使えるようにするには、この手順に従ってください。|つか,てじゅん,したが
adaptation|適応、脚色(作品)|The movie is an *adaptation* of a famous novel.|てきおう,きゃくしょく,さくひん|その映画は有名な小説を脚色したものだ。|えいが,ゆうめい,しょうせつ,きゃくしょく
addict|(薬物などの)中毒者|The clinic helps drug *addicts* recover.|やくぶつ,ちゅうどくしゃ|その診療所は薬物中毒者の回復を助けている。|しんりょうじょ,やくぶつちゅうどくしゃ,かいふく,たす
addiction|中毒、依存|He is getting help for his gambling *addiction*.|ちゅうどく,いぞん|彼はギャンブル依存を治すための支援を受けている。|かれ,いぞん,なお,しえん,う
additive|添加物|This bread contains no artificial *additives*.|てんかぶつ|このパンには人工の添加物が入っていない。|じんこう,てんかぶつ,はい
administration|管理、行政|She studied business *administration* at college.|かんり,ぎょうせい|彼女は大学で経営学を学んだ。|かのじょ,だいがく,けいえいがく,まな
admiration|感嘆、称賛|I have great *admiration* for firefighters.|かんたん,しょうさん|私は消防士たちを大いに尊敬している。|わたし,しょうぼうし,おお,そんけい
admission|入場(料)、入学許可|*Admission* to the museum is free on Sundays.|にゅうじょう,りょう,にゅうがくきょか|その博物館は日曜日は入場無料だ。|はくぶつかん,にちようび,にゅうじょうむりょう
admonition|忠告、戒め|He ignored his mother's *admonition* to drive slowly.|ちゅうこく,いまし|彼は、ゆっくり運転しなさいという母親の忠告を無視した。|かれ,うんてん,ははおや,ちゅうこく,むし
adolescence|思春期|Many changes take place during *adolescence*.|ししゅんき|思春期には多くの変化が起こる。|ししゅんき,おお,へんか,お
adolescent|青少年、若者|The book is popular with *adolescents*.|せいしょうねん,わかもの|その本は若者に人気がある。|ほん,わかもの,にんき
adoption|採用、養子縁組|The *adoption* of the new system took a year.|さいよう,ようしえんぐみ|新しい制度の採用には1年かかった。|あたら,せいど,さいよう,ねん
adoration|熱愛、崇拝|The fans looked at the singer with *adoration*.|ねつあい,すうはい|ファンたちはその歌手を熱愛のまなざしで見つめた。|かしゅ,ねつあい,み
advocacy|(主義などの)擁護、支持|She is known for her *advocacy* of animal rights.|しゅぎ,ようご,しじ|彼女は動物の権利を擁護していることで知られている。|かのじょ,どうぶつ,けんり,ようご,し
aerospace|航空宇宙(産業)|He is an engineer in the *aerospace* industry.|こうくううちゅう,さんぎょう|彼は航空宇宙産業の技術者だ。|かれ,こうくううちゅうさんぎょう,ぎじゅつしゃ
affiliate|系列会社、支部|The TV station is an *affiliate* of a national network.|けいれつかいしゃ,しぶ|そのテレビ局は全国放送網の系列局だ。|きょく,ぜんこくほうそうもう,けいれつきょく
affliction|苦悩、(心身の)苦しみ|Blindness is a common *affliction* among the elderly there.|くのう,しんしん,くる|そこでは、目が見えなくなることは高齢者によくある苦しみだ。|め,み,こうれいしゃ,くる
agenda|議題、協議事項|The first item on the *agenda* is the budget.|ぎだい,きょうぎじこう|最初の議題は予算だ。|さいしょ,ぎだい,よさん
aggravation|(病状などの)悪化|Rest will prevent *aggravation* of the injury.|びょうじょう,あっか|安静にすれば、けがの悪化を防げる。|あんせい,あっか,ふせ
aggression|攻撃(性)、侵略|The dog showed signs of *aggression*.|こうげき,せい,しんりゃく|その犬は攻撃的な様子を見せた。|いぬ,こうげきてき,ようす,み
agitation|(心の)動揺、扇動|He walked up and down in *agitation*.|こころ,どうよう,せんどう|彼は動揺して行ったり来たりした。|かれ,どうよう,い,き
agony|激しい苦痛|She was in *agony* after breaking her leg.|はげ,くつう|彼女は脚を骨折して激しい痛みに苦しんでいた。|かのじょ,あし,こっせつ,はげ,いた,くる
agriculture|農業|*Agriculture* is the main industry in this region.|のうぎょう|農業はこの地域の主な産業だ。|のうぎょう,ちいき,おも,さんぎょう
aircraft|航空機|The *aircraft* landed safely in the storm.|こうくうき|その航空機は嵐の中を無事に着陸した。|こうくうき,あらし,なか,ぶじ,ちゃくりく
alertness|油断のなさ、機敏さ|Coffee can improve *alertness*.|ゆだん,きびん|コーヒーは注意力を高めることがある。|ちゅういりょく,たか
algae|藻、藻類|The pond was covered with green *algae*.|も,そうるい|その池は緑色の藻で覆われていた。|いけ,みどりいろ,も,おお
alienation|疎外(感)|Many new students feel a sense of *alienation*.|そがい,かん|多くの新入生が疎外感を抱く。|おお,しんにゅうせい,そがいかん,いだ
alignment|一直線に並ぶこと、整列|The wheels of the car are out of *alignment*.|いっちょくせん,なら,せいれつ|その車の車輪はまっすぐにそろっていない。|くるま,しゃりん
allegation|(証拠のない)申し立て、主張|The senator denied the *allegations* of bribery.|しょうこ,もう,た,しゅちょう|その上院議員は賄賂の疑惑を否定した。|じょういんぎいん,わいろ,ぎわく,ひてい
alliance|同盟|The two nations formed a military *alliance*.|どうめい|その2か国は軍事同盟を結んだ。|こく,ぐんじどうめい,むす
allocation|割り当て、配分|The committee decides the *allocation* of funds.|わ,あ,はいぶん|委員会が資金の配分を決める。|いいんかい,しきん,はいぶん,き
allowance|手当、小遣い|Tom gets a weekly *allowance* from his parents.|てあて,こづか|トムは毎週、両親から小遣いをもらう。|まいしゅう,りょうしん,こづか
ally|同盟国、味方|Britain was an *ally* of France in the war.|どうめいこく,みかた|その戦争で、イギリスはフランスの同盟国だった。|せんそう,どうめいこく
alteration|変更、手直し|The dress needs a few *alterations*.|へんこう,てなお|そのドレスは少し手直しが必要だ。|すこ,てなお,ひつよう
alternative|代わりの手段、選択肢|We had no *alternative* but to walk home.|か,しゅだん,せんたくし|私たちは歩いて帰るしかなかった。|わたし,ある,かえ
altitude|高度、標高|The plane was flying at an *altitude* of 10,000 meters.|こうど,ひょうこう|その飛行機は高度1万メートルを飛んでいた。|ひこうき,こうど,まん,と
ambassador|大使|He was appointed *ambassador* to Japan.|たいし|彼は駐日大使に任命された。|かれ,ちゅうにちたいし,にんめい
amendment|(法律などの)改正、修正案|An *amendment* to the law was proposed.|ほうりつ,かいせい,しゅうせいあん|その法律の改正案が提出された。|ほうりつ,かいせいあん,ていしゅつ
amenity|(生活を快適にする)設備|The hotel has every *amenity*, including a pool.|せいかつ,かいてき,せつび|そのホテルにはプールをはじめ、あらゆる設備がある。|せつび
ammunition|弾薬|The soldiers were running out of *ammunition*.|だんやく|兵士たちは弾薬がなくなりかけていた。|へいし,だんやく
amnesty|恩赦|The government granted *amnesty* to political prisoners.|おんしゃ|政府は政治犯に恩赦を与えた。|せいふ,せいじはん,おんしゃ,あた
amputee|(手足の)切断手術を受けた人|The *amputee* learned to run with an artificial leg.|てあし,せつだんしゅじゅつ,う,ひと|切断手術を受けたその人は、義足で走れるようになった。|せつだんしゅじゅつ,う,ひと,ぎそく,はし
analogy|類似、たとえ|The teacher drew an *analogy* between the heart and a pump.|るいじ|先生は心臓をポンプにたとえた。|せんせい,しんぞう
analysis|分析|A detailed *analysis* of the data is needed.|ぶんせき|データの詳しい分析が必要だ。|くわ,ぶんせき,ひつよう
analyst|分析家、アナリスト|Financial *analysts* expect prices to fall.|ぶんせきか|金融アナリストたちは価格が下がると予想している。|きんゆう,かかく,さ,よそう
anarchy|無政府状態、無秩序|The country fell into *anarchy* after the war.|むせいふじょうたい,むちつじょ|その国は戦争の後、無政府状態に陥った。|
anguish|(心の)激しい苦しみ、苦悩|The mother cried out in *anguish*.|こころ,はげ,くる,くのう|母親は激しい苦しみに声を上げた。|
ankle|足首|He twisted his *ankle* on the stairs.|あしくび|彼は階段で足首をひねった。|
annotation|注釈|The *annotations* explain the difficult words.|ちゅうしゃく|その注釈は難しい単語を説明している。|
annoyance|いらだち、迷惑なこと|She could not hide her *annoyance*.|めいわく|彼女はいらだちを隠せなかった。|
anonymity|匿名(性)|The witness asked for *anonymity*.|とくめい,せい|その目撃者は匿名を希望した。|
anorexia|拒食症|Doctors treat *anorexia* as a serious illness.|きょしょくしょう|医師は拒食症を深刻な病気として治療する。|
Antarctica|南極大陸|*Antarctica* is the coldest place on earth.|なんきょくたいりく|南極大陸は地球上で最も寒い場所だ。|
anthem|(国などの)賛歌、祝歌|Everyone stood for the national *anthem*.|くに,さんか,しゅくか|国歌の演奏で全員が立ち上がった。|
antibiotic|抗生物質|The doctor gave me an *antibiotic* for the infection.|こうせいぶっしつ|医師は感染症のために抗生物質をくれた。|
antioxidant|酸化防止剤、抗酸化物質|Green tea is rich in *antioxidants*.|さんかぼうしざい,こうさんかぶっしつ|緑茶には抗酸化物質が豊富に含まれている。|
antique|骨董品|The chair is a valuable *antique*.|こっとうひん|そのいすは貴重な骨董品だ。|
antiquity|古代、古さ|The city was famous in *antiquity*.|こだい,ふる|その都市は古代に有名だった。|
anxiety|不安、心配|He felt great *anxiety* before the exam.|ふあん,しんぱい|彼は試験の前に大きな不安を感じた。|
ape|類人猿|Gorillas are the largest of the *apes*.|るいじんえん|ゴリラは類人猿の中で最も大きい。|
appetite|食欲|The long walk gave me an *appetite*.|しょくよく|長く歩いたら食欲が出た。|
applause|拍手(かっさい)|The singer received loud *applause*.|はくしゅ|その歌手は大きな拍手を受けた。|
appliance|(家庭用の)電気器具|The store sells kitchen *appliances*.|かていよう,でんききぐ|その店は台所用の電気器具を売っている。|
applicant|応募者、志願者|There were fifty *applicants* for the job.|おうぼしゃ,しがんしゃ|その仕事には50人の応募者がいた。|
application|申し込み、応用|Please fill out this *application* form.|もう,こ,おうよう|この申し込み用紙に記入してください。|
appreciation|感謝、鑑賞|He gave her flowers to show his *appreciation*.|かんしゃ,かんしょう|彼は感謝を示すために彼女に花を贈った。|
apprehension|(先のことへの)不安、逮捕|She opened the letter with *apprehension*.|さき,ふあん,たいほ|彼女は不安を感じながらその手紙を開けた。|
approval|承認、賛成|You need your parents' *approval* to join.|しょうにん,さんせい|参加するには両親の承認が必要だ。|
arc|弧、弓形|The ball flew in a high *arc*.|こ,ゆみがた|ボールは高い弧を描いて飛んだ。|
archaeologist|考古学者|*Archaeologists* found old tools in the cave.|こうこがくしゃ|考古学者たちは洞窟で古い道具を見つけた。|
archaeology|考古学|She studied *archaeology* in Egypt.|こうこがく|彼女はエジプトで考古学を学んだ。|
archbishop|大司教、大主教|The *archbishop* led the ceremony.|だいしきょう,だいしゅきょう|大司教がその儀式を執り行った。|
archive|公文書(館)、記録保管所|The photos are kept in the city *archive*.|こうぶんしょ,かん,きろくほかんしょ|その写真は市の記録保管所に保存されている。|
aristocracy|貴族階級、貴族社会|Only the *aristocracy* could own land then.|きぞくかいきゅう,きぞくしゃかい|当時は貴族階級だけが土地を所有できた。|
aristocrat|貴族|The castle belonged to a rich *aristocrat*.|きぞく|その城は裕福な貴族のものだった。|
aroma|(よい)香り|The *aroma* of coffee filled the kitchen.|かお|コーヒーの香りが台所に広がった。|
array|ずらりと並んだもの、配列|The shop has a wide *array* of cheeses.|なら,はいれつ|その店にはさまざまなチーズがずらりと並んでいる。|
arrogance|傲慢さ|His *arrogance* made him unpopular.|ごうまん|彼は傲慢さのせいで人気がなかった。|
arsenal|兵器庫|The army guarded its *arsenal* day and night.|へいきこ|軍隊は昼も夜も兵器庫を守った。|
arsenic|ヒ素|*Arsenic* was found in the well water.|そ|井戸の水からヒ素が見つかった。|
artery|動脈|*Arteries* carry blood away from the heart.|どうみゃく|動脈は心臓から血液を送り出す。|
arthritis|関節炎|My grandmother has *arthritis* in her hands.|かんせつえん|私の祖母は手に関節炎がある。|
artifact|(古代の)工芸品、人工遺物|The museum displays *artifacts* from ancient Egypt.|こだい,こうげいひん,じんこういぶつ|その博物館は古代エジプトの工芸品を展示している。|
artistry|芸術性、芸術的手腕|Everyone admired the *artistry* of the dancer.|げいじゅつせい,げいじゅつてきしゅわん|だれもがその踊り手の芸術性に感心した。|
ascent|登ること、上昇|The *ascent* of the mountain took six hours.|のぼ,じょうしょう|その山を登るのに6時間かかった。|
ash|灰|The volcano covered the town in *ash*.|はい|火山はその町を灰で覆った。|
aspect|側面、様相|We discussed every *aspect* of the plan.|そくめん,ようそう|私たちはその計画のあらゆる側面を話し合った。|
aspiration|(強い)願望、大志|She has *aspirations* to become a doctor.|つよ,がんぼう,たいし|彼女には医者になりたいという強い願望がある。|
assault|襲撃、暴行|He was arrested for *assault*.|しゅうげき,ぼうこう|彼は暴行の罪で逮捕された。|
assertion|断言、主張|There is no proof for his *assertion*.|だんげん,しゅちょう|彼の主張には何の証拠もない。|
assessment|評価、査定|The teacher made a fair *assessment* of my work.|ひょうか,さてい|先生は私の作品を公平に評価してくれた。|
assignment|(割り当てられた)課題、任務|I have to finish my math *assignment* tonight.|わ,あ,かだい,にんむ|今夜、数学の課題を終えなければならない。|
association|協会、関連|He joined the local tennis *association*.|きょうかい,かんれん|彼は地元のテニス協会に入った。|
assortment|(各種の)詰め合わせ|She served an *assortment* of cookies.|かくしゅ,つ,あ|彼女はクッキーの詰め合わせを出した。|
assumption|想定、思い込み|His plan is based on a false *assumption*.|そうてい,おも,こ|彼の計画は間違った思い込みに基づいている。|
assurance|保証、確信|He gave me his *assurance* that he would come.|ほしょう,かくしん|彼は必ず来ると私に保証した。|
asteroid|小惑星|A small *asteroid* passed near the earth.|しょうわくせい|小さな小惑星が地球の近くを通過した。|
astronaut|宇宙飛行士|The *astronaut* spent six months in space.|うちゅうひこうし|その宇宙飛行士は宇宙で6か月過ごした。|
astronomer|天文学者|*Astronomers* discovered a new planet.|てんもんがくしゃ|天文学者たちは新しい惑星を発見した。|
astronomy|天文学|His interest in *astronomy* began in childhood.|てんもんがく|彼の天文学への興味は子供のころに始まった。|
atlas|地図帳|Look up the country in an *atlas*.|ちずちょう|その国を地図帳で調べなさい。|
atmosphere|大気、雰囲気|The restaurant has a friendly *atmosphere*.|たいき,ふんいき|そのレストランは親しみやすい雰囲気だ。|
attendance|出席(者数)|*Attendance* at the meeting was low.|しゅっせき,しゃすう|その会議の出席者は少なかった。|
attendant|接客係、付き添い人|The flight *attendant* brought us drinks.|せっきゃくがかり,つ,そ,ひと|客室乗務員が私たちに飲み物を持ってきた。|
attitude|態度、考え方|She has a positive *attitude* toward her work.|たいど,かんが,かた|彼女は仕事に対して前向きな態度を取っている。|
auction|競売、オークション|The painting was sold at an *auction*.|きょうばい|その絵は競売で売られた。|
auditor|会計監査人|The *auditor* checked the company's accounts.|かいけいかんさにん|会計監査人がその会社の帳簿を調べた。|
auditorium|講堂、観客席|The students gathered in the *auditorium*.|こうどう,かんきゃくせき|生徒たちは講堂に集まった。|
authenticity|本物であること、信頼性|Experts doubt the *authenticity* of the letter.|ほんもの,しんらいせい|専門家たちはその手紙が本物かどうか疑っている。|
authority|権威、当局|He is an *authority* on Japanese history.|けんい,とうきょく|彼は日本史の権威だ。|
authorization|公認、許可|You cannot enter without *authorization*.|こうにん,きょか|許可なしに入ることはできない。|
autobiography|自叙伝|The singer wrote her *autobiography* last year.|じじょでん|その歌手は昨年、自叙伝を書いた。|
autograph|(有名人の)サイン|I got an *autograph* from my favorite player.|ゆうめいじん|私は大好きな選手からサインをもらった。|
autonomy|自治(権)、自主性|The region has a high degree of *autonomy*.|じち,けん,じしゅせい|その地域には高度な自治権がある。|
autopsy|検死(解剖)|The *autopsy* showed the cause of death.|けんし,かいぼう|検死によって死因がわかった。|
availability|入手できること、利用可能性|Please check the *availability* of rooms.|にゅうしゅ,りようかのうせい|部屋の空き状況を確認してください。|
aviation|航空(学)、飛行|The Wright brothers are heroes of *aviation*.|こうくう,がく,ひこう|ライト兄弟は航空の歴史における英雄だ。|
awareness|意識、自覚|The campaign raised *awareness* of recycling.|いしき,じかく|その運動はリサイクルへの意識を高めた。|
axis|(回転の)軸|The earth turns on its *axis*.|かいてん,じく|地球は軸を中心に回っている。|
bachelor|独身男性、学士|My uncle is still a *bachelor*.|どくしんだんせい,がくし|私のおじはまだ独身だ。|
backbone|背骨、中心的な支え|Small farms are the *backbone* of the economy.|せぼね,ちゅうしんてき,ささ|小さな農場がその経済の中心的な支えだ。|
backlog|未処理の仕事、残務|We have a *backlog* of orders to fill.|みしょり,しごと,ざんむ|私たちには未処理の注文がたまっている。|
bacterium|細菌、バクテリア|A *bacterium* is too small to see with the naked eye.|さいきん|細菌は小さすぎて肉眼では見えない。|
bait|(釣りなどの)えさ|He used a worm as *bait*.|つ|彼はミミズをえさに使った。|
ballot|(無記名の)投票、投票用紙|The members voted by secret *ballot*.|むきめい,とうひょう,とうひょうようし|会員たちは無記名の投票を行った。|
banishment|追放|The punishment for the crime was *banishment*.|ついほう|その罪に対する罰は追放だった。|
bankruptcy|破産、倒産|The company is close to *bankruptcy*.|はさん,とうさん|その会社は破産寸前だ。|
bargain|お買い得品、取引|This coat was a real *bargain*.|か,どくひん,とりひき|このコートは本当にお買い得だった。|
barricade|防御柵、バリケード|The police set up a *barricade* across the street.|ぼうぎょさく|警察は通りにバリケードを築いた。|
barrier|障壁、障害|Language can be a *barrier* to communication.|しょうへき,しょうがい|言葉は意思疎通の障壁になることがある。|
batch|ひとまとまり、一束|She baked a *batch* of cookies.|ひとたば|彼女はクッキーをひとまとめに焼いた。|
bay|湾、入り江|Many ships were in the *bay*.|わん,い,え|湾には多くの船がいた。|
beggar|物乞いをする人|He gave some coins to the *beggar*.|ものご,ひと|彼は物乞いに小銭をいくらかあげた。|
behavior|振る舞い、行動|The boy was praised for his good *behavior*.|ふ,ま,こうどう|その男の子は行儀のよい振る舞いをほめられた。|
belief|信念、信仰|He never gave up his *beliefs*.|しんねん,しんこう|彼は決して信念を捨てなかった。|
belongings|所持品、身の回り品|Please take all your *belongings* with you.|しょじひん,み,まわ,ひん|所持品をすべてお持ちください。|
beneficiary|(遺産・年金などの)受取人、受益者|She was the only *beneficiary* of the will.|いさん,ねんきん,うけとりにん,じゅえきしゃ|彼女はその遺言のただ一人の受取人だった。|
benefit|利益、恩恵|Exercise has many *benefits*.|りえき,おんけい|運動には多くの利点がある。|
betrayal|裏切り|He never forgave her *betrayal*.|うらぎ|彼は彼女の裏切りを決して許さなかった。|
bewilderment|当惑、うろたえ|She looked at me in *bewilderment*.|とうわく|彼女は当惑して私を見た。|
bias|偏見、先入観|The judge showed no *bias* toward either side.|へんけん,せんにゅうかん|裁判官はどちらの側にも偏見を示さなかった。|
bid|入札、つけ値|He made a *bid* of 100 dollars for the vase.|にゅうさつ,あたい|彼はその花瓶に100ドルの値をつけた。|
biodiesel|バイオディーゼル(燃料)|The bus runs on *biodiesel*.|ねんりょう|そのバスはバイオディーゼル燃料で走る。|
biodiversity|生物多様性|The rain forest is rich in *biodiversity*.|せいぶつたようせい|熱帯雨林は生物多様性に富んでいる。|
biography|伝記|I am reading a *biography* of Helen Keller.|でんき|私はヘレン・ケラーの伝記を読んでいる。|
bishop|司教、主教|The *bishop* visited the small church.|しきょう,しゅきょう|司教はその小さな教会を訪れた。|
blast|爆発、突風|The *blast* broke every window on the street.|ばくはつ,とっぷう|その爆発で通りの窓がすべて割れた。|
blaze|(燃え盛る)炎、火災|Firefighters fought the *blaze* all night.|も,さか,ほのお,かさい|消防士たちは一晩中、炎と闘った。|
blister|水ぶくれ|My new shoes gave me a *blister*.|みず|新しい靴で水ぶくれができた。|
blockade|(港などの)封鎖|The *blockade* stopped ships from entering the port.|みなと,ふうさ|その封鎖で船は港に入れなくなった。|
blossom|(木に咲く)花|The cherry *blossoms* are beautiful in April.|き,さ,はな|4月は桜の花が美しい。|
blueprint|設計図、青写真|The architect showed us the *blueprint* of the house.|せっけいず,あおじゃしん|建築家は私たちにその家の設計図を見せた。|
bomber|爆撃機|The museum has an old *bomber* plane.|ばくげきき|その博物館には古い爆撃機がある。|
bond|絆、結びつき、債券|There is a strong *bond* between the sisters.|きずな,むす,さいけん|その姉妹の間には強い絆がある。|
boom|にわか景気、急成長|The town grew during the oil *boom*.|けいき,きゅうせいちょう|その町は石油の好景気の間に発展した。|
botany|植物学|She studies *botany* at college.|しょくぶつがく|彼女は大学で植物学を学んでいる。|
boundary|境界(線)|The river forms the *boundary* between the two towns.|きょうかい,せん|その川が二つの町の境界線になっている。|
brainwashing|洗脳|The book describes the *brainwashing* of prisoners.|せんのう|その本は囚人たちに対する洗脳を描いている。|
breach|(契約・法律などの)違反|This is a *breach* of the contract.|けいやく,ほうりつ,いはん|これは契約違反だ。|
breadth|幅、広さ|Measure the length and *breadth* of the room.|はば,ひろ|部屋の長さと幅を測りなさい。|
breakout|脱獄、脱走|Three men escaped in the prison *breakout*.|だつごく,だっそう|その脱獄で3人の男が逃げた。|
breakup|(関係などの)解消、崩壊|Fans were sad about the band's *breakup*.|かんけい,かいしょう,ほうかい|ファンたちはそのバンドの解散を悲しんだ。|
breeze|そよ風|A cool *breeze* blew from the sea.|かぜ|海から涼しいそよ風が吹いた。|
bribery|贈賄、収賄|The mayor was charged with *bribery*.|ぞうわい,しゅうわい|その市長は収賄の罪に問われた。|
brochure|(案内用の)小冊子、パンフレット|I picked up a travel *brochure* at the station.|あんないよう,しょうさっし|私は駅で旅行のパンフレットをもらった。|
bronze|青銅、ブロンズ|The statue is made of *bronze*.|せいどう|その像は青銅でできている。|
budget|予算|We planned the trip on a small *budget*.|よさん|私たちは少ない予算で旅行を計画した。|
buildup|(徐々に)増えること、増強|There was a *buildup* of snow on the roof.|じょじょ,ふ,ぞうきょう|屋根に雪が積もっていった。|
bulletin board|掲示板|The notice is on the *bulletin board*.|けいじばん|そのお知らせは掲示板に出ている。|
bullying|いじめ|The school does not allow *bullying*.||その学校はいじめを許さない。|
bundle|束、包み|She carried a *bundle* of old clothes.|たば,つつ|彼女は古着の包みを運んだ。|
bureau|(官庁などの)局、事務局|He works at the weather *bureau*.|かんちょう,きょく,じむきょく|彼は気象局で働いている。|
burglar|(住居に押し入る)泥棒、空き巣|A *burglar* broke into the house last night.|じゅうきょ,お,い,どろぼう,あ,す|昨夜、その家に泥棒が入った。|
burglary|住居侵入(窃盗)、押し込み強盗|The police are investigating the *burglary*.|じゅうきょしんにゅう,せっとう,お,こ,ごうとう|警察はその押し込み強盗を捜査している。|
burial|埋葬|The *burial* took place on a rainy day.|まいそう|埋葬は雨の日に行われた。|
burnout|燃え尽き、極度の疲労|Too much work can lead to *burnout*.|も,つ,きょくど,ひろう|働きすぎは燃え尽きにつながることがある。|
burrow|(ウサギなどの掘った)巣穴|The rabbit ran into its *burrow*.|ほ,すあな|ウサギは巣穴に駆け込んだ。|
bystander|(居合わせた)傍観者、見物人|A *bystander* called an ambulance.|いあ,ぼうかんしゃ,けんぶつにん|居合わせた人が救急車を呼んだ。|
cactus|サボテン|A *cactus* needs very little water.||サボテンは水がほとんどいらない。|
calamity|大災害、惨事|The earthquake was a national *calamity*.|だいさいがい,さんじ|その地震は国を襲った大災害だった。|
camel|ラクダ|*Camels* can go without water for days.||ラクダは何日も水なしで過ごせる。|
canal|運河、水路|The boat moved slowly along the *canal*.|うんが,すいろ|そのボートは運河をゆっくり進んだ。|
cancer|がん|Scientists are searching for a cure for *cancer*.||科学者たちはがんの治療法を探している。|
candidate|候補者|She is the best *candidate* for the job.|こうほしゃ|彼女はその仕事に最もふさわしい候補者だ。|
candor|率直さ|I was surprised by the *candor* of his answer.|そっちょく|私は彼の答えの率直さに驚いた。|
capability|能力、性能|This task is beyond my *capability*.|のうりょく,せいのう|この仕事は私の能力を超えている。|
capacity|収容能力、容量|The stadium has a *capacity* of 50,000.|しゅうようのうりょく,ようりょう|その競技場の収容能力は五万人だ。|
caption|(写真などの)説明文、字幕|Read the *caption* under the photo.|しゃしん,せつめいぶん,じまく|写真の下の説明文を読みなさい。|
captive|捕虜、とらわれた人|The pirates set their *captives* free.|ほりょ,ひと|海賊たちは捕虜を自由にした。|
captivity|とらわれの状態、監禁|The tiger was born in *captivity*.|じょうたい,かんきん|そのトラは飼育されている状態で生まれた。|
carbon|炭素|Diamonds are made of *carbon*.|たんそ|ダイヤモンドは炭素でできている。|
carbon dioxide|二酸化炭素|Trees take in *carbon dioxide*.|にさんかたんそ|木は二酸化炭素を取り込む。|
carbon offset|カーボンオフセット(排出した炭素の埋め合わせ)|The airline sells *carbon offsets* to travelers.|はいしゅつ,たんそ,う,あ|その航空会社は旅行者にカーボンオフセットを販売している。|
carnivore|肉食動物|The wolf is a *carnivore*.|にくしょくどうぶつ|オオカミは肉食動物だ。|
carving|彫刻(品)|He bought a wooden *carving* of an elephant.|ちょうこく,ひん|彼は木彫りのゾウを買った。|
catacomb|地下墓地|Tourists can visit the *catacombs* under the city.|ちかぼち|観光客はその都市の地下墓地を見学できる。|
catastrophe|大惨事、大災害|The oil spill was a *catastrophe* for sea birds.|だいさんじ,だいさいがい|その石油の流出は海鳥にとって大惨事だった。|
caterpillar|イモムシ、毛虫|The *caterpillar* turned into a butterfly.|けむし|そのイモムシはチョウになった。|
caution|用心、警告|Cross the road with *caution*.|ようじん,けいこく|用心して道を渡りなさい。|
celebrity|有名人|The restaurant is popular with *celebrities*.|ゆうめいじん|そのレストランは有名人に人気がある。|
cell|細胞|The human body is made of *cells*.|さいぼう|人間の体は細胞でできている。|
cemetery|(教会に付属しない)共同墓地|He was buried in the *cemetery* on the hill.|きょうかい,ふぞく,きょうどうぼち|彼は丘の上の墓地に埋葬された。|
censorship|検閲|Writers protested against *censorship*.|けんえつ|作家たちは検閲に抗議した。|
centralization|中央集権化|The king aimed at the *centralization* of power.|ちゅうおうしゅうけんか|王は権力の集中を目指した。|
CEO|最高経営責任者|She became the *CEO* of the company at forty.|さいこうけいえいせきにんしゃ|彼女は40歳でその会社の最高経営責任者になった。|
cereal|穀物、シリアル|I eat *cereal* with milk for breakfast.|こくもつ|私は朝食に牛乳をかけたシリアルを食べる。|
ceremony|儀式、式典|The wedding *ceremony* was held in a garden.|ぎしき,しきてん|その結婚式は庭園で行われた。|
certification|証明(書)、認定|You need *certification* to teach here.|しょうめい,しょ,にんてい|ここで教えるには資格の証明が必要だ。|
cessation|停止、中断|Both sides agreed to a *cessation* of fighting.|ていし,ちゅうだん|両者は戦いの停止に合意した。|
chaos|大混乱、無秩序|The accident caused *chaos* on the roads.|だいこんらん,むちつじょ|その事故は道路に大混乱を引き起こした。|
chapel|礼拝堂|They were married in a small *chapel*.|れいはいどう|彼らは小さな礼拝堂で結婚した。|
characteristic|特徴、特性|A long neck is a *characteristic* of giraffes.|とくちょう,とくせい|長い首はキリンの特徴だ。|
charity|慈善(事業)、慈善団体|She gave the money to *charity*.|じぜん,じぎょう,じぜんだんたい|彼女はそのお金を慈善事業に寄付した。|
charm|魅力、お守り|The old town has a special *charm*.|みりょく,まも|その古い町には特別な魅力がある。|
checkup|健康診断|I go to the dentist for a *checkup* twice a year.|けんこうしんだん|私は年に2回、歯の検診に行く。|
childbirth|出産|The nurse helped the mother during *childbirth*.|しゅっさん|看護師は出産の間、母親を助けた。|
choir|聖歌隊、合唱団|She sings in the church *choir*.|せいかたい,がっしょうだん|彼女は教会の聖歌隊で歌っている。|
chore|(家庭の)雑用|My weekend *chore* is washing the car.|かてい,ざつよう|私の週末の仕事は車を洗うことだ。|
chronicle|年代記|The book is a *chronicle* of the war.|ねんだいき|その本は戦争の記録を年代順にまとめたものだ。|
chronology|年表、年代学|The book has a *chronology* of his life.|ねんぴょう,ねんだいがく|その本には彼の人生の年表が載っている。|
chunk|大きな塊|He cut the cheese into large *chunks*.|おお,かたまり|彼はチーズを大きな塊に切った。|
circadian rhythm|概日リズム(体内時計)|Bright light at night can upset your *circadian rhythm*.|がいじつ,たいないとけい|夜の明るい光は体内時計を乱すことがある。|
circuit|回路、一周|The electric *circuit* was broken.|かいろ,いちしゅう|その電気回路は切れていた。|
circulation|循環、(新聞などの)発行部数|Walking improves your blood *circulation*.|じゅんかん,しんぶん,はっこうぶすう|歩くことは血液の循環をよくする。|
circumstance|事情、状況|Under the *circumstances*, we had no choice.|じじょう,じょうきょう|その状況では、私たちに選択の余地はなかった。|
citation|引用(文)、表彰|The report has *citations* from many books.|いんよう,ぶん,ひょうしょう|その報告書には多くの本からの引用がある。|
clarity|明快さ、透明さ|She explained the rules with great *clarity*.|めいかい,とうめい|彼女は規則をとても明快に説明した。|
classification|分類|The *classification* of plants is not easy.|ぶんるい|植物の分類は簡単ではない。|
clause|(契約などの)条項、節|Read every *clause* of the contract.|けいやく,じょうこう,せつ|契約書のすべての条項を読みなさい。|
clerk|事務員、店員|The hotel *clerk* gave me the key.|じむいん,てんいん|ホテルの従業員が私に鍵を渡した。|
climate|気候|The island has a warm *climate*.|きこう|その島は気候が暖かい。|
clinic|診療所|She works at a small *clinic*.|しんりょうじょ|彼女は小さな診療所で働いている。|
closure|閉鎖|The *closure* of the school upset many parents.|へいさ|その学校の閉鎖に多くの親が動揺した。|
clue|手がかり|The police found an important *clue*.|て|警察は重要な手がかりを見つけた。|
coffin|ひつぎ、棺|They placed flowers on the *coffin*.|ひつぎ|彼らはひつぎの上に花を置いた。|
coherence|首尾一貫性|The essay lacks *coherence*.|しゅびいっかんせい|その作文は首尾一貫性に欠けている。|
coincidence|偶然の一致|What a *coincidence* to meet you here!|ぐうぜん,いっち|ここで会うなんて、なんという偶然でしょう。|
collaboration|共同制作、協力|The book was written in *collaboration* with a doctor.|きょうどうせいさく,きょうりょく|その本は医師と協力して書かれた。|
collage|コラージュ、貼り絵|The children made a *collage* from old magazines.|は,え|子供たちは古い雑誌で貼り絵を作った。|
colleague|同僚|I had lunch with a *colleague*.|どうりょう|私は同僚と昼食を取った。|
collision|衝突|The *collision* damaged both cars.|しょうとつ|その衝突で両方の車が壊れた。|
colony|植民地、(生物の)群れ|Australia was once a British *colony*.|しょくみんち,せいぶつ,む|オーストラリアはかつてイギリスの植民地だった。|
coma|昏睡(状態)|He was in a *coma* for two weeks.|こんすい,じょうたい|彼は2週間、昏睡状態だった。|
combat|戦闘|The soldiers were trained for *combat*.|せんとう|兵士たちは戦闘の訓練を受けた。|
comet|彗星|A bright *comet* appeared in the night sky.|すいせい|明るい彗星が夜空に現れた。|
commander|司令官、指揮官|The *commander* ordered the troops to stop.|しれいかん,しきかん|司令官は部隊に止まるよう命じた。|
commemoration|記念(式典)|A concert was held in *commemoration* of the composer.|きねん,しきてん|その作曲家を記念してコンサートが開かれた。|
commencement|開始、卒業式|The *commencement* of the work was delayed.|かいし,そつぎょうしき|その作業の開始は遅れた。|
commendation|称賛、表彰|The officer received a *commendation* for bravery.|しょうさん,ひょうしょう|その警官は勇敢さをたたえて表彰された。|
commission|委員会、手数料|The *commission* studied the cause of the accident.|いいんかい,てすうりょう|委員会はその事故の原因を調べた。|
commitment|約束、献身|He made a *commitment* to help the team.|やくそく,けんしん|彼はチームを助けると約束した。|
commotion|騒ぎ、騒動|There was a *commotion* outside the store.|さわ,そうどう|店の外で騒ぎがあった。|
commuter|通勤者、通学者|The train was full of *commuters*.|つうきんしゃ,つうがくしゃ|その電車は通勤客でいっぱいだった。|
comparison|比較|In *comparison* with last year, sales are up.|ひかく|昨年と比べて売り上げは伸びている。|
compartment|区画、仕切り|She put her bag in the luggage *compartment*.|くかく,しき|彼女は荷物入れにかばんを入れた。|
compassion|(深い)同情、思いやり|He showed *compassion* for the poor.|ふか,どうじょう,おも|彼は貧しい人々に思いやりを示した。|
compensation|補償(金)、埋め合わせ|The workers received *compensation* for their injuries.|ほしょう,きん,う,あ|労働者たちはけがの補償金を受け取った。|
competence|能力、適性|No one doubts her *competence* as a teacher.|のうりょく,てきせい|彼女の教師としての能力を疑う人はいない。|
competition|競争、競技会|She won first prize in the *competition*.|きょうそう,きょうぎかい|彼女はその競技会で一等賞を取った。|
competitor|競争相手|The company has many *competitors*.|きょうそうあいて|その会社には多くの競争相手がいる。|
compilation|編集(物)|The CD is a *compilation* of old songs.|へんしゅう,もの|そのCDは古い歌を集めたものだ。|
complication|(事態の)複雑化、合併症|A new *complication* delayed the project.|じたい,ふくざつか,がっぺいしょう|新たな問題が起きて計画が遅れた。|
component|構成要素、部品|The factory makes computer *components*.|こうせいようそ,ぶひん|その工場はコンピューターの部品を作っている。|
compost|堆肥|She turns kitchen waste into *compost*.|たいひ|彼女は台所のごみを堆肥にしている。|
compound|化合物、混合物|Water is a *compound* of hydrogen and oxygen.|かごうぶつ,こんごうぶつ|水は水素と酸素の化合物だ。|
compression|圧縮|The *compression* of air creates heat.|あっしゅく|空気の圧縮は熱を生む。|
compulsion|強制、(抑えがたい)衝動|He felt a *compulsion* to check the door again.|きょうせい,おさ,しょうどう|彼はもう一度ドアを確かめたい衝動に駆られた。|
comrade|(苦楽を共にした)仲間、同志|The soldier carried his wounded *comrade*.|くらく,とも,なかま,どうし|その兵士は傷ついた仲間を運んだ。|
concealment|隠すこと、隠匿|The *concealment* of evidence is a crime.|かく,いんとく|証拠を隠すことは犯罪だ。|
conceit|うぬぼれ|His *conceit* annoyed everyone.||彼のうぬぼれはみんなをいらいらさせた。|
concession|譲歩|Both sides made *concessions*.|じょうほ|両者とも譲歩した。|
concision|簡潔さ|The editor praised the *concision* of her writing.|かんけつ|編集者は彼女の文章の簡潔さをほめた。|
conclusion|結論|We came to the same *conclusion*.|けつろん|私たちは同じ結論に達した。|
condemnation|激しい非難|The attack drew *condemnation* from around the world.|はげ,ひなん|その攻撃は世界中から激しい非難を浴びた。|
condensation|凝縮、結露|There was *condensation* on the window.|ぎょうしゅく,けつろ|窓に結露ができていた。|
condiment|調味料、薬味|Salt and mustard are common *condiments*.|ちょうみりょう,やくみ|塩とからしは一般的な調味料だ。|
cone|円すい|The roof has the shape of a *cone*.|えん|その屋根は円すいの形をしている。|
conference|会議|She spoke at an international *conference*.|かいぎ|彼女は国際会議で話をした。|
confession|告白、自白|The thief made a full *confession*.|こくはく,じはく|その泥棒はすべてを自白した。|
configuration|配置、(コンピューターの)設定|He changed the *configuration* of his computer.|はいち,せってい|彼はコンピューターの設定を変えた。|
confirmation|確認|You will receive an email as *confirmation*.|かくにん|確認のためにメールが届きます。|
conflict|対立、紛争|The two countries tried to end the *conflict*.|たいりつ,ふんそう|両国はその紛争を終わらせようとした。|
confrontation|対決、衝突|He tried to avoid a *confrontation* with his boss.|たいけつ,しょうとつ|彼は上司との対決を避けようとした。|
congestion|混雑、(交通)渋滞|Traffic *congestion* is worst at five o'clock.|こんざつ,こうつう,じゅうたい|交通渋滞は5時が最もひどい。|
congregation|(教会の)会衆、集まり|The *congregation* sang together.|きょうかい,かいしゅう,あつ|教会に集まった人々は一緒に歌った。|
Congress|(アメリカの)議会|*Congress* passed the bill last night.|ぎかい|議会は昨夜、その法案を可決した。|
conquest|征服|The book is about the Spanish *conquest* of Peru.|せいふく|その本はスペインによるペルーの征服についてのものだ。|
conscience|良心|My *conscience* told me to tell the truth.|りょうしん|私の良心が真実を話せと告げた。|
consent|同意|He used my photo without my *consent*.|どうい|彼は私の同意なしに私の写真を使った。|
consequence|結果、重大さ|You must accept the *consequences* of your actions.|けっか,じゅうだい|自分の行動の結果を受け入れなければならない。|
conservation|(自然などの)保護、保存|The group works for the *conservation* of forests.|しぜん,ほご,ほぞん|その団体は森林の保護のために活動している。|
conservationist|自然保護論者|*Conservationists* are trying to save the wetlands.|しぜんほごろんしゃ|自然保護論者たちは湿地を守ろうとしている。|
consideration|考慮、思いやり|After careful *consideration*, she took the job.|こうりょ,おも|慎重に考えた末、彼女はその仕事を引き受けた。|
consistency|一貫性|His work lacks *consistency*.|いっかんせい|彼の仕事は一貫性に欠けている。|
consolation|慰め|Her kind words were a *consolation* to me.|なぐさ|彼女の優しい言葉は私にとって慰めだった。|
consolidation|強化、統合|The *consolidation* of the two schools saved money.|きょうか,とうごう|その二つの学校の統合でお金が節約された。|
conspirator|共謀者|The *conspirators* met in secret.|きょうぼうしゃ|共謀者たちは秘密に集まった。|
constellation|星座|Orion is an easy *constellation* to find.|せいざ|オリオン座は見つけやすい星座だ。|
constitution|憲法、構成|The *constitution* protects freedom of speech.|けんぽう,こうせい|憲法は言論の自由を守っている。|
constraint|制約、束縛|We had to work under time *constraints*.|せいやく,そくばく|私たちは時間の制約の中で働かなければならなかった。|
consultancy|コンサルタント業、顧問会社|He runs a small *consultancy*.|ぎょう,こもんかいしゃ|彼は小さなコンサルタント会社を経営している。|
consultation|相談、協議|The first *consultation* with the lawyer is free.|そうだん,きょうぎ|弁護士との最初の相談は無料だ。|
consumer|消費者|*Consumers* want safe products.|しょうひしゃ|消費者は安全な製品を求めている。|
consumption|消費(量)|We need to cut our *consumption* of energy.|しょうひ,りょう|私たちはエネルギーの消費を減らす必要がある。|
contagion|(接触による)感染、伝染|Wash your hands to prevent *contagion*.|せっしょく,かんせん,でんせん|感染を防ぐために手を洗いなさい。|
contaminant|汚染物質|The filter removes *contaminants* from water.|おせんぶっしつ|そのフィルターは水から汚染物質を取り除く。|
contamination|汚染|The *contamination* of the river killed many fish.|おせん|その川の汚染で多くの魚が死んだ。|
contemplation|熟考|He sat in quiet *contemplation*.|じゅっこう|彼は静かに物思いにふけって座っていた。|
contempt|軽蔑|She looked at the liar with *contempt*.|けいべつ|彼女は軽蔑の目でそのうそつきを見た。|
contention|論争、主張|Money is a common point of *contention*.|ろんそう,しゅちょう|お金はよく争いの種になる。|
contentment|満足|The cat purred with *contentment*.|まんぞく|猫は満足してのどを鳴らした。|
context|文脈、背景|You can guess the word from the *context*.|ぶんみゃく,はいけい|その単語は文脈から推測できる。|
continent|大陸|Africa is the second largest *continent*.|たいりく|アフリカは2番目に大きい大陸だ。|
contract|契約(書)|She signed a two-year *contract*.|けいやく,しょ|彼女は2年間の契約に署名した。|
contradiction|矛盾|There is a *contradiction* in his story.|むじゅん|彼の話には矛盾がある。|
contrast|対照、対比|The *contrast* between the two brothers is striking.|たいしょう,たいひ|その二人の兄弟は驚くほど対照的だ。|
contribution|貢献、寄付|He made a great *contribution* to science.|こうけん,きふ|彼は科学に大きな貢献をした。|
contributor|貢献者、寄稿者|She is a regular *contributor* to the magazine.|こうけんしゃ,きこうしゃ|彼女はその雑誌に定期的に寄稿している。|
convention|(大規模な)大会、慣習|The *convention* attracted thousands of fans.|だいきぼ,たいかい,かんしゅう|その大会は何千人ものファンを集めた。|
convergence|収束、集中|The city lies at the *convergence* of two rivers.|しゅうそく,しゅうちゅう|その都市は二つの川が合流する所にある。|
conversion|転換、改宗|The *conversion* of the barn into a house took a year.|てんかん,かいしゅう|その納屋を家に変えるのに1年かかった。|
conviction|確信、有罪判決|He spoke with great *conviction*.|かくしん,ゆうざいはんけつ|彼は強い確信を持って話した。|
cooperation|協力|Thank you for your *cooperation*.|きょうりょく|ご協力ありがとうございます。|
copper|銅|The pipes are made of *copper*.|どう|その管は銅でできている。|
coral reef|サンゴ礁|Many colorful fish live in the *coral reef*.|しょう|サンゴ礁には色鮮やかな魚がたくさん住んでいる。|
corporation|(大)企業、法人|She works for a large *corporation*.|だい,きぎょう,ほうじん|彼女は大企業で働いている。|
correlation|相関関係|There is a *correlation* between sleep and health.|そうかんかんけい|睡眠と健康の間には相関関係がある。|
correspondence|文通、一致|Their *correspondence* continued for years.|ぶんつう,いっち|彼らの文通は何年も続いた。|
correspondent|特派員、通信員|He is a foreign *correspondent* in Paris.|とくはいん,つうしんいん|彼はパリにいる海外特派員だ。|
corridor|廊下、回廊|Do not run in the *corridor*.|ろうか,かいろう|廊下を走ってはいけない。|
corrosion|腐食|The paint protects the bridge from *corrosion*.|ふしょく|その塗料は橋を腐食から守っている。|
council|評議会、地方議会|The city *council* discussed the new park.|ひょうぎかい,ちほうぎかい|市議会は新しい公園について話し合った。|
counterpart|(対応する)相当する人(物)|The minister met with her French *counterpart*.|たいおう,そうとう,ひと,もの|その大臣はフランスの大臣と会談した。|
courtesy|礼儀正しさ、好意|He had the *courtesy* to call me first.|れいぎただ,こうい|彼は礼儀正しく、まず私に電話をくれた。|
courthouse|裁判所|Reporters waited outside the *courthouse*.|さいばんしょ|記者たちは裁判所の外で待っていた。|
coverage|報道、(保険の)補償範囲|The TV *coverage* of the game starts at seven.|ほうどう,ほけん,ほしょうはんい|その試合のテレビ中継は7時に始まる。|
coward|臆病者|He called me a *coward*.|おくびょうもの|彼は私を臆病者と呼んだ。|
cowardice|臆病|The soldier was accused of *cowardice*.|おくびょう|その兵士は臆病だと責められた。|
coworker|同僚、仕事仲間|She is popular with her *coworkers*.|どうりょう,しごとなかま|彼女は仕事仲間に人気がある。|
cramp|(筋肉の)けいれん、こむら返り|I got a *cramp* in my leg while swimming.|きんにく,がえ|私は泳いでいて脚がつった。|
credibility|信頼性、信用|The mistake hurt the newspaper's *credibility*.|しんらいせい,しんよう|その間違いは新聞の信頼性を損なった。|
creditor|債権者|He owes money to several *creditors*.|さいけんしゃ|彼は何人かの債権者にお金を借りている。|
crest|(山の)頂上、波頭|We reached the *crest* of the hill at noon.|やま,ちょうじょう,なみがしら|私たちは正午に丘の頂上に着いた。|
crisis|危機|The country is facing an economic *crisis*.|きき|その国は経済危機に直面している。|
criticism|批判、批評|The plan received a lot of *criticism*.|ひはん,ひひょう|その計画は多くの批判を受けた。|
crocodile|ワニ|A *crocodile* was lying by the river.||川のそばにワニが横たわっていた。|
crude oil|原油|The price of *crude oil* rose again.|げんゆ|原油の価格がまた上がった。|
crystal|水晶、結晶|Salt *crystals* are shaped like small cubes.|すいしょう,けっしょう|塩の結晶は小さな立方体の形をしている。|
cuisine|(独特の)料理、料理法|I love Italian *cuisine*.|どくとく,りょうり,りょうりほう|私はイタリア料理が大好きだ。|
cult|カルト、狂信的教団|The police watched the *cult* closely.|きょうしんてききょうだん|警察はそのカルト教団を注意深く監視した。|
cultivation|耕作、栽培|The *cultivation* of tea began long ago.|こうさく,さいばい|茶の栽培はずっと昔に始まった。|
curfew|門限、夜間外出禁止令|The students have a ten o'clock *curfew*.|もんげん,やかんがいしゅつきんしれい|その学生たちの門限は10時だ。|
curiosity|好奇心|The box aroused the cat's *curiosity*.|こうきしん|その箱は猫の好奇心をかき立てた。|
currency|通貨|The euro is the *currency* of many countries.|つうか|ユーロは多くの国の通貨だ。|
curriculum|教育課程、カリキュラム|English is part of the school *curriculum*.|きょういくかてい|英語はその学校の教育課程に含まれている。|
curse|呪い、悪態|The witch put a *curse* on the princess.|のろ,あくたい|魔女は王女に呪いをかけた。|
cyberspace|サイバースペース、電脳空間|Information travels quickly in *cyberspace*.|でんのうくうかん|サイバースペースでは情報がすぐに伝わる。|
dagger|短剣|The museum displays an old *dagger*.|たんけん|その博物館は古い短剣を展示している。|
deadlock|(交渉などの)行き詰まり|The talks ended in *deadlock*.|こうしょう,い,づ|その話し合いは行き詰まって終わった。|
debate|討論、議論|We had a lively *debate* about school uniforms.|とうろん,ぎろん|私たちは制服について活発な討論をした。|
debris|(破壊された後の)がれき、残骸|Workers cleared the *debris* after the storm.|はかい,あと,ざんがい|作業員たちは嵐の後のがれきを片づけた。|
debt|借金|He finally paid off his *debts*.|しゃっきん|彼はついに借金を完済した。|
debtor|債務者、借り主|The *debtor* promised to pay by June.|さいむしゃ,か,ぬし|その債務者は6月までに払うと約束した。|
debut|デビュー、初登場|She made her *debut* as a singer at sixteen.|はつとうじょう|彼女は16歳で歌手としてデビューした。|
deceit|欺くこと、ごまかし|He won her trust through *deceit*.|あざむ|彼は人を欺いて彼女の信頼を得た。|
decency|礼儀正しさ、良識|He had the *decency* to apologize.|れいぎただ,りょうしき|彼には謝るだけの良識があった。|
deception|だますこと、欺まん|The magician is a master of *deception*.|ぎ|その手品師は人をだます名人だ。|
declaration|宣言、申告|The president signed the *declaration* of peace.|せんげん,しんこく|大統領は平和宣言に署名した。|
dedication|献身|I admire her *dedication* to her job.|けんしん|私は彼女の仕事への献身ぶりに感心する。|
deduction|控除、推論|The detective solved the case by *deduction*.|こうじょ,すいろん|その探偵は推理で事件を解決した。|
defect|欠陥、欠点|The car was returned because of a *defect*.|けっかん,けってん|その車は欠陥のために返品された。|
defendant|被告(人)|The *defendant* said he was not guilty.|ひこく,にん|被告人は無罪だと言った。|
defiance|(公然の)反抗|He shouted in *defiance* of the guard.|こうぜん,はんこう|彼は警備員に反抗して叫んだ。|
definition|定義|Look up the *definition* of the word.|ていぎ|その単語の定義を調べなさい。|
deflation|デフレーション、通貨収縮|*Deflation* makes prices fall.|つうかしゅうしゅく|デフレーションは物価を下げる。|
deflection|それること、屈折|The *deflection* of the ball surprised the goalkeeper.|くっせつ|ボールがそれてゴールキーパーは驚いた。|
deforestation|森林伐採、森林破壊|*Deforestation* destroys the homes of many animals.|しんりんばっさい,しんりんはかい|森林伐採は多くの動物のすみかを壊す。|
deformity|(体の)奇形、変形|The horse was born with a leg *deformity*.|からだ,きけい,へんけい|その馬は脚に変形を持って生まれた。|
degradation|(質などの)低下、劣化|Overuse led to the *degradation* of the soil.|しつ,ていか,れっか|使いすぎが土壌の劣化につながった。|
dehydration|脱水(症状)|Drink plenty of water to prevent *dehydration*.|だっすい,しょうじょう|脱水症状を防ぐために水をたっぷり飲みなさい。|
delegate|(会議などの)代表者、使節|Each country sent two *delegates*.|かいぎ,だいひょうしゃ,しせつ|各国は二人の代表者を送った。|
delegation|代表団、派遣団|A trade *delegation* visited Japan.|だいひょうだん,はけんだん|貿易の代表団が日本を訪れた。|
deliberation|熟慮、審議|After long *deliberation*, they chose a name.|じゅくりょ,しんぎ|長い熟慮の末、彼らは名前を選んだ。|
demotion|降格|His mistake led to a *demotion*.|こうかく|彼の失敗は降格につながった。|
denial|否定、否認|He shook his head in *denial*.|ひてい,ひにん|彼は否定して首を横に振った。|
dent|へこみ|There is a *dent* in the car door.||車のドアにへこみがある。|
departure|出発|Our *departure* was delayed by snow.|しゅっぱつ|私たちの出発は雪で遅れた。|
depiction|描写|The film is an accurate *depiction* of the war.|びょうしゃ|その映画は戦争を正確に描いている。|
deployment|配備、配置|The president ordered the *deployment* of troops.|はいび,はいち|大統領は軍隊の配備を命じた。|
deposit|預金、手付金|She paid a *deposit* on the apartment.|よきん,てつけきん|彼女はアパートの手付金を払った。|
depot|(大規模な)倉庫、車庫|The buses return to the *depot* at night.|だいきぼ,そうこ,しゃこ|バスは夜に車庫に戻る。|
depression|憂うつ、うつ病、不景気|He is getting help for *depression*.|ゆう,びょう,ふけいき|彼はうつ病の治療を受けている。|
descent|下ること、家系|The plane began its *descent*.|くだ,かけい|その飛行機は降下を始めた。|
designation|指定、任命|The town celebrated its *designation* as a heritage site.|してい,にんめい|その町は遺産としての指定を祝った。|
destination|目的地|We reached our *destination* before dark.|もくてきち|私たちは暗くなる前に目的地に着いた。|
destiny|運命|She believed it was her *destiny* to sing.|うんめい|彼女は歌うことが自分の運命だと信じていた。|
detachment|分離、無関心|He watched the argument with *detachment*.|ぶんり,むかんしん|彼はその口論を冷めた目で見ていた。|
detection|発見、探知|Early *detection* of the disease saves lives.|はっけん,たんち|病気の早期発見は命を救う。|
detective|刑事、探偵|The *detective* followed the man in the black coat.|けいじ,たんてい|刑事は黒いコートの男を追った。|
detention|拘束、留置、(罰としての)居残り|She got *detention* for being late.|こうそく,りゅうち,ばつ,いのこ|彼女は遅刻して居残りの罰を受けた。|
detour|回り道|We took a *detour* to avoid the traffic.|まわ,みち|私たちは渋滞を避けるために回り道をした。|
devastation|壊滅、荒廃|The earthquake left *devastation* behind.|かいめつ,こうはい|その地震は壊滅的な被害を残した。|
device|装置、機器|This *device* measures the temperature.|そうち,きき|この装置は温度を測る。|
diabetes|糖尿病|People with *diabetes* must watch their sugar intake.|とうにょうびょう|糖尿病の人は糖分の摂取に気をつけなければならない。|
diagnosis|診断|The doctor made a quick *diagnosis*.|しんだん|その医師は素早く診断した。|
diagram|図、図解|The *diagram* shows how the engine works.|ず,ずかい|その図はエンジンの仕組みを示している。|
dialect|方言|People here speak a local *dialect*.|ほうげん|ここの人々は地元の方言を話す。|
diameter|直径|The circle is ten centimeters in *diameter*.|ちょっけい|その円は直径10センチだ。|
diarrhea|下痢|The bad water gave him *diarrhea*.|げり|彼は悪い水を飲んで下痢をした。|
dictation|口述、書き取り|The teacher gave us a *dictation* test.|こうじゅつ,か,と|先生は私たちに書き取りのテストをした。|
dictator|独裁者|The *dictator* ruled the country for twenty years.|どくさいしゃ|その独裁者は20年間、国を支配した。|
digestion|消化|A short walk helps *digestion*.|しょうか|少し歩くと消化によい。|
diligence|勤勉さ|Her *diligence* impressed the teacher.|きんべん|彼女の勤勉さは先生を感心させた。|
dilution|薄めること、希釈|The *dilution* of the paint made the color lighter.|うす,きしゃく|絵の具を薄めたら色が明るくなった。|
dimension|寸法、次元|Please tell me the *dimensions* of the box.|すんぽう,じげん|その箱の寸法を教えてください。|
dinosaur|恐竜|Children love books about *dinosaurs*.|きょうりゅう|子供たちは恐竜の本が大好きだ。|
diploma|卒業証書、修了証書|She received her high school *diploma*.|そつぎょうしょうしょ,しゅうりょうしょうしょ|彼女は高校の卒業証書を受け取った。|
diplomat|外交官|The *diplomat* speaks five languages.|がいこうかん|その外交官は5か国語を話す。|
disadvantage|不利(な点)|Being short is a *disadvantage* in basketball.|ふり,てん|バスケットボールでは背が低いことは不利だ。|
disagreement|意見の不一致|They had a *disagreement* about money.|いけん,ふいっち|彼らはお金のことで意見が合わなかった。|
disarmament|軍縮、武装解除|The two leaders talked about nuclear *disarmament*.|ぐんしゅく,ぶそうかいじょ|二人の指導者は核軍縮について話し合った。|
disaster|災害、大失敗|The flood was a terrible *disaster*.|さいがい,だいしっぱい|その洪水はひどい災害だった。|
discipline|しつけ、規律|The school is known for its strict *discipline*.|きりつ|その学校は厳しい規律で知られている。|
disclosure|公表、暴露|The *disclosure* of the secret shocked everyone.|こうひょう,ばくろ|その秘密の公表はみんなに衝撃を与えた。|
discontent|不満|There was *discontent* among the workers.|ふまん|労働者たちの間に不満があった。|
discord|不一致、不和|Money caused *discord* in the family.|ふいっち,ふわ|お金が家族に不和をもたらした。|
discrimination|差別|The law forbids *discrimination* by age.|さべつ|その法律は年齢による差別を禁じている。|
disdain|(見下した)軽蔑、侮り|She looked at the cheap shoes with *disdain*.|みくだ,けいべつ,あなど|彼女は安い靴を見下すように見た。|
disgrace|不名誉、恥|His behavior brought *disgrace* on the team.|ふめいよ,はじ|彼の振る舞いはチームに恥をかかせた。|
disgust|(強い)嫌悪、むかつき|She turned away in *disgust*.|つよ,けんお|彼女はむかついて顔を背けた。|
dismay|狼狽、落胆|To my *dismay*, the train had already left.|ろうばい,らくたん|がっかりしたことに、列車はもう出てしまっていた。|
dismissal|解雇、却下|The workers protested the *dismissal* of their friend.|かいこ,きゃっか|労働者たちは仲間の解雇に抗議した。|
disorder|無秩序、(心身の)障害|He suffers from a sleep *disorder*.|むちつじょ,しんしん,しょうがい|彼は睡眠障害に苦しんでいる。|
displacement|強制退去、置き換え|The dam caused the *displacement* of many families.|きょうせいたいきょ,お,か|そのダムのために多くの家族が立ち退いた。|
dispute|論争、紛争|The *dispute* over the land lasted for years.|ろんそう,ふんそう|その土地をめぐる争いは何年も続いた。|
disruption|混乱、中断|The strike caused *disruption* to train services.|こんらん,ちゅうだん|そのストライキは列車の運行に混乱を引き起こした。|
dissolution|(契約・組織などの)解消、解散|The *dissolution* of the club made him sad.|けいやく,そしき,かいしょう,かいさん|クラブの解散は彼を悲しませた。|
distinction|区別、違い|There is a clear *distinction* between the two words.|くべつ,ちが|その二つの単語には明確な違いがある。|
distortion|ゆがみ、歪曲|The report is a *distortion* of the truth.|わいきょく|その報告は真実をゆがめたものだ。|
distraction|気を散らすもの、気晴らし|I work in the library to avoid *distractions*.|き,ち,きば|私は気が散らないように図書館で勉強する。|
distress|(精神的な)苦悩、嘆き|The lost child was in great *distress*.|せいしんてき,くのう,なげ|迷子の子供はひどく困っていた。|
disturbance|妨害、騒動|The noise was a *disturbance* to the class.|ぼうがい,そうどう|その音は授業の妨げになった。|
ditch|溝、排水路|The car slid into a *ditch*.|みぞ,はいすいろ|その車は溝に滑り落ちた。|
diversion|迂回(路)、気晴らし|Because of the roadwork, there is a *diversion*.|うかい,ろ,きば|道路工事のため、迂回路がある。|
division|分割、部門|She works in the sales *division*.|ぶんかつ,ぶもん|彼女は販売部門で働いている。|
divorce|離婚|Their marriage ended in *divorce*.|りこん|彼らの結婚は離婚に終わった。|
dock|(船の)波止場、埠頭|The ship arrived at the *dock*.|ふね,はとば,ふとう|その船は埠頭に着いた。|
doctorate|博士号|He received a *doctorate* in history.|はくしごう|彼は歴史学の博士号を取った。|
doctor's degree|博士の学位|She earned her *doctor's degree* in physics.|はかせ,がくい|彼女は物理学の博士の学位を取った。|
domain|領域、分野|Computers are not my *domain*.|りょういき,ぶんや|コンピューターは私の専門分野ではない。|
domestication|家畜化、飼いならすこと|The *domestication* of the horse changed travel.|かちくか,か|馬の家畜化は旅のあり方を変えた。|
dominance|優勢、支配|The team kept its *dominance* for years.|ゆうせい,しはい|そのチームは何年も優位を保った。|
domination|支配、統治|The country fought against foreign *domination*.|しはい,とうち|その国は外国の支配と闘った。|
donation|寄付(金)|The museum relies on *donations*.|きふ,きん|その博物館は寄付金に頼っている。|
donkey|ロバ|The *donkey* carried the bags up the hill.||ロバが荷物を丘の上まで運んだ。|
doom|(悪い)運命、破滅|The hero escaped his *doom*.|わる,うんめい,はめつ|その英雄は悲運を免れた。|
dormitory|寮、寄宿舎|First-year students live in the *dormitory*.|りょう,きしゅくしゃ|1年生は寮に住んでいる。|
down payment|頭金|They made a *down payment* on a house.|あたまきん|彼らは家の頭金を払った。|
downfall|没落、失脚|Greed led to the king's *downfall*.|ぼつらく,しっきゃく|欲張りがその王の没落を招いた。|
downside|マイナス面、不利な面|The *downside* of the job is the long hours.|めん,ふり,めん|その仕事のマイナス面は勤務時間の長さだ。|
downturn|(景気の)悪化、下降|The shop closed during the economic *downturn*.|けいき,あっか,かこう|その店は景気が悪化したときに閉店した。|
draft|下書き、草案|I finished the first *draft* of my essay.|したが,そうあん|私は作文の最初の下書きを終えた。|
drainage|排水(設備)|The field has poor *drainage*.|はいすい,せつび|その畑は水はけが悪い。|
drizzle|霧雨|We walked home in the *drizzle*.|きりさめ|私たちは霧雨の中を歩いて帰った。|
drought|干ばつ|The *drought* killed most of the crops.|かん|干ばつで作物のほとんどが枯れた。|
due date|締切日、出産予定日|The *due date* for the report is Friday.|しめきりび,しゅっさんよていび|報告書の締切日は金曜日だ。|
dumping|(ごみの)投棄、不当廉売|The *dumping* of garbage here is illegal.|とうき,ふとうれんばい|ここにごみを捨てることは違法だ。|
duplication|複製、重複|We should avoid *duplication* of work.|ふくせい,ちょうふく|私たちは仕事の重複を避けるべきだ。|
durability|耐久性|These boots are famous for their *durability*.|たいきゅうせい|このブーツは耐久性で有名だ。|
duration|継続期間|Please stay seated for the *duration* of the flight.|けいぞくきかん|飛行中はずっと席に着いていてください。|
earthworm|ミミズ|*Earthworms* are good for the soil.||ミミズは土によい。|
eccentricity|奇抜さ、奇行|His *eccentricity* made him famous.|きばつ,きこう|その奇抜さで彼は有名になった。|
ecosystem|生態系|The new fish harmed the lake's *ecosystem*.|せいたいけい|新しい魚が湖の生態系に害を与えた。|
ecstasy|有頂天、恍惚|She jumped up and down in *ecstasy*.|うちょうてん,こうこつ|彼女は有頂天になって飛び跳ねた。|
editor|編集者|The *editor* corrected the spelling mistakes.|へんしゅうしゃ|編集者はつづりの間違いを直した。|
editorial|社説|The newspaper published an *editorial* on education.|しゃせつ|その新聞は教育についての社説を載せた。|
eel|ウナギ|Grilled *eel* is popular in Japan in summer.||日本では夏にウナギのかば焼きが人気だ。|
efficiency|効率、能率|The new machine improved the *efficiency* of the factory.|こうりつ,のうりつ|新しい機械は工場の効率を高めた。|
ejection|放出、追放|The *ejection* of the player shocked the fans.|ほうしゅつ,ついほう|その選手の退場はファンに衝撃を与えた。|
elaboration|詳しく述べること、入念な仕上げ|The plan needs further *elaboration*.|くわ,の,にゅうねん,しあ|その計画はもっと詳しい説明が必要だ。|
electrode|電極|The doctor placed *electrodes* on his chest.|でんきょく|医師は彼の胸に電極をつけた。|
element|要素、元素|Trust is a key *element* of friendship.|ようそ,げんそ|信頼は友情の大切な要素だ。|
elevation|海抜、高さ|The village is at an *elevation* of 1,500 meters.|かいばつ,たか|その村は海抜1500メートルの所にある。|
eligibility|適格性、資格|They checked his *eligibility* to vote.|てきかくせい,しかく|彼らは彼の投票する資格を確認した。|
elimination|除去、排除|The *elimination* of the disease took years.|じょきょ,はいじょ|その病気をなくすのに何年もかかった。|
elk|ヘラジカ|We saw an *elk* in the forest.||私たちは森でヘラジカを見た。|
eloquence|雄弁|His *eloquence* moved the crowd.|ゆうべん|彼の雄弁さは群衆の心を動かした。|
embassy|大使館|I went to the *embassy* to get a visa.|たいしかん|私はビザを取るために大使館へ行った。|
emergence|出現|The *emergence* of the internet changed our lives.|しゅつげん|インターネットの出現は私たちの生活を変えた。|
emigrant|(他国への)移民、移住者|The ship was full of *emigrants* to America.|たこく,いみん,いじゅうしゃ|その船はアメリカへの移民でいっぱいだった。|
emigration|(他国への)移住|Poverty led to mass *emigration*.|たこく,いじゅう|貧困が大量の国外移住につながった。|
emissary|使者、密使|The king sent an *emissary* to the enemy.|ししゃ,みっし|王は敵に使者を送った。|
emission|排出、放射|The city wants to reduce carbon *emissions*.|はいしゅつ,ほうしゃ|その都市は炭素の排出を減らしたいと考えている。|
empathy|共感、感情移入|Good nurses have *empathy* for their patients.|きょうかん,かんじょういにゅう|よい看護師は患者に共感する心を持っている。|
emphasis|強調、重点|The school puts *emphasis* on sports.|きょうちょう,じゅうてん|その学校はスポーツに重点を置いている。|
empowerment|権限の付与、力をつけること|The program supports the *empowerment* of women.|けんげん,ふよ,ちから|その計画は女性が力をつけることを支援している。|
emulation|模倣、張り合うこと|Her courage is worthy of *emulation*.|もほう,は,あ|彼女の勇気は見習うに値する。|
enactment|(法律の)制定|The *enactment* of the law took two years.|ほうりつ,せいてい|その法律の制定には2年かかった。|
enchantment|魅惑、魔法|The children watched the snow with *enchantment*.|みわく,まほう|子供たちはうっとりして雪を見つめた。|
enclosure|囲われた場所、同封物|The goats are kept in a small *enclosure*.|かこ,ばしょ,どうふうぶつ|ヤギは小さな囲いの中で飼われている。|
endeavor|(真剣な)努力、試み|We wish you success in your new *endeavor*.|しんけん,どりょく,こころ|あなたの新しい試みが成功することを願っています。|
endorsement|支持、承認|The candidate won the *endorsement* of the mayor.|しじ,しょうにん|その候補者は市長の支持を得た。|
endowment|(財団などへの)寄付金、基金|The university received a large *endowment*.|ざいだん,きふきん,ききん|その大学は多額の寄付金を受け取った。|
endurance|忍耐力、持久力|Running a marathon requires *endurance*.|にんたいりょく,じきゅうりょく|マラソンを走るには持久力が必要だ。|
enforcement|(法律などの)施行|The city needs stricter *enforcement* of traffic rules.|ほうりつ,しこう|その都市には交通規則のより厳しい取り締まりが必要だ。|
engagement|婚約、(会う)約束|They announced their *engagement* at the party.|こんやく,あ,やくそく|彼らはパーティーで婚約を発表した。|
enrichment|豊かにすること、充実|Travel is an *enrichment* of life.|ゆた,じゅうじつ|旅は人生を豊かにするものだ。|
enrollment|入学(者数)、登録(者数)|The school's *enrollment* is falling.|にゅうがく,しゃすう,とうろく,しゃすう|その学校の入学者数は減っている。|
entanglement|もつれ、巻き込まれること|Fishing nets cause the *entanglement* of dolphins.|ま,こ|漁網にイルカが絡まることがある。|
enthusiasm|熱意、熱狂|She spoke about the project with *enthusiasm*.|ねつい,ねっきょう|彼女はその計画について熱意を込めて話した。|
enthusiast|熱狂的な愛好者、ファン|He is a train *enthusiast*.|ねっきょうてき,あいこうしゃ|彼は熱狂的な鉄道ファンだ。|
entitlement|(受ける)権利、資格|You have an *entitlement* to ten days of vacation.|う,けんり,しかく|あなたには10日間の休暇を取る権利がある。|
entrepreneur|起業家|The young *entrepreneur* started a food company.|きぎょうか|その若い起業家は食品会社を始めた。|
envelope|封筒|She wrote the address on the *envelope*.|ふうとう|彼女は封筒に住所を書いた。|
envoy|使節、特使|The UN sent a special *envoy* to the region.|しせつ,とくし|国連はその地域に特使を送った。|
envy|ねたみ、羨望|He looked at the new bike with *envy*.|せんぼう|彼は新しい自転車をうらやましそうに見た。|
equality|平等|They fought for *equality* between men and women.|びょうどう|彼らは男女の平等のために闘った。|
equation|方程式|She solved the *equation* in one minute.|ほうていしき|彼女はその方程式を1分で解いた。|
equator|赤道|The *equator* passes through Brazil.|せきどう|赤道はブラジルを通っている。|
equivalence|同等、等価|He explained the *equivalence* of the two terms.|どうとう,とうか|彼はその二つの用語が同等であることを説明した。|
era|時代|The invention marked the start of a new *era*.|じだい|その発明は新しい時代の始まりを示した。|
eradication|根絶|The goal is the *eradication* of poverty.|こんぜつ|目標は貧困の根絶だ。|
erosion|浸食|Trees prevent soil *erosion*.|しんしょく|木は土壌の浸食を防ぐ。|
errand|使い走り、用事|She went out to run an *errand* for her mother.|つか,はし,ようじ|彼女は母親のお使いで出かけた。|
eruption|噴火|The *eruption* destroyed the village.|ふんか|その噴火は村を破壊した。|
esteem|(高い評価による)尊敬、尊重|Her students hold her in high *esteem*.|たか,ひょうか,そんけい,そんちょう|生徒たちは彼女をとても尊敬している。|
estimation|見積もり、判断|In my *estimation*, he is the best player.|みつ,はんだん|私の判断では、彼が最高の選手だ。|
eternity|永遠|The wait seemed like an *eternity*.|えいえん|待ち時間は永遠のように思えた。|
ethnicity|民族性|People of every *ethnicity* live here.|みんぞくせい|ここにはあらゆる民族の人々が住んでいる。|
evacuation|避難|The mayor ordered the *evacuation* of the town.|ひなん|市長は町からの避難を命じた。|
evaluation|評価|The teacher gave me a good *evaluation*.|ひょうか|先生は私によい評価をくれた。|
evaporation|蒸発|*Evaporation* turns water into vapor.|じょうはつ|蒸発によって水は水蒸気になる。|
evasion|(義務などを)逃れること、回避|He was arrested for tax *evasion*.|ぎむ,のが,かいひ|彼は脱税で逮捕された。|
evolution|進化|Darwin studied the *evolution* of animals.|しんか|ダーウィンは動物の進化を研究した。|
exaggeration|誇張|It is no *exaggeration* to call him a genius.|こちょう|彼を天才と呼んでも誇張ではない。|
excavation|発掘|The *excavation* uncovered an ancient road.|はっくつ|その発掘で古代の道が見つかった。|
excellence|優秀さ、卓越|The school won an award for *excellence*.|ゆうしゅう,たくえつ|その学校は優秀さをたたえる賞を受けた。|
exception|例外|There is an *exception* to every rule.|れいがい|どんな規則にも例外がある。|
excerpt|抜粋|She read an *excerpt* from her new novel.|ばっすい|彼女は新しい小説の抜粋を読んだ。|
excess|過剰、超過|An *excess* of salt is bad for you.|かじょう,ちょうか|塩分の取りすぎは体に悪い。|
exclamation|感嘆(の言葉)、叫び|He gave an *exclamation* of surprise.|かんたん,ことば,さけ|彼は驚きの叫び声を上げた。|
execution|処刑、実行|The *execution* of the plan was perfect.|しょけい,じっこう|その計画の実行は完璧だった。|
executive|(企業の)重役、幹部|She is an *executive* at a bank.|きぎょう,じゅうやく,かんぶ|彼女は銀行の重役だ。|
exemption|(義務などの)免除|Low-income families get a tax *exemption*.|ぎむ,めんじょ|収入の少ない家庭は税金の免除を受けられる。|
exertion|(激しい)努力、(力の)行使|He was tired after the *exertion* of climbing.|はげ,どりょく,ちから,こうし|彼は懸命に登って疲れていた。|
exile|(国外への)追放、亡命(者)|The former king lived in *exile*.|こくがい,ついほう,ぼうめい,しゃ|その元国王は亡命生活を送った。|
existence|存在、生存|Do you believe in the *existence* of aliens?|そんざい,せいぞん|宇宙人の存在を信じますか。|
expenditure|支出、経費|The city cut its *expenditure* on roads.|ししゅつ,けいひ|市は道路への支出を減らした。|
expertise|専門的知識(技術)|We need someone with computer *expertise*.|せんもんてきちしき,ぎじゅつ|コンピューターの専門知識を持つ人が必要だ。|
expiration|(期限などの)満了、期限切れ|Check the *expiration* date on the milk.|きげん,まんりょう,きげんぎ|牛乳の賞味期限を確かめなさい。|
exploitation|搾取、開発|The law protects children from *exploitation*.|さくしゅ,かいはつ|その法律は子供を搾取から守っている。|
explosion|爆発|The *explosion* was heard five miles away.|ばくはつ|その爆発は5マイル離れた所でも聞こえた。|
exposure|(危険などに)さらされること、暴露|Avoid long *exposure* to the sun.|きけん,ばくろ|長い時間、日光にさらされるのは避けなさい。|
expressway|高速道路|The *expressway* is crowded on weekends.|こうそくどうろ|その高速道路は週末に混む。|
expulsion|除名、追放|Cheating may lead to *expulsion* from school.|じょめい,ついほう|カンニングをすると退学になることがある。|
extension|延長、拡張、内線|I asked for an *extension* of the deadline.|えんちょう,かくちょう,ないせん|私は締め切りの延長を頼んだ。|
extermination|駆除、皆殺し|The company handles the *extermination* of insects.|くじょ,みなごろ|その会社は害虫の駆除を扱っている。|
extinction|絶滅|The tiger is in danger of *extinction*.|ぜつめつ|トラは絶滅の危機にある。|
eyesight|視力|Carrots are said to be good for your *eyesight*.|しりょく|ニンジンは視力によいと言われている。|
fabrication|でっち上げ、捏造|The whole story was a *fabrication*.|あ,ねつぞう|その話は全部でっち上げだった。|
facade|(建物の)正面、見せかけ|The building has a beautiful stone *facade*.|たてもの,しょうめん,み|その建物は正面が美しい石造りだ。|
facilitator|(会議などの)進行役|The *facilitator* asked everyone to share ideas.|かいぎ,しんこうやく|進行役は全員に意見を出すよう求めた。|
facility|施設、設備|The town has good sports *facilities*.|しせつ,せつび|その町にはよいスポーツ施設がある。|
faculty|(大学の)教授陣、学部、才能|The law *faculty* has twenty professors.|だいがく,きょうじゅじん,がくぶ,さいのう|法学部には20人の教授がいる。|
faith|信頼、信仰|I have *faith* in my doctor.|しんらい,しんこう|私は自分の医者を信頼している。|
falsification|改ざん、偽造|He lost his job for the *falsification* of data.|かい,ぎぞう|彼はデータの改ざんで職を失った。|
fame|名声|The movie brought her *fame*.|めいせい|その映画は彼女に名声をもたらした。|
fanatic|狂信者、熱狂的なファン|My brother is a baseball *fanatic*.|きょうしんしゃ,ねっきょうてき|私の兄は熱狂的な野球ファンだ。|
fascination|魅了、魅力|He has a *fascination* with trains.|みりょう,みりょく|彼は電車に夢中だ。|
fatality|(事故などによる)死者|There were no *fatalities* in the accident.|じこ,ししゃ|その事故に死者はいなかった。|
fault|責任、欠点|It was my *fault* that we were late.|せきにん,けってん|私たちが遅れたのは私の責任だった。|
feasibility|実現可能性|They studied the *feasibility* of the plan.|じつげんかのうせい|彼らはその計画の実現可能性を調べた。|
feast|ごちそう、祝宴|The villagers prepared a *feast* for the guests.|しゅくえん|村人たちは客のためにごちそうを用意した。|
federation|連邦、連盟|The *federation* has members from twelve countries.|れんぽう,れんめい|その連盟には12か国の会員がいる。|
ferocity|どう猛さ、残忍さ|The *ferocity* of the storm surprised us.|もう,ざんにん|私たちは嵐の激しさに驚いた。|
fertility|(土地の)肥沃さ、繁殖力|The river adds to the *fertility* of the land.|とち,ひよく,はんしょくりょく|その川は土地をさらに肥沃にしている。|
fertilizer|肥料|The farmer spread *fertilizer* on the field.|ひりょう|農夫は畑に肥料をまいた。|
fiber|繊維|Vegetables contain a lot of *fiber*.|せんい|野菜には繊維が多く含まれている。|
finale|フィナーレ、終幕|All the singers appeared in the *finale*.|しゅうまく|フィナーレには歌手全員が登場した。|
finance|財政、金融|She is studying *finance* at college.|ざいせい,きんゆう|彼女は大学で金融を学んでいる。|
first aid|応急手当|He gave *first aid* to the injured man.|おうきゅうてあて|彼はけがをした男性に応急手当をした。|
flattery|お世辞|He won her over with *flattery*.|せじ|彼はお世辞で彼女の機嫌を取った。|
flock|(鳥・羊などの)群れ|A *flock* of birds flew over the lake.|とり,ひつじ,む|鳥の群れが湖の上を飛んでいった。|
flood|洪水|The *flood* damaged many homes.|こうずい|その洪水で多くの家が被害を受けた。|
fluency|流ちょうさ|His *fluency* in English is impressive.|りゅう|彼の英語の流ちょうさは見事だ。|
fluid|流体、液体|Drink plenty of *fluids* when you have a fever.|りゅうたい,えきたい|熱があるときは水分をたっぷり取りなさい。|
fluoride|フッ化物|This toothpaste contains *fluoride*.|かぶつ|この歯磨き粉にはフッ化物が含まれている。|
foe|敵、かたき|The two men were once bitter *foes*.|てき|その二人の男はかつて激しい敵同士だった。|
folklore|民間伝承、民話|The story comes from Irish *folklore*.|みんかんでんしょう,みんわ|その話はアイルランドの民間伝承から来ている。|
forecast|予報、予測|The weather *forecast* says it will rain.|よほう,よそく|天気予報では雨が降ると言っている。|
foresight|先見の明|She had the *foresight* to bring an umbrella.|せんけん,めい|彼女には傘を持ってくる先見の明があった。|
forgery|偽造(品)、贋作|The painting was a clever *forgery*.|ぎぞう,ひん,がんさく|その絵は巧みな偽造品だった。|
fortune|財産、運|He made a *fortune* in oil.|ざいさん,うん|彼は石油で財産を築いた。|
fossil|化石|They found a *fossil* of an ancient fish.|かせき|彼らは古代の魚の化石を見つけた。|
fossil fuel|化石燃料|Burning *fossil fuels* warms the planet.|かせきねんりょう|化石燃料を燃やすと地球が暖まる。|
fountain|噴水、泉|Children played around the *fountain*.|ふんすい,いずみ|子供たちは噴水の周りで遊んだ。|
fraction|わずかな部分、分数|Only a *fraction* of the work is finished.|ぶぶん,ぶんすう|仕事はほんの一部しか終わっていない。|
fracture|骨折、ひび|The X-ray showed a *fracture* in his arm.|こっせつ|レントゲンで彼の腕に骨折が見つかった。|
fragment|破片、断片|She picked up the *fragments* of the broken cup.|はへん,だんぺん|彼女は割れたカップの破片を拾った。|
fragrance|芳香、香り|The *fragrance* of roses filled the air.|ほうこう,かお|バラの香りがあたりに漂っていた。|
frailty|もろさ、虚弱|His *frailty* makes it hard for him to walk.|きょじゃく|彼は体が弱くて歩くのが難しい。|
freight|貨物(輸送)|The train carries *freight*, not passengers.|かもつ,ゆそう|その列車は乗客ではなく貨物を運ぶ。|
frost|霜|The grass was white with *frost*.|しも|草は霜で白くなっていた。|
frustration|欲求不満、挫折感|She threw down her pen in *frustration*.|よっきゅうふまん,ざせつかん|彼女はいらいらしてペンを投げ出した。|
fungus|菌類、カビ|A mushroom is a kind of *fungus*.|きんるい|キノコは菌類の一種だ。|
fury|激しい怒り、激怒|His eyes were full of *fury*.|はげ,いか,げきど|彼の目は激しい怒りに満ちていた。|
fusion|融合|The band plays a *fusion* of jazz and rock.|ゆうごう|そのバンドはジャズとロックを融合させた音楽を演奏する。|
fuss|空騒ぎ、大騒ぎ|Don't make a *fuss* about such a small thing.|からさわ,おおさわ|そんな小さなことで大騒ぎしないで。|
futility|無益、無駄|He realized the *futility* of arguing with her.|むえき,むだ|彼は彼女と言い争うことの無益さを悟った。|
galaxy|銀河|There are billions of stars in our *galaxy*.|ぎんが|私たちの銀河には何十億もの星がある。|
gale|(激しい)強風|The *gale* knocked down several trees.|はげ,きょうふう|その強風で何本かの木が倒れた。|
gangster|暴力団員、ギャングの一員|He played a *gangster* in the film.|ぼうりょくだんいん,いちいん|彼はその映画でギャングの役を演じた。|
garment|衣服、衣料品|This *garment* must be washed by hand.|いふく,いりょうひん|この衣服は手で洗わなければならない。|
gender|(社会的な)性、ジェンダー|The rules are the same for every *gender*.|しゃかいてき,せい|規則はどの性別でも同じだ。|
gene|遺伝子|Eye color is decided by your *genes*.|いでんし|目の色は遺伝子で決まる。|
generalization|一般化|It is dangerous to make *generalizations* about people.|いっぱんか|人について一般化するのは危険だ。|
generation|世代|This ring has been passed down for *generations*.|せだい|この指輪は何世代にもわたって受け継がれてきた。|
generosity|気前のよさ、寛大さ|We were grateful for her *generosity*.|きまえ,かんだい|私たちは彼女の気前のよさに感謝した。|
germ|細菌、ばい菌|Washing your hands kills *germs*.|さいきん,きん|手を洗うとばい菌が死ぬ。|
glimpse|ちらっと見えること、一見|I caught a *glimpse* of the famous actor.|み,いっけん|私はその有名な俳優をちらっと見た。|
gloom|暗がり、憂うつ|A lamp shone in the *gloom*.|くら,ゆう|暗がりの中でランプが光っていた。|
gloss|つや、光沢|The wood has a beautiful *gloss*.|こうたく|その木材には美しいつやがある。|
glossary|用語集|There is a *glossary* at the back of the book.|ようごしゅう|その本の後ろに用語集がある。|
goods|商品、品物|The store sells sporting *goods*.|しょうひん,しなもの|その店はスポーツ用品を売っている。|
gradation|段階的な変化、グラデーション|The sky showed a *gradation* from blue to orange.|だんかいてき,へんか|空は青からオレンジ色へと少しずつ変化していた。|
graffiti|(壁などの)落書き|The wall was covered with *graffiti*.|かべ,らくが|その壁は落書きで覆われていた。|
grain|穀物、粒|The farmers store *grain* in this building.|こくもつ,つぶ|農家の人たちはこの建物に穀物を蓄えている。|
gratitude|感謝(の気持ち)|I want to express my *gratitude* to everyone.|かんしゃ,きも|皆さんに感謝の気持ちを伝えたいです。|
gratuity|心づけ、チップ|A *gratuity* is included in the bill.|こころ|その請求書には心づけが含まれている。|
graveyard|墓地|The old church has a small *graveyard*.|ぼち|その古い教会には小さな墓地がある。|
gravitation|引力、重力作用|Newton discovered the law of *gravitation*.|いんりょく,じゅうりょくさよう|ニュートンは引力の法則を発見した。|
gravity|重力、重大さ|*Gravity* is weaker on the moon.|じゅうりょく,じゅうだい|月では重力がもっと弱い。|
greenhouse effect|温室効果|The *greenhouse effect* keeps the earth warm.|おんしつこうか|温室効果は地球を暖かく保っている。|
gross domestic product|国内総生産|The country's *gross domestic product* rose by two percent.|こくないそうせいさん|その国の国内総生産は2パーセント増えた。|
ground water|地下水|The village depends on *ground water*.|ちかすい|その村は地下水に頼っている。|
guardian|保護者、後見人|His aunt became his legal *guardian*.|ほごしゃ,こうけんにん|彼のおばが法律上の保護者になった。|
guilt|罪悪感、有罪|She felt a deep sense of *guilt*.|ざいあくかん,ゆうざい|彼女は深い罪悪感を抱いた。|
gull|カモメ|A *gull* stole my sandwich on the beach.||浜辺でカモメが私のサンドイッチを盗んだ。|
gust|(突然の)強い風、突風|A *gust* of wind blew his hat off.|とつぜん,つよ,かぜ,とっぷう|突然の強い風が彼の帽子を吹き飛ばした。|
gut|消化管、根性|Healthy food is good for your *gut*.|しょうかかん,こんじょう|健康的な食べ物は腸によい。|
gymnastics|体操(競技)|She has been doing *gymnastics* since she was five.|たいそう,きょうぎ|彼女は5歳から体操をしている。|
habit|習慣、癖|He has a *habit* of biting his nails.|しゅうかん,くせ|彼には爪をかむ癖がある。|
hail|あられ、ひょう|The *hail* damaged the roof of the car.||ひょうが車の屋根を傷つけた。|
harassment|嫌がらせ|The company has strict rules against *harassment*.|いや|その会社には嫌がらせを禁じる厳しい規則がある。|
hare|野ウサギ|The *hare* ran across the field.|の|野ウサギが野原を走って横切った。|
harvest|収穫(期)|The whole village helps with the *harvest*.|しゅうかく,き|村全体で収穫を手伝う。|
haven|避難所、安息の地|The island is a *haven* for birds.|ひなんしょ,あんそく,ち|その島は鳥たちにとって安息の地だ。|
hazard|危険(要素)|The broken step is a *hazard*.|きけん,ようそ|その壊れた段は危険だ。|
heap|(乱雑に積み重なった)山|There was a *heap* of dirty clothes on the floor.|らんざつ,つ,かさ,やま|床に汚れた服の山があった。|
hemp|麻、大麻|The rope is made of *hemp*.|あさ,たいま|そのロープは麻でできている。|
herbivore|草食動物|The elephant is a huge *herbivore*.|そうしょくどうぶつ|ゾウは巨大な草食動物だ。|
herd|(牛などの)群れ|A *herd* of cows blocked the road.|うし,む|牛の群れが道をふさいでいた。|
heredity|遺伝|Height is partly decided by *heredity*.|いでん|身長は一部、遺伝で決まる。|
heritage|(文化的な)遺産|The temple is part of our cultural *heritage*.|ぶんかてき,いさん|その寺は私たちの文化遺産の一部だ。|
hesitation|ためらい|She answered without *hesitation*.||彼女はためらうことなく答えた。|
hibernation|冬眠|Bears come out of *hibernation* in spring.|とうみん|クマは春に冬眠から覚める。|
hindrance|妨げ、邪魔(物)|His old shoes were a *hindrance* on the hike.|さまた,じゃま,もの|ハイキングでは古い靴が彼の妨げになった。|
hinge|ちょうつがい|The door *hinge* needs oil.||そのドアのちょうつがいには油が必要だ。|
holly|セイヨウヒイラギ|We decorated the door with *holly*.||私たちはヒイラギでドアを飾った。|
honesty|正直さ|I respect him for his *honesty*.|しょうじき|私は彼の正直さを尊敬している。|
horizon|地平線、水平線|The sun sank below the *horizon*.|ちへいせん,すいへいせん|太陽が地平線の下に沈んだ。|
horror|恐怖|She screamed in *horror*.|きょうふ|彼女は恐怖で悲鳴を上げた。|
hospitality|(手厚い)もてなし、歓待|Thank you for your *hospitality*.|てあつ,かんたい|手厚いおもてなしをありがとうございます。|
hostility|敵意、敵対|He showed open *hostility* toward me.|てきい,てきたい|彼は私にあからさまな敵意を示した。|
human resources|人的資源、人事部|Send your application to *human resources*.|じんてきしげん,じんじぶ|申込書は人事部に送ってください。|
HR|人事部(略語)|She works in the *HR* department.|じんじぶ,りゃくご|彼女は人事部で働いている。|
humanity|人類、人間性|Climate change is a threat to all *humanity*.|じんるい,にんげんせい|気候変動は全人類にとって脅威だ。|
humidity|湿度、湿気|The *humidity* is very high in summer.|しつど,しっけ|夏は湿度がとても高い。|
humiliation|屈辱、恥|Losing by ten goals was a *humiliation*.|くつじょく,はじ|10点差で負けたのは屈辱だった。|
hump|(ラクダなどの)こぶ|A camel stores fat in its *hump*.||ラクダはこぶに脂肪を蓄える。|
hurdle|(乗り越えるべき)障害、ハードル|Language was the first *hurdle* for him.|の,こ,しょうがい|言葉が彼にとって最初の障害だった。|
hybrid|雑種、混成物|A mule is a *hybrid* of a horse and a donkey.|ざっしゅ,こんせいぶつ|ラバは馬とロバの雑種だ。|
hydroelectricity|水力電気|The country gets most of its power from *hydroelectricity*.|すいりょくでんき|その国は電力の大部分を水力電気から得ている。|
hydrogen|水素|*Hydrogen* is the lightest element.|すいそ|水素は最も軽い元素だ。|
hydropower|水力(発電)|*Hydropower* does not produce smoke.|すいりょく,はつでん|水力発電は煙を出さない。|
hypocrisy|偽善|She was angry at his *hypocrisy*.|ぎぜん|彼女は彼の偽善に怒っていた。|
hypocrite|偽善者|He is a *hypocrite* who never follows his own advice.|ぎぜんしゃ|彼は自分の助言に決して従わない偽善者だ。|
hypothesis|仮説|The experiment supported her *hypothesis*.|かせつ|その実験は彼女の仮説を裏づけた。|
hysteria|ヒステリー、異常な興奮|The rumor caused *hysteria* in the town.|いじょう,こうふん|そのうわさは町に異常な興奮を引き起こした。|
idealism|理想主義|His youthful *idealism* never faded.|りそうしゅぎ|彼の若いころの理想主義は決して消えなかった。|
identification|身元確認、身分証明|Please show me some *identification*.|みもとかくにん,みぶんしょうめい|身分証明書を見せてください。|
identity|身元、独自性|The police do not know the man's *identity*.|みもと,どくじせい|警察はその男の身元を知らない。|
ignition|点火(装置)|He turned the key in the *ignition*.|てんか,そうち|彼は点火装置に差した鍵を回した。|
ignorance|無知|His remark showed his *ignorance*.|むち|彼の発言は無知を示していた。|
illiteracy|読み書きができないこと、非識字|The program aims to end *illiteracy*.|よ,か,ひしきじ|その計画は読み書きのできない人をなくすことを目指している。|
illustration|挿絵、実例|The book has beautiful *illustrations*.|さしえ,じつれい|その本には美しい挿絵がある。|
imitation|模倣、模造品|The bag is a cheap *imitation*.|もほう,もぞうひん|そのかばんは安い模造品だ。|
immersion|没頭、浸すこと|*Immersion* in the culture helped him learn the language.|ぼっとう,ひた|その文化にどっぷり浸ることが、彼の言語学習に役立った。|
immigrant|(他国からの)移民|The city has many *immigrants* from Asia.|たこく,いみん|その都市にはアジアからの移民が多い。|
immigration|(他国からの)移住、入国管理|We waited an hour at *immigration*.|たこく,いじゅう,にゅうこくかんり|私たちは入国審査で1時間待った。|
immortality|不死、不滅|The king searched for *immortality*.|ふし,ふめつ|その王は不死を求めた。|
immunity|免疫、免除|The vaccine gives you *immunity* for ten years.|めんえき,めんじょ|そのワクチンで10年間、免疫ができる。|
impairment|(身体機能の)障害|The school helps children with hearing *impairments*.|しんたいきのう,しょうがい|その学校は聴覚に障害のある子供を支援している。|
impasse|(交渉の)行き詰まり、袋小路|The talks have reached an *impasse*.|こうしょう,い,づ,ふくろこうじ|その話し合いは行き詰まった。|
impediment|障害、妨げ|Lack of money was an *impediment* to the plan.|しょうがい,さまた|資金不足がその計画の妨げだった。|
implementation|実行、実施|The *implementation* of the plan will take a year.|じっこう,じっし|その計画の実施には1年かかるだろう。|
implication|(予想される)影響、含意|Think about the *implications* of your decision.|よそう,えいきょう,がんい|自分の決定がもたらす影響を考えなさい。|
importance|重要性|She understands the *importance* of sleep.|じゅうようせい|彼女は睡眠の重要性を理解している。|
imposition|(税などを)課すこと、押しつけ|People protested the *imposition* of a new tax.|ぜい,か,お|人々は新しい税を課すことに抗議した。|
impression|印象|He made a good *impression* at the interview.|いんしょう|彼は面接でよい印象を与えた。|
imprisonment|投獄、禁固|He was sentenced to two years of *imprisonment*.|とうごく,きんこ|彼は2年間の禁固刑を言い渡された。|
improvisation|即興(演奏)|Jazz musicians are good at *improvisation*.|そっきょう,えんそう|ジャズの演奏家は即興が得意だ。|
impulse|(突然の)衝動|I bought the hat on *impulse*.|とつぜん,しょうどう|私は衝動的にその帽子を買った。|
inception|(組織などの)発足、開始|She has worked here since the company's *inception*.|そしき,ほっそく,かいし|彼女は会社の創立以来ここで働いている。|
incidence|(病気・犯罪などの)発生率|The *incidence* of the disease is falling.|びょうき,はんざい,はっせいりつ|その病気の発生率は下がっている。|
incident|出来事、事件|The police are looking into the *incident*.|できごと,じけん|警察はその事件を調べている。|
inclination|(~したい)気持ち、傾向|He has no *inclination* to study.|きも,けいこう|彼には勉強する気がない。|
inclusion|含めること、包含|She was happy about her *inclusion* on the team.|ふく,ほうがん|彼女はチームに加えられて喜んだ。|
indication|兆候、しるし|There is no *indication* that it will rain.|ちょうこう|雨が降る兆候はない。|
indifference|無関心|His *indifference* to the news surprised me.|むかんしん|その知らせに対する彼の無関心さに私は驚いた。|
indigestion|消化不良|Eating too fast gives me *indigestion*.|しょうかふりょう|私は早食いをすると消化不良になる。|
indulgence|ふけること、甘やかし|Chocolate is my only *indulgence*.|あま|チョコレートは私の唯一のぜいたくだ。|
industrialization|工業化、産業化|*Industrialization* changed the way people lived.|こうぎょうか,さんぎょうか|工業化は人々の暮らし方を変えた。|
inefficiency|非効率|The boss complained about the *inefficiency* of the system.|ひこうりつ|上司はその仕組みの効率の悪さに不満を言った。|
inequality|不平等|The government must reduce income *inequality*.|ふびょうどう|政府は所得の不平等を減らさなければならない。|
infamy|悪名、不名誉な行い|The date will live in *infamy*.|あくめい,ふめいよ,おこな|その日付は汚名とともに記憶されるだろう。|
infancy|幼児期、初期段階|She was often sick in her *infancy*.|ようじき,しょきだんかい|彼女は幼児期によく病気をした。|
infant|乳児、幼児|The *infant* slept in his mother's arms.|にゅうじ,ようじ|その乳児は母親の腕の中で眠っていた。|
infection|感染(症)|He has an ear *infection*.|かんせん,しょう|彼は耳の感染症にかかっている。|
infertility|不妊、(土地の)不毛|*Infertility* of the soil forced the farmers to move.|ふにん,とち,ふもう|土地がやせていて、農民たちは移り住むしかなかった。|
infinity|無限|The universe seems to go on to *infinity*.|むげん|宇宙は無限に続いているように見える。|
inflammation|炎症|This medicine reduces *inflammation*.|えんしょう|この薬は炎症を抑える。|
inflation|インフレーション、物価上昇|*Inflation* has made food more expensive.|ぶっかじょうしょう|インフレーションで食べ物が高くなった。|
influence|影響(力)|Her teacher had a great *influence* on her.|えいきょう,ちから|先生は彼女に大きな影響を与えた。|
influx|(人・物の)流入、殺到|The town saw an *influx* of tourists.|ひと,もの,りゅうにゅう,さっとう|その町に観光客が押し寄せた。|
informant|情報提供者、密告者|The police got the news from an *informant*.|じょうほうていきょうしゃ,みっこくしゃ|警察は情報提供者からその知らせを得た。|
infrastructure|社会基盤、インフラ|The country needs better *infrastructure*, such as roads.|しゃかいきばん|その国には道路などのよりよい社会基盤が必要だ。|
ingenuity|創意工夫、独創性|The bridge shows the *ingenuity* of its builders.|そういくふう,どくそうせい|その橋は造った人々の創意工夫を示している。|
ingredient|材料、成分|Mix all the *ingredients* in a bowl.|ざいりょう,せいぶん|すべての材料をボウルで混ぜなさい。|
inhabitant|住民、居住者|The island has only fifty *inhabitants*.|じゅうみん,きょじゅうしゃ|その島の住民は50人しかいない。|
inhalation|吸入|He was treated for smoke *inhalation*.|きゅうにゅう|彼は煙を吸い込んで治療を受けた。|
inheritance|相続(財産)、遺産|She bought a house with her *inheritance*.|そうぞく,ざいさん,いさん|彼女は相続した財産で家を買った。|
inhibition|抑制、(心理的な)ためらい|Music helped her lose her *inhibitions*.|よくせい,しんりてき|音楽のおかげで彼女はためらいがなくなった。|
initiative|主導権、自発性|He took the *initiative* in planning the trip.|しゅどうけん,じはつせい|彼は率先して旅行の計画を立てた。|
injection|注射、注入|The nurse gave me an *injection* in the arm.|ちゅうしゃ,ちゅうにゅう|看護師は私の腕に注射をした。|
injury|けが、負傷|She missed the game because of an *injury*.|ふしょう|彼女はけがのために試合に出られなかった。|
innocence|無罪、無邪気さ|The evidence proved his *innocence*.|むざい,むじゃき|その証拠は彼の無罪を証明した。|
innovation|革新、新機軸|The company is famous for *innovation*.|かくしん,しんきじく|その会社は革新で有名だ。|
input|入力、(情報などの)投入|We would like your *input* on the plan.|にゅうりょく,じょうほう,とうにゅう|その計画についてあなたの意見を聞きたいです。|
inquiry|問い合わせ、調査|I made an *inquiry* about the course.|と,あ,ちょうさ|私はその講座について問い合わせをした。|
insanity|狂気、精神異常|Driving that fast is *insanity*.|きょうき,せいしんいじょう|あんなに速く運転するなんて正気の沙汰ではない。|
inscription|(石碑などに)刻まれた文字、碑文|The *inscription* on the stone is hard to read.|せきひ,きざ,もじ,ひぶん|その石に刻まれた文字は読みにくい。|
insight|洞察(力)、見識|The book gives an *insight* into village life.|どうさつ,ちから,けんしき|その本を読むと村の生活がよくわかる。|
insistence|(強い)主張、要求|He went to the doctor at his wife's *insistence*.|つよ,しゅちょう,ようきゅう|彼は妻に強く言われて医者に行った。|
insomnia|不眠症|She drinks warm milk for her *insomnia*.|ふみんしょう|彼女は不眠症のために温かい牛乳を飲む。|
inspection|検査、視察|The kitchen passed the *inspection*.|けんさ,しさつ|その調理場は検査に合格した。|
inspector|検査官、警部|A health *inspector* visited the restaurant.|けんさかん,けいぶ|衛生検査官がそのレストランを訪れた。|
inspiration|ひらめき、創造的刺激|The sea is a source of *inspiration* for the artist.|そうぞうてきしげき|海はその芸術家のひらめきの源だ。|
instability|不安定|The political *instability* worried investors.|ふあんてい|政治の不安定さは投資家たちを心配させた。|
installment|分割払い(の1回分)|He paid for the car in twelve *installments*.|ぶんかつはら,かいぶん|彼はその車の代金を12回払いで支払った。|
instigation|扇動、そそのかし|The protest began at the *instigation* of the students.|せんどう|その抗議は学生たちの呼びかけで始まった。|
institution|(公共の)機関、制度|The university is a famous *institution*.|こうきょう,きかん,せいど|その大学は有名な機関だ。|
instrument|器具、楽器|Can you play a musical *instrument*?|きぐ,がっき|あなたは楽器を演奏できますか。|
insurance|保険|He bought travel *insurance* before the trip.|ほけん|彼は旅行の前に旅行保険に入った。|
intake|摂取(量)|You should reduce your *intake* of salt.|せっしゅ,りょう|塩分の摂取量を減らすべきだ。|
integration|統合、融合|The program helps the *integration* of new students.|とうごう,ゆうごう|その計画は新しい生徒が溶け込むのを助ける。|
intensity|強烈さ、強度|The *intensity* of the light hurt my eyes.|きょうれつ,きょうど|光の強さで目が痛くなった。|
intention|意図、意思|I have no *intention* of quitting.|いと,いし|私には辞めるつもりはない。|
interaction|交流、相互作用|Children learn through *interaction* with others.|こうりゅう,そうごさよう|子供は他人との交流を通して学ぶ。|
interference|干渉、妨害|He was angry about his neighbor's *interference*.|かんしょう,ぼうがい|彼は隣人の干渉に怒っていた。|
intermediary|仲介者、仲裁人|She acted as an *intermediary* between the two sides.|ちゅうかいしゃ,ちゅうさいにん|彼女は両者の仲介者を務めた。|
internship|実務研修、インターンシップ|He did an *internship* at a newspaper.|じつむけんしゅう|彼は新聞社で実務研修を受けた。|
interrogation|尋問、取り調べ|The suspect said nothing during the *interrogation*.|じんもん,と,しら|容疑者は尋問の間、何も言わなかった。|
interruption|中断、妨害|She talked for an hour without *interruption*.|ちゅうだん,ぼうがい|彼女は中断なしに1時間話した。|
intersection|交差点|Turn left at the next *intersection*.|こうさてん|次の交差点で左に曲がってください。|
intervention|介入、仲裁|The teacher's *intervention* ended the fight.|かいにゅう,ちゅうさい|先生の仲裁でけんかは終わった。|
intestine|腸|Food passes through the *intestines*.|ちょう|食べ物は腸を通る。|
intimacy|親密さ|There is a sense of *intimacy* in her letters.|しんみつ|彼女の手紙には親密さが感じられる。|
intimidation|脅迫、威嚇|The gang used *intimidation* to get money.|きょうはく,いかく|その一味は脅迫でお金を手に入れた。|
intruder|侵入者|The dog chased the *intruder* away.|しんにゅうしゃ|その犬は侵入者を追い払った。|
invasion|侵略、侵害|The *invasion* began early in the morning.|しんりゃく,しんがい|その侵略は早朝に始まった。|
invention|発明(品)|The telephone was a great *invention*.|はつめい,ひん|電話は偉大な発明だった。|
inventory|在庫(目録)|The store takes *inventory* once a year.|ざいこ,もくろく|その店は年に1回、在庫を調べる。|
investigation|調査、捜査|The *investigation* took three months.|ちょうさ,そうさ|その調査には3か月かかった。|
investment|投資|Education is a good *investment*.|とうし|教育はよい投資だ。|
investor|投資家|The *investor* bought shares in the company.|とうしか|その投資家は会社の株を買った。|
invoice|請求書、送り状|Please pay the *invoice* within thirty days.|せいきゅうしょ,おく,じょう|30日以内に請求書の代金をお支払いください。|
involvement|関与、かかわり合い|He denied any *involvement* in the crime.|かんよ,あ|彼はその犯罪への関与を否定した。|
ion|イオン|Salt breaks into *ions* in water.||塩は水の中でイオンに分かれる。|
irony|皮肉|There was *irony* in his voice.|ひにく|彼の声には皮肉がこもっていた。|
irrigation|かんがい|*Irrigation* turned the desert into farmland.||かんがいで砂漠が農地に変わった。|
irritation|いら立ち、(皮膚などの)炎症|He could not hide his *irritation*.|だ,ひふ,えんしょう|彼はいら立ちを隠せなかった。|
isolation|孤立、隔離|The patient was kept in *isolation*.|こりつ,かくり|その患者は隔離されていた。|
itinerary|旅程、旅行計画|Our *itinerary* includes two days in Rome.|りょてい,りょこうけいかく|私たちの旅程にはローマでの2日間が含まれている。|
janitor|(建物の)管理人、用務員|The *janitor* cleans the school every evening.|たてもの,かんりにん,ようむいん|用務員は毎晩、学校を掃除する。|
jaw|あご|He broke his *jaw* in the accident.||彼はその事故であごの骨を折った。|
jumble|ごちゃ混ぜ、寄せ集め|The drawer was a *jumble* of pens and paper.|ま,よ,あつ|引き出しの中はペンや紙がごちゃ混ぜだった。|
junction|合流点、分岐点|The accident happened at a busy *junction*.|ごうりゅうてん,ぶんきてん|その事故は交通量の多い合流点で起きた。|
Jupiter|木星|*Jupiter* is the largest planet in the solar system.|もくせい|木星は太陽系で最も大きい惑星だ。|
justification|正当化(の理由)|There is no *justification* for violence.|せいとうか,りゆう|暴力を正当化する理由はない。|
kickback|(不正な)割り戻し金、リベート|The official accepted a *kickback*.|ふせい,わ,もど,きん|その役人はリベートを受け取った。|
kickoff|(試合・活動の)開始、キックオフ|The *kickoff* is at seven o'clock.|しあい,かつどう,かいし|試合開始は7時だ。|
kidnapper|誘拐犯|The *kidnappers* were arrested the next day.|ゆうかいはん|誘拐犯たちは翌日、逮捕された。|
kidnapping|誘拐|The police solved the *kidnapping* case.|ゆうかい|警察はその誘拐事件を解決した。|
kidney|腎臓|Most people are born with two *kidneys*.|じんぞう|ほとんどの人は二つの腎臓を持って生まれる。|
kinship|親族関係、親近感|He felt a *kinship* with the other players.|しんぞくかんけい,しんきんかん|彼はほかの選手たちに親近感を抱いた。|
knot|結び目|He tied a tight *knot* in the rope.|むす,め|彼はロープに固い結び目を作った。|
knowledge|知識|She has a good *knowledge* of history.|ちしき|彼女は歴史の知識が豊富だ。|
labor force|労働人口、労働力|The country's *labor force* is getting older.|ろうどうじんこう,ろうどうりょく|その国の労働人口は高齢化している。|
labyrinth|迷宮、迷路|The old city is a *labyrinth* of narrow streets.|めいきゅう,めいろ|その古い都市は狭い通りの迷路だ。|
landfill|ごみ埋め立て地|The garbage is buried in a *landfill*.|う,た,ち|ごみは埋め立て地に埋められる。|
landlord|家主、大家|The *landlord* raised the rent.|やぬし,おおや|大家は家賃を上げた。|
landscape|風景、景観|The artist painted the mountain *landscape*.|ふうけい,けいかん|その画家は山の風景を描いた。|
landscaper|造園家、庭師|They hired a *landscaper* to design the garden.|ぞうえんか,にわし|彼らは庭を設計するために造園家を雇った。|
laptop|ノートパソコン|He carries his *laptop* everywhere.||彼はどこへでもノートパソコンを持っていく。|
latitude|緯度|The two cities are at the same *latitude*.|いど|その二つの都市は同じ緯度にある。|
lawsuit|訴訟|She filed a *lawsuit* against the company.|そしょう|彼女はその会社に対して訴訟を起こした。|
lease|賃貸借契約|We signed a two-year *lease* on the apartment.|ちんたいしゃくけいやく|私たちはアパートの2年間の賃貸契約に署名した。|
leftover|(食事の)残り物|We ate the *leftovers* for lunch.|しょくじ,のこ,もの|私たちは昼食に残り物を食べた。|
legacy|(先人からの)遺産|The artist left a great *legacy*.|せんじん,いさん|その芸術家は偉大な遺産を残した。|
legislator|立法者、(国会)議員|The *legislators* debated the new bill.|りっぽうしゃ,こっかい,ぎいん|議員たちは新しい法案について議論した。|
leprosy|ハンセン病|Today, *leprosy* can be cured with medicine.|びょう|今日ではハンセン病は薬で治せる。|
leverage|影響力、てこの作用|The union used its size as *leverage*.|えいきょうりょく,さよう|その労働組合は規模の大きさを影響力として使った。|
liberty|自由|They fought for *liberty*.|じゆう|彼らは自由のために戦った。|
license|免許(証)、許可|He got his driver's *license* last month.|めんきょ,しょう,きょか|彼は先月、運転免許を取った。|
likelihood|見込み、可能性|There is little *likelihood* of rain.|みこ,かのうせい|雨の降る見込みはほとんどない。|
likeness|類似(点)、似ていること|There is a strong *likeness* between the sisters.|るいじ,てん,に|その姉妹はとてもよく似ている。|
limestone|石灰岩|The cave was formed in *limestone*.|せっかいがん|その洞窟は石灰岩の中にできた。|
limitation|制限、限界|Every machine has its *limitations*.|せいげん,げんかい|どんな機械にも限界がある。|
liquid|液体|Water is a *liquid* at room temperature.|えきたい|水は室温では液体だ。|
literacy|読み書きの能力|The *literacy* rate in the country is high.|よ,か,のうりょく|その国の識字率は高い。|
livelihood|生計(の手段)|Fishing is their main *livelihood*.|せいけい,しゅだん|漁業が彼らの主な生計の手段だ。|
liver|肝臓|Too much alcohol damages the *liver*.|かんぞう|お酒の飲みすぎは肝臓を傷める。|
livestock|家畜|The farmer sold some of his *livestock*.|かちく|その農夫は家畜の一部を売った。|
living|生計、暮らし|She makes a *living* as a writer.|せいけい,く|彼女は作家として生計を立てている。|
lizard|トカゲ|A small *lizard* ran up the wall.||小さなトカゲが壁を駆け上がった。|
load|(積み)荷|The truck carried a heavy *load*.|つ,に|そのトラックは重い荷を運んだ。|
lobbyist|陳情者、ロビイスト|The *lobbyist* met with several politicians.|ちんじょうしゃ|そのロビイストは何人かの政治家と会った。|
locomotive|機関車|The old steam *locomotive* still runs.|きかんしゃ|その古い蒸気機関車は今も走っている。|
logging|(木の)伐採|*Logging* is not allowed in this forest.|き,ばっさい|この森では伐採は許可されていない。|
longevity|長寿、寿命|The people of the island are known for their *longevity*.|ちょうじゅ,じゅみょう|その島の人々は長寿で知られている。|
longitude|経度|The map shows *longitude* and latitude.|けいど|その地図は経度と緯度を示している。|
loophole|(法律などの)抜け穴|The lawyer found a *loophole* in the law.|ほうりつ,ぬ,あな|その弁護士は法律の抜け穴を見つけた。|
loyalty|忠誠(心)|He showed great *loyalty* to his team.|ちゅうせい,こころ|彼はチームに強い忠誠心を示した。|
lump|塊、こぶ|There was a *lump* of clay on the table.|かたまり|机の上に粘土の塊があった。|
luxury|ぜいたく(品)|They live in *luxury*.|ひん|彼らはぜいたくに暮らしている。|
lynx|オオヤマネコ|The *lynx* hunts at night.||オオヤマネコは夜に狩りをする。|
mainstream|主流|His ideas are now in the *mainstream*.|しゅりゅう|彼の考えは今では主流になっている。|
majesty|威厳、陛下|We were amazed by the *majesty* of the mountains.|いげん,へいか|私たちは山々の雄大さに驚いた。|
majority|大多数、過半数|The *majority* of students walk to school.|だいたすう,かはんすう|大多数の生徒は歩いて学校に行く。|
makeup|化粧、構成|She put on *makeup* before the party.|けしょう,こうせい|彼女はパーティーの前に化粧をした。|
makeup test|追試験|He was sick, so he took a *makeup test*.|ついしけん|彼は病気だったので追試験を受けた。|
malice|悪意、恨み|He said it without *malice*.|あくい,うら|彼は悪意なくそう言った。|
malnutrition|栄養失調|Many children suffered from *malnutrition*.|えいようしっちょう|多くの子供が栄養失調に苦しんだ。|
mammal|哺乳類|The whale is a *mammal*, not a fish.|ほにゅうるい|クジラは魚ではなく哺乳類だ。|
manipulation|(巧みな)操作|The *manipulation* of the data was discovered.|たく,そうさ|データの操作が発覚した。|
manufacturer|製造業者、メーカー|He works for a toy *manufacturer*.|せいぞうぎょうしゃ|彼はおもちゃのメーカーで働いている。|
manufacturing|製造(業)|*Manufacturing* is important to the local economy.|せいぞう,ぎょう|製造業は地元の経済にとって重要だ。|
manuscript|原稿、写本|She sent her *manuscript* to a publisher.|げんこう,しゃほん|彼女は出版社に原稿を送った。|
maple|カエデ、モミジ|The *maple* leaves turn red in autumn.||カエデの葉は秋に赤くなる。|
Mars|火星|Scientists are looking for signs of water on *Mars*.|かせい|科学者たちは火星で水の跡を探している。|
martial arts|武術、格闘技|Judo is one of Japan's *martial arts*.|ぶじゅつ,かくとうぎ|柔道は日本の武術の一つだ。|
mass|塊、多数|A *mass* of snow slid off the roof.|かたまり,たすう|雪の塊が屋根から滑り落ちた。|
massacre|大虐殺|The memorial honors the victims of the *massacre*.|だいぎゃくさつ|その記念碑は虐殺の犠牲者を追悼している。|
masterpiece|傑作、名作|The painting is considered a *masterpiece*.|けっさく,めいさく|その絵は傑作と見なされている。|
material|材料、素材|What *material* is this bag made of?|ざいりょう,そざい|このかばんはどんな素材でできていますか。|
maternity|母であること、母性|She is on *maternity* leave.|はは,ぼせい|彼女は出産休暇を取っている。|
mating|(動物の)交尾|Birds sing more during the *mating* season.|どうぶつ,こうび|鳥は繁殖の季節にはもっとよく鳴く。|
maximum|最大限、最高点|The room holds a *maximum* of forty people.|さいだいげん,さいこうてん|その部屋には最大で40人入れる。|
maze|迷路|We got lost in the *maze*.|めいろ|私たちは迷路で迷ってしまった。|
meaning|意味|What is the *meaning* of this word?|いみ|この単語の意味は何ですか。|
measles|はしか、麻疹|The boy stayed home with *measles*.|ましん|その男の子ははしかで家にいた。|
mediator|調停者、仲裁人|A *mediator* helped them settle the dispute.|ちょうていしゃ,ちゅうさいにん|調停者は彼らが争いを解決するのを助けた。|
medication|薬物(治療)|Are you taking any *medication*?|やくぶつ,ちりょう|何か薬を飲んでいますか。|
meditation|瞑想|She finds peace through *meditation*.|めいそう|彼女は瞑想を通して心の安らぎを得る。|
memoir|回顧録|The former president wrote a *memoir*.|かいころく|その元大統領は回顧録を書いた。|
menace|脅威|Drunk drivers are a *menace* to everyone.|きょうい|飲酒運転をする人はみんなにとって脅威だ。|
Mercury|水星|*Mercury* is the closest planet to the sun.|すいせい|水星は太陽に最も近い惑星だ。|
mercy|慈悲、情け|The prisoner begged for *mercy*.|じひ,なさ|その囚人は慈悲を請うた。|
merger|(企業の)合併|The *merger* created the largest bank in the country.|きぎょう,がっぺい|その合併で国内最大の銀行が生まれた。|
merit|長所、価値|The plan has both *merits* and problems.|ちょうしょ,かち|その計画には長所と問題の両方がある。|
metabolism|(新陳)代謝|Exercise speeds up your *metabolism*.|しんちん,たいしゃ|運動は代謝を速める。|
metallurgy|冶金学|He is an expert in *metallurgy*.|やきんがく|彼は冶金学の専門家だ。|
metaphor|隠喩、比喩|"Time is money" is a *metaphor*.|いんゆ,ひゆ|「時は金なり」は隠喩だ。|
meteorite|隕石|A *meteorite* fell in the desert.|いんせき|砂漠に隕石が落ちた。|
microbe|微生物、病原菌|*Microbes* live almost everywhere.|びせいぶつ,びょうげんきん|微生物はほとんどどこにでもいる。|
microorganism|微生物|Yeast is a useful *microorganism*.|びせいぶつ|酵母は役に立つ微生物だ。|
migrant|移住者、渡り鳥|The factory hired many *migrants*.|いじゅうしゃ,わた,どり|その工場は多くの移住者を雇った。|
migration|移住、(鳥などの)渡り|The birds rest here during their *migration*.|いじゅう,とり,わた|その鳥たちは渡りの途中、ここで休む。|
mileage|総走行距離、燃費|My car gets good *mileage*.|そうそうこうきょり,ねんぴ|私の車は燃費がよい。|
millennium|千年間|The tree has stood here for a *millennium*.|せんねんかん|その木は千年間ここに立っている。|
mine|鉱山|His grandfather worked in a coal *mine*.|こうざん|彼の祖父は炭鉱で働いていた。|
miner|鉱山労働者|The *miners* were rescued after two days.|こうざんろうどうしゃ|鉱山労働者たちは2日後に救助された。|
mineral|鉱物、ミネラル|This water is rich in *minerals*.|こうぶつ|この水にはミネラルが豊富に含まれている。|
minimum|最小限、最低限度|You need a *minimum* of three people to play.|さいしょうげん,さいていげんど|そのゲームをするには最低3人必要だ。|
minority|少数派、少数民族|Only a small *minority* opposed the plan.|しょうすうは,しょうすうみんぞく|その計画に反対したのはごく少数だった。|
minting|(硬貨の)鋳造|The *minting* of new coins began this year.|こうか,ちゅうぞう|今年、新しい硬貨の鋳造が始まった。|
mischief|いたずら|The kitten is always getting into *mischief*.||その子猫はいつもいたずらばかりしている。|
mission|使命、任務|His *mission* was to deliver the letter.|しめい,にんむ|彼の任務はその手紙を届けることだった。|
missionary|宣教師、伝道師|The *missionary* built a school in the village.|せんきょうし,でんどうし|その宣教師は村に学校を建てた。|
mobility|可動性、(社会的)流動性|The new wheelchair gave her more *mobility*.|かどうせい,しゃかいてき,りゅうどうせい|新しい車いすで彼女はもっと自由に動けるようになった。|
mockery|あざけり、笑いもの|He became an object of *mockery*.|わら|彼は笑いものになった。|
moderation|節度、適度|Eat sweets in *moderation*.|せつど,てきど|甘いものはほどほどに食べなさい。|
modernity|現代性、近代性|The city is a mix of tradition and *modernity*.|げんだいせい,きんだいせい|その都市は伝統と現代性が混ざり合っている。|
modernization|近代化、現代化|The *modernization* of the factory cost a lot.|きんだいか,げんだいか|その工場の近代化には多くの費用がかかった。|
modification|(部分的な)修正、変更|The design needs a few *modifications*.|ぶぶんてき,しゅうせい,へんこう|その設計には少し修正が必要だ。|
moisture|水分、湿気|This cream keeps *moisture* in your skin.|すいぶん,しっけ|このクリームは肌の水分を保つ。|
mold|かび、型|There was green *mold* on the bread.|かた|パンに緑色のかびが生えていた。|
molecule|分子|A water *molecule* has three atoms.|ぶんし|水の分子には三つの原子がある。|
monarch|君主|The *monarch* lives in a large palace.|くんしゅ|その君主は大きな宮殿に住んでいる。|
monarchy|君主制、君主国|Britain is a *monarchy*.|くんしゅせい,くんしゅこく|イギリスは君主国だ。|
monopoly|独占(権)|The company had a *monopoly* on salt.|どくせん,けん|その会社は塩を独占していた。|
monotone|(声などの)単調さ、一本調子|He read the speech in a *monotone*.|こえ,たんちょう,いっぽんぢょうし|彼は一本調子で演説を読み上げた。|
monument|記念碑、遺跡|The *monument* honors the soldiers.|きねんひ,いせき|その記念碑は兵士たちをたたえている。|
morality|道徳(性)|The story teaches *morality* to children.|どうとく,せい|その物語は子供たちに道徳を教える。|
mortality|死亡率、死ぬ運命|Clean water lowered the *mortality* rate.|しぼうりつ,し,うんめい|きれいな水のおかげで死亡率が下がった。|
mortgage|住宅ローン、抵当(権)|They took out a *mortgage* to buy a house.|じゅうたく,ていとう,けん|彼らは家を買うために住宅ローンを組んだ。|
mosquito|蚊|A *mosquito* bit me on the arm.|か|私は腕を蚊に刺された。|
moss|コケ|The rocks were covered with *moss*.||その岩はコケで覆われていた。|
moth|ガ(蛾)|A *moth* flew around the lamp.|が|1匹のガがランプの周りを飛んだ。|
motivation|やる気、動機づけ|She lost her *motivation* to study.|き,どうき|彼女は勉強するやる気を失った。|
motive|(行動の)動機|The police do not know the *motive* for the crime.|こうどう,どうき|警察はその犯罪の動機を知らない。|
motorway|(イギリスの)高速道路|We drove along the *motorway* to London.|こうそくどうろ|私たちは高速道路を通ってロンドンへ行った。|
mule|ラバ(ロバと馬の雑種)|The *mule* carried our bags up the mountain.|うま,ざっしゅ|ラバが私たちの荷物を山の上まで運んだ。|
mummy|ミイラ|The museum has a *mummy* from Egypt.||その博物館にはエジプトのミイラがある。|
mutuality|相互関係|Friendship depends on *mutuality* and trust.|そうごかんけい|友情は互いを思い合うことと信頼の上に成り立つ。|
myth|神話、作り話|The *myth* explains how fire came to people.|しんわ,つく,ばなし|その神話は人間がどうやって火を手に入れたかを説明している。|
narrative|物語、語り|The book is a *narrative* of his travels.|ものがたり,かた|その本は彼の旅の物語だ。|
nausea|吐き気|The boat trip gave her *nausea*.|は,け|船旅で彼女は吐き気を催した。|
navigation|航海(術)、航行|Sailors used the stars for *navigation*.|こうかい,じゅつ,こうこう|船乗りたちは航海に星を利用した。|
negligence|怠慢、過失|The accident was caused by *negligence*.|たいまん,かしつ|その事故は不注意が原因だった。|
negotiation|交渉|The *negotiations* lasted all night.|こうしょう|その交渉は一晩中続いた。|
neighborhood|近所、地域|We live in a quiet *neighborhood*.|きんじょ,ちいき|私たちは静かな地域に住んでいる。|
Neptune|海王星|*Neptune* is the farthest planet from the sun.|かいおうせい|海王星は太陽から最も遠い惑星だ。|
nerve|神経、度胸|The dentist touched a *nerve*.|しんけい,どきょう|歯医者が神経に触れた。|
neuron|神経単位、ニューロン|The brain has billions of *neurons*.|しんけいたんい|脳には何十億ものニューロンがある。|
nitrogen|窒素|Most of the air is *nitrogen*.|ちっそ|空気の大部分は窒素だ。|
nobility|貴族(階級)、気高さ|Members of the *nobility* wore fine clothes.|きぞく,かいきゅう,けだか|貴族階級の人々は立派な服を着ていた。|
nomination|(候補者の)指名、推薦|Her *nomination* for the prize surprised everyone.|こうほしゃ,しめい,すいせん|彼女がその賞の候補に選ばれてみんなが驚いた。|
nominee|指名された人、候補者|The *nominees* waited for the announcement.|しめい,ひと,こうほしゃ|候補者たちは発表を待った。|
nostril|鼻の穴|The horse's *nostrils* opened wide.|はな,あな|その馬は鼻の穴を大きく広げた。|
notification|通知、届け出|You will get a *notification* by email.|つうち,とど,で|メールで通知が届きます。|
notoriety|悪評、悪名|The bandit gained *notoriety* for robbing trains.|あくひょう,あくめい|その盗賊は列車強盗で悪名をはせた。|
nourishment|栄養(物)|Young plants need water and *nourishment*.|えいよう,もの|若い植物には水と栄養が必要だ。|
novelty|目新しさ、斬新さ|The *novelty* of the toy soon wore off.|めあたら,ざんしん|そのおもちゃの目新しさはすぐに薄れた。|
numeral|数字|The clock has Roman *numerals*.|すうじ|その時計にはローマ数字がついている。|
nursery|保育所、子供部屋|She takes her son to the *nursery* every morning.|ほいくしょ,こどもべや|彼女は毎朝、息子を保育所に連れていく。|
nutrient|栄養素|Plants take *nutrients* from the soil.|えいようそ|植物は土から栄養素を取る。|
nutrition|栄養(摂取)|Good *nutrition* is important for children.|えいよう,せっしゅ|よい栄養は子供にとって大切だ。|
obedience|服従、従順|The dog was trained for *obedience*.|ふくじゅう,じゅうじゅん|その犬は服従するように訓練された。|
obesity|(病的な)肥満|*Obesity* can lead to heart disease.|びょうてき,ひまん|肥満は心臓病につながることがある。|
obscurity|不明瞭さ、無名|The poet died in *obscurity*.|ふめいりょう,むめい|その詩人は無名のまま亡くなった。|
observance|(法律などの)順守、儀式|The *observance* of these rules is important.|ほうりつ,じゅんしゅ,ぎしき|これらの規則を守ることは重要だ。|
observation|観察、観測|The *observation* of birds is his hobby.|かんさつ,かんそく|鳥の観察は彼の趣味だ。|
obsession|強迫観念、執着|Collecting stamps became an *obsession* for him.|きょうはくかんねん,しゅうちゃく|切手集めは彼にとって執着となった。|
obstruction|妨害、障害物|An *obstruction* in the pipe stopped the water.|ぼうがい,しょうがいぶつ|管の中の障害物が水を止めた。|
occupancy|(土地・家などの)占有、居住|The hotel has a high rate of *occupancy*.|とち,いえ,せんゆう,きょじゅう|そのホテルは客室の利用率が高い。|
occupant|(家・部屋などの)居住者、占有者|The *occupants* of the house were asleep.|いえ,へや,きょじゅうしゃ,せんゆうしゃ|その家の住人は眠っていた。|
odor|(不快な)におい、臭気|There was a strange *odor* in the kitchen.|ふかい,しゅうき|台所には変なにおいがした。|
offense|(法律上の)違反、罪、無礼|Driving without a license is an *offense*.|ほうりつじょう,いはん,つみ,ぶれい|無免許で運転するのは違反だ。|
offspring|(人・動物の)子、子孫|The lion protects its *offspring*.|ひと,どうぶつ,こ,しそん|ライオンは自分の子を守る。|
omission|省略、脱落|The *omission* of her name was a mistake.|しょうりゃく,だつらく|彼女の名前が抜けていたのは間違いだった。|
onlooker|見物人、傍観者|A crowd of *onlookers* gathered at the scene.|けんぶつにん,ぼうかんしゃ|その現場に見物人の群れが集まった。|
opponent|(試合などの)相手、反対者|He beat his *opponent* easily.|しあい,あいて,はんたいしゃ|彼は対戦相手に楽に勝った。|
opposition|反対、対立|There is strong *opposition* to the new road.|はんたい,たいりつ|新しい道路には強い反対がある。|
oppression|抑圧、圧制|The people rose up against *oppression*.|よくあつ,あっせい|人々は抑圧に対して立ち上がった。|
optimism|楽観主義|Her *optimism* gives us hope.|らっかんしゅぎ|彼女の楽観主義は私たちに希望を与えてくれる。|
optimist|楽観的な人|He is an *optimist* who never worries.|らっかんてき,ひと|彼は決して心配しない楽観的な人だ。|
option|選択(肢)|You have two *options*.|せんたく,し|あなたには二つの選択肢がある。|
orbit|軌道|The satellite is in *orbit* around the earth.|きどう|その衛星は地球を回る軌道に乗っている。|
ordeal|(厳しい)試練、苦しい体験|The long journey was an *ordeal* for her.|きび,しれん,くる,たいけん|その長旅は彼女にとって試練だった。|
organ|臓器、器官|The heart is a vital *organ*.|ぞうき,きかん|心臓は極めて重要な臓器だ。|
organism|有機体、生物|The lake is full of tiny *organisms*.|ゆうきたい,せいぶつ|その湖には小さな生物がたくさんいる。|
origin|起源、出身|The *origin* of the word is unknown.|きげん,しゅっしん|その単語の起源はわかっていない。|
originator|創始者、考案者|He was the *originator* of the idea.|そうししゃ,こうあんしゃ|彼がその案を最初に考えた人だった。|
ornament|装飾(品)|She hung *ornaments* on the tree.|そうしょく,ひん|彼女は木に飾りをつるした。|
orphan|孤児|The war left many *orphans*.|こじ|その戦争で多くの孤児が残された。|
outburst|(感情の)爆発、噴出|I was surprised by her *outburst* of anger.|かんじょう,ばくはつ,ふんしゅつ|私は彼女が急に怒り出したことに驚いた。|
outcast|(社会から)のけ者にされた人|He was treated as an *outcast* in the village.|しゃかい,もの,ひと|彼は村でのけ者として扱われた。|
outcome|結果、成果|We are waiting for the *outcome* of the election.|けっか,せいか|私たちは選挙の結果を待っている。|
outlet|(感情の)はけ口、直販店|Running is an *outlet* for his stress.|かんじょう,ぐち,ちょくはんてん|走ることは彼のストレスのはけ口だ。|
output|生産高、出力|The factory doubled its *output*.|せいさんこう,しゅつりょく|その工場は生産高を2倍にした。|
outset|(物事の)最初、発端|I knew the truth from the *outset*.|ものごと,さいしょ,ほったん|私は最初から真実を知っていた。|
overfishing|(魚の)乱獲|*Overfishing* has reduced the number of tuna.|さかな,らんかく|乱獲でマグロの数が減った。|
oversight|見落とし、監督|The mistake was a simple *oversight*.|みお,かんとく|その間違いは単純な見落としだった。|
owl|フクロウ|An *owl* can see well in the dark.||フクロウは暗闇でもよく見える。|
oxygen|酸素|We need *oxygen* to breathe.|さんそ|私たちは呼吸するのに酸素が必要だ。|
oyster|カキ(貝)|He ate a dozen *oysters*.|かい|彼はカキを12個食べた。|
pact|(国家間などの)協定、条約|The two countries signed a peace *pact*.|こっかかん,きょうてい,じょうやく|両国は平和協定に署名した。|
pageant|(歴史的な)野外劇、華やかな行列|The children took part in a history *pageant*.|れきしてき,やがいげき,はな,ぎょうれつ|子供たちは歴史の野外劇に参加した。|
painkiller|鎮痛剤、痛み止め|She took a *painkiller* for her headache.|ちんつうざい,いた,ど|彼女は頭痛のために痛み止めを飲んだ。|
pandemic|(病気の)世界的大流行|Schools were closed during the *pandemic*.|びょうき,せかいてきだいりゅうこう|世界的な流行の間、学校は閉鎖された。|
panorama|全景、パノラマ|The tower offers a *panorama* of the city.|ぜんけい|その塔からは都市の全景が見渡せる。|
paradox|逆説、矛盾(した状況)|It is a *paradox* that doing less can achieve more.|ぎゃくせつ,むじゅん,じょうきょう|減らしたほうが成果が上がるというのは逆説だ。|
paralysis|麻痺(状態)|The injury caused *paralysis* in his legs.|まひ,じょうたい|そのけがで彼の脚に麻痺が起きた。|
paranoia|被害妄想、偏執症|His fear of being watched became *paranoia*.|ひがいもうそう,へんしつしょう|見張られているという彼の恐れは被害妄想になった。|
parasite|寄生生物、寄生虫|A flea is a *parasite* that lives on animals.|きせいせいぶつ,きせいちゅう|ノミは動物に寄生する虫だ。|
pardon|許し、恩赦|The king granted him a *pardon*.|ゆる,おんしゃ|王は彼に恩赦を与えた。|
parody|パロディー、風刺的なもじり|The show is a *parody* of a famous movie.|ふうしてき|そのショーは有名な映画のパロディーだ。|
participant|参加者|Each *participant* received a T-shirt.|さんかしゃ|参加者はそれぞれTシャツをもらった。|
participation|参加|Thank you for your *participation* in the event.|さんか|催しにご参加いただきありがとうございます。|
partition|仕切り、分割|A thin *partition* divides the two rooms.|しき,ぶんかつ|薄い仕切りが二つの部屋を分けている。|
passion|情熱|She has a *passion* for dancing.|じょうねつ|彼女は踊りに情熱を持っている。|
pastime|気晴らし、娯楽|Reading is my favorite *pastime*.|きば,ごらく|読書は私の大好きな娯楽だ。|
pasture|牧草地|Sheep were eating grass in the *pasture*.|ぼくそうち|羊が牧草地で草を食べていた。|
paternity|父であること、父系|He took *paternity* leave when his son was born.|ちち,ふけい|彼は息子が生まれたとき、育児休暇を取った。|
patriot|愛国者|He was a *patriot* who loved his country.|あいこくしゃ|彼は国を愛する愛国者だった。|
patriotism|愛国心|The song is full of *patriotism*.|あいこくしん|その歌は愛国心に満ちている。|
patron|(芸術などの)後援者、常連客|The restaurant gave its *patrons* a free dessert.|げいじゅつ,こうえんしゃ,じょうれんきゃく|そのレストランは常連客に無料のデザートを出した。|
patronage|(芸術などへの)後援、ひいき|The artist enjoyed the *patronage* of the queen.|げいじゅつ,こうえん|その芸術家は女王の後援を受けた。|
pavilion|(博覧会などの)展示館、大型テント|We visited the Japanese *pavilion* at the fair.|はくらんかい,てんじかん,おおがた|私たちは博覧会で日本館を訪れた。|
paycheck|給料(支払小切手)|He saves part of every *paycheck*.|きゅうりょう,しはらいこぎって|彼は毎回、給料の一部を貯金する。|
peak|頂点、最高点|Traffic is at its *peak* around eight o'clock.|ちょうてん,さいこうてん|交通量は8時ごろに最も多くなる。|
peasant|(昔の)小作農、農民|The *peasants* worked in the fields all day.|むかし,こさくのう,のうみん|小作農たちは一日中、畑で働いた。|
peculiarity|特異性、奇妙な点|Every town has its own *peculiarities*.|とくいせい,きみょう,てん|どの町にも独自の特徴がある。|
pedestrian|歩行者|This path is for *pedestrians* only.|ほこうしゃ|この道は歩行者専用だ。|
peer|仲間、(能力・年齢などが)同等の人|Teenagers want to be accepted by their *peers*.|なかま,のうりょく,ねんれい,どうとう,ひと|10代の若者は仲間に受け入れられたがる。|
penetration|貫通、浸透|The thick coat prevents the *penetration* of cold air.|かんつう,しんとう|厚いコートは冷たい空気が入り込むのを防ぐ。|
pension|年金|She lives on a small *pension*.|ねんきん|彼女はわずかな年金で暮らしている。|
perception|知覚、認識|Colors can change our *perception* of size.|ちかく,にんしき|色は大きさの感じ方を変えることがある。|
perimeter|(敷地などの)外周、周囲|A fence runs along the *perimeter* of the field.|しきち,がいしゅう,しゅうい|その畑の外周に沿って柵がある。|
perpetuity|永続、永遠|The land was given to the city in *perpetuity*.|えいぞく,えいえん|その土地は永久に市に与えられた。|
persistence|粘り強さ、固執|Her *persistence* finally paid off.|ねば,づよ,こしつ|彼女の粘り強さがついに報われた。|
personnel|(全)職員、人事課|All *personnel* must wear a name tag.|ぜん,しょくいん,じんじか|全職員が名札をつけなければならない。|
perspective|観点、見方|Try to see it from my *perspective*.|かんてん,みかた|私の観点からそれを見てみてください。|
perspiration|汗、発汗|*Perspiration* ran down his face.|あせ,はっかん|汗が彼の顔を流れ落ちた。|
pesticide|殺虫剤、農薬|These apples were grown without *pesticides*.|さっちゅうざい,のうやく|このリンゴは農薬なしで育てられた。|
petition|嘆願(書)、陳情|Thousands of people signed the *petition*.|たんがん,しょ,ちんじょう|何千人もの人がその嘆願書に署名した。|
petroleum|石油|Many plastics are made from *petroleum*.|せきゆ|多くのプラスチックは石油から作られる。|
pharmacy|薬局|I picked up my medicine at the *pharmacy*.|やっきょく|私は薬局で薬を受け取った。|
phase|段階、局面|The project is entering its final *phase*.|だんかい,きょくめん|その計画は最終段階に入ろうとしている。|
PhD|博士号(の略語)|She has a *PhD* in biology.|はくしごう,りゃくご|彼女は生物学の博士号を持っている。|
phobia|恐怖症|He has a *phobia* of snakes.|きょうふしょう|彼はヘビ恐怖症だ。|
phosphorus|リン(元素)|Plants need *phosphorus* to grow.|げんそ|植物が育つにはリンが必要だ。|
phrase|句、言い回し|She repeated the *phrase* three times.|く,い,まわ|彼女はその言い回しを3回繰り返した。|
piety|敬虔さ、信心深さ|The priest was respected for his *piety*.|けいけん,しんじんふか|その司祭は信心深さで尊敬されていた。|
pile|積み重ね、山|There is a *pile* of books on the floor.|つ,かさ,やま|床に本の山がある。|
pilgrim|巡礼者|Thousands of *pilgrims* visit the temple every year.|じゅんれいしゃ|毎年何千人もの巡礼者がその寺を訪れる。|
pilgrimage|巡礼(の旅)|She made a *pilgrimage* to the holy city.|じゅんれい,たび|彼女はその聖地へ巡礼の旅をした。|
pillar|柱、中心人物|Large stone *pillars* support the roof.|はしら,ちゅうしんじんぶつ|大きな石の柱が屋根を支えている。|
pine|松|The house is surrounded by *pines*.|まつ|その家は松に囲まれている。|
pioneer|開拓者、先駆者|He was a *pioneer* in the field of computers.|かいたくしゃ,せんくしゃ|彼はコンピューターの分野の先駆者だった。|
piracy|海賊行為、著作権侵害|The government is fighting music *piracy*.|かいぞくこうい,ちょさくけんしんがい|政府は音楽の著作権侵害と闘っている。|
pirate|海賊|The *pirates* buried their treasure on the island.|かいぞく|海賊たちはその島に宝を埋めた。|
plague|疫病、伝染病|The *plague* killed many people in the city.|えきびょう,でんせんびょう|その疫病で都市の多くの人が亡くなった。|
plaintiff|原告|The court decided in favor of the *plaintiff*.|げんこく|裁判所は原告に有利な判決を下した。|
plantation|(熱帯地方の)大農園|He worked on a banana *plantation*.|ねったいちほう,だいのうえん|彼はバナナの大農園で働いた。|
plaster|しっくい、石こう|The *plaster* on the wall is cracked.|せっ|壁のしっくいがひび割れている。|
plea|嘆願、(法廷での)申し立て|The mother made a *plea* for help.|たんがん,ほうてい,もう,た|その母親は助けを求めて嘆願した。|
plumbing|配管(設備)|The old house has bad *plumbing*.|はいかん,せつび|その古い家は配管が悪い。|
Pluto|冥王星|*Pluto* is no longer called a planet.|めいおうせい|冥王星はもう惑星とは呼ばれていない。|
poacher|密猟者|The *poachers* were caught with elephant tusks.|みつりょうしゃ|密猟者たちは象牙を持っていて捕まった。|
poaching|密猟|*Poaching* is a serious threat to rhinos.|みつりょう|密猟はサイにとって深刻な脅威だ。|
politeness|礼儀正しさ、丁寧さ|She thanked him out of *politeness*.|れいぎただ,ていねい|彼女は礼儀として彼にお礼を言った。|
poll|世論調査、投票|A recent *poll* shows that most people support the plan.|よろんちょうさ,とうひょう|最近の世論調査によると、ほとんどの人がその計画を支持している。|
pollen|花粉|Bees carry *pollen* from flower to flower.|かふん|ハチは花から花へ花粉を運ぶ。|
pollutant|汚染物質|The factory released *pollutants* into the air.|おせんぶっしつ|その工場は汚染物質を空気中に放出した。|
pollution|汚染、公害|Air *pollution* is a serious problem in big cities.|おせん,こうがい|大都市では大気汚染が深刻な問題だ。|
population|人口|The *population* of the town is about 5,000.|じんこう|その町の人口は約5000人だ。|
portion|一部、(食べ物の)一人前|The *portions* at this restaurant are huge.|いちぶ,た,もの,いちにんまえ|このレストランの一人前の量はとても多い。|
portrait|肖像画|A *portrait* of the queen hangs on the wall.|しょうぞうが|壁に女王の肖像画がかかっている。|
portrayal|描写、肖像|The actor's *portrayal* of the king was excellent.|びょうしゃ,しょうぞう|その俳優の王の演技はすばらしかった。|
possession|所有(物)|The ring is her most valuable *possession*.|しょゆう,もの|その指輪は彼女の最も大切な持ち物だ。|
posture|姿勢|Good *posture* prevents back pain.|しせい|よい姿勢は腰痛を防ぐ。|
potency|(薬などの)効力、潜在能力|The medicine loses its *potency* after a year.|くすり,こうりょく,せんざいのうりょく|その薬は1年たつと効力を失う。|
potter|陶芸家、陶工|The *potter* made a large bowl.|とうげいか,とうこう|その陶芸家は大きな鉢を作った。|
pottery|陶器(類)|She collects Japanese *pottery*.|とうき,るい|彼女は日本の陶器を集めている。|
poverty|貧困|Many families there live in *poverty*.|ひんこん|そこでは多くの家族が貧困の中で暮らしている。|
precedent|前例、先例|The case set a legal *precedent*.|ぜんれい,せんれい|その裁判は法律上の前例を作った。|
precision|正確さ、精密さ|The watch was made with great *precision*.|せいかく,せいみつ|その時計はとても精密に作られていた。|
preclusion|除外、防止|His injury meant *preclusion* from the race.|じょがい,ぼうし|けがをした彼はその競走から除外された。|
precondition|前提条件|Trust is a *precondition* for friendship.|ぜんていじょうけん|信頼は友情の前提条件だ。|
predator|捕食動物|The snake is a *predator* of small animals.|ほしょくどうぶつ|ヘビは小動物を捕まえて食べる動物だ。|
prediction|予測、予言|His *prediction* turned out to be right.|よそく,よげん|彼の予測は正しいとわかった。|
preference|(他より)好むこと、好み|My *preference* is for tea, not coffee.|ほか,この,この|私の好みはコーヒーではなく紅茶だ。|
pregnancy|妊娠|She stopped drinking coffee during her *pregnancy*.|にんしん|彼女は妊娠中、コーヒーを飲むのをやめた。|
premise|前提、根拠|The theory is based on a false *premise*.|ぜんてい,こんきょ|その理論は誤った前提に基づいている。|
premium|保険料、割増金|The insurance *premium* goes up every year.|ほけんりょう,わりましきん|その保険料は毎年上がる。|
prerequisite|必要条件、前提条件|Math is a *prerequisite* for this course.|ひつようじょうけん,ぜんていじょうけん|数学はこの講座を受けるための必要条件だ。|
prescription|処方箋、処方薬|You need a *prescription* for this medicine.|しょほうせん,しょほうやく|この薬には処方箋が必要だ。|
preservation|保存、維持|The group works for the *preservation* of old buildings.|ほぞん,いじ|その団体は古い建物の保存のために活動している。|
preservative|防腐剤、保存料|This jam contains no *preservatives*.|ぼうふざい,ほぞんりょう|このジャムには保存料が入っていない。|
presumption|推定、仮定|There is a *presumption* that he will win.|すいてい,かてい|彼が勝つだろうという推測がある。|
pretense|見せかけ、ふり|She made a *pretense* of being ill.|み|彼女は病気のふりをした。|
pretension|気取り、うぬぼれ|He is a simple man without *pretension*.|きど|彼は気取りのない素朴な人だ。|
pretext|口実、言い訳|He left early on the *pretext* of being tired.|こうじつ,い,わけ|彼は疲れたという口実で早く帰った。|
prevalence|普及、まん延|The *prevalence* of the flu worries doctors.|ふきゅう,えん|インフルエンザのまん延を医師たちは心配している。|
prey|獲物、餌食|The owl caught its *prey* in the dark.|えもの,えじき|フクロウは暗闇の中で獲物を捕まえた。|
priest|聖職者、司祭|The *priest* visited the sick man.|せいしょくしゃ,しさい|司祭はその病気の男性を訪ねた。|
primate|霊長類|Monkeys and humans are *primates*.|れいちょうるい|サルと人間は霊長類だ。|
priority|優先事項、優先権|Safety is our top *priority*.|ゆうせんじこう,ゆうせんけん|安全が私たちの最優先事項だ。|
privatization|民営化|Many workers opposed the *privatization* of the railway.|みんえいか|多くの労働者が鉄道の民営化に反対した。|
privilege|特権、特典|It is a *privilege* to meet you.|とっけん,とくてん|お会いできて光栄です。|
probability|見込み、確率|There is a high *probability* of snow tomorrow.|みこ,かくりつ|明日は雪の降る確率が高い。|
probation|保護観察、試用期間|New workers are on *probation* for three months.|ほごかんさつ,しようきかん|新しい従業員は3か月間、試用期間になる。|
procedure|手順、手続き|Follow the correct *procedure*.|てじゅん,てつづ|正しい手順に従いなさい。|
procession|行列、行進|A long *procession* moved through the town.|ぎょうれつ,こうしん|長い行列が町の中を進んだ。|
proclamation|宣言、布告|The king issued a *proclamation*.|せんげん,ふこく|王は布告を出した。|
productivity|生産性|Short breaks can improve *productivity*.|せいさんせい|短い休憩は生産性を高めることがある。|
profession|(専門的な)職業|She chose teaching as her *profession*.|せんもんてき,しょくぎょう|彼女は職業として教師を選んだ。|
proficiency|熟達、技能|The test measures your *proficiency* in English.|じゅくたつ,ぎのう|その試験は英語の能力を測る。|
prohibition|禁止(令)|There is a *prohibition* on fishing here.|きんし,れい|ここでは釣りが禁止されている。|
projection|予測、投影|The company's sales *projections* were too high.|よそく,とうえい|その会社の売り上げ予測は高すぎた。|
prologue|序幕、プロローグ|The play begins with a short *prologue*.|じょまく|その劇は短い序幕で始まる。|
prominence|目立つこと、名声|She rose to *prominence* as a singer.|めだ,めいせい|彼女は歌手として有名になった。|
promotion|昇進、促進|He celebrated his *promotion* with his family.|しょうしん,そくしん|彼は家族と昇進を祝った。|
pronunciation|発音|Her English *pronunciation* is very clear.|はつおん|彼女の英語の発音はとてもはっきりしている。|
proof|証拠、証明|There is no *proof* that he took the money.|しょうこ,しょうめい|彼がそのお金を取ったという証拠はない。|
property|財産、不動産、特性|This land is private *property*.|ざいさん,ふどうさん,とくせい|この土地は個人の財産だ。|
proponent|支持者、提唱者|He is a *proponent* of clean energy.|しじしゃ,ていしょうしゃ|彼はクリーンエネルギーの支持者だ。|
proportion|割合、比率|A large *proportion* of the earth is covered by water.|わりあい,ひりつ|地球の大きな割合が水で覆われている。|
propulsion|推進(力)|The ship uses wind *propulsion*.|すいしん,ちから|その船は風の推進力を使っている。|
prosecution|起訴、検察側|The company faces *prosecution* for pollution.|きそ,けんさつがわ|その会社は汚染の件で起訴される可能性がある。|
prospect|見込み、見通し|There is little *prospect* of success.|みこ,みとお|成功の見込みはほとんどない。|
protection|保護|The hat gives *protection* from the sun.|ほご|その帽子は日光から守ってくれる。|
protein|タンパク質|Fish and beans are rich in *protein*.|しつ|魚と豆はタンパク質が豊富だ。|
protocol|(外交上の)儀礼、手順|The hospital has a strict safety *protocol*.|がいこうじょう,ぎれい,てじゅん|その病院には厳しい安全手順がある。|
prototype|試作品、原型|They tested a *prototype* of the new car.|しさくひん,げんけい|彼らは新しい車の試作品を試験した。|
proverb|ことわざ|"Time flies" is a well-known *proverb*.||「光陰矢のごとし」はよく知られたことわざだ。|
province|(カナダなどの)州、省|Quebec is a *province* of Canada.|しゅう,しょう|ケベックはカナダの州だ。|
provocation|挑発、怒らせること|He got angry without any *provocation*.|ちょうはつ,おこ|彼は何の挑発もないのに怒った。|
publication|出版(物)、発表|The *publication* of the book was delayed.|しゅっぱん,もの,はっぴょう|その本の出版は遅れた。|
publicity|宣伝、世間の注目|The film got a lot of free *publicity*.|せんでん,せけん,ちゅうもく|その映画は無料で大いに宣伝された。|
pulse|脈拍、鼓動|The nurse checked his *pulse*.|みゃくはく,こどう|看護師は彼の脈を測った。|
punctuality|時間厳守|My boss is strict about *punctuality*.|じかんげんしゅ|私の上司は時間厳守にうるさい。|
pursuit|追求、追跡|She moved to New York in *pursuit* of her dream.|ついきゅう,ついせき|彼女は夢を追ってニューヨークに移った。|
qualification|資格、適性|He has the right *qualifications* for the job.|しかく,てきせい|彼はその仕事に適した資格を持っている。|
quartz|石英|The watch has a *quartz* movement.|せきえい|その腕時計は水晶で動いている。|
quest|探求、追求|The story is about a *quest* for gold.|たんきゅう,ついきゅう|それは黄金を探し求める話だ。|
questionnaire|アンケート(用紙)|Please fill in this *questionnaire*.|ようし|このアンケートに記入してください。|
quota|割り当て(量)、ノルマ|He sold more cars than his *quota*.|わ,あ,りょう|彼はノルマより多くの車を売った。|
quotation|引用(文)、見積もり|The speech began with a *quotation* from Shakespeare.|いんよう,ぶん,みつ|そのスピーチはシェイクスピアの引用で始まった。|
radiation|放射(線)|Too much *radiation* is dangerous.|ほうしゃ,せん|放射線を浴びすぎるのは危険だ。|
radioactivity|放射能|Marie Curie studied *radioactivity*.|ほうしゃのう|マリー・キュリーは放射能を研究した。|
radius|半径|The circle has a *radius* of five centimeters.|はんけい|その円は半径5センチだ。|
rage|(抑えられない)激怒|His face turned red with *rage*.|おさ,げきど|彼の顔は激怒で真っ赤になった。|
raid|急襲、(警察の)手入れ|The police carried out a *raid* on the building.|きゅうしゅう,けいさつ,てい|警察はその建物を急襲した。|
rainfall|降雨(量)|This area has little *rainfall*.|こうう,りょう|この地域は雨が少ない。|
rally|(政治的な)大集会|Thousands of people joined the *rally*.|せいじてき,だいしゅうかい|何千人もの人がその集会に参加した。|
ram|雄羊|The *ram* has large curved horns.|おひつじ|その雄羊には大きな曲がった角がある。|
rampage|大暴れ|The elephant went on a *rampage*.|おおあば|そのゾウは大暴れした。|
range|範囲、幅|The store sells a wide *range* of goods.|はんい,はば|その店は幅広い商品を売っている。|
ranger|(国立公園などの)管理人、森林警備隊員|The park *ranger* showed us the path.|こくりつこうえん,かんりにん,しんりんけいびたいいん|公園の管理人が私たちに道を教えてくれた。|
rapidity|急速、敏速さ|The disease spread with great *rapidity*.|きゅうそく,びんそく|その病気は急速に広まった。|
rating|格付け、評価|The restaurant has a high *rating*.|かくづ,ひょうか|そのレストランは高い評価を得ている。|
ratio|比率|The *ratio* of boys to girls is two to one.|ひりつ|男子と女子の比率は2対1だ。|
ration|(食料などの)配給量|Each soldier received a daily *ration* of bread.|しょくりょう,はいきゅうりょう|兵士はそれぞれ毎日パンの配給を受けた。|
rebellion|反乱、反抗|The king put down the *rebellion*.|はんらん,はんこう|王はその反乱を鎮めた。|
reception|歓迎会、受付|The wedding *reception* was held at a hotel.|かんげいかい,うけつけ|結婚披露宴はホテルで開かれた。|
recess|休憩時間、休会|The children play outside during *recess*.|きゅうけいじかん,きゅうかい|子供たちは休み時間に外で遊ぶ。|
recession|(一時的な)不景気|Many shops closed during the *recession*.|いちじてき,ふけいき|不景気の間に多くの店が閉まった。|
recipient|受取人、(臓器などの)受容者|She was the *recipient* of a science award.|うけとりにん,ぞうき,じゅようしゃ|彼女は科学賞の受賞者だった。|
recital|独奏会、リサイタル|My daughter has a piano *recital* today.|どくそうかい|今日は娘のピアノの発表会がある。|
recognition|認識、(功績などの)承認|She received *recognition* for her work.|にんしき,こうせき,しょうにん|彼女は自分の仕事を認められた。|
recollection|記憶、思い出|I have no *recollection* of that day.|きおく,おも,で|私にはその日の記憶がない。|
reconciliation|和解、調和|The two countries worked toward *reconciliation*.|わかい,ちょうわ|両国は和解に向けて努力した。|
recreation|娯楽、休養|Fishing is a popular form of *recreation*.|ごらく,きゅうよう|釣りは人気のある娯楽だ。|
recruitment|新人募集、採用|The hospital began the *recruitment* of new nurses.|しんじんぼしゅう,さいよう|その病院は新しい看護師の募集を始めた。|
rectangle|長方形|Draw a *rectangle* on the paper.|ちょうほうけい|紙に長方形を描きなさい。|
reduction|減少、縮小|The store announced a price *reduction*.|げんしょう,しゅくしょう|その店は値下げを発表した。|
redundancy|余剰(人員)、冗長さ|The editor cut the *redundancy* in the text.|よじょう,じんいん,じょうちょう|編集者は文章の冗長な部分を削った。|
referee|審判員、レフェリー|The *referee* blew the whistle.|しんぱんいん|審判が笛を吹いた。|
reference|参照、言及|He made no *reference* to the accident.|さんしょう,げんきゅう|彼はその事故に全く触れなかった。|
referral|(専門医などへの)紹介、委託|My doctor gave me a *referral* to a specialist.|せんもんい,しょうかい,いたく|医師は私を専門医に紹介してくれた。|
refinement|洗練、精製|The *refinement* of sugar takes many steps.|せんれん,せいせい|砂糖の精製には多くの工程がある。|
reflex|反射(運動)|A good goalkeeper has quick *reflexes*.|はんしゃ,うんどう|よいゴールキーパーは反射神経がよい。|
reforestation|森林再生、再植林|The *reforestation* of the hills took twenty years.|しんりんさいせい,さいしょくりん|その丘の森林再生には20年かかった。|
refuge|避難(所)、保護|We took *refuge* from the rain in a cave.|ひなん,しょ,ほご|私たちは洞窟で雨宿りをした。|
refugee|難民|The camp is home to thousands of *refugees*.|なんみん|そのキャンプでは何千人もの難民が暮らしている。|
refund|払い戻し(金)|I asked for a *refund* on the broken radio.|はら,もど,きん|私は壊れたラジオの払い戻しを求めた。|
registration|登録|*Registration* for the class begins on Monday.|とうろく|そのクラスの登録は月曜日に始まる。|
regulation|規制、規則|The factory must follow safety *regulations*.|きせい,きそく|その工場は安全規則に従わなければならない。|
rehearsal|リハーサル、予行演習|The *rehearsal* for the play starts at six.|よこうえんしゅう|その劇の予行演習は6時に始まる。|
reindeer|トナカイ|*Reindeer* live in cold northern lands.||トナカイは寒い北の土地に住んでいる。|
reinforcement|補強、強化|The old bridge needs *reinforcement*.|ほきょう,きょうか|その古い橋は補強が必要だ。|
rejection|拒絶、却下|The writer was used to *rejection* by publishers.|きょぜつ,きゃっか|その作家は出版社に断られることに慣れていた。|
relevance|(当面の問題との)関連(性)|This fact has no *relevance* to the case.|とうめん,もんだい,かんれん,せい|この事実はその事件と何の関連もない。|
reliability|信頼性、確実性|The car is known for its *reliability*.|しんらいせい,かくじつせい|その車は信頼性の高さで知られている。|
relic|(昔の)遺物、遺品|The sword is a *relic* of an ancient war.|むかし,いぶつ,いひん|その剣は古代の戦争の遺物だ。|
relief|安心、(苦痛などの)軽減|It was a *relief* to hear that she was safe.|あんしん,くつう,けいげん|彼女が無事だと聞いてほっとした。|
relocation|移転、転勤|The company paid for his *relocation*.|いてん,てんきん|会社が彼の転勤の費用を払った。|
reluctance|気が進まないこと、不承不承|He agreed with great *reluctance*.|き,すす,ふしょうぶしょう|彼はひどく嫌々ながら同意した。|
remainder|残り(のもの)|She spent the *remainder* of the day at home.|のこ|彼女はその日の残りを家で過ごした。|
remains|遺跡、遺体、残り物|They found the *remains* of an old temple.|いせき,いたい,のこ,もの|彼らは古い寺院の遺跡を見つけた。|
reminder|思い出させるもの、催促状|He sent me a *reminder* about the meeting.|おも,だ,さいそくじょう|彼は会議を忘れないようにと私に連絡をくれた。|
reminiscence|思い出(話)、回想|The old man shared *reminiscences* of his school days.|おも,で,はなし,かいそう|その老人は学校時代の思い出を語った。|
remorse|(深い)後悔、良心の呵責|The thief showed no *remorse*.|ふか,こうかい,りょうしん,かしゃく|その泥棒は全く後悔の様子を見せなかった。|
removal|除去、撤去|The *removal* of the old tree took all day.|じょきょ,てっきょ|その古い木の撤去には丸一日かかった。|
renewable energy|再生可能エネルギー|The country is investing in *renewable energy*.|さいせいかのう|その国は再生可能エネルギーに投資している。|
renewal|更新、再開|The *renewal* of my passport took two weeks.|こうしん,さいかい|私のパスポートの更新には2週間かかった。|
renovation|改装、修復|The hotel is closed for *renovation*.|かいそう,しゅうふく|そのホテルは改装のため閉まっている。|
renunciation|(権利などの)放棄、断念|The group called for the *renunciation* of violence.|けんり,ほうき,だんねん|その団体は暴力の放棄を呼びかけた。|
replica|複製品、レプリカ|This is a *replica* of the original statue.|ふくせいひん|これは元の像の複製品だ。|
representation|代表、表現|The map is a *representation* of the island.|だいひょう,ひょうげん|その地図は島を表したものだ。|
representative|代表者、代理人|Each class chose a *representative*.|だいひょうしゃ,だいりにん|各クラスは代表者を選んだ。|
reproduction|繁殖、複製|The book explains the *reproduction* of plants.|はんしょく,ふくせい|その本は植物の繁殖について説明している。|
reptile|爬虫類|Snakes and lizards are *reptiles*.|はちゅうるい|ヘビとトカゲは爬虫類だ。|
reputation|評判、名声|The school has a good *reputation*.|ひょうばん,めいせい|その学校は評判がよい。|
requirement|必要条件、必需品|A degree is a *requirement* for this job.|ひつようじょうけん,ひつじゅひん|この仕事には学位が必要条件だ。|
resemblance|(外見などの)類似、似ていること|He has a strong *resemblance* to his father.|がいけん,るいじ,に|彼は父親にとてもよく似ている。|
residence|住居、居住|This is the official *residence* of the president.|じゅうきょ,きょじゅう|ここは大統領の公邸だ。|
residency|居住(権)、研修医期間|She applied for *residency* in Canada.|きょじゅう,けん,けんしゅういきかん|彼女はカナダでの居住権を申請した。|
resident|居住者、住民|The *residents* complained about the noise.|きょじゅうしゃ,じゅうみん|住民たちは騒音について不平を言った。|
resignation|辞任、辞表|He handed in his *resignation* yesterday.|じにん,じひょう|彼は昨日、辞表を出した。|
resilience|回復力、立ち直る力|The people showed great *resilience* after the flood.|かいふくりょく,た,なお,ちから|人々は洪水の後、大きな回復力を見せた。|
resin|樹脂|The tree produces a sticky *resin*.|じゅし|その木はねばねばした樹脂を出す。|
resistance|抵抗(力)|The army met strong *resistance*.|ていこう,ちから|その軍隊は強い抵抗に遭った。|
respondent|(調査などの)回答者|Most *respondents* said they were satisfied.|ちょうさ,かいとうしゃ|回答者のほとんどが満足していると答えた。|
restriction|制限、制約|There are *restrictions* on water use this summer.|せいげん,せいやく|今年の夏は水の使用に制限がある。|
resumption|再開、続行|Everyone hopes for the *resumption* of the talks.|さいかい,ぞっこう|だれもが話し合いの再開を願っている。|
resurgence|(活動などの)復活、再起|There has been a *resurgence* of interest in vinyl records.|かつどう,ふっかつ,さいき|レコード盤への関心が再び高まっている。|
retail|小売り|She has worked in *retail* for ten years.|こう|彼女は10年間、小売業で働いている。|
retailer|小売業者|The company is a large clothing *retailer*.|こうりぎょうしゃ|その会社は大手の衣料品小売業者だ。|
retention|保持、記憶(力)|This drink helps the body's *retention* of water.|ほじ,きおく,ちから|この飲み物は体が水分を保つのを助ける。|
retrieval|回収、(情報の)検索|The computer makes data *retrieval* easy.|かいしゅう,じょうほう,けんさく|コンピューターはデータの検索を簡単にする。|
returnee|帰国者、帰国子女|The class has several *returnees* from abroad.|きこくしゃ,きこくしじょ|そのクラスには海外からの帰国生が何人かいる。|
revelation|意外な新事実、暴露|The *revelation* about his past shocked us.|いがい,しんじじつ,ばくろ|彼の過去についての新事実は私たちに衝撃を与えた。|
revision|改訂、修正|The report needs a few *revisions*.|かいてい,しゅうせい|その報告書にはいくつか修正が必要だ。|
revitalization|再活性化、復興|The mayor promised the *revitalization* of the town.|さいかっせいか,ふっこう|市長は町の再活性化を約束した。|
revival|復活、復興|The old song is enjoying a *revival*.|ふっかつ,ふっこう|その古い歌の人気が復活している。|
revolt|反乱、暴動|The farmers' *revolt* lasted a month.|はんらん,ぼうどう|その農民の反乱は1か月続いた。|
revolution|革命、(天体の)公転|The *revolution* changed the country forever.|かくめい,てんたい,こうてん|その革命は国を永遠に変えた。|
rhetoric|美辞麗句、修辞法|The speech was full of empty *rhetoric*.|びじれいく,しゅうじほう|その演説は中身のない美辞麗句ばかりだった。|
rhinoceros|サイ|The *rhinoceros* has a thick skin.||サイは皮膚が厚い。|
rib|肋骨、あばら骨|He broke a *rib* when he fell.|ろっこつ,ぼね|彼は転んで肋骨を1本折った。|
rigidity|硬さ、厳格さ|The *rigidity* of the rules annoyed the students.|かた,げんかく|規則の厳しさは生徒たちをいらいらさせた。|
riot|暴動、騒動|The police stopped the *riot*.|ぼうどう,そうどう|警察がその暴動を止めた。|
rite|(宗教的な)儀式|The priest performed the *rite*.|しゅうきょうてき,ぎしき|司祭がその儀式を行った。|
ritual|(宗教的な)儀式、習慣的行為|Drinking tea is a morning *ritual* for her.|しゅうきょうてき,ぎしき,しゅうかんてきこうい|お茶を飲むことは彼女の朝の決まった習慣だ。|
rival|競争相手、ライバル|The two schools are old *rivals*.|きょうそうあいて|その二つの学校は昔からのライバルだ。|
rivalry|競争、対抗(意識)|There is a friendly *rivalry* between the brothers.|きょうそう,たいこう,いしき|その兄弟の間には仲のよい対抗意識がある。|
robbery|強盗(事件)|There was a *robbery* at the bank yesterday.|ごうとう,じけん|昨日、その銀行で強盗事件があった。|
roster|勤務当番表、名簿|Check the *roster* to see when you work.|きんむとうばんひょう,めいぼ|いつ働くか、勤務表を確認しなさい。|
routine|決まりきった仕事、日課|Exercise is part of my daily *routine*.|き,しごと,にっか|運動は私の日課の一つだ。|
rubbish|ごみ、くだらないもの|Please put your *rubbish* in the bin.||ごみはごみ箱に入れてください。|
rudeness|無礼、不作法|I was shocked by his *rudeness*.|ぶれい,ぶさほう|私は彼の無礼さに驚いた。|
runway|滑走路|The plane is waiting on the *runway*.|かっそうろ|その飛行機は滑走路で待機している。|
rust|さび|The old car is covered with *rust*.||その古い車はさびだらけだ。|
safari|(アフリカでの)狩猟旅行、サファリ|They saw lions on their *safari*.|しゅりょうりょこう|彼らはサファリでライオンを見た。|
salmon|サケ|*Salmon* return to the river to lay eggs.||サケは卵を産むために川に戻る。|
sanctuary|(鳥獣の)保護区、聖域|The island is a bird *sanctuary*.|ちょうじゅう,ほごく,せいいき|その島は鳥の保護区だ。|
sanitation|公衆衛生、衛生設備|Poor *sanitation* leads to disease.|こうしゅうえいせい,えいせいせつび|不十分な衛生設備は病気につながる。|
satellite|(人工)衛星|The *satellite* sends weather data to the earth.|じんこう,えいせい|その人工衛星は気象データを地球に送っている。|
Saturn|土星|*Saturn* is famous for its rings.|どせい|土星は環があることで有名だ。|
scam|詐欺、ペテン|The email was a *scam*.|さぎ|そのメールは詐欺だった。|
scenery|(美しい)景色、舞台装置|We stopped the car to enjoy the *scenery*.|うつく,けしき,ぶたいそうち|私たちは景色を楽しむために車を止めた。|
scheme|計画、たくらみ|The city has a *scheme* to plant more trees.|けいかく|市にはもっと木を植える計画がある。|
scope|(活動・研究などの)範囲、余地|That question is beyond the *scope* of this book.|かつどう,けんきゅう,はんい,よち|その問題はこの本の範囲を超えている。|
script|台本、脚本|The actor learned the *script* by heart.|だいほん,きゃくほん|その俳優は台本を暗記した。|
scrutiny|綿密な調査、監視|The company's accounts are under *scrutiny*.|めんみつ,ちょうさ,かんし|その会社の帳簿は綿密に調べられている。|
sculpture|彫刻(作品)|There is a large *sculpture* in the park.|ちょうこく,さくひん|公園には大きな彫刻がある。|
scurvy|壊血病|Sailors ate oranges to prevent *scurvy*.|かいけつびょう|船乗りたちは壊血病を防ぐためにオレンジを食べた。|
seabed|海底|The ship lies on the *seabed*.|かいてい|その船は海底に沈んでいる。|
seclusion|隔絶、隠遁|The writer lived in *seclusion*.|かくぜつ,いんとん|その作家は人目を避けて暮らした。|
sector|(産業などの)部門、分野|She works in the health *sector*.|さんぎょう,ぶもん,ぶんや|彼女は医療部門で働いている。|
security|安全、警備|*Security* at the airport is very tight.|あんぜん,けいび|その空港の警備はとても厳しい。|
segment|部分、区分|She ate a *segment* of the orange.|ぶぶん,くぶん|彼女はオレンジを一房食べた。|
seizure|押収、(病気の)発作|The police announced the *seizure* of the stolen goods.|おうしゅう,びょうき,ほっさ|警察は盗品の押収を発表した。|
selection|選択、選ばれたもの|The shop has a wide *selection* of shoes.|せんたく,えら|その店は靴の品ぞろえが豊富だ。|
Senate|(アメリカなどの)上院|The *Senate* will vote on the bill tomorrow.|じょういん|上院は明日、その法案について投票する。|
sensation|感覚、大評判|The new song caused a *sensation*.|かんかく,だいひょうばん|その新しい歌は大評判になった。|
sensitivity|敏感さ、感受性|This toothpaste reduces *sensitivity* to cold.|びんかん,かんじゅせい|この歯磨き粉は冷たいものがしみるのを抑える。|
sentence|(刑の)判決、文|The judge gave him a light *sentence*.|けい,はんけつ,ぶん|裁判官は彼に軽い刑を言い渡した。|
sequel|(小説・映画などの)続編|The *sequel* was better than the first movie.|しょうせつ,えいが,ぞくへん|続編は最初の映画よりよかった。|
sermon|(教会での)説教|The priest gave a long *sermon*.|きょうかい,せっきょう|司祭は長い説教をした。|
session|会合、(議会の)開会|The training *session* lasts two hours.|かいごう,ぎかい,かいかい|その研修は2時間続く。|
settlement|合意、解決、入植地|The two sides reached a *settlement*.|ごうい,かいけつ,にゅうしょくち|両者は合意に達した。|
settler|入植者、開拓者|The first *settlers* built wooden houses.|にゅうしょくしゃ,かいたくしゃ|最初の開拓者たちは木の家を建てた。|
sewage|下水、汚水|*Sewage* must be cleaned before it enters the river.|げすい,おすい|下水は川に入る前にきれいにしなければならない。|
sewer|下水道、下水管|A *sewer* runs under this street.|げすいどう,げすいかん|この通りの下には下水道が通っている。|
shake-up|(組織の)大改革、再編|The new boss announced a *shake-up* of the staff.|そしき,だいかいかく,さいへん|新しい上司は職員の大幅な入れ替えを発表した。|
shard|(ガラス・陶器などの)破片|He cut his finger on a *shard* of glass.|とうき,はへん|彼はガラスの破片で指を切った。|
shelter|避難所、住まい|The family found *shelter* in a school.|ひなんしょ,す|その家族は学校に避難した。|
shipwreck|難破(船)|Only one man survived the *shipwreck*.|なんぱ,ふね|その難破で生き残ったのは一人の男だけだった。|
shortage|不足|There is a *shortage* of nurses.|ふそく|看護師が不足している。|
shortfall|不足(額)|The city faces a budget *shortfall*.|ふそく,がく|その都市は予算不足に直面している。|
showdown|(最終的な)対決、決着の場|The two teams will meet in a final *showdown*.|さいしゅうてき,たいけつ,けっちゃく,ば|その2チームは最後の決戦で対戦する。|
shrinkage|縮小、減少|Wash the sweater in cold water to avoid *shrinkage*.|しゅくしょう,げんしょう|縮まないようにセーターは冷たい水で洗いなさい。|
shuttle|近距離往復便|A *shuttle* runs between the hotel and the airport.|きんきょりおうふくびん|そのホテルと空港の間を往復バスが走っている。|
sibling|(男女の別なく)兄弟姉妹|Do you have any *siblings*?|だんじょ,べつ,きょうだいしまい|兄弟か姉妹はいますか。|
signature|署名、特徴|Please write your *signature* here.|しょめい,とくちょう|ここに署名をしてください。|
significance|重要性、意義|He explained the *significance* of the discovery.|じゅうようせい,いぎ|彼はその発見の重要性を説明した。|
simulation|模擬実験、シミュレーション|Pilots train with a flight *simulation*.|もぎじっけん|パイロットは飛行の模擬実験で訓練する。|
sin|(宗教・道徳上の)罪|Lying is considered a *sin* in many religions.|しゅうきょう,どうとくじょう,つみ|多くの宗教でうそをつくことは罪とされている。|
sincerity|誠実さ|No one doubted her *sincerity*.|せいじつ|彼女の誠実さを疑う人はいなかった。|
skepticism|懐疑(的な態度)|The plan was met with *skepticism*.|かいぎ,てき,たいど|その計画は疑いの目で見られた。|
skull|頭蓋骨|The helmet protects your *skull*.|ずがいこつ|ヘルメットは頭蓋骨を守る。|
slant|傾斜、偏った見方|The roof has a sharp *slant*.|けいしゃ,かたよ,みかた|その屋根は急な傾斜になっている。|
slaughter|(大量)虐殺、食肉処理|The law bans the *slaughter* of whales.|たいりょう,ぎゃくさつ,しょくにくしょり|その法律はクジラの大量捕殺を禁じている。|
slavery|奴隷制度|*Slavery* ended in the country in 1865.|どれいせいど|その国では1865年に奴隷制度が終わった。|
slump|(売り上げなどの)急落、不調|The company suffered a *slump* in sales.|う,あ,きゅうらく,ふちょう|その会社は売り上げの急落に苦しんだ。|
smuggler|密輸業者|The *smugglers* hid the gold in a boat.|みつゆぎょうしゃ|密輸業者たちは金塊をボートに隠した。|
sobriety|しらふ、節酒|He celebrated ten years of *sobriety*.|せっしゅ|彼はお酒をやめて10年になるのを祝った。|
socket|(電気の)コンセント、受け口|He put the plug into the *socket*.|でんき,う,ぐち|彼はプラグをコンセントに差し込んだ。|
soil|土壌、土|The *soil* here is good for growing potatoes.|どじょう,つち|ここの土はジャガイモを育てるのに適している。|
solar power|太陽光発電、太陽エネルギー|The school runs on *solar power*.|たいようこうはつでん,たいよう|その学校は太陽光発電で電力をまかなっている。|
solemnity|厳粛さ、荘厳さ|The *solemnity* of the ceremony moved him.|げんしゅく,そうごん|その式典の厳粛さは彼を感動させた。|
solitude|孤独、独りでいること|She enjoys the *solitude* of the mountains.|こどく,ひと|彼女は山で独り静かに過ごすのが好きだ。|
solstice|夏至、冬至|The summer *solstice* is the longest day of the year.|げし,とうじ|夏至は一年で最も昼が長い日だ。|
solution|解決(策)、溶液|We must find a *solution* to this problem.|かいけつ,さく,ようえき|この問題の解決策を見つけなければならない。|
sonar|水中音波探知機、ソナー|The ship used *sonar* to find the wreck.|すいちゅうおんぱたんちき|その船はソナーを使って沈没船を見つけた。|
sophistication|洗練、精巧さ|I was impressed by the *sophistication* of the design.|せんれん,せいこう|私はそのデザインの洗練された美しさに感心した。|
soybean|大豆|Tofu is made from *soybeans*.|だいず|豆腐は大豆から作られる。|
spacecraft|宇宙船、宇宙探査機|The *spacecraft* landed on the moon.|うちゅうせん,うちゅうたんさき|その宇宙船は月に着陸した。|
spaceship|宇宙船|He built a model of a *spaceship*.|うちゅうせん|彼は宇宙船の模型を作った。|
sparrow|スズメ|A *sparrow* was eating bread on the table.||スズメがテーブルの上でパンを食べていた。|
species|(生物の)種|Many *species* of birds live in this forest.|せいぶつ,しゅ|この森には多くの種類の鳥が住んでいる。|
specimen|標本、見本|The museum has a fine *specimen* of the butterfly.|ひょうほん,みほん|その博物館にはそのチョウの見事な標本がある。|
spectacle|(壮大な)光景、見世物|The parade was a wonderful *spectacle*.|そうだい,こうけい,みせもの|そのパレードはすばらしい光景だった。|
spectator|(スポーツなどの)観客|The *spectators* cheered for both teams.|かんきゃく|観客は両チームに声援を送った。|
speculation|推測、投機|There is *speculation* that he will quit.|すいそく,とうき|彼が辞めるのではないかという推測がある。|
spell|一続きの期間、呪文|We had a long *spell* of dry weather.|ひとつづ,きかん,じゅもん|長い間、乾燥した天気が続いた。|
sperm|精子|The *sperm* meets the egg to begin a new life.|せいし|精子は卵子と出会って新しい命が始まる。|
sphere|球体、領域|The earth is not a perfect *sphere*.|きゅうたい,りょういき|地球は完全な球体ではない。|
spine|背骨、脊柱|The *spine* supports your body.|せぼね,せきちゅう|背骨は体を支えている。|
spite|悪意、意地悪|She broke the toy out of *spite*.|あくい,いじわる|彼女は意地悪でそのおもちゃを壊した。|
spleen|脾臓|The *spleen* helps clean the blood.|ひぞう|脾臓は血液をきれいにするのを助ける。|
splinter|(木などの)とげ、細長い破片|He got a *splinter* in his finger.|き,ほそなが,はへん|彼の指に木のとげが刺さった。|
spontaneity|自発性、自然さ|I like the *spontaneity* of children.|じはつせい,しぜん|私は子供の自然なところが好きだ。|
square|正方形、広場|People gathered in the town *square*.|せいほうけい,ひろば|人々は町の広場に集まった。|
squid|イカ|We ate fried *squid* at the restaurant.||私たちはレストランでイカのフライを食べた。|
stability|安定(性)|The country needs political *stability*.|あんてい,せい|その国には政治の安定が必要だ。|
stain|しみ、汚れ|There is a coffee *stain* on my shirt.|よご|私のシャツにコーヒーのしみがついている。|
stamina|体力、持久力|You need *stamina* to run a marathon.|たいりょく,じきゅうりょく|マラソンを走るには体力が必要だ。|
standstill|停止、行き詰まり|Traffic came to a *standstill*.|ていし,い,づ|車の流れが完全に止まった。|
starvation|飢餓、餓死|Food aid saved many people from *starvation*.|きが,がし|食料援助は多くの人を飢餓から救った。|
statistics|統計(学)|*Statistics* show that crime is falling.|とうけい,がく|統計によると、犯罪は減っている。|
stem|(草木の)茎、幹|Cut the *stems* before you put the flowers in water.|くさき,くき,みき|花を水に入れる前に茎を切りなさい。|
stimulation|刺激(すること)|Babies need *stimulation* to develop.|しげき|赤ん坊の発達には刺激が必要だ。|
stimulus|刺激(となるもの)|Plants respond to the *stimulus* of light.|しげき|植物は光の刺激に反応する。|
stock|在庫、株式|That size is out of *stock*.|ざいこ,かぶしき|そのサイズは在庫切れだ。|
stopover|(旅行の)途中下車、短期滞在|We had a *stopover* in Hong Kong.|りょこう,とちゅうげしゃ,たんきたいざい|私たちは途中、香港に立ち寄った。|
storage|貯蔵、保管|The basement is used for *storage*.|ちょぞう,ほかん|その地下室は物の保管に使われている。|
storehouse|倉庫、(知識などの)宝庫|The *storehouse* was full of rice.|そうこ,ちしき,ほうこ|その倉庫は米でいっぱいだった。|
strain|緊張、負担|He is under a lot of *strain* at work.|きんちょう,ふたん|彼は仕事で大きな負担を感じている。|
strategy|戦略、方策|The team changed its *strategy*.|せんりゃく,ほうさく|そのチームは戦略を変えた。|
stroke|脳卒中、一打|His grandfather had a *stroke* last year.|のうそっちゅう,いちだ|彼の祖父は昨年、脳卒中になった。|
structure|構造、建造物|The bridge is a strong *structure*.|こうぞう,けんぞうぶつ|その橋は頑丈な建造物だ。|
stunt|妙技、離れ業|The actor does his own *stunts*.|みょうぎ,はな,わざ|その俳優は危険な演技も自分でこなす。|
submission|提出(物)、服従|The deadline for *submission* is Friday.|ていしゅつ,もの,ふくじゅう|提出の締め切りは金曜日だ。|
subordinate|部下、下位の人|He is kind to his *subordinates*.|ぶか,かい,ひと|彼は部下に優しい。|
subscription|定期購読(料)、会費|I canceled my *subscription* to the magazine.|ていきこうどく,りょう,かいひ|私はその雑誌の定期購読をやめた。|
subsidy|補助金、助成金|Farmers receive *subsidies* from the government.|ほじょきん,じょせいきん|農家は政府から補助金を受け取っている。|
subsistence|最低限の生活、生存|The family depended on fishing for *subsistence*.|さいていげん,せいかつ,せいぞん|その家族は生きるために漁に頼っていた。|
substance|物質、中身|Water is a common *substance*.|ぶっしつ,なかみ|水はありふれた物質だ。|
substitution|代用、置き換え|The coach made a *substitution* in the second half.|だいよう,お,か|監督は後半に選手を交代させた。|
subtlety|微妙さ、繊細さ|The *subtlety* of the flavor surprised me.|びみょう,せんさい|私はその味の繊細さに驚いた。|
subtraction|引き算、控除|The children are learning *subtraction*.|ひ,ざん,こうじょ|子供たちは引き算を習っている。|
succession|連続、継承|He won three games in *succession*.|れんぞく,けいしょう|彼は3試合続けて勝った。|
successor|後継者、後任者|The company is looking for a *successor* to the president.|こうけいしゃ,こうにんしゃ|その会社は社長の後継者を探している。|
suite|(ホテルの)スイートルーム、一続きの部屋|They stayed in a *suite* on the top floor.|ひとつづ,へや|彼らは最上階のスイートルームに泊まった。|
sulfur|硫黄|The hot spring smells of *sulfur*.|いおう|その温泉は硫黄のにおいがする。|
sulfuric acid|硫酸|*Sulfuric acid* is very dangerous to touch.|りゅうさん|硫酸に触れるのはとても危険だ。|
summit|首脳会談、頂上|They reached the *summit* before sunrise.|しゅのうかいだん,ちょうじょう|彼らは日の出前に頂上に着いた。|
superstition|迷信|It is only a *superstition* that black cats are unlucky.|めいしん|黒猫が不吉だというのはただの迷信だ。|
supervision|監督、管理|Children may swim only under *supervision*.|かんとく,かんり|子供は監督の下でのみ泳ぐことができる。|
supervisor|監督者、上司|My *supervisor* checks my work every day.|かんとくしゃ,じょうし|上司は毎日、私の仕事を確認する。|
supporter|支持者、後援者|The candidate thanked her *supporters*.|しじしゃ,こうえんしゃ|その候補者は支持者たちに感謝した。|
suppression|鎮圧、抑制|The *suppression* of the news angered people.|ちんあつ,よくせい|その報道を抑え込んだことは人々を怒らせた。|
supremacy|優位、主権|The two teams fought for *supremacy*.|ゆうい,しゅけん|その2チームは首位を争った。|
surcharge|追加料金、割増料金|There is a *surcharge* for heavy bags.|ついかりょうきん,わりましりょうきん|重い荷物には追加料金がかかる。|
surgery|(外科)手術、外科|He had *surgery* on his knee.|げか,しゅじゅつ,げか|彼はひざの手術を受けた。|
surveillance|(容疑者などの)監視|The house was under police *surveillance*.|ようぎしゃ,かんし|その家は警察に監視されていた。|
survey|(意見などの)調査、測量|The school did a *survey* on lunch menus.|いけん,ちょうさ,そくりょう|その学校は給食の献立についての調査を行った。|
suspension|(一時的な)停止、停学、停職|Fighting led to his *suspension* from school.|いちじてき,ていし,ていがく,ていしょく|けんかをして彼は停学になった。|
suspicion|疑い、容疑|He looked at the stranger with *suspicion*.|うたが,ようぎ|彼は疑いの目で見知らぬ人を見た。|
sustainability|持続可能性|The company cares about *sustainability*.|じぞくかのうせい|その会社は持続可能性を大切にしている。|
sustenance|食物、栄養|The birds find *sustenance* in the forest.|しょくもつ,えいよう|鳥たちは森で食べ物を見つける。|
swamp|沼地、湿地|Alligators live in the *swamp*.|ぬまち,しっち|その沼地にはワニが住んでいる。|
swarm|(昆虫などの)群れ、大群|A *swarm* of bees flew out of the tree.|こんちゅう,む,たいぐん|ハチの群れが木から飛び出した。|
sweat|汗|He wiped the *sweat* from his face.|あせ|彼は顔の汗をぬぐった。|
sympathy|同情、共感|We felt great *sympathy* for the family.|どうじょう,きょうかん|私たちはその家族に深く同情した。|
symptom|症状、兆候|A fever is a *symptom* of the flu.|しょうじょう,ちょうこう|熱はインフルエンザの症状だ。|
syndrome|症候群|The doctor explained the *syndrome* to the parents.|しょうこうぐん|医師はその症候群について両親に説明した。|
synthesis|総合、合成|The book is a *synthesis* of many ideas.|そうごう,ごうせい|その本は多くの考えを総合したものだ。|
tactics|戦術、作戦|The coach explained the *tactics* to the players.|せんじゅつ,さくせん|監督は選手たちに作戦を説明した。|
tariff|関税、料金表|The government raised the *tariff* on imported cars.|かんぜい,りょうきんひょう|政府は輸入車の関税を引き上げた。|
technique|技術、技巧|She learned a new painting *technique*.|ぎじゅつ,ぎこう|彼女は新しい絵の技法を学んだ。|
tedium|退屈、単調さ|He listened to music to escape the *tedium* of the work.|たいくつ,たんちょう|彼は仕事の退屈さを紛らすために音楽を聞いた。|
temper|気性、短気|He lost his *temper* and shouted.|きしょう,たんき|彼はかっとなってどなった。|
temperament|気質、気性|The horse has a calm *temperament*.|きしつ,きしょう|その馬は穏やかな気性だ。|
temptation|誘惑|He resisted the *temptation* to eat the cake.|ゆうわく|彼はケーキを食べたい誘惑に耐えた。|
tenant|借家人、賃借人|The *tenants* pay rent every month.|しゃくやにん,ちんしゃくにん|借家人は毎月、家賃を払う。|
tension|緊張(状態)|There was *tension* between the two countries.|きんちょう,じょうたい|両国の間には緊張があった。|
termination|終了、(契約の)満了|The *termination* of the contract surprised him.|しゅうりょう,けいやく,まんりょう|契約の終了は彼を驚かせた。|
termite|シロアリ|*Termites* damaged the wooden house.||シロアリがその木の家に被害を与えた。|
terrain|地形、地勢|The truck can drive over rough *terrain*.|ちけい,ちせい|そのトラックはでこぼこの地形でも走れる。|
territory|領土、縄張り|The tiger protects its *territory*.|りょうど,なわば|トラは縄張りを守る。|
testament|証拠(となるもの)、遺言(書)|The bridge is a *testament* to their skill.|しょうこ,ゆいごん,しょ|その橋は彼らの技術の証拠だ。|
texture|手触り、質感|I like the soft *texture* of this cloth.|てざわ,しつかん|私はこの布の柔らかい手触りが好きだ。|
theft|窃盗、盗み|He reported the *theft* of his bicycle.|せっとう,ぬす|彼は自転車の盗難を届け出た。|
thermostat|温度自動調節器、サーモスタット|Set the *thermostat* to twenty degrees.|おんどじどうちょうせつき|温度調節器を20度に設定しなさい。|
thesis|(学位)論文、主張|She is writing a *thesis* on Japanese art.|がくい,ろんぶん,しゅちょう|彼女は日本美術についての論文を書いている。|
thief|泥棒|The *thief* ran away with the bag.|どろぼう|泥棒はかばんを持って逃げた。|
thigh|太もも|He has a pain in his left *thigh*.|ふと|彼は左の太ももが痛い。|
thorn|(植物の)とげ|A rose has sharp *thorns*.|しょくぶつ|バラには鋭いとげがある。|
threat|脅し、脅威|Pollution is a *threat* to sea life.|おど,きょうい|汚染は海の生き物にとって脅威だ。|
throne|王座、王位|The prince came to the *throne* at twenty.|おうざ,おうい|王子は20歳で王位に就いた。|
timetable|時刻表、時間割|Check the *timetable* for the next train.|じこくひょう,じかんわり|次の列車を時刻表で確認しなさい。|
timidity|臆病、内気|Her *timidity* kept her from speaking up.|おくびょう,うちき|彼女は内気なので意見を言えなかった。|
tip|先端、助言、チップ|He touched the *tip* of his nose.|せんたん,じょげん|彼は鼻の先を触った。|
token|しるし、代用貨幣|She gave me a gift as a *token* of her thanks.|だいようかへい|彼女は感謝のしるしとして私に贈り物をくれた。|
tolerance|寛容、忍耐(力)|The school teaches *tolerance* of other cultures.|かんよう,にんたい,ちから|その学校はほかの文化への寛容さを教えている。|
toll|(道路などの)通行料、死傷者数|Drivers must pay a *toll* to use the bridge.|どうろ,つうこうりょう,ししょうしゃすう|その橋を使うには、運転手は通行料を払わなければならない。|
tomb|墓|The king's *tomb* was full of gold.|はか|その王の墓は黄金でいっぱいだった。|
torch|たいまつ、聖火|The runner carried the Olympic *torch*.|せいか|その走者はオリンピックの聖火を運んだ。|
torment|(激しい)苦痛、苦悩|The insects were a *torment* to the horses.|はげ,くつう,くのう|その虫は馬たちにとってひどい苦痛だった。|
tornado|竜巻|The *tornado* destroyed several houses.|たつまき|その竜巻は何軒かの家を壊した。|
torture|拷問、ひどい苦痛|Waiting for the results was *torture*.|ごうもん,くつう|結果を待つのは拷問のようにつらかった。|
toxin|毒素|The body removes *toxins* naturally.|どくそ|体は自然に毒素を取り除く。|
trafficking|(麻薬などの)密売、不正取引|The police are fighting drug *trafficking*.|まやく,みつばい,ふせいとりひき|警察は麻薬の密売と闘っている。|
tragedy|悲劇、惨事|The accident was a terrible *tragedy*.|ひげき,さんじ|その事故はひどい悲劇だった。|
trait|(性格などの)特徴、特性|Honesty is his best *trait*.|せいかく,とくちょう,とくせい|正直さは彼の最もよい特徴だ。|
traitor|裏切り者、反逆者|They called him a *traitor*.|うらぎ,しゃ,はんぎゃくしゃ|彼らは彼を裏切り者と呼んだ。|
trance|催眠状態、恍惚状態|He stared at the fire as if in a *trance*.|さいみんじょうたい,こうこつじょうたい|彼はうっとりしたように火をじっと見つめた。|
transaction|(商)取引、処理|The bank keeps a record of every *transaction*.|しょう,とりひき,しょり|その銀行はすべての取引を記録している。|
transcript|写し、成績証明書|I read the *transcript* of the interview.|うつ,せいせきしょうめいしょ|私はそのインタビューを文字にしたものを読んだ。|
transcription|書き写すこと、筆写|The *transcription* of the tape took hours.|か,うつ,ひっしゃ|そのテープの文字起こしには何時間もかかった。|
transformation|(完全な)変化、変形|The town has undergone a complete *transformation*.|かんぜん,へんか,へんけい|その町はすっかり変わった。|
transmission|伝達、(病気の)伝染|Washing hands stops the *transmission* of disease.|でんたつ,びょうき,でんせん|手を洗うと病気がうつるのを防げる。|
transparency|透明性|People want more *transparency* from the government.|とうめいせい|人々は政府にもっと透明性を求めている。|
trauma|精神的外傷、トラウマ|He got help to deal with his *trauma*.|せいしんてきがいしょう|彼は心の傷と向き合うために助けを得た。|
treaty|(国家間の)条約|The two nations signed a peace *treaty*.|こっかかん,じょうやく|両国は平和条約に署名した。|
tremor|小さな地震、震え|A small *tremor* shook the house.|ちい,じしん,ふる|小さな地震が家を揺らした。|
triumph|大勝利、偉業|The victory was a *triumph* for the small team.|だいしょうり,いぎょう|その勝利は小さなチームにとって偉業だった。|
tropic|回帰線、(the ~sで)熱帯地方|Many colorful birds live in the *tropics*.|かいきせん,ねったいちほう|熱帯地方には色鮮やかな鳥がたくさん住んでいる。|
tropical rain forest|熱帯雨林|The *tropical rain forest* is home to many animals.|ねったいうりん|熱帯雨林には多くの動物が住んでいる。|
tuition|授業料|The school offers free *tuition* to local students.|じゅぎょうりょう|その学校は地元の学生の授業料を無料にしている。|
tuition fee|授業料、学費|The *tuition fee* must be paid by April.|じゅぎょうりょう,がくひ|授業料は4月までに払わなければならない。|
tuna|マグロ|He made a *tuna* sandwich for lunch.||彼は昼食にマグロのサンドイッチを作った。|
turtle|カメ|The *turtle* laid its eggs in the sand.||そのカメは砂の中に卵を産んだ。|
tyranny|専制政治、圧制|The people fought against *tyranny*.|せんせいせいじ,あっせい|人々は圧制と戦った。|
tyrant|暴君、専制君主|The *tyrant* took food from the poor.|ぼうくん,せんせいくんしゅ|その暴君は貧しい人々から食べ物を奪った。|
undergraduate|(学部の)大学生|He is an *undergraduate* at Kyoto University.|がくぶ,だいがくせい|彼は京都大学の学部生だ。|
unemployment|失業(率)|*Unemployment* is high in this region.|しつぎょう,りつ|この地域では失業率が高い。|
union|労働組合、結合|The *union* asked for higher wages.|ろうどうくみあい,けつごう|労働組合は賃上げを求めた。|
upbringing|(子供時代の)しつけ、育ち|He had a strict *upbringing*.|こどもじだい,そだ|彼は厳しいしつけを受けて育った。|
upheaval|(社会などの)大変動、激変|The war caused great social *upheaval*.|しゃかい,だいへんどう,げきへん|その戦争は社会に大きな変動をもたらした。|
uproar|大騒ぎ、騒動|The decision caused an *uproar*.|おおさわ,そうどう|その決定は大騒ぎを引き起こした。|
upside|(悪い状況での)よい面、上側|The *upside* is that the job pays well.|わる,じょうきょう,めん,うえがわ|よい面は、その仕事の給料がよいことだ。|
upturn|(景気などの)好転、上昇|There has been an *upturn* in the economy.|けいき,こうてん,じょうしょう|経済が上向いてきた。|
Uranus|天王星|*Uranus* takes 84 years to travel around the sun.|てんのうせい|天王星が太陽の周りを回るのには84年かかる。|
urgency|緊急(性)|He spoke with a sense of *urgency*.|きんきゅう,せい|彼は切迫した様子で話した。|
utensil|(台所などの)用具、器具|The drawer is full of kitchen *utensils*.|だいどころ,ようぐ,きぐ|その引き出しには台所用具がたくさん入っている。|
utility|(電気・ガスなどの)公共事業、有用性|The rent includes *utilities* such as gas and water.|でんき,こうきょうじぎょう,ゆうようせい|その家賃にはガスや水道などの公共料金が含まれている。|
utterance|発言、言葉を発すること|His every *utterance* was recorded.|はつげん,ことば,はっ|彼の発言はすべて記録された。|
vacancy|空室、(職の)欠員|The hotel has no *vacancies* tonight.|くうしつ,しょく,けついん|今夜、そのホテルに空室はない。|
vaccine|ワクチン|Scientists developed a new *vaccine*.||科学者たちは新しいワクチンを開発した。|
vacuum|真空、空白|Sound cannot travel in a *vacuum*.|しんくう,くうはく|音は真空では伝わらない。|
validity|妥当性、有効性|They questioned the *validity* of the test.|だとうせい,ゆうこうせい|彼らはその試験の妥当性に疑問を抱いた。|
vandalism|(公共物などの)破壊行為|The park was closed because of *vandalism*.|こうきょうぶつ,はかいこうい|公園は破壊行為のために閉鎖された。|
vanity|虚栄心、うぬぼれ|His *vanity* made him look in every mirror.|きょえいしん|彼はうぬぼれが強くて鏡を見るたびにのぞき込んだ。|
variation|変化、変動|There is little *variation* in temperature here.|へんか,へんどう|ここでは気温の変化がほとんどない。|
vault|(銀行などの)金庫室、地下貯蔵室|The gold is kept in the bank's *vault*.|ぎんこう,きんこしつ,ちかちょぞうしつ|その金塊は銀行の金庫室に保管されている。|
vegetation|(ある地域の)植物、草木|The hill is covered with thick *vegetation*.|ちいき,しょくぶつ,くさき|その丘はうっそうとした草木に覆われている。|
vein|静脈、血管|The nurse found a *vein* in his arm.|じょうみゃく,けっかん|看護師は彼の腕に静脈を見つけた。|
venture|(冒険的な)事業、ベンチャー|His first business *venture* failed.|ぼうけんてき,じぎょう|彼の最初の事業は失敗した。|
venue|開催地、会場|The *venue* for the concert has changed.|かいさいち,かいじょう|そのコンサートの会場が変わった。|
Venus|金星|*Venus* is brighter than any star in the night sky.|きんせい|金星は夜空のどの星よりも明るい。|
verge|(~の)間際、瀬戸際|She was on the *verge* of tears.|まぎわ,せとぎわ|彼女は今にも泣きそうだった。|
verification|検証、立証|The data needs *verification*.|けんしょう,りっしょう|そのデータは検証が必要だ。|
vertebrate|脊椎動物|A *vertebrate* is an animal with a backbone.|せきついどうぶつ|脊椎動物とは背骨のある動物だ。|
vessel|(大型の)船、容器、血管|A large *vessel* entered the harbor.|おおがた,ふね,ようき,けっかん|大きな船が港に入ってきた。|
vibration|振動|I felt the *vibration* of the engine.|しんどう|私はエンジンの振動を感じた。|
vicinity|近辺、付近|There are no shops in the *vicinity*.|きんぺん,ふきん|近辺には店がない。|
victory|勝利|The fans celebrated the team's *victory*.|しょうり|ファンはチームの勝利を祝った。|
viewpoint|観点、見地|Try to understand her *viewpoint*.|かんてん,けんち|彼女の見方を理解するよう努めなさい。|
vigilance|警戒、用心|The guards must keep constant *vigilance*.|けいかい,ようじん|警備員は絶えず警戒していなければならない。|
vigor|活力、元気|He returned to work with new *vigor*.|かつりょく,げんき|彼は新たな元気を得て仕事に戻った。|
violation|違反、侵害|Parking here is a *violation* of the law.|いはん,しんがい|ここに駐車するのは法律違反だ。|
virus|ウイルス|The *virus* spread through the school.||そのウイルスは学校中に広がった。|
vitality|活力、生命力|She is over eighty but full of *vitality*.|かつりょく,せいめいりょく|彼女は80歳を過ぎているが、活力に満ちている。|
vocation|天職、職業|Nursing is her true *vocation*.|てんしょく,しょくぎょう|看護は彼女の本当の天職だ。|
volcano|火山|The *volcano* has been quiet for years.|かざん|その火山は何年も静かなままだ。|
voucher|商品引換券、割引券|You can use this *voucher* at the restaurant.|しょうひんひきかえけん,わりびきけん|この割引券はそのレストランで使えます。|
vulnerability|(攻撃などに対する)弱さ、もろさ|The test showed a *vulnerability* in the system.|こうげき,たい,よわ|その試験でシステムの弱点が見つかった。|
vulture|ハゲワシ|*Vultures* eat dead animals.||ハゲワシは死んだ動物を食べる。|
walnut|クルミ|She put *walnuts* in the cake.||彼女はケーキにクルミを入れた。|
ward|病棟、(都市の)区|My mother is in the children's *ward* as a nurse.|びょうとう,とし,く|母は小児病棟で看護師をしている。|
warehouse|(商品の)倉庫|The goods are stored in a *warehouse*.|しょうひん,そうこ|その商品は倉庫に保管されている。|
warranty|(商品の)保証(書)|The computer has a two-year *warranty*.|しょうひん,ほしょう,しょ|そのコンピューターには2年間の保証がついている。|
warrior|戦士、武人|The statue shows a brave *warrior*.|せんし,ぶじん|その像は勇敢な戦士を表している。|
weaponry|兵器類|The army bought modern *weaponry*.|へいきるい|その軍隊は近代的な兵器を買った。|
weapons|武器、兵器|The soldiers put down their *weapons*.|ぶき,へいき|兵士たちは武器を置いた。|
weariness|疲労、退屈|His face showed his *weariness*.|ひろう,たいくつ|彼の顔には疲労が表れていた。|
welfare|福祉、幸福|The government spends money on child *welfare*.|ふくし,こうふく|政府は児童福祉にお金を使っている。|
well-being|幸福、健康(な状態)|Friends are important for our *well-being*.|こうふく,けんこう,じょうたい|友人は私たちの幸福にとって大切だ。|
wetland|湿地(帯)|Many birds visit the *wetland* in winter.|しっち,たい|冬には多くの鳥がその湿地を訪れる。|
wheat|小麦|Bread is made from *wheat*.|こむぎ|パンは小麦から作られる。|
wholesaler|卸売業者|The shop buys fruit from a *wholesaler*.|おろしうりぎょうしゃ|その店は卸売業者から果物を買っている。|
width|(横)幅|Measure the *width* of the window.|よこ,はば|窓の幅を測りなさい。|
wilderness|荒野、原生自然|They camped in the *wilderness*.|こうや,げんせいしぜん|彼らは荒野でキャンプをした。|
wildfire|山火事、野火|The *wildfire* burned for two weeks.|やまかじ,のび|その山火事は2週間燃え続けた。|
withdrawal|撤退、(預金の)引き出し|He made a *withdrawal* from his bank account.|てったい,よきん,ひ,だ|彼は銀行の口座からお金を引き出した。|
witness|目撃者、証人|The *witness* described the thief.|もくげきしゃ,しょうにん|目撃者は泥棒の特徴を説明した。|
workforce|(全)労働人口、全従業員|The company cut its *workforce* by ten percent.|ぜん,ろうどうじんこう,ぜんじゅうぎょういん|その会社は従業員を10パーセント減らした。|
workout|(体の)トレーニング、運動|I always feel good after a *workout*.|からだ,うんどう|トレーニングの後はいつも気分がよい。|
workshop|作業場、研修会|She joined a *workshop* on writing.|さぎょうば,けんしゅうかい|彼女は文章の書き方の研修会に参加した。|
wreckage|(事故などの)残骸|Divers searched the *wreckage* of the plane.|じこ,ざんがい|潜水士たちはその飛行機の残骸を調べた。|
wrinkle|しわ|He has deep *wrinkles* around his eyes.||彼は目の周りに深いしわがある。|
wrist|手首|She wears a watch on her left *wrist*.|てくび|彼女は左の手首に時計をはめている。|
yardstick|(評価の)物差し、尺度|Money is not the only *yardstick* of success.|ひょうか,ものさ,しゃくど|お金だけが成功の尺度ではない。|
yearning|切望、憧れ|He felt a *yearning* for his old home.|せつぼう,あこが|彼は昔の家が恋しかった。|
zinc|亜鉛|The roof is covered with *zinc*.|あえん|その屋根は亜鉛で覆われている。|`,
"形容詞": `
abrupt|突然の、ぶっきらぼうな|The meeting came to an *abrupt* end.|とつぜん|その会議は突然終わった。|かいぎ,とつぜんお
absurd|ばかげた|It is *absurd* to expect him to finish it in one day.||彼がそれを一日で終えると期待するのはばかげている。|かれ,いちにち,お,きたい
abundant|豊富な|The region has *abundant* natural resources.|ほうふ|その地域には豊富な天然資源がある。|ちいき,ほうふ,てんねんしげん
adjacent|隣接した|The hotel is *adjacent* to the station.|りんせつ|そのホテルは駅に隣接している。|えき,りんせつ
affluent|裕福な|They live in an *affluent* suburb.|ゆうふく|彼らは裕福な郊外に住んでいる。|かれ,ゆうふく,こうがい,す
ambiguous|(二通り以上に解釈できて)あいまいな|His answer was deliberately *ambiguous*.|ふたとお,いじょう,かいしゃく|彼の答えはわざとあいまいだった。|かれ,こた
arrogant|傲慢な|He is so *arrogant* that he never listens to advice.|ごうまん|彼はとても傲慢なので、人の忠告を決して聞かない。|かれ,ごうまん,ひと,ちゅうこく,けっ,き
authentic|本物の|The museum confirmed that the painting is *authentic*.|ほんもの|博物館はその絵が本物であることを確認した。|はくぶつかん,え,ほんもの,かくにん
bleak|(見通しが)暗い、荒涼とした|The future looks *bleak* for the steel industry.|みとお,くら,こうりょう|鉄鋼業の将来は暗そうだ。|てっこうぎょう,しょうらい,くら
chronic|慢性の|She suffers from *chronic* back pain.|まんせい|彼女は慢性の腰痛に苦しんでいる。|かのじょ,まんせい,ようつう,くる
coherent|首尾一貫した|He could not give a *coherent* explanation.|しゅびいっかん|彼は筋の通った説明ができなかった。|かれ,すじ,とお,せつめい
compulsory|義務的な、必修の|Education is *compulsory* until the age of 15.|ぎむてき,ひっしゅう|15歳までは教育が義務づけられている。|さい,きょういく,ぎむ
contagious|(接触)伝染性の|Chicken pox is highly *contagious*.|せっしょく,でんせんせい|水ぼうそうは非常にうつりやすい。|みず,ひじょう
credible|信用できる|The police found her story *credible*.|しんよう|警察は彼女の話を信用できると考えた。|けいさつ,かのじょ,はなし,しんよう,かんが
crucial|極めて重要な|The next few days will be *crucial* for the talks.|きわ,じゅうよう|次の数日間が、交渉にとって極めて重要になる。|つぎ,すうじつかん,こうしょう,きわ,じゅうよう
cunning|ずるい|The *cunning* fox tricked the crow.||ずるいキツネがカラスをだました。|
defective|欠陥のある|The store replaced the *defective* product.|けっかん|その店は欠陥のある商品を交換した。|みせ,けっかん,しょうひん,こうかん
deliberate|意図的な|It was a *deliberate* attempt to mislead voters.|いとてき|それは有権者を誤解させようとする意図的な試みだった。|ゆうけんしゃ,ごかい,いとてき,こころ
desolate|荒れ果てた、人けのない|They drove through a *desolate* landscape.|あ,は,ひと|彼らは荒れ果てた景色の中を車で通り抜けた。|かれ,あ,は,けしき,なか,くるま,とお,ぬ
dubious|疑わしい、うさんくさい|He made his money through *dubious* business deals.|うたが|彼は怪しげな商売でお金をもうけた。|かれ,あや,しょうばい,かね
durable|耐久性のある|These boots are made of *durable* leather.|たいきゅうせい|このブーツは丈夫な革でできている。|じょうぶ,かわ
eligible|資格のある|Citizens over 18 are *eligible* to vote.|しかく|18歳以上の市民には投票する資格がある。|さいいじょう,しみん,とうひょう,しかく
eloquent|雄弁な|She gave an *eloquent* speech on human rights.|ゆうべん|彼女は人権について雄弁な演説をした。|かのじょ,じんけん,ゆうべん,えんぜつ
exotic|異国風の|The garden is full of *exotic* flowers.|いこくふう|その庭には異国風の花がたくさんある。|にわ,いこくふう,はな
explicit|明白な、はっきり述べられた|She gave *explicit* instructions not to be disturbed.|めいはく,の|彼女は、邪魔をしないようにとはっきり指示した。|かのじょ,じゃま,しじ
extravagant|ぜいたくな、浪費する|They held an *extravagant* wedding at a castle.|ろうひ|彼らは城でぜいたくな結婚式を挙げた。|かれ,しろ,けっこんしき,あ
feasible|実行可能な|The engineers said the plan was *feasible*.|じっこうかのう|技術者たちは、その計画は実行可能だと言った。|ぎじゅつしゃ,けいかく,じっこうかのう,い
fierce|激しい、どう猛な|There is *fierce* competition for jobs.|はげ,もう|仕事を得るための競争は激しい。|しごと,え,きょうそう,はげ
frail|(体が)弱い、もろい|His grandmother is old and *frail*.|からだ,よわ|彼の祖母は年老いて体が弱い。|かれ,そぼ,としお,からだ,よわ
frugal|つましい、質素な|He leads a *frugal* life and saves most of his pay.|しっそ|彼は質素な生活を送り、給料の大部分を貯金している。|かれ,しっそ,せいかつ,おく,きゅうりょう,だいぶぶん,ちょきん
futile|無駄な|All attempts to save the ship were *futile*.|むだ|その船を救おうとする試みはすべて無駄だった。|ふね,すく,こころ,むだ
genuine|心からの|She showed *genuine* concern for the victims.|こころ|彼女は被害者たちを心から気づかった。|かのじょ,ひがいしゃ,こころ,き
hazardous|(健康・安全に)有害な、危険な|*Hazardous* waste must be handled carefully.|けんこう,あんぜん,ゆうがい,きけん|有害な廃棄物は慎重に扱わなければならない。|ゆうがい,はいきぶつ,しんちょう,あつか
hostile|敵意のある|The crowd became *hostile* toward the referee.|てきい|群衆は審判に対して敵意を見せ始めた。|ぐんしゅう,しんぱん,たい,てきい,み,はじ
humid|湿度の高い|Summers in Japan are hot and *humid*.|しつど,たか|日本の夏は暑くて湿度が高い。|にほん,なつ,あつ,しつど,たか
imminent|差し迫った|The volcano shows signs of an *imminent* eruption.|さ,せま|その火山は今にも噴火しそうな兆候を見せている。|かざん,いま,ふんか,ちょうこう,み
impartial|公平な|A judge must remain *impartial*.|こうへい|裁判官は公平でなければならない。|さいばんかん,こうへい
indifferent|無関心な|He seemed *indifferent* to her suffering.|むかんしん|彼は彼女の苦しみに無関心なようだった。|かれ,かのじょ,くる,むかんしん
inevitable|避けられない|Some job losses are *inevitable*.|さ|ある程度の人員削減は避けられない。|ていど,じんいんさくげん,さ
infamous|悪名高い|The city was once *infamous* for its crime rate.|あくめいだか|その都市はかつて犯罪率の高さで悪名高かった。|とし,はんざいりつ,たか,あくめいだか
innate|生まれつきの|Children have an *innate* ability to learn language.|う|子供には言語を身につける生まれつきの能力がある。|こども,げんご,み,う,のうりょく
intact|無傷の、そのままの|The vase survived the fall *intact*.|むきず|その花瓶は落ちても無傷だった。|かびん,お,むきず
intricate|複雑な、入り組んだ|The carpet has an *intricate* pattern.|ふくざつ,い,く|そのじゅうたんには複雑な模様がある。|ふくざつ,もよう
lenient|(処罰などが)寛大な、甘い|The judge was criticized for being too *lenient*.|しょばつ,かんだい,あま|その裁判官は甘すぎると批判された。|さいばんかん,あま,ひはん
lucrative|もうかる|He left teaching for a more *lucrative* job.||彼はもっともうかる仕事に就くために教師を辞めた。|かれ,しごと,つ,きょうし,や
mandatory|(法・規則で)強制の、必須の|Wearing a seat belt is *mandatory*.|ほう,きそく,きょうせい,ひっす|シートベルトの着用は義務だ。|ちゃくよう,ぎむ
meticulous|細部まで入念な、几帳面な|She keeps *meticulous* records of her spending.|さいぶ,にゅうねん,きちょうめん|彼女は支出の記録を几帳面につけている。|かのじょ,ししゅつ,きろく,きちょうめん
mundane|平凡な、日常の|He was tired of *mundane* office tasks.|へいぼん,にちじょう|彼は平凡な事務仕事にうんざりしていた。|かれ,へいぼん,じむしごと
negligible|取るに足りない、ごくわずかな|The difference in price is *negligible*.|と,た|値段の差はごくわずかだ。|ねだん,さ
notable|注目に値する|The town is *notable* for its old churches.|ちゅうもく,あたい|その町は古い教会で有名だ。|まち,ふる,きょうかい,ゆうめい
obsolete|時代遅れの、廃れた|Typewriters have become *obsolete*.|じだいおく,すた|タイプライターは時代遅れになった。|じだいおく
obstinate|頑固な|The *obstinate* child refused to eat.|がんこ|その頑固な子供は食べようとしなかった。|がんこ,こども,た
outrageous|とんでもない、法外な|The hotel charged *outrageous* prices.|ほうがい|そのホテルは法外な料金を請求した。|ほうがい,りょうきん,せいきゅう
persistent|粘り強い、しつこい|A *persistent* salesman called her every day.|ねば,つよ|しつこいセールスマンが毎日彼女に電話をかけてきた。|まいにちかのじょ,でんわ
plausible|もっともらしい|He offered a *plausible* excuse for being late.||彼は遅刻のもっともらしい言い訳をした。|かれ,ちこく,い,わけ
prevalent|広く行き渡った|The disease is *prevalent* in tropical areas.|ひろ,い,わた|その病気は熱帯地域に広く見られる。|びょうき,ねったいちいき,ひろ,み
profound|深い、深遠な|The book had a *profound* effect on me.|ふか,しんえん|その本は私に深い影響を与えた。|ほん,わたし,ふか,えいきょう,あた
prominent|目立つ、著名な|She is a *prominent* figure in politics.|めだ,ちょめい|彼女は政界の著名な人物だ。|かのじょ,せいかい,ちょめい,じんぶつ
prone|(~の)傾向がある|He is *prone* to catching colds.|けいこう|彼はかぜをひきやすい。|かれ
reckless|向こう見ずな、無謀な|He was fined for *reckless* driving.|む,み,むぼう|彼は無謀な運転で罰金を科された。|かれ,むぼう,うんてん,ばっきん,か
redundant|余分な、冗長な|The editor removed *redundant* words from the text.|よぶん,じょうちょう|編集者は文章から余分な言葉を取り除いた。|へんしゅうしゃ,ぶんしょう,よぶん,ことば,と,のぞ
reluctant|気が進まない|She was *reluctant* to lend him money.|き,すす|彼女は彼にお金を貸すのは気が進まなかった。|かのじょ,かれ,かね,か,き,すす
renowned|名高い|The city is *renowned* for its seafood.|なだか|その街は海産物で名高い。|まち,かいさんぶつ,なだか
resilient|立ち直りの早い、回復力のある|Children are often more *resilient* than adults.|た,なお,はや,かいふくりょく|子供は大人より立ち直りが早いことが多い。|こども,おとな,た,なお,はや,おお
rigid|(規則が)厳格な、硬直した|The school has *rigid* rules about uniforms.|きそく,げんかく,こうちょく|その学校には制服についての厳しい規則がある。|がっこう,せいふく,きび,きそく
shrewd|(判断が)抜け目のない|He is a *shrewd* businessman.|はんだん,ぬ,め|彼は抜け目のない実業家だ。|かれ,ぬ,め,じつぎょうか
spontaneous|自発的な、自然に起こる|The audience broke into *spontaneous* applause.|じはつてき,しぜん,お|観客から自然に拍手がわき起こった。|かんきゃく,しぜん,はくしゅ,お
sporadic|散発的な|There was *sporadic* fighting near the border.|さんぱつてき|国境の近くで散発的な戦闘があった。|こっきょう,ちか,さんぱつてき,せんとう
stagnant|停滞した、よどんだ|The economy has been *stagnant* for years.|ていたい|経済は何年も停滞している。|けいざい,なんねん,ていたい
subtle|微妙な、かすかな|There is a *subtle* difference between the two colors.|びみょう|その2つの色には微妙な違いがある。|いろ,びみょう,ちが
superficial|表面的な|He has only a *superficial* knowledge of the subject.|ひょうめんてき|彼はその問題について表面的な知識しかない。|かれ,もんだい,ひょうめんてき,ちしき
susceptible|影響を受けやすい、感染しやすい|Young children are *susceptible* to colds.|えいきょう,う,かんせん|幼い子供はかぜにかかりやすい。|おさな,こども
tedious|退屈な、うんざりする|Entering the data by hand is *tedious* work.|たいくつ|データを手で入力するのは退屈な作業だ。|て,にゅうりょく,たいくつ,さぎょう
tentative|仮の、暫定的な|We made *tentative* plans to meet in May.|かり,ざんていてき|私たちは5月に会う仮の予定を立てた。|わたし,がつ,あ,かり,よてい,た
trivial|ささいな|They often argue about *trivial* matters.||彼らはよくささいなことで言い争う。|かれ,い,あらそ
unanimous|満場一致の|The decision to hire her was *unanimous*.|まんじょういっち|彼女を雇うという決定は満場一致だった。|かのじょ,やと,けってい,まんじょういっち
versatile|多才な、用途の広い|He is a *versatile* actor who can play any role.|たさい,ようと,ひろ|彼はどんな役も演じられる多才な俳優だ。|かれ,やく,えん,たさい,はいゆう
vicious|悪意のある、残忍な|She was the victim of a *vicious* rumor.|あくい,ざんにん|彼女は悪意のあるうわさの被害者だった。|かのじょ,あくい,ひがいしゃ
vigorous|精力的な、活発な|The doctor advised against *vigorous* exercise.|せいりょくてき,かっぱつ|医師は激しい運動をしないように勧めた。|いし,はげ,うんどう,すす
vulnerable|傷つきやすい、攻撃されやすい|Old computers are *vulnerable* to viruses.|きず,こうげき|古いコンピューターはウイルスに弱い。|ふる,よわ
abandoned|見捨てられた、廃墟となった|The police found the car near an *abandoned* factory.|みす,はいきょ|警察は廃工場の近くでその車を見つけた。|けいさつ,はいこうじょう,ちか,くるま,み
abnormal|異常な|The doctor noticed an *abnormal* heartbeat.|いじょう|医師は心拍の異常に気づいた。|いし,しんぱく,いじょう,き
abridged|(本などが)要約された、短縮された|I read an *abridged* version of the novel.|ほん,ようやく,たんしゅく|私はその小説の短縮版を読んだ。|わたし,しょうせつ,たんしゅくばん,よ
abstract|抽象的な|Beauty is an *abstract* idea.|ちゅうしょうてき|美とは抽象的な概念だ。|び,ちゅうしょうてき,がいねん
abusive|口汚い、虐待的な|The player was punished for using *abusive* language.|くちぎたな,ぎゃくたいてき|その選手は口汚い言葉を使ったため罰せられた。|せんしゅ,くちぎたな,ことば,つか,ばっ
acceptable|受け入れられる、許容できる|Such behavior is not *acceptable* in class.|う,い,きょよう|そのような振る舞いは授業中には許されない。|ふ,ま,じゅぎょうちゅう,ゆる
accurate|正確な|The witness gave an *accurate* description of the thief.|せいかく|目撃者は泥棒の特徴を正確に説明した。|もくげきしゃ,どろぼう,とくちょう,せいかく,せつめい
acoustic|音響の、(楽器が)電子装置を使わない|He played an *acoustic* guitar.|おんきょう,がっき,でんしそうち,つか|彼はアコースティックギターを弾いた。|かれ,ひ
acute|(痛みなどが)急性の、鋭い|She felt an *acute* pain in her stomach.|いた,きゅうせい,するど|彼女はおなかに鋭い痛みを感じた。|かのじょ,するど,いた,かん
adequate|(必要を満たすのに)十分な|The town does not have an *adequate* water supply.|ひつよう,み,じゅうぶん|その町には十分な水の供給がない。|まち,じゅうぶん,みず,きょうきゅう
adhesive|粘着性の|Use *adhesive* tape to close the box.|ねんちゃくせい|箱を閉じるには粘着テープを使ってください。|はこ,と,ねんちゃく,つか
administrative|管理の、行政上の|She does *administrative* work at a hospital.|かんり,ぎょうせいじょう|彼女は病院で事務の仕事をしている。|かのじょ,びょういん,じむ,しごと
admirable|称賛に値する|His honesty is *admirable*.|しょうさん,あたい|彼の正直さは称賛に値する。|かれ,しょうじき,しょうさん,あたい
adorable|とてもかわいらしい|What an *adorable* puppy!||なんてかわいらしい子犬でしょう。|こいぬ
adrift|漂流して|The boat was *adrift* at sea for two days.|ひょうりゅう|そのボートは二日間、海を漂流していた。|ふたかかん,うみ,ひょうりゅう
adverse|不利な、逆の|The drug can have *adverse* effects.|ふり,ぎゃく|その薬には副作用が出ることがある。|くすり,ふくさよう,で
affordable|(値段が)手ごろな|The city needs more *affordable* housing.|ねだん,て|その都市には、もっと手ごろな価格の住宅が必要だ。|とし,て,かかく,じゅうたく,ひつよう
aggressive|攻撃的な、積極的な|Some dogs become *aggressive* when they are afraid.|こうげきてき,せっきょくてき|おびえると攻撃的になる犬もいる。|こうげきてき,いぬ
agricultural|農業の|The country exports *agricultural* products.|のうぎょう|その国は農産物を輸出している。|くに,のうさんぶつ,ゆしゅつ
aimless|目的のない|He led an *aimless* life after leaving school.|もくてき|彼は学校を出た後、目的のない生活を送った。|かれ,がっこう,で,あと,もくてき,せいかつ,おく
alert|油断のない、用心深い|Drivers must stay *alert* at all times.|ゆだん,ようじんぶか|運転手は常に注意を怠ってはならない。|うんてんしゅ,つね,ちゅうい,おこた
allied|同盟している、関連した|The *allied* forces won the battle.|どうめい,かんれん|連合軍がその戦いに勝った。|れんごうぐん,たたか,か
amicable|友好的な|The two sides reached an *amicable* agreement.|ゆうこうてき|両者は友好的に合意した。|りょうしゃ,ゆうこうてき,ごうい
ample|(余るほど)十分な|There is *ample* parking behind the store.|あま,じゅうぶん|その店の裏には十分な駐車場がある。|みせ,うら,じゅうぶん,ちゅうしゃじょう
analogous|類似した|The human heart is *analogous* to a pump.|るいじ|人間の心臓はポンプに似ている。|にんげん,しんぞう,に
analytical|分析的な|The job requires strong *analytical* skills.|ぶんせきてき|その仕事には高い分析力が必要だ。|しごと,たか,ぶんせきりょく,ひつよう
ancient|古代の|We visited the ruins of an *ancient* city.|こだい|私たちは古代都市の遺跡を訪れた。|
anonymous|匿名の|The school received an *anonymous* letter.|とくめい|その学校は匿名の手紙を受け取った。|
Antarctic|南極の|Penguins live in the *Antarctic* region.|なんきょく|ペンギンは南極地方に住んでいる。|
anxious|心配している、切望して|She was *anxious* about her test results.|しんぱい,せつぼう|彼女は試験の結果を心配していた。|
apparent|明らかな、見たところ~らしい|It was *apparent* that he was tired.|あき,み|彼が疲れているのは明らかだった。|
applicable|適用できる、当てはまる|This discount is *applicable* only to students.|てきよう,あ|この割引は学生にだけ適用される。|
appreciative|感謝している|We are deeply *appreciative* of your support.|かんしゃ|私たちはあなたの支援に深く感謝しています。|
apprehensive|(先のことを)心配している|She felt *apprehensive* about her first flight.|さき,しんぱい|彼女は初めての飛行機に不安を感じていた。|
appropriate|適切な、ふさわしい|Jeans are not *appropriate* for a formal party.|てきせつ|ジーンズは正式なパーティーにはふさわしくない。|
approximate|おおよその|The *approximate* cost is 500 dollars.||おおよその費用は500ドルだ。|
aquatic|水生の、水中の|The lake is full of *aquatic* plants.|すいせい,すいちゅう|その湖には水生植物がたくさんある。|
archaic|古めかしい、旧式の|The law is written in *archaic* language.|ふる,きゅうしき|その法律は古めかしい言葉で書かれている。|
arguable|議論の余地がある|It is *arguable* whether the plan will work.|ぎろん,よち|その計画がうまくいくかは議論の余地がある。|
articulate|(考えを)はっきり述べられる|She is an *articulate* speaker.|かんが,の|彼女は考えをはっきり述べる話し手だ。|
artificial|人工の|The flowers on the table are *artificial*.|じんこう|机の上の花は造花だ。|
assertive|自己主張のはっきりした|You need to be more *assertive* at work.|じこしゅちょう|あなたは職場でもっと自分の意見を主張する必要がある。|
associated|関連した|There are risks *associated* with this sport.|かんれん|このスポーツに関連した危険がある。|
assorted|各種取り合わせた|She bought a box of *assorted* chocolates.|かくしゅと,あ|彼女はチョコレートの詰め合わせを1箱買った。|
assured|自信のある、確実な|He gave an *assured* performance on stage.|じしん,かくじつ|彼は舞台で自信に満ちた演技をした。|
astonishing|驚くべき|She learned the language at an *astonishing* speed.|おどろ|彼女は驚くべき速さでその言語を身につけた。|
astute|洞察力のある、機敏な|He is an *astute* judge of character.|どうさつりょく,きびん|彼は人の性格を鋭く見抜く。|
attentive|注意深い、よく気を配る|The waiter was polite and *attentive*.|ちゅういぶか,き,くば|そのウェイターは礼儀正しく、よく気が利いた。|
audible|聞こえる、聞き取れる|His voice was barely *audible*.|き,き,と|彼の声はかろうじて聞き取れるほどだった。|
autonomous|自治の、自律した|The region became *autonomous* last year.|じち,じりつ|その地域は昨年、自治区になった。|
available|利用できる、入手できる|The book is *available* in most libraries.|りよう,にゅうしゅ|その本はほとんどの図書館で利用できる。|
aware|(~に)気づいている|Are you *aware* of the danger?|き|あなたはその危険に気づいていますか。|
awkward|ぎこちない、気まずい|There was an *awkward* silence.|き|気まずい沈黙があった。|
bankrupt|破産した|The company went *bankrupt* last year.|はさん|その会社は昨年、破産した。|
barren|(土地が)不毛の|Nothing grows on this *barren* land.|とち,ふもう|この不毛の土地には何も育たない。|
bashful|内気な、恥ずかしがりの|The *bashful* boy hid behind his mother.|うちき,は|その内気な男の子は母親の後ろに隠れた。|
basic|基本的な|She has a *basic* knowledge of French.|きほんてき|彼女はフランス語の基本的な知識がある。|
bearable|耐えられる|A cool breeze made the heat *bearable*.|た|涼しい風のおかげで暑さは耐えられるものになった。|
behavioral|行動の、行動に関する|The scientist studies *behavioral* changes in monkeys.|こうどう,こうどう,かん|その科学者はサルの行動の変化を研究している。|
beneficial|有益な|Regular exercise is *beneficial* to your health.|ゆうえき|定期的な運動は健康に有益だ。|
biased|偏った|The article was clearly *biased*.|かたよ|その記事は明らかに偏っていた。|
bilingual|2言語を話す|Their children are *bilingual* in Japanese and English.|げんご,はな|彼らの子供たちは日本語と英語の両方を話せる。|
binding|拘束力のある|The contract is legally *binding*.|こうそくりょく|その契約は法的な拘束力がある。|
biographical|伝記の|The book has a *biographical* note on the author.|でんき|その本には著者の経歴が載っている。|
blissful|この上なく幸福な|They spent a *blissful* week on the island.|うえ,こうふく|彼らはその島でこの上なく幸せな1週間を過ごした。|
blunt|(刃などが)鈍い、無遠慮な|This knife is too *blunt* to cut bread.|は,にぶ,ぶえんりょ|このナイフは鈍すぎてパンが切れない。|
blurry|ぼやけた|The photo came out *blurry*.||その写真はぼやけて写っていた。|
bold|大胆な|It was a *bold* decision to quit his job.|だいたん|仕事を辞めるとは大胆な決断だった。|
boring|(人を)退屈させる|The movie was so *boring* that I fell asleep.|ひと,たいくつ|その映画はとても退屈で、私は眠ってしまった。|
botanical|植物の、植物学の|We visited the *botanical* gardens.|しょくぶつ,しょくぶつがく|私たちは植物園を訪れた。|
boundless|限りない、無限の|The puppy has *boundless* energy.|かぎ,むげん|その子犬は限りなく元気だ。|
brave|勇敢な|The *brave* firefighter saved the child.|ゆうかん|その勇敢な消防士が子供を救った。|
brief|短時間の、簡潔な|She gave a *brief* speech.|たんじかん,かんけつ|彼女は短いスピーチをした。|
brisk|きびきびした、活発な|We took a *brisk* walk before breakfast.|かっぱつ|私たちは朝食前にきびきびと散歩した。|
broad|幅の広い|The river is *broad* and deep here.|はば,ひろ|その川はここでは幅が広くて深い。|
brutal|残忍な、容赦のない|It was a *brutal* winter with heavy snow.|ざんにん,ようしゃ|大雪の降る容赦のない冬だった。|
bulky|かさばる、大きくて扱いにくい|The box was too *bulky* to carry alone.|おお,あつか|その箱はかさばって一人では運べなかった。|
calm|落ち着いた、穏やかな|Stay *calm* and leave the building.|お,つ,おだ|落ち着いて建物から出てください。|
candid|率直な、包み隠しのない|Thank you for your *candid* opinion.|そっちょく,つつ,かく|率直なご意見をありがとうございます。|
canine|犬の、イヌ科の|The clinic treats *canine* diseases.|いぬ,か|その診療所は犬の病気を治療する。|
capable|能力のある、(~が)できる|She is *capable* of running the company.|のうりょく|彼女にはその会社を経営する能力がある。|
carnivorous|肉食(性)の|Lions are *carnivorous* animals.|にくしょく,せい|ライオンは肉食動物だ。|
catastrophic|壊滅的な、大惨事の|The storm had a *catastrophic* effect on the island.|かいめつてき,だいさんじ|嵐はその島に壊滅的な影響を与えた。|
cautious|用心深い、慎重な|Be *cautious* when you drive in the snow.|ようじんぶか,しんちょう|雪の中を運転するときは慎重にしなさい。|
ceaseless|絶え間ない|The *ceaseless* noise kept me awake.|た,ま|絶え間ない騒音で私は眠れなかった。|
cellular|細胞の、携帯電話の|They study *cellular* activity in plants.|さいぼう,けいたいでんわ|彼らは植物の細胞の活動を研究している。|
centralized|中央集権化された、集中した|The country has a *centralized* government.|ちゅうおうしゅうけんか,しゅうちゅう|その国の政府は中央集権化されている。|
chaotic|混沌とした、大混乱の|The airport was *chaotic* after the storm.|こんとん,だいこんらん|嵐の後、空港は大混乱だった。|
charitable|慈善の、慈悲深い|The money goes to a *charitable* organization.|じぜん,じひぶか|そのお金は慈善団体に送られる。|
charming|魅力的な|We stayed in a *charming* little village.|みりょくてき|私たちは魅力的な小さな村に滞在した。|
chronological|年代順の|Put the events in *chronological* order.|ねんだいじゅん|出来事を年代順に並べなさい。|
classified|機密扱いの、分類された|The report contains *classified* information.|きみつあつか,ぶんるい|その報告書には機密情報が含まれている。|
clerical|事務の、聖職者の|She does *clerical* work at a bank.|じむ,せいしょくしゃ|彼女は銀行で事務の仕事をしている。|
climatic|気候の|The region has harsh *climatic* conditions.|きこう|その地域は気候の条件が厳しい。|
clinical|臨床の|The drug is now in *clinical* trials.|りんしょう|その薬は今、臨床試験の段階にある。|
clumsy|不器用な|The *clumsy* waiter dropped a plate.|ぶきよう|その不器用なウェイターは皿を落とした。|
coarse|きめの粗い、下品な|The bag is made of *coarse* cloth.|あら,げひん|そのかばんは粗い布でできている。|
colonial|植民地の|This is a house from the *colonial* period.|しょくみんち|これは植民地時代の家だ。|
combative|闘争的な、けんか腰の|He was in a *combative* mood at the meeting.|とうそうてき,こし|彼は会議でけんか腰だった。|
commemorative|記念の|They sold *commemorative* stamps at the event.|きねん|その催しで記念切手が売られた。|
commendable|立派な、ほめるに足る|Her honesty is highly *commendable*.|りっぱ,た|彼女の正直さは大いにほめるに値する。|
communal|共同の、共同体の|The students share a *communal* kitchen.|きょうどう,きょうどうたい|学生たちは共同の台所を使っている。|
comparable|(~に)匹敵する、比較できる|The two cars are *comparable* in price.|ひってき,ひかく|その2台の車は値段が同じくらいだ。|
compassionate|情け深い、思いやりのある|She is a *compassionate* nurse.|なさ,ぶか,おも|彼女は思いやりのある看護師だ。|
compatible|両立できる、互換性のある|This printer is not *compatible* with my computer.|りょうりつ,ごかんせい|このプリンターは私のコンピューターと互換性がない。|
compelling|説得力のある、人を引きつける|He gave a *compelling* reason for the change.|せっとくりょく,ひと,ひ|彼は変更について説得力のある理由を述べた。|
competent|有能な|She is a highly *competent* lawyer.|ゆうのう|彼女はとても有能な弁護士だ。|
competitive|競争の激しい、競争心の強い|The computer industry is very *competitive*.|きょうそう,はげ,きょうそうしん,つよ|コンピューター業界は競争がとても激しい。|
complementary|補足的な、補い合う|The two courses are *complementary*.|ほそくてき,おぎな,あ|その二つの講座は互いに補い合うものだ。|
complicated|複雑な、込み入った|The rules of the game are *complicated*.|ふくざつ,こ,い|そのゲームの規則は複雑だ。|
complimentary|無料の、称賛の|The hotel offers a *complimentary* breakfast.|むりょう,しょうさん|そのホテルは無料の朝食を出している。|
composed|落ち着いた、冷静な|She stayed *composed* during the interview.|お,つ,れいせい|彼女は面接の間、落ち着いていた。|
comprehensible|理解できる、わかりやすい|The manual is *comprehensible* even to beginners.|りかい|その説明書は初心者にもわかりやすい。|
comprehensive|包括的な、広範囲の|The report gives a *comprehensive* view of the problem.|ほうかつてき,こうはんい|その報告書は問題を包括的に示している。|
conceited|うぬぼれた|He is so *conceited* that nobody likes him.||彼はうぬぼれが強いのでだれにも好かれない。|
concise|簡潔な|Please keep your answers *concise*.|かんけつ|答えは簡潔にしてください。|
conclusive|決定的な|There is no *conclusive* proof of his guilt.|けっていてき|彼の有罪を示す決定的な証拠はない。|
concrete|具体的な|Can you give me a *concrete* example?|ぐたいてき|具体的な例を挙げてもらえますか。|
conditional|条件つきの|The offer is *conditional* on your exam results.|じょうけん|その申し出は試験の結果が条件だ。|
confidential|秘密の、内密の|This letter is *confidential*.|ひみつ,ないみつ|この手紙は内密のものだ。|
congested|混雑した|The roads are *congested* in the morning.|こんざつ|道路は朝、混雑している。|
conscientious|良心的な、念入りな|He is a *conscientious* student.|りょうしんてき,ねんい|彼はまじめで念入りな学生だ。|
consecutive|連続した|It rained for five *consecutive* days.|れんぞく|五日連続で雨が降った。|
consequent|結果として起こる|The flood and the *consequent* damage shocked everyone.|けっか,お|洪水とその結果生じた被害はみんなに衝撃を与えた。|
conservative|保守的な、控えめな|My grandfather has *conservative* views.|ほしゅてき,ひか|私の祖父は保守的な考えを持っている。|
considerable|(量などが)かなりの、相当な|He spent a *considerable* amount of money on the car.|りょう,そうとう|彼はその車にかなりの額のお金を使った。|
considerate|思いやりのある|It was *considerate* of you to call.|おも|電話をくれるなんて、あなたは思いやりがありますね。|
consistent|首尾一貫した、矛盾のない|His story was *consistent* with the facts.|しゅびいっかん,むじゅん|彼の話は事実と一致していた。|
constant|絶え間ない、一定の|The baby needs *constant* attention.|た,ま,いってい|赤ん坊は絶えず世話をする必要がある。|
contemporary|現代の、同時代の|The museum shows *contemporary* art.|げんだい,どうじだい|その美術館は現代美術を展示している。|
continental|大陸の|The *continental* climate brings cold winters.|たいりく|大陸性の気候では冬が寒い。|
continual|断続的な、頻繁な|The *continual* phone calls annoyed him.|だんぞくてき,ひんぱん|ひっきりなしの電話に彼はいらいらした。|
contradictory|矛盾した|The two witnesses gave *contradictory* stories.|むじゅん|二人の目撃者は矛盾した話をした。|
controversial|論争を引き起こす、議論の的となる|The new law is highly *controversial*.|ろんそう,ひ,お,ぎろん,まと|その新しい法律は大いに議論の的となっている。|
conventional|従来の、慣習的な|We used a *conventional* oven.|じゅうらい,かんしゅうてき|私たちは従来型のオーブンを使った。|
convicted|有罪判決を受けた|The *convicted* thief was sent to prison.|ゆうざいはんけつ,う|有罪判決を受けた泥棒は刑務所に送られた。|
cooperative|協力的な|The children were very *cooperative*.|きょうりょくてき|子供たちはとても協力的だった。|
copious|おびただしい、大量の|She took *copious* notes during the lecture.|たいりょう|彼女は講義の間、大量のメモを取った。|
cordial|心のこもった、誠心誠意の|We received a *cordial* welcome.|こころ,せいしんせいい|私たちは心のこもった歓迎を受けた。|
corporate|企業の、法人の|He works at the *corporate* headquarters.|きぎょう,ほうじん|彼は会社の本部で働いている。|
correlative|相関的な|Rights and duties are *correlative*.|そうかんてき|権利と義務は相関的なものだ。|
corrosive|腐食性の|Wear gloves when you use this *corrosive* liquid.|ふしょくせい|この腐食性の液体を使うときは手袋をしなさい。|
corrupt|堕落した、腐敗した|The *corrupt* official was arrested.|だらく,ふはい|その腐敗した役人は逮捕された。|
costly|高価な、犠牲の大きい|It was a *costly* mistake.|こうか,ぎせい,おお|それは高くついた失敗だった。|
counterfeit|(紙幣などが)偽造の、にせの|The shop refused the *counterfeit* bill.|しへい,ぎぞう|その店は偽造紙幣を受け取らなかった。|
courageous|勇気のある|It was *courageous* of her to tell the truth.|ゆうき|真実を話すとは彼女は勇気があった。|
courteous|礼儀正しい|The staff were friendly and *courteous*.|れいぎただ|職員たちは親切で礼儀正しかった。|
cowardly|臆病な|It was *cowardly* to run away.|おくびょう|逃げるのは臆病なことだった。|
cozy|居心地のよい|They sat in a *cozy* room by the fire.|いごこち|彼らは火のそばの居心地のよい部屋に座っていた。|
crafty|悪賢い|The *crafty* fox stole the cheese.|わるがしこ|その悪賢いキツネはチーズを盗んだ。|
crisp|パリパリした、(空気が)さわやかな|He bit into a *crisp* apple.|くうき|彼はパリッとしたリンゴをかじった。|
crispy|カリカリした|I like *crispy* bacon.||私はカリカリしたベーコンが好きだ。|
critical|重大な、批判的な|The patient is in *critical* condition.|じゅうだい,ひはんてき|その患者は重体だ。|
crooked|曲がった、不正直な|The picture on the wall is *crooked*.|ま,ふしょうじき|壁の絵が曲がっている。|
crude|天然のままの、粗雑な|They made a *crude* shelter out of branches.|てんねん,そざつ|彼らは枝で粗末な小屋を作った。|
cruel|残酷な|It is *cruel* to leave a dog in a hot car.|ざんこく|暑い車の中に犬を残すのは残酷だ。|
cumulative|累積的な|The *cumulative* effect of stress can be serious.|るいせきてき|積み重なったストレスの影響は深刻になりうる。|
curable|治療できる、治せる|The disease is *curable* if it is found early.|ちりょう,なお|その病気は早く見つかれば治せる。|
curious|好奇心の強い|Cats are *curious* animals.|こうきしん,つよ|猫は好奇心の強い動物だ。|
cursed|呪われた|They say the treasure is *cursed*.|のろ|その宝は呪われていると言われている。|
customary|慣例の、習慣的な|It is *customary* to take off your shoes here.|かんれい,しゅうかんてき|ここでは靴を脱ぐのが習慣だ。|
cynical|皮肉な、冷笑的な|She is *cynical* about politics.|ひにく,れいしょうてき|彼女は政治を冷ややかに見ている。|
dairy|酪農の、乳製品の|I avoid milk and other *dairy* products.|らくのう,にゅうせいひん|私は牛乳やほかの乳製品を避けている。|
damaged|損傷を受けた|The *damaged* goods were returned.|そんしょう,う|損傷した商品は返品された。|
damp|湿っぽい、じめじめした|My clothes are still *damp*.|しめ|私の服はまだ湿っている。|
daring|(行動が)大胆な、向こう見ずな|The prisoner made a *daring* escape.|こうどう,だいたん,む,み|その囚人は大胆な脱走をした。|
dazed|ぼう然とした|He looked *dazed* after the fall.|ぜん|彼は転んだ後、ぼう然としているようだった。|
deadlocked|行き詰まった|The talks are *deadlocked*.|い,づ|その話し合いは行き詰まっている。|
deadly|命にかかわる、致命的な|The snake has a *deadly* poison.|いのち,ちめいてき|そのヘビには命にかかわる毒がある。|
debatable|議論の余地のある|Whether he is right is *debatable*.|ぎろん,よち|彼が正しいかどうかは議論の余地がある。|
deceased|亡くなった、死去した|The house belonged to a *deceased* relative.|な,しきょ|その家は亡くなった親戚のものだった。|
deceitful|人をだます、うそつきの|He was *deceitful* about his past.|ひと|彼は自分の過去についてうそをついていた。|
decent|きちんとした、まずまずの|He earns a *decent* salary.||彼はまずまずの給料を稼いでいる。|
deceptive|人を惑わせる、見かけと違う|Appearances can be *deceptive*.|ひと,まど,み,ちが|見かけは当てにならないことがある。|
decisive|決定的な、決断力のある|The last goal was *decisive*.|けっていてき,けつだんりょく|最後のゴールが決定的だった。|
dedicated|献身的な、熱心な|She is a *dedicated* teacher.|けんしんてき,ねっしん|彼女は熱心な先生だ。|
defiant|反抗的な|The *defiant* boy refused to apologize.|はんこうてき|その反抗的な少年は謝ろうとしなかった。|
deficient|不足している、不十分な|His diet is *deficient* in iron.|ふそく,ふじゅうぶん|彼の食事は鉄分が不足している。|
definite|明確な、確定した|I need a *definite* answer by tomorrow.|めいかく,かくてい|明日までにはっきりした答えが必要だ。|
dehydrated|脱水状態の、乾燥させた|Drink water so you don't get *dehydrated*.|だっすいじょうたい,かんそう|脱水状態にならないように水を飲みなさい。|
dejected|落胆した、しょんぼりした|He looked *dejected* after losing the match.|らくたん|試合に負けて彼はしょんぼりしていた。|
delirious|(高熱などで)うわごとを言う、狂喜した|The patient was *delirious* with fever.|こうねつ,い,きょうき|その患者は熱でうわごとを言っていた。|
deniable|否定できる|The mistake was hardly *deniable*.|ひてい|その誤りはほとんど否定できなかった。|
dependable|頼りになる|He is a *dependable* friend.|たよ|彼は頼りになる友人だ。|
depressed|落ち込んだ、不景気の|She felt *depressed* after the bad news.|お,こ,ふけいき|彼女は悪い知らせを聞いて落ち込んだ。|
deserted|人けのない、見捨てられた|The streets were *deserted* at midnight.|ひと,みす|真夜中の通りには人けがなかった。|
desperate|必死の、絶望的な|He made a *desperate* attempt to escape.|ひっし,ぜつぼうてき|彼は必死に逃げようとした。|
destined|(~する)運命にある|She was *destined* to become a star.|うんめい|彼女はスターになる運命だった。|
detachable|取り外しできる|The coat has a *detachable* hood.|と,はず|そのコートには取り外しできるフードがついている。|
detached|分離した、私情を挟まない|They live in a *detached* house.|ぶんり,しじょう,はさ|彼らは一戸建ての家に住んでいる。|
detectable|検出できる|The gas has no *detectable* smell.|けんしゅつ|そのガスには感じ取れるにおいがない。|
detrimental|(~に)害を及ぼす、有害な|Smoking is *detrimental* to your health.|がい,およ,ゆうがい|喫煙は健康に有害だ。|
devious|ずる賢い、不正な|He used *devious* methods to win.|がしこ,ふせい|彼は勝つためにずるい手を使った。|
devoted|献身的な、熱愛する|He is a *devoted* father.|けんしんてき,ねつあい|彼は家族思いの父親だ。|
diagonal|斜めの、対角線の|She drew a *diagonal* line across the page.|なな,たいかくせん|彼女はページに斜めの線を引いた。|
digestive|消化の|Yogurt is good for the *digestive* system.|しょうか|ヨーグルトは消化器によい。|
diligent|勤勉な|He is a *diligent* worker.|きんべん|彼は勤勉に働く人だ。|
disappointing|期待外れの|The test results were *disappointing*.|きたいはず|試験の結果は期待外れだった。|
disastrous|災害を引き起こす、悲惨な|The heavy rain had *disastrous* results.|さいがい,ひ,お,ひさん|その大雨は悲惨な結果をもたらした。|
discernible|見分けられる、識別できる|There was no *discernible* change in his condition.|みわ,しきべつ|彼の容体に目立った変化はなかった。|
discouraging|がっかりさせる|The news was *discouraging* for the team.||その知らせはチームをがっかりさせるものだった。|
discreet|慎重な、口の堅い|Please be *discreet* about this matter.|しんちょう,くち,かた|この件については口外しないでください。|
discriminatory|差別的な|The company ended its *discriminatory* rules.|さべつてき|その会社は差別的な規則をなくした。|
dismal|陰気な、惨めな|The weather was *dismal* all week.|いんき,みじ|1週間ずっと陰気な天気だった。|
dismayed|うろたえた、がっかりした|She was *dismayed* at the size of the bill.||彼女は請求額の大きさにうろたえた。|
disobedient|反抗的な、言うことを聞かない|The *disobedient* dog ran into the street.|はんこうてき,い,き|言うことを聞かない犬は通りへ走り出た。|
disorderly|乱雑な、治安を乱す|His papers lay in a *disorderly* pile.|らんざつ,ちあん,みだ|彼の書類は乱雑に積まれていた。|
dispensable|なくても済む|This part of the machine is not *dispensable*.|す|機械のこの部品はなくてはならない。|
disposable|使い捨ての|We used *disposable* cups at the party.|つか,す|私たちはパーティーで使い捨てのコップを使った。|
disputed|論争になっている|The two countries claim the *disputed* island.|ろんそう|両国は論争になっているその島の領有を主張している。|
disruptive|混乱を引き起こす|The *disruptive* student was sent out.|こんらん,ひ,お|授業を妨害する生徒は外に出された。|
distant|遠い|She could see *distant* mountains.|とお|彼女には遠くの山々が見えた。|
distinct|はっきりと異なる、明瞭な|The two languages are quite *distinct*.|こと,めいりょう|その二つの言語は全く異なる。|
distressed|苦しんでいる、動揺した|He was *distressed* by the news of the accident.|くる,どうよう|彼は事故の知らせに動揺した。|
distressing|痛ましい、つらい|It was *distressing* to see the hungry children.|いた|おなかをすかせた子供たちを見るのはつらかった。|
divine|神の、神聖な|They prayed for *divine* help.|かみ,しんせい|彼らは神の助けを祈った。|
domestic|国内の、家庭の|The airline only has *domestic* flights.|こくない,かてい|その航空会社には国内線しかない。|
dominant|支配的な、優勢な|The company has a *dominant* position in the market.|しはいてき,ゆうせい|その会社は市場で支配的な地位にある。|
drastic|抜本的な、思い切った|We need to take *drastic* measures.|ばっぽんてき,おも,き|私たちは思い切った対策を取る必要がある。|
dreadful|恐ろしい、ひどい|The food at the hotel was *dreadful*.|おそ|そのホテルの食事はひどかった。|
dreary|(天気・生活などが)わびしい、陰うつな|It was a cold, *dreary* day.|てんき,せいかつ,いん|寒くて陰うつな日だった。|
drowsy|眠い、うとうとしている|The medicine made me *drowsy*.|ねむ|その薬を飲んだら眠くなった。|
drunk|(酒に)酔った|He was too *drunk* to walk straight.|さけ,よ|彼は酔っていてまっすぐ歩けなかった。|
due|(支払い)期限の来た、(~する)予定の|The rent is *due* on the first of the month.|しはら,きげん,き,よてい|家賃の支払い期限は毎月初めの日だ。|
dull|鈍い、面白くない|The lecture was long and *dull*.|にぶ,おもしろ|その講義は長くて退屈だった。|
dutiful|忠実な、本分を守る|She is a *dutiful* daughter.|ちゅうじつ,ほんぶん,まも|彼女は親孝行な娘だ。|
dynamic|活動的な、動的な|The city has a *dynamic* mayor.|かつどうてき,どうてき|その都市には活動的な市長がいる。|
earnest|真剣な、まじめな|He made an *earnest* effort to improve.|しんけん|彼は上達しようと真剣に努力した。|
eccentric|風変わりな|The *eccentric* artist lives with twenty cats.|ふうが|その風変わりな芸術家は20匹の猫と暮らしている。|
ecstatic|有頂天の、大喜びの|She was *ecstatic* when she passed the exam.|うちょうてん,おおよろこ|彼女は試験に合格して有頂天だった。|
edible|食べられる、食用の|Are these mushrooms *edible*?|た,しょくよう|このキノコは食べられますか。|
eerie|不気味な、ぞっとする|An *eerie* sound came from the empty house.|ぶきみ|空き家から不気味な音が聞こえてきた。|
effective|効果的な、有効な|This medicine is *effective* against headaches.|こうかてき,ゆうこう|この薬は頭痛に効く。|
efficient|効率のよい|The new engine is more *efficient*.|こうりつ|新しいエンジンのほうが効率がよい。|
elaborate|手の込んだ、念入りな|They made *elaborate* preparations for the wedding.|て,こ,ねんい|彼らは結婚式のために念入りな準備をした。|
endangered|絶滅の危機にさらされた|The panda was once an *endangered* species.|ぜつめつ,きき|パンダはかつて絶滅危惧種だった。|
endocrine|内分泌の|The *endocrine* system controls hormones.|ないぶんぴつ|内分泌系はホルモンを制御している。|
endurable|我慢できる|The pain was *endurable* at first.|がまん|その痛みは最初は我慢できた。|
energetic|精力的な、元気いっぱいの|The *energetic* children ran around the park.|せいりょくてき,げんき|元気いっぱいの子供たちが公園を走り回った。|
enormous|巨大な、莫大な|They live in an *enormous* house.|きょだい,ばくだい|彼らは巨大な家に住んでいる。|
ensuing|続いて起こる、次の|The *ensuing* battle lasted three days.|つづ,お,つぎ|続いて起きた戦いは三日続いた。|
enthusiastic|熱狂的な、熱心な|The crowd was *enthusiastic*.|ねっきょうてき,ねっしん|観衆は熱狂的だった。|
envious|うらやましがる、ねたんでいる|He was *envious* of his brother's new bike.||彼は兄の新しい自転車をうらやましがった。|
equal|等しい、平等な|Cut the cake into six *equal* pieces.|ひと,びょうどう|ケーキを同じ大きさに六つに切りなさい。|
equivalent|同等の、相当する|One mile is *equivalent* to 1.6 kilometers.|どうとう,そうとう|1マイルは1.6キロメートルに相当する。|
erratic|不規則な、とっぴな|The bus service is *erratic* on weekends.|ふきそく|週末のバスの運行は不規則だ。|
essential|不可欠な、本質的な|Water is *essential* for life.|ふかけつ,ほんしつてき|水は生命に不可欠だ。|
eternal|永遠の|They promised *eternal* love.|えいえん|彼らは永遠の愛を誓った。|
ethical|倫理的な、道徳上の|Is it *ethical* to test products on animals?|りんりてき,どうとくじょう|動物で製品の実験をすることは倫理的だろうか。|
ethnic|民族の|Many *ethnic* groups live in the city.|みんぞく|その都市には多くの民族が住んでいる。|
evasive|言い逃れの、回避的な|The politician gave an *evasive* answer.|い,のが,かいひてき|その政治家は言い逃れの答えをした。|
evil|邪悪な|The *evil* witch put a spell on the prince.|じゃあく|邪悪な魔女が王子に魔法をかけた。|
evolutionary|進化の|The book explains the *evolutionary* history of whales.|しんか|その本はクジラの進化の歴史を説明している。|
exceptional|例外的な、非常に優れた|She has an *exceptional* talent for music.|れいがいてき,ひじょう,すぐ|彼女には並外れた音楽の才能がある。|
excessive|過度の|*Excessive* sugar is bad for your teeth.|かど|砂糖の取りすぎは歯に悪い。|
exclusive|独占的な、排他的な|The magazine got an *exclusive* interview.|どくせんてき,はいたてき|その雑誌は独占インタビューを取った。|
extensive|広範囲にわたる、大規模な|The fire caused *extensive* damage.|こうはんい,だいきぼ|その火事は広い範囲に被害を与えた。|
extinct|絶滅した|Dinosaurs became *extinct* long ago.|ぜつめつ|恐竜はずっと昔に絶滅した。|
extreme|極端な、極度の|Camels can live in *extreme* heat.|きょくたん,きょくど|ラクダは極度の暑さの中でも生きられる。|
faithful|忠実な、誠実な|The dog was *faithful* to its owner.|ちゅうじつ,せいじつ|その犬は飼い主に忠実だった。|
fake|にせの、偽造の|The painting turned out to be *fake*.|ぎぞう|その絵はにせ物だとわかった。|
false|誤った、虚偽の|He gave the police a *false* name.|あやま,きょぎ|彼は警察に偽の名前を言った。|
familiar|よく知られている、なじみのある|Her face looks *familiar* to me.|し|彼女の顔には見覚えがある。|
fanatical|狂信的な|He is a *fanatical* soccer fan.|きょうしんてき|彼は熱狂的なサッカーファンだ。|
fancy|装飾的な、高級な|They had dinner at a *fancy* restaurant.|そうしょくてき,こうきゅう|彼らは高級なレストランで夕食を取った。|
fascinated|魅了された|The children were *fascinated* by the magic show.|みりょう|子供たちは手品のショーに魅了された。|
fascinating|魅惑的な、とても面白い|The book is a *fascinating* story of life in the sea.|みわくてき,おもしろ|その本は海の生き物についてのとても面白い話だ。|
fatal|致命的な、命取りの|He made a *fatal* error in the final game.|ちめいてき,いのちと|彼は決勝戦で致命的なミスをした。|
faulty|欠陥のある、誤った|The fire was caused by *faulty* wiring.|けっかん,あやま|その火事は配線の欠陥が原因だった。|
federal|連邦(政府)の|The *federal* government passed a new law.|れんぽう,せいふ|連邦政府は新しい法律を可決した。|
feeble|弱々しい、かすかな|The old man spoke in a *feeble* voice.|よわよわ|その老人は弱々しい声で話した。|
ferocious|どう猛な、猛烈な|A *ferocious* lion attacked the zebra.|もう,もうれつ|どう猛なライオンがシマウマを襲った。|
fertile|(土地が)肥えた、繁殖力のある|The land near the river is *fertile*.|とち,こ,はんしょくりょく|その川の近くの土地は肥えている。|
fictional|架空の、小説の|Sherlock Holmes is a *fictional* detective.|かくう,しょうせつ|シャーロック・ホームズは架空の探偵だ。|
fictitious|虚構の、偽りの|He used a *fictitious* name.|きょこう,いつわ|彼は偽名を使った。|
filthy|不潔な、汚れた|Take off those *filthy* boots.|ふけつ,よご|その汚れたブーツを脱ぎなさい。|
financial|財政上の、金融の|The company has *financial* problems.|ざいせいじょう,きんゆう|その会社は財政上の問題を抱えている。|
finite|有限の|The earth's resources are *finite*.|ゆうげん|地球の資源には限りがある。|
firsthand|直接の、じかに得た|She has *firsthand* experience of farm life.|ちょくせつ,え|彼女は農場の生活を直接経験している。|
fixed|固定した、決まった|The shop sells everything at *fixed* prices.|こてい,き|その店はすべてを決まった値段で売っている。|
flawed|(考えなどに)欠陥のある|His argument is seriously *flawed*.|かんが,けっかん|彼の議論には重大な欠陥がある。|
flexible|柔軟な、融通の利く|Our working hours are *flexible*.|じゅうなん,ゆうずう,き|私たちの勤務時間は融通が利く。|
fluent|流ちょうな|She is *fluent* in three languages.|りゅう|彼女は3か国語を流ちょうに話す。|
formal|正式の、形式ばった|He wore a *formal* suit to the wedding.|せいしき,けいしき|彼は結婚式に正式なスーツを着ていった。|
formidable|手ごわい、恐るべき|They faced a *formidable* opponent.|て,おそ|彼らは手ごわい相手と対戦した。|
forthcoming|来たるべき、近く行われる|Everyone is talking about the *forthcoming* election.|き,ちか,おこな|みんなが近く行われる選挙について話している。|
fortunate|幸運な|We were *fortunate* to get good seats.|こううん|私たちは運よくよい席を取れた。|
fragile|壊れやすい|Be careful, because the glass is *fragile*.|こわ|そのガラスは壊れやすいので気をつけて。|
fragrant|香りのよい|The garden was full of *fragrant* roses.|かお|その庭には香りのよいバラがたくさん咲いていた。|
frank|(話し方が)率直な|Let me be *frank* with you.|はな,かた,そっちょく|率直に言わせてください。|
frantic|取り乱した、大あわての|She made a *frantic* search for her son.|と,みだ,おお|彼女は取り乱して息子を捜した。|
fraudulent|詐欺の、不正な|The bank discovered a *fraudulent* payment.|さぎ,ふせい|銀行は不正な支払いを発見した。|
frustrated|欲求不満の、いらいらした|He gets *frustrated* when he loses.|よっきゅうふまん|彼は負けるといらいらする。|
functional|機能的な、実用的な|The furniture is simple and *functional*.|きのうてき,じつようてき|その家具は簡素で機能的だ。|
fundamental|基本的な、根本的な|Freedom of speech is a *fundamental* right.|きほんてき,こんぽんてき|言論の自由は基本的な権利だ。|
furious|激怒した、猛烈な|She was *furious* with him for lying.|げきど,もうれつ|彼女はうそをついた彼に激怒していた。|
furnished|家具つきの|He rented a *furnished* apartment.|かぐ|彼は家具つきのアパートを借りた。|
fussy|(ささいなことに)口うるさい、好みにうるさい|My son is a *fussy* eater.|くち,この|私の息子は食べ物の好き嫌いが多い。|
gaudy|派手な、けばけばしい|He was wearing a *gaudy* shirt.|はで|彼は派手なシャツを着ていた。|
general|一般的な、全体の|The *general* opinion is against the plan.|いっぱんてき,ぜんたい|一般的な意見はその計画に反対だ。|
generous|気前のよい|It was *generous* of you to pay for dinner.|きまえ|夕食をおごってくれるなんて気前がいいですね。|
genetic|遺伝(子)の|The illness has a *genetic* cause.|いでん,こ|その病気には遺伝的な原因がある。|
gentle|優しい、穏やかな|She has a *gentle* voice.|やさ,おだ|彼女は優しい声をしている。|
gloomy|薄暗い、陰気な|The old house was dark and *gloomy*.|うすぐら,いんき|その古い家は暗くて陰気だった。|
glossy|つやのある|The horse had a *glossy* coat.||その馬はつやのある毛並みをしていた。|
gracious|丁重な、親切な|Our host was kind and *gracious*.|ていちょう,しんせつ|私たちを招いた主人は親切で丁重だった。|
graphic|(描写が)生々しい、図による|The book gives a *graphic* account of the war.|びょうしゃ,なまなま,ず|その本は戦争を生々しく描写している。|
gravitational|重力の、引力の|The moon's *gravitational* pull causes tides.|じゅうりょく,いんりょく|月の引力が潮の満ち引きを起こす。|
habitual|習慣的な、いつもの|He took his *habitual* walk before breakfast.|しゅうかんてき|彼は朝食前にいつもの散歩をした。|
hardy|丈夫な、頑健な|These *hardy* plants survive the winter.|じょうぶ,がんけん|この丈夫な植物は冬を越す。|
harmful|有害な|Too much sun is *harmful* to your skin.|ゆうがい|日光の浴びすぎは肌に有害だ。|
harsh|厳しい、過酷な|Life in the desert is *harsh*.|きび,かこく|砂漠の生活は過酷だ。|
hasty|急いだ、軽率な|Don't make a *hasty* decision.|いそ,けいそつ|軽率な決定をしてはいけない。|
haunted|幽霊の出る|The children were afraid of the *haunted* house.|ゆうれい,で|子供たちは幽霊屋敷を怖がった。|
hectic|てんてこ舞いの、大忙しの|I had a *hectic* day at the office.|ま,おおいそが|私は会社でてんてこ舞いの一日だった。|
herbivorous|草食(性)の|Rabbits are *herbivorous* animals.|そうしょく,せい|ウサギは草食動物だ。|
hereditary|遺伝性の、世襲の|The disease is not *hereditary*.|いでんせい,せしゅう|その病気は遺伝性ではない。|
hesitant|ためらいがちな|She was *hesitant* to speak in public.||彼女は人前で話すのをためらった。|
holistic|全体論的な、総合的な|The doctor takes a *holistic* approach to health.|ぜんたいろんてき,そうごうてき|その医師は健康を総合的にとらえている。|
holy|神聖な|The mountain is a *holy* place for the villagers.|しんせい|その山は村人たちにとって神聖な場所だ。|
horizontal|水平の、横の|Draw a *horizontal* line at the bottom.|すいへい,よこ|いちばん下に水平な線を引きなさい。|
horrible|恐ろしい、ひどく不快な|The medicine has a *horrible* taste.|おそ,ふかい|その薬はひどい味がする。|
hospitable|もてなしのよい|The villagers were warm and *hospitable*.||村人たちは温かく、もてなしがよかった。|
huge|巨大な|A *huge* rock blocked the path.|きょだい|巨大な岩が小道をふさいでいた。|
humanitarian|人道主義の、人道的な|The country sent *humanitarian* aid.|じんどうしゅぎ,じんどうてき|その国は人道的な援助を送った。|
humble|謙虚な、質素な|He is *humble* about his success.|けんきょ,しっそ|彼は自分の成功について謙虚だ。|
hypocritical|偽善的な|It is *hypocritical* to say one thing and do another.|ぎぜんてき|言うこととすることが違うのは偽善的だ。|
hypodermic|皮下(注射)の|The nurse used a *hypodermic* needle.|ひか,ちゅうしゃ|看護師は皮下注射の針を使った。|
hypothetical|仮説上の、仮定の|Let me ask you a *hypothetical* question.|かせつじょう,かてい|仮の話として質問させてください。|
hysterical|ヒステリックな、異常に興奮した|The fans became *hysterical* when the band appeared.|いじょう,こうふん|バンドが現れるとファンはひどく興奮した。|
idealistic|理想主義的な|He was young and *idealistic*.|りそうしゅぎてき|彼は若くて理想主義的だった。|
identical|全く同じ、同一の|The two bags look *identical*.|まった,おな,どういつ|その二つのかばんは全く同じに見える。|
identifiable|身元を確認できる、識別可能な|The bird is easily *identifiable* by its red head.|みもと,かくにん,しきべつかのう|その鳥は赤い頭で簡単に見分けられる。|
idle|仕事をしていない、怠けた|The machines stood *idle* during the strike.|しごと,なま|ストライキの間、機械は動いていなかった。|
ignoble|卑劣な、下品な|It was an *ignoble* act to blame others.|ひれつ,げひん|他人のせいにするのは卑劣な行為だった。|
ignorant|無知な|He is *ignorant* of the local customs.|むち|彼はその土地の習慣を知らない。|
illegal|違法な|It is *illegal* to park here.|いほう|ここに駐車するのは違法だ。|
illegible|(文字が)読みにくい、判読できない|The doctor's handwriting is *illegible*.|もじ,よ,はんどく|その医師の字は判読できない。|
illegitimate|違法の、正当と認められない|The court declared the election *illegitimate*.|いほう,せいとう,みと|裁判所はその選挙を正当でないと宣言した。|
illiterate|読み書きのできない|The class helps *illiterate* adults learn to read.|よ,か|その講座は読み書きのできない大人が読めるようになるのを助ける。|
illogical|非論理的な|His conclusion is completely *illogical*.|ひろんりてき|彼の結論は全く非論理的だ。|
immeasurable|計り知れない|The damage to nature is *immeasurable*.|はか,し|自然への被害は計り知れない。|
immediate|即座の、当面の|We need an *immediate* answer.|そくざ,とうめん|私たちはすぐに返事が必要だ。|
immense|巨大な、計り知れないほどの|The project was an *immense* success.|きょだい,はか,し|その計画は大成功だった。|
immortal|不死の、不滅の|In the story, the gods are *immortal*.|ふし,ふめつ|その物語では神々は不死だ。|
immovable|動かせない、固定した|The huge rock was *immovable*.|うご,こてい|その巨大な岩は動かせなかった。|
immune|免疫のある|After the vaccine, you are *immune* to the disease.|めんえき|予防接種を受けると、その病気に免疫ができる。|
impaired|(機能が)損なわれた、障害のある|The clock was made for people with *impaired* vision.|きのう,そこ,しょうがい|その時計は視力の弱い人のために作られた。|
impassable|通行できない|The snow made the road *impassable*.|つうこう|雪で道路が通れなくなった。|
impersonal|人間味のない、個人にかかわらない|The hotel was clean but *impersonal*.|にんげんみ,こじん|そのホテルは清潔だが、人間味がなかった。|
implicit|暗黙の、それとなしの|There was an *implicit* threat in his words.|あんもく|彼の言葉には暗に脅しが含まれていた。|
imposing|堂々とした、印象的な|The castle is an *imposing* building.|どうどう,いんしょうてき|その城は堂々とした建物だ。|
impotent|無力な|He felt *impotent* in the face of the disaster.|むりょく|彼は災害を前にして無力さを感じた。|
impractical|非実用的な、現実的でない|High heels are *impractical* for hiking.|ひじつようてき,げんじつてき|ハイヒールはハイキングには実用的でない。|
impressive|印象的な、見事な|Her test scores were *impressive*.|いんしょうてき,みごと|彼女の試験の点数は見事だった。|
improper|不適切な、無作法な|He was warned for *improper* use of company money.|ふてきせつ,ぶさほう|彼は会社の金を不適切に使って注意された。|
impulsive|衝動的な|She regretted her *impulsive* purchase.|しょうどうてき|彼女は衝動買いを後悔した。|
inaccurate|不正確な|The map was old and *inaccurate*.|ふせいかく|その地図は古くて不正確だった。|
inadequate|不十分な、不適切な|The hospital has an *inadequate* number of nurses.|ふじゅうぶん,ふてきせつ|その病院は看護師の数が不十分だ。|
inanimate|生命のない|Stones are *inanimate* objects.|せいめい|石は生命のない物体だ。|
inappropriate|不適切な、ふさわしくない|His joke was *inappropriate* for the occasion.|ふてきせつ|彼の冗談はその場にふさわしくなかった。|
inaudible|聞こえない、聞き取れない|Her answer was almost *inaudible*.|き,き,と|彼女の答えはほとんど聞き取れなかった。|
incessant|ひっきりなしの|The *incessant* rain caused a flood.||ひっきりなしの雨が洪水を引き起こした。|
incisive|(批評などが)鋭い、痛烈な|She made an *incisive* comment on the plan.|ひひょう,するど,つうれつ|彼女はその計画について鋭い意見を述べた。|
inclined|(~する)傾向がある、(~)したいと思う|I am *inclined* to agree with you.|けいこう,おも|私はあなたに賛成したい気持ちだ。|
inclusive|すべてを含んだ、包括的な|The price is *inclusive* of tax.|ふく,ほうかつてき|その値段は税込みだ。|
incompetent|無能な|The *incompetent* manager was replaced.|むのう|その無能な支配人は交代させられた。|
incomprehensible|理解できない|His explanation was *incomprehensible* to me.|りかい|彼の説明は私には理解できなかった。|
inconsiderate|思いやりのない|It is *inconsiderate* to talk loudly on the train.|おも|電車で大声で話すのは思いやりがない。|
incredible|信じられない(ほどの)|She told us an *incredible* story.|しん|彼女は私たちに信じられないような話をした。|
incurable|不治の、治せない|Doctors once thought the disease was *incurable*.|ふじ,なお|医師たちはかつてその病気を不治だと考えていた。|
indebted|恩義がある、借金がある|I am deeply *indebted* to my teacher.|おんぎ,しゃっきん|私は先生に深い恩義がある。|
indefinite|不明確な、無期限の|The museum is closed for an *indefinite* period.|ふめいかく,むきげん|その博物館は無期限で休館している。|
indicative|(~を)示す、暗示する|His silence was *indicative* of his anger.|しめ,あんじ|彼の沈黙は怒りを示していた。|
indigenous|(その土地に)固有の、先住の|Kangaroos are *indigenous* to Australia.|とち,こゆう,せんじゅう|カンガルーはオーストラリア固有の動物だ。|
indispensable|なくてはならない、必要不可欠な|Phones have become *indispensable* to our lives.|ひつようふかけつ|電話は私たちの生活になくてはならないものになった。|
indisputable|議論の余地のない、明白な|It is an *indisputable* fact.|ぎろん,よち,めいはく|それは議論の余地のない事実だ。|
indulgent|甘やかす、大目に見る|Her *indulgent* grandparents gave her everything.|あま,おおめ,み|甘い祖父母は彼女に何でも与えた。|
industrial|産業の、工業の|The river runs through an *industrial* area.|さんぎょう,こうぎょう|その川は工業地帯を流れている。|
inedible|食べられない|The burnt cake was *inedible*.|た|その焦げたケーキは食べられなかった。|
inefficient|非効率な|The old heating system is *inefficient*.|ひこうりつ|その古い暖房装置は効率が悪い。|
ineligible|資格のない|He was *ineligible* to enter the contest.|しかく|彼はその大会に出る資格がなかった。|
inept|(技能が)不器用な、的外れの|He is *inept* at cooking.|ぎのう,ぶきよう,まとはず|彼は料理が下手だ。|
inexpensive|(値段が)安い|They stayed at an *inexpensive* hotel.|ねだん,やす|彼らは安いホテルに泊まった。|
infectious|感染性の、うつりやすい|The flu is highly *infectious*.|かんせんせい|インフルエンザはとてもうつりやすい。|
inferior|劣った、下位の|This cloth is *inferior* to silk.|おと,かい|この布は絹より質が劣る。|
infinite|無限の|She has *infinite* patience with children.|むげん|彼女は子供に対して限りなく忍耐強い。|
inflexible|柔軟性のない、融通の利かない|The school's rules are too *inflexible*.|じゅうなんせい,ゆうずう,き|その学校の規則は融通が利かなすぎる。|
influential|影響力のある|He is an *influential* writer.|えいきょうりょく|彼は影響力のある作家だ。|
informative|有益な情報を与える、ためになる|The tour was fun and *informative*.|ゆうえき,じょうほう,あた|その見学は楽しくて、ためになった。|
ingenious|(発想などが)巧妙な、独創的な|She came up with an *ingenious* solution.|はっそう,こうみょう,どくそうてき|彼女は巧妙な解決策を思いついた。|
inherent|本来備わっている、固有の|There are *inherent* dangers in mountain climbing.|ほんらいそな,こゆう|登山には本来危険が伴う。|
inhospitable|(場所が)住みにくい、無愛想な|Few plants grow in this *inhospitable* land.|ばしょ,す,ぶあいそう|この住みにくい土地にはほとんど植物が育たない。|
initial|最初の、初期の|My *initial* reaction was surprise.|さいしょ,しょき|私の最初の反応は驚きだった。|
inland|内陸の|They live in a small *inland* town.|ないりく|彼らは小さな内陸の町に住んでいる。|
innocent|無罪の、無邪気な|The jury found him *innocent*.|むざい,むじゃき|陪審は彼を無罪とした。|
innovative|革新的な|The company is known for its *innovative* designs.|かくしんてき|その会社は革新的なデザインで知られている。|
insane|正気でない|It is *insane* to swim in this storm.|しょうき|この嵐の中で泳ぐなんて正気ではない。|
insensitive|鈍感な、無神経な|His *insensitive* remark hurt her.|どんかん,むしんけい|彼の無神経な発言が彼女を傷つけた。|
insightful|洞察力に富んだ|He made an *insightful* comment.|どうさつりょく,と|彼は洞察力に富んだ発言をした。|
insistent|言い張る、しつこい|She was *insistent* that we stay for dinner.|い,は|彼女は私たちに夕食を食べていくよう言い張った。|
insoluble|(問題が)解決できない、溶けない|The problem seemed *insoluble*.|もんだい,かいけつ,と|その問題は解決できないように思われた。|
instant|即時の、即席の|The song was an *instant* hit.|そくじ,そくせき|その歌はすぐに大ヒットした。|
institutional|制度上の、機関の|The country needs *institutional* reform.|せいどじょう,きかん|その国には制度の改革が必要だ。|
instrumental|(実現に)役立つ、重要な役割を果たす|She was *instrumental* in building the new library.|じつげん,やくだ,じゅうよう,やくわり,は|彼女は新しい図書館の建設に重要な役割を果たした。|
insufficient|(量などが)不足した、不十分な|There was *insufficient* evidence against him.|りょう,ふそく,ふじゅうぶん|彼に不利な証拠は不十分だった。|
insulting|侮辱的な、無礼な|His comments were *insulting* to women.|ぶじょくてき,ぶれい|彼の発言は女性に対して侮辱的だった。|
integral|(全体に)不可欠な、一体となった|Music is an *integral* part of the festival.|ぜんたい,ふかけつ,いったい|音楽はその祭りの不可欠な要素だ。|
intelligible|(話などが)理解しやすい、明瞭な|His speech was barely *intelligible*.|はなし,りかい,めいりょう|彼の話はかろうじて理解できる程度だった。|
intense|強烈な、激しい|The heat from the fire was *intense*.|きょうれつ,はげ|火の熱さは強烈だった。|
intensive|集中的な|She took an *intensive* English course.|しゅうちゅうてき|彼女は英語の集中講座を受けた。|
intentional|意図的な、故意の|The mistake was not *intentional*.|いとてき,こい|その間違いは故意ではなかった。|
intermediate|中級の、中間の|This class is for *intermediate* learners.|ちゅうきゅう,ちゅうかん|このクラスは中級の学習者向けだ。|
intermittent|断続的な、途切れ途切れの|There will be *intermittent* rain today.|だんぞくてき,とぎ,とぎ|今日は断続的に雨が降るだろう。|
intimate|親密な|They have been *intimate* friends for years.|しんみつ|彼らは長年の親友だ。|
intolerable|耐えられない、我慢できない|The noise was *intolerable*.|た,がまん|その騒音は耐えられなかった。|
intoxicated|酒に酔った、興奮した|He was arrested for driving while *intoxicated*.|さけ,よ,こうふん|彼は酒に酔って運転し、逮捕された。|
intrigued|興味をそそられた|I was *intrigued* by the title of the book.|きょうみ|私はその本の題名に興味をそそられた。|
intriguing|興味をそそる|That is an *intriguing* idea.|きょうみ|それは興味をそそる考えだ。|
invalid|無効の、根拠のない|This ticket is *invalid*.|むこう,こんきょ|この切符は無効だ。|
invaluable|計り知れないほど貴重な|Your advice was *invaluable* to us.|はか,し,きちょう|あなたの助言は私たちにとって計り知れないほど貴重だった。|
invariable|変わらない、一定の|His *invariable* breakfast is toast and coffee.|か,いってい|彼のいつも変わらない朝食はトーストとコーヒーだ。|
invasive|侵略的な、(病気が)体に広がる|The *invasive* fish are eating the native fish.|しんりゃくてき,びょうき,からだ,ひろ|外から入ってきた魚が元からいる魚を食べている。|
inventive|発明の才のある、独創的な|The chef is very *inventive*.|はつめい,さい,どくそうてき|そのシェフはとても独創的だ。|
invincible|無敵の|The champion seemed *invincible*.|むてき|そのチャンピオンは無敵に見えた。|
invisible|目に見えない|Germs are *invisible* to the naked eye.|め,み|細菌は肉眼では見えない。|
ironic|皮肉な、反語的な|It is *ironic* that the fire station burned down.|ひにく,はんごてき|消防署が火事で焼けたとは皮肉なことだ。|
irrational|不合理な、理性のない|She has an *irrational* fear of birds.|ふごうり,りせい|彼女は理由もなく鳥を怖がる。|
irrelevant|無関係の、見当違いの|His comment was *irrelevant* to the topic.|むかんけい,けんとうちが|彼の発言はその話題と無関係だった。|
irresistible|抵抗できない、たまらなく魅力的な|The smell of fresh bread was *irresistible*.|ていこう,みりょくてき|焼きたてのパンのにおいはたまらなく魅力的だった。|
irresolute|優柔不断な|The *irresolute* leader could not make a decision.|ゆうじゅうふだん|優柔不断な指導者は決定を下せなかった。|
irreversible|元に戻せない、取り返しのつかない|The damage to the lake is *irreversible*.|もと,もど,と,かえ|その湖の被害は元に戻せない。|
isolated|孤立した|They live in an *isolated* village in the mountains.|こりつ|彼らは山の中の孤立した村に住んでいる。|
justifiable|正当と認められる|His anger was *justifiable*.|せいとう,みと|彼の怒りはもっともだった。|
justified|もっともな、正当な|Are such high prices *justified*?|せいとう|そんなに高い値段は正当なのだろうか。|
juvenile|青少年の|The town has a problem with *juvenile* crime.|せいしょうねん|その町は少年犯罪の問題を抱えている。|
knowledgeable|知識の豊富な、精通している|The guide was *knowledgeable* about local history.|ちしき,ほうふ,せいつう|そのガイドは地元の歴史に詳しかった。|
lawful|合法的な|He is the *lawful* owner of the land.|ごうほうてき|彼がその土地の合法的な所有者だ。|
legal|合法の、法律の|Is it *legal* to fish in this river?|ごうほう,ほうりつ|この川で釣りをするのは合法ですか。|
legible|(文字が)読みやすい、判読できる|Please write in *legible* letters.|もじ,よ,はんどく|読みやすい字で書いてください。|
legislative|立法の|Congress has *legislative* power.|りっぽう|議会には立法の権限がある。|
legitimate|合法の、正当な|He had a *legitimate* reason for being late.|ごうほう,せいとう|彼には遅刻の正当な理由があった。|
liable|(~)しがちな、法的責任がある|This road is *liable* to flood after heavy rain.|ほうてきせきにん|この道は大雨の後、水につかりやすい。|
liberal|寛大な、自由主義の|She has *liberal* views on education.|かんだい,じゆうしゅぎ|彼女は教育について自由主義的な考えを持っている。|
lifeless|生命のない、活気のない|The moon is a *lifeless* world.|せいめい,かっき|月は生命のない世界だ。|
likely|ありそうな、(~)しそうな|It is *likely* to snow tonight.||今夜は雪が降りそうだ。|
literal|文字どおりの|The *literal* meaning of the word is different.|もじ|その単語の文字どおりの意味は違う。|
literate|読み書きのできる|Nearly everyone in the country is *literate*.|よ,か|その国のほぼ全員が読み書きできる。|
lofty|高尚な、非常に高い|He set himself a *lofty* goal.|こうしょう,ひじょう,たか|彼は高い目標を立てた。|
logical|論理的な、筋の通った|Her argument was clear and *logical*.|ろんりてき,すじ,とお|彼女の主張は明快で論理的だった。|
long-term|長期の|The company made a *long-term* plan.|ちょうき|その会社は長期計画を立てた。|
loose|緩い、だぶだぶの|These pants are too *loose* for me.|ゆる|このズボンは私には緩すぎる。|
loyal|忠実な、誠実な|He is a *loyal* customer of the shop.|ちゅうじつ,せいじつ|彼はその店の常連客だ。|
luxurious|豪華な、ぜいたくな|They stayed at a *luxurious* hotel.|ごうか|彼らは豪華なホテルに泊まった。|
magnificent|壮大な、見事な|The view from the top was *magnificent*.|そうだい,みごと|頂上からの眺めは見事だった。|
majestic|威厳のある、雄大な|We looked up at the *majestic* mountains.|いげん,ゆうだい|私たちは雄大な山々を見上げた。|
major|主要な、大きな|Smoking is a *major* cause of illness.|しゅよう,おお|喫煙は病気の主要な原因だ。|
malicious|悪意のある|Someone spread *malicious* rumors about her.|あくい|だれかが彼女について悪意のあるうわさを広めた。|
manic|(行動が)熱狂的な、躁病の|There was *manic* activity before the opening.|こうどう,ねっきょうてき,そうびょう|開店前は熱狂的な忙しさだった。|
manipulative|人を巧みに操る|He is charming but *manipulative*.|ひと,たく,あやつ|彼は魅力的だが、人を操ろうとする。|
marked|著しい、目立った|There was a *marked* improvement in his grades.|いちじる,めだ|彼の成績は著しく上がった。|
massive|巨大な、大規模な|A *massive* rock fell onto the road.|きょだい,だいきぼ|巨大な岩が道路に落ちてきた。|
materialistic|物質主義の|He thinks modern society is too *materialistic*.|ぶっしつしゅぎ|彼は現代社会が物質主義的すぎると考えている。|
maximal|最大限の|This method produces *maximal* results with little effort.|さいだいげん|この方法は少ない努力で最大限の結果を生む。|
medieval|中世の|The town still has its *medieval* walls.|ちゅうせい|その町には中世の壁がまだ残っている。|
mediocre|並みの、平凡な|The food was expensive but *mediocre*.|な,へいぼん|料理は高いのに並みの味だった。|
mellow|(味・人柄などが)まろやかな、円熟した|The cheese has a *mellow* flavor.|あじ,ひとがら,えんじゅく|そのチーズはまろやかな味がする。|
menacing|脅迫的な、威嚇するような|The dog gave a *menacing* growl.|きょうはくてき,いかく|その犬は威嚇するようにうなった。|
merciful|慈悲深い|The *merciful* king let the prisoners go.|じひぶか|慈悲深い王は囚人たちを放してやった。|
merciless|無慈悲な、情け容赦のない|The desert sun was *merciless*.|むじひ,なさ,ようしゃ|砂漠の太陽は容赦なかった。|
metabolic|(新陳)代謝の|Exercise raises your *metabolic* rate.|しんちん,たいしゃ|運動は代謝の速度を上げる。|
mild|穏やかな、温暖な|We had a *mild* winter this year.|おだ,おんだん|今年は穏やかな冬だった。|
miniature|小型の、ミニチュアの|He builds *miniature* trains.|こがた|彼は小型の列車の模型を作っている。|
minimal|最小限の|The storm caused only *minimal* damage.|さいしょうげん|嵐の被害はごくわずかだった。|
minor|小さな、重要でない|She made a few *minor* mistakes.|ちい,じゅうよう|彼女は小さな間違いをいくつかした。|
minute|微小な、詳細な|The insect is so *minute* that you can hardly see it.|びしょう,しょうさい|その虫はとても小さくてほとんど見えない。|
miscellaneous|種々雑多な|The box was full of *miscellaneous* items.|しゅじゅざった|その箱には雑多な物がいっぱい入っていた。|
mischievous|いたずら好きな|The *mischievous* boy hid his sister's shoes.|ず|いたずら好きなその男の子は妹の靴を隠した。|
misleading|誤解を招く|The title of the article is *misleading*.|ごかい,まね|その記事の題名は誤解を招く。|
mobile|動きやすい、移動式の|The library sends a *mobile* unit to small villages.|うご,いどうしき|その図書館は小さな村に移動式の車を送っている。|
moderate|適度な、穏健な|*Moderate* exercise is good for you.|てきど,おんけん|適度な運動は体によい。|
modern|現代の、近代の|The old town has a *modern* art museum.|げんだい,きんだい|その古い町には現代美術館がある。|
modest|控えめな、ささやかな|He is *modest* about his achievements.|ひか|彼は自分の業績について控えめだ。|
moist|(適度に)湿った、しっとりした|The cake was soft and *moist*.|てきど,しめ|そのケーキは柔らかくてしっとりしていた。|
momentary|つかの間の、瞬間的な|There was a *momentary* silence.|ま,しゅんかんてき|一瞬の沈黙があった。|
monetary|通貨の、金銭の|The painting has little *monetary* value.|つうか,きんせん|その絵には金銭的な価値はほとんどない。|
monotonous|単調な|The work in the factory was *monotonous*.|たんちょう|その工場の仕事は単調だった。|
monumental|記念碑的な、途方もない|Building the tunnel was a *monumental* task.|きねんひてき,とほう|そのトンネルの建設は途方もない仕事だった。|
moral|道徳的な|We have a *moral* duty to help them.|どうとくてき|私たちには彼らを助ける道徳的な義務がある。|
mortal|死ぬ運命にある、命にかかわる|All living things are *mortal*.|し,うんめい,いのち|生き物はすべていつか死ぬ。|
mournful|悲しみに沈んだ|The dog gave a *mournful* cry.|かな,しず|その犬は悲しげな声で鳴いた。|
movable|動かせる、移動できる|The walls of the room are *movable*.|うご,いどう|その部屋の壁は動かせる。|
muddy|泥だらけの|Take off your *muddy* shoes.|どろ|泥だらけの靴を脱ぎなさい。|
multiple|多数の、複合的な|She received *multiple* job offers.|たすう,ふくごうてき|彼女は複数の仕事の誘いを受けた。|
mutual|相互の、共通の|Their friendship is based on *mutual* respect.|そうご,きょうつう|彼らの友情は互いの尊敬に基づいている。|
mythical|神話の、架空の|The dragon is a *mythical* creature.|しんわ,かくう|竜は神話の生き物だ。|
naive|世間知らずの、単純な|It was *naive* of him to believe the story.|せけんし,たんじゅん|その話を信じるとは彼は世間知らずだった。|
native|出生地の、先住民の|She returned to her *native* country.|しゅっしょうち,せんじゅうみん|彼女は生まれた国に帰った。|
nauseous|吐き気がする、むかつくような|The boat ride made me *nauseous*.|は,け|船に乗って私は吐き気がした。|
negligent|怠慢な、不注意な|The driver was *negligent*.|たいまん,ふちゅうい|その運転手は不注意だった。|
negotiable|交渉の余地のある|The price of the car is *negotiable*.|こうしょう,よち|その車の値段は交渉できる。|
nervous|緊張した、神経質な|I always get *nervous* before a test.|きんちょう,しんけいしつ|私は試験の前にいつも緊張する。|
noble|高貴な、気高い|He came from a *noble* family.|こうき,けだか|彼は貴族の家の出身だった。|
nonessential|必要不可欠ではない|Cancel all *nonessential* meetings.|ひつようふかけつ|必要不可欠ではない会議はすべて中止しなさい。|
nosy|せんさく好きな|Our *nosy* neighbor always asks questions.|す|せんさく好きな隣の人はいつも質問してくる。|
noticeable|目立つ、人目を引く|There is a *noticeable* difference in color.|めだ,ひとめ,ひ|色にはっきりした違いがある。|
notorious|(悪いことで)有名な、悪名高い|The road is *notorious* for accidents.|わる,ゆうめい,あくめいだか|その道は事故が多いことで悪名高い。|
novel|目新しい、斬新な|She suggested a *novel* way to save water.|めあたら,ざんしん|彼女は水を節約する斬新な方法を提案した。|
numb|感覚を失った、しびれた|My fingers were *numb* with cold.|かんかく,うしな|私の指は寒さで感覚がなかった。|
numerous|非常に多くの、多数の|He has won *numerous* awards.|ひじょう,おお,たすう|彼は数多くの賞を受賞している。|
nutritional|栄養の、栄養上の|Check the *nutritional* information on the package.|えいよう,えいようじょう|包装に書かれた栄養の情報を確認しなさい。|
nutritious|栄養のある|Beans are cheap and *nutritious*.|えいよう|豆は安くて栄養がある。|
obedient|従順な、素直な|The dog is *obedient* to its owner.|じゅうじゅん,すなお|その犬は飼い主に従順だ。|
obese|(病的に)肥満の|The vet said our cat was *obese*.|びょうてき,ひまん|獣医は私たちの猫が肥満だと言った。|
objective|客観的な|Try to be *objective* when you judge the contest.|きゃっかんてき|大会を審査するときは客観的になるよう努めなさい。|
obligatory|義務的な、強制的な|Attendance at the meeting is *obligatory*.|ぎむてき,きょうせいてき|その会議への出席は義務だ。|
obscure|不明瞭な、無名の|The meaning of the poem is *obscure*.|ふめいりょう,むめい|その詩の意味は不明瞭だ。|
observant|観察力の鋭い、よく気がつく|An *observant* neighbor noticed the broken window.|かんさつりょく,するど,き|観察力の鋭い隣人が割れた窓に気づいた。|
obsessed|(考えなどに)取りつかれた|He is *obsessed* with video games.|かんが,と|彼はテレビゲームに取りつかれている。|
obstructive|妨害する、邪魔になる|The manager was *obstructive* and slowed our work.|ぼうがい,じゃま|その部長は邪魔ばかりして、私たちの仕事を遅らせた。|
obvious|明らかな、明白な|It is *obvious* that she is lying.|あき,めいはく|彼女がうそをついているのは明らかだ。|
odd|奇妙な、奇数の|There is something *odd* about this house.|きみょう,きすう|この家には何か奇妙なところがある。|
offensive|不快な、攻撃的な|Some people found the joke *offensive*.|ふかい,こうげきてき|その冗談を不快に思う人もいた。|
ominous|不吉な|*Ominous* dark clouds covered the sky.|ふきつ|不吉な黒い雲が空を覆った。|
ongoing|進行中の、継続している|The investigation is *ongoing*.|しんこうちゅう,けいぞく|その調査は進行中だ。|
opaque|不透明な、不明瞭な|The bathroom window is made of *opaque* glass.|ふとうめい,ふめいりょう|浴室の窓は不透明なガラスでできている。|
opposite|反対側の、正反対の|She walked in the *opposite* direction.|はんたいがわ,せいはんたい|彼女は反対の方向へ歩いた。|
oppressive|抑圧的な、過酷な|The people suffered under an *oppressive* government.|よくあつてき,かこく|人々は抑圧的な政府の下で苦しんだ。|
optimistic|楽観的な|She is *optimistic* about the future.|らっかんてき|彼女は将来について楽観的だ。|
optional|任意の、自由に選択できる|The evening tour is *optional*.|にんい,じゆう,せんたく|夜の見学への参加は自由だ。|
oral|口頭の、口の|We have an *oral* exam in English tomorrow.|こうとう,くち|明日、英語の口頭試験がある。|
orbital|軌道の|The station travels at a high *orbital* speed.|きどう|その宇宙基地は速い軌道速度で飛んでいる。|
ordinary|普通の、ありふれた|It was just an *ordinary* day.|ふつう|それはごく普通の日だった。|
organic|有機(栽培)の、有機体の|This store sells *organic* vegetables.|ゆうき,さいばい,ゆうきたい|この店は有機野菜を売っている。|
original|最初の、独創的な|The *original* plan was much simpler.|さいしょ,どくそうてき|最初の計画はずっと単純だった。|
ornamental|装飾用の|The bowl is purely *ornamental*.|そうしょくよう|その鉢は装飾用でしかない。|
orthodox|正統の、一般に認められた|He prefers *orthodox* methods of teaching.|せいとう,いっぱん,みと|彼は正統な教え方を好む。|
outdated|時代遅れの、旧式の|The school's computers are *outdated*.|じだいおく,きゅうしき|その学校のコンピューターは時代遅れだ。|
outgoing|社交的な、外向的な|She is friendly and *outgoing*.|しゃこうてき,がいこうてき|彼女は親しみやすく社交的だ。|
outstanding|傑出した、目立つ|He is an *outstanding* athlete.|けっしゅつ,めだ|彼は傑出した運動選手だ。|
overall|全体的な、総合的な|The *overall* cost was lower than expected.|ぜんたいてき,そうごうてき|全体の費用は予想より低かった。|
overcast|(空が)曇った、どんよりした|The sky was *overcast* all day.|そら,くも|空は一日中曇っていた。|
overdue|期限の過ぎた、遅れた|This library book is two weeks *overdue*.|きげん,す,おく|この図書館の本は返却期限を2週間過ぎている。|
paradoxical|逆説的な、矛盾した|It is *paradoxical* that he fears water but loves the sea.|ぎゃくせつてき,むじゅん|水を怖がるのに海が大好きだとは矛盾している。|
parallel|平行の、類似した|The road runs *parallel* to the river.|へいこう,るいじ|その道は川と平行に走っている。|
paramount|最高の、最も重要な|Safety is of *paramount* importance.|さいこう,もっと,じゅうよう|安全が最も重要だ。|
paranoid|被害妄想の、疑い深い|He is *paranoid* about germs.|ひがいもうそう,うたが,ぶか|彼は細菌を異常なほど気にしている。|
parasitic|寄生する、寄生性の|The *parasitic* plant lives on tall trees.|きせい,きせいせい|その寄生植物は高い木の上で生きる。|
partial|部分的な、不公平な|The play was only a *partial* success.|ぶぶんてき,ふこうへい|その劇は部分的にしか成功しなかった。|
particular|特定の、特別な|Is there any *particular* color you like?|とくてい,とくべつ|何か特に好きな色はありますか。|
passable|まずまずの、通行できる|His Spanish is *passable*.|つうこう|彼のスペイン語はまずまずだ。|
passionate|情熱的な|She is *passionate* about music.|じょうねつてき|彼女は音楽に情熱を注いでいる。|
pathetic|哀れな、情けない|The hungry kitten was a *pathetic* sight.|あわ,なさ|おなかをすかせた子猫は哀れな姿だった。|
patriotic|愛国的な|The crowd sang *patriotic* songs.|あいこくてき|群衆は愛国的な歌を歌った。|
peculiar|奇妙な、独特の|This fruit has a *peculiar* smell.|きみょう,どくとく|この果物には独特のにおいがある。|
pending|未決定の、係争中の|The decision is still *pending*.|みけってい,けいそうちゅう|その決定はまだ下されていない。|
penetrating|鋭い、(音・視線などが)突き刺すような|She gave him a *penetrating* look.|するど,おと,しせん,つ,さ|彼女は彼に突き刺すような視線を向けた。|
perilous|(非常に)危険な|They made a *perilous* journey across the desert.|ひじょう,きけん|彼らは砂漠を横断する危険な旅をした。|
perishable|(食べ物が)腐りやすい|Keep *perishable* food in the refrigerator.|た,もの,くさ|腐りやすい食品は冷蔵庫に入れなさい。|
permanent|永続的な、永久の|He is looking for a *permanent* job.|えいぞくてき,えいきゅう|彼は長く続けられる仕事を探している。|
perpetual|絶え間のない、永続する|The top of the mountain is covered with *perpetual* snow.|た,ま,えいぞく|その山の頂上は一年中解けない雪に覆われている。|
pessimistic|悲観的な|He is always *pessimistic* about his chances.|ひかんてき|彼は自分の見込みについていつも悲観的だ。|
petty|取るに足りない、狭量な|They argued over *petty* matters.|と,た,きょうりょう|彼らは取るに足りないことで言い争った。|
pharmaceutical|製薬の、薬学の|She works for a *pharmaceutical* company.|せいやく,やくがく|彼女は製薬会社で働いている。|
phonetic|音声の、発音に即した|The dictionary uses *phonetic* symbols.|おんせい,はつおん,そく|その辞書は発音記号を使っている。|
pioneering|先駆的な|He did *pioneering* work in heart surgery.|せんくてき|彼は心臓の手術で先駆的な仕事をした。|
pious|信心深い、敬虔な|She was a *pious* woman who prayed every day.|しんじんふか,けいけん|彼女は毎日祈る信心深い女性だった。|
pitiful|哀れを誘う、痛ましい|The lost dog made a *pitiful* sound.|あわ,さそ,いた|迷子の犬は哀れな声を出した。|
plain|明白な、飾り気のない|She wore a *plain* white dress.|めいはく,かざ,け|彼女は飾り気のない白い服を着ていた。|
plentiful|豊富な、たくさんの|Fish are *plentiful* in this lake.|ほうふ|この湖には魚がたくさんいる。|
plump|ふっくらした、丸々とした|The baby has *plump* cheeks.|まるまる|その赤ん坊はふっくらしたほおをしている。|
plural|複数の|"Mice" is the *plural* form of "mouse."|ふくすう|「マイス」は「マウス」の複数形だ。|
poisonous|有毒な|Some mushrooms are *poisonous*.|ゆうどく|キノコの中には有毒なものもある。|
populous|人口の多い|Tokyo is one of the most *populous* cities in the world.|じんこう,おお|東京は世界で最も人口の多い都市の一つだ。|
possessive|独占欲の強い|He is *possessive* about his toys.|どくせんよく,つよ|彼は自分のおもちゃをだれにも触らせたがらない。|
potent|強力な、効き目のある|Garlic has a *potent* smell.|きょうりょく,き,め|ニンニクには強いにおいがある。|
potential|潜在的な、可能性のある|We talked with a *potential* buyer.|せんざいてき,かのうせい|私たちは買ってくれそうな人と話をした。|
practical|実用的な、現実的な|She gave me some *practical* advice.|じつようてき,げんじつてき|彼女は私に実用的な助言をくれた。|
preceding|(時間・順序が)前の、先立つ|See the *preceding* page for details.|じかん,じゅんじょ,まえ,さきだ|詳しくは前のページを見てください。|
precise|正確な、精密な|I need the *precise* time of the accident.|せいかく,せいみつ|その事故の正確な時刻が必要だ。|
preconceived|(意見などが)前もって抱かれた|Forget your *preconceived* ideas about the country.|いけん,まえ,いだ|その国についての先入観は忘れなさい。|
predatory|捕食性の、略奪する|The eagle is a *predatory* bird.|ほしょくせい,りゃくだつ|ワシはほかの動物を捕って食べる鳥だ。|
predictable|予測できる|The ending of the movie was *predictable*.|よそく|その映画の結末は予測できた。|
preferable|(~より)望ましい|Walking is *preferable* to waiting for the bus.|のぞ|バスを待つより歩くほうがよい。|
pregnant|妊娠している|His wife is *pregnant* with twins.|にんしん|彼の妻は双子を妊娠している。|
preliminary|予備的な、準備の|The *preliminary* results look good.|よびてき,じゅんび|予備的な結果は良好のようだ。|
premature|時期尚早の、早すぎる|It would be *premature* to celebrate now.|じきしょうそう,はや|今お祝いするのはまだ早すぎる。|
preoccupied|(考え事などで)頭がいっぱいの、上の空の|He was too *preoccupied* to hear me.|かんが,ごと,あたま,うわ,そら|彼は考え事で頭がいっぱいで、私の声が聞こえなかった。|
prestigious|名声のある、一流の|She graduated from a *prestigious* university.|めいせい,いちりゅう|彼女は一流大学を卒業した。|
primary|主要な、初等の|Our *primary* goal is safety.|しゅよう,しょとう|私たちの主要な目標は安全だ。|
prime|最も重要な、最良の|The hotel is in a *prime* location.|もっと,じゅうよう,さいりょう|そのホテルは最高の場所にある。|
primitive|原始的な|Early people used *primitive* tools.|げんしてき|大昔の人々は原始的な道具を使っていた。|
prior|(時間的に)前の、優先する|No *prior* experience is needed for this job.|じかんてき,まえ,ゆうせん|この仕事に以前の経験は必要ない。|
private|個人的な、私立の|This is a *private* beach.|こじんてき,しりつ|ここは個人所有の浜辺だ。|
privileged|特権のある、恵まれた|He came from a *privileged* family.|とっけん,めぐ|彼は恵まれた家庭の出身だった。|
probable|(十分に)ありそうな、有望な|Rain is *probable* this afternoon.|じゅうぶん,ゆうぼう|今日の午後はおそらく雨だろう。|
problematic|問題のある|The new schedule is *problematic* for parents.|もんだい|新しい予定は親にとって問題がある。|
productive|生産的な|We had a *productive* meeting.|せいさんてき|私たちの会議は実りの多いものだった。|
professional|専門職の、プロの|He became a *professional* golfer at twenty.|せんもんしょく|彼は20歳でプロのゴルファーになった。|
proficient|熟達した、堪能な|She is *proficient* in Chinese.|じゅくたつ,たんのう|彼女は中国語が堪能だ。|
promotional|宣伝用の、販売促進の|They handed out *promotional* T-shirts.|せんでんよう,はんばいそくしん|彼らは宣伝用のTシャツを配った。|
prompt|即座の、迅速な|Thank you for your *prompt* reply.|そくざ,じんそく|迅速なお返事をありがとうございます。|
proper|適切な、きちんとした|Wear *proper* shoes for climbing.|てきせつ|登山に適した靴を履きなさい。|
proportional|比例した|The tax is *proportional* to your income.|ひれい|その税は収入に比例する。|
prospective|将来の、見込みのある|The school held a tour for *prospective* students.|しょうらい,みこ|その学校は入学希望者のために見学会を開いた。|
prosperous|繁栄している、裕福な|It is a *prosperous* town with many shops.|はんえい,ゆうふく|そこは店の多い豊かな町だ。|
protective|保護する、保護用の|Wear *protective* glasses in the lab.|ほご,ほごよう|実験室では保護用の眼鏡をかけなさい。|
provincial|州の、地方の|He works for the *provincial* government.|しゅう,ちほう|彼は州政府で働いている。|
provisional|暫定的な、臨時の|They reached a *provisional* agreement.|ざんていてき,りんじ|彼らは暫定的な合意に達した。|
provocative|挑発的な、刺激的な|She asked a *provocative* question.|ちょうはつてき,しげきてき|彼女は挑発的な質問をした。|
punctual|時間を守る|The trains in Japan are very *punctual*.|じかん,まも|日本の列車は時間にとても正確だ。|
quaint|古風な趣のある|We walked through a *quaint* old village.|こふう,おもむき|私たちは古風な趣のある村を歩いた。|
qualified|資格のある、有能な|She is a *qualified* doctor.|しかく,ゆうのう|彼女は資格を持った医師だ。|
questionable|疑わしい、不審な|The data in the report is *questionable*.|うたが,ふしん|その報告書のデータは疑わしい。|
radical|急進的な、根本的な|The school made *radical* changes to its program.|きゅうしんてき,こんぽんてき|その学校はカリキュラムを根本的に変えた。|
rapid|急速な、素早い|The town has seen *rapid* growth.|きゅうそく,すばや|その町は急速に発展してきた。|
rash|軽率な、無分別な|Don't make any *rash* promises.|けいそつ,むふんべつ|軽率な約束をしてはいけない。|
rational|理性的な、合理的な|There must be a *rational* explanation.|りせいてき,ごうりてき|合理的な説明があるに違いない。|
readable|読みやすい、読んで面白い|The book is short and *readable*.|よ,よ,おもしろ|その本は短くて読みやすい。|
rebellious|反抗的な、反乱の|He was a *rebellious* teenager.|はんこうてき,はんらん|彼は反抗的な10代の少年だった。|
receptive|(考えなどを)受け入れやすい|The boss is *receptive* to new ideas.|かんが,う,い|その上司は新しい考えを受け入れてくれる。|
recognizable|見覚えのある、それとわかる|The tower is instantly *recognizable*.|みおぼ|その塔は見ればすぐにそれとわかる。|
rectangular|長方形の|They sat at a *rectangular* table.|ちょうほうけい|彼らは長方形のテーブルに着いた。|
recurrent|再発する、頻発する|He has a *recurrent* dream about flying.|さいはつ,ひんぱつ|彼は空を飛ぶ夢を繰り返し見る。|
refined|洗練された、精製された|She has *refined* manners.|せんれん,せいせい|彼女は洗練された作法を身につけている。|
relative|相対的な|He is living in *relative* comfort.|そうたいてき|彼は比較的快適に暮らしている。|
relaxed|くつろいだ、緊張の解けた|I felt *relaxed* after the bath.|きんちょう,と|お風呂の後、私はくつろいだ気分になった。|
relevant|関連のある|Please bring all the *relevant* documents.|かんれん|関連する書類をすべて持ってきてください。|
reliable|信頼できる|This old car is still *reliable*.|しんらい|この古い車は今でも信頼できる。|
remarkable|驚くべき、注目すべき|She has a *remarkable* memory.|おどろ,ちゅうもく|彼女は驚くべき記憶力を持っている。|
reminiscent|(~を)思い出させる、しのばせる|The smell is *reminiscent* of my grandmother's kitchen.|おも,だ|そのにおいは祖母の台所を思い出させる。|
remorseful|深く後悔している|He looked truly *remorseful*.|ふか,こうかい|彼は心から後悔しているようだった。|
remote|人里離れた、遠隔の|They live on a *remote* island.|ひとざとはな,えんかく|彼らは遠く離れた島に住んでいる。|
renewable|再生可能な、更新できる|Wind is a *renewable* source of energy.|さいせいかのう,こうしん|風は再生可能なエネルギー源だ。|
reproductive|生殖の、繁殖の|Flowers are the *reproductive* parts of a plant.|せいしょく,はんしょく|花は植物が子孫を残すための部分だ。|
reputable|評判のよい、信頼できる|Buy it from a *reputable* store.|ひょうばん,しんらい|評判のよい店で買いなさい。|
resentful|憤慨している、腹を立てた|She was *resentful* of her brother's success.|ふんがい,はら,た|彼女は兄の成功に腹を立てていた。|
residential|住宅(地)の、居住の|This is a quiet *residential* area.|じゅうたく,ち,きょじゅう|ここは静かな住宅地だ。|
resistant|抵抗力のある、耐性のある|The watch is *resistant* to water.|ていこうりょく,たいせい|その時計は水に強い。|
resistible|抵抗できる|The cake was hardly *resistible*.|ていこう|そのケーキの誘惑にはとても勝てなかった。|
resolute|断固とした、決意の固い|He remained *resolute* in his decision.|だんこ,けつい,かた|彼の決意は固いままだった。|
restless|落ち着きのない|The children became *restless* on the long trip.|お,つ|長旅で子供たちは落ち着きがなくなった。|
reversible|元に戻せる、裏返して使える|This jacket is *reversible*.|もと,もど,うらがえ,つか|この上着は裏返しても着られる。|
rhetorical|修辞上の、美辞麗句の|It was only a *rhetorical* question.|しゅうじじょう,びじれいく|それは答えを求めない形だけの質問だった。|
ridiculous|ばかばかしい、おかしな|You look *ridiculous* in that hat.||その帽子をかぶると滑稽に見えるよ。|
righteous|(道徳的に)正しい、公正な|He was a *righteous* man who hated lies.|どうとくてき,ただ,こうせい|彼はうそを憎む正しい人だった。|
rigorous|(検査などが)厳密な、厳しい|The cars go through *rigorous* tests.|けんさ,げんみつ,きび|その車は厳しい検査を受ける。|
ripe|(果物などが)熟した|These bananas are not *ripe* yet.|くだもの,じゅく|このバナナはまだ熟していない。|
rotten|腐った|The kitchen smelled of *rotten* eggs.|くさ|台所は腐った卵のにおいがした。|
rusty|さびた、(技能が)鈍った|The gate was old and *rusty*.|ぎのう,にぶ|その門は古くてさびていた。|
ruthless|無慈悲な、冷酷な|The *ruthless* king had no friends.|むじひ,れいこく|その冷酷な王には友人がいなかった。|
sacred|神聖な、宗教的な|Cows are *sacred* to Hindus.|しんせい,しゅうきょうてき|牛はヒンドゥー教徒にとって神聖なものだ。|
sane|正気の、分別のある|No *sane* person would drive in this storm.|しょうき,ふんべつ|正気の人ならこの嵐の中を運転しないだろう。|
sanitary|衛生的な、公衆衛生の|The kitchen is not *sanitary*.|えいせいてき,こうしゅうえいせい|その台所は衛生的ではない。|
satisfactory|満足のいく、申し分ない|His work was *satisfactory*.|まんぞく,もう,ぶん|彼の仕事は満足のいくものだった。|
savage|どう猛な、残酷な|A *savage* dog guarded the gate.|もう,ざんこく|どう猛な犬がその門を守っていた。|
scant|(量が)乏しい、わずかな|He paid *scant* attention to my warning.|りょう,とぼ|彼は私の警告にほとんど注意を払わなかった。|
scanty|乏しい、不十分な|The information we have is *scanty*.|とぼ,ふじゅうぶん|私たちが持っている情報は乏しい。|
scarce|(食料などが)不足している、珍しい|Water is *scarce* in the desert.|しょくりょう,ふそく,めずら|砂漠では水が不足している。|
secluded|人目につかない、隠遁した|They found a *secluded* beach.|ひとめ,いんとん|彼らは人目につかない浜辺を見つけた。|
secure|安全な、安定した|Keep your money in a *secure* place.|あんぜん,あんてい|お金は安全な場所に保管しなさい。|
secured|確保された、担保つきの|The bank gave him a *secured* loan.|かくほ,たんぽ|銀行は彼に担保つきの融資をした。|
selective|選択的な、えり好みする|She is *selective* about her friends.|せんたくてき,ごの|彼女は友人を慎重に選ぶ。|
sensational|世間を騒がせる、扇情的な|The newspaper is full of *sensational* stories.|せけん,さわ,せんじょうてき|その新聞は世間を騒がせる話でいっぱいだ。|
sensitive|敏感な、繊細な|My skin is *sensitive* to the sun.|びんかん,せんさい|私の肌は日光に敏感だ。|
sentimental|感傷的な|He gets *sentimental* when he hears old songs.|かんしょうてき|彼は古い歌を聞くと感傷的になる。|
serene|(景色などが)穏やかな、落ち着いた|The lake was *serene* in the early morning.|けしき,おだ,お,つ|早朝の湖は穏やかだった。|
severe|(痛み・天候などが)厳しい、ひどい|She has a *severe* headache.|いた,てんこう,きび|彼女はひどい頭痛がしている。|
shallow|浅い、浅はかな|The river is *shallow* here.|あさ,あさ|その川はここでは浅い。|
short-term|短期の|This is only a *short-term* solution.|たんき|これは短期的な解決策にすぎない。|
significant|重要な、かなりの|There is a *significant* difference between the two.|じゅうよう|その二つの間には重要な違いがある。|
simultaneous|同時の|There were *simultaneous* fires in three places.|どうじ|3か所で同時に火事が起こった。|
sincere|心からの、誠実な|Please accept my *sincere* apology.|こころ,せいじつ|心からのおわびを受け入れてください。|
sinful|罪深い|Some people think that wasting food is *sinful*.|つみぶか|食べ物を無駄にするのは罪深いと考える人もいる。|
singular|単数の、並外れた|"Child" is the *singular* form of "children."|たんすう,なみはず|「チャイルド」は「チルドレン」の単数形だ。|
sinister|不吉な、悪意のある|A *sinister* figure stood in the shadows.|ふきつ,あくい|不気味な人影が暗がりに立っていた。|
skeptical|懐疑的な、疑い深い|I am *skeptical* about his promise.|かいぎてき,うたが,ぶか|私は彼の約束を疑っている。|
skillful|熟練した、上手な|She is a *skillful* driver.|じゅくれん,じょうず|彼女は運転が上手だ。|
slack|緩い、怠慢な|The rope was too *slack*.|ゆる,たいまん|そのロープは緩すぎた。|
slight|わずかな|I have a *slight* headache.||私は少し頭痛がする。|
sluggish|(動きなどが)鈍い、不振の|He felt *sluggish* after the big lunch.|うご,にぶ,ふしん|昼食をたくさん食べた後、彼は体が重く感じた。|
sly|ずるい、陰険な|The *sly* fox waited behind the tree.|いんけん|ずるいキツネは木の後ろで待っていた。|
smooth|滑らかな、円滑な|The stone was *smooth* and round.|なめ,えんかつ|その石は滑らかで丸かった。|
sober|しらふの、冷静な|The driver was completely *sober*.|れいせい|その運転手は全く酒を飲んでいなかった。|
sociable|社交的な|He is *sociable* and has many friends.|しゃこうてき|彼は社交的で友人が多い。|
solemn|厳粛な、まじめな|The ceremony was *solemn*.|げんしゅく|その式典は厳粛だった。|
solitary|孤独な、ひとりだけの|He leads a *solitary* life in the woods.|こどく|彼は森の中で孤独な生活を送っている。|
soluble|(水などに)溶ける、解決できる|Salt is *soluble* in water.|みず,と,かいけつ|塩は水に溶ける。|
sophisticated|洗練された、高性能の|The camera uses *sophisticated* technology.|せんれん,こうせいのう|そのカメラは高度な技術を使っている。|
spacious|広々とした|The house has a *spacious* kitchen.|ひろびろ|その家には広々とした台所がある。|
spectacular|壮観な、目を見張るような|The fireworks were *spectacular*.|そうかん,め,みは|その花火は壮観だった。|
spiteful|意地の悪い|She made a *spiteful* remark.|いじ,わる|彼女は意地の悪いことを言った。|
spoiled|甘やかされた、(食べ物が)腐った|The *spoiled* child cried for more candy.|あま,た,もの,くさ|甘やかされた子供はもっとお菓子が欲しいと泣いた。|
spoken|口語の、話し言葉の|Her *spoken* English is excellent.|こうご,はな,ことば|彼女の話す英語はすばらしい。|
spotless|しみ一つない、欠点のない|The kitchen was *spotless*.|ひと,けってん|台所はしみ一つなくきれいだった。|
stable|安定した|The patient is now in *stable* condition.|あんてい|その患者は今、容体が安定している。|
stale|(食べ物が)新鮮でない、古くなった|The bread has gone *stale*.|た,もの,しんせん,ふる|そのパンは古くなってしまった。|
static|静的な、変化のない|House prices have been *static* this year.|せいてき,へんか|今年は住宅価格に変化がない。|
stationary|静止した、動かない|The bus hit a *stationary* car.|せいし,うご|そのバスは止まっている車にぶつかった。|
statistical|統計の、統計上の|There is no *statistical* evidence for this.|とうけい,とうけいじょう|これには統計上の証拠がない。|
steep|(坂などが)急な、険しい|The hill is too *steep* for my bicycle.|さか,きゅう,けわ|その坂は私の自転車には急すぎる。|
sterile|無菌の、不毛の|The nurse put on *sterile* gloves.|むきん,ふもう|看護師は無菌の手袋をはめた。|
stern|(人・態度が)厳格な、いかめしい|The teacher gave him a *stern* look.|ひと,たいど,げんかく|先生は彼を厳しい目で見た。|
stingy|けちな|He is too *stingy* to buy presents.||彼はけちで贈り物を買わない。|
stout|(体格が)かっぷくのよい、頑丈な|A *stout* man opened the door.|たいかく,がんじょう|かっぷくのよい男性がドアを開けた。|
straightforward|単純明快な、正直な|The instructions are *straightforward*.|たんじゅんめいかい,しょうじき|その説明は単純明快だ。|
strange|奇妙な、見知らぬ|I had a *strange* dream last night.|きみょう,みし|私は昨夜、奇妙な夢を見た。|
strategic|戦略的な|The company made a *strategic* decision.|せんりゃくてき|その会社は戦略的な決定をした。|
stray|(動物が)はぐれた、野良の|She feeds the *stray* cats.|どうぶつ,のら|彼女は野良猫にえさをやっている。|
strenuous|(活動などが)激しい、骨の折れる|Avoid *strenuous* exercise after meals.|かつどう,はげ,ほね,お|食後は激しい運動を避けなさい。|
strict|厳しい、厳密な|Our teacher is *strict* about homework.|きび,げんみつ|私たちの先生は宿題に厳しい。|
striking|人目を引く、際立った|She has *striking* blue eyes.|ひとめ,ひ,きわだ|彼女は人目を引く青い目をしている。|
stubborn|頑固な、強情な|He is too *stubborn* to ask for help.|がんこ,ごうじょう|彼は頑固で助けを求めようとしない。|
stunned|呆然とした、気絶した|We were *stunned* by the news.|ぼうぜん,きぜつ|私たちはその知らせにぼう然とした。|
stunning|驚くほど美しい、衝撃的な|The bride looked *stunning*.|おどろ,うつく,しょうげきてき|花嫁は驚くほど美しかった。|
sturdy|頑丈な、たくましい|You need a pair of *sturdy* boots.|がんじょう|丈夫なブーツが1足必要だ。|
subject|(~の)影響を受けやすい、(~に)さらされる|The schedule is *subject* to change.|えいきょう,う|予定は変わることがある。|
subjective|主観的な|Beauty is *subjective*.|しゅかんてき|美しさは主観的なものだ。|
sublime|荘厳な、崇高な|The mountain scenery was *sublime*.|そうごん,すうこう|その山の景色は荘厳だった。|
subsequent|その後の、続いて起こる|*Subsequent* events proved him right.|ご,つづ,お|その後の出来事で彼が正しいとわかった。|
substantial|(量が)かなりの、実質的な|She received a *substantial* pay raise.|りょう,じっしつてき|彼女の給料は大幅に上がった。|
subzero|氷点下の|They walked for hours in *subzero* temperatures.|ひょうてんか|彼らは氷点下の気温の中を何時間も歩いた。|
successive|連続する、歴代の|The team won three *successive* games.|れんぞく,れきだい|そのチームは3試合続けて勝った。|
sufficient|(必要に)足りる、十分な|We have *sufficient* food for a week.|ひつよう,た,じゅうぶん|私たちには1週間分の十分な食料がある。|
suitable|適した、ふさわしい|This movie is *suitable* for children.|てき|この映画は子供に適している。|
superfluous|余分な、不必要な|The last sentence is *superfluous*.|よぶん,ふひつよう|最後の文は余分だ。|
superior|(~より)優れた、上位の|This model is *superior* to the old one.|すぐ,じょうい|この機種は古いものより優れている。|
supernatural|超自然的な、神秘的な|The story is about a girl with *supernatural* powers.|ちょうしぜんてき,しんぴてき|それは超自然的な力を持つ少女の話だ。|
superstitious|迷信深い|My grandmother is very *superstitious*.|めいしんぶか|私の祖母はとても迷信深い。|
supplementary|補足の、追加の|The teacher gave us *supplementary* exercises.|ほそく,ついか|先生は私たちに補足の練習問題をくれた。|
supreme|最高の、最高位の|The case went to the *Supreme* Court.|さいこう,さいこうい|その事件は最高裁判所に持ち込まれた。|
surrounding|周囲の、付近の|You can see the *surrounding* hills from here.|しゅうい,ふきん|ここから周囲の丘が見える。|
suspicious|疑わしい、怪しい|A *suspicious* car was parked outside.|うたが,あや|怪しい車が外に止まっていた。|
sustainable|持続可能な|We need *sustainable* ways to produce energy.|じぞくかのう|エネルギーを生み出す持続可能な方法が必要だ。|
sweeping|全面的な、広範囲にわたる|The new leader made *sweeping* reforms.|ぜんめんてき,こうはんい|新しい指導者は全面的な改革を行った。|
swift|迅速な、素早い|The company took *swift* action.|じんそく,すばや|その会社は迅速な行動を取った。|
sympathetic|同情的な、共感する|She was *sympathetic* when I told her my problem.|どうじょうてき,きょうかん|私が悩みを話すと、彼女は同情してくれた。|
tactical|戦術的な|It was a *tactical* move to win the game.|せんじゅつてき|それは試合に勝つための戦術的な動きだった。|
tamed|飼いならされた|The *tamed* fox eats from his hand.|か|飼いならされたキツネは彼の手から食べる。|
technical|技術的な、専門的な|The flight was delayed by a *technical* problem.|ぎじゅつてき,せんもんてき|その便は技術的な問題で遅れた。|
temperamental|気まぐれな、気性の激しい|The *temperamental* singer canceled the show.|き,きしょう,はげ|気まぐれな歌手がそのショーを中止した。|
temporary|一時的な、仮の|She found a *temporary* job for the summer.|いちじてき,かり|彼女は夏の間の一時的な仕事を見つけた。|
tempting|誘惑する、心をそそる|The dessert menu looks *tempting*.|ゆうわく,こころ|デザートのメニューはおいしそうで心をそそる。|
tender|優しい、(肉などが)柔らかい|The meat was juicy and *tender*.|やさ,にく,やわ|その肉は汁気が多くて柔らかかった。|
tense|緊張した、張り詰めた|The atmosphere in the room was *tense*.|きんちょう,は,つ|部屋の空気は張り詰めていた。|
terrestrial|陸上の、地球の|Elephants are the largest *terrestrial* animals.|りくじょう,ちきゅう|ゾウは最も大きい陸上の動物だ。|
territorial|領土の、縄張り意識の強い|Many birds are highly *territorial*.|りょうど,なわば,いしき,つよ|多くの鳥は縄張り意識がとても強い。|
thorough|徹底的な、完全な|The police made a *thorough* search of the house.|てっていてき,かんぜん|警察はその家を徹底的に捜索した。|
timid|臆病な、内気な|The *timid* kitten hid under the bed.|おくびょう,うちき|臆病な子猫はベッドの下に隠れた。|
tolerable|我慢できる、まあまあの|The heat was *tolerable* in the shade.|がまん|日陰では暑さは我慢できる程度だった。|
tolerant|寛容な、寛大な|We should be *tolerant* of other cultures.|かんよう,かんだい|私たちはほかの文化に寛容であるべきだ。|
toll-free|通話料無料の|Call this *toll-free* number for help.|つうわりょうむりょう|お困りのときはこの通話料無料の番号に電話してください。|
touchy|神経質な、扱いにくい|He is *touchy* about his height.|しんけいしつ,あつか|彼は身長のことを気にしている。|
tough|困難な、頑丈な|The math test was really *tough*.|こんなん,がんじょう|その数学の試験は本当に難しかった。|
toxic|有毒な|The factory released *toxic* gas.|ゆうどく|その工場は有毒なガスを出した。|
traditional|伝統的な|They wore *traditional* clothes at the festival.|でんとうてき|彼らは祭りで伝統的な服を着ていた。|
tragic|悲劇的な、痛ましい|The movie has a *tragic* ending.|ひげきてき,いた|その映画は悲劇的な結末だ。|
tranquil|静かな、平穏な|We spent the day by a *tranquil* lake.|しず,へいおん|私たちは静かな湖のほとりで一日を過ごした。|
transient|一時的な、はかない|The rain was only *transient*.|いちじてき|その雨は一時的なものにすぎなかった。|
transitional|過渡的な、移行期の|The company is in a *transitional* period.|かとてき,いこうき|その会社は移行期にある。|
transparent|透明な、見え透いた|The box is made of *transparent* plastic.|とうめい,み,す|その箱は透明なプラスチックでできている。|
traumatic|心に傷を残すような、外傷性の|The accident was a *traumatic* experience for him.|こころ,きず,のこ,がいしょうせい|その事故は彼にとって心に傷を残す体験だった。|
treacherous|裏切りの、(足場などが)油断のならない|The icy path was *treacherous*.|うらぎ,あしば,ゆだん|凍った小道は危険で油断できなかった。|
tremendous|(大きさ・量が)とてつもない、ものすごい|There was a *tremendous* noise.|おお,りょう|ものすごい音がした。|
triumphant|勝ち誇った、勝利を収めた|The *triumphant* team returned home.|か,ほこ,しょうり,おさ|勝利を収めたチームが帰ってきた。|
tropical|熱帯の|Bananas grow in *tropical* countries.|ねったい|バナナは熱帯の国で育つ。|
typical|典型的な、いかにも~らしい|It was a *typical* summer day.|てんけいてき|それは典型的な夏の日だった。|
ultimate|究極の、最終的な|His *ultimate* goal is to win a gold medal.|きゅうきょく,さいしゅうてき|彼の最終的な目標は金メダルを取ることだ。|
unbearable|耐えられない|The heat was almost *unbearable*.|た|その暑さはほとんど耐えられないほどだった。|
unbelievable|信じられない|She told an *unbelievable* story.|しん|彼女は信じられない話をした。|
unbiased|偏見のない、公平な|We need an *unbiased* opinion.|へんけん,こうへい|私たちには公平な意見が必要だ。|
uncanny|不思議な、薄気味悪い|He has an *uncanny* ability to guess my thoughts.|ふしぎ,うすきみわる|彼には私の考えを当てる不思議な能力がある。|
unclear|はっきりしない、不明確な|The cause of the fire is still *unclear*.|ふめいかく|火事の原因はまだはっきりしない。|
unconditional|無条件の|Parents give their children *unconditional* love.|むじょうけん|親は子供に無条件の愛を与える。|
unconquerable|征服できない、克服できない|She has an *unconquerable* spirit.|せいふく,こくふく|彼女は何にも負けない精神を持っている。|
unconventional|慣習にとらわれない、型破りな|His teaching methods are *unconventional*.|かんしゅう,かたやぶ|彼の教え方は型破りだ。|
undamaged|損害を受けていない、無傷の|The house was *undamaged* by the storm.|そんがい,う,むきず|その家は嵐の被害を受けなかった。|
undeniable|否定できない、紛れもない|Her talent is *undeniable*.|ひてい,まぎ|彼女の才能は否定できない。|
underfed|十分に食べていない、栄養不良の|The *underfed* dog was very thin.|じゅうぶん,た,えいようふりょう|十分に食べていない犬はとてもやせていた。|
underlying|根本的な、潜在的な|We must find the *underlying* cause.|こんぽんてき,せんざいてき|私たちは根本的な原因を見つけなければならない。|
unethical|非倫理的な、道義に反する|It is *unethical* to lie to customers.|ひりんりてき,どうぎ,はん|客にうそをつくのは道義に反する。|
unfurnished|家具つきでない|They rented an *unfurnished* apartment.|かぐ|彼らは家具のないアパートを借りた。|
unlawful|不法な、非合法の|The court said the arrest was *unlawful*.|ふほう,ひごうほう|裁判所はその逮捕を違法だと述べた。|
unlimited|無制限の、無限の|This ticket gives you *unlimited* rides.|むせいげん,むげん|この切符があれば乗り物に無制限に乗れる。|
unorthodox|正統でない、異端の|He used an *unorthodox* method to solve the puzzle.|せいとう,いたん|彼は変わった方法でパズルを解いた。|
unperturbed|動じない、平然とした|She seemed *unperturbed* by the noise.|どう,へいぜん|彼女は騒音にも動じないようだった。|
unpleasant|不愉快な、感じの悪い|There was an *unpleasant* smell in the room.|ふゆかい,かん,わる|部屋には不快なにおいがした。|
unreasonable|不合理な、不当な|His demands are *unreasonable*.|ふごうり,ふとう|彼の要求は無理なものだ。|
unsound|不健全な、根拠の薄弱な|The old bridge is *unsound*.|ふけんぜん,こんきょ,はくじゃく|その古い橋は安全ではない。|
unwarranted|正当な理由のない、不当な|Her fears were *unwarranted*.|せいとう,りゆう,ふとう|彼女の恐れは根拠のないものだった。|
unwholesome|(心身に)有害な、不健全な|Junk food is *unwholesome*.|しんしん,ゆうがい,ふけんぜん|ジャンクフードは体に悪い。|
upcoming|近く起こる、今度の|She is studying for the *upcoming* exam.|ちか,お,こんど|彼女は今度の試験に向けて勉強している。|
updated|最新の、更新された|Here is an *updated* list of members.|さいしん,こうしん|これが最新の会員名簿です。|
uplifting|気持ちを高揚させる、励みになる|The song has an *uplifting* message.|きも,こうよう,はげ|その歌には励みになるメッセージが込められている。|
upscale|高級な、富裕層向けの|They ate at an *upscale* restaurant.|こうきゅう,ふゆうそうむ|彼らは高級レストランで食事をした。|
uptight|緊張した、神経質な|Don't be so *uptight* about the test.|きんちょう,しんけいしつ|試験のことでそんなに緊張しないで。|
urgent|緊急の|I have an *urgent* message for you.|きんきゅう|あなたに緊急の伝言があります。|
vacant|空いている、使われていない|There were no *vacant* seats on the bus.|あ,つか|バスには空いている席がなかった。|
vague|(考えなどが)漠然とした、あいまいな|I have only a *vague* memory of him.|かんが,ばくぜん|私には彼についてのぼんやりした記憶しかない。|
vain|無駄な、うぬぼれの強い|She made a *vain* attempt to catch the bus.|むだ,つよ|彼女はバスに乗ろうとしたが無駄だった。|
valid|(法的に)有効な、妥当な|Your passport must be *valid* for six months.|ほうてき,ゆうこう,だとう|パスポートは6か月間有効でなければならない。|
variable|変わりやすい、可変の|The weather here is highly *variable*.|か,かへん|ここの天気はとても変わりやすい。|
verbal|言葉による、口頭の|They made a *verbal* agreement.|ことば,こうとう|彼らは口頭で約束した。|
vertical|垂直の、縦の|The cliff is almost *vertical*.|すいちょく,たて|その崖はほぼ垂直だ。|
viable|実行可能な、成功の見込みのある|We need a *viable* plan.|じっこうかのう,せいこう,みこ|私たちには実行可能な計画が必要だ。|
vibrant|活気に満ちた、(色が)鮮やかな|New York is a *vibrant* city.|かっき,み,いろ,あざ|ニューヨークは活気に満ちた都市だ。|
victorious|勝利を得た|The *victorious* team held up the cup.|しょうり,え|勝ったチームは優勝カップを掲げた。|
vigilant|警戒を怠らない、用心深い|Drivers must be *vigilant* near schools.|けいかい,おこた,ようじんぶか|運転手は学校の近くでは警戒を怠ってはならない。|
viral|ウイルス(性)の、インターネットで急速に広まる|The video went *viral* in a day.|せい,きゅうそく,ひろ|その動画は一日で一気に広まった。|
virtual|仮想の、事実上の|We took a *virtual* tour of the museum.|かそう,じじつじょう|私たちは博物館の仮想見学をした。|
visible|目に見える|The star is *visible* on clear nights.|め,み|その星は晴れた夜に見える。|
vital|極めて重要な、生命の|Sleep is *vital* to your health.|きわ,じゅうよう,せいめい|睡眠は健康に極めて重要だ。|
vivid|鮮やかな、生き生きとした|I have *vivid* memories of that day.|あざ,い,い|私にはその日の鮮やかな記憶がある。|
vocal|声の、遠慮なく意見を言う|She was *vocal* in her criticism of the plan.|こえ,えんりょ,いけん,い|彼女はその計画を遠慮なく批判した。|
void|(法的に)無効の、(~が)欠けている|The contract is now *void*.|ほうてき,むこう,か|その契約は今では無効だ。|
volcanic|火山の|The island is covered with *volcanic* rock.|かざん|その島は火山岩で覆われている。|
vulgar|下品な、俗悪な|His jokes are often *vulgar*.|げひん,ぞくあく|彼の冗談はしばしば下品だ。|
warranted|正当な、保証された|The strong criticism was *warranted*.|せいとう,ほしょう|その強い批判はもっともだった。|
wealthy|裕福な|The *wealthy* man built a hospital.|ゆうふく|その裕福な男性は病院を建てた。|
weary|疲れ果てた、うんざりした|He was *weary* after the long journey.|つか,は|彼は長旅で疲れ果てていた。|
well-informed|(情報に)精通した、博識な|She is *well-informed* about world events.|じょうほう,せいつう,はくしき|彼女は世界の出来事に精通している。|
wholesale|卸売りの、大規模な|We bought the goods at *wholesale* prices.|おろしう,だいきぼ|私たちはその商品を卸売りの値段で買った。|
wholesome|健康によい、健全な|She cooks simple, *wholesome* meals.|けんこう,けんぜん|彼女は簡単で健康によい食事を作る。|
widespread|広範囲に及ぶ、普及した|The storm caused *widespread* damage.|こうはんい,およ,ふきゅう|嵐は広範囲に被害をもたらした。|
wild|野生の、荒れた|We saw *wild* monkeys on the mountain.|やせい,あ|私たちはその山で野生のサルを見た。|
witty|機知に富んだ|He gave a short, *witty* speech.|きち,と|彼は短くて機知に富んだスピーチをした。|
wretched|惨めな、悲惨な|They lived in *wretched* conditions.|みじ,ひさん|彼らは悲惨な状況で暮らしていた。|
written|書かれた、文書による|You need *written* permission to enter.|か,ぶんしょ|入るには文書による許可が必要だ。|`,
"副詞": `
abruptly|突然、不意に|The music stopped *abruptly*.|とつぜん,ふい|音楽が突然やんだ。|おんがく,とつぜん
abundantly|豊富に、あり余るほど|Wild flowers grow *abundantly* on the hill.|ほうふ,あま|その丘には野の花が豊かに咲いている。|おか,の,はな,ゆた,さ
accidentally|誤って、偶然に|I *accidentally* deleted the file.|あやま,ぐうぜん|私は誤ってそのファイルを消してしまった。|わたし,あやま,け
adequately|(必要なだけ)十分に、適切に|The workers were not *adequately* trained.|ひつよう,じゅうぶん,てきせつ|その労働者たちは十分な訓練を受けていなかった。|ろうどうしゃ,じゅうぶん,くんれん,う
admittedly|確かに(~だが)、明らかに|*Admittedly*, the plan is expensive, but it will work.|たし,あき|確かにその計画は費用がかかるが、うまくいくだろう。|たし,けいかく,ひよう
adversely|不利に、逆に|The dry weather *adversely* affected the crops.|ふり,ぎゃく|乾燥した天気が作物に悪い影響を与えた。|かんそう,てんき,さくもつ,わる,えいきょう,あた
aggressively|攻撃的に、積極的に|The company is *aggressively* seeking new customers.|こうげきてき,せっきょくてき|その会社は積極的に新しい顧客を求めている。|かいしゃ,せっきょくてき,あたら,こきゃく,もと
aimlessly|当てもなく|They wandered *aimlessly* around the town.|あ|彼らは町を当てもなく歩き回った。|かれ,まち,あ,ある,まわ
alternatively|その代わりに|We could drive, or *alternatively* we could take the train.|か|車で行ってもいいし、その代わりに電車で行くこともできる。|くるま,い,か,でんしゃ,い
anonymously|匿名で|The money was given *anonymously*.|とくめい|そのお金は匿名で贈られた。|
apparently|どうやら(~らしい)|*Apparently*, the shop has closed.||どうやらその店は閉店したらしい。|
approximately|おおよそ、約|The trip takes *approximately* two hours.|やく|その移動には約2時間かかる。|
artificially|人工的に|The drink is *artificially* colored.|じんこうてき|その飲み物は人工的に着色されている。|
audibly|聞き取れるように|He sighed *audibly*.|き,と|彼は聞こえるほどのため息をついた。|
awkwardly|ぎこちなく、気まずそうに|She smiled *awkwardly* at the stranger.|き|彼女は知らない人にぎこちなくほほえんだ。|
barely|かろうじて、やっと|I could *barely* hear him.||彼の声がかろうじて聞こえた。|
cautiously|用心深く、慎重に|He *cautiously* opened the old box.|ようじんぶか,しんちょう|彼は慎重に古い箱を開けた。|
clinically|臨床的に|The drug has been *clinically* tested.|りんしょうてき|その薬は臨床的に試験されている。|
comparatively|比較的|The test was *comparatively* easy.|ひかくてき|その試験は比較的簡単だった。|
consequently|その結果|He missed the train and *consequently* was late.|けっか|彼は電車に乗り遅れ、その結果、遅刻した。|
consistently|一貫して、絶えず|She has *consistently* received good grades.|いっかん,た|彼女は一貫してよい成績を取ってきた。|
conventionally|慣習的に|The bride was *conventionally* dressed in white.|かんしゅうてき|花嫁は慣習どおり白い服を着ていた。|
crudely|粗雑に、大ざっぱに|The sign was *crudely* painted.|そざつ,おお|その看板は雑に塗られていた。|
definitely|確かに、間違いなく|I will *definitely* come to your party.|たし,まちが|あなたのパーティーに必ず行きます。|
deliberately|故意に、慎重に|He *deliberately* ignored my question.|こい,しんちょう|彼はわざと私の質問を無視した。|
desperately|必死に|They *desperately* needed food and water.|ひっし|彼らは食料と水を必死に求めていた。|
diagonally|斜めに、対角線に|She cut the sandwich *diagonally*.|なな,たいかくせん|彼女はサンドイッチを斜めに切った。|
distinctly|はっきりと|I *distinctly* remember locking the door.||ドアに鍵をかけたことをはっきりと覚えている。|
divinely|神のように、神々しく|The choir sang *divinely*.|かみ,こうごう|その合唱団は神々しいほど美しく歌った。|
drastically|大幅に、徹底的に|The population has fallen *drastically*.|おおはば,てっていてき|人口は大幅に減った。|
earnestly|真剣に、まじめに|He *earnestly* asked for forgiveness.|しんけん|彼は真剣に許しを求めた。|
eccentrically|風変わりに|The old man was *eccentrically* dressed.|ふうが|その老人は風変わりな服装をしていた。|
efficiently|効率よく|She works quickly and *efficiently*.|こうりつ|彼女は速く効率よく働く。|
elaborately|念入りに|The cake was *elaborately* decorated.|ねんい|そのケーキは念入りに飾りつけられていた。|
enormously|莫大に、大いに|The game is *enormously* popular.|ばくだい,おお|そのゲームはとてつもなく人気がある。|
enthusiastically|熱狂的に、熱心に|The crowd cheered *enthusiastically*.|ねっきょうてき,ねっしん|観衆は熱狂的に声援を送った。|
ethnically|民族的に|The city is *ethnically* diverse.|みんぞくてき|その都市は民族的に多様だ。|
eventually|結局、ついに|He *eventually* found his keys.|けっきょく|彼はついに鍵を見つけた。|
exceptionally|例外的に、並外れて|It was an *exceptionally* cold winter.|れいがいてき,なみはず|それは並外れて寒い冬だった。|
excessively|過度に|The hotel was *excessively* expensive.|かど|そのホテルは料金が高すぎた。|
exclusively|もっぱら、独占的に|This room is *exclusively* for members.|どくせんてき|この部屋は会員専用だ。|
extravagantly|ぜいたくに|They spend money *extravagantly*.||彼らはぜいたくにお金を使う。|
fiercely|激しく、猛烈に|The fire burned *fiercely*.|はげ,もうれつ|火は激しく燃えた。|
fortunately|幸運にも|*Fortunately*, no one was hurt.|こううん|幸運にも、だれもけがをしなかった。|
genetically|遺伝(子)的に|The two plants are *genetically* similar.|いでん,こ,てき|その二つの植物は遺伝的に似ている。|
illegally|違法に|The car was *illegally* parked.|いほう|その車は違法に駐車されていた。|
immediately|直ちに|Call me *immediately* if there is a problem.|ただ|問題があればすぐに電話してください。|
immensely|非常に、とても|I enjoyed the book *immensely*.|ひじょう|私はその本を大いに楽しんだ。|
impressively|印象的に、見事に|She played the piano *impressively*.|いんしょうてき,みごと|彼女は見事にピアノを弾いた。|
incessantly|ひっきりなしに|The dog barked *incessantly*.||その犬はひっきりなしにほえた。|
inclusively|(すべてを)含めて|Read pages 10 to 15 *inclusively*.|ふく|10ページから15ページまでを、15ページも含めて読みなさい。|
incredibly|信じられないほど|The test was *incredibly* difficult.|しん|その試験は信じられないほど難しかった。|
indefinitely|無期限に|The game was postponed *indefinitely*.|むきげん|その試合は無期限に延期された。|
inevitably|必然的に、必ず|A war *inevitably* brings suffering.|ひつぜんてき,かなら|戦争は必ず苦しみをもたらす。|
inherently|本来、本質的に|Mountain climbing is *inherently* dangerous.|ほんらい,ほんしつてき|登山は本来、危険なものだ。|
intensively|集中的に|She studied *intensively* before the exam.|しゅうちゅうてき|彼女は試験の前に集中的に勉強した。|
intentionally|意図的に、故意に|He *intentionally* left the door open.|いとてき,こい|彼はわざとドアを開けておいた。|
intermittently|断続的に|It rained *intermittently* all day.|だんぞくてき|一日中、断続的に雨が降った。|
invariably|いつも(変わらず)、常に|She *invariably* arrives early.|か,つね|彼女はいつも必ず早く着く。|
ironically|皮肉にも|*Ironically*, the swimming teacher is afraid of the sea.|ひにく|皮肉にも、その水泳の先生は海を怖がっている。|
likewise|同じように、同様に|He sat down, and I did *likewise*.|おな,どうよう|彼が座ったので、私も同じようにした。|
literally|文字どおりに|The word *literally* means "small house."|もじ|その単語は文字どおりには「小さな家」という意味だ。|
loyally|忠実に|She served the company *loyally* for thirty years.|ちゅうじつ|彼女は30年間、会社に忠実に勤めた。|
mainly|主に、大部分は|The visitors are *mainly* families.|おも,だいぶぶん|来場者は主に家族連れだ。|
minimally|最小限に|The storm affected us only *minimally*.|さいしょうげん|嵐の影響はごくわずかだった。|
mutually|互いに、相互に|They reached a *mutually* acceptable agreement.|たが,そうご|彼らは互いに受け入れられる合意に達した。|
narrowly|かろうじて、綿密に|The car *narrowly* missed the boy.|めんみつ|その車はかろうじて男の子をよけた。|
nevertheless|それにもかかわらず|It was raining, but we went out *nevertheless*.||雨が降っていたが、それでも私たちは出かけた。|
nonetheless|それでもなお|The work was hard. *Nonetheless*, she enjoyed it.||仕事は大変だった。それでも彼女は楽しんだ。|
noticeably|目立って、著しく|The room was *noticeably* colder.|めだ,いちじる|その部屋は明らかに寒くなっていた。|
objectively|客観的に|Try to look at the problem *objectively*.|きゃっかんてき|問題を客観的に見るようにしなさい。|
overly|過度に、あまりに|Don't be *overly* worried.|かど|心配しすぎないで。|
partially|部分的に|The road was *partially* closed.|ぶぶんてき|その道路は部分的に閉鎖されていた。|
permanently|永久に|The shop has closed *permanently*.|えいきゅう|その店は永久に閉店した。|
potentially|潜在的に、もしかすると|This is a *potentially* dangerous situation.|せんざいてき|これは危険になりうる状況だ。|
precisely|正確に、まさに|The train leaves at *precisely* nine o'clock.|せいかく|その列車はちょうど9時に出発する。|
primarily|主として、第一に|The book is *primarily* for children.|しゅ,だいいち|その本は主に子供向けだ。|
profoundly|深く、大いに|His words *profoundly* moved us.|ふか,おお|彼の言葉は私たちを深く感動させた。|
promptly|即座に、時間どおりに|She answered my letter *promptly*.|そくざ,じかん|彼女は私の手紙にすぐに返事をくれた。|
relatively|比較的、相対的に|The house is *relatively* new.|ひかくてき,そうたいてき|その家は比較的新しい。|
reliably|確実に、信頼できる筋から|This old machine still works *reliably*.|かくじつ,しんらい,すじ|この古い機械は今でも確実に動く。|
remarkably|著しく、驚くほど|He is *remarkably* strong for his age.|いちじる,おどろ|彼は年齢のわりに驚くほど力が強い。|
routinely|日常的に、決まって|The bags are *routinely* checked at the gate.|にちじょうてき,き|かばんは入り口で必ず検査される。|
similarly|同様に、類似して|The twins were *similarly* dressed.|どうよう,るいじ|その双子は同じような服装をしていた。|
simultaneously|同時に|The two bells rang *simultaneously*.|どうじ|その二つの鐘は同時に鳴った。|
sincerely|心から、誠実に|I *sincerely* hope you get well soon.|こころ,せいじつ|早くよくなることを心から願っています。|
solemnly|厳粛に、真剣に|He *solemnly* promised to tell the truth.|げんしゅく,しんけん|彼は真実を話すと厳粛に約束した。|
stoically|平然と、冷静に(耐えて)|She *stoically* accepted the bad news.|へいぜん,れいせい,た|彼女は悪い知らせを冷静に受け止めた。|
subsequently|その後、続いて|He was hurt and *subsequently* left the team.|ご,つづ|彼はけがをして、その後チームを離れた。|
substantially|大幅に、実質的に|Prices have risen *substantially*.|おおはば,じっしつてき|物価は大幅に上がった。|
sufficiently|十分に、足りるだけ|The soup is not *sufficiently* hot.|じゅうぶん,た|そのスープは十分に熱くない。|
swiftly|素早く、速やかに|The firefighters acted *swiftly*.|すばや,すみ|消防士たちは素早く行動した。|
technically|技術的に、厳密に言えば|*Technically*, a tomato is a fruit.|ぎじゅつてき,げんみつ,い|厳密に言えば、トマトは果物だ。|
temporarily|一時的に|The bridge is *temporarily* closed.|いちじてき|その橋は一時的に閉鎖されている。|
tentatively|仮に、試験的に|The meeting is *tentatively* set for Monday.|かり,しけんてき|会議は仮に月曜日に決まっている。|
tremendously|ものすごく、とてつもなく|The show was *tremendously* popular.||そのショーはものすごく人気があった。|
typically|典型的に、通常は|The trip *typically* takes three hours.|てんけいてき,つうじょう|その移動には通常3時間かかる。|
ultimately|最終的に、結局のところ|*Ultimately*, the decision is yours.|さいしゅうてき,けっきょく|最終的に決めるのはあなただ。|
unanimously|満場一致で|They *unanimously* agreed to the plan.|まんじょういっち|彼らは満場一致でその計画に賛成した。|
unavoidably|やむを得ず|The flight was *unavoidably* delayed.|え|その便はやむを得ず遅れた。|
unwittingly|知らず知らずのうちに、うっかり|I *unwittingly* gave him the wrong address.|し,し|私はうっかり彼に間違った住所を教えてしまった。|
virtually|ほとんど、事実上|The streets were *virtually* empty.|じじつじょう|通りにはほとんど人がいなかった。|`,
"熟語": `
act on|(助言など)に従って行動する|She *acted on* her doctor's advice.|じょげん,したが,こうどう|彼女は医師の助言に従って行動した。|かのじょ,いし,じょげん,したが,こうどう
act out|~を演じる、(感情)を行動に表す|The children *acted out* the story.|えん,かんじょう,こうどう,あらわ|子供たちはその物語を演じた。|こども,ものがたり,えん
act up|(機械などの)調子が悪くなる、(子供が)騒ぐ|My computer is *acting up* again.|きかい,ちょうし,わる,こども,さわ|私のコンピューターはまた調子が悪い。|わたし,ちょうし,わる
add up|(話などの)つじつまが合う|His story doesn't *add up*.|はなし,あ|彼の話はつじつまが合わない。|かれ,はなし,あ
add up to|合計で~になる|The bills *add up to* 500 dollars.|ごうけい|請求書は合計で500ドルになる。|せいきゅうしょ,ごうけい
adhere to|(規則など)を固く守る|All members must *adhere to* the rules.|きそく,かた,まも|会員は全員、規則を守らなければならない。|かいいん,ぜんいん,きそく,まも
air out|(部屋など)に風を通す|Open the windows and *air out* the room.|へや,かぜ,とお|窓を開けて部屋に風を通しなさい。|まど,あ,へや,かぜ,とお
answer for|~の責任を取る|He must *answer for* his crimes.|せきにん,と|彼は自分の犯した罪の責任を取らなければならない。|かれ,じぶん,おか,つみ,せきにん,と
as a result|その結果として|He overslept and, *as a result*, missed the train.|けっか|彼は寝坊し、その結果、電車に乗り遅れた。|かれ,ねぼう,けっか,でんしゃ,の,おく
attend to|~を処理する、~の世話をする|I have some urgent business to *attend to*.|しょり,せわ|私には片づけなければならない急ぎの用事がある。|わたし,かた,いそ,ようじ
back down|(主張などを)撤回する、引き下がる|Neither side was willing to *back down*.|しゅちょう,てっかい,ひ,さ|どちらの側も引き下がろうとしなかった。|がわ,ひ,さ
back off|後ろに下がる、手を引く|The dog *backed off* when I shouted.|うし,さ,て,ひ|私が大声を出すと、その犬は後ろに下がった。|わたし,おおごえ,だ,いぬ,うし,さ
back up|~を裏づける、(データ)の予備を作る|Can you *back up* your claim with facts?|うら,よび,つく|あなたの主張を事実で裏づけられますか。|しゅちょう,じじつ,うら
bank on|~を当てにする|Don't *bank on* getting a pay raise.|あ|昇給を当てにしてはいけない。|しょうきゅう,あ
be drawn into|~に引き込まれる|I don't want to *be drawn into* their argument.|ひ,こ|私は彼らの口論に巻き込まれたくない。|わたし,かれ,こうろん,ま,こ
be engaged in|~に従事している|They will *be engaged in* research for a year.|じゅうじ|彼らは1年間、研究に従事する予定だ。|かれ,ねんかん,けんきゅう,じゅうじ,よてい
be engaged to|~と婚約している|She is happy to *be engaged to* Tom.|こんやく|彼女はトムと婚約していて幸せだ。|かのじょ,こんやく,しあわ
bear with|~を我慢して待つ|Please *bear with* me for a moment.|がまん,ま|少しお待ちください。|すこ,ま
bet on|~に賭ける|He *bet on* the wrong horse.|か|彼は外れる馬に賭けてしまった。|かれ,はず,うま,か
blast off|(ロケットが)発射される|The rocket will *blast off* at noon.|はっしゃ|そのロケットは正午に発射される。|しょうご,はっしゃ
blow over|(嵐・騒ぎなどが)収まる|The scandal will soon *blow over*.|あらし,さわ,おさ|そのスキャンダルはじきに収まるだろう。|おさ
blow up|~を爆破する、かっとなる|The soldiers *blew up* the bridge.|ばくは|兵士たちはその橋を爆破した。|へいし,はし,ばくは
bottom out|底を打つ、底入れする|Experts say house prices have *bottomed out*.|そこ,う,そこい|専門家は、住宅価格は底を打ったと言っている。|せんもんか,じゅうたくかかく,そこ,う,い
bounce back|(失敗・病気などから)立ち直る|The team *bounced back* from its defeat.|しっぱい,びょうき,た,なお|そのチームは敗北から立ち直った。|はいぼく,た,なお
branch off|(道などが)分岐する|The path *branches off* to the left here.|みち,ぶんき|その小道はここで左に分かれる。|こみち,ひだり,わ
branch out|(新分野に)手を広げる|The company *branched out* into publishing.|しんぶんや,て,ひろ|その会社は出版業に手を広げた。|かいしゃ,しゅっぱんぎょう,て,ひろ
break away from|~から離脱する|The region tried to *break away from* the country.|りだつ|その地域は国から離脱しようとした。|ちいき,くに,りだつ
break down|故障する、(交渉などが)決裂する|Our car *broke down* on the highway.|こしょう,こうしょう,けつれつ|私たちの車は幹線道路で故障した。|わたし,くるま,かんせんどうろ,こしょう
break in|(建物に)押し入る、(靴など)を履き慣らす|Thieves *broke in* while we were away.|たてもの,お,い,くつ,は,な|私たちの留守中に泥棒が押し入った。|わたし,るすちゅう,どろぼう,お,い
break in on|(会話など)に割り込む|He *broke in on* our conversation.|かいわ,わ,こ|彼は私たちの会話に割り込んできた。|かれ,わたし,かいわ,わ,こ
break off|~を急にやめる、(関係)を断つ|The two countries *broke off* relations.|きゅう,かんけい,た|その2か国は国交を断った。|こく,こっこう,た
break out|(火事・戦争などが)急に起こる|A fire *broke out* in the kitchen.|かじ,せんそう,きゅう,お|台所で火事が起きた。|だいどころ,かじ,お
break up|(恋人などが)別れる、解散する|The band *broke up* last year.|こいびと,わか,かいさん|そのバンドは昨年解散した。|さくねんかいさん
bring off|(難しいこと)をやってのける|She managed to *bring off* a difficult deal.|むずか|彼女は難しい取引をなんとかやってのけた。|かのじょ,むずか,とりひき
bring on|(病気など)を引き起こす|Stress can *bring on* headaches.|びょうき,ひ,お|ストレスは頭痛を引き起こすことがある。|ずつう,ひ,お
bring out|(性質・才能など)を引き出す|The teacher *brings out* the best in her students.|せいしつ,さいのう,ひ,だ|その先生は生徒の一番よいところを引き出す。|せんせい,せいと,いちばん,ひ,だ
bring up|(話題)を持ち出す、(子供)を育てる|Don't *bring up* that subject again.|わだい,も,だ,こども,そだ|その話題を二度と持ち出さないで。|わだい,にど,も,だ
brush off|~をすげなくはねつける|He *brushed off* the reporter's questions.||彼は記者の質問をはねつけた。|かれ,きしゃ,しつもん
build up|~を徐々に増やす、築き上げる|He *built up* a large collection of stamps.|じょじょ,ふ,きず,あ|彼は切手をこつこつと集めて、大きなコレクションにした。|かれ,きって,あつ,おお
burn off|(カロリーなど)を燃焼させる|Running helps you *burn off* fat.|ねんしょう|走ることは脂肪を燃やすのに役立つ。|はし,しぼう,も,やくだ
burn out|燃え尽きる、疲れ切る|Take a break before you *burn out*.|も,つ,つか,き|燃え尽きる前に休みなさい。|も,つ,まえ,やす
buy out|(会社など)の株を買い占める|The firm was *bought out* by its rival.|かいしゃ,かぶ,か,し|その会社は競争相手に買収された。|かいしゃ,きょうそうあいて,ばいしゅう
buy up|~を買い占める|Developers are *buying up* land near the station.|か,し|開発業者が駅の近くの土地を買い占めている。|かいはつぎょうしゃ,えき,ちか,とち,か,し
call for|~を必要とする、要求する|This situation *calls for* quick action.|ひつよう,ようきゅう|この状況では素早い行動が必要だ。|じょうきょう,すばや,こうどう,ひつよう
call off|(予定など)を中止する|The match was *called off* because of rain.|よてい,ちゅうし|試合は雨のため中止になった。|しあい,あめ,ちゅうし
call on|(人)を訪問する、(人)に求める|We *called on* our old teacher yesterday.|ひと,ほうもん,ひと,もと|私たちは昨日、昔の先生を訪ねた。|わたし,きのう,むかし,せんせい,たず
carry away|~を夢中にさせる、我を忘れさせる|Don't get *carried away* by your success.|むちゅう,われ,わす|成功に浮かれて我を忘れてはいけない。|せいこう,う,われ,わす
carry out|~を実行する|The team *carried out* an experiment.|じっこう|そのチームは実験を行った。|じっけん,おこな
carry over|(次の時期まで)~を持ち越す|You can *carry over* five vacation days to next year.|つぎ,じき,も,こ|休暇は五日分まで来年に持ち越せる。|きゅうか,いつかぶん,らいねん,も,こ
carry through|(困難なこと)をやり遂げる|She was determined to *carry through* the reform.|こんなん,と|彼女はその改革をやり遂げると固く決めていた。|かのじょ,かいかく,と,かた,き
cast out|~を追い出す|He was *cast out* of the village.|お,だ|彼は村から追い出された。|かれ,むら,お,だ
catch on|流行する、理解する|The new game quickly *caught on* with children.|りゅうこう,りかい|その新しいゲームはすぐに子供たちの間ではやった。|あたら,こども,あいだ
catch up on|(仕事などの遅れ)を取り戻す|I need to *catch up on* my sleep.|しごと,おく,と,もど|私は睡眠不足を取り戻す必要がある。|わたし,すいみんふそく,と,もど,ひつよう
check off|(リストなど)に確認済みの印をつける|*Check off* each item as you finish it.|かくにんず,しるし|終わったら、項目ごとに印をつけなさい。|お,こうもく,しるし
check up on|~の様子を確かめる|She called to *check up on* her grandmother.|ようす,たし|彼女は祖母の様子を確かめるために電話した。|かのじょ,そぼ,ようす,たし,でんわ
chip in|(金などを)出し合う|We all *chipped in* to buy her a present.|きん,だ,あ|私たちはみんなでお金を出し合って、彼女にプレゼントを買った。|わたし,かね,だ,あ,かのじょ,か
clean out|~の中をきれいに片づける|I *cleaned out* the garage last weekend.|なか,かた|私は先週末、車庫をきれいに片づけた。|わたし,せんしゅうまつ,しゃこ,かた
clear out|(不要な物)を処分する、立ち去る|It is time to *clear out* these old clothes.|ふよう,もの,しょぶん,た,さ|この古い服を処分するときだ。|ふる,ふく,しょぶん
cling to|~にしがみつく|The child *clung to* her mother.||その子供は母親にしがみついた。|こども,ははおや
close in|(~を囲むように)迫ってくる|The police *closed in* on the thief.|かこ,せま|警察は泥棒に迫った。|けいさつ,どろぼう,せま
come along|(物事が)進展する、一緒に来る|How is your report *coming along*?|ものごと,しんてん,いっしょ,く|レポートの進み具合はどうですか。|すす,ぐあい
come before|~に優先する|My family *comes before* my job.|ゆうせん|私には仕事より家族のほうが大切だ。|わたし,しごと,かぞく,たいせつ
come by|(苦労して)~を手に入れる、立ち寄る|Good jobs are hard to *come by*.|くろう,て,い,た,よ|よい仕事はなかなか見つからない。|しごと,み
come down to|結局は~に行き着く|It all *comes down to* money.|けっきょく,い,つ|結局はすべてお金の問題だ。|けっきょく,かね,もんだい
come down with|(病気)にかかる|He *came down with* the flu.|びょうき|彼はインフルエンザにかかった。|かれ
come into|(財産)を相続する|She *came into* a fortune when her aunt died.|ざいさん,そうぞく|彼女はおばが亡くなったとき、大きな財産を相続した。|かのじょ,な,おお,ざいさん,そうぞく
come off|(計画などが)うまくいく、外れる|A button *came off* my coat.|けいかく,はず|私のコートのボタンが一つ取れた。|わたし,ひと,と
come out|(真相などが)明るみに出る、出版される|The truth finally *came out*.|しんそう,あか,で,しゅっぱん|ついに真相が明るみに出た。|しんそう,あか,で
come through|(困難など)を切り抜ける|She *came through* the operation well.|こんなん,き,ぬ|彼女は手術を無事に乗り切った。|かのじょ,しゅじゅつ,ぶじ,の,き
compensate for|~を埋め合わせる|Nothing can *compensate for* the loss of a child.|う,あ|子供を失った悲しみを埋め合わせられるものはない。|こども,うしな,かな,う,あ
consist of|~から成る|The committee *consists of* ten members.|な|その委員会は10人の委員で構成されている。|いいんかい,にん,いいん,こうせい
contend with|(問題など)に対処する、~と争う|Farmers have to *contend with* bad weather.|もんだい,たいしょ,あらそ|農家は悪天候と闘わなければならない。|のうか,あくてんこう,たたか
cope with|(困難など)にうまく対処する|She learned to *cope with* stress.|こんなん,たいしょ|彼女はストレスにうまく対処できるようになった。|かのじょ,たいしょ
cough up|(金など)をしぶしぶ出す|He had to *cough up* 100 dollars for the ticket.|きん,だ|彼はそのチケットに100ドルをしぶしぶ払わなければならなかった。|かれ,はら
count for|~の価値がある、~に重要である|Experience *counts for* a lot in this job.|かち,じゅうよう|この仕事では経験がとても重要だ。|しごと,けいけん,じゅうよう
count on|(人)を頼りにする|You can *count on* me to help you.|ひと,たよ|私が手伝うので、当てにしていいですよ。|わたし,てつだ,あ
cover for|~の代わりを務める|Can you *cover for* me while I am at lunch?|か,つと|私が昼食に行っている間、代わりをしてくれますか。|わたし,ちゅうしょく,い,あいだ,か
cover up|~を隠蔽する、覆い隠す|They tried to *cover up* the scandal.|いんぺい,おお,かく|彼らはそのスキャンダルをもみ消そうとした。|かれ,け
crack up|(突然)大笑いする、参ってしまう|We all *cracked up* at his joke.|とつぜん,おおわら,まい|私たちはみんな彼の冗談に大笑いした。|わたし,かれ,じょうだん,おおわら
cross out|(文字など)を線を引いて消す|He *crossed out* the wrong answer.|もじ,せん,ひ,け|彼は間違った答えを線で消した。|かれ,まちが,こた,せん,け
cry out|大声を上げる|She *cried out* in pain.|おおごえ,あ|彼女は痛くて大声を上げた。|かのじょ,いた,おおごえ,あ
cut back on|(出費など)を切り詰める|We need to *cut back on* our spending.|しゅっぴ,き,つ|私たちは支出を切り詰める必要がある。|わたし,ししゅつ,き,つ,ひつよう
cut in|(会話・列に)割り込む|Don't *cut in* while I am talking.|かいわ,れつ,わ,こ|私が話しているときに割り込まないで。|わたし,はな,わ,こ
deal in|(商品)を売買する|The shop *deals in* antique furniture.|しょうひん,ばいばい|その店は骨とう家具を売買している。|みせ,こっ,かぐ,ばいばい
deal out|~を分配する、(罰など)を与える|He *dealt out* seven cards to each player.|ぶんぱい,ばつ,あた|彼はそれぞれの人にカードを7枚ずつ配った。|かれ,ひと,まい,くば
deal with|~に対処する、~を扱う|The new law *deals with* water pollution.|たいしょ,あつか|その新しい法律は水質汚染を扱っている。|あたら,ほうりつ,すいしつおせん,あつか
derive from|~に由来する|Many English words *derive from* Latin.|ゆらい|多くの英単語はラテン語に由来する。|おお,えいたんご,ご,ゆらい
die down|(風・興奮などが)静まる、弱まる|The wind finally *died down* at night.|かぜ,こうふん,しず,よわ|夜になってようやく風が静まった。|よる,かぜ,しず
dish out|(料理)を皿に取り分ける、気前よく与える|She *dished out* the soup.|りょうり,さら,と,わ,きまえ,あた|彼女はスープを取り分けた。|かのじょ,と,わ
dispose of|~を処分する|It is hard to *dispose of* nuclear waste.|しょぶん|核廃棄物を処分するのは難しい。|かくはいきぶつ,しょぶん,むずか
do away with|~を廃止する|The school *did away with* its uniforms.|はいし|その学校は制服を廃止した。|がっこう,せいふく,はいし
doze off|(うっかり)居眠りする|I *dozed off* during the lecture.|いねむ|私は講義中にうとうとしてしまった。|わたし,こうぎちゅう
drag on|(だらだらと)長引く|The meeting *dragged on* for hours.|ながび|会議はだらだらと何時間も続いた。|かいぎ,なんじかん,つづ
drag out|(必要以上に)~を長引かせる|Let's not *drag out* this discussion.|ひつよういじょう,ながび|この話し合いを長引かせるのはやめよう。|はな,あ,ながび
draw on|(経験・知識など)を活用する|The writer *drew on* her own childhood.|けいけん,ちしき,かつよう|その作家は自分の子供時代の経験を生かした。|さっか,じぶん,こどもじだい,けいけん,い
draw up|(文書など)を作成する|The lawyer *drew up* a contract.|ぶんしょ,さくせい|弁護士は契約書を作成した。|べんごし,けいやくしょ,さくせい
dream up|(奇抜なこと)を思いつく|Who *dreamed up* this crazy idea?|きばつ,おも|こんなとんでもない考えを思いついたのは誰ですか。|かんが,おも,だれ
drive away|~を追い払う、車で走り去る|High prices *drove away* many customers.|お,はら,くるま,はし,さ|値段が高いせいで、多くの客が離れていった。|ねだん,たか,おお,きゃく,はな
drive off|(敵など)を撃退する、車で走り去る|They *drove off* the attackers.|てき,げきたい,くるま,はし,さ|彼らは襲ってきた者たちを撃退した。|かれ,おそ,もの,げきたい
drive out|~を追い出す、駆逐する|Large stores *drove out* the small shops.|お,だ,くちく|大型店が小さな店を追い出した。|おおがたてん,ちい,みせ,お,だ
drive up|(価格など)をつり上げる|The shortage *drove up* oil prices.|かかく,あ|不足のために石油の価格が上がった。|ふそく,せきゆ,かかく,あ
dry up|干上がる、(資金などが)尽きる|The river *dried up* during the summer.|ひあ,しきん,つ|その川は夏の間に干上がった。|かわ,なつ,あいだ,ひあ
ease into|(仕事などに)徐々に慣れる|He slowly *eased into* his new job.|しごと,じょじょ,な|彼は新しい仕事に少しずつ慣れていった。|かれ,あたら,しごと,すこ,な
eat up|~を食べ尽くす、使い果たす|The repairs *ate up* all our savings.|た,つ,つか,は|修理に貯金をすべて使ってしまった。|しゅうり,ちょきん,つか
endear A to B|AをBに慕わせる|His kindness will *endear* him *to* everyone.|した|彼は優しいので、みんなに好かれるだろう。|かれ,やさ,す
face off|対決する|The two teams will *face off* on Sunday.|たいけつ|その2チームは日曜日に対決する。|にちようび,たいけつ
fall apart|ばらばらになる、崩壊する|The old book *fell apart* in my hands.|ほうかい|その古い本は私の手の中でばらばらになった。|ふる,ほん,わたし,て,なか
fall away|(徐々に)減少する、はがれ落ちる|Support for the party has *fallen away*.|じょじょ,げんしょう,お|その政党への支持は減ってきた。|せいとう,しじ,へ
fall back on|(最後の手段として)~に頼る|He had no savings to *fall back on*.|さいご,しゅだん,たよ|彼にはいざというときに頼れる貯金がなかった。|かれ,たよ,ちょきん
fall down|倒れる、転ぶ|The old tree *fell down* in the storm.|たお,ころ|その古い木は嵐で倒れた。|ふる,き,あらし,たお
fall for|~にだまされる、~にほれ込む|I can't believe you *fell for* that trick.|こ|あなたがあんな手口にだまされたなんて信じられない。|てぐち,しん
fall off|(数量などが)減る、(~から)落ちる|Sales *fell off* sharply in winter.|すうりょう,へ,お|冬に売り上げが急に落ちた。|ふゆ,う,あ,きゅう,お
fall on|(日付が)~に当たる、(責任などが)~にかかる|My birthday *falls on* a Sunday this year.|ひづけ,あ,せきにん|今年の私の誕生日は日曜日に当たる。|ことし,わたし,たんじょうび,にちようび,あ
fall through|(計画などが)失敗に終わる|Our travel plans *fell through* at the last minute.|けいかく,しっぱい,お|私たちの旅行の計画は直前になってだめになった。|わたし,りょこう,けいかく,ちょくぜん
fall under|(分類・影響など)に入る|Whales *fall under* the category of mammals.|ぶんるい,えいきょう,はい|クジラは哺乳類に分類される。|ほにゅうるい,ぶんるい
feed off|~を利用して勢いづく、~をえさにする|The actors *feed off* the energy of the crowd.|りよう,いきお|役者たちは観客の熱気から力をもらう。|やくしゃ,かんきゃく,ねっき,ちから
feed on|(動物が)~を常食とする|Owls *feed on* mice and small birds.|どうぶつ,じょうしょく|フクロウはネズミや小鳥を食べて生きている。|ことり,た,い
feel for|~に同情する|I really *feel for* the families of the victims.|どうじょう|被害者の家族には本当に同情します。|ひがいしゃ,かぞく,ほんとう,どうじょう
feel out|(意向など)を探る|She *felt out* her boss about a pay raise.|いこう,さぐ|彼女は昇給について上司の考えを探った。|かのじょ,しょうきゅう,じょうし,かんが,さぐ
figure on|~を見込む、予定に入れる|We *figured on* about 50 guests.|みこ,よてい,い|私たちは50人くらいの客を見込んでいた。|わたし,にん,きゃく,みこ
fill in|(書類など)に記入する|Please *fill in* this form.|しょるい,きにゅう|この用紙に記入してください。|ようし,きにゅう
fill in for|(人)の代理を務める|Ms. Lee will *fill in for* our teacher today.|ひと,だいり,つと|今日はリー先生が私たちの先生の代わりをします。|きょう,せんせい,わたし,せんせい,か
fire up|(人)を熱くさせる、(機械など)を始動させる|The coach's speech *fired up* the players.|ひと,あつ,きかい,しどう|監督の話は選手たちを奮い立たせた。|かんとく,はなし,せんしゅ,ふる,た
fix up|(家など)を修理する、手入れする|They *fixed up* an old house by the sea.|いえ,しゅうり,てい|彼らは海辺の古い家を修理した。|かれ,うみべ,ふる,いえ,しゅうり
flag down|(手を振って)~を止める|He *flagged down* a taxi.|て,ふ,と|彼は手を振ってタクシーを止めた。|かれ,て,ふ,と
follow up|(追加で)~を調べる、さらに行う|The police *followed up* every report.|ついか,しら,おこな|警察はすべての報告を詳しく調べた。|けいさつ,ほうこく,くわ,しら
force down|(食べ物など)を無理に飲み込む|He *forced down* the bitter medicine.|た,もの,むり,の,こ|彼は苦い薬を無理に飲み込んだ。|かれ,にが,くすり,むり,の,こ
free up|(時間・場所など)を空ける|Deleting old files will *free up* space.|じかん,ばしょ,あ|古いファイルを消せば空きができる。|ふる,け,あ
gear up|(~に備えて)準備を整える|Shops are *gearing up* for the holiday season.|そな,じゅんび,ととの|お店は休暇シーズンに向けて準備を進めている。|みせ,きゅうか,む,じゅんび,すす
get around|動き回る、(問題など)をうまく避ける|It is easy to *get around* the city by bus.|うご,まわ,もんだい,さ|その都市はバスで簡単に動き回れる。|とし,かんたん,うご,まわ
get at|~を言おうとする、~に手が届く|What are you trying to *get at*?|い,て,とど|何が言いたいのですか。|なに,い
get away with|(悪いこと)をして罰を逃れる|He *got away with* cheating on the test.|わる,ばつ,のが|彼はテストでカンニングをしたのに、罰を受けずに済んだ。|かれ,ばつ,う,す
get by|どうにか暮らしていく|She *gets by* on a small salary.|く|彼女は少ない給料でどうにか暮らしている。|かのじょ,すく,きゅうりょう,く
get divorced|離婚する|Her parents *got divorced* when she was ten.|りこん|彼女が10歳のとき、両親が離婚した。|かのじょ,さい,りょうしん,りこん
get down to|~に本腰を入れて取りかかる|Let's *get down to* business.|ほんごし,い,と|さあ、本題に入ろう。|ほんだい,はい
get in on|(計画など)に加わる|Everyone wanted to *get in on* the deal.|けいかく,くわ|みんながその取引に加わりたがった。|とりひき,くわ
get into|~に熱中する、(状態)に陥る|He *got into* trouble at school.|ねっちゅう,じょうたい,おちい|彼は学校で問題を起こした。|かれ,がっこう,もんだい,お
get on with|~を続ける、~と仲よくやる|Please *get on with* your work.|つづ,なか|どうぞ仕事を続けてください。|しごと,つづ
get rid of|~を取り除く、捨てる|I want to *get rid of* this old sofa.|と,のぞ,す|この古いソファを処分したい。|ふる,しょぶん
get soaking wet|びしょぬれになる|You will *get soaking wet* without an umbrella.||傘がないとびしょぬれになるよ。|かさ
give away|(秘密など)を漏らす、~をただで与える|Don't *give away* the ending of the movie.|ひみつ,も,あた|映画の結末をばらさないで。|えいが,けつまつ
give in|(要求などに)屈する|He finally *gave in* to their demands.|ようきゅう,くっ|彼はついに彼らの要求に屈した。|かれ,かれ,ようきゅう,くっ
give off|(におい・光など)を発する|The flowers *give off* a sweet smell.|ひかり,はっ|その花は甘い香りを放つ。|はな,あま,かお,はな
give out|~を配る、(力などが)尽きる|Volunteers *gave out* free water.|くば,ちから,つ|ボランティアの人たちが無料で水を配った。|ひと,むりょう,みず,くば
give over|(場所・時間など)を充てる、引き渡す|The room was *given over* to the children.|ばしょ,じかん,あ,ひ,わた|その部屋は子供たちのために使われた。|へや,こども,つか
give up|~をあきらめる、やめる|She never *gave up* her dream.||彼女は決して夢をあきらめなかった。|かのじょ,けっ,ゆめ
go along with|(考えなど)に賛成する|I can't *go along with* your plan.|かんが,さんせい|あなたの計画には賛成できない。|けいかく,さんせい
go astray|道を踏み外す、行方不明になる|Some letters *went astray* in the mail.|みち,ふ,はず,ゆくえふめい|郵送中に行方不明になった手紙もあった。|ゆうそうちゅう,ゆくえふめい,てがみ
go at|~に襲いかかる、懸命に取り組む|The two boys *went at* each other.|おそ,けんめい,と,く|その二人の少年はお互いにつかみかかった。|ふたり,しょうねん,たが
go back on|(約束など)を破る|He *went back on* his promise.|やくそく,やぶ|彼は約束を破った。|かれ,やくそく,やぶ
go by|(時が)過ぎる|Ten years *went by* before they met again.|とき,す|彼らが再会するまでに10年が過ぎた。|かれ,さいかい,ねん,す
go for|~を得ようとする、~が好きである|She decided to *go for* the gold medal.|え,す|彼女は金メダルを目指すことにした。|かのじょ,きん,めざ
go over|~を念入りに調べる、復習する|Let's *go over* the figures again.|ねんい,しら,ふくしゅう|もう一度数字を確認しよう。|いちどすうじ,かくにん
go through|(苦しみなど)を経験する|She *went through* a hard time after the accident.|くる,けいけん|彼女はその事故の後、つらい時期を経験した。|かのじょ,じこ,あと,じき,けいけん
go through with|(決めたこと)を最後までやり通す|He could not *go through with* the wedding.|き,さいご,とお|彼は最後まで結婚の話を進めることができなかった。|かれ,さいご,けっこん,はなし,すす
go under|倒産する、沈む|Many small firms *went under* last year.|とうさん,しず|昨年、多くの小さな会社が倒産した。|さくねん,おお,ちい,かいしゃ,とうさん
grow into|成長して~になる|The village *grew into* a large city.|せいちょう|その村は大都市に成長した。|むら,だいとし,せいちょう
grow on|(人)にだんだん気に入られる|This song is beginning to *grow on* me.|ひと,き,い|この歌がだんだん好きになってきた。|うた,す
grow out of|成長して(習慣・服など)から卒業する|He *grew out of* his fear of dogs.|せいちょう,しゅうかん,ふく,そつぎょう|彼は成長して犬を怖がらなくなった。|かれ,せいちょう,いぬ,こわ
hammer out|(合意など)を苦労してまとめる|They finally *hammered out* an agreement.|ごうい,くろう|彼らは苦労の末、ついに合意をまとめた。|かれ,くろう,すえ,ごうい
hand in|~を提出する|*Hand in* your homework by Friday.|ていしゅつ|金曜日までに宿題を提出しなさい。|きんようび,しゅくだい,ていしゅつ
hand off|(責任・物など)を手渡す、引き継ぐ|She *handed off* the project to a colleague.|せきにん,もの,てわた,ひ,つ|彼女はそのプロジェクトを同僚に引き継いだ。|かのじょ,どうりょう,ひ,つ
hang around|ぶらぶらして過ごす|Teenagers often *hang around* the station.|す|10代の若者がよく駅の辺りをぶらついている。|だい,わかもの,えき,あた
hang on|~次第である、しっかりつかまる|Everything *hangs on* the result of the election.|しだい|すべては選挙の結果次第だ。|せんきょ,けっかしだい
hang onto|~を手放さずにいる|You should *hang onto* these old photos.|てばな|この古い写真は手放さずに持っておくべきだ。|ふる,しゃしん,てばな,も
happen on|~を偶然見つける|I *happened on* a lovely little café.|ぐうぜんみ|私は偶然、すてきな小さいカフェを見つけた。|わたし,ぐうぜん,ちい,み
happen upon|(堅い表現で)~に偶然出会う|They *happened upon* an ancient temple.|かた,ひょうげん,ぐうぜんであ|彼らは偶然、古代の寺院に出くわした。|かれ,ぐうぜん,こだい,じいん,で
head off|~を阻止する、出発する|The talks *headed off* a strike.|そし,しゅっぱつ|その話し合いはストライキを防いだ。|はな,あ,ふせ
head off to|~へ向かって出発する|The kids *headed off to* school.|む,しゅっぱつ|子供たちは学校へ出かけていった。|こども,がっこう,で
head out|出かける、出発する|We *head out* early tomorrow morning.|で,しゅっぱつ|私たちは明日の早朝に出発する。|わたし,あした,そうちょう,しゅっぱつ
hold back|(感情など)を抑える、ためらう|She could not *hold back* her tears.|かんじょう,おさ|彼女は涙をこらえることができなかった。|かのじょ,なみだ
hold down|(仕事)を続ける、(価格など)を抑える|He has never *held down* a job for long.|しごと,つづ,かかく,おさ|彼は一つの仕事を長く続けたことがない。|かれ,ひと,しごと,なが,つづ
hold off|~を先に延ばす、遅らせる|Let's *hold off* making a decision until Monday.|さき,の,おく|決めるのは月曜日まで待とう。|き,げつようび,ま
hold out|持ちこたえる、(手など)を差し出す|The town *held out* against the enemy for a month.|も,て,さ,だ|その町は1か月間、敵に持ちこたえた。|まち,げつかん,てき,も
hold over|(会議など)を延期する、続演する|The show was *held over* for another week.|かいぎ,えんき,ぞくえん|そのショーは1週間、続演された。|しゅうかん,ぞくえん
hold up|~を遅らせる、(銀行など)に強盗に入る|Traffic was *held up* by an accident.|おく,ぎんこう,ごうとう,はい|事故で車の流れが滞った。|じこ,くるま,なが,とどこお
in acknowledgment of|~を認めて、~に感謝して|He got a medal *in acknowledgment of* his service.|みと,かんしゃ|彼は功績をたたえられて勲章をもらった。|かれ,こうせき,くんしょう
in bulk|大量に、まとめて|It is cheaper to buy rice *in bulk*.|たいりょう|お米はまとめて買ったほうが安い。|こめ,か,やす
jump at|(機会など)に飛びつく|She *jumped at* the chance to study abroad.|きかい,と|彼女は留学の機会に飛びついた。|かのじょ,りゅうがく,きかい,と
keep up|(努力など)を維持する、続ける|*Keep up* the good work.|どりょく,いじ,つづ|その調子で頑張ってください。|ちょうし,がんば
keep up with|~に遅れずについていく|It is hard to *keep up with* new technology.|おく|新しい技術についていくのは大変だ。|あたら,ぎじゅつ,たいへん
kick around|(案など)をあれこれ検討する|We *kicked around* some ideas for the party.|あん,けんとう|私たちはパーティーの案をあれこれ話し合った。|わたし,あん,はな,あ
kick back|くつろぐ、のんびりする|I just want to *kick back* and watch TV.||私はただくつろいでテレビを見たい。|わたし,み
kick in|(薬などが)効き始める|The painkiller took an hour to *kick in*.|くすり,き,はじ|その痛み止めは効き始めるまでに1時間かかった。|いた,ど,き,はじ,じかん
kick off|~を開始する、始まる|The festival *kicked off* with a parade.|かいし,はじ|その祭りはパレードで始まった。|まつ,はじ
knock down|~を殴り倒す、取り壊す|The boxer *knocked down* his opponent.|なぐ,たお,と,こわ|そのボクサーは相手を殴り倒した。|あいて,なぐ,たお
laugh at|~を笑う、あざ笑う|Don't *laugh at* other people's mistakes.|わら,わら|他人の失敗を笑ってはいけない。|たにん,しっぱい,わら
lay down|(規則など)を定める|The school *laid down* strict rules about phones.|きそく,さだ|学校は電話について厳しい規則を定めた。|がっこう,でんわ,きび,きそく,さだ
lay into|(言葉や力で)~を激しく攻撃する|The coach *laid into* the team after the game.|ことば,ちから,はげ,こうげき|監督は試合の後、チームを激しく叱った。|かんとく,しあい,あと,はげ,しか
lay off|(一時的に)~を解雇する|The factory *laid off* 200 workers.|いちじてき,かいこ|その工場は200人の労働者を解雇した。|こうじょう,にん,ろうどうしゃ,かいこ
leave off|(途中で)やめる、中断する|Let's start from where we *left off*.|とちゅう,ちゅうだん|前回やめたところから始めましょう。|ぜんかい,はじ
leave out|~を除外する、抜かす|You *left out* an important detail.|じょがい,ぬ|あなたは大事な点を抜かしている。|だいじ,てん,ぬ
let down|(人)を失望させる|I promise I won't *let* you *down*.|ひと,しつぼう|あなたをがっかりさせないと約束します。|やくそく
let off|(人)を(軽い罰で)許す|The police *let* him *off* with a warning.|ひと,かる,ばつ,ゆる|警察は警告だけで彼を見逃した。|けいさつ,けいこく,かれ,みのが
let out|(声など)を出す、~を外に出す|She *let out* a scream.|こえ,だ,そと,だ|彼女は悲鳴を上げた。|かのじょ,ひめい,あ
let up|(雨などが)弱まる、やむ|The rain showed no sign of *letting up*.|あめ,よわ|雨は弱まる気配がなかった。|あめ,よわ,けはい
level off|(上昇などの後)横ばいになる|Prices rose sharply and then *leveled off*.|じょうしょう,あと,よこ|価格は急に上がり、その後は横ばいになった。|かかく,きゅう,あ,ご,よこ
lift off|(ロケットなどが)離陸する|The spacecraft *lifted off* on schedule.|りりく|その宇宙船は予定どおりに打ち上げられた。|うちゅうせん,よてい,う,あ
live down|(失敗など)を人に忘れてもらう|He will never *live down* that mistake.|しっぱい,ひと,わす|彼のあの失敗は、いつまでも忘れてもらえないだろう。|かれ,しっぱい,わす
live on|(ある金額・食べ物)で生活する|They *live on* his small pension.|きんがく,た,もの,せいかつ|彼らは彼のわずかな年金で暮らしている。|かれ,かれ,ねんきん,く
live up to|(期待など)に応える|The movie did not *live up to* my expectations.|きたい,こた|その映画は期待外れだった。|えいが,きたいはず
lock A in B|AをBに閉じ込める|Be careful not to *lock* your keys *in* the car.|と,こ|車の中に鍵を閉じ込めないように気をつけて。|くるま,なか,かぎ,と,こ,き
look down on|~を見下す|He *looks down on* people without a degree.|みくだ|彼は学位のない人を見下している。|かれ,がくい,ひと,みくだ
look out for|~に気をつける、注意して探す|*Look out for* cars when you cross the street.|き,ちゅうい,さが|道を渡るときは車に気をつけなさい。|みち,わた,くるま,き
look over|~にざっと目を通す|Could you *look over* my report?|め,とお|私の報告書に目を通していただけますか。|わたし,ほうこくしょ,め,とお
look up to|~を尊敬する|Many children *look up to* athletes.|そんけい|多くの子供がスポーツ選手に憧れている。|おお,こども,せんしゅ,あこが
lose control|制御できなくなる、自制心を失う|The driver *lost control* of the car.|せいぎょ,じせいしん,うしな|運転手は車を制御できなくなった。|うんてんしゅ,くるま,せいぎょ
make a mockery of|~を台無しにする、笑いものにする|The false evidence *made a mockery of* the trial.|だいな,わら|偽の証拠がその裁判を台無しにした。|にせ,しょうこ,さいばん,だいな
make away with|~を持ち逃げする|The thief *made away with* her purse.|も,に|泥棒は彼女のハンドバッグを持ち去った。|どろぼう,かのじょ,も,さ
make do with|(代用品など)で間に合わせる|We had to *make do with* cold sandwiches.|だいようひん,ま,あ|私たちは冷たいサンドイッチで我慢しなければならなかった。|わたし,つめ,がまん
make off with|~を盗んで逃げる|Robbers *made off with* the jewels.|ぬす,に|強盗たちは宝石を盗んで逃げた。|ごうとう,ほうせき,ぬす,に
make out|~を(何とか)見分ける、理解する|I could not *make out* the sign in the dark.|なん,みわ,りかい|暗くて標識がよく見えなかった。|くら,ひょうしき,み
make over|~を作り変える、改装する|They *made over* the basement into an office.|つく,か,かいそう|彼らは地下室を事務所に改装した。|かれ,ちかしつ,じむしょ,かいそう
make up|(話など)をでっち上げる、仲直りする|He *made up* an excuse for being late.|はなし,あ,なかなお|彼は遅刻の言い訳をでっち上げた。|かれ,ちこく,い,わけ,あ
make up for|(損失・遅れなど)を取り戻す|We drove fast to *make up for* lost time.|そんしつ,おく,と,もど|私たちは遅れを取り戻すために車を飛ばした。|わたし,おく,と,もど,くるま,と
map out|(計画など)を綿密に立てる|She *mapped out* her future career.|けいかく,めんみつ,た|彼女は将来の職業について綿密な計画を立てた。|かのじょ,しょうらい,しょくぎょう,めんみつ,けいかく,た
mark down|~を値下げする|All winter coats were *marked down*.|ねさ|冬物のコートはすべて値下げされた。|ふゆもの,ねさ
mark out|(線などで)~を区画する|They *marked out* a tennis court.|せん,くかく|彼らは線を引いてテニスコートを作った。|かれ,せん,ひ,つく
mark up|~を値上げする|The store *marks up* its goods by 30 percent.|ねあ|その店は商品に30パーセント上乗せして売っている。|みせ,しょうひん,うわの,う
measure up to|(基準・期待など)に達する|The hotel did not *measure up to* our standards.|きじゅん,きたい,たっ|そのホテルは私たちの求める水準に達していなかった。|わたし,もと,すいじゅん,たっ
meet with|(反対・事故など)に遭う、~と会談する|The plan *met with* strong opposition.|はんたい,じこ,あ,かいだん|その計画は強い反対に遭った。|けいかく,つよ,はんたい,あ
mess with|~にちょっかいを出す、いじる|Don't *mess with* my computer.|だ|私のコンピューターをいじらないで。|わたし
miss out|好機を逃す|Come with us, or you will *miss out* on the fun.|こうき,のが|一緒に来ないと、楽しいことを逃しますよ。|いっしょ,こ,たの,のが
narrow down|(範囲・候補など)を絞り込む|We *narrowed down* the list to three names.|はんい,こうほ,しぼ,こ|私たちは候補を3人に絞り込んだ。|わたし,こうほ,にん,しぼ,こ
nod off|(座ったまま)うとうとする|Grandpa *nodded off* in front of the TV.|すわ|おじいちゃんはテレビの前でうとうとした。|まえ
on purpose|わざと、故意に|He broke the window *on purpose*.|こい|彼はわざと窓を割った。|かれ,まど,わ
opt for|~を選ぶ|Most students *opted for* the online course.|えら|ほとんどの学生がオンラインの講座を選んだ。|がくせい,こうざ,えら
out of date|時代遅れで、期限切れで|This map is *out of date*.|じだいおく,きげんぎ|この地図は古くなっている。|ちず,ふる
pack up|荷造りする、荷物をまとめる|We *packed up* and left the hotel.|にづく,にもつ|私たちは荷物をまとめてホテルを出た。|わたし,にもつ,で
pass as|(別のもの)として通用する|She is 30 but could *pass as* a teenager.|べつ,つうよう|彼女は30歳だが、10代でも通用するだろう。|かのじょ,さい,だい,つうよう
pass down|(次の世代に)~を伝える|The story was *passed down* from mother to daughter.|つぎ,せだい,つた|その話は母から娘へと語り継がれた。|はなし,はは,むすめ,かた,つ
pass for|(本物でないのに)~で通る|His French is good enough to *pass for* a native speaker's.|ほんもの,とお|彼のフランス語は、母語話者だと思われるほど上手だ。|かれ,ご,ぼごわしゃ,おも,じょうず
pass off|(偽物など)を(本物だと)偽る|He *passed off* the copy as an original.|にせもの,ほんもの,いつわ|彼はその複製を本物だと偽った。|かれ,ふくせい,ほんもの,いつわ
pass on|(情報・物など)を次の人に回す|Please *pass on* this message to Ken.|じょうほう,もの,つぎ,ひと,まわ|この伝言をケンに伝えてください。|でんごん,つた
pass out|意識を失う、~を配布する|He *passed out* from the heat.|いしき,うしな,はいふ|彼は暑さで気を失った。|かれ,あつ,き,うしな
pass over|(昇進などで人)を候補から外す|She was *passed over* for promotion.|しょうしん,ひと,こうほ,はず|彼女は昇進の候補から外された。|かのじょ,しょうしん,こうほ,はず
pass up|(機会など)を見送る、逃す|It was too good an offer to *pass up*.|きかい,みおく,のが|それは見送るには惜しい申し出だった。|みおく,お,もう,で
pay heed to|~に注意を払う|He *paid* no *heed to* the warning.|ちゅうい,はら|彼はその警告に注意を払わなかった。|かれ,けいこく,ちゅうい,はら
pay off|(借金)を完済する、(努力が)報われる|All her hard work *paid off*.|しゃっきん,かんさい,どりょく,むく|彼女の努力がすべて報われた。|かのじょ,どりょく,むく
phase out|~を段階的に廃止する|The company will *phase out* the old model.|だんかいてき,はいし|その会社は旧型を段階的に廃止する予定だ。|かいしゃ,きゅうがた,だんかいてき,はいし,よてい
pick over|(品物など)を念入りに調べて選ぶ|Shoppers *picked over* the sale items.|しなもの,ねんい,しら,えら|買い物客は特売品を念入りに選んだ。|か,ものきゃく,とくばいひん,ねんい,えら
pick through|(山積みの物など)の中をくまなく探す|They *picked through* the ruins for food.|やまづ,もの,なか,さが|彼らは食べ物を求めて廃墟の中を探し回った。|かれ,た,もの,もと,はいきょ,なか,さが,まわ
pile in|(人が)どっと乗り込む|He opened the car door and we all *piled in*.|ひと,の,こ|彼が車のドアを開けると、私たちはみんなどっと乗り込んだ。|かれ,くるま,あ,わたし,の,こ
pile up|積み重なる、たまる|Work *piled up* while I was sick.|つ,かさ|私が病気の間に仕事がたまった。|わたし,びょうき,あいだ,しごと
pin down|(事実など)を突き止める、はっきりさせる|It is hard to *pin down* the cause of the problem.|じじつ,つ,と|その問題の原因を突き止めるのは難しい。|もんだい,げんいん,つ,と,むずか
pitch in|協力する、手伝う|Everyone *pitched in* to clean the park.|きょうりょく,てつだ|みんなが協力して公園を掃除した。|きょうりょく,こうえん,そうじ
play down|~を軽く扱う、重要でないように見せる|The government *played down* the danger.|かる,あつか,じゅうよう,み|政府はその危険を大したことがないように見せた。|せいふ,きけん,たい,み
play out|(事態が)展開する|Let's wait and see how things *play out*.|じたい,てんかい|事態がどう進むか、様子を見よう。|じたい,すす,ようす,み
play up|~を強調する、大げさに言う|The ad *plays up* the car's safety features.|きょうちょう,おお,い|その広告は車の安全性を強調している。|こうこく,くるま,あんぜんせい,きょうちょう
point to|~を指摘する、示す|All the evidence *points to* his guilt.|してき,しめ|すべての証拠が彼の有罪を示している。|しょうこ,かれ,ゆうざい,しめ
press for|~を強く要求する|Workers *pressed for* higher wages.|つよ,ようきゅう|労働者たちは賃上げを強く要求した。|ろうどうしゃ,ちんあ,つよ,ようきゅう
prey on|~をえじきにする、食い物にする|Some criminals *prey on* the elderly.|く,もの|高齢者を食い物にする犯罪者もいる。|こうれいしゃ,く,もの,はんざいしゃ
pull back|後退する、撤退する|The army *pulled back* from the border.|こうたい,てったい|その軍隊は国境から撤退した。|ぐんたい,こっきょう,てったい
pull in|(列車などが)到着する、(客など)を引きつける|The train *pulled in* five minutes late.|れっしゃ,とうちゃく,きゃく,ひ|その列車は5分遅れて到着した。|れっしゃ,ふんおく,とうちゃく
pull off|(困難なこと)を見事に成し遂げる|The team *pulled off* a surprise victory.|こんなん,みごと,な,と|そのチームは予想外の勝利を収めた。|よそうがい,しょうり,おさ
pull over|(車を)道の片側に寄せる|The police officer told him to *pull over*.|くるま,みち,かたがわ,よ|警察官は彼に、車を道の端に寄せるように言った。|けいさつかん,かれ,くるま,みち,はし,よ,い
pull through|(重病・危機など)を乗り切る|The doctors believe she will *pull through*.|じゅうびょう,きき,の,き|医師たちは、彼女は持ち直すと信じている。|いし,かのじょ,も,なお,しん
pull up|(車などが)止まる、~を引き上げる|A taxi *pulled up* in front of the house.|くるま,と,ひ,あ|1台のタクシーが家の前に止まった。|だい,いえ,まえ,と
push for|(改革など)を強く求める|Parents are *pushing for* smaller classes.|かいかく,つよ,もと|親たちは少人数の学級を強く求めている。|おや,しょうにんずう,がっきゅう,つよ,もと
put forth|(案など)を出す、(芽など)を出す|She *put forth* a new theory.|あん,だ,め,だ|彼女は新しい理論を発表した。|かのじょ,あたら,りろん,はっぴょう
put forward|(案・意見など)を提出する|He *put forward* a proposal at the meeting.|あん,いけん,ていしゅつ|彼は会議で提案を出した。|かれ,かいぎ,ていあん,だ
put in|(労力・時間など)を注ぎ込む、(設備)を取りつける|She *put in* a lot of time on the project.|ろうりょく,じかん,そそ,こ,せつび,と|彼女はそのプロジェクトに多くの時間を注ぎ込んだ。|かのじょ,おお,じかん,そそ,こ
put out|(火など)を消す|Firefighters *put out* the blaze.|ひ,け|消防士たちが火事を消した。|しょうぼうし,かじ,け
put through|(電話)をつなぐ、(苦しいこと)を経験させる|Please *put* me *through* to the manager.|でんわ,くる,けいけん|部長に電話をつないでください。|ぶちょう,でんわ
put up with|~を我慢する|I can't *put up with* this noise.|がまん|この騒音には我慢できない。|そうおん,がまん
rack up|(得点・負債など)をため込む|He *racked up* huge debts.|とくてん,ふさい,こ|彼は巨額の借金をため込んだ。|かれ,きょがく,しゃっきん,こ
relate to|~に共感する、関係がある|I can *relate to* how you feel.|きょうかん,かんけい|あなたの気持ちはよくわかります。|きも
rip off|(人)から法外な金を取る|That shop *rips off* tourists.|ひと,ほうがい,かね,と|あの店は観光客から法外な金を取る。|みせ,かんこうきゃく,ほうがい,かね,と
rise above|(困難など)を乗り越える|She *rose above* her difficult childhood.|こんなん,の,こ|彼女はつらい子供時代を乗り越えた。|かのじょ,こどもじだい,の,こ
roll down|(車の窓など)を下げる|He *rolled down* the car window.|くるま,まど,さ|彼は車の窓を開けた。|かれ,くるま,まど,あ
roll in|(大量に)転がり込む、続々と入ってくる|Donations came *rolling in* after the broadcast.|たいりょう,ころ,こ,ぞくぞく,はい|放送の後、寄付が続々と届いた。|ほうそう,あと,きふ,ぞくぞく,とど
roll up|(袖など)をまくり上げる、巻き上げる|He *rolled up* his sleeves and began to work.|そで,あ,ま,あ|彼は袖をまくり上げて仕事を始めた。|かれ,そで,あ,しごと,はじ
rough up|(人)に乱暴する|The gang *roughed* him *up* in the street.|ひと,らんぼう|不良グループが路上で彼に乱暴した。|ふりょう,ろじょう,かれ,らんぼう
round off|(数)を四捨五入する、締めくくる|We *rounded off* the meal with coffee.|かず,ししゃごにゅう,し|私たちは食事の締めくくりにコーヒーを飲んだ。|わたし,しょくじ,し,の
round out|~を完全なものにする|A pianist *rounds out* the band.|かんぜん|ピアニストが加わって、そのバンドは完全なものになっている。|くわ,かんぜん
round up|(人・家畜など)を駆り集める|The cowboys *rounded up* the cattle.|ひと,かちく,か,あつ|カウボーイたちは牛を駆り集めた。|うし,か,あつ
rub in|(薬など)をすり込む、(失敗など)をしつこく言う|I know I lost, so don't *rub* it *in*.|くすり,こ,しっぱい,い|負けたのはわかっているから、しつこく言わないで。|ま,い
rule out|(可能性など)を排除する|Police have not *ruled out* murder.|かのうせい,はいじょ|警察は殺人の可能性を排除していない。|けいさつ,さつじん,かのうせい,はいじょ
run down|(電池などが)切れる、~を車ではねる|The battery has *run down*.|でんち,き,くるま|電池が切れてしまった。|でんち,き
run out|(在庫などが)なくなる、尽きる|Our food supplies will soon *run out*.|ざいこ,つ|私たちの食料はもうすぐ尽きるだろう。|わたし,しょくりょう,つ
run through|~をざっと練習する、通読する|Let's *run through* the speech one more time.|れんしゅう,つうどく|もう一度、スピーチをざっと練習しよう。|いちど,れんしゅう
scale down|(計画など)の規模を縮小する|They *scaled down* the project to save money.|けいかく,きぼ,しゅくしょう|彼らはお金を節約するために計画を縮小した。|かれ,かね,せつやく,けいかく,しゅくしょう
scale up|~の規模を拡大する|The factory is *scaling up* production.|きぼ,かくだい|その工場は生産を拡大している。|こうじょう,せいさん,かくだい
scoop up|~をすくい上げる|He *scooped up* some sand with his hands.|あ|彼は両手で砂をすくい上げた。|かれ,りょうて,すな,あ
scratch out|(書いた文字など)をひっかいて消す|Someone had *scratched out* the name.|か,もじ,け|誰かがその名前をひっかいて消していた。|だれ,なまえ,け
see about|~を手配する、検討する|I must *see about* getting a new passport.|てはい,けんとう|私は新しいパスポートの手配をしなければならない。|わたし,あたら,てはい
see through|(うそなど)を見抜く|She *saw through* his lies at once.|みぬ|彼女は彼のうそをすぐに見抜いた。|かのじょ,かれ,みぬ
sell out|売り切れる|The tickets *sold out* in an hour.|う,き|チケットは1時間で売り切れた。|じかん,う,き
send for|(人)を呼びにやる|We should *send for* a doctor.|ひと,よ|医者を呼んだほうがいい。|いしゃ,よ
send out for|(食べ物)の出前を頼む|Let's *send out for* pizza tonight.|た,もの,でまえ,たの|今夜はピザの出前を頼もう。|こんや,でまえ,たの
set aside|(金・時間など)を取っておく|She *sets aside* some money every month.|きん,じかん,と|彼女は毎月いくらかのお金を取っておく。|かのじょ,まいつき,かね,と
set back|(進行など)を遅らせる、妨げる|Bad weather *set back* the building work.|しんこう,おく,さまた|悪天候で建設工事が遅れた。|あくてんこう,けんせつこうじ,おく
set down|~を下に置く、書き留める|He *set down* his bag on the floor.|した,お,か,と|彼はかばんを床に置いた。|かれ,ゆか,お
set down roots|(ある場所に)根を下ろす、定住する|They *set down roots* in a small town.|ばしょ,ね,お,ていじゅう|彼らは小さな町に根を下ろした。|かれ,ちい,まち,ね,お
set in|(悪天候・季節などが)始まる|Winter *set in* early that year.|あくてんこう,きせつ,はじ|その年は冬の訪れが早かった。|とし,ふゆ,おとず,はや
set off|出発する、(警報など)を作動させる|The smoke *set off* the fire alarm.|しゅっぱつ,けいほう,さどう|その煙で火災報知器が鳴った。|けむり,かさいほうちき,な
set out|(旅などに)出発する、(考えなど)を順序立てて述べる|They *set out* on a long journey.|たび,しゅっぱつ,かんが,じゅんじょた,の|彼らは長い旅に出発した。|かれ,なが,たび,しゅっぱつ
set out to do|~することに着手する|He *set out to* write a novel.|ちゃくしゅ|彼は小説を書き始めた。|かれ,しょうせつ,か,はじ
set up|(組織など)を設立する、準備する|She *set up* her own company.|そしき,せつりつ,じゅんび|彼女は自分の会社を設立した。|かのじょ,じぶん,かいしゃ,せつりつ
settle down|(結婚などして)落ち着く、静まる|He wants to get married and *settle down*.|けっこん,お,つ,しず|彼は結婚して落ち着きたいと思っている。|かれ,けっこん,お,つ,おも
settle for|(不満ながら)~で妥協する|We had to *settle for* second place.|ふまん,だきょう|私たちは2位で我慢しなければならなかった。|わたし,い,がまん
settle in|(新しい環境に)慣れる、落ち着く|Has your son *settled in* at his new school?|あたら,かんきょう,な,お,つ|息子さんは新しい学校に慣れましたか。|むすこ,あたら,がっこう,な
shake up|(組織など)を大改革する、動揺させる|The new president *shook up* the company.|そしき,だいかいかく,どうよう|新しい社長は会社を大改革した。|あたら,しゃちょう,かいしゃ,だいかいかく
shape up|(よい方向に)進む、態度を改める|You had better *shape up* or you will fail.|ほうこう,すす,たいど,あらた|態度を改めないと、落第しますよ。|たいど,あらた,らくだい
shove aside|~を押しのける|He *shoved aside* the crowd to get to the door.|お|彼はドアにたどり着くために人混みを押しのけた。|かれ,つ,ひとご,お
shove off|(船が岸を)離れる、立ち去る|The sailors *shoved off* from the dock.|ふね,きし,はな,た,さ|船員たちは桟橋から船を出した。|せんいん,さんばし,ふね,だ
show up|(会合などに)姿を見せる|Only five people *showed up* for the meeting.|かいごう,すがた,み|会議には5人しか来なかった。|かいぎ,にん,こ
shut out|~を締め出す、遮る|Thick curtains *shut out* the light.|し,だ,さえぎ|厚いカーテンが光を遮っている。|あつ,ひかり,さえぎ
sign out|(署名して)外出する、~を借り出す|Visitors must *sign out* when they leave.|しょめい,がいしゅつ,か,だ|来訪者は帰るときに署名しなければならない。|らいほうしゃ,かえ,しょめい
single out|(一人・一つ)を選び出す|The teacher *singled* him *out* for praise.|ひとり,ひと,えら,だ|先生は彼だけを選んでほめた。|せんせい,かれ,えら
sink in|(言葉などが)十分に理解される|It took a while for the news to *sink in*.|ことば,じゅうぶん,りかい|その知らせを実感するまでにしばらくかかった。|し,じっかん
sit by|傍観する、何もせずに見ている|We cannot just *sit by* while people suffer.|ぼうかん,なに,み|人々が苦しんでいるのに、ただ黙って見ていることはできない。|ひとびと,くる,だま,み
sit in on|(授業・会議など)を見学する|May I *sit in on* your class today?|じゅぎょう,かいぎ,けんがく|今日、あなたの授業を見学してもいいですか。|きょう,じゅぎょう,けんがく
size up|(状況・人)を判断する、値踏みする|She quickly *sized up* the situation.|じょうきょう,ひと,はんだん,ねぶ|彼女は素早く状況を判断した。|かのじょ,すばや,じょうきょう,はんだん
skim over|~にざっと目を通す、軽く触れる|I just *skimmed over* the article.|め,とお,かる,ふ|私はその記事にざっと目を通しただけだ。|わたし,きじ,め,とお
slip by|(時・機会などが)いつの間にか過ぎる|The summer *slipped by* so quickly.|とき,きかい,ま,す|夏はあっという間に過ぎた。|なつ,ま,す
slip off|(服・靴など)をさっと脱ぐ|She *slipped off* her shoes.|ふく,くつ,ぬ|彼女はさっと靴を脱いだ。|かのじょ,くつ,ぬ
slip on|(服・靴など)をさっと身につける|He *slipped on* his jacket and went out.|ふく,くつ,み|彼は上着をさっと着て出かけた。|かれ,うわぎ,き,で
smooth over|(問題・不和など)を丸く収める|She tried to *smooth over* the quarrel.|もんだい,ふわ,まる,おさ|彼女はそのけんかを丸く収めようとした。|かのじょ,まる,おさ
speak for|~を代弁する|I can't *speak for* the others.|だいべん|私はほかの人たちの代弁はできない。|わたし,ひと,だいべん
spell out|~を詳しく説明する|Let me *spell out* what this means.|くわ,せつめい|これがどういう意味か、詳しく説明させてください。|いみ,くわ,せつめい
split up|別れる、~を分割する|The teacher *split up* the class into groups.|わか,ぶんかつ|先生はクラスをいくつかの班に分けた。|せんせい,はん,わ
spring from|(原因など)から生じる|His anger *springs from* fear.|げんいん,しょう|彼の怒りは恐怖から生じている。|かれ,いか,きょうふ,しょう
spring up|急に現れる、次々に生まれる|New cafés are *springing up* all over town.|きゅう,あらわ,つぎつぎ,う|新しいカフェが町のあちこちに次々とできている。|あたら,まち,つぎつぎ
stack up|(他と)比べられる、匹敵する|How does this phone *stack up* against that one?|た,くら,ひってき|この電話は、あれと比べてどうですか。|でんわ,くら
stand by|待機する、(人)を支持する|She *stood by* him in difficult times.|たいき,ひと,しじ|彼女は苦しい時期に彼を支えた。|かのじょ,くる,じき,かれ,ささ
stand down|(公職などから)身を引く|The minister agreed to *stand down*.|こうしょく,み,ひ|その大臣は辞任することに同意した。|だいじん,じにん,どうい
stand out|目立つ、際立つ|Her red hat made her *stand out* in the crowd.|めだ,きわだ|赤い帽子のおかげで、彼女は人混みの中で目立った。|あか,ぼうし,かのじょ,ひとご,なか,めだ
stand over|~をそばで監視する|I can't work with you *standing over* me.|かんし|そばで見張られていると仕事ができない。|みは,しごと
stand up to|~に勇敢に立ち向かう|He *stood up to* the bullies.|ゆうかん,た,む|彼はいじめっ子たちに勇敢に立ち向かった。|かれ,こ,ゆうかん,た,む
stay off|~を控える、~に近寄らない|The doctor told him to *stay off* alcohol.|ひか,ちかよ|医師は彼に、お酒を控えるように言った。|いし,かれ,さけ,ひか,い
stem from|~に起因する|His problems *stem from* a lack of confidence.|きいん|彼の問題は自信のなさに起因している。|かれ,もんだい,じしん,きいん
step down|(地位を)退く、辞任する|The chairman *stepped down* after ten years.|ちい,しりぞ,じにん|会長は10年間務めた後、辞任した。|かいちょう,ねんかんつと,あと,じにん
step out|ちょっと外に出る|She just *stepped out* for a moment.|そと,で|彼女はちょっと席を外しています。|かのじょ,せき,はず
step up|(努力・活動など)を強化する|Police have *stepped up* security at the airport.|どりょく,かつどう,きょうか|警察は空港の警備を強化した。|けいさつ,くうこう,けいび,きょうか
stick around|(その場に)とどまる、待つ|*Stick around* and we will have dinner.|ば,ま|もう少しいてくれれば、夕食を一緒に食べられるよ。|すこ,ゆうしょく,いっしょ,た
stick by|(人・約束など)に忠実であり続ける|She *stuck by* her husband through his illness.|ひと,やくそく,ちゅうじつ,つづ|彼女は夫が病気の間ずっと、そばで支えた。|かのじょ,おっと,びょうき,あいだ,ささ
stick up for|~をかばう、弁護する|He always *sticks up for* his little brother.|べんご|彼はいつも弟をかばう。|かれ,おとうと
stick with|~をやり続ける、変えずにいる|I will *stick with* my original plan.|つづ,か|私は最初の計画のままでいくつもりだ。|わたし,さいしょ,けいかく
stir up|(騒ぎ・感情など)をかき立てる|He is always *stirring up* trouble.|さわ,かんじょう,た|彼はいつも騒ぎを起こしてばかりいる。|かれ,さわ,お
stop off|途中で立ち寄る|We *stopped off* at a store on the way home.|とちゅう,た,よ|私たちは帰る途中で店に立ち寄った。|わたし,かえ,とちゅう,みせ,た,よ
stop over|(旅の途中で)短期間滞在する|We *stopped over* in Singapore for a night.|たび,とちゅう,たんきかんたいざい|私たちは途中、シンガポールで1泊した。|わたし,とちゅう,ぱく
stop up|(穴など)をふさぐ|He *stopped up* the hole with paper.|あな|彼は紙で穴をふさいだ。|かれ,かみ,あな
straighten out|(問題など)を解決する、まっすぐにする|We need to *straighten out* this mess.|もんだい,かいけつ|私たちはこの混乱を解決する必要がある。|わたし,こんらん,かいけつ,ひつよう
stumble across|~に偶然出くわす|She *stumbled across* an old letter.|ぐうぜんで|彼女は偶然、古い手紙を見つけた。|かのじょ,ぐうぜん,ふる,てがみ,み
stumble on|~を偶然発見する|Scientists *stumbled on* a new drug.|ぐうぜんはっけん|科学者たちは偶然、新しい薬を発見した。|かがくしゃ,ぐうぜん,あたら,くすり,はっけん
sum up|~を要約する|Let me *sum up* the main points.|ようやく|要点をまとめさせてください。|ようてん
take apart|(機械など)を分解する|He *took apart* the clock to fix it.|きかい,ぶんかい|彼は修理するために時計を分解した。|かれ,しゅうり,とけい,ぶんかい
take in|~を理解する、(人)をだます|There was too much information to *take in*.|りかい,ひと|情報が多すぎて理解しきれなかった。|じょうほう,おお,りかい
take off|(飛行機が)離陸する、急に人気が出る|The plane *took off* on time.|ひこうき,りりく,きゅう,にんき,で|その飛行機は定刻に離陸した。|ひこうき,ていこく,りりく
take on|(仕事・責任など)を引き受ける|She *took on* too much work.|しごと,せきにん,ひ,う|彼女は仕事を引き受けすぎた。|かのじょ,しごと,ひ,う
take to|~が好きになる、~にふけるようになる|The children *took to* their new teacher at once.|す|子供たちは新しい先生がすぐに好きになった。|こども,あたら,せんせい,す
take up|(趣味など)を始める、(時間・場所)を取る|He *took up* golf after he retired.|しゅみ,はじ,じかん,ばしょ,と|彼は退職後にゴルフを始めた。|かれ,たいしょくご,はじ
talk A into doing|Aを説得して~させる|She *talked* me *into* buying the dress.|せっとく|彼女は私を説得してそのドレスを買わせた。|かのじょ,わたし,せっとく,か
talk A out of doing|Aを説得して~をやめさせる|I *talked* him *out of* quitting his job.|せっとく|私は彼を説得して仕事を辞めるのをやめさせた。|わたし,かれ,せっとく,しごと,や
talk down|(人)を言い負かす、けなす|Don't *talk down* your own achievements.|ひと,い,ま|自分の業績をけなしてはいけない。|じぶん,ぎょうせき
talk up|~を大いに褒める、宣伝する|The company is *talking up* its new product.|おお,ほ,せんでん|その会社は新製品を盛んに宣伝している。|かいしゃ,しんせいひん,さか,せんでん
tear down|(建物など)を取り壊す|They *tore down* the old theater.|たてもの,と,こわ|彼らは古い劇場を取り壊した。|かれ,ふる,げきじょう,と,こわ
tell off|~をしかりつける|The teacher *told* him *off* for being late.||先生は遅刻した彼を叱った。|せんせい,ちこく,かれ,しか
tell on|~のことを告げ口する|Please don't *tell on* me.|つ,ぐち|私のことを告げ口しないでください。|わたし,つ,ぐち
think of|~を思いつく、~のことを考える|I can't *think of* his name.|おも,かんが|彼の名前が思い出せない。|かれ,なまえ,おも,だ
think up|(口実・案など)を考え出す|She *thought up* a clever excuse.|こうじつ,あん,かんが,だ|彼女はうまい言い訳を考え出した。|かのじょ,い,わけ,かんが,だ
throw away|~を捨てる|Don't *throw away* those bottles.|す|そのびんを捨てないで。|す
throw off|(病気など)を振り払う、脱ぎ捨てる|I can't *throw off* this cold.|びょうき,ふ,はら,ぬ,す|このかぜがなかなか治らない。|なお
throw up|吐く、もどす|The boy *threw up* on the bus.|は|その男の子はバスの中で吐いた。|おとこ,こ,なか,は
tie up|~を縛る、(人)を忙しくさせる|I was *tied up* in a meeting all morning.|しば,ひと,いそが|私は午前中ずっと会議で手が離せなかった。|わたし,ごぜんちゅう,かいぎ,て,はな
tighten up|(規則など)を厳しくする、引き締める|The school *tightened up* its rules.|きそく,きび,ひ,し|その学校は規則を厳しくした。|がっこう,きそく,きび
tip over|ひっくり返る、~をひっくり返す|The cup *tipped over* and the coffee spilled.|かえ,かえ|カップがひっくり返ってコーヒーがこぼれた。|かえ
touch on|(話題など)に軽く触れる|The speaker *touched on* several topics.|わだい,かる,ふ|講演者はいくつかの話題に軽く触れた。|こうえんしゃ,わだい,かる,ふ
touch up|(絵・写真など)を少し手直しする|He *touched up* the paint on the door.|え,しゃしん,すこ,てなお|彼はドアの塗装を少し手直しした。|かれ,とそう,すこ,てなお
track down|(捜して)~を見つけ出す|The police *tracked down* the suspect.|さが,み,だ|警察は容疑者を見つけ出した。|けいさつ,ようぎしゃ,み,だ
try out|~を試してみる|I want to *try out* my new camera.|ため|私は新しいカメラを試してみたい。|わたし,あたら,ため
tuck away|(安全な所に)~をしまい込む|She *tucked away* the money in a drawer.|あんぜん,ところ,こ|彼女はお金を引き出しにしまい込んだ。|かのじょ,かね,ひ,だ,こ
tuck in|(シャツの裾など)を押し込む、(子供)を寝かしつける|*Tuck in* your shirt.|すそ,お,こ,こども,ね|シャツの裾をズボンに入れなさい。|すそ,い
tune in|(放送に)チャンネルを合わせる|Millions *tuned in* to watch the final.|ほうそう,あ|何百万もの人が決勝戦を見ようとチャンネルを合わせた。|なんびゃくまん,ひと,けっしょうせん,み,あ
tune up|(楽器)を調律する、(エンジンなど)を調整する|The orchestra was *tuning up*.|がっき,ちょうりつ,ちょうせい|オーケストラは音合わせをしていた。|おとあ
turn around|(経営など)を好転させる、振り向く|She *turned around* the failing company.|けいえい,こうてん,ふ,む|彼女は経営不振の会社を立て直した。|かのじょ,けいえいふしん,かいしゃ,た,なお
turn away|(人)を追い返す、入場を断る|Hundreds of fans were *turned away* at the gate.|ひと,お,かえ,にゅうじょう,ことわ|何百人ものファンが入り口で入場を断られた。|なんびゃくにん,い,ぐち,にゅうじょう,ことわ
turn down|(申し出など)を断る、(音量など)を下げる|He *turned down* the job offer.|もう,で,ことわ,おんりょう,さ|彼はその仕事の申し出を断った。|かれ,しごと,もう,で,ことわ
turn in|~を提出する、床に就く|Please *turn in* your papers now.|ていしゅつ,とこ,つ|今すぐ答案を提出してください。|いま,とうあん,ていしゅつ
turn out|(~だと)判明する、結局~になる|The rumor *turned out* to be true.|はんめい,けっきょく|そのうわさは本当だとわかった。|ほんとう
turn over|~をひっくり返す、(権利など)を譲る|*Turn over* the page and begin.|かえ,けんり,ゆず|ページをめくって始めなさい。|はじ
turn to|~に頼る、~に目を向ける|She had no one to *turn to* for help.|たよ,め,む|彼女には助けを求められる人がいなかった。|かのじょ,たす,もと,ひと
turn up|(思いがけず)現れる、見つかる|The lost keys *turned up* in the car.|おも,あらわ,み|なくした鍵が車の中から出てきた。|かぎ,くるま,なか,で
want for|~に不自由する|The children never *wanted for* anything.|ふじゆう|その子供たちは何一つ不自由しなかった。|こども,なにひと,ふじゆう
wash away|~を洗い流す、押し流す|The flood *washed away* the bridge.|あら,なが,お,なが|洪水でその橋が流された。|こうずい,はし,なが
wash down|(食べ物など)を(飲み物で)流し込む|He *washed down* the pills with water.|た,もの,の,もの,なが,こ|彼は錠剤を水で流し込んだ。|かれ,じょうざい,みず,なが,こ
watch over|~を見守る、世話する|A nurse *watched over* the patient all night.|みまも,せわ|看護師が一晩中、患者を見守った。|かんごし,ひとばんじゅう,かんじゃ,みまも
water down|(内容など)を弱める、水で薄める|The new law was *watered down* by lawmakers.|ないよう,よわ,みず,うす|その新しい法律は議員たちによって骨抜きにされた。|あたら,ほうりつ,ぎいん,ほねぬ
wave off|(手を振って)~を見送る、退ける|She *waved off* our offer of help.|て,ふ,みおく,しりぞ|彼女は私たちの助けの申し出を退けた。|かのじょ,わたし,たす,もう,で,しりぞ
wear off|(薬の効果などが)徐々に消える|The effects of the drug *wore off*.|くすり,こうか,じょじょ,き|その薬の効き目が切れた。|くすり,き,め,き
weigh on|(心など)に重くのしかかる|The problem has been *weighing on* my mind.|こころ,おも|その問題がずっと私の心に重くのしかかっている。|もんだい,わたし,こころ,おも
whip up|(食事など)を手早く作る、(感情)をあおる|She *whipped up* a quick lunch.|しょくじ,てばや,つく,かんじょう|彼女は手早く昼食を作った。|かのじょ,てばや,ちゅうしょく,つく
win over|(人)を説得して味方につける|His speech *won over* the audience.|ひと,せっとく,みかた|彼の演説は聴衆の心をつかんだ。|かれ,えんぜつ,ちょうしゅう,こころ
wind up|(結局)~で終わる、~を終える|He *wound up* in the hospital.|けっきょく,お,お|彼は結局、入院することになった。|かれ,けっきょく,にゅういん
wipe out|~を全滅させる、一掃する|The disease *wiped out* the whole village.|ぜんめつ,いっそう|その病気で村が全滅した。|びょうき,むら,ぜんめつ
without fail|必ず、間違いなく|He calls his mother every Sunday *without fail*.|かなら,まちが|彼は毎週日曜日に必ず母親に電話する。|かれ,まいしゅうにちようび,かなら,ははおや,でんわ
work out|(解決策など)を考え出す、運動する|We need to *work out* a solution.|かいけつさく,かんが,だ,うんどう|私たちは解決策を考え出す必要がある。|わたし,かいけつさく,かんが,だ,ひつよう
wrap up|(仕事・会議など)を終わりにする、包む|Let's *wrap up* the meeting by five.|しごと,かいぎ,お,つつ|5時までに会議を終わらせよう。|じ,かいぎ,お
wrestle with|(難問など)に取り組む、苦闘する|He *wrestled with* the difficult decision.|なんもん,と,く,くとう|彼はその難しい決断に悩み抜いた。|かれ,むずか,けつだん,なや,ぬ
write back|返事を書く|I wrote to her, but she never *wrote back*.|へんじ,か|私は彼女に手紙を書いたが、返事は来なかった。|わたし,かのじょ,てがみ,か,へんじ,こ
write down|~を書き留める|*Write down* your name and address.|か,と|あなたの名前と住所を書いてください。|なまえ,じゅうしょ,か`
};
// 意味が近く、同じ問題の選択肢に並べない組
const NEAR = `curb restrain suppress hinder refrain confine|hinder obstruct disrupt halt|cease halt abolish|decay deteriorate erode undermine|imitate mimic|flaw drawback shortcoming deficiency|epidemic outbreak|contagious susceptible vulnerable|trivial negligible mundane superficial|tedious mundane|cunning shrewd|affluent lucrative abundant extravagant|endure withstand persist linger|diminish deplete plunge|embrace endorse|exploit manipulate|assess inspect scrutinize|deceive distort exaggerate|obstacle setback burden|fierce vicious vigorous hostile|impose enforce|dismiss expel deport discard|remedy antidote|friction controversy turmoil grievance|mandatory compulsory explicit|frail vulnerable|accumulate compile|scarcity deficiency deficit famine|burden liability obligation|obstinate persistent rigid|enhance accelerate reinforce flourish|allegiance integrity|persistent chronic|legislation sanction|absurd outrageous|dubious ambiguous|incentive momentum|discrepancy ambiguity|adversary predecessor|prominent notable renowned infamous|credible authentic genuine plausible|frugal thrift|allocate designate|demolish devastate|condemn resent provoke|evoke elicit provoke|futile negligible trivial obsolete redundant|bleak desolate|hazardous vicious|penetrate confront|surpass attain|crucial inevitable imminent|breakthrough feat milestone|subtle negligible|indifferent reluctant|deliberate spontaneous|discard abolish|deduct deprive confiscate|coalition consensus|asset revenue surplus|versatile eloquent|intact innate|acclaim admire adore|ameliorate alleviate enhance amend alter adjust|aggravate deteriorate afflict|abstain refrain|abandon discard abort halt cease|admonish condemn accuse interrogate|adapt adjust conform|agony affliction peril turmoil|accord consensus alliance coalition accordance allegiance|ample abundant adequate acceptable|adverse hostile aggressive abusive|aggressive vigorous fierce hostile vicious|abuse exploit manipulate|amplify accelerate enhance reinforce|analyze assess inspect scrutinize|allegation accusation testimony grievance|alertness precaution|accurate authentic meticulous explicit|advocate endorse embrace|administer enforce dominate|accomplish attain|alteration transition adaptation amendment|abnormality flaw deficiency|adoration admiration acclamation prestige|advocacy allegiance|admonition precaution|adorable admirable|allied adjacent|alienate discard expel|accommodate embrace retain|activate enforce|acknowledge admit|address confront|abundance surplus prosperity|amenity asset|allowance incentive revenue|accomplishment feat breakthrough milestone|acute chronic subtle|alert cunning shrewd meticulous|aimless futile|agitate provoke disrupt|agitation friction turmoil|administration legislation|agenda controversy|analogy anecdote|adrift desolate|abrupt acute|abstract ambiguous|addiction allegiance epidemic|alternative remedy|abolition disposal|abundantly adequately|abruptly accidentally|admittedly alternatively|adhesive prone|aggression adversary hostage`.split('|').map(g => g.split(' '));
// 単語帳に載っている語
const BOOK = new Set(`abandon,abandoned,abnormal,abnormality,abolish,abolition,abort,abortion,abound,abridged,abruptly,absorb,absorption,abstain,abstract,abstraction,abundance,abundant,abundantly,abuse,abusive,accelerate,acceptable,acceptance,accidentally,acclaim,acclamation,accommodate,accommodation,accomplish,accomplishment,accord,accordance,accumulate,accumulation,accuracy,accurate,accusation,accuse,acid,acid rain,acknowledge,acknowledgment,acoustic,acoustics,activate,activation,acute,adapt,adaptation,addict,addiction,additive,address,adequate,adequately,adhesive,adjust,administer,administration,administrative,admirable,admiration,admire,admission,admit,admittedly,admonish,admonition,adolescence,adolescent,adopt,adoption,adorable,adoration,adore,adrift,advance,adversary,adverse,adversely,advocacy,advocate,aerospace,affiliate,afflict,affliction,affluent,affordable,agenda,aggravate,aggravation,aggression,aggressive,aggressively,agitate,agitation,agonize,agony,agricultural,agriculture,aimless,aimlessly,aircraft,alert,alertness,algae,alienate,alienation,align,alignment,allegation,allege,alliance,allied,allocate,allocation,allowance,ally,alter,alteration,alternate,alternative,alternatively,altitude,ambassador,ambiguity,ambiguous,ameliorate,amend,amendment,amenity,amicable,ammunition,amnesty,ample,amplify,amputate,amputee,analogous,analogy,analysis,analyst,analytical,analyze,anarchy,ancient,anguish,animate,ankle,annotate,annotation,annoy,annoyance,anonymity,anonymous,anonymously,anorexia,Antarctic,Antarctica,anthem,antibiotic,antioxidant,antique,antiquity,anxiety,anxious,ape,apparent,apparently,appetite,applaud,applause,appliance,applicable,applicant,application,apply,appreciate,appreciation,appreciative,apprehension,apprehensive,appropriate,approval,approximate,approximately,aquatic,arc,archaeologist,archaeology,archaic,archbishop,archive,arguable,argue,arise,aristocracy,aristocrat,aroma,arouse,array,arrogance,arsenal,arsenic,artery,arthritis,articulate,artifact,artificial,artificially,artistry,ascend,ascent,ascertain,ash,aspect,aspiration,aspire,assault,assemble,assert,assertion,assertive,assessment,assign,assignment,assimilate,associate,associated,association,assort,assorted,assortment,assume,assumption,assurance,assure,assured,asteroid,astonishing,astronaut,astronomer,astronomy,astute,atlas,atmosphere,attach,attend,attendance,attendant,attentive,attitude,attract,attribute,auction,audible,audibly,auditor,auditorium,authenticity,authority,authorization,authorize,autobiography,autograph,autonomous,autonomy,autopsy,avail,availability,available,aviation,aware,awareness,awkward,awkwardly,axis,bachelor,backbone,backlog,bacterium,bait,ballot,ban,banish,banishment,bankrupt,bankruptcy,barely,bargain,bark,barren,barricade,barrier,bashful,basic,batch,bay,bear,bearable,beckon,beg,beggar,behave,behavior,behavioral,belief,belongings,beneficial,beneficiary,benefit,betray,betrayal,bewilder,bewilderment,bias,biased,bid,bilingual,bind,binding,biodiesel,biodiversity,biographical,biography,bishop,blast,blaze,blink,blissful,blister,block,blockade,blossom,blueprint,blunt,blur,blurry,bold,bomber,bond,boom,boost,boring,botanical,botany,bounce,boundary,boundless,bow,brace,brag,brainwashing,brave,breach,breadth,breakout,breakup,breed,breeze,bribery,brief,brisk,broad,brochure,bronze,browse,brutal,budget,buildup,bulky,bulletin board,bully,bullying,bump,bundle,bureau,burglar,burglary,burial,burnout,burrow,bury,buzz,bypass,bystander,cactus,calamity,calm,camel,canal,cancer,candid,candidate,candor,canine,capability,capable,capacity,caption,captivate,captive,captivity,capture,carbon,carbon dioxide,carbon offset,carnivore,carnivorous,carve,carving,catacomb,catastrophe,catastrophic,cater,caterpillar,caution,cautious,cautiously,ceaseless,celebrity,cell,cellular,cemetery,censor,censorship,centralization,centralize,centralized,CEO,cereal,ceremony,certification,certify,cessation,chaos,chaotic,chapel,characteristic,characterize,charitable,charity,charm,charming,chase,chatter,checkup,cherish,childbirth,choir,choke,chore,chronicle,chronological,chronology,chunk,circadian rhythm,circuit,circulate,circulation,circumstance,citation,cite,clarify,clarity,classification,classified,classify,clause,clerical,clerk,climate,climatic,clinic,clinical,clinically,clog,closure,clue,clumsy,clutch,clutter,coarse,coffin,coherence,coincidence,collaborate,collaboration,collage,collapse,colleague,collision,colonial,colonize,colony,coma,combat,combative,comet,comfort,commander,commemorate,commemoration,commemorative,commence,commencement,commend,commendable,commendation,commission,commit,commitment,commotion,communal,commute,commuter,comparable,comparatively,compare,comparison,compartment,compassion,compassionate,compatible,compel,compelling,compensation,compete,competence,competent,competition,competitive,competitor,compilation,complain,complement,complementary,complicate,complicated,complication,complimentary,component,compose,composed,compost,compound,comprehend,comprehensible,comprehensive,compress,compression,comprise,compulsion,comrade,concealment,concede,conceit,conceited,concession,concise,concision,conclude,conclusion,conclusive,concrete,condemnation,condensation,condense,condiment,conditional,cone,confer,conference,confess,confession,confidential,configuration,confirm,confirmation,conflict,confrontation,congested,congestion,congregate,congregation,Congress,conquer,conquest,conscience,conscientious,consecutive,consent,consequence,consequent,consequently,conservation,conservationist,conservative,conserve,consider,considerable,considerate,consideration,consistency,consistent,consistently,consolation,console,consolidate,consolidation,conspirator,conspire,constant,constellation,constitute,constitution,constrain,constraint,consult,consultancy,consultation,consume,consumer,consumption,contagion,contaminant,contamination,contemplate,contemplation,contemporary,contempt,contend,contention,contentment,contest,context,continent,continental,continual,contract,contradiction,contradictory,contrast,contribute,contribution,contributor,controversial,convene,convention,conventional,conventionally,converge,convergence,conversion,convert,convey,convicted,conviction,convince,cooperate,cooperation,cooperative,copious,copper,coral reef,cordial,corporate,corporation,correlate,correlation,correlative,correspondence,correspondent,corridor,corrode,corrosion,corrosive,corrupt,costly,council,counter,counterfeit,counterpart,courageous,courteous,courtesy,courthouse,coverage,coward,cowardice,cowardly,coworker,cozy,crafty,cram,cramp,crave,crawl,credibility,creditor,crest,crisis,crisp,crispy,critical,criticism,criticize,crocodile,crooked,crouch,crude,crude oil,crudely,cruel,crumble,crystal,cuisine,cult,cultivate,cultivation,cumulative,curable,cure,curfew,curiosity,curious,currency,curriculum,curse,cursed,customary,cyberspace,cynical,dagger,dairy,damaged,damp,dampen,daring,dazed,deadlock,deadlocked,deadly,debatable,debate,debris,debt,debtor,debut,deceased,deceit,deceitful,decency,decent,deception,deceptive,decipher,decisive,declaration,declare,decline,decode,decrease,dedicated,dedication,deduction,deem,defect,defendant,defiance,defiant,deficient,define,definite,definitely,definition,deflate,deflation,deflect,deflection,deforestation,deform,deformity,degradation,degrade,dehydrated,dehydration,dejected,delegate,delegation,deliberately,deliberation,delirious,demand,demote,demotion,deniable,denial,denounce,dent,depart,departure,dependable,depict,depiction,deploy,deployment,deposit,depot,depressed,depression,descend,descent,deserted,deserve,designation,desperate,desperately,despise,destination,destined,destiny,detach,detachable,detached,detachment,detain,detect,detectable,detection,detective,detention,detonate,detour,detrimental,devalue,devastation,device,devious,devote,devoted,devour,diabetes,diagnose,diagnosis,diagonal,diagonally,diagram,dialect,diameter,diarrhea,dictation,dictator,digest,digestion,digestive,diligence,diligent,dilute,dilution,dimension,dinosaur,dip,diploma,diplomat,disadvantage,disagreement,disappointing,disarm,disarmament,disaster,disastrous,disband,discern,discernible,discharge,discipline,disclosure,discontent,discord,discourage,discouraging,discover,discredit,discreet,discriminate,discrimination,discriminatory,disdain,disgrace,disguise,disgust,dislike,dislocate,dismal,dismantle,dismay,dismayed,dismissal,disobedient,disorder,disorderly,disown,dispatch,dispel,dispensable,dispense,displace,displacement,disposable,disprove,dispute,disputed,disregard,disruption,disruptive,dissolution,dissolve,distant,distinct,distinction,distinctly,distinguish,distortion,distract,distraction,distress,distressed,distressing,distribute,disturb,disturbance,ditch,diverge,diversion,divide,divine,divinely,division,divorce,dock,doctorate,doctor's degree,dodge,domain,domestic,domesticate,domestication,dominance,dominant,domination,donate,donation,donkey,doom,dormitory,down payment,downfall,downplay,downside,downturn,draft,drain,drainage,drastic,drastically,dread,dreadful,dreary,drift,drizzle,droop,drought,drowsy,drunk,due,due date,dull,dump,dumping,duplicate,duplication,durability,duration,dutiful,dynamic,earnest,earnestly,earthworm,ease,eccentric,eccentrically,eccentricity,ecosystem,ecstasy,ecstatic,edible,editor,editorial,eel,eerie,effective,efficiency,efficient,efficiently,eject,ejection,elaborate,elaborately,elaboration,electrode,element,elevate,elevation,eligibility,eliminate,elimination,elk,eloquence,embark,embassy,emerge,emergence,emigrant,emigrate,emigration,emissary,emission,emit,empathize,empathy,emphasis,emphasize,empower,empowerment,emulate,emulation,enact,enactment,encase,enchant,enchantment,enclose,enclosure,encode,encourage,endanger,endangered,endeavor,endocrine,endorsement,endow,endowment,endurable,endurance,energetic,enforcement,engage,engagement,enlarge,enlist,enormous,enormously,enrage,enrich,enrichment,enroll,enrollment,ensue,ensuing,ensure,entangle,entanglement,enthusiasm,enthusiast,enthusiastic,enthusiastically,entice,entitle,entitlement,entrepreneur,entrust,envelop,envelope,envious,envision,envoy,envy,equal,equality,equation,equator,equivalence,equivalent,era,eradicate,eradication,erect,erosion,errand,erratic,erupt,eruption,escort,essential,esteem,estimate,estimation,eternal,eternity,ethical,ethnic,ethnically,ethnicity,evacuation,evade,evaluate,evaluation,evaporate,evaporation,evasion,evasive,eventually,evil,evolution,evolutionary,evolve,exaggeration,excavate,excavation,exceed,excel,excellence,exception,exceptional,exceptionally,excerpt,excess,excessive,excessively,exclaim,exclamation,exclude,exclusive,exclusively,execute,execution,executive,exemption,exert,exertion,exhale,exhaust,exile,exist,existence,expend,expenditure,expertise,expiration,expire,explode,exploitation,explosion,expose,exposure,expressway,expulsion,extend,extension,extensive,exterminate,extermination,extinct,extinction,extinguish,extract,extravagantly,extreme,eyesight,fabricate,fabrication,facade,facilitate,facilitator,facility,faculty,faint,faith,faithful,fake,false,falsification,falsify,fame,familiar,familiarize,fanatic,fanatical,fancy,fascinate,fascinated,fascinating,fascination,fatal,fatality,fault,faulty,feasibility,feast,federal,federation,feeble,ferocious,ferocity,fertile,fertility,fertilizer,fiber,fictional,fictitious,fiercely,filthy,finale,finance,financial,finite,first aid,firsthand,fixed,flare,flatter,flattery,flawed,flexible,flock,flood,fluency,fluent,fluid,fluoride,foe,foil,folklore,forbid,forecast,foresee,foresight,foretell,forgery,formal,formalize,formidable,formulate,forsake,forthcoming,fortunate,fortunately,fortune,fossil,fossil fuel,foster,fountain,fraction,fracture,fragile,fragment,fragrance,fragrant,frailty,frank,frantic,fraudulent,freight,frighten,frost,frustrate,frustrated,frustration,fumigate,functional,fundamental,fungus,furious,furnish,furnished,fury,fuse,fusion,fuss,fussy,futility,galaxy,gale,gangster,gargle,garment,gaudy,gauge,gender,gene,general,generalization,generalize,generate,generation,generosity,generous,genetic,genetically,gentle,germ,germinate,glare,glimpse,gloom,gloomy,glorify,gloss,glossary,glossy,goods,grab,gracious,gradation,graduate,graffiti,grain,grant,graphic,grasp,gratitude,gratuity,graveyard,gravitate,gravitation,gravitational,gravity,graze,greenhouse effect,grieve,grind,grip,gross domestic product,ground water,growl,grumble,guarantee,guardian,guilt,gull,gulp,gush,gust,gut,gymnastics,habit,habitual,hail,harass,harassment,hardy,hare,harmful,harsh,harvest,hasty,hatch,haunt,haunted,haven,hazard,heap,hectic,heed,hemp,herald,herbivore,herbivorous,herd,hereditary,heredity,heritage,hesitant,hesitate,hesitation,hibernate,hibernation,highlight,hindrance,hinge,holistic,holly,holy,honesty,horizon,horizontal,horrible,horrify,horror,hospitable,hospitality,hostility,hover,huge,human resources,HR,humanitarian,humanity,humble,humidity,humiliate,humiliation,hump,hurdle,hybrid,hydroelectricity,hydrogen,hydropower,hypocrisy,hypocrite,hypocritical,hypodermic,hypothesis,hypothetical,hysteria,hysterical,idealism,idealistic,identical,identifiable,identification,identify,identity,idle,ignite,ignition,ignoble,ignorance,ignorant,illegal,illegally,illegible,illegitimate,illiteracy,illiterate,illogical,illustrate,illustration,imitation,immeasurable,immediate,immediately,immense,immensely,immerse,immersion,immigrant,immigrate,immigration,immortal,immortality,immovable,immune,immunity,immunize,impair,impaired,impairment,impassable,impasse,impede,impediment,impersonal,implement,implementation,implication,implicit,imply,importance,imposing,imposition,impotent,impractical,impress,impression,impressive,impressively,imprison,imprisonment,improper,improvisation,improvise,impulse,impulsive,inaccurate,inadequate,inanimate,inappropriate,inaudible,inception,incessant,incessantly,incidence,incident,incisive,inclination,inclined,include,inclusion,inclusive,inclusively,incompetent,incomprehensible,inconsiderate,incorporate,increase,incredible,incredibly,incriminate,incurable,indebted,indefinite,indefinitely,indicate,indication,indicative,indifference,indigenous,indigestion,indispensable,indisputable,induce,indulge,indulgence,indulgent,industrial,industrialization,industrialize,inedible,inefficiency,inefficient,ineligible,inept,inequality,inevitably,inexpensive,infamy,infancy,infant,infect,infection,infectious,inferior,infertility,infinite,infinity,inflammation,inflate,inflation,inflexible,inflict,influence,influential,influx,inform,informant,informative,infrastructure,infuriate,ingenious,ingenuity,ingest,ingredient,inhabit,inhabitant,inhalation,inhale,inherent,inherently,inheritance,inhibit,inhibition,inhospitable,initial,initiate,initiative,inject,injection,injure,injury,inland,innocence,innocent,innovate,innovation,innovative,input,inquire,inquiry,insane,insanity,inscription,insensitive,insight,insightful,insistence,insistent,insoluble,insomnia,inspection,inspector,inspiration,inspire,instability,installment,instant,instigate,instigation,instill,institution,institutional,instrument,instrumental,insufficient,insult,insulting,insurance,insure,intake,integral,integrate,integration,intelligible,intense,intensify,intensity,intensive,intensively,intention,intentional,intentionally,interact,interaction,interfere,interference,intermediary,intermediate,intermittent,intermittently,internship,interrogation,interrupt,interruption,intersect,intersection,intervene,intervention,intestine,intimacy,intimate,intimidate,intimidation,intolerable,intoxicated,intrigued,intriguing,intrude,intruder,invade,invalid,invaluable,invariable,invariably,invasion,invasive,invent,invention,inventive,inventory,invest,investigate,investigation,investment,investor,invincible,invisible,invoice,involvement,ion,ironic,ironically,irony,irrational,irrelevant,irresistible,irresolute,irreversible,irrigate,irrigation,irritate,irritation,isolate,isolated,isolation,itinerary,janitor,jaw,judge,jumble,junction,Jupiter,justifiable,justification,justified,justify,juvenile,kickback,kickoff,kidnap,kidnapper,kidnapping,kidney,kinship,knot,knowledge,knowledgeable,labor force,labyrinth,lament,landfill,landlord,landscape,landscaper,laptop,latitude,launch,lawful,lawsuit,leak,lean,lease,leftover,legacy,legal,legible,legislate,legislative,legislator,legitimate,leprosy,lessen,leverage,liable,liberal,liberate,liberty,license,lifeless,likelihood,likely,likeness,likewise,limestone,limit,limitation,liquid,literacy,literal,literally,literate,litter,livelihood,liver,livestock,living,lizard,load,loathe,lobby,lobbyist,locomotive,lofty,logging,logical,longevity,longitude,long-term,loophole,loose,lower,loyal,loyally,loyalty,lump,lure,luxurious,luxury,lynx,magnificent,magnify,mainly,mainstream,maintain,majestic,majesty,major,majority,makeup,makeup test,malice,malicious,malnutrition,mammal,manic,manipulation,manipulative,manufacture,manufacturer,manufacturing,manuscript,maple,marked,Mars,martial arts,mass,massacre,massive,masterpiece,material,materialistic,maternity,mating,maximal,maximum,maze,meaning,measles,mediate,mediator,medication,medieval,mediocre,meditate,meditation,mellow,memoir,menace,menacing,mention,merciful,merciless,Mercury,mercy,merge,merger,merit,metabolic,metabolism,metallurgy,metaphor,meteorite,microbe,microorganism,migrant,migrate,migration,mild,mileage,millennium,mine,miner,mineral,mingle,miniature,minimal,minimally,minimize,minimum,minor,minority,minting,minute,miscellaneous,mischief,mischievous,mislead,misleading,mission,missionary,mobile,mobility,mobilize,mock,mockery,moderate,moderation,modern,modernity,modernization,modernize,modest,modification,modify,moist,moisten,moisture,mold,molecule,momentary,monarch,monarchy,monetary,monitor,monopolize,monopoly,monotone,monotonous,monument,monumental,moral,morality,mortal,mortality,mortgage,mosquito,moss,moth,motivate,motivation,motive,motorway,mournful,movable,muddle,muddy,mule,multiple,multiply,mumble,mummy,mutter,mutual,mutuality,mutually,myth,mythical,naive,narrative,narrowly,nationalize,native,nausea,nauseate,nauseous,navigate,navigation,negligence,negligent,negotiable,negotiate,negotiation,neighborhood,Neptune,nerve,nervous,neuron,nevertheless,nitrogen,nobility,noble,nominate,nomination,nominee,nonessential,nonetheless,nostril,nosy,note,noticeable,noticeably,notification,notify,notoriety,notorious,nourish,nourishment,novel,novelty,numb,numeral,numerous,nursery,nurture,nutrient,nutrition,nutritional,nutritious,obedience,obedient,obese,obesity,obey,objective,objectively,obligate,obligatory,obscure,obscurity,observance,observant,observation,observe,obsessed,obsession,obstruction,obstructive,obtain,obvious,occupancy,occupant,occupy,occur,odd,odor,offend,offense,offensive,offset,offspring,ominous,omission,omit,ongoing,onlooker,opaque,opponent,oppose,opposite,opposition,oppress,oppression,oppressive,opt,optimism,optimist,optimistic,option,optional,oral,orbit,orbital,ordeal,ordinary,organ,organic,organism,origin,original,originate,originator,ornament,ornamental,orphan,orthodox,outburst,outcast,outcome,outdated,outgoing,outlet,outlive,outpace,output,outrun,outset,outsmart,outsource,outstanding,outweigh,overall,overcast,overcome,overdue,overestimate,overfishing,overhaul,overlap,overload,overlook,overly,overplay,overpower,overrate,oversee,oversight,overstate,overtake,overthrow,owl,oxygen,oyster,pact,pageant,painkiller,pandemic,panorama,paradox,paradoxical,parallel,paralysis,paralyze,paramount,paranoia,paranoid,paraphrase,parasite,parasitic,pardon,parody,partial,partially,participant,participate,participation,particular,partition,passable,passion,passionate,pastime,pasture,paternity,pathetic,patriot,patriotic,patriotism,patron,patronage,pavilion,paycheck,peak,peasant,peculiar,peculiarity,pedestrian,peer,pending,penetrating,penetration,pension,perceive,perception,perch,perilous,perimeter,perish,perishable,permanent,permanently,permit,perpetual,perpetuity,persistence,personnel,perspective,perspiration,perspire,pessimistic,pesticide,petition,petroleum,petty,pharmaceutical,pharmacy,phase,PhD,phobia,phonetic,phosphorus,phrase,pierce,piety,pile,pilgrim,pilgrimage,pillar,pinch,pine,pinpoint,pioneer,pioneering,pious,piracy,pirate,pitiful,plague,plain,plaintiff,plantation,plaster,plea,plead,plentiful,plot,pluck,plumbing,plump,plural,Pluto,poach,poacher,poaching,poisonous,politeness,poll,pollen,pollutant,pollute,pollution,populate,population,populous,portion,portrait,portray,portrayal,pose,possess,possession,possessive,posture,potency,potent,potential,potentially,potter,pottery,poverty,practical,praise,precede,precedent,preceding,precise,precisely,precision,preclude,preclusion,preconceived,precondition,predate,predator,predatory,predict,predictable,prediction,preferable,preference,pregnancy,pregnant,preliminary,premature,premise,premium,preoccupied,prerequisite,prescribe,prescription,preservation,preservative,preserve,prestigious,presume,presumption,pretend,pretense,pretension,pretext,prevail,prevalence,prevent,prey,priest,primarily,primary,primate,prime,primitive,prior,prioritize,priority,private,privatization,privatize,privilege,privileged,probability,probable,probation,probe,problematic,procedure,proceed,procession,proclaim,proclamation,produce,productive,productivity,profess,profession,professional,proficiency,proficient,profoundly,prohibition,project,projection,prologue,prolong,prominence,promote,promotion,promotional,prompt,promptly,pronounce,pronunciation,proof,propel,proper,property,proponent,proportion,proportional,propulsion,prosecute,prosecution,prospect,prospective,prosper,prosperous,protect,protection,protective,protein,protocol,prototype,prove,proverb,province,provincial,provisional,provocation,provocative,publication,publicity,publicize,publish,pulse,punctual,punctuality,pursue,pursuit,quaint,qualification,qualified,qualify,quartz,quest,question,questionable,questionnaire,quota,quotation,quote,radiation,radical,radioactivity,radius,rage,raid,rainfall,raise,rally,ram,rampage,range,ranger,rapid,rapidity,rash,rating,ratio,ration,rational,readable,reap,rebel,rebellion,rebellious,rebound,recall,recede,receive,reception,receptive,recess,recession,recipient,recital,reckon,recognition,recognizable,recognize,recollect,recollection,reconciliation,reconstruct,recover,recreation,recruit,recruitment,rectangle,rectangular,recur,recurrent,redeem,reduce,reduction,redundancy,refer,referee,reference,referral,refine,refined,refinement,reflex,reforestation,refuge,refugee,refund,refuse,register,registration,regulate,regulation,rehearsal,rehearse,reign,reindeer,reinforcement,reject,rejection,rejoice,relative,relatively,relaxed,relay,release,relevance,relevant,reliability,reliable,reliably,relic,relief,relieve,relocate,relocation,reluctance,remainder,remains,remarkable,remarkably,remind,reminder,reminiscence,reminiscent,remodel,remorse,remorseful,remote,removal,remove,renew,renewable,renewable energy,renewal,renounce,renovate,renovation,renunciation,repeal,repel,replenish,replica,replicate,represent,representation,representative,reprimand,reproduce,reproduction,reproductive,reptile,reputable,reputation,require,requirement,resemblance,resentful,residence,residency,resident,residential,resign,resignation,resilience,resin,resist,resistance,resistant,resistible,resolute,resolve,resort,respect,respondent,restless,restrict,restriction,resume,resumption,resurgence,retail,retailer,retention,retrace,retreat,retrieval,returnee,reveal,revelation,reversible,revise,revision,revitalization,revitalize,revival,revive,revoke,revolt,revolution,revolve,rhetoric,rhetorical,rhinoceros,rib,ridicule,ridiculous,righteous,rigidity,rigorous,riot,ripe,ripen,rise,rite,ritual,rival,rivalry,roam,robbery,roster,rot,rotate,rotten,routine,routinely,row,rubbish,rudeness,ruin,runway,rust,rusty,ruthless,sacred,sacrifice,safari,safeguard,salmon,salute,sanctuary,sane,sanitary,sanitation,sanitize,satellite,satisfactory,saturate,Saturn,savage,scam,scan,scant,scanty,scarce,scatter,scenery,scheme,scope,scorn,scrap,scrape,scratch,script,scrub,scrutiny,sculpture,scurvy,seabed,seal,secluded,seclusion,sector,secure,secured,security,segment,seize,seizure,select,selection,selective,Senate,sensation,sensational,sensitive,sensitivity,sentence,sentimental,sequel,serene,sermon,session,settle,settlement,settler,severe,sewage,sewer,shake-up,shallow,shard,shatter,shelter,shield,shift,shipwreck,shortage,shortfall,short-term,shove,showdown,shred,shriek,shrink,shrinkage,shrug,shuttle,sibling,sicken,signature,significance,significant,signify,similarly,simmer,simulate,simulation,simultaneous,simultaneously,sin,sincere,sincerely,sincerity,sinful,singular,sinister,sizzle,skeptical,skepticism,skillful,skim,skull,slack,slam,slant,slaughter,slavery,slight,sluggish,slump,sly,smash,smooth,smuggle,smuggler,snatch,sneak,sneeze,soak,soar,sob,sober,sobriety,sociable,socket,soil,solar power,solemn,solemnity,solemnly,solitary,solitude,solstice,soluble,solution,solve,sonar,soothe,sophisticated,sophistication,soybean,spacecraft,spaceship,spacious,spark,sparkle,sparrow,species,specimen,spectacle,spectacular,spectator,speculate,speculation,spell,sperm,sphere,spine,spite,spiteful,spleen,splinter,spoil,spoiled,spoken,spontaneity,spotless,sprain,sprout,square,squid,stability,stabilize,stable,stack,stagger,stain,stale,stamina,standstill,startle,starvation,starve,static,stationary,statistical,statistics,steep,steer,stem,sterile,sterilize,stern,stimulate,stimulation,stimulus,stingy,stock,stoically,stopover,storage,storehouse,stout,straightforward,strain,strand,strange,strangle,strategic,strategy,stray,strengthen,strenuous,stress,strict,striking,strive,stroke,stroll,structure,stubborn,stumble,stunned,stunning,stunt,sturdy,subject,subjective,sublime,submerge,submission,submit,subordinate,subscribe,subscription,subsequent,subsequently,subsidize,subsidy,subsist,subsistence,substance,substantial,substantially,substitute,substitution,subtlety,subtract,subtraction,subzero,succeed,succession,successive,successor,sue,sufficient,sufficiently,suffocate,suggest,suit,suitable,suite,sulfur,sulfuric acid,summit,summon,superfluous,superior,supernatural,superstition,superstitious,supervise,supervision,supervisor,supplement,supplementary,supporter,suppression,supremacy,supreme,surcharge,surgery,surrender,surround,surrounding,surveillance,survey,survive,suspect,suspend,suspension,suspicion,suspicious,sustain,sustainability,sustainable,sustenance,swamp,swap,swarm,sway,sweat,sweep,sweeping,swell,swerve,swift,swiftly,swindle,sympathetic,sympathize,sympathy,symptom,synchronize,syndrome,synthesis,synthesize,tackle,tactical,tactics,taint,tame,tamed,tariff,tease,technical,technically,technique,tedium,temper,temperament,temperamental,temporarily,temporary,tempt,temptation,tempting,tenant,tender,tense,tension,tentatively,terminate,termination,termite,terrain,terrestrial,terrify,territorial,territory,testament,testify,texture,thaw,theft,thermostat,thesis,thief,thigh,thorn,thorough,threat,threaten,thrive,throne,thrust,tickle,timetable,timid,timidity,tip,token,tolerable,tolerance,tolerant,tolerate,toll,toll-free,tomb,torch,torment,tornado,torture,touchy,tough,toxic,toxin,trace,traditional,trafficking,tragedy,tragic,trait,traitor,trance,tranquil,transaction,transcribe,transcript,transcription,transform,transformation,transient,transitional,transmission,transmit,transparency,transparent,transplant,trauma,traumatic,treacherous,treaty,tremble,tremendous,tremendously,tremor,trespass,trigger,trim,trip,triumph,triumphant,tropic,tropical,tropical rain forest,tuition,tuition fee,tumble,tuna,turtle,twist,typical,typically,typify,tyranny,tyrant,ultimate,ultimately,unanimously,unavoidably,unbearable,unbelievable,unbiased,uncanny,unclear,unconditional,unconquerable,unconventional,uncover,undamaged,undeniable,underestimate,underfed,undergo,undergraduate,underlie,underlying,underrate,understate,unearth,unemployment,unethical,unfold,unfurnished,union,unlawful,unlimited,unorthodox,unperturbed,unpleasant,unravel,unreasonable,unsound,unveil,unwarranted,unwholesome,unwittingly,upbringing,upcoming,update,updated,upgrade,upheaval,uphold,uplifting,uproar,uproot,upscale,upside,uptight,upturn,Uranus,urge,urgency,urgent,utensil,utility,utilize,utter,utterance,vacancy,vacant,vacate,vaccinate,vaccine,vacuum,vague,vain,valid,validate,validity,vandalism,vandalize,vanish,vanity,variable,variation,vary,vault,vegetation,vein,venture,venue,Venus,verbal,verge,verification,verify,vertebrate,vertical,vessel,viable,vibrant,vibrate,vibration,vicinity,victorious,victory,viewpoint,vigilance,vigilant,vigor,violate,violation,viral,virtual,virtually,virus,visible,vital,vitality,vivid,vocal,vocation,void,volcanic,volcano,vomit,voucher,vulgar,vulnerability,vulture,wag,walnut,wander,ward,warehouse,warranted,warranty,warrior,waver,weaken,wealthy,weaponry,weapons,weariness,weary,welfare,well-being,well-informed,wetland,wheat,wholesale,wholesaler,wholesome,widespread,width,wield,wild,wilderness,wildfire,withdraw,withdrawal,wither,witness,witty,workforce,workout,workshop,worsen,worship,wreck,wreckage,wretched,wrinkle,wrist,written,yardstick,yearn,yearning,yield,zinc,assess,boast,bribe,cease,coincide,collide,compensate,compile,comply,conceal,condemn,confine,conform,confront,contaminate,contradict,convict,curb,deceive,decay,dedicate,deduct,defy,demolish,deny,deprive,designate,deteriorate,devastate,devise,dictate,diminish,discard,disclose,dismiss,disperse,disrupt,distort,divert,dominate,embrace,encounter,endorse,endure,enforce,enhance,erode,evacuate,exaggerate,exempt,expel,exploit,forge,halt,hinder,imitate,impose,inherit,inspect,interrogate,manipulate,mimic,mourn,neglect,obstruct,penetrate,persist,plunge,prohibit,provoke,reconcile,refrain,reinforce,resent,restrain,retain,retrieve,scrutinize,suppress,surpass,undermine,withstand,ancestor,anecdote,apprentice,asset,breakthrough,burden,casualty,coalition,commodity,compliment,consensus,conspiracy,controversy,corruption,criterion,custody,deficit,deficiency,descendant,dilemma,disposal,drawback,epidemic,famine,fatigue,flaw,fraud,friction,habitat,hostage,hygiene,incentive,inmate,integrity,legislation,liability,milestone,nuisance,obligation,obstacle,outbreak,patent,peril,pledge,precaution,predecessor,prejudice,prestige,prosperity,ransom,remedy,remnant,revenue,sanction,scarcity,setback,skeptic,surplus,testimony,transition,arrogant,authentic,bleak,chronic,coherent,compulsory,contagious,credible,crucial,cunning,defective,deliberate,dubious,durable,eligible,eloquent,exotic,explicit,extravagant,feasible,fierce,frail,futile,genuine,hazardous,hostile,humid,impartial,indifferent,inevitable,infamous,intact,intricate,lenient,mandatory,mundane,notable,obsolete,obstinate,persistent,prevalent,profound,prominent,prone,reckless,redundant,reluctant,resilient,rigid,shrewd,spontaneous,stagnant,subtle,superficial,tedious,tentative,trivial,unanimous,vicious,vigorous,vulnerable,act on,act out,act up,add up,add up to,adhere to,air out,answer for,as a result,attend to,back down,back off,back up,bank on,be drawn into,be engaged in,be engaged to,bear with,bet on,blast off,blow over,blow up,bottom out,bounce back,branch off,branch out,break away from,break down,break in,break in on,break off,break out,break up,bring off,bring on,bring out,bring up,brush off,build up,burn off,burn out,buy out,buy up,call for,call off,call on,carry away,carry out,carry over,carry through,cast out,catch on,catch up on,check off,check up on,chip in,clean out,clear out,cling to,close in,come along,come before,come by,come down to,come down with,come into,come off,come out,come through,compensate for,consist of,contend with,cope with,cough up,count for,count on,cover for,cover up,crack up,cross out,cry out,cut back on,cut in,deal in,deal out,deal with,derive from,die down,dish out,dispose of,do away with,doze off,drag on,drag out,draw on,draw up,dream up,drive away,drive off,drive out,drive up,dry up,ease into,eat up,endear A to B,face off,fall apart,fall away,fall back on,fall down,fall for,fall off,fall on,fall through,fall under,feed off,feed on,feel for,feel out,figure on,fill in,fill in for,fire up,fix up,flag down,follow up,force down,free up,gear up,get around,get at,get away with,get by,get divorced,get down to,get in on,get into,get on with,get rid of,get soaking wet,give away,give in,give off,give out,give over,give up,go along with,go astray,go at,go back on,go by,go for,go over,go through,go through with,go under,grow into,grow on,grow out of,hammer out,hand in,hand off,hang around,hang on,hang onto,happen on,happen upon,head off,head off to,head out,hold back,hold down,hold off,hold out,hold over,hold up,in acknowledgment of,in bulk,jump at,keep up,keep up with,kick around,kick back,kick in,kick off,knock down,laugh at,lay down,lay into,lay off,leave off,leave out,let down,let off,let out,let up,level off,lift off,live down,live on,live up to,lock A in B,look down on,look out for,look over,look up to,lose control,make a mockery of,make away with,make do with,make off with,make out,make over,make up,make up for,map out,mark down,mark out,mark up,measure up to,meet with,mess with,miss out,narrow down,nod off,on purpose,opt for,out of date,pack up,pass as,pass down,pass for,pass off,pass on,pass out,pass over,pass up,pay heed to,pay off,phase out,pick over,pick through,pile in,pile up,pin down,pitch in,play down,play out,play up,point to,press for,prey on,pull back,pull in,pull off,pull over,pull through,pull up,push for,put forth,put forward,put in,put out,put through,put up with,rack up,relate to,rip off,rise above,roll down,roll in,roll up,rough up,round off,round out,round up,rub in,rule out,run down,run out,run through,scale down,scale up,scoop up,scratch out,see about,see through,sell out,send for,send out for,set aside,set back,set down,set down roots,set in,set off,set out,set out to do,set up,settle down,settle for,settle in,shake up,shape up,shove aside,shove off,show up,shut out,sign out,single out,sink in,sit by,sit in on,size up,skim over,slip by,slip off,slip on,smooth over,speak for,spell out,split up,spring from,spring up,stack up,stand by,stand down,stand out,stand over,stand up to,stay off,stem from,step down,step out,step up,stick around,stick by,stick up for,stick with,stir up,stop off,stop over,stop up,straighten out,stumble across,stumble on,sum up,take apart,take in,take off,take on,take to,take up,talk A into doing,talk A out of doing,talk down,talk up,tear down,tell off,tell on,think of,think up,throw away,throw off,throw up,tie up,tighten up,tip over,touch on,touch up,track down,try out,tuck away,tuck in,tune in,tune up,turn around,turn away,turn down,turn in,turn out,turn over,turn to,turn up,want for,wash away,wash down,watch over,water down,wave off,wear off,weigh on,whip up,win over,wind up,wipe out,without fail,work out,wrap up,wrestle with,write back,write down`.split(','));
// 接頭語(p)・接尾語(s)。種類|つづり|意味|意味の漢字のよみ|付いている単語
const AFFIX = `p|un|否定|ひてい|unemployment,unbearable,unbelievable,unbiased,unclear,unconditional,unconquerable,unconventional,undamaged,undeniable,unethical,unfurnished,unlawful,unlimited,unorthodox,unperturbed,unpleasant,unreasonable,unsound,unwarranted,unwholesome,unavoidably,unwittingly
p|un|元に戻す・逆にする|もと,もど,ぎゃく|uncover,unearth,unfold,unravel,unveil
p|under|下に|した|undermine,underlie,underlying
p|under|少なすぎる|すく|underestimate,underrate,understate,underfed
p|in|否定|ひてい|infamous,infamy,inaccurate,inadequate,inanimate,inappropriate,inaudible,incessant,incessantly,incompetent,incomprehensible,inconsiderate,incredible,incredibly,incurable,indefinite,indefinitely,indifferent,indifference,indispensable,indisputable,inedible,inefficient,ineligible,inept,inevitable,inevitably,inexpensive,infinite,infinity,inflexible,inhospitable,insane,insensitive,insoluble,insufficient,intact,intolerable,invalid,invaluable,invariable,invariably,invincible,invisible,indigestion,inefficiency,inequality,infertility,insanity,instability,insomnia
p|in|中に|なか|include,inclusion,inclusive,inclusively,incorporate,inhale,inhalation,inflate,inflation,influx,inject,injection,inscription,insight,insightful,inspect,inspection,inspector,inspire,inspiration,instill,intake,intrude,intruder,invade,invasion,invasive,ingest,inhabit,inhabitant,input,inmate,inland,innate,inherent,inherently
p|il|否定|ひてい|illiteracy,illegal,illegally,illegible,illegitimate,illiterate,illogical
p|im|否定|ひてい|immortality,immortal,immeasurable,immovable,impartial,impassable,impasse,impersonal,impotent,impractical,improper
p|im|中に・上に|なか,うえ|immerse,immersion,immigrate,immigrant,immigration,impose,imposition,impress,impression,imprison,imprisonment
p|ir|否定|ひてい|irrational,irrelevant,irresistible,irresolute,irreversible
p|non|否定|ひてい|nonessential
p|dis|否定・逆にする|ひてい,ぎゃく|discredit,dislike,disown,disprove,disregard,disagreement,disadvantage,discontent,disobedient,disorder,disorderly,discourage,discouraging,disappointing,disarm,disarmament,disclose,disclosure,discover,dismantle,disgust,disgrace
p|dis|離れて・ばらばらに|はな|dismiss,dismissal,dispel,disperse,disrupt,disruption,disruptive,dissolve,dissolution,distort,distortion,distract,distraction,distribute,displace,displacement,dislocate,disband,discard,discharge,discord,discern,discernible,distant
p|di|離れて|はな|divert,diversion,diverge
p|de|下へ|した|decline,decrease,degrade,degradation,demote,demotion,depression,depressed,descend,descent,descendant,demolish,despise,dejected
p|de|離す・取り除く・元に戻す|はな,と,のぞ,もと,もど|decipher,decode,deflate,deflation,deforestation,dehydration,dehydrated,deport,deduct,deduction,detach,detachment,detached,detachable,depart,departure,deflect,deflection,detour,deprive,devalue,deplete,devious
p|ab|離れて|はな|abnormal,abnormality,abuse,abusive,abstain
p|se|離れて|はな|select,selection,secluded,seclusion
p|anti|反対・対抗する|はんたい,たいこう|antibiotic,antioxidant,antidote
p|contra|反対に|はんたい|contradict,contradiction,contradictory
p|counter|対になる・反対の|つい,はんたい|counterpart,counterfeit
p|ob|さえぎって||obstruct,obstruction,obstructive,obstacle
p|op|逆らって・押しつけて|さか,お|oppose,opponent,opposition,opposite,oppress,oppression,oppressive
p|with|離れて・逆らって|はな,さか|withstand,withdraw,withdrawal
p|mal|悪い|わる|malnutrition
p|mis|誤って・悪い|あやま,わる|mislead,misleading,mischief,mischievous
p|auto|自分の・自分で|じぶん,じぶん|autobiography,autograph,autonomy,autonomous
p|bio|生命・生物|せいめい,せいぶつ|biodiesel,biodiversity,biography,biographical
p|eco|環境|かんきょう|ecosystem
p|astro|星|ほし|astronaut,astronomer,astronomy
p|hydro|水|みず|hydroelectricity,hydrogen,hydropower
p|micro|とても小さい|ちい|microorganism
p|mono|1つの||monopolize,monopoly,monotone,monotonous
p|bi|2つの||bilingual
p|multi|多くの|おお|multiply,multiple
p|pan|すべての||pandemic,panorama
p|equi|等しい|ひと|equivalent,equivalence
p|co|共に|とも|coworker,cooperate,cooperation,cooperative,coincide,coincidence,coherent,coherence
p|com|共に・合わせて|とも,あ|combat,commotion,compassion,compassionate,compatible,compete,competition,competitor,competitive,complicate,complicated,complication,component,compose,composed,compound,compress,compression,compare,comparison,comparable
p|con|共に・合わせて|とも,あ|conform,confront,confrontation,congregate,congregation,Congress,conference,confer,consensus,consent,consolidate,consolidation,conspire,conspiracy,conspirator,constellation,constitute,constitution,contagion,contagious,context,contemporary,convene,convention,converge,convergence,conflict,congested,congestion,consecutive,contract
p|col|共に|とも|collaborate,collaboration,collapse,collide,collision,colleague
p|cor|共に・互いに|とも,たが|correlate,correlation,correlative,correspondence,correspondent
p|syn|共に・合わせて|とも,あ|synchronize,synthesize,synthesis,syndrome
p|sym|共に・同じに|とも,おな|sympathize,sympathy,sympathetic
p|em|中に入れる・~にする|なか,い|embrace,embark,empower,empowerment,empathize,empathy
p|en|中に入れる・~にする|なか,い|enact,enactment,encase,enclose,enclosure,encode,encourage,endanger,endangered,enforce,enforcement,enlarge,enlist,enrage,enrich,enrichment,enroll,enrollment,ensure,entangle,entanglement,entitle,entitlement,entrust,envision
p|ad|~の方へ|ほう|adapt,adaptation,adjacent,adhesive,adopt,adoption
p|ac|~の方へ|ほう|accelerate,accumulate,accumulation
p|al|~の方へ|ほう|allocate,allocation
p|at|~の方へ|ほう|attach,attain,attract,attribute
p|ex|外へ|そと|exclaim,exclamation,exclude,exclusive,exclusively,exhale,expel,expulsion,expose,exposure,extract,excavate,excavation,exceed,excess,excessive,excessively,exempt,exemption,exception,exceptional,exceptionally,expire,expiration,excerpt,extend,extension,extensive
p|e|外へ|そと|eject,ejection,elicit,eliminate,elimination,eloquent,eloquence,emerge,emergence,emigrate,emigrant,emigration,emit,emission,emissary,eradicate,eradication,erupt,eruption,evacuate,evacuation,evade,evasion,evasive,evaporate,evaporation,evoke
p|extra|範囲を越えて|はんい,こ|extravagant,extravagantly
p|inter|間に・互いに|あいだ,たが|interact,interaction,interfere,interference,interrupt,interruption,intersect,intersection,intervene,intervention,intermediary,intermediate,intermittent,intermittently
p|trans|越えて・別の状態へ|こ,べつ,じょうたい|transcribe,transcript,transcription,transform,transformation,transmit,transmission,transplant,transition,transitional,transaction,transparent,transparency,transient
p|per|通して・ずっと|とお|persist,persistence,persistent,permanent,permanently,perspective,perspire,perspiration
p|dia|横切って・通して|よこぎ,とお|diameter,diagonal,diagonally
p|peri|周りの|まわ|perimeter
p|circum|周りの|まわ|circumstance
p|para|そばに・並んで|なら|paraphrase,parasite,parasitic,parallel
p|epi|~の間に・上に|あいだ,うえ|epidemic
p|fore|前もって|まえ|foresee,foretell,forecast,foresight
p|pre|前に・前もって|まえ,まえ|precede,preceding,precedent,preclude,preclusion,predate,predict,prediction,predictable,prescribe,prescription,prevent,precaution,predecessor,preconceived,precondition,preference,preferable,preliminary,premature,preoccupied,prerequisite,preserve,preservation,preservative,presume,presumption,prejudice
p|pro|前へ|まえ|proceed,procedure,procession,proclaim,proclamation,project,projection,prolong,promote,promotion,promotional,propel,propulsion,produce,productive,prologue,prominent,prominence,prospect,prospective,protect,protection,protective,provoke,provocation,provocative,proponent
p|proto|最初の|さいしょ|prototype
p|post|後に|あと|postpone
p|re|再び・元へ|ふたた,もと|reconstruct,reproduce,reproduction,reproductive,refund,renew,renewal,renewable,renovate,renovation,relocate,relocation,remodel,resume,resumption,retrace,revise,revision,revitalize,revitalization,revive,revival,recreation,reforestation,reinforce,reinforcement,replenish,returnee,recall,recollect,recollection,recognize,recognition,recognizable,reconcile,reconciliation,recover,recur,recurrent,reversible,resurgence,remind,reminder
p|re|後ろへ・はね返して|うし,かえ|recede,recession,reject,rejection,repel,retreat,retrieve,retrieval,revoke,rebound,retain,retention,resilient,resilience,reflex,repeal
p|sub|下に|した|submerge,submit,submission,subscribe,subscription,subordinate,subtract,subtraction,subzero
p|sup|下から・下へ|した,した|suppress,suppression,supporter
p|sus|下から・下に|した,した|suspend,suspension,sustain,sustainable,sustainability,sustenance
p|hypo|下に|した|hypothesis,hypothetical,hypodermic
p|infra|下の|した|infrastructure
p|super|上に・越えて|うえ,こ|supervise,supervision,supervisor,supernatural,superficial,superfluous
p|sur|上に・越えて|うえ,こ|surpass,surplus,surcharge,survive,survey,surveillance
p|over|~しすぎる||overestimate,overload,overplay,overrate,overstate,overfishing
p|over|上に・越えて|うえ,こ|overcome,overlap,oversee,oversight,overtake,overthrow,overcast,overpower,overdue
p|out|~より上回って|うわまわ|outlive,outpace,outrun,outsmart,outweigh
p|out|外へ・外の|そと,そと|outbreak,outburst,outcast,outcome,outlet,output,outgoing,outstanding,outsource
p|up|上へ|うえ|upgrade,uphold,uproot,upbringing,upheaval,upside,upturn,uplifting,upscale
s|able|~できる・~に値する|あたい|durable,inevitable,notable,acceptable,admirable,adorable,affordable,applicable,arguable,available,bearable,commendable,comparable,considerable,curable,debatable,deniable,dependable,detachable,detectable,dispensable,disposable,endurable,identifiable,immeasurable,immovable,impassable,incurable,indispensable,indisputable,intolerable,invaluable,invariable,justifiable,movable,negotiable,noticeable,passable,perishable,predictable,preferable,questionable,readable,recognizable,reliable,remarkable,renewable,sustainable,tolerable,unbearable,unbelievable,unconquerable,undeniable,variable
s|able|~の性質がある|せいしつ|charitable,knowledgeable,reputable,sociable,unreasonable,suitable
s|ible|~できる・~しやすい||credible,audible,comprehensible,discernible,flexible,illegible,inaudible,incomprehensible,incredible,inedible,inflexible,intelligible,invincible,invisible,irresistible,irreversible,legible,resistible,reversible,visible
s|ful|~に満ちた・~の性質がある|み,せいしつ|blissful,deceitful,dreadful,dutiful,faithful,harmful,insightful,lawful,merciful,mournful,pitiful,plentiful,remorseful,resentful,sinful,skillful,spiteful,unlawful
s|less|~がない||reckless,aimless,boundless,ceaseless,lifeless,merciless,restless,ruthless,spotless
s|some|~の性質がある|せいしつ|unwholesome,wholesome
s|ish|~のような||sluggish
s|ive|~する性質がある|せいしつ|defective,abusive,adhesive,administrative,aggressive,appreciative,apprehensive,assertive,attentive,combative,commemorative,competitive,comprehensive,conclusive,conservative,cooperative,correlative,corrosive,cumulative,deceptive,decisive,digestive,disruptive,effective,evasive,excessive,exclusive,extensive,impressive,impulsive,incisive,inclusive,indicative,inexpensive,informative,innovative,insensitive,intensive,invasive,inventive,legislative,manipulative,obstructive,offensive,oppressive,possessive,productive,prospective,protective,provocative,receptive,reproductive,selective,sensitive,successive
s|ous|~に満ちた・~の性質がある|み,せいしつ|contagious,hazardous,infamous,outrageous,vicious,vigorous,anxious,autonomous,cautious,conscientious,courageous,courteous,disastrous,envious,fictitious,furious,generous,gracious,infectious,luxurious,malicious,mischievous,monotonous,nauseous,nervous,ominous,perilous,poisonous,populous,prestigious,prosperous,rebellious,ridiculous,rigorous,spacious,superstitious,suspicious,treacherous,victorious
s|ical|~の・~に関する|かん|analytical,biographical,botanical,clerical,clinical,critical,cynical,ethical,fanatical,hypocritical,hypothetical,hysterical,illogical,impractical,logical,mythical,paradoxical,pharmaceutical,practical,rhetorical,skeptical,statistical,tactical,technical,tropical,typical,unethical
s|ical|~の・~に関する|かん|chronological
s|ial|~の・~に関する|かん|beneficial,colonial,confidential,controversial,essential,financial,industrial,influential,nonessential,potential,provincial,residential,substantial,terrestrial,territorial
s|al|~の・~に関する|かん|abnormal,agricultural,behavioral,bilingual,brutal,communal,conditional,continental,continual,conventional,detrimental,exceptional,fatal,fictional,formal,functional,fundamental,gravitational,habitual,horizontal,impersonal,institutional,instrumental,intentional,irrational,literal,maximal,minimal,monumental,nutritional,optional,orbital,original,ornamental,professional,promotional,proportional,provisional,rational,sensational,sentimental,supernatural,temperamental,traditional,transitional,unconditional,unconventional,verbal,vocal
s|ic|~の・~に関する|かん|acoustic,catastrophic,chaotic,climatic,dynamic,ecstatic,energetic,enthusiastic,genetic,idealistic,ironic,majestic,manic,materialistic,metabolic,optimistic,organic,parasitic,patriotic,pessimistic,phonetic,problematic,strategic,sympathetic,toxic,tragic,traumatic,volcanic
s|ary|~の・~に関する|かん|complementary,complimentary,customary,evolutionary,hereditary,momentary,monetary,supplementary
s|ory|~の性質がある|せいしつ|compulsory,mandatory,contradictory,discriminatory,obligatory,predatory,satisfactory
s|ate|~の性質がある|せいしつ|compassionate,considerate,inconsiderate,fortunate,passionate
s|ant|~している・~の性質がある|せいしつ|abundant,stagnant,defiant,dominant,hesitant,ignorant,observant,resistant,tolerant,triumphant,unpleasant,vibrant,significant
s|ent|~している・~の性質がある|せいしつ|persistent,prevalent,coherent,indifferent,consistent,insistent,obedient,disobedient,insufficient,sufficient,indulgent,recurrent
s|ly|~の性質がある|せいしつ|costly,cowardly,deadly,disorderly
s|y|~の多い・~の性質がある|おお,せいしつ|blurry,bulky,crafty,crispy,faulty,filthy,gloomy,glossy,hasty,muddy,nosy,rusty,touchy,wealthy,witty,drowsy,fussy,scanty
s|tion|~すること(名詞にする)|めいし|corruption,legislation,obligation,transition,abolition,abortion,absorption,abstraction,acclamation,accommodation,accumulation,accusation,activation,adaptation,addiction,administration,admiration,admonition,adoption,adoration,affliction,aggravation,agitation,alienation,allegation,allocation,alteration,annotation,application,appreciation,aspiration,assertion,association,assumption,authorization,centralization,certification,cessation,circulation,citation,classification,collaboration,commemoration,commendation,compensation,competition,compilation,complication,condemnation,condensation,confirmation,confrontation,congestion,congregation,conservation,consideration,consolation,consolidation,constitution,consultation,consumption,contamination,contemplation,contention,contradiction,contribution,convention,conviction,cooperation,corporation,correlation,cultivation,deception,declaration,dedication,deduction,definition,deflation,deflection,deforestation,degradation,dehydration,delegation,deliberation,demotion,depiction,designation,destination,detection,detention,devastation,dictation,digestion,dilution,discrimination,disruption,dissolution,distinction,distortion,distraction,domestication,domination,donation,duplication,ejection,elaboration,elevation,elimination,emigration,emulation,equation,eradication,eruption,estimation,evacuation,evaluation,evaporation,evolution,exaggeration,excavation,exception,exclamation,execution,exemption,exertion,expiration,exploitation,extermination,extinction,fabrication,falsification,fascination,frustration,generalization,generation,gravitation,hesitation,hibernation,humiliation,identification,ignition,illustration,imitation,immigration,implementation,implication,imposition,improvisation,inclination,indication,indigestion,industrialization,infection,inflammation,inflation,inhalation,inhibition,injection,innovation,inscription,inspection,inspiration,instigation,institution,integration,intention,interaction,interrogation,interruption,intersection,intervention,intimidation,invention,investigation,irrigation,irritation,isolation,justification,limitation,manipulation,medication,meditation,migration,moderation,modernization,modification,motivation,navigation,negotiation,nomination,notification,observation,obstruction,opposition,participation,penetration,perception,perspiration,plantation,pollution,population,prediction,prescription,preservation,presumption,privatization,proclamation,prohibition,projection,promotion,pronunciation,prosecution,protection,provocation,publication,qualification,quotation,radiation,reception,recognition,recollection,reconciliation,recreation,reduction,reforestation,registration,regulation,rejection,relocation,renovation,renunciation,representation,reproduction,reputation,resignation,restriction,resumption,retention,revelation,revitalization,revolution,selection,simulation,solution,sophistication,speculation,starvation,stimulation,subscription,substitution,subtraction,temptation,termination,transaction,transcription,transformation,variation,verification,vibration,violation
s|sion|~すること(名詞にする)|めいし|admission,apprehension,collision,commission,compression,compulsion,concession,concision,conclusion,confession,conversion,corrosion,depression,diversion,division,emission,erosion,evasion,explosion,expulsion,extension,immersion,impression,inclusion,invasion,obsession,omission,oppression,possession,precision,preclusion,pretension,procession,profession,propulsion,recession,revision,seclusion,submission,succession,supervision,suppression,suspension,tension,transmission
s|ion|~すること(名詞にする)|めいし|rebellion,fusion
s|ment|~すること・その結果(名詞にする)|けっか,めいし|accomplishment,acknowledgment,alignment,amendment,assessment,assignment,assortment,banishment,bewilderment,commencement,commitment,concealment,contentment,deployment,detachment,disagreement,disarmament,displacement,empowerment,enactment,enchantment,endorsement,endowment,enforcement,engagement,enrichment,enrollment,entanglement,entitlement,harassment,impairment,impediment,imprisonment,investment,involvement,nourishment,recruitment,refinement,reinforcement,requirement,settlement,unemployment
s|ness|~であること(名詞にする)|めいし|alertness,awareness,likeness,politeness,rudeness,weariness
s|ity|~であること(名詞にする)|めいし|ambiguity,liability,prosperity,scarcity,abnormality,anonymity,authenticity,availability,biodiversity,capability,captivity,clarity,credibility,curiosity,deformity,durability,eccentricity,eligibility,equality,fatality,feasibility,ferocity,fertility,futility,generosity,hospitality,hostility,humanity,humidity,immortality,immunity,inequality,infertility,infinity,insanity,instability,intensity,majority,minority,mobility,modernity,morality,mortality,mutuality,nobility,obesity,obscurity,peculiarity,priority,probability,productivity,publicity,punctuality,radioactivity,rapidity,reliability,rigidity,security,sensitivity,sincerity,solemnity,spontaneity,stability,sustainability,timidity,validity,vanity,vitality,vulnerability
s|ty|~であること(名詞にする)|めいし|casualty,frailty,loyalty,novelty,subtlety
s|ance|~すること・~であること(名詞にする)|めいし|grievance,abundance,acceptance,accordance,alliance,allowance,annoyance,appliance,arrogance,assurance,attendance,defiance,disturbance,dominance,endurance,fragrance,hindrance,ignorance,importance,inheritance,insurance,observance,relevance,reluctance,resemblance,resistance,significance,sustenance,tolerance,utterance,vigilance
s|ence|~すること・~であること(名詞にする)|めいし|adolescence,coherence,coincidence,competence,conference,convergence,correspondence,diligence,eloquence,emergence,equivalence,excellence,existence,incidence,indifference,indulgence,innocence,insistence,interference,negligence,obedience,persistence,preference,prevalence,prominence,reference,reminiscence,residence,resilience,resurgence,subsistence
s|ancy|~であること(名詞にする)|めいし|consultancy,infancy,occupancy,pregnancy,redundancy,vacancy
s|ency|~であること(名詞にする)|めいし|deficiency,consistency,decency,efficiency,fluency,inefficiency,potency,proficiency,residency,transparency,urgency
s|cy|~であること・~すること(名詞にする)|めいし|accuracy,bankruptcy,illiteracy,literacy,intimacy,advocacy,supremacy,piracy
s|ship|状態・関係|じょうたい,かんけい|censorship,internship,kinship
s|hood|状態・集まり|じょうたい,あつ|likelihood,neighborhood
s|tude|状態・度合い|じょうたい,どあ|altitude,gratitude,latitude,longitude,solitude
s|th|度合い(名詞にする)|どあ,めいし|breadth,width
s|ism|主義・考え方・行い|しゅぎ,かんが,かた,おこな|criticism,idealism,optimism,patriotism,skepticism,vandalism
s|logy|~学・研究|がく,けんきゅう|archaeology
s|graphy|書いたもの|か|biography,autobiography
s|cracy|~による支配|しはい|aristocracy
s|cide|殺すもの|ころ|pesticide
s|ist|~する人・~の考えの人|ひと,かんが,ひと|archaeologist,conservationist,lobbyist,optimist
s|er|~する人・~するもの|ひと|astronomer,bomber,commander,commuter,consumer,coworker,fertilizer,intruder,kidnapper,landscaper,manufacturer,miner,onlooker,painkiller,poacher,potter,ranger,reminder,retailer,settler,smuggler,supporter,wholesaler
s|or|~する人・~するもの|ひと|auditor,competitor,conspirator,contributor,creditor,debtor,dictator,editor,facilitator,inspector,investor,legislator,mediator,originator,spectator,successor,supervisor
s|ant|~する人・~するもの|ひと|antioxidant,applicant,attendant,contaminant,defendant,descendant,emigrant,immigrant,inhabitant,informant,migrant,occupant,participant,pollutant
s|ent|~する人・~するもの|ひと|correspondent,opponent,resident,respondent
s|ian|~する人|ひと|guardian
s|ary|~に関わる人|かか,ひと|beneficiary,missionary,intermediary
s|ee|~される人・~した人|ひと,ひと|amputee,nominee,referee,refugee,returnee
s|al|~すること(名詞にする)|めいし|disposal,approval,betrayal,dismissal,portrayal,recital,referral,rehearsal,removal,renewal,retrieval,revival,upheaval,withdrawal
s|al|~すること(名詞にする)|めいし|denial,burial
s|ure|~すること・~したもの(名詞にする)|めいし|closure,departure,disclosure,enclosure,exposure,moisture,procedure,seizure
s|age|~すること・量など(名詞にする)|りょう,めいし|coverage,drainage,leverage,mileage,shortage,shrinkage,storage,wreckage,sewage,patronage,pilgrimage
s|ery|行い・場所・もの(名詞にする)|おこな,ばしょ,めいし|bribery,flattery,forgery,mockery,pottery,robbery,slavery,scenery
s|ry|行い・もの(名詞にする)|おこな,めいし|artistry,rivalry,weaponry
s|ize|~にする・~化する(動詞にする)|か,どうし|scrutinize,agonize,authorize,centralize,characterize,colonize,criticize,empathize,emphasize,familiarize,formalize,generalize,immunize,industrialize,minimize,mobilize,modernize,monopolize,nationalize,prioritize,privatize,publicize,revitalize,sanitize,stabilize,sterilize,subsidize,sympathize,synchronize,synthesize,utilize,vandalize
s|ify|~にする・~化する(動詞にする)|か,どうし|amplify,certify,clarify,classify,falsify,glorify,horrify,identify,intensify,justify,magnify,modify,notify,qualify,signify,terrify,typify,verify
s|ate|~する・~にする(動詞にする)|どうし|accelerate,accumulate,alleviate,allocate,anticipate,compensate,confiscate,contaminate,dedicate,designate,deteriorate,devastate,dictate,dominate,evacuate,exaggerate,fluctuate,imitate,interrogate,manipulate,penetrate,accommodate,activate,advocate,aggravate,agitate,alienate,alternate,ameliorate,amputate,animate,annotate,appreciate,assimilate,associate,captivate,circulate,collaborate,commemorate,complicate,congregate,consolidate,contemplate,cooperate,cultivate,detonate,discriminate,dislocate,domesticate,donate,duplicate,elevate,eliminate,emigrate,emulate,eradicate,estimate,evaluate,evaporate,excavate,exterminate,fabricate,facilitate,fascinate,formulate,frustrate,fumigate,generate,germinate,graduate,gravitate,hesitate,hibernate,humiliate,illustrate,immigrate,incorporate,incriminate,indicate,infuriate,initiate,innovate,instigate,integrate,intimidate,investigate,irrigate,irritate,isolate,legislate,liberate,mediate,meditate,migrate,motivate,nauseate,navigate,negotiate,nominate,obligate,originate,overestimate,participate,populate,regulate,relocate,renovate,replicate,rotate,saturate,simulate,speculate,stimulate,suffocate,terminate,tolerate,underestimate,vacate,vaccinate,validate,vibrate,violate
s|en|~にする・~になる(動詞にする)|どうし|dampen,frighten,lessen,moisten,ripen,sicken,strengthen,threaten,weaken,worsen
s|ly|~に(副詞にする)|ふくし|abruptly,abundantly,accidentally,adequately,admittedly,adversely,aggressively,aimlessly,alternatively,anonymously,apparently,approximately,artificially,audibly,awkwardly,barely,cautiously,clinically,comparatively,consequently,consistently,conventionally,crudely,definitely,deliberately,desperately,diagonally,distinctly,divinely,drastically,earnestly,eccentrically,efficiently,elaborately,enormously,enthusiastically,ethnically,eventually,exceptionally,excessively,exclusively,extravagantly,fiercely,fortunately,genetically,illegally,immediately,immensely,impressively,incessantly,inclusively,incredibly,indefinitely,inevitably,inherently,intensively,intentionally,intermittently,invariably,ironically,literally,loyally,mainly,minimally,mutually,narrowly,noticeably,objectively,overly,partially,permanently,potentially,precisely,primarily,profoundly,promptly,relatively,reliably,remarkably,routinely,similarly,simultaneously,sincerely,solemnly,stoically,subsequently,substantially,sufficiently,swiftly,technically,temporarily,tentatively,tremendously,typically,ultimately,unanimously,unavoidably,unwittingly,virtually
s|wise|~のように||likewise`.split('\n').map(l => l.split('|'));
