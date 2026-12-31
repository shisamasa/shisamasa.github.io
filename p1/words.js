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
animate|~に生命を吹き込む、活気づける||せいめい,ふ,こ,かっき
annotate|~に注釈をつける||ちゅうしゃく
annoy|~をいらいらさせる||
applaud|~に拍手を送る||はくしゅ,おく
apply|申し込む、~を適用する||もう,こ,てきよう
appreciate|~を正しく評価する、感謝する||ただ,ひょうか,かんしゃ
argue|言い争う、~だと主張する||い,あらそ,しゅちょう
arise|(問題などが)生じる||もんだい,しょう
arouse|(感情など)を刺激する、呼び起こす||かんじょう,しげき,よ,お
ascend|(~を)登る、上昇する||のぼ,じょうしょう
ascertain|~を確かめる、突き止める||たし,つ,と
aspire|(~することを)熱望する||ねつぼう
assemble|~を組み立てる、集める||く,た,あつ
assert|~を断言する||だんげん
assign|~を割り当てる、任命する||わ,あ,にんめい
assimilate|(文化などに)同化する、~を吸収する||ぶんか,どうか,きゅうしゅう
associate|~を結びつけて考える、連想する||むす,かんが,れんそう
assort|~を分類する||ぶんるい
assume|~だと思い込む、仮定する||おも,こ,かてい
assure|~に保証する、請け合う||ほしょう,う,あ
attach|~を取りつける、添付する||と,てんぷ
attend|~に出席する||しゅっせき
attract|~を引きつける||ひ
attribute|~を(…の)せいにする||
authorize|~に権限を与える、許可する||けんげん,あた,きょか
avail|役に立つ||やく,た
ban|~を(法的に)禁止する||ほうてき,きんし
banish|~を追放する||ついほう
bark|(犬が)ほえる||いぬ
bear|~に耐える、(実)をつける||た,み
beckon|(~を)手招きする||てまね
beg|~に懇願する、物乞いをする||こんがん,ものご
behave|振る舞う||ふ,ま
betray|~を裏切る||うらぎ
bewilder|~を当惑させる||とうわく
bind|~を縛る、束縛する||しば,そくばく
blink|まばたきする||
block|~をふさぐ、遮る||さえぎ
blur|~をぼやけさせる||
boost|~を押し上げる、増大させる||お,あ,ぞうだい
bounce|弾む、跳ね返る||はず,は,かえ
bow|おじぎをする||
brace|(衝撃などに備えて)身構える||しょうげき,そな,みがま
brag|(~を)鼻にかける、自慢する||はな,じまん
breed|(動物が)子を産む、~を飼育する||どうぶつ,こ,う,しいく
browse|(本・店などを)ざっと見て回る||ほん,みせ,み,まわ
bully|(弱い者)をいじめる||よわ,もの
bump|ぶつかる||
bury|~を埋める、埋葬する||う,まいそう
buzz|(ハチなどが)ブンブンうなる||
bypass|~を迂回する、回避する||うかい,かいひ
captivate|~を魅了する、うっとりさせる||みりょう
capture|~を捕まえる、捕らえる||つか,と
carve|~を彫る、(肉など)を切り分ける||ほ,にく,き,わ
cater|(要求などに)応じる、料理を提供する||ようきゅう,おう,りょうり,ていきょう
censor|~を検閲する||けんえつ
centralize|~を中央に集める、集中させる||ちゅうおう,あつ,しゅうちゅう
certify|~を(正式に)証明する||せいしき,しょうめい
characterize|~を特徴づける||とくちょう
chase|~を追いかける||お
chatter|ぺちゃくちゃしゃべる||
cherish|~を大切にする、心に抱く||たいせつ,こころ,いだ
choke|息が詰まる、~を窒息させる||いき,つ,ちっそく
circulate|循環する、(うわさなどが)広まる||じゅんかん,ひろ
cite|~を引用する、引き合いに出す||いんよう,ひ,あ,だ
clarify|~を明確にする||めいかく
classify|~を分類する||ぶんるい
clog|(管など)を詰まらせる||かん,つ
clutch|~をぐいとつかむ、握りしめる||にぎ
clutter|(場所)を散らかす||ばしょ,ち
collaborate|共同で行う、協力する||きょうどう,おこな,きょうりょく
collapse|崩壊する、倒れる||ほうかい,たお
colonize|~を植民地化する||しょくみんちか
comfort|~を慰める||なぐさ
commemorate|~を記念する、祝う||きねん,いわ
commence|~を開始する、始まる||かいし,はじ
commend|~を(公に)ほめる、推薦する||おおやけ,すいせん
commit|(罪など)を犯す||つみ,おか
commute|通勤する、通学する||つうきん,つうがく
compare|~を比べる||くら
compel|~に無理やりさせる、強いる||むり,つよ
compete|競争する||きょうそう
complain|不平を言う||ふへい,い
complement|~を補完する、引き立てる||ほかん,ひ,た
complicate|~を複雑にする||ふくざつ
compose|~を構成する、作曲する||こうせい,さっきょく
comprehend|~を理解する||りかい
compress|~を圧縮する||あっしゅく
comprise|(部分)から成る、~を含む||ぶぶん,な,ふく
concede|(敗北など)を(しぶしぶ)認める、譲る||はいぼく,みと,ゆず
conclude|~だと結論を下す、終える||けつろん,くだ,お
condense|~を凝縮する、要約する||ぎょうしゅく,ようやく
confer|相談する、(称号など)を授与する||そうだん,しょうごう,じゅよ
confess|(罪など)を告白する、白状する||つみ,こくはく,はくじょう
confirm|~を確認する||かくにん
congregate|(人・動物が)集まる||ひと,どうぶつ,あつ
conquer|~を征服する、克服する||せいふく,こくふく
conserve|~を保護する、節約する||ほご,せつやく
consider|~をよく考える、考慮する||かんが,こうりょ
console|~を慰める||なぐさ
consolidate|~を強固にする、統合する||きょうこ,とうごう
conspire|共謀する、陰謀を企てる||きょうぼう,いんぼう,くわだ
constitute|~を構成する||こうせい
constrain|~を強いる、制約する||つよ,せいやく
consult|~に意見を聞く、(辞書など)を調べる||いけん,き,じしょ,しら
consume|~を消費する||しょうひ
contemplate|~をじっくり考える、熟考する||かんが,じゅっこう
contend|(~だと)主張する、争う||しゅちょう,あらそ
contest|~に異議を唱える、争う||いぎ,とな,あらそ
contribute|貢献する、寄付する||こうけん,きふ
convene|(会議など)を招集する||かいぎ,しょうしゅう
converge|(1点に)集まる、合流する||てん,あつ,ごうりゅう
convert|~を変える、転換する||か,てんかん
convey|(考えなど)を伝える、運ぶ||かんが,つた,はこ
convince|~を納得させる、確信させる||なっとく,かくしん
cooperate|協力する||きょうりょく
correlate|相互に関係がある||そうご,かんけい
corrode|(金属などが)腐食する||きんぞく,ふしょく
counter|~に反論する、対抗する||はんろん,たいこう
cram|~を詰め込む||つ,こ
crave|~を切望する||せつぼう
crawl|はう、のろのろ進む||すす
criticize|~を批判する||ひはん
crouch|しゃがむ、うずくまる||
crumble|ぼろぼろに崩れる||くず
cultivate|~を耕す、栽培する||たがや,さいばい
cure|(病気など)を治す||びょうき,なお
dampen|~を湿らせる、(気持ち)をくじく||しめ,きも
decipher|~を解読する、判読する||かいどく,はんどく
declare|~を宣言する、申告する||せんげん,しんこく
decline|減少する、~を断る||げんしょう,ことわ
decode|(暗号)を解読する||あんごう,かいどく
decrease|減る、~を減らす||へ,へ
deem|~を(…と)見なす||み
define|~を定義する||ていぎ
deflate|(風船など)をしぼませる||ふうせん
deflect|~をそらす、(非難など)をかわす||ひなん
deform|~を変形させる、醜くする||へんけい,みにく
degrade|~の品位を下げる、劣化させる||ひんい,さ,れっか
demand|~を要求する||ようきゅう
demote|~を降格させる||こうかく
denounce|~を(公然と)非難する||こうぜん,ひなん
depart|出発する||しゅっぱつ
depict|~を描写する||びょうしゃ
deploy|(軍隊など)を配備する||ぐんたい,はいび
descend|(~を)下りる||お
deserve|~に値する||あたい
despise|~を軽蔑する||けいべつ
detach|~を取り外す、切り離す||と,はず,き,はな
detain|~を拘束する、引き留める||こうそく,ひ,と
detect|~を見つける、検知する||み,けんち
detonate|~を爆発させる||ばくはつ
devalue|~の価値を下げる||かち,さ
devote|(時間など)をささげる||じかん
devour|~をむさぼり食う||く
diagnose|~を(…と)診断する||しんだん
digest|~を消化する||しょうか
dilute|(液体)を薄める||えきたい,うす
dip|~をちょっと浸す||ひた
disarm|~の武器を取り上げる、武装を解除する||ぶき,と,あ,ぶそう,かいじょ
disband|(組織など)を解散する||そしき,かいさん
discern|~を見分ける、識別する||みわ,しきべつ
discharge|~を放出する、退院させる||ほうしゅつ,たいいん
discourage|~を落胆させる、思いとどまらせる||らくたん,おも
discover|~を発見する||はっけん
discredit|~の信用を傷つける||しんよう,きず
discriminate|差別する、区別する||さべつ,くべつ
disguise|~を変装させる、偽る||へんそう,いつわ
dislike|~を嫌う||きら
dislocate|~を脱臼させる||だっきゅう
dismantle|~を分解する、解体する||ぶんかい,かいたい
disown|~と縁を切る、勘当する||えん,き,かんどう
dispatch|~を派遣する、発送する||はけん,はっそう
dispel|(疑いなど)を払いのける、一掃する||うたが,はら,いっそう
dispense|~を分配する、(薬)を調剤する||ぶんぱい,くすり,ちょうざい
displace|~を立ち退かせる、取って代わる||た,の,と,か
disprove|~の誤りを証明する、反証する||あやま,しょうめい,はんしょう
disregard|~を無視する、軽視する||むし,けいし
dissolve|溶ける、~を溶かす||と,と
distinguish|~を区別する||くべつ
distract|(注意など)をそらす、気を散らす||ちゅうい,き,ち
distribute|~を配る、分配する||くば,ぶんぱい
disturb|~の邪魔をする、かき乱す||じゃま,みだ
diverge|(道・意見などが)分岐する、分かれる||みち,いけん,ぶんき,わ
divide|~を分ける、分割する||わ,ぶんかつ
dodge|(素早く)~をよける、かわす||すばや
domesticate|(動物)を飼いならす、家畜化する||どうぶつ,か,かちくか
donate|~を寄付する||きふ
downplay|~を軽視する、控えめに扱う||けいし,ひか,あつか
drain|~の水を抜く、(体力など)を消耗させる||みず,ぬ,たいりょく,しょうもう
dread|~をひどく恐れる||おそ
drift|漂う、漂流する||ただよ,ひょうりゅう
droop|(力なく)垂れ下がる、しおれる||ちから,た,さ
dump|(ごみなど)を投げ捨てる||な,す
duplicate|~を複製する||ふくせい
ease|(苦痛など)を和らげる、軽くする||くつう,やわ,かる
eject|~を追い出す、取り出す||お,だ,と,だ
elevate|~を高める、上げる||たか,あ
eliminate|~を取り除く、除去する||と,のぞ,じょきょ
embark|(事業などに)乗り出す、乗船する||じぎょう,の,だ,じょうせん
emerge|現れる、明らかになる||あらわ,あき
emigrate|(他国へ)移住する||たこく,いじゅう
emit|(光・熱など)を放つ、出す||ひかり,ねつ,はな,だ
empathize|共感する、感情移入する||きょうかん,かんじょういにゅう
emphasize|~を強調する||きょうちょう
empower|~に権限を与える、力をつけさせる||けんげん,あた,ちから
emulate|~を見習う、まねようとする||みなら
enact|(法律)を制定する||ほうりつ,せいてい
encase|~を(箱などに)入れる、包む||はこ,い,つつ
enchant|~をうっとりさせる、魔法をかける||まほう
enclose|~を同封する、囲む||どうふう,かこ
encode|~を暗号化する、符号化する||あんごうか,ふごうか
encourage|~を励ます、促す||はげ,うなが
endanger|~を危険にさらす||きけん
endow|~に(才能・資金など)を授ける||さいのう,しきん,さず
engage|従事する、(注意など)を引く||じゅうじ,ちゅうい,ひ
enlarge|~を拡大する、大きくする||かくだい,おお
enlist|入隊する、(協力など)を得る||にゅうたい,きょうりょく,え
enrage|~を激怒させる||げきど
enrich|~を豊かにする||ゆた
enroll|入学する、登録する||にゅうがく,とうろく
ensue|(結果として)続いて起こる||けっか,つづ,お
ensure|~を確実にする||かくじつ
entangle|~をもつれさせる、巻き込む||ま,こ
entice|~を誘惑する、誘い込む||ゆうわく,さそ,こ
entitle|~に権利を与える、題をつける||けんり,あた,だい
entrust|(責任など)を委ねる、任せる||せきにん,ゆだ,まか
envelop|~を(すっかり)包む、覆う||つつ,おお
envision|(将来など)を心に描く、想像する||しょうらい,こころ,えが,そうぞう
eradicate|~を根絶する||こんぜつ
erect|~を建てる、直立させる||た,ちょくりつ
erupt|噴火する、(暴動などが)勃発する||ふんか,ぼうどう,ぼっぱつ
escort|~を護衛する、送り届ける||ごえい,おく,とど
estimate|~を見積もる||みつ
evade|~を(巧みに)逃れる、回避する||たく,のが,かいひ
evaluate|~を評価する||ひょうか
evaporate|蒸発する||じょうはつ
evolve|進化する、発展する||しんか,はってん
excavate|~を発掘する、掘る||はっくつ,ほ
exceed|(限度など)を超える、上回る||げんど,こ,うわまわ
excel|(~に)秀でている||ひい
exclaim|(驚いて)叫ぶ||おどろ,さけ
exclude|~を除外する、締め出す||じょがい,し,だ
execute|~を実行する、処刑する||じっこう,しょけい
exert|(力など)を行使する、発揮する||ちから,こうし,はっき
exhale|(息)を吐き出す||いき,は,だ
exhaust|~を使い果たす、疲れ果てさせる||つか,は,つか,は
exist|存在する||そんざい
expend|(時間・金など)を費やす||じかん,きん,つい
expire|(期限が)切れる、満期になる||きげん,き,まんき
explode|爆発する||ばくはつ
expose|~をさらす、暴露する||ばくろ
extend|~を延長する、広げる||えんちょう,ひろ
exterminate|(害虫など)を駆除する、絶滅させる||がいちゅう,くじょ,ぜつめつ
extinguish|(火など)を消す||ひ,け
extract|~を抽出する、引き抜く||ちゅうしゅつ,ひ,ぬ
fabricate|(話など)をでっち上げる||はなし,あ
facilitate|~を容易にする、円滑に進める||ようい,えんかつ,すす
faint|気絶する||きぜつ
falsify|(書類など)を改ざんする||しょるい,かい
familiarize|~に慣れさせる、習熟させる||な,しゅうじゅく
fascinate|~を魅了する||みりょう
flare|ぱっと燃え上がる||も,あ
flatter|~にお世辞を言う||せじ,い
foil|(計画など)をくじく、失敗させる||けいかく,しっぱい
forbid|~を禁じる||きん
foresee|~を予見する、見越す||よけん,みこ
foretell|~を予言する||よげん
formalize|~を正式なものにする||せいしき
formulate|(計画など)を練り上げる、公式化する||けいかく,ね,あ,こうしきか
forsake|(友人など)を見捨てる、見放す||ゆうじん,みす,みはな
foster|~を育成する、(里子として)育てる||いくせい,さとこ,そだ
frighten|~を怖がらせる||こわ
frustrate|~を欲求不満にさせる、挫折させる||よっきゅうふまん,ざせつ
fumigate|~をいぶして消毒する、燻蒸する||しょうどく,くんじょう
furnish|(部屋など)に家具を備えつける||へや,かぐ,そな
fuse|(溶けて)融合する、~を融合させる||と,ゆうごう,ゆうごう
gargle|うがいをする||
gauge|~を測定する、判断する||そくてい,はんだん
generalize|~を一般化する||いっぱんか
generate|~を生み出す、発生させる||う,だ,はっせい
germinate|(種が)発芽する||たね,はつが
glare|にらみつける||
glorify|~を美化する、賛美する||びか,さんび
grab|~をひっつかむ||
graduate|(~を)卒業する||そつぎょう
grant|(許可など)を与える、認める||きょか,あた,みと
grasp|~をしっかりつかむ、理解する||りかい
gravitate|(~に)引き寄せられる||ひ,よ
graze|(家畜が)草を食べる||かちく,くさ,た
grieve|深く悲しむ||ふか,かな
grind|(穀物・豆など)をひく、すりつぶす||こくもつ,まめ
grip|~をしっかり握る||にぎ
growl|(犬などが)うなる||いぬ
grumble|ぶつぶつ不平を言う||ふへい,い
guarantee|~を保証する||ほしょう
gulp|~をごくごく飲む、飲み込む||の,の,こ
gush|(液体が)勢いよく流れ出る||えきたい,いきお,なが,で
harass|~を(繰り返し)悩ませる、嫌がらせをする||く,かえ,なや,いや
hatch|(卵が)かえる、ふ化する||たまご,か
haunt|(幽霊が)~に出る、(考えなどが)つきまとう||ゆうれい,で,かんが
heed|(忠告など)に注意を払う||ちゅうこく,ちゅうい,はら
herald|~の到来を告げる||とうらい,つ
hesitate|ためらう||
hibernate|冬眠する||とうみん
highlight|~を目立たせる、強調する||めだ,きょうちょう
horrify|~をぞっとさせる||
hover|空中に停止する、うろつく||くうちゅう,ていし
humiliate|~に恥をかかせる||はじ
identify|~を特定する、(身元)を確認する||とくてい,みもと,かくにん
ignite|~に火をつける、発火する||ひ,はっか
illustrate|~を(例を挙げて)説明する、挿絵を入れる||れい,あ,せつめい,さしえ,い
immerse|~を没頭させる、浸す||ぼっとう,ひた
immigrate|(他国から)移住する||たこく,いじゅう
immunize|~に免疫を与える、予防接種をする||めんえき,あた,よぼうせっしゅ
impair|(能力など)を損なう||のうりょく,そこ
impede|(進行など)を妨げる、遅らせる||しんこう,さまた,おく
implement|(計画など)を実行する、実施する||けいかく,じっこう,じっし
imply|~をほのめかす、暗に意味する||あん,いみ
impress|~に感銘を与える||かんめい,あた
imprison|~を投獄する||とうごく
improvise|即興で行う、間に合わせに作る||そっきょう,おこな,ま,あ,つく
include|~を含む||ふく
incorporate|~を組み込む、取り入れる||く,こ,と,い
increase|増える、~を増やす||ふ,ふ
incriminate|~に罪を負わせる、有罪に見せる||つみ,お,ゆうざい,み
indicate|~を指し示す、示唆する||さ,しめ,しさ
induce|~を誘発する、説得して~させる||ゆうはつ,せっとく
indulge|(快楽などに)ふける、~を甘やかす||かいらく,あま
industrialize|~を工業化する||こうぎょうか
infect|~に感染させる||かんせん
inflate|~をふくらませる||
inflict|(苦痛・損害など)を与える、負わせる||くつう,そんがい,あた,お
inform|~に知らせる||し
infuriate|~を激怒させる、憤慨させる||げきど,ふんがい
ingest|(食物・薬など)を摂取する||しょくもつ,くすり,せっしゅ
inhabit|~に住む、生息する||す,せいそく
inhale|(空気など)を吸い込む||くうき,す,こ
inhibit|~を抑制する、妨げる||よくせい,さまた
initiate|(計画など)を始める、着手する||けいかく,はじ,ちゃくしゅ
inject|~を注射する、注入する||ちゅうしゃ,ちゅうにゅう
injure|~にけがをさせる、傷つける||きず
innovate|革新する、新しいものを取り入れる||かくしん,あたら,と,い
inquire|(~を)尋ねる、問い合わせる||たず,と,あ
inspire|~を奮い立たせる、着想を与える||ふる,た,ちゃくそう,あた
instigate|~を扇動する、引き起こす||せんどう,ひ,お
instill|(思想など)を徐々に教え込む||しそう,じょじょ,おし,こ
insult|~を侮辱する||ぶじょく
insure|~に保険をかける||ほけん
integrate|~を統合する、融合させる||とうごう,ゆうごう
intensify|激しくなる、~を強化する||はげ,きょうか
interact|交流する、互いに影響し合う||こうりゅう,たが,えいきょう,あ
interfere|干渉する、邪魔をする||かんしょう,じゃま
interrupt|~の話を遮る、中断する||はなし,さえぎ,ちゅうだん
intersect|交差する、交わる||こうさ,まじ
intervene|介入する、仲裁する||かいにゅう,ちゅうさい
intimidate|~を脅す、怖がらせる||おど,こわ
intrude|(人のことに)立ち入る、侵入する||ひと,た,い,しんにゅう
invade|~を侵略する、侵害する||しんりゃく,しんがい
invent|~を発明する||はつめい
invest|(~を)投資する||とうし
investigate|~を調査する、捜査する||ちょうさ,そうさ
irrigate|(土地)に水を引く、かんがいする||とち,みず,ひ
irritate|~をいら立たせる、ひりひりさせる||だ
isolate|~を孤立させる、隔離する||こりつ,かくり
judge|~を判断する、裁く||はんだん,さば
justify|~を正当化する||せいとうか
kidnap|~を誘拐する||ゆうかい
lament|~を嘆き悲しむ||なげ,かな
launch|(事業など)を始める、打ち上げる||じぎょう,はじ,う,あ
leak|漏れる、~を漏らす||も,も
lean|寄りかかる、傾く||よ,かたむ
legislate|法律を制定する||ほうりつ,せいてい
lessen|~を少なくする、減る||すく,へ
liberate|~を解放する、自由にする||かいほう,じゆう
limit|~を制限する||せいげん
litter|(公共の場)をごみで散らかす||こうきょう,ば,ち
loathe|~をひどく嫌う||きら
lobby|(議員に)働きかける、陳情運動をする||ぎいん,はたら,ちんじょううんどう
lower|~を下げる、低くする||さ,ひく
lure|~を誘い出す、おびき寄せる||さそ,だ,よ
magnify|~を(レンズなどで)拡大する||かくだい
maintain|~を維持する、主張する||いじ,しゅちょう
manufacture|~を製造する||せいぞう
mediate|(争いなど)を調停する、仲裁する||あらそ,ちょうてい,ちゅうさい
meditate|瞑想する、深く考える||めいそう,ふか,かんが
mention|~に言及する、話に出す||げんきゅう,はなし,だ
merge|合併する、融合する||がっぺい,ゆうごう
migrate|移住する、(鳥などが)渡る||いじゅう,とり,わた
mingle|混ざる、(人と)交わる||ま,ひと,まじ
minimize|~を最小限にする||さいしょうげん
mislead|~を誤解させる、欺く||ごかい,あざむ
mobilize|(軍隊・人など)を動員する||ぐんたい,ひと,どういん
mock|~をあざける、ばかにする||
modernize|~を近代化する||きんだいか
modify|~を(部分的に)修正する、変更する||ぶぶんてき,しゅうせい,へんこう
moisten|~を湿らせる、ぬらす||しめ
monitor|~を監視する、観察する||かんし,かんさつ
monopolize|~を独占する||どくせん
motivate|~にやる気を起こさせる、動機を与える||き,お,どうき,あた
muddle|~をごちゃ混ぜにする、混乱させる||ま,こんらん
multiply|(数)を掛ける、増える||かず,か,ふ
mumble|もぐもぐ言う、つぶやく||い
mutter|(不平などを)つぶやく、ぶつぶつ言う||ふへい,い
nationalize|~を国営化する、国有化する||こくえいか,こくゆうか
nauseate|~に吐き気を催させる||は,け,もよお
navigate|航行する、道案内をする||こうこう,みちあんない
negotiate|交渉する||こうしょう
nominate|~を(候補者に)指名する、推薦する||こうほしゃ,しめい,すいせん
note|~に注意する、書き留める||ちゅうい,か,と
notify|~に(正式に)通知する||せいしき,つうち
nourish|~に栄養を与える、養う||えいよう,あた,やしな
nurture|~を養育する、育む||よういく,はぐく
obey|~に従う、服従する||したが,ふくじゅう
obligate|~に義務を負わせる||ぎむ,お
observe|~を観察する、(規則など)を守る||かんさつ,きそく,まも
obtain|~を手に入れる、獲得する||て,い,かくとく
occupy|(場所)を占める、占領する||ばしょ,し,せんりょう
occur|(出来事が)起こる、生じる||できごと,お,しょう
offend|~の気分を害する、怒らせる||きぶん,がい,おこ
offset|~を相殺する、埋め合わせる||そうさい,う,あ
omit|~を省略する、除外する||しょうりゃく,じょがい
oppose|~に反対する||はんたい
oppress|~を虐げる、抑圧する||しいた,よくあつ
opt|(~を)選ぶ、選択する||えら,せんたく
originate|始まる、起こる||はじ,お
outlive|~より長生きする||ながい
outpace|~を(速度などで)追い越す、しのぐ||そくど,お,こ
outrun|~より速く走る、上回る||はや,はし,うわまわ
outsmart|~を出し抜く、知恵で勝つ||だ,ぬ,ちえ,か
outsource|(業務)を外部に委託する||ぎょうむ,がいぶ,いたく
outweigh|~より重要である、~に勝る||じゅうよう,まさ
overcome|~を克服する、打ち勝つ||こくふく,う,か
overestimate|~を過大評価する||かだいひょうか
overhaul|~を総点検する、徹底的に見直す||そうてんけん,てっていてき,みなお
overlap|重なり合う、重複する||かさ,あ,ちょうふく
overload|~に荷を積みすぎる、負担をかけすぎる||に,つ,ふたん
overlook|~を見落とす、大目に見る||みお,おおめ,み
overplay|~を大げさに扱う||おお,あつか
overpower|~を(力で)打ち負かす、圧倒する||ちから,う,ま,あっとう
overrate|~を高く評価しすぎる||たか,ひょうか
oversee|(仕事・人)を監督する||しごと,ひと,かんとく
overstate|~を大げさに言う、誇張する||おお,い,こちょう
overtake|~を追い抜く、追いつく||お,ぬ,お
overthrow|(政府など)を打倒する、転覆させる||せいふ,だとう,てんぷく
paralyze|~を麻痺させる||まひ
paraphrase|~を言い換える||い,か
participate|(~に)参加する||さんか
perceive|~に気づく、~を知覚する||き,ちかく
perch|(鳥が枝などに)とまる||とり,えだ
perish|(災害などで)死ぬ、滅びる||さいがい,し,ほろ
permit|~を許可する||きょか
perspire|汗をかく||あせ
pierce|~に穴を開ける、突き刺す||あな,あ,つ,さ
pinch|~をつまむ、つねる||
pinpoint|~を正確に示す、突き止める||せいかく,しめ,つ,と
plead|嘆願する、弁護する||たんがん,べんご
plot|(悪事)をたくらむ、陰謀を企てる||あくじ,いんぼう,くわだ
pluck|(花・羽など)を摘む、むしる||はな,はね,つ
poach|~を密猟する||みつりょう
pollute|~を汚染する||おせん
populate|~に住む、人を住まわせる||す,ひと,す
portray|~を描く、演じる||えが,えん
pose|(問題・危険など)を引き起こす、もたらす||もんだい,きけん,ひ,お
possess|~を所有する||しょゆう
praise|~をほめる、称賛する||しょうさん
precede|~に先立つ、先行する||さきだ,せんこう
preclude|~を不可能にする、妨げる||ふかのう,さまた
predate|~より前に起こる、先行する||まえ,お,せんこう
predict|~を予測する||よそく
prescribe|(薬)を処方する、規定する||くすり,しょほう,きてい
preserve|~を保存する、保護する||ほぞん,ほご
presume|~だと推定する、思い込む||すいてい,おも,こ
pretend|~のふりをする||
prevail|普及している、打ち勝つ||ふきゅう,う,か
prevent|~を防ぐ、妨げる||ふせ,さまた
prioritize|~を優先する、優先順位をつける||ゆうせん,ゆうせんじゅんい
privatize|~を民営化する||みんえいか
probe|(~を)徹底的に調べる、探る||てっていてき,しら,さぐ
proceed|続行する、進む||ぞっこう,すす
proclaim|~を(公式に)宣言する、公布する||こうしき,せんげん,こうふ
produce|~を生産する、製造する||せいさん,せいぞう
profess|~だと(偽って)主張する、公言する||いつわ,しゅちょう,こうげん
project|~を予測する、映し出す||よそく,うつ,だ
prolong|~を長引かせる、延ばす||ながび,の
promote|~を促進する、昇進させる||そくしん,しょうしん
pronounce|~を発音する、宣告する||はつおん,せんこく
propel|~を推進する、前進させる||すいしん,ぜんしん
prosecute|~を起訴する||きそ
prosper|繁栄する、成功する||はんえい,せいこう
protect|~を守る、保護する||まも,ほご
prove|~を証明する、(~だと)判明する||しょうめい,はんめい
publicize|~を公表する、宣伝する||こうひょう,せんでん
publish|~を出版する、発表する||しゅっぱん,はっぴょう
pursue|~を追求する、追跡する||ついきゅう,ついせき
qualify|資格を得る、~に資格を与える||しかく,え,しかく,あた
question|~に疑問を抱く、質問する||ぎもん,いだ,しつもん
quote|(言葉など)を引用する||ことば,いんよう
raise|~を育てる、上げる||そだ,あ
reap|(利益など)を得る、刈り取る||りえき,え,か,と
rebel|反乱を起こす、反抗する||はんらん,お,はんこう
rebound|(株価などが)回復する、跳ね返る||かぶか,かいふく,は,かえ
recall|~を思い出す、(欠陥品)を回収する||おも,だ,けっかんひん,かいしゅう
recede|(洪水などが)引く、後退する||こうずい,ひ,こうたい
receive|~を受け取る||う,と
reckon|~だと思う、計算する||おも,けいさん
recognize|~だとわかる、認める||みと
recollect|(努力して)~を思い出す||どりょく,おも,だ
reconstruct|~を再建する、復元する||さいけん,ふくげん
recover|回復する、~を取り戻す||かいふく,と,もど
recruit|(新人など)を募集する、採用する||しんじん,ぼしゅう,さいよう
recur|再発する、繰り返し起こる||さいはつ,く,かえ,お
redeem|(商品券など)を引き換える、(名誉など)を取り戻す||しょうひんけん,ひ,か,めいよ,と,もど
reduce|~を減らす、縮小する||へ,しゅくしょう
refer|(~に)言及する、参照する||げんきゅう,さんしょう
refine|~を精製する、洗練させる||せいせい,せんれん
refuse|~を断る、拒む||ことわ,こば
register|登録する、~を記録する||とうろく,きろく
regulate|~を規制する、調整する||きせい,ちょうせい
rehearse|(劇など)の下稽古をする||げき,したげいこ
reign|君臨する、統治する||くんりん,とうち
reject|~を拒絶する、却下する||きょぜつ,きゃっか
rejoice|大いに喜ぶ||おお,よろこ
relay|(情報など)を中継する、伝える||じょうほう,ちゅうけい,つた
release|~を解放する、発売する||かいほう,はつばい
relieve|(苦痛など)を取り除く、安心させる||くつう,と,のぞ,あんしん
relocate|移転する、~を移動させる||いてん,いどう
remind|~に思い出させる、気づかせる||おも,だ,き
remodel|~を改造する、改築する||かいぞう,かいちく
remove|~を取り除く、撤去する||と,のぞ,てっきょ
renew|~を更新する、再開する||こうしん,さいかい
renounce|(権利など)を正式に放棄する||けんり,せいしき,ほうき
renovate|(建物など)を改装する、修復する||たてもの,かいそう,しゅうふく
repeal|(法律)を無効にする、廃止する||ほうりつ,むこう,はいし
repel|~を追い払う、はねつける||お,はら
replenish|~を補充する||ほじゅう
replicate|~を複製する、再現する||ふくせい,さいげん
represent|~を代表する、象徴する||だいひょう,しょうちょう
reprimand|~を叱責する、懲戒する||しっせき,ちょうかい
reproduce|~を複製する、繁殖する||ふくせい,はんしょく
require|~を必要とする、要求する||ひつよう,ようきゅう
resign|(職を)辞任する||しょく,じにん
resist|~に抵抗する、我慢する||ていこう,がまん
resolve|(問題など)を解決する、決意する||もんだい,かいけつ,けつい
resort|(手段に)訴える、頼る||しゅだん,うった,たよ
respect|~を尊敬する、尊重する||そんけい,そんちょう
restrict|~を制限する、限定する||せいげん,げんてい
resume|~を再開する||さいかい
retrace|(来た道)を引き返す、たどり直す||き,みち,ひ,かえ,なお
retreat|退却する、撤退する||たいきゃく,てったい
reveal|(秘密など)を明らかにする、暴露する||ひみつ,あき,ばくろ
revise|~を改訂する、修正する||かいてい,しゅうせい
revitalize|~を再活性化する、よみがえらせる||さいかっせいか
revive|生き返る、~を復活させる||い,かえ,ふっかつ
revoke|(免許など)を取り消す、無効にする||めんきょ,と,け,むこう
revolve|回転する、(中心の周りを)回る||かいてん,ちゅうしん,まわ,まわ
ridicule|~をあざ笑う、笑いものにする||わら,わら
ripen|熟する、~を熟させる||じゅく,じゅく
rise|上がる、昇る||あ,のぼ
roam|(~を)歩き回る、ぶらつく||ある,まわ
rot|腐る、朽ちる||くさ,く
rotate|回転する、交替する||かいてん,こうたい
row|(ボートを)こぐ||
ruin|~を台無しにする、破滅させる||だいな,はめつ
sacrifice|~を犠牲にする||ぎせい
safeguard|~を保護する、守る||ほご,まも
salute|(~に)敬礼する||けいれい
sanitize|~を衛生的にする、消毒する||えいせいてき,しょうどく
saturate|~をずぶぬれにする、飽和させる||ほうわ
scan|~をざっと見る、綿密に調べる||み,めんみつ,しら
scatter|~をまき散らす、散らばる||ち,ち
scorn|~を軽蔑する、さげすむ||けいべつ
scrap|(計画など)を破棄する、くずにする||けいかく,はき
scrape|~をこすり取る、すりむく||と
scratch|~を引っかく、かく||ひ
scrub|~をごしごし洗う||あら
seal|~に封をする、密閉する||ふう,みっぺい
seize|~を(ぐいと)つかむ、押収する||おうしゅう
select|~を選ぶ||えら
settle|(問題など)を解決する、定住する||もんだい,かいけつ,ていじゅう
shatter|粉々に割れる、~を打ち砕く||こなごな,わ,う,くだ
shield|~を保護する、かばう||ほご
shift|~を移す、変わる||うつ,か
shove|~を乱暴に押す、突く||らんぼう,お,つ
shred|~を細かく切り刻む、シュレッダーにかける||こま,き,きざ
shriek|金切り声を上げる||かなき,ごえ,あ
shrink|縮む、減少する||ちぢ,げんしょう
shrug|(肩を)すくめる||かた
sicken|~の気分を悪くさせる、うんざりさせる||きぶん,わる
signify|~を意味する、示す||いみ,しめ
simmer|とろとろ煮える、~を弱火で煮る||に,よわび,に
simulate|~を模擬実験する、まねる||もぎじっけん
sizzle|(肉などが)ジュージューいう||にく
skim|(~を)ざっと読む、(液体の表面から)すくい取る||よ,えきたい,ひょうめん,と
slam|(ドアなど)をバタンと閉める||し
smash|~を打ち壊す、激しくぶつかる||う,こわ,はげ
smuggle|~を密輸する||みつゆ
snatch|~をひったくる||
sneak|こっそり動く、忍び込む||うご,しの,こ
sneeze|くしゃみをする||
soak|~を(液体に)浸す、ずぶぬれにする||えきたい,ひた
soar|急上昇する、空高く舞い上がる||きゅうじょうしょう,そらたか,ま,あ
sob|すすり泣く、泣きじゃくる||な,な
solve|(問題など)を解く、解決する||もんだい,と,かいけつ
soothe|(人)をなだめる、(痛みなど)を和らげる||ひと,いた,やわ
spark|~の火つけ役となる、引き起こす||ひ,やく,ひ,お
sparkle|きらきら輝く||かがや
speculate|推測する、投機をする||すいそく,とうき
spoil|~を台無しにする、甘やかす||だいな,あま
sprain|(足首など)をくじく、捻挫する||あしくび,ねんざ
sprout|芽を出す、発芽する||め,だ,はつが
stabilize|~を安定させる||あんてい
stack|~を積み重ねる||つ,かさ
stagger|よろめく、~を動揺させる||どうよう
startle|~をびっくりさせる||
starve|飢える、餓死する||う,がし
steer|~を操縦する、導く||そうじゅう,みちび
sterilize|~を殺菌する、消毒する||さっきん,しょうどく
stimulate|~を刺激する、活気づける||しげき,かっき
strand|~を立ち往生させる、座礁させる||た,おうじょう,ざしょう
strangle|~を絞め殺す||し,ころ
strengthen|~を強化する、強くする||きょうか,つよ
stress|~を強調する、力説する||きょうちょう,りきせつ
strive|懸命に努力する||けんめい,どりょく
stroll|ぶらぶら歩く、散歩する||ある,さんぽ
stumble|つまずく、よろめく||
submerge|~を水中に沈める、潜水する||すいちゅう,しず,せんすい
submit|~を提出する、服従する||ていしゅつ,ふくじゅう
subscribe|定期購読する、(サービスに)加入する||ていきこうどく,かにゅう
subsidize|~に補助金を与える||ほじょきん,あた
subsist|(わずかな食料などで)生きていく、存続する||しょくりょう,い,そんぞく
substitute|~を代わりに用いる、代理をする||か,もち,だいり
subtract|(数)を引く、減じる||かず,ひ,げん
succeed|成功する、(~の)後を継ぐ||せいこう,あと,つ
sue|~を訴える、告訴する||うった,こくそ
suffocate|窒息(死)する||ちっそく,し
suggest|~を提案する、示唆する||ていあん,しさ
suit|~に適する、似合う||てき,にあ
summon|~を呼び出す、召喚する||よ,だ,しょうかん
supervise|~を監督する、管理する||かんとく,かんり
supplement|~を補う、補足する||おぎな,ほそく
surrender|降伏する、~を引き渡す||こうふく,ひ,わた
surround|~を取り囲む||と,かこ
survive|生き残る、~を切り抜ける||い,のこ,き,ぬ
suspect|~ではないかと疑う、怪しいと思う||うたが,あや,おも
suspend|~を一時停止する、停学にする||いちじていし,ていがく
sustain|~を持続させる、支える||じぞく,ささ
swap|~を交換する、取り換える||こうかん,と,か
sway|揺れる、(意見など)を動かす||ゆ,いけん,うご
sweep|~を掃く、一掃する||は,いっそう
swell|ふくらむ、腫れる||は
swerve|(車などが)急に向きを変える、それる||くるま,きゅう,む,か
swindle|~をだまし取る、詐取する||と,さしゅ
sympathize|同情する、共鳴する||どうじょう,きょうめい
synchronize|~を同時に行う、同期させる||どうじ,おこな,どうき
synthesize|~を合成する、総合する||ごうせい,そうごう
tackle|(難問など)に取り組む||なんもん,と,く
taint|(名誉など)を汚す、汚染する||めいよ,よご,おせん
tame|(動物)を飼いならす、手なずける||どうぶつ,か,て
tease|~をからかう||
tempt|~を誘惑する、そそのかす||ゆうわく
terminate|~を終わらせる、終結する||お,しゅうけつ
terrify|~をひどく怖がらせる||こわ
testify|(法廷で)証言する、証明する||ほうてい,しょうげん,しょうめい
thaw|(雪・氷などが)解ける、解凍する||ゆき,こおり,と,かいとう
threaten|~を脅す、脅かす||おど,おびや
thrive|(よく)育つ、繁栄する||そだ,はんえい
thrust|~をぐいと押す、突き刺す||お,つ,さ
tickle|~をくすぐる||
tolerate|~を大目に見る、我慢する||おおめ,み,がまん
trace|~をたどる、(起源など)を突き止める||きげん,つ,と
transcribe|~を書き写す、文字に起こす||か,うつ,もじ,お
transform|~を(すっかり)変える、変形させる||か,へんけい
transmit|~を伝える、伝送する||つた,でんそう
transplant|~を移植する||いしょく
tremble|(体・声が)震える||からだ,こえ,ふる
trespass|(土地などに)不法侵入する||とち,ふほうしんにゅう
trigger|~を誘発する、引き金となる||ゆうはつ,ひ,がね
trim|~を切りそろえる、刈り込む||き,か,こ
trip|つまずく||
tumble|転ぶ、転げ落ちる||ころ,ころ,お
twist|~をねじる、(事実など)を曲げる||じじつ,ま
typify|~の典型となる、特徴を示す||てんけい,とくちょう,しめ
uncover|(秘密など)を暴く、発見する||ひみつ,あば,はっけん
underestimate|~を過小評価する||かしょうひょうか
undergo|(変化・手術など)を経験する、受ける||へんか,しゅじゅつ,けいけん,う
underlie|~の根底にある、基礎となる||こんてい,きそ
underrate|~を低く評価しすぎる、見くびる||ひく,ひょうか,み
understate|~を控えめに言う||ひか,い
unearth|~を発掘する、(事実など)を明るみに出す||はっくつ,じじつ,あか,だ
unfold|(折り畳んだ物)を広げる、(話などが)展開する||お,たた,もの,ひろ,はなし,てんかい
unravel|(謎など)を解明する、(糸など)をほどく||なぞ,かいめい,いと
unveil|(新製品など)を初公開する、(秘密など)を明かす||しんせいひん,はつこうかい,ひみつ,あ
update|~を最新のものにする、更新する||さいしん,こうしん
upgrade|~の性能を高める、格上げする||せいのう,たか,かくあ
uphold|(法・判決など)を支持する、守る||ほう,はんけつ,しじ,まも
uproot|(木など)を根こそぎにする、立ち退かせる||き,ね,た,の
urge|~に強く勧める、駆り立てる||つよ,すす,か,た
utilize|~を利用する、活用する||りよう,かつよう
utter|(声・言葉など)を発する||こえ,ことば,はっ
vacate|(部屋など)を明け渡す、立ち退く||へや,あ,わた,た,の
vaccinate|~に予防接種をする||よぼうせっしゅ
validate|~の正しさを立証する、有効にする||ただ,りっしょう,ゆうこう
vandalize|(公共物など)を故意に破壊する||こうきょうぶつ,こい,はかい
vanish|(突然)消える、姿を消す||とつぜん,き,すがた,け
vary|異なる、変わる||こと,か
verify|~が正しいことを確かめる、立証する||ただ,たし,りっしょう
vibrate|振動する||しんどう
violate|(法律など)に違反する、侵害する||ほうりつ,いはん,しんがい
vomit|(食べた物を)吐く、嘔吐する||た,もの,は,おうと
wag|(尾など)を振る||お,ふ
wander|歩き回る、さまよう||ある,まわ
waver|(決心などが)揺らぐ、迷う||けっしん,ゆ,まよ
weaken|~を弱める、弱まる||よわ,よわ
wield|(権力・武器など)を振るう、行使する||けんりょく,ぶき,ふ,こうし
withdraw|(預金)を引き出す、撤退する||よきん,ひ,だ,てったい
wither|(植物が)しおれる、枯れる||しょくぶつ,か
worsen|悪化する、~を悪化させる||あっか,あっか
worship|~を崇拝する||すうはい
wreck|~を(めちゃめちゃに)壊す、難破させる||こわ,なんぱ
yearn|(~を)切望する、恋しく思う||せつぼう,こい,おも
yield|~を産出する、(~に)屈する||さんしゅつ,くっ`,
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
anarchy|無政府状態、無秩序||むせいふじょうたい,むちつじょ
anguish|(心の)激しい苦しみ、苦悩||こころ,はげ,くる,くのう
ankle|足首||あしくび
annotation|注釈||ちゅうしゃく
annoyance|いらだち、迷惑なこと||めいわく
anonymity|匿名(性)||とくめい,せい
anorexia|拒食症||きょしょくしょう
Antarctica|南極大陸||なんきょくたいりく
anthem|(国などの)賛歌、祝歌||くに,さんか,しゅくか
antibiotic|抗生物質||こうせいぶっしつ
antioxidant|酸化防止剤、抗酸化物質||さんかぼうしざい,こうさんかぶっしつ
antique|骨董品||こっとうひん
antiquity|古代、古さ||こだい,ふる
anxiety|不安、心配||ふあん,しんぱい
ape|類人猿||るいじんえん
appetite|食欲||しょくよく
applause|拍手(かっさい)||はくしゅ
appliance|(家庭用の)電気器具||かていよう,でんききぐ
applicant|応募者、志願者||おうぼしゃ,しがんしゃ
application|申し込み、応用||もう,こ,おうよう
appreciation|感謝、鑑賞||かんしゃ,かんしょう
apprehension|(先のことへの)不安、逮捕||さき,ふあん,たいほ
approval|承認、賛成||しょうにん,さんせい
arc|弧、弓形||こ,ゆみがた
archaeologist|考古学者||こうこがくしゃ
archaeology|考古学||こうこがく
archbishop|大司教、大主教||だいしきょう,だいしゅきょう
archive|公文書(館)、記録保管所||こうぶんしょ,かん,きろくほかんしょ
aristocracy|貴族階級、貴族社会||きぞくかいきゅう,きぞくしゃかい
aristocrat|貴族||きぞく
aroma|(よい)香り||かお
array|ずらりと並んだもの、配列||なら,はいれつ
arrogance|傲慢さ||ごうまん
arsenal|兵器庫||へいきこ
arsenic|ヒ素||そ
artery|動脈||どうみゃく
arthritis|関節炎||かんせつえん
artifact|(古代の)工芸品、人工遺物||こだい,こうげいひん,じんこういぶつ
artistry|芸術性、芸術的手腕||げいじゅつせい,げいじゅつてきしゅわん
ascent|登ること、上昇||のぼ,じょうしょう
ash|灰||はい
aspect|側面、様相||そくめん,ようそう
aspiration|(強い)願望、大志||つよ,がんぼう,たいし
assault|襲撃、暴行||しゅうげき,ぼうこう
assertion|断言、主張||だんげん,しゅちょう
assessment|評価、査定||ひょうか,さてい
assignment|(割り当てられた)課題、任務||わ,あ,かだい,にんむ
association|協会、関連||きょうかい,かんれん
assortment|(各種の)詰め合わせ||かくしゅ,つ,あ
assumption|想定、思い込み||そうてい,おも,こ
assurance|保証、確信||ほしょう,かくしん
asteroid|小惑星||しょうわくせい
astronaut|宇宙飛行士||うちゅうひこうし
astronomer|天文学者||てんもんがくしゃ
astronomy|天文学||てんもんがく
atlas|地図帳||ちずちょう
atmosphere|大気、雰囲気||たいき,ふんいき
attendance|出席(者数)||しゅっせき,しゃすう
attendant|接客係、付き添い人||せっきゃくがかり,つ,そ,ひと
attitude|態度、考え方||たいど,かんが,かた
auction|競売、オークション||きょうばい
auditor|会計監査人||かいけいかんさにん
auditorium|講堂、観客席||こうどう,かんきゃくせき
authenticity|本物であること、信頼性||ほんもの,しんらいせい
authority|権威、当局||けんい,とうきょく
authorization|公認、許可||こうにん,きょか
autobiography|自叙伝||じじょでん
autograph|(有名人の)サイン||ゆうめいじん
autonomy|自治(権)、自主性||じち,けん,じしゅせい
autopsy|検死(解剖)||けんし,かいぼう
availability|入手できること、利用可能性||にゅうしゅ,りようかのうせい
aviation|航空(学)、飛行||こうくう,がく,ひこう
awareness|意識、自覚||いしき,じかく
axis|(回転の)軸||かいてん,じく
bachelor|独身男性、学士||どくしんだんせい,がくし
backbone|背骨、中心的な支え||せぼね,ちゅうしんてき,ささ
backlog|未処理の仕事、残務||みしょり,しごと,ざんむ
bacterium|細菌、バクテリア||さいきん
bait|(釣りなどの)えさ||つ
ballot|(無記名の)投票、投票用紙||むきめい,とうひょう,とうひょうようし
banishment|追放||ついほう
bankruptcy|破産、倒産||はさん,とうさん
bargain|お買い得品、取引||か,どくひん,とりひき
barricade|防御柵、バリケード||ぼうぎょさく
barrier|障壁、障害||しょうへき,しょうがい
batch|ひとまとまり、一束||ひとたば
bay|湾、入り江||わん,い,え
beggar|物乞いをする人||ものご,ひと
behavior|振る舞い、行動||ふ,ま,こうどう
belief|信念、信仰||しんねん,しんこう
belongings|所持品、身の回り品||しょじひん,み,まわ,ひん
beneficiary|(遺産・年金などの)受取人、受益者||いさん,ねんきん,うけとりにん,じゅえきしゃ
benefit|利益、恩恵||りえき,おんけい
betrayal|裏切り||うらぎ
bewilderment|当惑、うろたえ||とうわく
bias|偏見、先入観||へんけん,せんにゅうかん
bid|入札、つけ値||にゅうさつ,あたい
biodiesel|バイオディーゼル(燃料)||ねんりょう
biodiversity|生物多様性||せいぶつたようせい
biography|伝記||でんき
bishop|司教、主教||しきょう,しゅきょう
blast|爆発、突風||ばくはつ,とっぷう
blaze|(燃え盛る)炎、火災||も,さか,ほのお,かさい
blister|水ぶくれ||みず
blockade|(港などの)封鎖||みなと,ふうさ
blossom|(木に咲く)花||き,さ,はな
blueprint|設計図、青写真||せっけいず,あおじゃしん
bomber|爆撃機||ばくげきき
bond|絆、結びつき、債券||きずな,むす,さいけん
boom|にわか景気、急成長||けいき,きゅうせいちょう
botany|植物学||しょくぶつがく
boundary|境界(線)||きょうかい,せん
brainwashing|洗脳||せんのう
breach|(契約・法律などの)違反||けいやく,ほうりつ,いはん
breadth|幅、広さ||はば,ひろ
breakout|脱獄、脱走||だつごく,だっそう
breakup|(関係などの)解消、崩壊||かんけい,かいしょう,ほうかい
breeze|そよ風||かぜ
bribery|贈賄、収賄||ぞうわい,しゅうわい
brochure|(案内用の)小冊子、パンフレット||あんないよう,しょうさっし
bronze|青銅、ブロンズ||せいどう
budget|予算||よさん
buildup|(徐々に)増えること、増強||じょじょ,ふ,ぞうきょう
bulletin board|掲示板||けいじばん
bullying|いじめ||
bundle|束、包み||たば,つつ
bureau|(官庁などの)局、事務局||かんちょう,きょく,じむきょく
burglar|(住居に押し入る)泥棒、空き巣||じゅうきょ,お,い,どろぼう,あ,す
burglary|住居侵入(窃盗)、押し込み強盗||じゅうきょしんにゅう,せっとう,お,こ,ごうとう
burial|埋葬||まいそう
burnout|燃え尽き、極度の疲労||も,つ,きょくど,ひろう
burrow|(ウサギなどの掘った)巣穴||ほ,すあな
bystander|(居合わせた)傍観者、見物人||いあ,ぼうかんしゃ,けんぶつにん
cactus|サボテン||
calamity|大災害、惨事||だいさいがい,さんじ
camel|ラクダ||
canal|運河、水路||うんが,すいろ
cancer|がん||
candidate|候補者||こうほしゃ
candor|率直さ||そっちょく
capability|能力、性能||のうりょく,せいのう
capacity|収容能力、容量||しゅうようのうりょく,ようりょう
caption|(写真などの)説明文、字幕||しゃしん,せつめいぶん,じまく
captive|捕虜、とらわれた人||ほりょ,ひと
captivity|とらわれの状態、監禁||じょうたい,かんきん
carbon|炭素||たんそ
carbon dioxide|二酸化炭素||にさんかたんそ
carbon offset|カーボンオフセット(排出した炭素の埋め合わせ)||はいしゅつ,たんそ,う,あ
carnivore|肉食動物||にくしょくどうぶつ
carving|彫刻(品)||ちょうこく,ひん
catacomb|地下墓地||ちかぼち
catastrophe|大惨事、大災害||だいさんじ,だいさいがい
caterpillar|イモムシ、毛虫||けむし
caution|用心、警告||ようじん,けいこく
celebrity|有名人||ゆうめいじん
cell|細胞||さいぼう
cemetery|(教会に付属しない)共同墓地||きょうかい,ふぞく,きょうどうぼち
censorship|検閲||けんえつ
centralization|中央集権化||ちゅうおうしゅうけんか
CEO|最高経営責任者||さいこうけいえいせきにんしゃ
cereal|穀物、シリアル||こくもつ
ceremony|儀式、式典||ぎしき,しきてん
certification|証明(書)、認定||しょうめい,しょ,にんてい
cessation|停止、中断||ていし,ちゅうだん
chaos|大混乱、無秩序||だいこんらん,むちつじょ
chapel|礼拝堂||れいはいどう
characteristic|特徴、特性||とくちょう,とくせい
charity|慈善(事業)、慈善団体||じぜん,じぎょう,じぜんだんたい
charm|魅力、お守り||みりょく,まも
checkup|健康診断||けんこうしんだん
childbirth|出産||しゅっさん
choir|聖歌隊、合唱団||せいかたい,がっしょうだん
chore|(家庭の)雑用||かてい,ざつよう
chronicle|年代記||ねんだいき
chronology|年表、年代学||ねんぴょう,ねんだいがく
chunk|大きな塊||おお,かたまり
circadian rhythm|概日リズム(体内時計)||がいじつ,たいないとけい
circuit|回路、一周||かいろ,いちしゅう
circulation|循環、(新聞などの)発行部数||じゅんかん,しんぶん,はっこうぶすう
circumstance|事情、状況||じじょう,じょうきょう
citation|引用(文)、表彰||いんよう,ぶん,ひょうしょう
clarity|明快さ、透明さ||めいかい,とうめい
classification|分類||ぶんるい
clause|(契約などの)条項、節||けいやく,じょうこう,せつ
clerk|事務員、店員||じむいん,てんいん
climate|気候||きこう
clinic|診療所||しんりょうじょ
closure|閉鎖||へいさ
clue|手がかり||て
coffin|ひつぎ、棺||ひつぎ
coherence|首尾一貫性||しゅびいっかんせい
coincidence|偶然の一致||ぐうぜん,いっち
collaboration|共同制作、協力||きょうどうせいさく,きょうりょく
collage|コラージュ、貼り絵||は,え
colleague|同僚||どうりょう
collision|衝突||しょうとつ
colony|植民地、(生物の)群れ||しょくみんち,せいぶつ,む
coma|昏睡(状態)||こんすい,じょうたい
combat|戦闘||せんとう
comet|彗星||すいせい
commander|司令官、指揮官||しれいかん,しきかん
commemoration|記念(式典)||きねん,しきてん
commencement|開始、卒業式||かいし,そつぎょうしき
commendation|称賛、表彰||しょうさん,ひょうしょう
commission|委員会、手数料||いいんかい,てすうりょう
commitment|約束、献身||やくそく,けんしん
commotion|騒ぎ、騒動||さわ,そうどう
commuter|通勤者、通学者||つうきんしゃ,つうがくしゃ
comparison|比較||ひかく
compartment|区画、仕切り||くかく,しき
compassion|(深い)同情、思いやり||ふか,どうじょう,おも
compensation|補償(金)、埋め合わせ||ほしょう,きん,う,あ
competence|能力、適性||のうりょく,てきせい
competition|競争、競技会||きょうそう,きょうぎかい
competitor|競争相手||きょうそうあいて
compilation|編集(物)||へんしゅう,もの
complication|(事態の)複雑化、合併症||じたい,ふくざつか,がっぺいしょう
component|構成要素、部品||こうせいようそ,ぶひん
compost|堆肥||たいひ
compound|化合物、混合物||かごうぶつ,こんごうぶつ
compression|圧縮||あっしゅく
compulsion|強制、(抑えがたい)衝動||きょうせい,おさ,しょうどう
comrade|(苦楽を共にした)仲間、同志||くらく,とも,なかま,どうし
concealment|隠すこと、隠匿||かく,いんとく
conceit|うぬぼれ||
concession|譲歩||じょうほ
concision|簡潔さ||かんけつ
conclusion|結論||けつろん
condemnation|激しい非難||はげ,ひなん
condensation|凝縮、結露||ぎょうしゅく,けつろ
condiment|調味料、薬味||ちょうみりょう,やくみ
cone|円すい||えん
conference|会議||かいぎ
confession|告白、自白||こくはく,じはく
configuration|配置、(コンピューターの)設定||はいち,せってい
confirmation|確認||かくにん
conflict|対立、紛争||たいりつ,ふんそう
confrontation|対決、衝突||たいけつ,しょうとつ
congestion|混雑、(交通)渋滞||こんざつ,こうつう,じゅうたい
congregation|(教会の)会衆、集まり||きょうかい,かいしゅう,あつ
Congress|(アメリカの)議会||ぎかい
conquest|征服||せいふく
conscience|良心||りょうしん
consent|同意||どうい
consequence|結果、重大さ||けっか,じゅうだい
conservation|(自然などの)保護、保存||しぜん,ほご,ほぞん
conservationist|自然保護論者||しぜんほごろんしゃ
consideration|考慮、思いやり||こうりょ,おも
consistency|一貫性||いっかんせい
consolation|慰め||なぐさ
consolidation|強化、統合||きょうか,とうごう
conspirator|共謀者||きょうぼうしゃ
constellation|星座||せいざ
constitution|憲法、構成||けんぽう,こうせい
constraint|制約、束縛||せいやく,そくばく
consultancy|コンサルタント業、顧問会社||ぎょう,こもんかいしゃ
consultation|相談、協議||そうだん,きょうぎ
consumer|消費者||しょうひしゃ
consumption|消費(量)||しょうひ,りょう
contagion|(接触による)感染、伝染||せっしょく,かんせん,でんせん
contaminant|汚染物質||おせんぶっしつ
contamination|汚染||おせん
contemplation|熟考||じゅっこう
contempt|軽蔑||けいべつ
contention|論争、主張||ろんそう,しゅちょう
contentment|満足||まんぞく
context|文脈、背景||ぶんみゃく,はいけい
continent|大陸||たいりく
contract|契約(書)||けいやく,しょ
contradiction|矛盾||むじゅん
contrast|対照、対比||たいしょう,たいひ
contribution|貢献、寄付||こうけん,きふ
contributor|貢献者、寄稿者||こうけんしゃ,きこうしゃ
convention|(大規模な)大会、慣習||だいきぼ,たいかい,かんしゅう
convergence|収束、集中||しゅうそく,しゅうちゅう
conversion|転換、改宗||てんかん,かいしゅう
conviction|確信、有罪判決||かくしん,ゆうざいはんけつ
cooperation|協力||きょうりょく
copper|銅||どう
coral reef|サンゴ礁||しょう
corporation|(大)企業、法人||だい,きぎょう,ほうじん
correlation|相関関係||そうかんかんけい
correspondence|文通、一致||ぶんつう,いっち
correspondent|特派員、通信員||とくはいん,つうしんいん
corridor|廊下、回廊||ろうか,かいろう
corrosion|腐食||ふしょく
council|評議会、地方議会||ひょうぎかい,ちほうぎかい
counterpart|(対応する)相当する人(物)||たいおう,そうとう,ひと,もの
courtesy|礼儀正しさ、好意||れいぎただ,こうい
courthouse|裁判所||さいばんしょ
coverage|報道、(保険の)補償範囲||ほうどう,ほけん,ほしょうはんい
coward|臆病者||おくびょうもの
cowardice|臆病||おくびょう
coworker|同僚、仕事仲間||どうりょう,しごとなかま
cramp|(筋肉の)けいれん、こむら返り||きんにく,がえ
credibility|信頼性、信用||しんらいせい,しんよう
creditor|債権者||さいけんしゃ
crest|(山の)頂上、波頭||やま,ちょうじょう,なみがしら
crisis|危機||きき
criticism|批判、批評||ひはん,ひひょう
crocodile|ワニ||
crude oil|原油||げんゆ
crystal|水晶、結晶||すいしょう,けっしょう
cuisine|(独特の)料理、料理法||どくとく,りょうり,りょうりほう
cult|カルト、狂信的教団||きょうしんてききょうだん
cultivation|耕作、栽培||こうさく,さいばい
curfew|門限、夜間外出禁止令||もんげん,やかんがいしゅつきんしれい
curiosity|好奇心||こうきしん
currency|通貨||つうか
curriculum|教育課程、カリキュラム||きょういくかてい
curse|呪い、悪態||のろ,あくたい
cyberspace|サイバースペース、電脳空間||でんのうくうかん
dagger|短剣||たんけん
deadlock|(交渉などの)行き詰まり||こうしょう,い,づ
debate|討論、議論||とうろん,ぎろん
debris|(破壊された後の)がれき、残骸||はかい,あと,ざんがい
debt|借金||しゃっきん
debtor|債務者、借り主||さいむしゃ,か,ぬし
debut|デビュー、初登場||はつとうじょう
deceit|欺くこと、ごまかし||あざむ
decency|礼儀正しさ、良識||れいぎただ,りょうしき
deception|だますこと、欺まん||ぎ
declaration|宣言、申告||せんげん,しんこく
dedication|献身||けんしん
deduction|控除、推論||こうじょ,すいろん
defect|欠陥、欠点||けっかん,けってん
defendant|被告(人)||ひこく,にん
defiance|(公然の)反抗||こうぜん,はんこう
definition|定義||ていぎ
deflation|デフレーション、通貨収縮||つうかしゅうしゅく
deflection|それること、屈折||くっせつ
deforestation|森林伐採、森林破壊||しんりんばっさい,しんりんはかい
deformity|(体の)奇形、変形||からだ,きけい,へんけい
degradation|(質などの)低下、劣化||しつ,ていか,れっか
dehydration|脱水(症状)||だっすい,しょうじょう
delegate|(会議などの)代表者、使節||かいぎ,だいひょうしゃ,しせつ
delegation|代表団、派遣団||だいひょうだん,はけんだん
deliberation|熟慮、審議||じゅくりょ,しんぎ
demotion|降格||こうかく
denial|否定、否認||ひてい,ひにん
dent|へこみ||
departure|出発||しゅっぱつ
depiction|描写||びょうしゃ
deployment|配備、配置||はいび,はいち
deposit|預金、手付金||よきん,てつけきん
depot|(大規模な)倉庫、車庫||だいきぼ,そうこ,しゃこ
depression|憂うつ、うつ病、不景気||ゆう,びょう,ふけいき
descent|下ること、家系||くだ,かけい
designation|指定、任命||してい,にんめい
destination|目的地||もくてきち
destiny|運命||うんめい
detachment|分離、無関心||ぶんり,むかんしん
detection|発見、探知||はっけん,たんち
detective|刑事、探偵||けいじ,たんてい
detention|拘束、留置、(罰としての)居残り||こうそく,りゅうち,ばつ,いのこ
detour|回り道||まわ,みち
devastation|壊滅、荒廃||かいめつ,こうはい
device|装置、機器||そうち,きき
diabetes|糖尿病||とうにょうびょう
diagnosis|診断||しんだん
diagram|図、図解||ず,ずかい
dialect|方言||ほうげん
diameter|直径||ちょっけい
diarrhea|下痢||げり
dictation|口述、書き取り||こうじゅつ,か,と
dictator|独裁者||どくさいしゃ
digestion|消化||しょうか
diligence|勤勉さ||きんべん
dilution|薄めること、希釈||うす,きしゃく
dimension|寸法、次元||すんぽう,じげん
dinosaur|恐竜||きょうりゅう
diploma|卒業証書、修了証書||そつぎょうしょうしょ,しゅうりょうしょうしょ
diplomat|外交官||がいこうかん
disadvantage|不利(な点)||ふり,てん
disagreement|意見の不一致||いけん,ふいっち
disarmament|軍縮、武装解除||ぐんしゅく,ぶそうかいじょ
disaster|災害、大失敗||さいがい,だいしっぱい
discipline|しつけ、規律||きりつ
disclosure|公表、暴露||こうひょう,ばくろ
discontent|不満||ふまん
discord|不一致、不和||ふいっち,ふわ
discrimination|差別||さべつ
disdain|(見下した)軽蔑、侮り||みくだ,けいべつ,あなど
disgrace|不名誉、恥||ふめいよ,はじ
disgust|(強い)嫌悪、むかつき||つよ,けんお
dismay|狼狽、落胆||ろうばい,らくたん
dismissal|解雇、却下||かいこ,きゃっか
disorder|無秩序、(心身の)障害||むちつじょ,しんしん,しょうがい
displacement|強制退去、置き換え||きょうせいたいきょ,お,か
dispute|論争、紛争||ろんそう,ふんそう
disruption|混乱、中断||こんらん,ちゅうだん
dissolution|(契約・組織などの)解消、解散||けいやく,そしき,かいしょう,かいさん
distinction|区別、違い||くべつ,ちが
distortion|ゆがみ、歪曲||わいきょく
distraction|気を散らすもの、気晴らし||き,ち,きば
distress|(精神的な)苦悩、嘆き||せいしんてき,くのう,なげ
disturbance|妨害、騒動||ぼうがい,そうどう
ditch|溝、排水路||みぞ,はいすいろ
diversion|迂回(路)、気晴らし||うかい,ろ,きば
division|分割、部門||ぶんかつ,ぶもん
divorce|離婚||りこん
dock|(船の)波止場、埠頭||ふね,はとば,ふとう
doctorate|博士号||はくしごう
doctor's degree|博士の学位||はかせ,がくい
domain|領域、分野||りょういき,ぶんや
domestication|家畜化、飼いならすこと||かちくか,か
dominance|優勢、支配||ゆうせい,しはい
domination|支配、統治||しはい,とうち
donation|寄付(金)||きふ,きん
donkey|ロバ||
doom|(悪い)運命、破滅||わる,うんめい,はめつ
dormitory|寮、寄宿舎||りょう,きしゅくしゃ
down payment|頭金||あたまきん
downfall|没落、失脚||ぼつらく,しっきゃく
downside|マイナス面、不利な面||めん,ふり,めん
downturn|(景気の)悪化、下降||けいき,あっか,かこう
draft|下書き、草案||したが,そうあん
drainage|排水(設備)||はいすい,せつび
drizzle|霧雨||きりさめ
drought|干ばつ||かん
due date|締切日、出産予定日||しめきりび,しゅっさんよていび
dumping|(ごみの)投棄、不当廉売||とうき,ふとうれんばい
duplication|複製、重複||ふくせい,ちょうふく
durability|耐久性||たいきゅうせい
duration|継続期間||けいぞくきかん
earthworm|ミミズ||
eccentricity|奇抜さ、奇行||きばつ,きこう
ecosystem|生態系||せいたいけい
ecstasy|有頂天、恍惚||うちょうてん,こうこつ
editor|編集者||へんしゅうしゃ
editorial|社説||しゃせつ
eel|ウナギ||
efficiency|効率、能率||こうりつ,のうりつ
ejection|放出、追放||ほうしゅつ,ついほう
elaboration|詳しく述べること、入念な仕上げ||くわ,の,にゅうねん,しあ
electrode|電極||でんきょく
element|要素、元素||ようそ,げんそ
elevation|海抜、高さ||かいばつ,たか
eligibility|適格性、資格||てきかくせい,しかく
elimination|除去、排除||じょきょ,はいじょ
elk|ヘラジカ||
eloquence|雄弁||ゆうべん
embassy|大使館||たいしかん
emergence|出現||しゅつげん
emigrant|(他国への)移民、移住者||たこく,いみん,いじゅうしゃ
emigration|(他国への)移住||たこく,いじゅう
emissary|使者、密使||ししゃ,みっし
emission|排出、放射||はいしゅつ,ほうしゃ
empathy|共感、感情移入||きょうかん,かんじょういにゅう
emphasis|強調、重点||きょうちょう,じゅうてん
empowerment|権限の付与、力をつけること||けんげん,ふよ,ちから
emulation|模倣、張り合うこと||もほう,は,あ
enactment|(法律の)制定||ほうりつ,せいてい
enchantment|魅惑、魔法||みわく,まほう
enclosure|囲われた場所、同封物||かこ,ばしょ,どうふうぶつ
endeavor|(真剣な)努力、試み||しんけん,どりょく,こころ
endorsement|支持、承認||しじ,しょうにん
endowment|(財団などへの)寄付金、基金||ざいだん,きふきん,ききん
endurance|忍耐力、持久力||にんたいりょく,じきゅうりょく
enforcement|(法律などの)施行||ほうりつ,しこう
engagement|婚約、(会う)約束||こんやく,あ,やくそく
enrichment|豊かにすること、充実||ゆた,じゅうじつ
enrollment|入学(者数)、登録(者数)||にゅうがく,しゃすう,とうろく,しゃすう
entanglement|もつれ、巻き込まれること||ま,こ
enthusiasm|熱意、熱狂||ねつい,ねっきょう
enthusiast|熱狂的な愛好者、ファン||ねっきょうてき,あいこうしゃ
entitlement|(受ける)権利、資格||う,けんり,しかく
entrepreneur|起業家||きぎょうか
envelope|封筒||ふうとう
envoy|使節、特使||しせつ,とくし
envy|ねたみ、羨望||せんぼう
equality|平等||びょうどう
equation|方程式||ほうていしき
equator|赤道||せきどう
equivalence|同等、等価||どうとう,とうか
era|時代||じだい
eradication|根絶||こんぜつ
erosion|浸食||しんしょく
errand|使い走り、用事||つか,はし,ようじ
eruption|噴火||ふんか
esteem|(高い評価による)尊敬、尊重||たか,ひょうか,そんけい,そんちょう
estimation|見積もり、判断||みつ,はんだん
eternity|永遠||えいえん
ethnicity|民族性||みんぞくせい
evacuation|避難||ひなん
evaluation|評価||ひょうか
evaporation|蒸発||じょうはつ
evasion|(義務などを)逃れること、回避||ぎむ,のが,かいひ
evolution|進化||しんか
exaggeration|誇張||こちょう
excavation|発掘||はっくつ
excellence|優秀さ、卓越||ゆうしゅう,たくえつ
exception|例外||れいがい
excerpt|抜粋||ばっすい
excess|過剰、超過||かじょう,ちょうか
exclamation|感嘆(の言葉)、叫び||かんたん,ことば,さけ
execution|処刑、実行||しょけい,じっこう
executive|(企業の)重役、幹部||きぎょう,じゅうやく,かんぶ
exemption|(義務などの)免除||ぎむ,めんじょ
exertion|(激しい)努力、(力の)行使||はげ,どりょく,ちから,こうし
exile|(国外への)追放、亡命(者)||こくがい,ついほう,ぼうめい,しゃ
existence|存在、生存||そんざい,せいぞん
expenditure|支出、経費||ししゅつ,けいひ
expertise|専門的知識(技術)||せんもんてきちしき,ぎじゅつ
expiration|(期限などの)満了、期限切れ||きげん,まんりょう,きげんぎ
exploitation|搾取、開発||さくしゅ,かいはつ
explosion|爆発||ばくはつ
exposure|(危険などに)さらされること、暴露||きけん,ばくろ
expressway|高速道路||こうそくどうろ
expulsion|除名、追放||じょめい,ついほう
extension|延長、拡張、内線||えんちょう,かくちょう,ないせん
extermination|駆除、皆殺し||くじょ,みなごろ
extinction|絶滅||ぜつめつ
eyesight|視力||しりょく
fabrication|でっち上げ、捏造||あ,ねつぞう
facade|(建物の)正面、見せかけ||たてもの,しょうめん,み
facilitator|(会議などの)進行役||かいぎ,しんこうやく
facility|施設、設備||しせつ,せつび
faculty|(大学の)教授陣、学部、才能||だいがく,きょうじゅじん,がくぶ,さいのう
faith|信頼、信仰||しんらい,しんこう
falsification|改ざん、偽造||かい,ぎぞう
fame|名声||めいせい
fanatic|狂信者、熱狂的なファン||きょうしんしゃ,ねっきょうてき
fascination|魅了、魅力||みりょう,みりょく
fatality|(事故などによる)死者||じこ,ししゃ
fault|責任、欠点||せきにん,けってん
feasibility|実現可能性||じつげんかのうせい
feast|ごちそう、祝宴||しゅくえん
federation|連邦、連盟||れんぽう,れんめい
ferocity|どう猛さ、残忍さ||もう,ざんにん
fertility|(土地の)肥沃さ、繁殖力||とち,ひよく,はんしょくりょく
fertilizer|肥料||ひりょう
fiber|繊維||せんい
finale|フィナーレ、終幕||しゅうまく
finance|財政、金融||ざいせい,きんゆう
first aid|応急手当||おうきゅうてあて
flattery|お世辞||せじ
flock|(鳥・羊などの)群れ||とり,ひつじ,む
flood|洪水||こうずい
fluency|流ちょうさ||りゅう
fluid|流体、液体||りゅうたい,えきたい
fluoride|フッ化物||かぶつ
foe|敵、かたき||てき
folklore|民間伝承、民話||みんかんでんしょう,みんわ
forecast|予報、予測||よほう,よそく
foresight|先見の明||せんけん,めい
forgery|偽造(品)、贋作||ぎぞう,ひん,がんさく
fortune|財産、運||ざいさん,うん
fossil|化石||かせき
fossil fuel|化石燃料||かせきねんりょう
fountain|噴水、泉||ふんすい,いずみ
fraction|わずかな部分、分数||ぶぶん,ぶんすう
fracture|骨折、ひび||こっせつ
fragment|破片、断片||はへん,だんぺん
fragrance|芳香、香り||ほうこう,かお
frailty|もろさ、虚弱||きょじゃく
freight|貨物(輸送)||かもつ,ゆそう
frost|霜||しも
frustration|欲求不満、挫折感||よっきゅうふまん,ざせつかん
fungus|菌類、カビ||きんるい
fury|激しい怒り、激怒||はげ,いか,げきど
fusion|融合||ゆうごう
fuss|空騒ぎ、大騒ぎ||からさわ,おおさわ
futility|無益、無駄||むえき,むだ
galaxy|銀河||ぎんが
gale|(激しい)強風||はげ,きょうふう
gangster|暴力団員、ギャングの一員||ぼうりょくだんいん,いちいん
garment|衣服、衣料品||いふく,いりょうひん
gender|(社会的な)性、ジェンダー||しゃかいてき,せい
gene|遺伝子||いでんし
generalization|一般化||いっぱんか
generation|世代||せだい
generosity|気前のよさ、寛大さ||きまえ,かんだい
germ|細菌、ばい菌||さいきん,きん
glimpse|ちらっと見えること、一見||み,いっけん
gloom|暗がり、憂うつ||くら,ゆう
gloss|つや、光沢||こうたく
glossary|用語集||ようごしゅう
goods|商品、品物||しょうひん,しなもの
gradation|段階的な変化、グラデーション||だんかいてき,へんか
graffiti|(壁などの)落書き||かべ,らくが
grain|穀物、粒||こくもつ,つぶ
gratitude|感謝(の気持ち)||かんしゃ,きも
gratuity|心づけ、チップ||こころ
graveyard|墓地||ぼち
gravitation|引力、重力作用||いんりょく,じゅうりょくさよう
gravity|重力、重大さ||じゅうりょく,じゅうだい
greenhouse effect|温室効果||おんしつこうか
gross domestic product|国内総生産||こくないそうせいさん
ground water|地下水||ちかすい
guardian|保護者、後見人||ほごしゃ,こうけんにん
guilt|罪悪感、有罪||ざいあくかん,ゆうざい
gull|カモメ||
gust|(突然の)強い風、突風||とつぜん,つよ,かぜ,とっぷう
gut|消化管、根性||しょうかかん,こんじょう
gymnastics|体操(競技)||たいそう,きょうぎ
habit|習慣、癖||しゅうかん,くせ
hail|あられ、ひょう||
harassment|嫌がらせ||いや
hare|野ウサギ||の
harvest|収穫(期)||しゅうかく,き
haven|避難所、安息の地||ひなんしょ,あんそく,ち
hazard|危険(要素)||きけん,ようそ
heap|(乱雑に積み重なった)山||らんざつ,つ,かさ,やま
hemp|麻、大麻||あさ,たいま
herbivore|草食動物||そうしょくどうぶつ
herd|(牛などの)群れ||うし,む
heredity|遺伝||いでん
heritage|(文化的な)遺産||ぶんかてき,いさん
hesitation|ためらい||
hibernation|冬眠||とうみん
hindrance|妨げ、邪魔(物)||さまた,じゃま,もの
hinge|ちょうつがい||
holly|セイヨウヒイラギ||
honesty|正直さ||しょうじき
horizon|地平線、水平線||ちへいせん,すいへいせん
horror|恐怖||きょうふ
hospitality|(手厚い)もてなし、歓待||てあつ,かんたい
hostility|敵意、敵対||てきい,てきたい
human resources|人的資源、人事部||じんてきしげん,じんじぶ
HR|人事部(略語)||じんじぶ,りゃくご
humanity|人類、人間性||じんるい,にんげんせい
humidity|湿度、湿気||しつど,しっけ
humiliation|屈辱、恥||くつじょく,はじ
hump|(ラクダなどの)こぶ||
hurdle|(乗り越えるべき)障害、ハードル||の,こ,しょうがい
hybrid|雑種、混成物||ざっしゅ,こんせいぶつ
hydroelectricity|水力電気||すいりょくでんき
hydrogen|水素||すいそ
hydropower|水力(発電)||すいりょく,はつでん
hypocrisy|偽善||ぎぜん
hypocrite|偽善者||ぎぜんしゃ
hypothesis|仮説||かせつ
hysteria|ヒステリー、異常な興奮||いじょう,こうふん
idealism|理想主義||りそうしゅぎ
identification|身元確認、身分証明||みもとかくにん,みぶんしょうめい
identity|身元、独自性||みもと,どくじせい
ignition|点火(装置)||てんか,そうち
ignorance|無知||むち
illiteracy|読み書きができないこと、非識字||よ,か,ひしきじ
illustration|挿絵、実例||さしえ,じつれい
imitation|模倣、模造品||もほう,もぞうひん
immersion|没頭、浸すこと||ぼっとう,ひた
immigrant|(他国からの)移民||たこく,いみん
immigration|(他国からの)移住、入国管理||たこく,いじゅう,にゅうこくかんり
immortality|不死、不滅||ふし,ふめつ
immunity|免疫、免除||めんえき,めんじょ
impairment|(身体機能の)障害||しんたいきのう,しょうがい
impasse|(交渉の)行き詰まり、袋小路||こうしょう,い,づ,ふくろこうじ
impediment|障害、妨げ||しょうがい,さまた
implementation|実行、実施||じっこう,じっし
implication|(予想される)影響、含意||よそう,えいきょう,がんい
importance|重要性||じゅうようせい
imposition|(税などを)課すこと、押しつけ||ぜい,か,お
impression|印象||いんしょう
imprisonment|投獄、禁固||とうごく,きんこ
improvisation|即興(演奏)||そっきょう,えんそう
impulse|(突然の)衝動||とつぜん,しょうどう
inception|(組織などの)発足、開始||そしき,ほっそく,かいし
incidence|(病気・犯罪などの)発生率||びょうき,はんざい,はっせいりつ
incident|出来事、事件||できごと,じけん
inclination|(~したい)気持ち、傾向||きも,けいこう
inclusion|含めること、包含||ふく,ほうがん
indication|兆候、しるし||ちょうこう
indifference|無関心||むかんしん
indigestion|消化不良||しょうかふりょう
indulgence|ふけること、甘やかし||あま
industrialization|工業化、産業化||こうぎょうか,さんぎょうか
inefficiency|非効率||ひこうりつ
inequality|不平等||ふびょうどう
infamy|悪名、不名誉な行い||あくめい,ふめいよ,おこな
infancy|幼児期、初期段階||ようじき,しょきだんかい
infant|乳児、幼児||にゅうじ,ようじ
infection|感染(症)||かんせん,しょう
infertility|不妊、(土地の)不毛||ふにん,とち,ふもう
infinity|無限||むげん
inflammation|炎症||えんしょう
inflation|インフレーション、物価上昇||ぶっかじょうしょう
influence|影響(力)||えいきょう,ちから
influx|(人・物の)流入、殺到||ひと,もの,りゅうにゅう,さっとう
informant|情報提供者、密告者||じょうほうていきょうしゃ,みっこくしゃ
infrastructure|社会基盤、インフラ||しゃかいきばん
ingenuity|創意工夫、独創性||そういくふう,どくそうせい
ingredient|材料、成分||ざいりょう,せいぶん
inhabitant|住民、居住者||じゅうみん,きょじゅうしゃ
inhalation|吸入||きゅうにゅう
inheritance|相続(財産)、遺産||そうぞく,ざいさん,いさん
inhibition|抑制、(心理的な)ためらい||よくせい,しんりてき
initiative|主導権、自発性||しゅどうけん,じはつせい
injection|注射、注入||ちゅうしゃ,ちゅうにゅう
injury|けが、負傷||ふしょう
innocence|無罪、無邪気さ||むざい,むじゃき
innovation|革新、新機軸||かくしん,しんきじく
input|入力、(情報などの)投入||にゅうりょく,じょうほう,とうにゅう
inquiry|問い合わせ、調査||と,あ,ちょうさ
insanity|狂気、精神異常||きょうき,せいしんいじょう
inscription|(石碑などに)刻まれた文字、碑文||せきひ,きざ,もじ,ひぶん
insight|洞察(力)、見識||どうさつ,ちから,けんしき
insistence|(強い)主張、要求||つよ,しゅちょう,ようきゅう
insomnia|不眠症||ふみんしょう
inspection|検査、視察||けんさ,しさつ
inspector|検査官、警部||けんさかん,けいぶ
inspiration|ひらめき、創造的刺激||そうぞうてきしげき
instability|不安定||ふあんてい
installment|分割払い(の1回分)||ぶんかつはら,かいぶん
instigation|扇動、そそのかし||せんどう
institution|(公共の)機関、制度||こうきょう,きかん,せいど
instrument|器具、楽器||きぐ,がっき
insurance|保険||ほけん
intake|摂取(量)||せっしゅ,りょう
integration|統合、融合||とうごう,ゆうごう
intensity|強烈さ、強度||きょうれつ,きょうど
intention|意図、意思||いと,いし
interaction|交流、相互作用||こうりゅう,そうごさよう
interference|干渉、妨害||かんしょう,ぼうがい
intermediary|仲介者、仲裁人||ちゅうかいしゃ,ちゅうさいにん
internship|実務研修、インターンシップ||じつむけんしゅう
interrogation|尋問、取り調べ||じんもん,と,しら
interruption|中断、妨害||ちゅうだん,ぼうがい
intersection|交差点||こうさてん
intervention|介入、仲裁||かいにゅう,ちゅうさい
intestine|腸||ちょう
intimacy|親密さ||しんみつ
intimidation|脅迫、威嚇||きょうはく,いかく
intruder|侵入者||しんにゅうしゃ
invasion|侵略、侵害||しんりゃく,しんがい
invention|発明(品)||はつめい,ひん
inventory|在庫(目録)||ざいこ,もくろく
investigation|調査、捜査||ちょうさ,そうさ
investment|投資||とうし
investor|投資家||とうしか
invoice|請求書、送り状||せいきゅうしょ,おく,じょう
involvement|関与、かかわり合い||かんよ,あ
ion|イオン||
irony|皮肉||ひにく
irrigation|かんがい||
irritation|いら立ち、(皮膚などの)炎症||だ,ひふ,えんしょう
isolation|孤立、隔離||こりつ,かくり
itinerary|旅程、旅行計画||りょてい,りょこうけいかく
janitor|(建物の)管理人、用務員||たてもの,かんりにん,ようむいん
jaw|あご||
jumble|ごちゃ混ぜ、寄せ集め||ま,よ,あつ
junction|合流点、分岐点||ごうりゅうてん,ぶんきてん
Jupiter|木星||もくせい
justification|正当化(の理由)||せいとうか,りゆう
kickback|(不正な)割り戻し金、リベート||ふせい,わ,もど,きん
kickoff|(試合・活動の)開始、キックオフ||しあい,かつどう,かいし
kidnapper|誘拐犯||ゆうかいはん
kidnapping|誘拐||ゆうかい
kidney|腎臓||じんぞう
kinship|親族関係、親近感||しんぞくかんけい,しんきんかん
knot|結び目||むす,め
knowledge|知識||ちしき
labor force|労働人口、労働力||ろうどうじんこう,ろうどうりょく
labyrinth|迷宮、迷路||めいきゅう,めいろ
landfill|ごみ埋め立て地||う,た,ち
landlord|家主、大家||やぬし,おおや
landscape|風景、景観||ふうけい,けいかん
landscaper|造園家、庭師||ぞうえんか,にわし
laptop|ノートパソコン||
latitude|緯度||いど
lawsuit|訴訟||そしょう
lease|賃貸借契約||ちんたいしゃくけいやく
leftover|(食事の)残り物||しょくじ,のこ,もの
legacy|(先人からの)遺産||せんじん,いさん
legislator|立法者、(国会)議員||りっぽうしゃ,こっかい,ぎいん
leprosy|ハンセン病||びょう
leverage|影響力、てこの作用||えいきょうりょく,さよう
liberty|自由||じゆう
license|免許(証)、許可||めんきょ,しょう,きょか
likelihood|見込み、可能性||みこ,かのうせい
likeness|類似(点)、似ていること||るいじ,てん,に
limestone|石灰岩||せっかいがん
limitation|制限、限界||せいげん,げんかい
liquid|液体||えきたい
literacy|読み書きの能力||よ,か,のうりょく
livelihood|生計(の手段)||せいけい,しゅだん
liver|肝臓||かんぞう
livestock|家畜||かちく
living|生計、暮らし||せいけい,く
lizard|トカゲ||
load|(積み)荷||つ,に
lobbyist|陳情者、ロビイスト||ちんじょうしゃ
locomotive|機関車||きかんしゃ
logging|(木の)伐採||き,ばっさい
longevity|長寿、寿命||ちょうじゅ,じゅみょう
longitude|経度||けいど
loophole|(法律などの)抜け穴||ほうりつ,ぬ,あな
loyalty|忠誠(心)||ちゅうせい,こころ
lump|塊、こぶ||かたまり
luxury|ぜいたく(品)||ひん
lynx|オオヤマネコ||
mainstream|主流||しゅりゅう
majesty|威厳、陛下||いげん,へいか
majority|大多数、過半数||だいたすう,かはんすう
makeup|化粧、構成||けしょう,こうせい
makeup test|追試験||ついしけん
malice|悪意、恨み||あくい,うら
malnutrition|栄養失調||えいようしっちょう
mammal|哺乳類||ほにゅうるい
manipulation|(巧みな)操作||たく,そうさ
manufacturer|製造業者、メーカー||せいぞうぎょうしゃ
manufacturing|製造(業)||せいぞう,ぎょう
manuscript|原稿、写本||げんこう,しゃほん
maple|カエデ、モミジ||
Mars|火星||かせい
martial arts|武術、格闘技||ぶじゅつ,かくとうぎ
mass|塊、多数||かたまり,たすう
massacre|大虐殺||だいぎゃくさつ
masterpiece|傑作、名作||けっさく,めいさく
material|材料、素材||ざいりょう,そざい
maternity|母であること、母性||はは,ぼせい
mating|(動物の)交尾||どうぶつ,こうび
maximum|最大限、最高点||さいだいげん,さいこうてん
maze|迷路||めいろ
meaning|意味||いみ
measles|はしか、麻疹||ましん
mediator|調停者、仲裁人||ちょうていしゃ,ちゅうさいにん
medication|薬物(治療)||やくぶつ,ちりょう
meditation|瞑想||めいそう
memoir|回顧録||かいころく
menace|脅威||きょうい
Mercury|水星||すいせい
mercy|慈悲、情け||じひ,なさ
merger|(企業の)合併||きぎょう,がっぺい
merit|長所、価値||ちょうしょ,かち
metabolism|(新陳)代謝||しんちん,たいしゃ
metallurgy|冶金学||やきんがく
metaphor|隠喩、比喩||いんゆ,ひゆ
meteorite|隕石||いんせき
microbe|微生物、病原菌||びせいぶつ,びょうげんきん
microorganism|微生物||びせいぶつ
migrant|移住者、渡り鳥||いじゅうしゃ,わた,どり
migration|移住、(鳥などの)渡り||いじゅう,とり,わた
mileage|総走行距離、燃費||そうそうこうきょり,ねんぴ
millennium|千年間||せんねんかん
mine|鉱山||こうざん
miner|鉱山労働者||こうざんろうどうしゃ
mineral|鉱物、ミネラル||こうぶつ
minimum|最小限、最低限度||さいしょうげん,さいていげんど
minority|少数派、少数民族||しょうすうは,しょうすうみんぞく
minting|(硬貨の)鋳造||こうか,ちゅうぞう
mischief|いたずら||
mission|使命、任務||しめい,にんむ
missionary|宣教師、伝道師||せんきょうし,でんどうし
mobility|可動性、(社会的)流動性||かどうせい,しゃかいてき,りゅうどうせい
mockery|あざけり、笑いもの||わら
moderation|節度、適度||せつど,てきど
modernity|現代性、近代性||げんだいせい,きんだいせい
modernization|近代化、現代化||きんだいか,げんだいか
modification|(部分的な)修正、変更||ぶぶんてき,しゅうせい,へんこう
moisture|水分、湿気||すいぶん,しっけ
mold|かび、型||かた
molecule|分子||ぶんし
monarch|君主||くんしゅ
monarchy|君主制、君主国||くんしゅせい,くんしゅこく
monopoly|独占(権)||どくせん,けん
monotone|(声などの)単調さ、一本調子||こえ,たんちょう,いっぽんぢょうし
monument|記念碑、遺跡||きねんひ,いせき
morality|道徳(性)||どうとく,せい
mortality|死亡率、死ぬ運命||しぼうりつ,し,うんめい
mortgage|住宅ローン、抵当(権)||じゅうたく,ていとう,けん
mosquito|蚊||か
moss|コケ||
moth|ガ(蛾)||が
motivation|やる気、動機づけ||き,どうき
motive|(行動の)動機||こうどう,どうき
motorway|(イギリスの)高速道路||こうそくどうろ
mule|ラバ(ロバと馬の雑種)||うま,ざっしゅ
mummy|ミイラ||
mutuality|相互関係||そうごかんけい
myth|神話、作り話||しんわ,つく,ばなし
narrative|物語、語り||ものがたり,かた
nausea|吐き気||は,け
navigation|航海(術)、航行||こうかい,じゅつ,こうこう
negligence|怠慢、過失||たいまん,かしつ
negotiation|交渉||こうしょう
neighborhood|近所、地域||きんじょ,ちいき
Neptune|海王星||かいおうせい
nerve|神経、度胸||しんけい,どきょう
neuron|神経単位、ニューロン||しんけいたんい
nitrogen|窒素||ちっそ
nobility|貴族(階級)、気高さ||きぞく,かいきゅう,けだか
nomination|(候補者の)指名、推薦||こうほしゃ,しめい,すいせん
nominee|指名された人、候補者||しめい,ひと,こうほしゃ
nostril|鼻の穴||はな,あな
notification|通知、届け出||つうち,とど,で
notoriety|悪評、悪名||あくひょう,あくめい
nourishment|栄養(物)||えいよう,もの
novelty|目新しさ、斬新さ||めあたら,ざんしん
numeral|数字||すうじ
nursery|保育所、子供部屋||ほいくしょ,こどもべや
nutrient|栄養素||えいようそ
nutrition|栄養(摂取)||えいよう,せっしゅ
obedience|服従、従順||ふくじゅう,じゅうじゅん
obesity|(病的な)肥満||びょうてき,ひまん
obscurity|不明瞭さ、無名||ふめいりょう,むめい
observance|(法律などの)順守、儀式||ほうりつ,じゅんしゅ,ぎしき
observation|観察、観測||かんさつ,かんそく
obsession|強迫観念、執着||きょうはくかんねん,しゅうちゃく
obstruction|妨害、障害物||ぼうがい,しょうがいぶつ
occupancy|(土地・家などの)占有、居住||とち,いえ,せんゆう,きょじゅう
occupant|(家・部屋などの)居住者、占有者||いえ,へや,きょじゅうしゃ,せんゆうしゃ
odor|(不快な)におい、臭気||ふかい,しゅうき
offense|(法律上の)違反、罪、無礼||ほうりつじょう,いはん,つみ,ぶれい
offspring|(人・動物の)子、子孫||ひと,どうぶつ,こ,しそん
omission|省略、脱落||しょうりゃく,だつらく
onlooker|見物人、傍観者||けんぶつにん,ぼうかんしゃ
opponent|(試合などの)相手、反対者||しあい,あいて,はんたいしゃ
opposition|反対、対立||はんたい,たいりつ
oppression|抑圧、圧制||よくあつ,あっせい
optimism|楽観主義||らっかんしゅぎ
optimist|楽観的な人||らっかんてき,ひと
option|選択(肢)||せんたく,し
orbit|軌道||きどう
ordeal|(厳しい)試練、苦しい体験||きび,しれん,くる,たいけん
organ|臓器、器官||ぞうき,きかん
organism|有機体、生物||ゆうきたい,せいぶつ
origin|起源、出身||きげん,しゅっしん
originator|創始者、考案者||そうししゃ,こうあんしゃ
ornament|装飾(品)||そうしょく,ひん
orphan|孤児||こじ
outburst|(感情の)爆発、噴出||かんじょう,ばくはつ,ふんしゅつ
outcast|(社会から)のけ者にされた人||しゃかい,もの,ひと
outcome|結果、成果||けっか,せいか
outlet|(感情の)はけ口、直販店||かんじょう,ぐち,ちょくはんてん
output|生産高、出力||せいさんこう,しゅつりょく
outset|(物事の)最初、発端||ものごと,さいしょ,ほったん
overfishing|(魚の)乱獲||さかな,らんかく
oversight|見落とし、監督||みお,かんとく
owl|フクロウ||
oxygen|酸素||さんそ
oyster|カキ(貝)||かい
pact|(国家間などの)協定、条約||こっかかん,きょうてい,じょうやく
pageant|(歴史的な)野外劇、華やかな行列||れきしてき,やがいげき,はな,ぎょうれつ
painkiller|鎮痛剤、痛み止め||ちんつうざい,いた,ど
pandemic|(病気の)世界的大流行||びょうき,せかいてきだいりゅうこう
panorama|全景、パノラマ||ぜんけい
paradox|逆説、矛盾(した状況)||ぎゃくせつ,むじゅん,じょうきょう
paralysis|麻痺(状態)||まひ,じょうたい
paranoia|被害妄想、偏執症||ひがいもうそう,へんしつしょう
parasite|寄生生物、寄生虫||きせいせいぶつ,きせいちゅう
pardon|許し、恩赦||ゆる,おんしゃ
parody|パロディー、風刺的なもじり||ふうしてき
participant|参加者||さんかしゃ
participation|参加||さんか
partition|仕切り、分割||しき,ぶんかつ
passion|情熱||じょうねつ
pastime|気晴らし、娯楽||きば,ごらく
pasture|牧草地||ぼくそうち
paternity|父であること、父系||ちち,ふけい
patriot|愛国者||あいこくしゃ
patriotism|愛国心||あいこくしん
patron|(芸術などの)後援者、常連客||げいじゅつ,こうえんしゃ,じょうれんきゃく
patronage|(芸術などへの)後援、ひいき||げいじゅつ,こうえん
pavilion|(博覧会などの)展示館、大型テント||はくらんかい,てんじかん,おおがた
paycheck|給料(支払小切手)||きゅうりょう,しはらいこぎって
peak|頂点、最高点||ちょうてん,さいこうてん
peasant|(昔の)小作農、農民||むかし,こさくのう,のうみん
peculiarity|特異性、奇妙な点||とくいせい,きみょう,てん
pedestrian|歩行者||ほこうしゃ
peer|仲間、(能力・年齢などが)同等の人||なかま,のうりょく,ねんれい,どうとう,ひと
penetration|貫通、浸透||かんつう,しんとう
pension|年金||ねんきん
perception|知覚、認識||ちかく,にんしき
perimeter|(敷地などの)外周、周囲||しきち,がいしゅう,しゅうい
perpetuity|永続、永遠||えいぞく,えいえん
persistence|粘り強さ、固執||ねば,づよ,こしつ
personnel|(全)職員、人事課||ぜん,しょくいん,じんじか
perspective|観点、見方||かんてん,みかた
perspiration|汗、発汗||あせ,はっかん
pesticide|殺虫剤、農薬||さっちゅうざい,のうやく
petition|嘆願(書)、陳情||たんがん,しょ,ちんじょう
petroleum|石油||せきゆ
pharmacy|薬局||やっきょく
phase|段階、局面||だんかい,きょくめん
PhD|博士号(の略語)||はくしごう,りゃくご
phobia|恐怖症||きょうふしょう
phosphorus|リン(元素)||げんそ
phrase|句、言い回し||く,い,まわ
piety|敬虔さ、信心深さ||けいけん,しんじんふか
pile|積み重ね、山||つ,かさ,やま
pilgrim|巡礼者||じゅんれいしゃ
pilgrimage|巡礼(の旅)||じゅんれい,たび
pillar|柱、中心人物||はしら,ちゅうしんじんぶつ
pine|松||まつ
pioneer|開拓者、先駆者||かいたくしゃ,せんくしゃ
piracy|海賊行為、著作権侵害||かいぞくこうい,ちょさくけんしんがい
pirate|海賊||かいぞく
plague|疫病、伝染病||えきびょう,でんせんびょう
plaintiff|原告||げんこく
plantation|(熱帯地方の)大農園||ねったいちほう,だいのうえん
plaster|しっくい、石こう||せっ
plea|嘆願、(法廷での)申し立て||たんがん,ほうてい,もう,た
plumbing|配管(設備)||はいかん,せつび
Pluto|冥王星||めいおうせい
poacher|密猟者||みつりょうしゃ
poaching|密猟||みつりょう
politeness|礼儀正しさ、丁寧さ||れいぎただ,ていねい
poll|世論調査、投票||よろんちょうさ,とうひょう
pollen|花粉||かふん
pollutant|汚染物質||おせんぶっしつ
pollution|汚染、公害||おせん,こうがい
population|人口||じんこう
portion|一部、(食べ物の)一人前||いちぶ,た,もの,いちにんまえ
portrait|肖像画||しょうぞうが
portrayal|描写、肖像||びょうしゃ,しょうぞう
possession|所有(物)||しょゆう,もの
posture|姿勢||しせい
potency|(薬などの)効力、潜在能力||くすり,こうりょく,せんざいのうりょく
potter|陶芸家、陶工||とうげいか,とうこう
pottery|陶器(類)||とうき,るい
poverty|貧困||ひんこん
precedent|前例、先例||ぜんれい,せんれい
precision|正確さ、精密さ||せいかく,せいみつ
preclusion|除外、防止||じょがい,ぼうし
precondition|前提条件||ぜんていじょうけん
predator|捕食動物||ほしょくどうぶつ
prediction|予測、予言||よそく,よげん
preference|(他より)好むこと、好み||ほか,この,この
pregnancy|妊娠||にんしん
premise|前提、根拠||ぜんてい,こんきょ
premium|保険料、割増金||ほけんりょう,わりましきん
prerequisite|必要条件、前提条件||ひつようじょうけん,ぜんていじょうけん
prescription|処方箋、処方薬||しょほうせん,しょほうやく
preservation|保存、維持||ほぞん,いじ
preservative|防腐剤、保存料||ぼうふざい,ほぞんりょう
presumption|推定、仮定||すいてい,かてい
pretense|見せかけ、ふり||み
pretension|気取り、うぬぼれ||きど
pretext|口実、言い訳||こうじつ,い,わけ
prevalence|普及、まん延||ふきゅう,えん
prey|獲物、餌食||えもの,えじき
priest|聖職者、司祭||せいしょくしゃ,しさい
primate|霊長類||れいちょうるい
priority|優先事項、優先権||ゆうせんじこう,ゆうせんけん
privatization|民営化||みんえいか
privilege|特権、特典||とっけん,とくてん
probability|見込み、確率||みこ,かくりつ
probation|保護観察、試用期間||ほごかんさつ,しようきかん
procedure|手順、手続き||てじゅん,てつづ
procession|行列、行進||ぎょうれつ,こうしん
proclamation|宣言、布告||せんげん,ふこく
productivity|生産性||せいさんせい
profession|(専門的な)職業||せんもんてき,しょくぎょう
proficiency|熟達、技能||じゅくたつ,ぎのう
prohibition|禁止(令)||きんし,れい
projection|予測、投影||よそく,とうえい
prologue|序幕、プロローグ||じょまく
prominence|目立つこと、名声||めだ,めいせい
promotion|昇進、促進||しょうしん,そくしん
pronunciation|発音||はつおん
proof|証拠、証明||しょうこ,しょうめい
property|財産、不動産、特性||ざいさん,ふどうさん,とくせい
proponent|支持者、提唱者||しじしゃ,ていしょうしゃ
proportion|割合、比率||わりあい,ひりつ
propulsion|推進(力)||すいしん,ちから
prosecution|起訴、検察側||きそ,けんさつがわ
prospect|見込み、見通し||みこ,みとお
protection|保護||ほご
protein|タンパク質||しつ
protocol|(外交上の)儀礼、手順||がいこうじょう,ぎれい,てじゅん
prototype|試作品、原型||しさくひん,げんけい
proverb|ことわざ||
province|(カナダなどの)州、省||しゅう,しょう
provocation|挑発、怒らせること||ちょうはつ,おこ
publication|出版(物)、発表||しゅっぱん,もの,はっぴょう
publicity|宣伝、世間の注目||せんでん,せけん,ちゅうもく
pulse|脈拍、鼓動||みゃくはく,こどう
punctuality|時間厳守||じかんげんしゅ
pursuit|追求、追跡||ついきゅう,ついせき
qualification|資格、適性||しかく,てきせい
quartz|石英||せきえい
quest|探求、追求||たんきゅう,ついきゅう
questionnaire|アンケート(用紙)||ようし
quota|割り当て(量)、ノルマ||わ,あ,りょう
quotation|引用(文)、見積もり||いんよう,ぶん,みつ
radiation|放射(線)||ほうしゃ,せん
radioactivity|放射能||ほうしゃのう
radius|半径||はんけい
rage|(抑えられない)激怒||おさ,げきど
raid|急襲、(警察の)手入れ||きゅうしゅう,けいさつ,てい
rainfall|降雨(量)||こうう,りょう
rally|(政治的な)大集会||せいじてき,だいしゅうかい
ram|雄羊||おひつじ
rampage|大暴れ||おおあば
range|範囲、幅||はんい,はば
ranger|(国立公園などの)管理人、森林警備隊員||こくりつこうえん,かんりにん,しんりんけいびたいいん
rapidity|急速、敏速さ||きゅうそく,びんそく
rating|格付け、評価||かくづ,ひょうか
ratio|比率||ひりつ
ration|(食料などの)配給量||しょくりょう,はいきゅうりょう
rebellion|反乱、反抗||はんらん,はんこう
reception|歓迎会、受付||かんげいかい,うけつけ
recess|休憩時間、休会||きゅうけいじかん,きゅうかい
recession|(一時的な)不景気||いちじてき,ふけいき
recipient|受取人、(臓器などの)受容者||うけとりにん,ぞうき,じゅようしゃ
recital|独奏会、リサイタル||どくそうかい
recognition|認識、(功績などの)承認||にんしき,こうせき,しょうにん
recollection|記憶、思い出||きおく,おも,で
reconciliation|和解、調和||わかい,ちょうわ
recreation|娯楽、休養||ごらく,きゅうよう
recruitment|新人募集、採用||しんじんぼしゅう,さいよう
rectangle|長方形||ちょうほうけい
reduction|減少、縮小||げんしょう,しゅくしょう
redundancy|余剰(人員)、冗長さ||よじょう,じんいん,じょうちょう
referee|審判員、レフェリー||しんぱんいん
reference|参照、言及||さんしょう,げんきゅう
referral|(専門医などへの)紹介、委託||せんもんい,しょうかい,いたく
refinement|洗練、精製||せんれん,せいせい
reflex|反射(運動)||はんしゃ,うんどう
reforestation|森林再生、再植林||しんりんさいせい,さいしょくりん
refuge|避難(所)、保護||ひなん,しょ,ほご
refugee|難民||なんみん
refund|払い戻し(金)||はら,もど,きん
registration|登録||とうろく
regulation|規制、規則||きせい,きそく
rehearsal|リハーサル、予行演習||よこうえんしゅう
reindeer|トナカイ||
reinforcement|補強、強化||ほきょう,きょうか
rejection|拒絶、却下||きょぜつ,きゃっか
relevance|(当面の問題との)関連(性)||とうめん,もんだい,かんれん,せい
reliability|信頼性、確実性||しんらいせい,かくじつせい
relic|(昔の)遺物、遺品||むかし,いぶつ,いひん
relief|安心、(苦痛などの)軽減||あんしん,くつう,けいげん
relocation|移転、転勤||いてん,てんきん
reluctance|気が進まないこと、不承不承||き,すす,ふしょうぶしょう
remainder|残り(のもの)||のこ
remains|遺跡、遺体、残り物||いせき,いたい,のこ,もの
reminder|思い出させるもの、催促状||おも,だ,さいそくじょう
reminiscence|思い出(話)、回想||おも,で,はなし,かいそう
remorse|(深い)後悔、良心の呵責||ふか,こうかい,りょうしん,かしゃく
removal|除去、撤去||じょきょ,てっきょ
renewable energy|再生可能エネルギー||さいせいかのう
renewal|更新、再開||こうしん,さいかい
renovation|改装、修復||かいそう,しゅうふく
renunciation|(権利などの)放棄、断念||けんり,ほうき,だんねん
replica|複製品、レプリカ||ふくせいひん
representation|代表、表現||だいひょう,ひょうげん
representative|代表者、代理人||だいひょうしゃ,だいりにん
reproduction|繁殖、複製||はんしょく,ふくせい
reptile|爬虫類||はちゅうるい
reputation|評判、名声||ひょうばん,めいせい
requirement|必要条件、必需品||ひつようじょうけん,ひつじゅひん
resemblance|(外見などの)類似、似ていること||がいけん,るいじ,に
residence|住居、居住||じゅうきょ,きょじゅう
residency|居住(権)、研修医期間||きょじゅう,けん,けんしゅういきかん
resident|居住者、住民||きょじゅうしゃ,じゅうみん
resignation|辞任、辞表||じにん,じひょう
resilience|回復力、立ち直る力||かいふくりょく,た,なお,ちから
resin|樹脂||じゅし
resistance|抵抗(力)||ていこう,ちから
respondent|(調査などの)回答者||ちょうさ,かいとうしゃ
restriction|制限、制約||せいげん,せいやく
resumption|再開、続行||さいかい,ぞっこう
resurgence|(活動などの)復活、再起||かつどう,ふっかつ,さいき
retail|小売り||こう
retailer|小売業者||こうりぎょうしゃ
retention|保持、記憶(力)||ほじ,きおく,ちから
retrieval|回収、(情報の)検索||かいしゅう,じょうほう,けんさく
returnee|帰国者、帰国子女||きこくしゃ,きこくしじょ
revelation|意外な新事実、暴露||いがい,しんじじつ,ばくろ
revision|改訂、修正||かいてい,しゅうせい
revitalization|再活性化、復興||さいかっせいか,ふっこう
revival|復活、復興||ふっかつ,ふっこう
revolt|反乱、暴動||はんらん,ぼうどう
revolution|革命、(天体の)公転||かくめい,てんたい,こうてん
rhetoric|美辞麗句、修辞法||びじれいく,しゅうじほう
rhinoceros|サイ||
rib|肋骨、あばら骨||ろっこつ,ぼね
rigidity|硬さ、厳格さ||かた,げんかく
riot|暴動、騒動||ぼうどう,そうどう
rite|(宗教的な)儀式||しゅうきょうてき,ぎしき
ritual|(宗教的な)儀式、習慣的行為||しゅうきょうてき,ぎしき,しゅうかんてきこうい
rival|競争相手、ライバル||きょうそうあいて
rivalry|競争、対抗(意識)||きょうそう,たいこう,いしき
robbery|強盗(事件)||ごうとう,じけん
roster|勤務当番表、名簿||きんむとうばんひょう,めいぼ
routine|決まりきった仕事、日課||き,しごと,にっか
rubbish|ごみ、くだらないもの||
rudeness|無礼、不作法||ぶれい,ぶさほう
runway|滑走路||かっそうろ
rust|さび||
safari|(アフリカでの)狩猟旅行、サファリ||しゅりょうりょこう
salmon|サケ||
sanctuary|(鳥獣の)保護区、聖域||ちょうじゅう,ほごく,せいいき
sanitation|公衆衛生、衛生設備||こうしゅうえいせい,えいせいせつび
satellite|(人工)衛星||じんこう,えいせい
Saturn|土星||どせい
scam|詐欺、ペテン||さぎ
scenery|(美しい)景色、舞台装置||うつく,けしき,ぶたいそうち
scheme|計画、たくらみ||けいかく
scope|(活動・研究などの)範囲、余地||かつどう,けんきゅう,はんい,よち
script|台本、脚本||だいほん,きゃくほん
scrutiny|綿密な調査、監視||めんみつ,ちょうさ,かんし
sculpture|彫刻(作品)||ちょうこく,さくひん
scurvy|壊血病||かいけつびょう
seabed|海底||かいてい
seclusion|隔絶、隠遁||かくぜつ,いんとん
sector|(産業などの)部門、分野||さんぎょう,ぶもん,ぶんや
security|安全、警備||あんぜん,けいび
segment|部分、区分||ぶぶん,くぶん
seizure|押収、(病気の)発作||おうしゅう,びょうき,ほっさ
selection|選択、選ばれたもの||せんたく,えら
Senate|(アメリカなどの)上院||じょういん
sensation|感覚、大評判||かんかく,だいひょうばん
sensitivity|敏感さ、感受性||びんかん,かんじゅせい
sentence|(刑の)判決、文||けい,はんけつ,ぶん
sequel|(小説・映画などの)続編||しょうせつ,えいが,ぞくへん
sermon|(教会での)説教||きょうかい,せっきょう
session|会合、(議会の)開会||かいごう,ぎかい,かいかい
settlement|合意、解決、入植地||ごうい,かいけつ,にゅうしょくち
settler|入植者、開拓者||にゅうしょくしゃ,かいたくしゃ
sewage|下水、汚水||げすい,おすい
sewer|下水道、下水管||げすいどう,げすいかん
shake-up|(組織の)大改革、再編||そしき,だいかいかく,さいへん
shard|(ガラス・陶器などの)破片||とうき,はへん
shelter|避難所、住まい||ひなんしょ,す
shipwreck|難破(船)||なんぱ,ふね
shortage|不足||ふそく
shortfall|不足(額)||ふそく,がく
showdown|(最終的な)対決、決着の場||さいしゅうてき,たいけつ,けっちゃく,ば
shrinkage|縮小、減少||しゅくしょう,げんしょう
shuttle|近距離往復便||きんきょりおうふくびん
sibling|(男女の別なく)兄弟姉妹||だんじょ,べつ,きょうだいしまい
signature|署名、特徴||しょめい,とくちょう
significance|重要性、意義||じゅうようせい,いぎ
simulation|模擬実験、シミュレーション||もぎじっけん
sin|(宗教・道徳上の)罪||しゅうきょう,どうとくじょう,つみ
sincerity|誠実さ||せいじつ
skepticism|懐疑(的な態度)||かいぎ,てき,たいど
skull|頭蓋骨||ずがいこつ
slant|傾斜、偏った見方||けいしゃ,かたよ,みかた
slaughter|(大量)虐殺、食肉処理||たいりょう,ぎゃくさつ,しょくにくしょり
slavery|奴隷制度||どれいせいど
slump|(売り上げなどの)急落、不調||う,あ,きゅうらく,ふちょう
smuggler|密輸業者||みつゆぎょうしゃ
sobriety|しらふ、節酒||せっしゅ
socket|(電気の)コンセント、受け口||でんき,う,ぐち
soil|土壌、土||どじょう,つち
solar power|太陽光発電、太陽エネルギー||たいようこうはつでん,たいよう
solemnity|厳粛さ、荘厳さ||げんしゅく,そうごん
solitude|孤独、独りでいること||こどく,ひと
solstice|夏至、冬至||げし,とうじ
solution|解決(策)、溶液||かいけつ,さく,ようえき
sonar|水中音波探知機、ソナー||すいちゅうおんぱたんちき
sophistication|洗練、精巧さ||せんれん,せいこう
soybean|大豆||だいず
spacecraft|宇宙船、宇宙探査機||うちゅうせん,うちゅうたんさき
spaceship|宇宙船||うちゅうせん
sparrow|スズメ||
species|(生物の)種||せいぶつ,しゅ
specimen|標本、見本||ひょうほん,みほん
spectacle|(壮大な)光景、見世物||そうだい,こうけい,みせもの
spectator|(スポーツなどの)観客||かんきゃく
speculation|推測、投機||すいそく,とうき
spell|一続きの期間、呪文||ひとつづ,きかん,じゅもん
sperm|精子||せいし
sphere|球体、領域||きゅうたい,りょういき
spine|背骨、脊柱||せぼね,せきちゅう
spite|悪意、意地悪||あくい,いじわる
spleen|脾臓||ひぞう
splinter|(木などの)とげ、細長い破片||き,ほそなが,はへん
spontaneity|自発性、自然さ||じはつせい,しぜん
square|正方形、広場||せいほうけい,ひろば
squid|イカ||
stability|安定(性)||あんてい,せい
stain|しみ、汚れ||よご
stamina|体力、持久力||たいりょく,じきゅうりょく
standstill|停止、行き詰まり||ていし,い,づ
starvation|飢餓、餓死||きが,がし
statistics|統計(学)||とうけい,がく
stem|(草木の)茎、幹||くさき,くき,みき
stimulation|刺激(すること)||しげき
stimulus|刺激(となるもの)||しげき
stock|在庫、株式||ざいこ,かぶしき
stopover|(旅行の)途中下車、短期滞在||りょこう,とちゅうげしゃ,たんきたいざい
storage|貯蔵、保管||ちょぞう,ほかん
storehouse|倉庫、(知識などの)宝庫||そうこ,ちしき,ほうこ
strain|緊張、負担||きんちょう,ふたん
strategy|戦略、方策||せんりゃく,ほうさく
stroke|脳卒中、一打||のうそっちゅう,いちだ
structure|構造、建造物||こうぞう,けんぞうぶつ
stunt|妙技、離れ業||みょうぎ,はな,わざ
submission|提出(物)、服従||ていしゅつ,もの,ふくじゅう
subordinate|部下、下位の人||ぶか,かい,ひと
subscription|定期購読(料)、会費||ていきこうどく,りょう,かいひ
subsidy|補助金、助成金||ほじょきん,じょせいきん
subsistence|最低限の生活、生存||さいていげん,せいかつ,せいぞん
substance|物質、中身||ぶっしつ,なかみ
substitution|代用、置き換え||だいよう,お,か
subtlety|微妙さ、繊細さ||びみょう,せんさい
subtraction|引き算、控除||ひ,ざん,こうじょ
succession|連続、継承||れんぞく,けいしょう
successor|後継者、後任者||こうけいしゃ,こうにんしゃ
suite|(ホテルの)スイートルーム、一続きの部屋||ひとつづ,へや
sulfur|硫黄||いおう
sulfuric acid|硫酸||りゅうさん
summit|首脳会談、頂上||しゅのうかいだん,ちょうじょう
superstition|迷信||めいしん
supervision|監督、管理||かんとく,かんり
supervisor|監督者、上司||かんとくしゃ,じょうし
supporter|支持者、後援者||しじしゃ,こうえんしゃ
suppression|鎮圧、抑制||ちんあつ,よくせい
supremacy|優位、主権||ゆうい,しゅけん
surcharge|追加料金、割増料金||ついかりょうきん,わりましりょうきん
surgery|(外科)手術、外科||げか,しゅじゅつ,げか
surveillance|(容疑者などの)監視||ようぎしゃ,かんし
survey|(意見などの)調査、測量||いけん,ちょうさ,そくりょう
suspension|(一時的な)停止、停学、停職||いちじてき,ていし,ていがく,ていしょく
suspicion|疑い、容疑||うたが,ようぎ
sustainability|持続可能性||じぞくかのうせい
sustenance|食物、栄養||しょくもつ,えいよう
swamp|沼地、湿地||ぬまち,しっち
swarm|(昆虫などの)群れ、大群||こんちゅう,む,たいぐん
sweat|汗||あせ
sympathy|同情、共感||どうじょう,きょうかん
symptom|症状、兆候||しょうじょう,ちょうこう
syndrome|症候群||しょうこうぐん
synthesis|総合、合成||そうごう,ごうせい
tactics|戦術、作戦||せんじゅつ,さくせん
tariff|関税、料金表||かんぜい,りょうきんひょう
technique|技術、技巧||ぎじゅつ,ぎこう
tedium|退屈、単調さ||たいくつ,たんちょう
temper|気性、短気||きしょう,たんき
temperament|気質、気性||きしつ,きしょう
temptation|誘惑||ゆうわく
tenant|借家人、賃借人||しゃくやにん,ちんしゃくにん
tension|緊張(状態)||きんちょう,じょうたい
termination|終了、(契約の)満了||しゅうりょう,けいやく,まんりょう
termite|シロアリ||
terrain|地形、地勢||ちけい,ちせい
territory|領土、縄張り||りょうど,なわば
testament|証拠(となるもの)、遺言(書)||しょうこ,ゆいごん,しょ
texture|手触り、質感||てざわ,しつかん
theft|窃盗、盗み||せっとう,ぬす
thermostat|温度自動調節器、サーモスタット||おんどじどうちょうせつき
thesis|(学位)論文、主張||がくい,ろんぶん,しゅちょう
thief|泥棒||どろぼう
thigh|太もも||ふと
thorn|(植物の)とげ||しょくぶつ
threat|脅し、脅威||おど,きょうい
throne|王座、王位||おうざ,おうい
timetable|時刻表、時間割||じこくひょう,じかんわり
timidity|臆病、内気||おくびょう,うちき
tip|先端、助言、チップ||せんたん,じょげん
token|しるし、代用貨幣||だいようかへい
tolerance|寛容、忍耐(力)||かんよう,にんたい,ちから
toll|(道路などの)通行料、死傷者数||どうろ,つうこうりょう,ししょうしゃすう
tomb|墓||はか
torch|たいまつ、聖火||せいか
torment|(激しい)苦痛、苦悩||はげ,くつう,くのう
tornado|竜巻||たつまき
torture|拷問、ひどい苦痛||ごうもん,くつう
toxin|毒素||どくそ
trafficking|(麻薬などの)密売、不正取引||まやく,みつばい,ふせいとりひき
tragedy|悲劇、惨事||ひげき,さんじ
trait|(性格などの)特徴、特性||せいかく,とくちょう,とくせい
traitor|裏切り者、反逆者||うらぎ,しゃ,はんぎゃくしゃ
trance|催眠状態、恍惚状態||さいみんじょうたい,こうこつじょうたい
transaction|(商)取引、処理||しょう,とりひき,しょり
transcript|写し、成績証明書||うつ,せいせきしょうめいしょ
transcription|書き写すこと、筆写||か,うつ,ひっしゃ
transformation|(完全な)変化、変形||かんぜん,へんか,へんけい
transmission|伝達、(病気の)伝染||でんたつ,びょうき,でんせん
transparency|透明性||とうめいせい
trauma|精神的外傷、トラウマ||せいしんてきがいしょう
treaty|(国家間の)条約||こっかかん,じょうやく
tremor|小さな地震、震え||ちい,じしん,ふる
triumph|大勝利、偉業||だいしょうり,いぎょう
tropic|回帰線、(the ~sで)熱帯地方||かいきせん,ねったいちほう
tropical rain forest|熱帯雨林||ねったいうりん
tuition|授業料||じゅぎょうりょう
tuition fee|授業料、学費||じゅぎょうりょう,がくひ
tuna|マグロ||
turtle|カメ||
tyranny|専制政治、圧制||せんせいせいじ,あっせい
tyrant|暴君、専制君主||ぼうくん,せんせいくんしゅ
undergraduate|(学部の)大学生||がくぶ,だいがくせい
unemployment|失業(率)||しつぎょう,りつ
union|労働組合、結合||ろうどうくみあい,けつごう
upbringing|(子供時代の)しつけ、育ち||こどもじだい,そだ
upheaval|(社会などの)大変動、激変||しゃかい,だいへんどう,げきへん
uproar|大騒ぎ、騒動||おおさわ,そうどう
upside|(悪い状況での)よい面、上側||わる,じょうきょう,めん,うえがわ
upturn|(景気などの)好転、上昇||けいき,こうてん,じょうしょう
Uranus|天王星||てんのうせい
urgency|緊急(性)||きんきゅう,せい
utensil|(台所などの)用具、器具||だいどころ,ようぐ,きぐ
utility|(電気・ガスなどの)公共事業、有用性||でんき,こうきょうじぎょう,ゆうようせい
utterance|発言、言葉を発すること||はつげん,ことば,はっ
vacancy|空室、(職の)欠員||くうしつ,しょく,けついん
vaccine|ワクチン||
vacuum|真空、空白||しんくう,くうはく
validity|妥当性、有効性||だとうせい,ゆうこうせい
vandalism|(公共物などの)破壊行為||こうきょうぶつ,はかいこうい
vanity|虚栄心、うぬぼれ||きょえいしん
variation|変化、変動||へんか,へんどう
vault|(銀行などの)金庫室、地下貯蔵室||ぎんこう,きんこしつ,ちかちょぞうしつ
vegetation|(ある地域の)植物、草木||ちいき,しょくぶつ,くさき
vein|静脈、血管||じょうみゃく,けっかん
venture|(冒険的な)事業、ベンチャー||ぼうけんてき,じぎょう
venue|開催地、会場||かいさいち,かいじょう
Venus|金星||きんせい
verge|(~の)間際、瀬戸際||まぎわ,せとぎわ
verification|検証、立証||けんしょう,りっしょう
vertebrate|脊椎動物||せきついどうぶつ
vessel|(大型の)船、容器、血管||おおがた,ふね,ようき,けっかん
vibration|振動||しんどう
vicinity|近辺、付近||きんぺん,ふきん
victory|勝利||しょうり
viewpoint|観点、見地||かんてん,けんち
vigilance|警戒、用心||けいかい,ようじん
vigor|活力、元気||かつりょく,げんき
violation|違反、侵害||いはん,しんがい
virus|ウイルス||
vitality|活力、生命力||かつりょく,せいめいりょく
vocation|天職、職業||てんしょく,しょくぎょう
volcano|火山||かざん
voucher|商品引換券、割引券||しょうひんひきかえけん,わりびきけん
vulnerability|(攻撃などに対する)弱さ、もろさ||こうげき,たい,よわ
vulture|ハゲワシ||
walnut|クルミ||
ward|病棟、(都市の)区||びょうとう,とし,く
warehouse|(商品の)倉庫||しょうひん,そうこ
warranty|(商品の)保証(書)||しょうひん,ほしょう,しょ
warrior|戦士、武人||せんし,ぶじん
weaponry|兵器類||へいきるい
weapons|武器、兵器||ぶき,へいき
weariness|疲労、退屈||ひろう,たいくつ
welfare|福祉、幸福||ふくし,こうふく
well-being|幸福、健康(な状態)||こうふく,けんこう,じょうたい
wetland|湿地(帯)||しっち,たい
wheat|小麦||こむぎ
wholesaler|卸売業者||おろしうりぎょうしゃ
width|(横)幅||よこ,はば
wilderness|荒野、原生自然||こうや,げんせいしぜん
wildfire|山火事、野火||やまかじ,のび
withdrawal|撤退、(預金の)引き出し||てったい,よきん,ひ,だ
witness|目撃者、証人||もくげきしゃ,しょうにん
workforce|(全)労働人口、全従業員||ぜん,ろうどうじんこう,ぜんじゅうぎょういん
workout|(体の)トレーニング、運動||からだ,うんどう
workshop|作業場、研修会||さぎょうば,けんしゅうかい
wreckage|(事故などの)残骸||じこ,ざんがい
wrinkle|しわ||
wrist|手首||てくび
yardstick|(評価の)物差し、尺度||ひょうか,ものさ,しゃくど
yearning|切望、憧れ||せつぼう,あこが
zinc|亜鉛||あえん`,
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
ancient|古代の||こだい
anonymous|匿名の||とくめい
Antarctic|南極の||なんきょく
anxious|心配している、切望して||しんぱい,せつぼう
apparent|明らかな、見たところ~らしい||あき,み
applicable|適用できる、当てはまる||てきよう,あ
appreciative|感謝している||かんしゃ
apprehensive|(先のことを)心配している||さき,しんぱい
appropriate|適切な、ふさわしい||てきせつ
approximate|おおよその||
aquatic|水生の、水中の||すいせい,すいちゅう
archaic|古めかしい、旧式の||ふる,きゅうしき
arguable|議論の余地がある||ぎろん,よち
articulate|(考えを)はっきり述べられる||かんが,の
artificial|人工の||じんこう
assertive|自己主張のはっきりした||じこしゅちょう
associated|関連した||かんれん
assorted|各種取り合わせた||かくしゅと,あ
assured|自信のある、確実な||じしん,かくじつ
astonishing|驚くべき||おどろ
astute|洞察力のある、機敏な||どうさつりょく,きびん
attentive|注意深い、よく気を配る||ちゅういぶか,き,くば
audible|聞こえる、聞き取れる||き,き,と
autonomous|自治の、自律した||じち,じりつ
available|利用できる、入手できる||りよう,にゅうしゅ
aware|(~に)気づいている||き
awkward|ぎこちない、気まずい||き
bankrupt|破産した||はさん
barren|(土地が)不毛の||とち,ふもう
bashful|内気な、恥ずかしがりの||うちき,は
basic|基本的な||きほんてき
bearable|耐えられる||た
behavioral|行動の、行動に関する||こうどう,こうどう,かん
beneficial|有益な||ゆうえき
biased|偏った||かたよ
bilingual|2言語を話す||げんご,はな
binding|拘束力のある||こうそくりょく
biographical|伝記の||でんき
blissful|この上なく幸福な||うえ,こうふく
blunt|(刃などが)鈍い、無遠慮な||は,にぶ,ぶえんりょ
blurry|ぼやけた||
bold|大胆な||だいたん
boring|(人を)退屈させる||ひと,たいくつ
botanical|植物の、植物学の||しょくぶつ,しょくぶつがく
boundless|限りない、無限の||かぎ,むげん
brave|勇敢な||ゆうかん
brief|短時間の、簡潔な||たんじかん,かんけつ
brisk|きびきびした、活発な||かっぱつ
broad|幅の広い||はば,ひろ
brutal|残忍な、容赦のない||ざんにん,ようしゃ
bulky|かさばる、大きくて扱いにくい||おお,あつか
calm|落ち着いた、穏やかな||お,つ,おだ
candid|率直な、包み隠しのない||そっちょく,つつ,かく
canine|犬の、イヌ科の||いぬ,か
capable|能力のある、(~が)できる||のうりょく
carnivorous|肉食(性)の||にくしょく,せい
catastrophic|壊滅的な、大惨事の||かいめつてき,だいさんじ
cautious|用心深い、慎重な||ようじんぶか,しんちょう
ceaseless|絶え間ない||た,ま
cellular|細胞の、携帯電話の||さいぼう,けいたいでんわ
centralized|中央集権化された、集中した||ちゅうおうしゅうけんか,しゅうちゅう
chaotic|混沌とした、大混乱の||こんとん,だいこんらん
charitable|慈善の、慈悲深い||じぜん,じひぶか
charming|魅力的な||みりょくてき
chronological|年代順の||ねんだいじゅん
classified|機密扱いの、分類された||きみつあつか,ぶんるい
clerical|事務の、聖職者の||じむ,せいしょくしゃ
climatic|気候の||きこう
clinical|臨床の||りんしょう
clumsy|不器用な||ぶきよう
coarse|きめの粗い、下品な||あら,げひん
colonial|植民地の||しょくみんち
combative|闘争的な、けんか腰の||とうそうてき,こし
commemorative|記念の||きねん
commendable|立派な、ほめるに足る||りっぱ,た
communal|共同の、共同体の||きょうどう,きょうどうたい
comparable|(~に)匹敵する、比較できる||ひってき,ひかく
compassionate|情け深い、思いやりのある||なさ,ぶか,おも
compatible|両立できる、互換性のある||りょうりつ,ごかんせい
compelling|説得力のある、人を引きつける||せっとくりょく,ひと,ひ
competent|有能な||ゆうのう
competitive|競争の激しい、競争心の強い||きょうそう,はげ,きょうそうしん,つよ
complementary|補足的な、補い合う||ほそくてき,おぎな,あ
complicated|複雑な、込み入った||ふくざつ,こ,い
complimentary|無料の、称賛の||むりょう,しょうさん
composed|落ち着いた、冷静な||お,つ,れいせい
comprehensible|理解できる、わかりやすい||りかい
comprehensive|包括的な、広範囲の||ほうかつてき,こうはんい
conceited|うぬぼれた||
concise|簡潔な||かんけつ
conclusive|決定的な||けっていてき
concrete|具体的な||ぐたいてき
conditional|条件つきの||じょうけん
confidential|秘密の、内密の||ひみつ,ないみつ
congested|混雑した||こんざつ
conscientious|良心的な、念入りな||りょうしんてき,ねんい
consecutive|連続した||れんぞく
consequent|結果として起こる||けっか,お
conservative|保守的な、控えめな||ほしゅてき,ひか
considerable|(量などが)かなりの、相当な||りょう,そうとう
considerate|思いやりのある||おも
consistent|首尾一貫した、矛盾のない||しゅびいっかん,むじゅん
constant|絶え間ない、一定の||た,ま,いってい
contemporary|現代の、同時代の||げんだい,どうじだい
continental|大陸の||たいりく
continual|断続的な、頻繁な||だんぞくてき,ひんぱん
contradictory|矛盾した||むじゅん
controversial|論争を引き起こす、議論の的となる||ろんそう,ひ,お,ぎろん,まと
conventional|従来の、慣習的な||じゅうらい,かんしゅうてき
convicted|有罪判決を受けた||ゆうざいはんけつ,う
cooperative|協力的な||きょうりょくてき
copious|おびただしい、大量の||たいりょう
cordial|心のこもった、誠心誠意の||こころ,せいしんせいい
corporate|企業の、法人の||きぎょう,ほうじん
correlative|相関的な||そうかんてき
corrosive|腐食性の||ふしょくせい
corrupt|堕落した、腐敗した||だらく,ふはい
costly|高価な、犠牲の大きい||こうか,ぎせい,おお
counterfeit|(紙幣などが)偽造の、にせの||しへい,ぎぞう
courageous|勇気のある||ゆうき
courteous|礼儀正しい||れいぎただ
cowardly|臆病な||おくびょう
cozy|居心地のよい||いごこち
crafty|悪賢い||わるがしこ
crisp|パリパリした、(空気が)さわやかな||くうき
crispy|カリカリした||
critical|重大な、批判的な||じゅうだい,ひはんてき
crooked|曲がった、不正直な||ま,ふしょうじき
crude|天然のままの、粗雑な||てんねん,そざつ
cruel|残酷な||ざんこく
cumulative|累積的な||るいせきてき
curable|治療できる、治せる||ちりょう,なお
curious|好奇心の強い||こうきしん,つよ
cursed|呪われた||のろ
customary|慣例の、習慣的な||かんれい,しゅうかんてき
cynical|皮肉な、冷笑的な||ひにく,れいしょうてき
dairy|酪農の、乳製品の||らくのう,にゅうせいひん
damaged|損傷を受けた||そんしょう,う
damp|湿っぽい、じめじめした||しめ
daring|(行動が)大胆な、向こう見ずな||こうどう,だいたん,む,み
dazed|ぼう然とした||ぜん
deadlocked|行き詰まった||い,づ
deadly|命にかかわる、致命的な||いのち,ちめいてき
debatable|議論の余地のある||ぎろん,よち
deceased|亡くなった、死去した||な,しきょ
deceitful|人をだます、うそつきの||ひと
decent|きちんとした、まずまずの||
deceptive|人を惑わせる、見かけと違う||ひと,まど,み,ちが
decisive|決定的な、決断力のある||けっていてき,けつだんりょく
dedicated|献身的な、熱心な||けんしんてき,ねっしん
defiant|反抗的な||はんこうてき
deficient|不足している、不十分な||ふそく,ふじゅうぶん
definite|明確な、確定した||めいかく,かくてい
dehydrated|脱水状態の、乾燥させた||だっすいじょうたい,かんそう
dejected|落胆した、しょんぼりした||らくたん
delirious|(高熱などで)うわごとを言う、狂喜した||こうねつ,い,きょうき
deniable|否定できる||ひてい
dependable|頼りになる||たよ
depressed|落ち込んだ、不景気の||お,こ,ふけいき
deserted|人けのない、見捨てられた||ひと,みす
desperate|必死の、絶望的な||ひっし,ぜつぼうてき
destined|(~する)運命にある||うんめい
detachable|取り外しできる||と,はず
detached|分離した、私情を挟まない||ぶんり,しじょう,はさ
detectable|検出できる||けんしゅつ
detrimental|(~に)害を及ぼす、有害な||がい,およ,ゆうがい
devious|ずる賢い、不正な||がしこ,ふせい
devoted|献身的な、熱愛する||けんしんてき,ねつあい
diagonal|斜めの、対角線の||なな,たいかくせん
digestive|消化の||しょうか
diligent|勤勉な||きんべん
disappointing|期待外れの||きたいはず
disastrous|災害を引き起こす、悲惨な||さいがい,ひ,お,ひさん
discernible|見分けられる、識別できる||みわ,しきべつ
discouraging|がっかりさせる||
discreet|慎重な、口の堅い||しんちょう,くち,かた
discriminatory|差別的な||さべつてき
dismal|陰気な、惨めな||いんき,みじ
dismayed|うろたえた、がっかりした||
disobedient|反抗的な、言うことを聞かない||はんこうてき,い,き
disorderly|乱雑な、治安を乱す||らんざつ,ちあん,みだ
dispensable|なくても済む||す
disposable|使い捨ての||つか,す
disputed|論争になっている||ろんそう
disruptive|混乱を引き起こす||こんらん,ひ,お
distant|遠い||とお
distinct|はっきりと異なる、明瞭な||こと,めいりょう
distressed|苦しんでいる、動揺した||くる,どうよう
distressing|痛ましい、つらい||いた
divine|神の、神聖な||かみ,しんせい
domestic|国内の、家庭の||こくない,かてい
dominant|支配的な、優勢な||しはいてき,ゆうせい
drastic|抜本的な、思い切った||ばっぽんてき,おも,き
dreadful|恐ろしい、ひどい||おそ
dreary|(天気・生活などが)わびしい、陰うつな||てんき,せいかつ,いん
drowsy|眠い、うとうとしている||ねむ
drunk|(酒に)酔った||さけ,よ
due|(支払い)期限の来た、(~する)予定の||しはら,きげん,き,よてい
dull|鈍い、面白くない||にぶ,おもしろ
dutiful|忠実な、本分を守る||ちゅうじつ,ほんぶん,まも
dynamic|活動的な、動的な||かつどうてき,どうてき
earnest|真剣な、まじめな||しんけん
eccentric|風変わりな||ふうが
ecstatic|有頂天の、大喜びの||うちょうてん,おおよろこ
edible|食べられる、食用の||た,しょくよう
eerie|不気味な、ぞっとする||ぶきみ
effective|効果的な、有効な||こうかてき,ゆうこう
efficient|効率のよい||こうりつ
elaborate|手の込んだ、念入りな||て,こ,ねんい
endangered|絶滅の危機にさらされた||ぜつめつ,きき
endocrine|内分泌の||ないぶんぴつ
endurable|我慢できる||がまん
energetic|精力的な、元気いっぱいの||せいりょくてき,げんき
enormous|巨大な、莫大な||きょだい,ばくだい
ensuing|続いて起こる、次の||つづ,お,つぎ
enthusiastic|熱狂的な、熱心な||ねっきょうてき,ねっしん
envious|うらやましがる、ねたんでいる||
equal|等しい、平等な||ひと,びょうどう
equivalent|同等の、相当する||どうとう,そうとう
erratic|不規則な、とっぴな||ふきそく
essential|不可欠な、本質的な||ふかけつ,ほんしつてき
eternal|永遠の||えいえん
ethical|倫理的な、道徳上の||りんりてき,どうとくじょう
ethnic|民族の||みんぞく
evasive|言い逃れの、回避的な||い,のが,かいひてき
evil|邪悪な||じゃあく
evolutionary|進化の||しんか
exceptional|例外的な、非常に優れた||れいがいてき,ひじょう,すぐ
excessive|過度の||かど
exclusive|独占的な、排他的な||どくせんてき,はいたてき
extensive|広範囲にわたる、大規模な||こうはんい,だいきぼ
extinct|絶滅した||ぜつめつ
extreme|極端な、極度の||きょくたん,きょくど
faithful|忠実な、誠実な||ちゅうじつ,せいじつ
fake|にせの、偽造の||ぎぞう
false|誤った、虚偽の||あやま,きょぎ
familiar|よく知られている、なじみのある||し
fanatical|狂信的な||きょうしんてき
fancy|装飾的な、高級な||そうしょくてき,こうきゅう
fascinated|魅了された||みりょう
fascinating|魅惑的な、とても面白い||みわくてき,おもしろ
fatal|致命的な、命取りの||ちめいてき,いのちと
faulty|欠陥のある、誤った||けっかん,あやま
federal|連邦(政府)の||れんぽう,せいふ
feeble|弱々しい、かすかな||よわよわ
ferocious|どう猛な、猛烈な||もう,もうれつ
fertile|(土地が)肥えた、繁殖力のある||とち,こ,はんしょくりょく
fictional|架空の、小説の||かくう,しょうせつ
fictitious|虚構の、偽りの||きょこう,いつわ
filthy|不潔な、汚れた||ふけつ,よご
financial|財政上の、金融の||ざいせいじょう,きんゆう
finite|有限の||ゆうげん
firsthand|直接の、じかに得た||ちょくせつ,え
fixed|固定した、決まった||こてい,き
flawed|(考えなどに)欠陥のある||かんが,けっかん
flexible|柔軟な、融通の利く||じゅうなん,ゆうずう,き
fluent|流ちょうな||りゅう
formal|正式の、形式ばった||せいしき,けいしき
formidable|手ごわい、恐るべき||て,おそ
forthcoming|来たるべき、近く行われる||き,ちか,おこな
fortunate|幸運な||こううん
fragile|壊れやすい||こわ
fragrant|香りのよい||かお
frank|(話し方が)率直な||はな,かた,そっちょく
frantic|取り乱した、大あわての||と,みだ,おお
fraudulent|詐欺の、不正な||さぎ,ふせい
frustrated|欲求不満の、いらいらした||よっきゅうふまん
functional|機能的な、実用的な||きのうてき,じつようてき
fundamental|基本的な、根本的な||きほんてき,こんぽんてき
furious|激怒した、猛烈な||げきど,もうれつ
furnished|家具つきの||かぐ
fussy|(ささいなことに)口うるさい、好みにうるさい||くち,この
gaudy|派手な、けばけばしい||はで
general|一般的な、全体の||いっぱんてき,ぜんたい
generous|気前のよい||きまえ
genetic|遺伝(子)の||いでん,こ
gentle|優しい、穏やかな||やさ,おだ
gloomy|薄暗い、陰気な||うすぐら,いんき
glossy|つやのある||
gracious|丁重な、親切な||ていちょう,しんせつ
graphic|(描写が)生々しい、図による||びょうしゃ,なまなま,ず
gravitational|重力の、引力の||じゅうりょく,いんりょく
habitual|習慣的な、いつもの||しゅうかんてき
hardy|丈夫な、頑健な||じょうぶ,がんけん
harmful|有害な||ゆうがい
harsh|厳しい、過酷な||きび,かこく
hasty|急いだ、軽率な||いそ,けいそつ
haunted|幽霊の出る||ゆうれい,で
hectic|てんてこ舞いの、大忙しの||ま,おおいそが
herbivorous|草食(性)の||そうしょく,せい
hereditary|遺伝性の、世襲の||いでんせい,せしゅう
hesitant|ためらいがちな||
holistic|全体論的な、総合的な||ぜんたいろんてき,そうごうてき
holy|神聖な||しんせい
horizontal|水平の、横の||すいへい,よこ
horrible|恐ろしい、ひどく不快な||おそ,ふかい
hospitable|もてなしのよい||
huge|巨大な||きょだい
humanitarian|人道主義の、人道的な||じんどうしゅぎ,じんどうてき
humble|謙虚な、質素な||けんきょ,しっそ
hypocritical|偽善的な||ぎぜんてき
hypodermic|皮下(注射)の||ひか,ちゅうしゃ
hypothetical|仮説上の、仮定の||かせつじょう,かてい
hysterical|ヒステリックな、異常に興奮した||いじょう,こうふん
idealistic|理想主義的な||りそうしゅぎてき
identical|全く同じ、同一の||まった,おな,どういつ
identifiable|身元を確認できる、識別可能な||みもと,かくにん,しきべつかのう
idle|仕事をしていない、怠けた||しごと,なま
ignoble|卑劣な、下品な||ひれつ,げひん
ignorant|無知な||むち
illegal|違法な||いほう
illegible|(文字が)読みにくい、判読できない||もじ,よ,はんどく
illegitimate|違法の、正当と認められない||いほう,せいとう,みと
illiterate|読み書きのできない||よ,か
illogical|非論理的な||ひろんりてき
immeasurable|計り知れない||はか,し
immediate|即座の、当面の||そくざ,とうめん
immense|巨大な、計り知れないほどの||きょだい,はか,し
immortal|不死の、不滅の||ふし,ふめつ
immovable|動かせない、固定した||うご,こてい
immune|免疫のある||めんえき
impaired|(機能が)損なわれた、障害のある||きのう,そこ,しょうがい
impassable|通行できない||つうこう
impersonal|人間味のない、個人にかかわらない||にんげんみ,こじん
implicit|暗黙の、それとなしの||あんもく
imposing|堂々とした、印象的な||どうどう,いんしょうてき
impotent|無力な||むりょく
impractical|非実用的な、現実的でない||ひじつようてき,げんじつてき
impressive|印象的な、見事な||いんしょうてき,みごと
improper|不適切な、無作法な||ふてきせつ,ぶさほう
impulsive|衝動的な||しょうどうてき
inaccurate|不正確な||ふせいかく
inadequate|不十分な、不適切な||ふじゅうぶん,ふてきせつ
inanimate|生命のない||せいめい
inappropriate|不適切な、ふさわしくない||ふてきせつ
inaudible|聞こえない、聞き取れない||き,き,と
incessant|ひっきりなしの||
incisive|(批評などが)鋭い、痛烈な||ひひょう,するど,つうれつ
inclined|(~する)傾向がある、(~)したいと思う||けいこう,おも
inclusive|すべてを含んだ、包括的な||ふく,ほうかつてき
incompetent|無能な||むのう
incomprehensible|理解できない||りかい
inconsiderate|思いやりのない||おも
incredible|信じられない(ほどの)||しん
incurable|不治の、治せない||ふじ,なお
indebted|恩義がある、借金がある||おんぎ,しゃっきん
indefinite|不明確な、無期限の||ふめいかく,むきげん
indicative|(~を)示す、暗示する||しめ,あんじ
indigenous|(その土地に)固有の、先住の||とち,こゆう,せんじゅう
indispensable|なくてはならない、必要不可欠な||ひつようふかけつ
indisputable|議論の余地のない、明白な||ぎろん,よち,めいはく
indulgent|甘やかす、大目に見る||あま,おおめ,み
industrial|産業の、工業の||さんぎょう,こうぎょう
inedible|食べられない||た
inefficient|非効率な||ひこうりつ
ineligible|資格のない||しかく
inept|(技能が)不器用な、的外れの||ぎのう,ぶきよう,まとはず
inexpensive|(値段が)安い||ねだん,やす
infectious|感染性の、うつりやすい||かんせんせい
inferior|劣った、下位の||おと,かい
infinite|無限の||むげん
inflexible|柔軟性のない、融通の利かない||じゅうなんせい,ゆうずう,き
influential|影響力のある||えいきょうりょく
informative|有益な情報を与える、ためになる||ゆうえき,じょうほう,あた
ingenious|(発想などが)巧妙な、独創的な||はっそう,こうみょう,どくそうてき
inherent|本来備わっている、固有の||ほんらいそな,こゆう
inhospitable|(場所が)住みにくい、無愛想な||ばしょ,す,ぶあいそう
initial|最初の、初期の||さいしょ,しょき
inland|内陸の||ないりく
innocent|無罪の、無邪気な||むざい,むじゃき
innovative|革新的な||かくしんてき
insane|正気でない||しょうき
insensitive|鈍感な、無神経な||どんかん,むしんけい
insightful|洞察力に富んだ||どうさつりょく,と
insistent|言い張る、しつこい||い,は
insoluble|(問題が)解決できない、溶けない||もんだい,かいけつ,と
instant|即時の、即席の||そくじ,そくせき
institutional|制度上の、機関の||せいどじょう,きかん
instrumental|(実現に)役立つ、重要な役割を果たす||じつげん,やくだ,じゅうよう,やくわり,は
insufficient|(量などが)不足した、不十分な||りょう,ふそく,ふじゅうぶん
insulting|侮辱的な、無礼な||ぶじょくてき,ぶれい
integral|(全体に)不可欠な、一体となった||ぜんたい,ふかけつ,いったい
intelligible|(話などが)理解しやすい、明瞭な||はなし,りかい,めいりょう
intense|強烈な、激しい||きょうれつ,はげ
intensive|集中的な||しゅうちゅうてき
intentional|意図的な、故意の||いとてき,こい
intermediate|中級の、中間の||ちゅうきゅう,ちゅうかん
intermittent|断続的な、途切れ途切れの||だんぞくてき,とぎ,とぎ
intimate|親密な||しんみつ
intolerable|耐えられない、我慢できない||た,がまん
intoxicated|酒に酔った、興奮した||さけ,よ,こうふん
intrigued|興味をそそられた||きょうみ
intriguing|興味をそそる||きょうみ
invalid|無効の、根拠のない||むこう,こんきょ
invaluable|計り知れないほど貴重な||はか,し,きちょう
invariable|変わらない、一定の||か,いってい
invasive|侵略的な、(病気が)体に広がる||しんりゃくてき,びょうき,からだ,ひろ
inventive|発明の才のある、独創的な||はつめい,さい,どくそうてき
invincible|無敵の||むてき
invisible|目に見えない||め,み
ironic|皮肉な、反語的な||ひにく,はんごてき
irrational|不合理な、理性のない||ふごうり,りせい
irrelevant|無関係の、見当違いの||むかんけい,けんとうちが
irresistible|抵抗できない、たまらなく魅力的な||ていこう,みりょくてき
irresolute|優柔不断な||ゆうじゅうふだん
irreversible|元に戻せない、取り返しのつかない||もと,もど,と,かえ
isolated|孤立した||こりつ
justifiable|正当と認められる||せいとう,みと
justified|もっともな、正当な||せいとう
juvenile|青少年の||せいしょうねん
knowledgeable|知識の豊富な、精通している||ちしき,ほうふ,せいつう
lawful|合法的な||ごうほうてき
legal|合法の、法律の||ごうほう,ほうりつ
legible|(文字が)読みやすい、判読できる||もじ,よ,はんどく
legislative|立法の||りっぽう
legitimate|合法の、正当な||ごうほう,せいとう
liable|(~)しがちな、法的責任がある||ほうてきせきにん
liberal|寛大な、自由主義の||かんだい,じゆうしゅぎ
lifeless|生命のない、活気のない||せいめい,かっき
likely|ありそうな、(~)しそうな||
literal|文字どおりの||もじ
literate|読み書きのできる||よ,か
lofty|高尚な、非常に高い||こうしょう,ひじょう,たか
logical|論理的な、筋の通った||ろんりてき,すじ,とお
long-term|長期の||ちょうき
loose|緩い、だぶだぶの||ゆる
loyal|忠実な、誠実な||ちゅうじつ,せいじつ
luxurious|豪華な、ぜいたくな||ごうか
magnificent|壮大な、見事な||そうだい,みごと
majestic|威厳のある、雄大な||いげん,ゆうだい
major|主要な、大きな||しゅよう,おお
malicious|悪意のある||あくい
manic|(行動が)熱狂的な、躁病の||こうどう,ねっきょうてき,そうびょう
manipulative|人を巧みに操る||ひと,たく,あやつ
marked|著しい、目立った||いちじる,めだ
massive|巨大な、大規模な||きょだい,だいきぼ
materialistic|物質主義の||ぶっしつしゅぎ
maximal|最大限の||さいだいげん
medieval|中世の||ちゅうせい
mediocre|並みの、平凡な||な,へいぼん
mellow|(味・人柄などが)まろやかな、円熟した||あじ,ひとがら,えんじゅく
menacing|脅迫的な、威嚇するような||きょうはくてき,いかく
merciful|慈悲深い||じひぶか
merciless|無慈悲な、情け容赦のない||むじひ,なさ,ようしゃ
metabolic|(新陳)代謝の||しんちん,たいしゃ
mild|穏やかな、温暖な||おだ,おんだん
miniature|小型の、ミニチュアの||こがた
minimal|最小限の||さいしょうげん
minor|小さな、重要でない||ちい,じゅうよう
minute|微小な、詳細な||びしょう,しょうさい
miscellaneous|種々雑多な||しゅじゅざった
mischievous|いたずら好きな||ず
misleading|誤解を招く||ごかい,まね
mobile|動きやすい、移動式の||うご,いどうしき
moderate|適度な、穏健な||てきど,おんけん
modern|現代の、近代の||げんだい,きんだい
modest|控えめな、ささやかな||ひか
moist|(適度に)湿った、しっとりした||てきど,しめ
momentary|つかの間の、瞬間的な||ま,しゅんかんてき
monetary|通貨の、金銭の||つうか,きんせん
monotonous|単調な||たんちょう
monumental|記念碑的な、途方もない||きねんひてき,とほう
moral|道徳的な||どうとくてき
mortal|死ぬ運命にある、命にかかわる||し,うんめい,いのち
mournful|悲しみに沈んだ||かな,しず
movable|動かせる、移動できる||うご,いどう
muddy|泥だらけの||どろ
multiple|多数の、複合的な||たすう,ふくごうてき
mutual|相互の、共通の||そうご,きょうつう
mythical|神話の、架空の||しんわ,かくう
naive|世間知らずの、単純な||せけんし,たんじゅん
native|出生地の、先住民の||しゅっしょうち,せんじゅうみん
nauseous|吐き気がする、むかつくような||は,け
negligent|怠慢な、不注意な||たいまん,ふちゅうい
negotiable|交渉の余地のある||こうしょう,よち
nervous|緊張した、神経質な||きんちょう,しんけいしつ
noble|高貴な、気高い||こうき,けだか
nonessential|必要不可欠ではない||ひつようふかけつ
nosy|せんさく好きな||す
noticeable|目立つ、人目を引く||めだ,ひとめ,ひ
notorious|(悪いことで)有名な、悪名高い||わる,ゆうめい,あくめいだか
novel|目新しい、斬新な||めあたら,ざんしん
numb|感覚を失った、しびれた||かんかく,うしな
numerous|非常に多くの、多数の||ひじょう,おお,たすう
nutritional|栄養の、栄養上の||えいよう,えいようじょう
nutritious|栄養のある||えいよう
obedient|従順な、素直な||じゅうじゅん,すなお
obese|(病的に)肥満の||びょうてき,ひまん
objective|客観的な||きゃっかんてき
obligatory|義務的な、強制的な||ぎむてき,きょうせいてき
obscure|不明瞭な、無名の||ふめいりょう,むめい
observant|観察力の鋭い、よく気がつく||かんさつりょく,するど,き
obsessed|(考えなどに)取りつかれた||かんが,と
obstructive|妨害する、邪魔になる||ぼうがい,じゃま
obvious|明らかな、明白な||あき,めいはく
odd|奇妙な、奇数の||きみょう,きすう
offensive|不快な、攻撃的な||ふかい,こうげきてき
ominous|不吉な||ふきつ
ongoing|進行中の、継続している||しんこうちゅう,けいぞく
opaque|不透明な、不明瞭な||ふとうめい,ふめいりょう
opposite|反対側の、正反対の||はんたいがわ,せいはんたい
oppressive|抑圧的な、過酷な||よくあつてき,かこく
optimistic|楽観的な||らっかんてき
optional|任意の、自由に選択できる||にんい,じゆう,せんたく
oral|口頭の、口の||こうとう,くち
orbital|軌道の||きどう
ordinary|普通の、ありふれた||ふつう
organic|有機(栽培)の、有機体の||ゆうき,さいばい,ゆうきたい
original|最初の、独創的な||さいしょ,どくそうてき
ornamental|装飾用の||そうしょくよう
orthodox|正統の、一般に認められた||せいとう,いっぱん,みと
outdated|時代遅れの、旧式の||じだいおく,きゅうしき
outgoing|社交的な、外向的な||しゃこうてき,がいこうてき
outstanding|傑出した、目立つ||けっしゅつ,めだ
overall|全体的な、総合的な||ぜんたいてき,そうごうてき
overcast|(空が)曇った、どんよりした||そら,くも
overdue|期限の過ぎた、遅れた||きげん,す,おく
paradoxical|逆説的な、矛盾した||ぎゃくせつてき,むじゅん
parallel|平行の、類似した||へいこう,るいじ
paramount|最高の、最も重要な||さいこう,もっと,じゅうよう
paranoid|被害妄想の、疑い深い||ひがいもうそう,うたが,ぶか
parasitic|寄生する、寄生性の||きせい,きせいせい
partial|部分的な、不公平な||ぶぶんてき,ふこうへい
particular|特定の、特別な||とくてい,とくべつ
passable|まずまずの、通行できる||つうこう
passionate|情熱的な||じょうねつてき
pathetic|哀れな、情けない||あわ,なさ
patriotic|愛国的な||あいこくてき
peculiar|奇妙な、独特の||きみょう,どくとく
pending|未決定の、係争中の||みけってい,けいそうちゅう
penetrating|鋭い、(音・視線などが)突き刺すような||するど,おと,しせん,つ,さ
perilous|(非常に)危険な||ひじょう,きけん
perishable|(食べ物が)腐りやすい||た,もの,くさ
permanent|永続的な、永久の||えいぞくてき,えいきゅう
perpetual|絶え間のない、永続する||た,ま,えいぞく
pessimistic|悲観的な||ひかんてき
petty|取るに足りない、狭量な||と,た,きょうりょう
pharmaceutical|製薬の、薬学の||せいやく,やくがく
phonetic|音声の、発音に即した||おんせい,はつおん,そく
pioneering|先駆的な||せんくてき
pious|信心深い、敬虔な||しんじんふか,けいけん
pitiful|哀れを誘う、痛ましい||あわ,さそ,いた
plain|明白な、飾り気のない||めいはく,かざ,け
plentiful|豊富な、たくさんの||ほうふ
plump|ふっくらした、丸々とした||まるまる
plural|複数の||ふくすう
poisonous|有毒な||ゆうどく
populous|人口の多い||じんこう,おお
possessive|独占欲の強い||どくせんよく,つよ
potent|強力な、効き目のある||きょうりょく,き,め
potential|潜在的な、可能性のある||せんざいてき,かのうせい
practical|実用的な、現実的な||じつようてき,げんじつてき
preceding|(時間・順序が)前の、先立つ||じかん,じゅんじょ,まえ,さきだ
precise|正確な、精密な||せいかく,せいみつ
preconceived|(意見などが)前もって抱かれた||いけん,まえ,いだ
predatory|捕食性の、略奪する||ほしょくせい,りゃくだつ
predictable|予測できる||よそく
preferable|(~より)望ましい||のぞ
pregnant|妊娠している||にんしん
preliminary|予備的な、準備の||よびてき,じゅんび
premature|時期尚早の、早すぎる||じきしょうそう,はや
preoccupied|(考え事などで)頭がいっぱいの、上の空の||かんが,ごと,あたま,うわ,そら
prestigious|名声のある、一流の||めいせい,いちりゅう
primary|主要な、初等の||しゅよう,しょとう
prime|最も重要な、最良の||もっと,じゅうよう,さいりょう
primitive|原始的な||げんしてき
prior|(時間的に)前の、優先する||じかんてき,まえ,ゆうせん
private|個人的な、私立の||こじんてき,しりつ
privileged|特権のある、恵まれた||とっけん,めぐ
probable|(十分に)ありそうな、有望な||じゅうぶん,ゆうぼう
problematic|問題のある||もんだい
productive|生産的な||せいさんてき
professional|専門職の、プロの||せんもんしょく
proficient|熟達した、堪能な||じゅくたつ,たんのう
promotional|宣伝用の、販売促進の||せんでんよう,はんばいそくしん
prompt|即座の、迅速な||そくざ,じんそく
proper|適切な、きちんとした||てきせつ
proportional|比例した||ひれい
prospective|将来の、見込みのある||しょうらい,みこ
prosperous|繁栄している、裕福な||はんえい,ゆうふく
protective|保護する、保護用の||ほご,ほごよう
provincial|州の、地方の||しゅう,ちほう
provisional|暫定的な、臨時の||ざんていてき,りんじ
provocative|挑発的な、刺激的な||ちょうはつてき,しげきてき
punctual|時間を守る||じかん,まも
quaint|古風な趣のある||こふう,おもむき
qualified|資格のある、有能な||しかく,ゆうのう
questionable|疑わしい、不審な||うたが,ふしん
radical|急進的な、根本的な||きゅうしんてき,こんぽんてき
rapid|急速な、素早い||きゅうそく,すばや
rash|軽率な、無分別な||けいそつ,むふんべつ
rational|理性的な、合理的な||りせいてき,ごうりてき
readable|読みやすい、読んで面白い||よ,よ,おもしろ
rebellious|反抗的な、反乱の||はんこうてき,はんらん
receptive|(考えなどを)受け入れやすい||かんが,う,い
recognizable|見覚えのある、それとわかる||みおぼ
rectangular|長方形の||ちょうほうけい
recurrent|再発する、頻発する||さいはつ,ひんぱつ
refined|洗練された、精製された||せんれん,せいせい
relative|相対的な||そうたいてき
relaxed|くつろいだ、緊張の解けた||きんちょう,と
relevant|関連のある||かんれん
reliable|信頼できる||しんらい
remarkable|驚くべき、注目すべき||おどろ,ちゅうもく
reminiscent|(~を)思い出させる、しのばせる||おも,だ
remorseful|深く後悔している||ふか,こうかい
remote|人里離れた、遠隔の||ひとざとはな,えんかく
renewable|再生可能な、更新できる||さいせいかのう,こうしん
reproductive|生殖の、繁殖の||せいしょく,はんしょく
reputable|評判のよい、信頼できる||ひょうばん,しんらい
resentful|憤慨している、腹を立てた||ふんがい,はら,た
residential|住宅(地)の、居住の||じゅうたく,ち,きょじゅう
resistant|抵抗力のある、耐性のある||ていこうりょく,たいせい
resistible|抵抗できる||ていこう
resolute|断固とした、決意の固い||だんこ,けつい,かた
restless|落ち着きのない||お,つ
reversible|元に戻せる、裏返して使える||もと,もど,うらがえ,つか
rhetorical|修辞上の、美辞麗句の||しゅうじじょう,びじれいく
ridiculous|ばかばかしい、おかしな||
righteous|(道徳的に)正しい、公正な||どうとくてき,ただ,こうせい
rigorous|(検査などが)厳密な、厳しい||けんさ,げんみつ,きび
ripe|(果物などが)熟した||くだもの,じゅく
rotten|腐った||くさ
rusty|さびた、(技能が)鈍った||ぎのう,にぶ
ruthless|無慈悲な、冷酷な||むじひ,れいこく
sacred|神聖な、宗教的な||しんせい,しゅうきょうてき
sane|正気の、分別のある||しょうき,ふんべつ
sanitary|衛生的な、公衆衛生の||えいせいてき,こうしゅうえいせい
satisfactory|満足のいく、申し分ない||まんぞく,もう,ぶん
savage|どう猛な、残酷な||もう,ざんこく
scant|(量が)乏しい、わずかな||りょう,とぼ
scanty|乏しい、不十分な||とぼ,ふじゅうぶん
scarce|(食料などが)不足している、珍しい||しょくりょう,ふそく,めずら
secluded|人目につかない、隠遁した||ひとめ,いんとん
secure|安全な、安定した||あんぜん,あんてい
secured|確保された、担保つきの||かくほ,たんぽ
selective|選択的な、えり好みする||せんたくてき,ごの
sensational|世間を騒がせる、扇情的な||せけん,さわ,せんじょうてき
sensitive|敏感な、繊細な||びんかん,せんさい
sentimental|感傷的な||かんしょうてき
serene|(景色などが)穏やかな、落ち着いた||けしき,おだ,お,つ
severe|(痛み・天候などが)厳しい、ひどい||いた,てんこう,きび
shallow|浅い、浅はかな||あさ,あさ
short-term|短期の||たんき
significant|重要な、かなりの||じゅうよう
simultaneous|同時の||どうじ
sincere|心からの、誠実な||こころ,せいじつ
sinful|罪深い||つみぶか
singular|単数の、並外れた||たんすう,なみはず
sinister|不吉な、悪意のある||ふきつ,あくい
skeptical|懐疑的な、疑い深い||かいぎてき,うたが,ぶか
skillful|熟練した、上手な||じゅくれん,じょうず
slack|緩い、怠慢な||ゆる,たいまん
slight|わずかな||
sluggish|(動きなどが)鈍い、不振の||うご,にぶ,ふしん
sly|ずるい、陰険な||いんけん
smooth|滑らかな、円滑な||なめ,えんかつ
sober|しらふの、冷静な||れいせい
sociable|社交的な||しゃこうてき
solemn|厳粛な、まじめな||げんしゅく
solitary|孤独な、ひとりだけの||こどく
soluble|(水などに)溶ける、解決できる||みず,と,かいけつ
sophisticated|洗練された、高性能の||せんれん,こうせいのう
spacious|広々とした||ひろびろ
spectacular|壮観な、目を見張るような||そうかん,め,みは
spiteful|意地の悪い||いじ,わる
spoiled|甘やかされた、(食べ物が)腐った||あま,た,もの,くさ
spoken|口語の、話し言葉の||こうご,はな,ことば
spotless|しみ一つない、欠点のない||ひと,けってん
stable|安定した||あんてい
stale|(食べ物が)新鮮でない、古くなった||た,もの,しんせん,ふる
static|静的な、変化のない||せいてき,へんか
stationary|静止した、動かない||せいし,うご
statistical|統計の、統計上の||とうけい,とうけいじょう
steep|(坂などが)急な、険しい||さか,きゅう,けわ
sterile|無菌の、不毛の||むきん,ふもう
stern|(人・態度が)厳格な、いかめしい||ひと,たいど,げんかく
stingy|けちな||
stout|(体格が)かっぷくのよい、頑丈な||たいかく,がんじょう
straightforward|単純明快な、正直な||たんじゅんめいかい,しょうじき
strange|奇妙な、見知らぬ||きみょう,みし
strategic|戦略的な||せんりゃくてき
stray|(動物が)はぐれた、野良の||どうぶつ,のら
strenuous|(活動などが)激しい、骨の折れる||かつどう,はげ,ほね,お
strict|厳しい、厳密な||きび,げんみつ
striking|人目を引く、際立った||ひとめ,ひ,きわだ
stubborn|頑固な、強情な||がんこ,ごうじょう
stunned|呆然とした、気絶した||ぼうぜん,きぜつ
stunning|驚くほど美しい、衝撃的な||おどろ,うつく,しょうげきてき
sturdy|頑丈な、たくましい||がんじょう
subject|(~の)影響を受けやすい、(~に)さらされる||えいきょう,う
subjective|主観的な||しゅかんてき
sublime|荘厳な、崇高な||そうごん,すうこう
subsequent|その後の、続いて起こる||ご,つづ,お
substantial|(量が)かなりの、実質的な||りょう,じっしつてき
subzero|氷点下の||ひょうてんか
successive|連続する、歴代の||れんぞく,れきだい
sufficient|(必要に)足りる、十分な||ひつよう,た,じゅうぶん
suitable|適した、ふさわしい||てき
superfluous|余分な、不必要な||よぶん,ふひつよう
superior|(~より)優れた、上位の||すぐ,じょうい
supernatural|超自然的な、神秘的な||ちょうしぜんてき,しんぴてき
superstitious|迷信深い||めいしんぶか
supplementary|補足の、追加の||ほそく,ついか
supreme|最高の、最高位の||さいこう,さいこうい
surrounding|周囲の、付近の||しゅうい,ふきん
suspicious|疑わしい、怪しい||うたが,あや
sustainable|持続可能な||じぞくかのう
sweeping|全面的な、広範囲にわたる||ぜんめんてき,こうはんい
swift|迅速な、素早い||じんそく,すばや
sympathetic|同情的な、共感する||どうじょうてき,きょうかん
tactical|戦術的な||せんじゅつてき
tamed|飼いならされた||か
technical|技術的な、専門的な||ぎじゅつてき,せんもんてき
temperamental|気まぐれな、気性の激しい||き,きしょう,はげ
temporary|一時的な、仮の||いちじてき,かり
tempting|誘惑する、心をそそる||ゆうわく,こころ
tender|優しい、(肉などが)柔らかい||やさ,にく,やわ
tense|緊張した、張り詰めた||きんちょう,は,つ
terrestrial|陸上の、地球の||りくじょう,ちきゅう
territorial|領土の、縄張り意識の強い||りょうど,なわば,いしき,つよ
thorough|徹底的な、完全な||てっていてき,かんぜん
timid|臆病な、内気な||おくびょう,うちき
tolerable|我慢できる、まあまあの||がまん
tolerant|寛容な、寛大な||かんよう,かんだい
toll-free|通話料無料の||つうわりょうむりょう
touchy|神経質な、扱いにくい||しんけいしつ,あつか
tough|困難な、頑丈な||こんなん,がんじょう
toxic|有毒な||ゆうどく
traditional|伝統的な||でんとうてき
tragic|悲劇的な、痛ましい||ひげきてき,いた
tranquil|静かな、平穏な||しず,へいおん
transient|一時的な、はかない||いちじてき
transitional|過渡的な、移行期の||かとてき,いこうき
transparent|透明な、見え透いた||とうめい,み,す
traumatic|心に傷を残すような、外傷性の||こころ,きず,のこ,がいしょうせい
treacherous|裏切りの、(足場などが)油断のならない||うらぎ,あしば,ゆだん
tremendous|(大きさ・量が)とてつもない、ものすごい||おお,りょう
triumphant|勝ち誇った、勝利を収めた||か,ほこ,しょうり,おさ
tropical|熱帯の||ねったい
typical|典型的な、いかにも~らしい||てんけいてき
ultimate|究極の、最終的な||きゅうきょく,さいしゅうてき
unbearable|耐えられない||た
unbelievable|信じられない||しん
unbiased|偏見のない、公平な||へんけん,こうへい
uncanny|不思議な、薄気味悪い||ふしぎ,うすきみわる
unclear|はっきりしない、不明確な||ふめいかく
unconditional|無条件の||むじょうけん
unconquerable|征服できない、克服できない||せいふく,こくふく
unconventional|慣習にとらわれない、型破りな||かんしゅう,かたやぶ
undamaged|損害を受けていない、無傷の||そんがい,う,むきず
undeniable|否定できない、紛れもない||ひてい,まぎ
underfed|十分に食べていない、栄養不良の||じゅうぶん,た,えいようふりょう
underlying|根本的な、潜在的な||こんぽんてき,せんざいてき
unethical|非倫理的な、道義に反する||ひりんりてき,どうぎ,はん
unfurnished|家具つきでない||かぐ
unlawful|不法な、非合法の||ふほう,ひごうほう
unlimited|無制限の、無限の||むせいげん,むげん
unorthodox|正統でない、異端の||せいとう,いたん
unperturbed|動じない、平然とした||どう,へいぜん
unpleasant|不愉快な、感じの悪い||ふゆかい,かん,わる
unreasonable|不合理な、不当な||ふごうり,ふとう
unsound|不健全な、根拠の薄弱な||ふけんぜん,こんきょ,はくじゃく
unwarranted|正当な理由のない、不当な||せいとう,りゆう,ふとう
unwholesome|(心身に)有害な、不健全な||しんしん,ゆうがい,ふけんぜん
upcoming|近く起こる、今度の||ちか,お,こんど
updated|最新の、更新された||さいしん,こうしん
uplifting|気持ちを高揚させる、励みになる||きも,こうよう,はげ
upscale|高級な、富裕層向けの||こうきゅう,ふゆうそうむ
uptight|緊張した、神経質な||きんちょう,しんけいしつ
urgent|緊急の||きんきゅう
vacant|空いている、使われていない||あ,つか
vague|(考えなどが)漠然とした、あいまいな||かんが,ばくぜん
vain|無駄な、うぬぼれの強い||むだ,つよ
valid|(法的に)有効な、妥当な||ほうてき,ゆうこう,だとう
variable|変わりやすい、可変の||か,かへん
verbal|言葉による、口頭の||ことば,こうとう
vertical|垂直の、縦の||すいちょく,たて
viable|実行可能な、成功の見込みのある||じっこうかのう,せいこう,みこ
vibrant|活気に満ちた、(色が)鮮やかな||かっき,み,いろ,あざ
victorious|勝利を得た||しょうり,え
vigilant|警戒を怠らない、用心深い||けいかい,おこた,ようじんぶか
viral|ウイルス(性)の、インターネットで急速に広まる||せい,きゅうそく,ひろ
virtual|仮想の、事実上の||かそう,じじつじょう
visible|目に見える||め,み
vital|極めて重要な、生命の||きわ,じゅうよう,せいめい
vivid|鮮やかな、生き生きとした||あざ,い,い
vocal|声の、遠慮なく意見を言う||こえ,えんりょ,いけん,い
void|(法的に)無効の、(~が)欠けている||ほうてき,むこう,か
volcanic|火山の||かざん
vulgar|下品な、俗悪な||げひん,ぞくあく
warranted|正当な、保証された||せいとう,ほしょう
wealthy|裕福な||ゆうふく
weary|疲れ果てた、うんざりした||つか,は
well-informed|(情報に)精通した、博識な||じょうほう,せいつう,はくしき
wholesale|卸売りの、大規模な||おろしう,だいきぼ
wholesome|健康によい、健全な||けんこう,けんぜん
widespread|広範囲に及ぶ、普及した||こうはんい,およ,ふきゅう
wild|野生の、荒れた||やせい,あ
witty|機知に富んだ||きち,と
wretched|惨めな、悲惨な||みじ,ひさん
written|書かれた、文書による||か,ぶんしょ`,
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
anonymously|匿名で||とくめい
apparently|どうやら(~らしい)||
approximately|おおよそ、約||やく
artificially|人工的に||じんこうてき
audibly|聞き取れるように||き,と
awkwardly|ぎこちなく、気まずそうに||き
barely|かろうじて、やっと||
cautiously|用心深く、慎重に||ようじんぶか,しんちょう
clinically|臨床的に||りんしょうてき
comparatively|比較的||ひかくてき
consequently|その結果||けっか
consistently|一貫して、絶えず||いっかん,た
conventionally|慣習的に||かんしゅうてき
crudely|粗雑に、大ざっぱに||そざつ,おお
definitely|確かに、間違いなく||たし,まちが
deliberately|故意に、慎重に||こい,しんちょう
desperately|必死に||ひっし
diagonally|斜めに、対角線に||なな,たいかくせん
distinctly|はっきりと||
divinely|神のように、神々しく||かみ,こうごう
drastically|大幅に、徹底的に||おおはば,てっていてき
earnestly|真剣に、まじめに||しんけん
eccentrically|風変わりに||ふうが
efficiently|効率よく||こうりつ
elaborately|念入りに||ねんい
enormously|莫大に、大いに||ばくだい,おお
enthusiastically|熱狂的に、熱心に||ねっきょうてき,ねっしん
ethnically|民族的に||みんぞくてき
eventually|結局、ついに||けっきょく
exceptionally|例外的に、並外れて||れいがいてき,なみはず
excessively|過度に||かど
exclusively|もっぱら、独占的に||どくせんてき
extravagantly|ぜいたくに||
fiercely|激しく、猛烈に||はげ,もうれつ
fortunately|幸運にも||こううん
genetically|遺伝(子)的に||いでん,こ,てき
illegally|違法に||いほう
immediately|直ちに||ただ
immensely|非常に、とても||ひじょう
impressively|印象的に、見事に||いんしょうてき,みごと
incessantly|ひっきりなしに||
inclusively|(すべてを)含めて||ふく
incredibly|信じられないほど||しん
indefinitely|無期限に||むきげん
inevitably|必然的に、必ず||ひつぜんてき,かなら
inherently|本来、本質的に||ほんらい,ほんしつてき
intensively|集中的に||しゅうちゅうてき
intentionally|意図的に、故意に||いとてき,こい
intermittently|断続的に||だんぞくてき
invariably|いつも(変わらず)、常に||か,つね
ironically|皮肉にも||ひにく
likewise|同じように、同様に||おな,どうよう
literally|文字どおりに||もじ
loyally|忠実に||ちゅうじつ
mainly|主に、大部分は||おも,だいぶぶん
minimally|最小限に||さいしょうげん
mutually|互いに、相互に||たが,そうご
narrowly|かろうじて、綿密に||めんみつ
nevertheless|それにもかかわらず||
nonetheless|それでもなお||
noticeably|目立って、著しく||めだ,いちじる
objectively|客観的に||きゃっかんてき
overly|過度に、あまりに||かど
partially|部分的に||ぶぶんてき
permanently|永久に||えいきゅう
potentially|潜在的に、もしかすると||せんざいてき
precisely|正確に、まさに||せいかく
primarily|主として、第一に||しゅ,だいいち
profoundly|深く、大いに||ふか,おお
promptly|即座に、時間どおりに||そくざ,じかん
relatively|比較的、相対的に||ひかくてき,そうたいてき
reliably|確実に、信頼できる筋から||かくじつ,しんらい,すじ
remarkably|著しく、驚くほど||いちじる,おどろ
routinely|日常的に、決まって||にちじょうてき,き
similarly|同様に、類似して||どうよう,るいじ
simultaneously|同時に||どうじ
sincerely|心から、誠実に||こころ,せいじつ
solemnly|厳粛に、真剣に||げんしゅく,しんけん
stoically|平然と、冷静に(耐えて)||へいぜん,れいせい,た
subsequently|その後、続いて||ご,つづ
substantially|大幅に、実質的に||おおはば,じっしつてき
sufficiently|十分に、足りるだけ||じゅうぶん,た
swiftly|素早く、速やかに||すばや,すみ
technically|技術的に、厳密に言えば||ぎじゅつてき,げんみつ,い
temporarily|一時的に||いちじてき
tentatively|仮に、試験的に||かり,しけんてき
tremendously|ものすごく、とてつもなく||
typically|典型的に、通常は||てんけいてき,つうじょう
ultimately|最終的に、結局のところ||さいしゅうてき,けっきょく
unanimously|満場一致で||まんじょういっち
unavoidably|やむを得ず||え
unwittingly|知らず知らずのうちに、うっかり||し,し
virtually|ほとんど、事実上||じじつじょう`,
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
