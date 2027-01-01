/* Тест рівня. Перший варіант відповіді завжди правильний, застосунок їх перемішує. */
window.DATA = window.DATA || {};

/* рівень|тема граматики|речення|правильна|хибні */
DATA.testGrammar = `
A1|be|My shoes ___ under the bed.|are|is|am|be
A1|pres|Our neighbour ___ a very old car.|has|have|haves|is have
A1|pres|___ your parents live in the city?|Do|Does|Are|Is
A1|there|___ two cinemas in our town.|There are|There is|They are|It is
A1|be|___ it far from here?|Is|Does|Are|Do
A2|past|We ___ a strange bird in the garden yesterday.|saw|seen|see|have seen
A2|comp|This phone is ___ than my old one.|lighter|more light|lightest|light
A2|cont|Shh! Dad ___ on the phone.|is talking|talks|talk|talking
A2|count|There isn't ___ snow this winter.|much|many|a few|some of
A2|modal|You ___ bring any food. Lunch is included.|don't have to|mustn't to|haven't|not must
A2|prep|The lesson starts ___ half past nine.|at|in|on|to
B1|perf|She ___ in this flat since she was born.|has lived|lives|is living|lived
B1|cond1|I'll send you the photos when I ___ home.|get|will get|got|would get
B1|ger|He's really good at ___ stories.|telling|tell|to tell|tells
B1|pass|The museum ___ by thousands of people every year.|is visited|visits|is visiting|visited
B1|cond2|If I ___ closer to work, I'd cycle there.|lived|live|would live|will live
B1|rel|That's the woman ___ dog bit me.|whose|who|which|who's
B1|used|My dad ___ have a beard when he was young.|used to|is used to|use to|was used to
B2|cond3|If you had told me earlier, I ___ you a seat.|would have saved|would save|will save|had saved
B2|rep|The guide asked us where we ___ from.|were|were we|did we be|are we
B2|wish|I wish I ___ that message. Now she's upset.|hadn't sent|didn't send|haven't sent|wouldn't send
B2|ded|The lights are off, so they ___ gone to bed.|must have|must|should|can't
B2|pperf|By the time the police came, the thief ___.|had disappeared|has disappeared|disappears|was disappeared
B2|ppc|Your hands are covered in paint! What ___?|have you been doing|did you do yet|do you do|are you done
C1|inv|Not until I got home ___ that my wallet was gone.|did I notice|I noticed|I did notice|had I notice
C1|mix|If I had saved more money back then, I ___ now.|wouldn't be worrying|wouldn't have worried|won't worry|didn't worry
C1|inv|___ you need any further information, please contact us.|Should|Would|Did|Shall
C1|mix|He speaks as if he ___ an expert, but he isn't.|were|is being|has been|will be
C1|inv|So loud ___ that nobody heard the alarm.|was the music|the music was|did the music|were the music
`;

/* рівень|слово|правильний переклад|хибні */
DATA.testVocab = `
A1|chair|стілець|стіл|ложка|двері
A1|to eat|їсти|пити|спати|бігти
A1|cold|холодний|старий|голодний|новий
A1|Tuesday|вівторок|четвер|середа|неділя
A2|knee|коліно|лікоть|шия|спина
A2|to carry|нести|ховати|ламати|міняти
A2|bill|рахунок|меню|рецепт|сторінка
A2|narrow|вузький|мілкий|низький|слабкий
B1|to hide|ховати|поспішати|обіймати|вітати
B1|rude|грубий, нечемний|сирий|рідкісний|заплутаний
B1|sunrise|світанок|засмага|захід сонця|спека
B1|to earn|заробляти|заощаджувати|заслуговувати на покарання|вчитися
B1|ordinary|звичайний|упорядкований|особливий|початковий
B2|to exaggerate|перебільшувати|виснажувати|хвилювати|видавати наказ
B2|eager|охочий, завзятий|жадібний|обережний|гострий
B2|flaw|вада|потік|підлога|полум'я
B2|eventually|зрештою|можливо|рівномірно|випадково
B2|to resent|ображатися, обурюватися|відновлювати|надсилати знову|подавати
C1|to condone|потурати, виправдовувати|засуджувати|співчувати|згущувати
C1|futile|марний|майбутній|родючий|дрібний
C1|reckless|безрозсудний|бездоганний|нерозкаяний|безжурний
C1|to dwindle|поступово меншати|вагатися|обманювати|запаморочувати
`;

