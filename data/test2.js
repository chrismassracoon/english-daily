/* Додатковий запас для тесту рівня: щоразу береться інший набір. Формат той самий, що в test.js. */
DATA.testBase = {g: [5, 6, 7, 6, 5], v: [4, 4, 5, 5, 4], r: [0, 1, 1, 1, 1], l: [1, 2, 2, 1, 1], w: [1, 2, 2, 2, 1]}; // скільки питань кожного рівня в одному тесті (для читання — текстів)
DATA.testGrammar += `
A1|be|I ___ very tired today.|am|is|are|be
A1|be|They ___ at home right now.|aren't|isn't|don't|am not
A1|be|The soup ___ too hot.|is|are|am|be
A1|be|___ your name Olga?|Is|Are|Does|Do
A1|pres|She ___ coffee every morning.|drinks|drink|drinking|is drink
A1|pres|He ___ like fish.|doesn't|don't|isn't|not
A1|pres|Where ___ she work?|does|do|is|are
A1|pres|We ___ films in the evening.|watch|watches|watching|are watch
A1|there|___ a bank near the station.|There is|There are|It has|There be
A1|there|___ there any eggs in the fridge?|Are|Is|Do|Have
A2|past|I ___ to the dentist last Friday.|went|go|gone|have gone
A2|past|Where ___ you buy those boots?|did|were|was|have
A2|comp|This is the ___ pizza in town.|best|better|goodest|most good
A2|comp|My bag is ___ than yours.|heavier|more heavy|heaviest|heavy
A2|cont|Look! It ___ again.|is snowing|snows|snow|snowing
A2|cont|What ___ you doing at eight last night?|were|was|are|did
A2|count|How ___ sugar do you take?|much|many|few|lot
A2|count|I have ___ good friends at work.|a few|a little|much|any
A2|modal|You ___ smoke here. It's forbidden.|mustn't|don't have to|needn't|haven't to
A2|modal|___ I borrow your pen, please?|Can|Do|Am|Have
A2|prep|We're meeting ___ Friday evening.|on|in|at|to
A2|prep|My birthday is ___ March.|in|on|at|to
B1|perf|I ___ never eaten octopus before.|have|am|did|was
B1|perf|We ___ each other since school.|have known|know|are knowing|knew
B1|cond1|If you ___ now, you'll catch the last train.|leave|will leave|left|would leave
B1|cond1|We'll miss the start unless we ___.|hurry|will hurry|hurried|don't hurry
B1|ger|She left without ___ goodbye.|saying|say|to say|said
B1|ger|Would you mind ___ the window?|opening|to open|open|opened
B1|pass|This bridge ___ in 1932.|was built|built|is built|has built
B1|pass|Your order ___ tomorrow morning.|will be delivered|will deliver|delivers|is delivering
B1|cond2|What would you do if you ___ a wallet in the street?|found|find|will find|would find
B1|cond2|If I were you, I ___ to a doctor.|would talk|will talk|talked|talk
B1|rel|The man ___ fixed our roof lives next door.|who|which|whose|what
B1|rel|Is this the shop ___ you bought your bike?|where|which|who|what
B1|used|There ___ be a cinema here, but it closed.|used to|use to|is used to|was used
B1|used|I ___ like olives, but now I love them.|didn't use to|don't use to|wasn't used to|am not used to
B2|cond3|We wouldn't have got lost if you ___ the map.|had brought|would have brought|bring|have brought
B2|cond3|If the bus had come on time, I ___ the exam.|wouldn't have missed|wouldn't miss|won't miss|hadn't missed
B2|rep|She told me she ___ her keys the day before.|had lost|has lost|loses|was lost
B2|rep|He asked me ___ I had ever been to Africa.|if|that|did|what
B2|wish|I wish I ___ speak Japanese. It sounds beautiful.|could|can|will|may
B2|wish|If only we ___ more time yesterday!|had had|have had|would have|have
B2|ded|That ___ be Anna. She's in Spain this week.|can't|mustn't|shouldn't|needn't
B2|ded|I'm not sure, but he ___ have taken the wrong train.|might|can|must to|should to
B2|pperf|I didn't watch the film because I ___ it twice already.|had seen|have seen|see|was seeing
B2|pperf|When we arrived, the concert ___ already started.|had|has|is|did
B2|ppc|She ___ for this company since 2015.|has been working|is working|works|was working
B2|ppc|How long ___ for the bus?|have you been waiting|are you waiting|do you wait|you have waited
C1|inv|Hardly ___ the door when the phone rang.|had I closed|I had closed|did I close|have I closed
C1|inv|Little ___ that the cameras were still running.|did he know|he knew|he did know|knew he not
C1|inv|Under no circumstances ___ this door be opened.|should|it should|does|has
C1|inv|___ it not been for the guide, we would have got lost.|Had|If|Has|Did
C1|inv|No sooner ___ sat down than the baby woke up.|had we|we had|did we|have we
C1|inv|Were she ___ now, she could still catch the train.|to leave|leave|left|leaving
C1|mix|If she weren't so stubborn, she ___ our help last week.|would have accepted|would accept|will accept|had accepted
C1|wish|It's high time we ___ home. It's nearly midnight.|went|gone|will go|going
C1|rep|The committee insisted that he ___ immediately.|resign|resigning|to resign|will resign
C1|pperf|Having ___ the instructions twice, she still felt lost.|read|reading|to read|been read
`;
DATA.testVocab += `
A1|window|вікно|стіна|підлога|дах
A1|to drink|пити|їсти|варити|мити
A1|old|старий|малий|довгий|добрий
A1|Saturday|субота|неділя|п'ятниця|понеділок
A1|milk|молоко|м'ясо|сир|масло
A1|to sleep|спати|стояти|сидіти|летіти
A1|happy|щасливий|сумний|злий|хворий
A1|brother|брат|батько|сусід|син
A2|shoulder|плече|коліно|палець|спина
A2|to borrow|позичати в когось|позичати комусь|купувати|дарувати
A2|empty|порожній|повний|легкий|чистий
A2|receipt|чек|рецепт|гаманець|знижка
A2|noisy|галасливий|сусідній|новий|нудний
A2|to arrive|прибувати|вирушати|чекати|керувати
A2|weather|погода|вітер|тиждень|хвиля
A2|dangerous|небезпечний|безпечний|далекий|темний
B1|to avoid|уникати|дозволяти|заважати|відвідувати
B1|available|доступний|цінний|корисний|дешевий
B1|to complain|скаржитися|порівнювати|завершувати|пояснювати
B1|neighbourhood|район, околиця|дитинство|кордон|братство
B1|lazy|ледачий|слабкий|лагідний|повільний
B1|to waste|марнувати|чекати|прати|зважувати
B1|proud|гордий|бідний|скромний|гучний
B1|shelf|полиця|мушля|шафа|ковдра
B1|to argue|сперечатися|домовлятися|арештовувати|прикрашати
B1|tool|інструмент|стілець|басейн|правило
B2|to postpone|відкладати на потім|скасовувати|припускати|розміщувати
B2|reluctant|неохочий|розслаблений|надійний|упевнений
B2|to blame|звинувачувати|хвалити|палати|благати
B2|shallow|мілкий|глибокий|тінистий|вузький
B2|actually|насправді|зараз, наразі|активно|вчасно
B2|sympathetic|співчутливий|симпатичний|спортивний|штучний
B2|to deny|заперечувати|визнавати|доводити|вимагати
B2|threat|загроза|нитка|горло|лікування
B2|to rely on|покладатися на|відповідати на|наполягати на|впливати на
B2|accurate|точний|акуратно вдягнений|гострий|сучасний
C1|ubiquitous|усюдисущий|унікальний|сумнівний|древній
C1|to thwart|зривати, перешкоджати|підтримувати|загрожувати|викривляти
C1|candid|відвертий|солодкий|прихований|упереджений
C1|scrutiny|пильна перевірка|скупість|таємниця|сутичка
C1|to alleviate|полегшувати|підвищувати|звинувачувати|посилювати
C1|tedious|нудний, виснажливий|крихітний|напружений|ніжний
C1|plausible|правдоподібний|приємний|гнучкий|похвальний
C1|to relinquish|відмовлятися, поступатися|насолоджуватися|гасити|відновлювати
`;
DATA.testReading.push(
{l:'A2', title:'The new neighbour', text:`A new family moved into our building last week. They have two boys and a very big cat. On Saturday the cat climbed onto our balcony and ate my breakfast! I wasn't angry, because it was funny. In the evening the boys' mother came to say sorry and brought us an apple cake. Now I leave the balcony door open every morning.`,
 q:['What did the cat do?|It ate somebody\'s breakfast.|It broke the balcony door.|It ran away from the boys.','Why did the mother come?|To say sorry|To look for the cat|To ask for an apple']},
{l:'A2', title:'Swimming lessons', text:`My name is Petro and I'm fifty-two. I learned to swim this year. When I was a child, we lived far from the sea, and there was no pool in our town. In January my daughter bought me ten lessons for my birthday. The first lesson was terrible: I was afraid of the water and I was the oldest person in the group. But the teacher was very patient. Last month I swam across the lake near our house. My daughter took a hundred photos.`,
 q:['Why didn\'t Petro learn to swim as a child?|There was nowhere to swim.|He was afraid of his teacher.|His lessons were too expensive.','How did he feel at the first lesson?|Scared|Bored|Proud']},
{l:'B1', title:'The wrong suitcase', text:`When Nina opened her suitcase at the hotel, she found four pairs of men's shoes, a violin book and a jar of honey. She had taken the wrong one at the airport. There was no name on it, but inside the book somebody had written a phone number. The man who answered was so happy that he almost cried. He was a musician, and he had a concert the next evening. They met at a café halfway between their hotels. He gave Nina her suitcase and two tickets. She had never been interested in classical music, but now she goes to a concert every month.`,
 q:['How did Nina find the owner?|She called a number in a book.|She read his name on the suitcase.|The airport phoned her.','Why was the man so happy?|He needed his things for a concert.|He had lost his tickets.|He wanted to meet Nina.','How did Nina change after this?|She started going to concerts.|She learned the violin.|She stopped travelling by plane.']},
{l:'B1', title:'A week without a phone', text:`Our teacher asked us to live without our phones for a week. Most of the class said it was impossible, and five people gave up on the first day. I was sure I would be bored, but the real problem was different: I was always late, because I had no alarm clock and no map. By Wednesday I had bought a cheap watch and started asking strangers for directions. People were much friendlier than I expected. I also slept better. When the week ended, I turned my phone on and saw 412 messages. Only three of them were important.`,
 q:['What was the writer\'s main problem?|Being late|Being bored|Feeling lonely','What surprised the writer?|How friendly strangers were|How expensive watches were|How many people gave up','What does the end of the text suggest?|Most messages don\'t matter much.|The writer lost important messages.|The writer wants a new phone.']},
{l:'B2', title:'The price of free samples', text:`Few shoppers can resist a free piece of cheese. Supermarkets are well aware of this, and they are not being generous. Studies of shops that offer samples have repeatedly found that sales of the product rise sharply on the day, even among people who did not particularly enjoy it. The explanation lies less in taste than in manners. When someone gives us something, however small, we feel a quiet pressure to give something back, and the easiest way to do so is to put a packet in the basket. The effect is stronger when a person hands over the sample than when it simply sits on a plate. Knowing this does not make us immune, of course. But it may help to remember that saying "thank you" is a perfectly adequate reply.`,
 q:['Why do people buy the product after a free sample?|They feel they should give something back.|They usually love the taste.|They think it is cheaper that day.','When is the effect stronger?|When a person offers the sample|When the sample lies on a plate|When the shop is crowded','What does the writer advise?|Just thank the person and move on.|Never accept free samples.|Buy only small packets.']},
{l:'B2', title:'Learning from bad maps', text:`For almost two hundred years, many European maps showed California as an island. The mistake began with a few early reports and was copied from one map to the next, because mapmakers trusted each other more than they trusted travellers. Even after an explorer had walked there and proved that it was connected to the mainland, some publishers went on printing the island. Redrawing the map was expensive, and customers had grown used to the old shape. It is easy to laugh at them now. Yet the story feels surprisingly modern: a false claim, repeated often enough by respectable sources, can outlive the evidence against it by decades.`,
 q:['Why did the mistake spread?|Mapmakers copied one another.|Travellers drew the maps themselves.|The coast changed over time.','Why did some publishers keep the island after it was disproved?|Changing the map cost money.|They had not heard the news.|The explorer asked them to.','What is the writer\'s main point?|Repeated errors can survive the facts.|Old maps are useless today.|Explorers are more honest than publishers.']},
{l:'C1', title:'In praise of boredom', text:`Boredom has had a remarkably bad press. We treat it as a symptom to be cured at once, and the cure is always within reach, glowing in our pockets. What tends to be overlooked is that boredom is less an absence than a signal: it nudges us to look for something more worthwhile than whatever we happen to be doing. Silence the signal often enough and we may cease to notice that anything is missing. This is not to romanticise long, empty afternoons, which can be every bit as dreary as we remember. But a mind that is never left to its own devices is unlikely to surprise itself, and it would be a pity if the price of never being bored turned out to be never being curious.`,
 q:['How does the writer see boredom?|As a useful signal|As an illness of our time|As a sign of laziness','What is the danger of always avoiding boredom?|We may stop noticing what we lack.|We may become too curious.|We may waste long afternoons.','«left to its own devices» here means…|allowed to wander freely|given more gadgets|left without any help in trouble']},
{l:'C1', title:'The honest forecast', text:`Weather forecasters are routinely mocked for getting things wrong, yet by one measure they are among the most trustworthy experts we have. When they announce a seventy per cent chance of rain, it does in fact rain on roughly seven such days out of ten. Few economists, let alone political commentators, could claim as much. The secret is not superior intellect but relentless feedback: a forecaster learns the very next morning whether yesterday's confidence was justified. Pundits, by contrast, are seldom confronted with their own predictions, and are rewarded for sounding certain rather than for being right. We might do well, then, to be a little more wary of those who never say "probably".`,
 q:['Why are forecasters so reliable, according to the writer?|They quickly find out whether they were right.|They are more intelligent than other experts.|They only predict simple things.','What is said about pundits?|They gain more from certainty than from accuracy.|They often check their old predictions.|They learn from forecasters.','What does the last sentence imply?|Admitting uncertainty is a good sign.|People who say «probably» are weak experts.|Forecasts should sound more confident.']}
);
DATA.testListening.push(
{l:'A1', say:['A: How much is this T-shirt?','B: It\'s fifteen euros.'], q:'Скільки коштує футболка?', o:['15 євро','50 євро','5 євро']},
{l:'A1', say:['A: Is Anna at home?','B: No, she\'s at the swimming pool.'], q:'Де Анна?', o:['У басейні','Удома','У школі']},
{l:'A2', say:['A: Can you come on Thursday?','B: I work on Thursdays, but Friday is fine.'], q:'Коли вони зустрінуться?', o:['У п\'ятницю','У четвер','У суботу']},
{l:'A2', say:['A: Excuse me, is there a pharmacy near here?','B: Yes. Go past the school and it\'s on the left, next to the bank.'], q:'Де аптека?', o:['Поруч із банком','Навпроти школи','Праворуч за банком']},
{l:'A2', say:['A: Did you walk here?','B: I wanted to, but it started raining, so I took a taxi.'], q:'Як людина приїхала?', o:['На таксі','Пішки','Автобусом']},
{l:'A2', say:['A: What did you get for your birthday?','B: My parents gave me a guitar, and my sister gave me some concert tickets.'], q:'Що подарувала сестра?', o:['Квитки на концерт','Гітару','Книжку']},
{l:'B1', say:['A: Why didn\'t you answer my call?','B: Sorry, I\'d left my phone in the car, and I only noticed when I got to work.'], q:'Чому людина не відповіла?', o:['Забула телефон у машині','Була на нараді','Розрядився телефон']},
{l:'B1', say:['A: Is the flat still available?','B: It is, but the owner wants someone who can stay for at least a year, and no pets, I\'m afraid.'], q:'Яка умова оренди?', o:['Щонайменше на рік','Можна з собакою','Не довше ніж на рік']},
{l:'B1', say:['A: How was the hotel?','B: The room was tiny and the shower didn\'t work, but the staff were lovely, and the view made up for everything.'], q:'Що сподобалося найбільше?', o:['Краєвид','Кімната','Сніданок']},
{l:'B1', say:['A: Shall I book the tickets for Saturday?','B: Wait a moment. If we go on Sunday instead, it\'s half the price.'], q:'Чому пропонують неділю?', o:['Дешевше','Менше людей','У суботу немає квитків']},
{l:'B2', say:['A: Are you going to take the job?','B: The money\'s tempting, I can\'t deny it. But I\'d barely see the kids, so I\'m leaning towards turning it down.'], q:'Що людина, найімовірніше, зробить?', o:['Відмовиться','Погодиться','Попросить більшу зарплату']},
{l:'B2', say:['A: The new café is supposed to be amazing.','B: It\'s all right. I wouldn\'t go out of my way for it, but if you\'re passing by, why not?'], q:'Що людина думає про кав\'ярню?', o:['Непогана, але нічого особливого','Найкраща в місті','Туди не варто заходити взагалі']},
{l:'C1', say:['A: Do you think the plan will work?','B: On paper, it\'s flawless. I just can\'t shake the feeling that whoever drew it up has never actually set foot in a factory.'], q:'Що людину непокоїть?', o:['План відірваний від реального життя','План надто дорогий','План погано записаний']},
{l:'C1', say:['A: You and Mark seem to be on good terms again.','B: Let\'s say we\'ve agreed to disagree. We\'re civil, but I wouldn\'t read too much into it.'], q:'Які в них тепер стосунки?', o:['Ввічливі, але не теплі','Знову близькі друзі','Вони не розмовляють']}
);
DATA.testWriting.push(
{l:'A1', uk:'Моя сестра живе в Києві.', must:['sister lives in (kyiv|kiev)'], sample:'My sister lives in Kyiv.', t:'pres'},
{l:'A1', uk:'У мене є дві собаки.', must:['i (have|have got) (2|two) dogs'], sample:'I have two dogs.', t:'pres'},
{l:'A2', uk:'Минулого тижня я купив (купила) новий телефон.', must:['i bought (a |the )?new (phone|telephone|smartphone|mobile)','last week'], sample:'I bought a new phone last week.', t:'past'},
{l:'A2', uk:'Вона зараз готує вечерю.', must:['she is (now |currently )?(cooking|making|preparing) (a |the )?(dinner|supper)'], sample:'She is cooking dinner now.', t:'cont'},
{l:'A2', uk:'Це найдорожчий готель у місті.', must:['(this|it) is the most expensive hotel'], sample:'This is the most expensive hotel in the city.', t:'comp'},
{l:'A2', uk:'Ти не мусиш приходити завтра.', must:['you (do not (have|need) to|need not) come'], sample:'You don\'t have to come tomorrow.', t:'modal'},
{l:'B1', uk:'Ми живемо тут уже десять років.', must:['we have (already )?(lived|been living) here (for )?(already )?(10|ten) years'], sample:'We have lived here for ten years.', t:'perf'},
{l:'B1', uk:'Цей будинок збудували сто років тому.', must:['this (house|building) was built','(a|one|1|100) ?(hundred)? years ago'], sample:'This house was built a hundred years ago.', t:'pass'},
{l:'B1', uk:'Якби я мав (мала) більше часу, я б вивчив (вивчила) іспанську.', must:['if i had more time','i (would|could) (learn|study) spanish'], sample:'If I had more time, I would learn Spanish.', t:'cond2'},
{l:'B1', uk:'Я раніше боявся (боялася) собак.', must:['i used to be (afraid|scared|frightened) of dogs'], sample:'I used to be afraid of dogs.', t:'used'},
{l:'B2', uk:'Вона запитала мене, де я працюю.', must:['she asked me where i (worked|work|was working)( |$)'], sample:'She asked me where I worked.', t:'rep'},
{l:'B2', uk:'Він, мабуть, забув про зустріч. (упевнений здогад)', must:['he must have forgotten'], sample:'He must have forgotten about the meeting.', t:'ded'},
{l:'B2', uk:'Коли ми приїхали, потяг уже поїхав.', must:['train had (already )?(left|gone|departed)','when we (arrived|came|got)'], sample:'When we arrived, the train had already left.', t:'pperf'},
{l:'B2', uk:'Я чекаю на тебе вже дві години.', must:['i have been waiting for you'], sample:'I have been waiting for you for two hours.', t:'ppc'},
{l:'C1', uk:'Якби я тоді вивчив (вивчила) німецьку, я б зараз працював (працювала) у Берліні.', must:['(if i had|had i) (learned|learnt|studied) german','i (would|could|might) (now )?(be working|work|be) (now )?in berlin'], sample:'If I had learned German then, I would be working in Berlin now.', t:'mix'},
{l:'C1', uk:'Ніколи раніше я не бачив (не бачила) такої гарної річки. (почни з Never)', must:['never (before )?have i (ever )?seen'], sample:'Never before have I seen such a beautiful river.', t:'inv'}
);
DATA.testEssays = [DATA.testEssay,
{uk:'Розкажи про людину, яка на тебе вплинула. Як ви познайомилися, чого вона тебе навчила і що було б інакше, якби ви не зустрілися?'},
{uk:'Розкажи про день, коли все пішло не за планом. Що сталося, що ти зробив(-ла) і що зробив(-ла) б інакше тепер?'},
{uk:'Розкажи про своє захоплення. Коли воно почалося, що тобі вже вдалося і що б ти робив(-ла), якби мав(-ла) більше вільного часу?'},
{uk:'Розкажи про подорож, яку ти пам\'ятаєш найкраще. Куди ти їздив(-ла), що тебе здивувало і куди ти поїхав(-ла) б, якби гроші не мали значення?'}];