/* Читання: рівень, текст, запитання (перша відповідь правильна) */
DATA.testReading = [
{l:'A2', title:'A note on the door', text:`Hi Maria! I'm at the market with the kids. We left at ten and we'll be back before lunch. The dog is in the garden, so please don't open the gate. There's coffee in the kitchen, but we don't have any milk: I'm going to buy some now. If you get bored, the TV remote is under the blue pillow. See you soon! Kate`,
 q:['Why shouldn\'t Maria open the gate?|The dog could run away.|The kids are sleeping.|The gate is broken.','What is Kate going to buy?|Milk|Coffee|A pillow']},
{l:'B1', title:'The lighthouse keeper', text:`When Tom took the job at the lighthouse, his friends thought he was making a mistake. The island had no shops, no internet and only one neighbour: a goat. For the first two weeks Tom agreed with them. He counted the days until the supply boat came back. Then something changed. He started getting up before sunrise to watch the birds, and he filled three notebooks with drawings of them. When his contract ended, the company offered him a job in the city with a better salary. Tom thanked them politely and asked if he could keep the goat instead.`,
 q:['How did Tom feel at the beginning?|He wanted to leave.|He loved the silence.|He was afraid of the goat.','What does the last sentence tell us?|Tom wanted to stay on the island.|Tom took the job in the city.|Tom was angry with the company.','What did Tom do in his notebooks?|He drew birds.|He counted boats.|He wrote letters.']},
{l:'B2', title:'Why we forget names', text:`Most of us have been there: someone introduces themselves, and seconds later the name is gone. It is tempting to blame a poor memory, but the problem usually starts earlier. During an introduction we are busy thinking about our own handshake, our smile and what to say next, so the name never gets our full attention in the first place. Names are also unusually hard to store because, unlike a job or a hobby, they carry little meaning. If you hear that a man is a baker, you immediately picture bread, ovens and early mornings; if you hear that his name is Baker, you picture nothing at all. This suggests a simple remedy. Rather than repeating a name mechanically, link it to an image, however silly. The sillier the image, the better it tends to work.`,
 q:['According to the text, why do names disappear so quickly?|We don\'t really pay attention to them.|Our memory gets worse with age.|People say them too quietly.','What is the point of the baker example?|Meaning makes things easier to remember.|Bakers have unusual names.|Jobs are more important than names.','What does the writer recommend?|Connecting the name with a picture|Repeating the name many times|Writing the name down']},
{l:'C1', title:'The cost of convenience', text:`It would be churlish to deny that navigation apps have made life easier. Yet there is something faintly troubling about the readiness with which we have surrendered a skill our ancestors spent millennia refining. Those who rely on turn-by-turn directions tend to form only a sketchy picture of the places they pass through; they arrive, but could scarcely tell you how. None of this would matter much were the technology infallible. It is not, and when it falters we are left not merely lost but helpless. The answer is hardly to throw our phones into the nearest river. A more modest proposal would be to leave them in our pockets now and then, and to rediscover the minor pleasure of taking a wrong turn.`,
 q:['What is the writer\'s overall attitude to navigation apps?|They are useful, but relying on them has a price.|They should be abandoned completely.|They are harmless and always accurate.','«were the technology infallible» means…|if the technology never failed|because the technology never fails|although the technology was popular','What does the writer suggest?|Sometimes finding the way without the phone|Buying a better navigation app|Avoiding unknown places']}
];

/* Слухання: рівень, репліки (A/B — різні голоси), запитання */
DATA.testListening = [
{l:'A1', say:['A: Excuse me, what time does the bus leave?','B: At twenty past seven.'], q:'Коли відходить автобус?', o:['7:20','6:40','7:12']},
{l:'A2', say:['A: Did you enjoy the concert?','B: The music was great, but we sat so far away that I couldn\'t see anything.'], q:'Що не сподобалося?', o:['Погано було видно','Погана музика','Дорогі квитки']},
{l:'A2', say:['A: I\'d like the chicken soup, please.','B: I\'m sorry, we\'ve just sold the last one. The tomato soup is very good, though.','A: All right, I\'ll have that, then.'], q:'Що замовив гість?', o:['Томатний суп','Курячий суп','Нічого']},
{l:'B1', say:['A: You look exhausted. Did you work late again?','B: No, my neighbours had a party, and it went on until four in the morning.'], q:'Чому людина втомлена?', o:['Сусіди шуміли до ранку','Довго працювала','Була на вечірці']},
{l:'B1', say:['A: Shall we take the motorway?','B: I\'d rather not. There are roadworks, so we\'d be stuck for an hour. The coast road is longer, but at least we\'ll keep moving.'], q:'Якою дорогою радять їхати?', o:['Довшою, уздовж берега','Автомагістраллю','Почекати годину й вирушити пізніше']},
{l:'B2', say:['A: So, how was the interview?','B: Well, they said they\'d be in touch, which usually means no. Mind you, they did ask when I could start, so perhaps I shouldn\'t write it off just yet.'], q:'Як людина оцінює свої шанси?', o:['Надія ще є','Її точно взяли','Їй одразу відмовили']},
{l:'C1', say:['A: What did you make of his speech?','B: It was polished, I\'ll give him that. But once you strip away the jokes, there was precious little in it.'], q:'Що думають про промову?', o:['Гарна форма, але мало змісту','Кумедна й дуже змістовна','Погано підготовлена']}
];

/* Письмо: переклад. must — що має бути в реченні (перевіряє саму граматику, дрібні описки не рахуються) */
DATA.testWriting = [
{l:'A1', uk:'Мій брат працює в школі.', must:['brother works (in|at)','school'], sample:'My brother works at a school.', t:'pres'},
{l:'A2', uk:'Учора ми ходили в кіно.', must:['we went to (the |a )?(cinema|movies?|movie theater|movie theatre|pictures)','yesterday'], sample:'We went to the cinema yesterday.', t:'past'},
{l:'A2', uk:'Ця сумка дешевша, ніж та.', must:['this (bag|handbag) is cheaper than'], sample:'This bag is cheaper than that one.', t:'comp'},
{l:'B1', uk:'Я ніколи не був (не була) у Лондоні.', must:['(have|i\'ve) never (been (to|in)|visited) london'], sample:'I have never been to London.', t:'perf'},
{l:'B1', uk:'Якщо завтра буде дощ, ми залишимося вдома.', must:['if (it rains|it is raining|it is rainy|tomorrow it rains|there is rain)','we (will|are going to) (stay|be|remain) (at )?home'], sample:'If it rains tomorrow, we will stay at home.', t:'cond1'},
{l:'B2', uk:'Міст зараз ремонтують.', must:['(bridge is (currently |now )?being (repaired|fixed|renovated|reconstructed)|they are (currently |now )?(repairing|fixing|renovating) the bridge)'], sample:'The bridge is being repaired now.', t:'pass'},
{l:'B2', uk:'Якби я знав про це раніше, я б тобі допоміг.', must:['(if i had known|had i known)','i (would|could) have helped you'], sample:'If I had known about it earlier, I would have helped you.', t:'cond3'},
{l:'C1', uk:'Шкода, що я тоді тебе не послухав.', must:['(wish i had (listened|followed)|if only i had listened|regret not (listening|having listened)|should have listened|(pity|shame) (that )?i did not listen)'], sample:'I wish I had listened to you then.', t:'wish'}
];
DATA.testEssay = {uk:'Розкажи про місце, яке тобі запам\'яталося. Де це, що там сталося, чому воно важливе для тебе і чи хочеш ти туди повернутися?', en:'Write about a place you remember well.'};
