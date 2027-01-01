/* Граматика. Кожна тема: правило українською, приклади, вправи.
   c|речення з ___|правильне|хибні...        вибір
   t|речення з ___ (підказка)|відповідь;інша відповідь      вписати
   o|речення|переклад                          скласти зі слів
   Після «//» у рядку вправи стоїть коротке пояснення. */
window.DATA = window.DATA || {};
DATA.grammarRaw = [
{id:'be', l:'A1', name:'Дієслово to be', en:'am / is / are',
 rule:['Українською кажемо «я втомлений», англійською дієслово пропускати не можна: <b>I am tired</b>.','<b>I am</b>, <b>he / she / it is</b>, <b>you / we / they are</b>.','Запитання: міняємо місцями: <b>Are you</b> ready? Заперечення: <b>is not = isn\'t</b>, <b>are not = aren\'t</b>.'],
 ex:['She is at home.|Вона вдома.','Are they from Italy?|Вони з Італії?'],
 q:`c|My parents ___ at work now.|are|is|am|be//Parents = they, тому are.
c|___ you hungry?|Are|Is|Do|Am//«Голодний» — прикметник, тому потрібне to be, а не do.
c|It ___ cold today.|is|are|be|has//Про погоду: It is…
t|I ___ not ready yet. (be)|am;'m//I am.
t|The shops ___ closed on Sunday. (be)|are//Shops — множина.
o|Is your brother a doctor|Твій брат — лікар?
o|We are not late|Ми не запізнилися.`},
{id:'pres', l:'A1', name:'Звички й факти', en:'Present Simple',
 rule:['Для звичок і фактів: <b>I work</b>, але <b>he / she / it works</b>: з’являється <b>-s</b>.','Запитання й заперечення будуємо з <b>do / does</b>: <b>Does she work?</b> — <b>She doesn\'t work.</b>','Після does / doesn\'t дієслово вже без -s.'],
 ex:['He plays the guitar every evening.|Він щовечора грає на гітарі.','Do you like tea?|Ти любиш чай?'],
 q:`c|My sister ___ in a bank.|works|work|is work|working//She → works.
c|___ he speak English?|Does|Do|Is|Has//He → Does.
c|They ___ eat fish.|don't|doesn't|aren't|not//They → don't.
c|She doesn't ___ milk.|like|likes|liking|to like//Після doesn't дієслово без -s.
t|The train ___ at six every day. (leave)|leaves//Train = it → leaves.
t|Where ___ you live?|do//You → do.
o|Does your dad drink coffee|Твій тато п'є каву?
o|I don't watch TV in the morning|Уранці я не дивлюся телевізор.`},
{id:'there', l:'A1', name:'«Є» і «немає»', en:'there is / there are',
 rule:['Коли кажемо, що щось <i>десь є</i>, починаємо з <b>there is</b> (одне) або <b>there are</b> (кілька).','Запитання: <b>Is there…? Are there…?</b>','Не плутай: <b>It is a cat</b> = «це кіт», <b>There is a cat</b> = «(там) є кіт».'],
 ex:['There is a park near my house.|Біля мого дому є парк.','Are there any eggs?|Яйця є?'],
 q:`c|___ a good café near here.|There is|It is|There are|Is//Один café → There is.
c|___ two beds in the room.|There are|There is|They are|It is//Two beds → There are.
c|___ there any milk in the fridge?|Is|Are|Does|Has//Milk не рахуємо → Is there.
t|There ___ many people in the park yesterday. (be)|were//Yesterday + множина → were.
t|There ___ no bread at home. Let's buy some. (be)|is;'s//Bread — однина.
o|There is a letter for you|Тобі є лист.
o|Are there any questions|Є запитання?`},
{id:'art', l:'A2', name:'Артиклі', en:'a / an / the / —',
 rule:['<b>a / an</b> — один із багатьох, згадуємо вперше: I saw <b>a</b> dog. <b>An</b> — перед голосним звуком: <b>an</b> hour, але <b>a</b> university.','<b>the</b> — зрозуміло, який саме: <b>The</b> dog was black.','Без артикля — загалом про щось: I love <b>music</b>. <b>Cats</b> sleep a lot.'],
 ex:['I bought a book. The book is very good.|Я купив книжку. Книжка дуже хороша.','She is an engineer.|Вона інженерка.'],
 q:`c|He is ___ honest man.|an|a|the|—//У honest літера h не читається, тож перший звук голосний.
c|Could you close ___ door, please?|the|a|an|—//Зрозуміло, які саме двері.
c|I don't like ___ coffee. I drink tea.|—|a|the|an//Про каву загалом.
c|My mother is ___ teacher.|a|the|—|an//Професія: a / an.
c|___ sun is very bright today.|The|A|An|—//Сонце одне, тому the.
t|We waited for ___ hour. (a / an / the)|an//Hour починається з голосного звука.
t|There's a cat in the garden. ___ cat is white. (A / An / The)|the//Уже знаємо, який саме кіт.
o|I have a question about the film|У мене є запитання про фільм.`},
{id:'cont', l:'A2', name:'Зараз чи зазвичай', en:'Present Continuous / Simple',
 rule:['Просто зараз або тимчасово: <b>am / is / are + -ing</b>: I <b>am reading</b>.','Зазвичай, завжди: Present Simple: I <b>read</b> every day.','Дієслова <b>know, like, want, need, understand, believe</b> майже не вживаємо з -ing: I <b>want</b>, а не I am wanting.'],
 ex:['Be quiet, the baby is sleeping.|Тихо, дитина спить.','He usually wears jeans, but today he is wearing a suit.|Зазвичай він носить джинси, але сьогодні він у костюмі.'],
 q:`c|Look! It ___.|is snowing|snows|snow|snowing//Look! — відбувається зараз.
c|I ___ what you mean.|understand|am understanding|understanding|understands//Understand не вживаємо з -ing.
c|She ___ to the gym twice a week.|goes|is going|go|going//Twice a week — звичка.
c|What ___ you doing right now?|are|do|is|did//Right now → are … doing.
t|Don't call him, he ___ now. (drive)|is driving;'s driving//Зараз → is driving.
t|We usually ___ lunch at one. (have)|have//Usually → have.
o|Why are you laughing|Чому ти смієшся?
o|He is talking to his boss now|Він зараз розмовляє з начальником.`},
{id:'past', l:'A2', name:'Минулий час', en:'Past Simple',
 rule:['Завершена дія в минулому (yesterday, last week, in 2020): <b>-ed</b> або особлива форма: go → <b>went</b>, see → <b>saw</b>.','Запитання й заперечення: <b>did / didn\'t</b> + звичайна форма: <b>Did you see</b> it? I <b>didn\'t see</b> it.','to be: <b>was / were</b>, без did.'],
 ex:['We went to the sea last summer.|Минулого літа ми їздили на море.','Did he call you yesterday?|Він дзвонив тобі вчора?'],
 q:`c|I ___ him two days ago.|saw|seen|see|have seen//Two days ago → Past Simple.
c|She didn't ___ the door.|lock|locked|locks|locking//Після didn't — звичайна форма.
c|___ you at home last night?|Were|Did|Was|Are//To be → Were you…?
c|What time ___ the film start?|did|was|does it|is//Питання в минулому → did.
t|He ___ a strange noise and woke up. (hear)|heard//Hear → heard.
t|They ___ us a lot of photos. (send)|sent//Send → sent.
t|I ___ my umbrella at home yesterday. (leave)|left//Leave → left.
o|Where did you buy this jacket|Де ти купив цю куртку?
o|We didn't have enough time|Нам не вистачило часу.`},
{id:'fut', l:'A2', name:'Майбутнє', en:'will / going to',
 rule:['<b>going to</b> — намір або план: I<b>\'m going to</b> learn Spanish.','<b>will</b> — рішення просто зараз, обіцянка, прогноз: OK, I<b>\'ll</b> help you.','Домовленість із часом: <b>Present Continuous</b>: I<b>\'m meeting</b> Anna at six.'],
 ex:['It\'s cold here. I\'ll close the window.|Тут холодно. Я зачиню вікно.','We are going to move next year.|Наступного року ми збираємося переїхати.'],
 q:`c|— The phone is ringing! — OK, I ___ it.|'ll answer|'m going to answer|answer|answering//Рішення просто зараз → will.
c|Look at those clouds! It ___.|is going to rain|rains|rained|is rain//Видно ознаки → going to.
c|I promise I ___ anyone.|won't tell|don't tell|am not telling|didn't tell//Обіцянка → won't.
c|She has bought flour and eggs. She ___ a cake.|is going to bake|bakes|will baking|going to bake//Уже є план → going to.
t|Don't worry, I ___ you with the bags. (help)|will help;'ll help//Пропозиція допомоги → will.
t|We ___ going to paint the kitchen. (be)|are;'re//We are going to…
o|What are you going to do tonight|Що ти збираєшся робити сьогодні ввечері?
o|I think they will win|Думаю, вони переможуть.`},
{id:'comp', l:'A2', name:'Порівняння', en:'bigger / more / the best',
 rule:['Короткі слова: <b>-er</b> / <b>the -est</b>: cheap → cheap<b>er</b> → <b>the</b> cheap<b>est</b>.','Довгі слова: <b>more</b> / <b>the most</b>: <b>more</b> interesting.','Особливі: good → <b>better</b> → the best, bad → <b>worse</b> → the worst. «Ніж» = <b>than</b>. «Такий самий, як» = <b>as … as</b>.'],
 ex:['This road is longer than that one.|Ця дорога довша за ту.','It was the worst day of my life.|Це був найгірший день у моєму житті.'],
 q:`c|My room is ___ than yours.|smaller|more small|smallest|small//Коротке слово → -er.
c|This is ___ film I've ever seen.|the best|the better|best|the most good//Good → the best.
c|Today is ___ than yesterday.|hotter|more hot|hottest|hoter//Hot → hotter, t подвоюється.
c|She is as tall ___ her brother.|as|than|like|so//as … as.
t|The second test was ___ than the first one. (bad)|worse//Bad → worse.
t|It's the ___ interesting book I have. |most//Довге слово → the most.
o|Trains are more comfortable than buses|Потяги зручніші за автобуси.
o|Your English is better than mine|Твоя англійська краща за мою.`},
{id:'count', l:'A2', name:'Багато, мало, трохи', en:'much / many / some / any',
 rule:['Рахуємо (apples): <b>many, a few</b>. Не рахуємо (water, money, time): <b>much, a little</b>. <b>A lot of</b> підходить усюди.','<b>some</b> — у ствердженнях і проханнях, <b>any</b> — у запитаннях і запереченнях.','Не рахуються: <b>advice, information, news, furniture, work</b>: some advice, а не an advice.'],
 ex:['How much time do we have?|Скільки в нас часу?','I have a few friends in Spain.|У мене є кілька друзів в Іспанії.'],
 q:`c|How ___ people came to the party?|many|much|lot|any//People рахуємо → many.
c|There isn't ___ sugar left.|much|many|a few|some//Sugar не рахуємо → much.
c|Could I have ___ water, please?|some|any|a|many//Прохання → some.
c|She gave me ___ good advice.|some|an|a|many//Advice не рахуємо.
c|We have only ___ minutes.|a few|a little|much|few of//Minutes рахуємо → a few.
t|I don't have ___ money today. (some / any)|any//Заперечення → any.
t|How ___ does it cost?|much//How much — про ціну.
o|We don't have much time|У нас небагато часу.`},
{id:'prep', l:'A2', name:'Прийменники часу й місця', en:'in / on / at',
 rule:['Час: <b>at</b> six, <b>on</b> Monday, <b>in</b> July, <b>in</b> 2027. Але <b>at</b> night, <b>at</b> the weekend.','Місце: <b>in</b> — усередині, <b>on</b> — на поверхні, <b>at</b> — у певній точці: <b>at</b> the bus stop, <b>at</b> work.','Рух: <b>go to</b> school, але <b>arrive at / in</b> і просто <b>go home</b>.'],
 ex:['The meeting is on Tuesday at ten.|Зустріч у вівторок о десятій.','I was at home all day.|Я був удома весь день.'],
 q:`c|My birthday is ___ March.|in|on|at|by//Місяць → in.
c|See you ___ Friday!|on|in|at|to//День → on.
c|The film starts ___ eight o'clock.|at|on|in|for//Година → at.
c|We arrived ___ the airport two hours early.|at|to|in the|on//Arrive at + місце.
c|There's a picture ___ the wall.|on|in|at|to//На поверхні → on.
t|I can't sleep ___ night.|at//Виняток: at night.
t|He went ___ work by bus.|to//Рух → to.
o|She was born in 1998|Вона народилася 1998 року.`},
{id:'modal', l:'A2', name:'Треба, варто, можна', en:'must / have to / should / can',
 rule:['<b>should</b> — порада, <b>must</b> — сильне «треба», <b>have to</b> — треба через обставини.','<b>mustn\'t</b> = не можна, а <b>don\'t have to</b> = не обов’язково. Це різне!','Після can, must, should дієслово йде <b>без to</b>: You should <b>see</b> a doctor.'],
 ex:['You don\'t have to pay, it\'s free.|Платити не треба, це безкоштовно.','You mustn\'t touch this.|Цього торкатися не можна.'],
 q:`c|You look ill. You ___ see a doctor.|should|shouldn't|have|should to//Порада → should без to.
c|It's Sunday. I ___ get up early.|don't have to|mustn't|haven't to|must//Не обов'язково → don't have to.
c|You ___ smoke here. It's forbidden.|mustn't|don't have to|needn't|don't must//Заборона → mustn't.
c|She can ___ three languages.|speak|to speak|speaks|speaking//Після can без to.
t|He ___ to work last Saturday. (have)|had//У минулому have to → had to.
t|___ I open the window? It's hot. (прошу дозволу)|can;may;could;should;shall//Can / May / Could I…?
o|You should talk to her|Тобі варто з нею поговорити.
o|Do we have to wait here|Нам обов'язково чекати тут?`},
{id:'perf', l:'B1', name:'Досвід і результат', en:'Present Perfect / Past Simple',
 rule:['<b>have / has + третя форма</b> — досвід, результат або те, що триває досі: I <b>have lost</b> my key (і досі без ключа).','Є точний час у минулому (yesterday, in 2020, ago)? Тоді тільки Past Simple: I <b>lost</b> it yesterday.','Скільки триває: <b>for</b> three years (проміжок часу), <b>since</b> 2020 (відколи). I <b>have lived</b> here for three years = живу тут уже три роки.'],
 ex:['Have you ever been to Japan?|Ти колись був у Японії?','I have known her since school.|Я знаю її зі школи.'],
 q:`c|I ___ here since 2019.|have worked|work|am working|worked//Since 2019 і досі → Present Perfect.
c|She ___ to Paris last year.|went|has been|has gone|goes//Last year — точний час → Past Simple.
c|___ you ever eaten sushi?|Have|Did|Do|Are//Досвід → Have you ever…
c|We've been friends ___ ten years.|for|since|during|from//Ten years — проміжок часу → for.
c|He isn't here. He ___ to the shop.|has gone|went to|has been|goes//Пішов і ще не повернувся → has gone.
t|I ___ my homework. Can I go out now? (finish)|have finished;'ve finished;have just finished;have already finished//Важливий результат → have finished.
t|When ___ you arrive? (do)|did//When? — точний час → did.
o|I have never seen such a big fish|Я ніколи не бачив такої великої риби.
o|They have just left|Вони щойно пішли.`},
{id:'pcont', l:'B1', name:'Тло подій у минулому', en:'Past Continuous',
 rule:['<b>was / were + -ing</b> — дія тривала, коли сталося щось інше.','Коротка подія, що її перервала, — у Past Simple: I <b>was cooking</b> when he <b>called</b>.','<b>while</b> зазвичай іде з довгою дією, <b>when</b> — з короткою.'],
 ex:['It was raining when we left.|Коли ми виходили, йшов дощ.','What were you doing at nine?|Що ти робив о дев\'ятій?'],
 q:`c|I ___ TV when the lights went out.|was watching|watched|am watching|were watching//Довга дія → was watching.
c|While she ___, someone stole her bag.|was sleeping|slept was|is sleeping|sleeps//While + довга дія.
c|They were driving home when they ___ a deer.|saw|were seeing|see|seen//Коротка подія → Past Simple.
c|What ___ you doing at midnight?|were|was|did|are//You → were.
t|The sun ___ when I woke up. (shine)|was shining//Тло → was shining.
t|I cut my finger while I ___ vegetables. (cut)|was cutting//While + довга дія; t подвоюється.
o|We were having dinner when you called|Ми вечеряли, коли ти подзвонив.`},
{id:'cond1', l:'B1', name:'Реальна умова', en:'First Conditional',
 rule:['Можлива ситуація в майбутньому: <b>If + Present Simple, will…</b>','Після if (а також when, as soon as, until) <b>will не ставимо</b>, хоч українською й «якщо буде».','<b>unless</b> = «якщо не»: Unless you hurry, you\'ll be late.'],
 ex:['If it rains, we\'ll stay at home.|Якщо буде дощ, ми залишимося вдома.','I\'ll call you when I arrive.|Я подзвоню, коли приїду.'],
 q:`c|If she ___ late, we'll start without her.|is|will be|would be|was//Після if без will.
c|If you ask him, he ___ you.|will help|helps to|would helped|helping//Головна частина → will.
c|I'll tell him as soon as I ___ him.|see|will see|saw|seeing//Після as soon as без will.
c|You won't pass the exam ___ you study.|unless|if|when|because//Unless = якщо не.
t|If we ___ now, we'll catch the train. (leave)|leave//Після if → Present Simple.
t|If it's sunny tomorrow, we ___ to the beach. (go)|will go;'ll go//Головна частина → will go.
o|If you are hungry, I will make a sandwich|Якщо ти голодний, я зроблю бутерброд.`},
{id:'cond2', l:'B1', name:'Уявна умова', en:'Second Conditional',
 rule:['Нереальне або малоймовірне зараз: <b>If + Past Simple, would…</b>','Це не про минуле, хоча форма минула: If I <b>had</b> a boat, I <b>would live</b> on it.','Порада: <b>If I were you, I\'d…</b> = «на твоєму місці я б…».'],
 ex:['If I won a million, I would travel the world.|Якби я виграв мільйон, я б мандрував світом.','What would you do if you lost your passport?|Що б ти зробив, якби загубив паспорт?'],
 q:`c|If I ___ more time, I'd learn to draw.|had|have|would have|will have//Уявне → Past Simple.
c|If I were you, I ___ that job.|would take|will take|take|took//Порада → would.
c|What would you do if you ___ a ghost?|saw|see|would see|have seen//Після if → Past Simple.
c|She ___ happier if she lived by the sea.|would be|will be|is|was//Головна частина → would.
t|If he ___ harder, he would get better results. (work)|worked//Після if → worked.
t|If I knew the answer, I ___ you. (tell)|would tell;'d tell//Would tell.
o|If I had a garden, I would grow tomatoes|Якби в мене був сад, я б вирощував помідори.`},
{id:'used', l:'B1', name:'Колись раніше', en:'used to',
 rule:['<b>used to + дієслово</b> — так було раніше, а тепер ні: I <b>used to smoke</b>.','Запитання й заперечення: <b>Did you use to…? I didn\'t use to…</b> (без d).','Не плутай: <b>be used to + -ing</b> = бути звиклим: I\'m <b>used to getting up</b> early.'],
 ex:['There used to be a cinema here.|Колись тут був кінотеатр.','She is used to living alone.|Вона звикла жити сама.'],
 q:`c|I ___ hate olives, but now I love them.|used to|use to|am used to|was used//Раніше так, тепер ні → used to.
c|Did you ___ have long hair?|use to|used to|using to|uses to//Після did без d.
c|He is used to ___ at night.|working|work|worked|works//Be used to + -ing.
c|We didn't ___ have the internet at home.|use to|used to|used|be used to//Після didn't без d.
t|My grandad ___ to be a sailor. (use)|used//Used to be.
t|I'm not used to ___ on the left. (drive)|driving//Be used to + -ing.
o|They used to live next door|Вони колись жили по сусідству.`},
{id:'pass', l:'B1', name:'Пасив', en:'Passive voice',
 rule:['Важливо, що зроблено, а не хто зробив: <b>be + третя форма</b>.','Час показує be: <b>is</b> made, <b>was</b> built, <b>will be</b> opened, <b>is being</b> repaired, <b>has been</b> stolen.','Хто зробив: <b>by</b>: It was painted <b>by</b> a child.'],
 ex:['This bridge was built in 1905.|Цей міст збудовано 1905 року.','Dinner is being prepared.|Вечерю саме готують.'],
 q:`c|This cheese ___ in France.|is made|makes|is making|made//Сир роблять → is made.
c|My bike ___ last night.|was stolen|stole|is stolen|has stolen//Учора → was stolen.
c|The winner ___ tomorrow.|will be announced|will announce|is announce|announces//Майбутнє → will be announced.
c|The photo was taken ___ my brother.|by|from|with|of//Хто зробив → by.
t|English ___ spoken all over the world. (be)|is//English is spoken.
t|The castle was ___ in 1450. (build)|built//Build → built.
o|The road is being repaired|Дорогу зараз ремонтують.
o|The keys were found under the sofa|Ключі знайшли під диваном.`},
{id:'rel', l:'B1', name:'Який, що, чий, де', en:'who / which / whose / where',
 rule:['<b>who</b> — про людей, <b>which</b> — про речі, <b>that</b> — про обох. <b>whose</b> — чий, <b>where</b> — де.','Якщо після слова йде новий підмет, who / which / that можна прибрати: the film (that) <b>I saw</b>.','Зайвого займенника не треба: the man <b>who called</b>, а не who he called.'],
 ex:['The girl who lives upstairs plays the violin.|Дівчина, яка живе поверхом вище, грає на скрипці.','That\'s the café where we met.|Це те кафе, де ми познайомилися.'],
 q:`c|The man ___ phoned you is my uncle.|who|which|whose|where//Людина → who.
c|This is the house ___ I was born.|where|which|who|that//Місце, «у якому» → where.
c|I know a boy ___ father is a pilot.|whose|who|who's|which//Чий → whose.
c|The book ___ is on the table is mine.|which|who|where|whose//Річ → which / that.
t|A vet is a doctor ___ treats animals.|who;that//Людина → who / that.
t|Is there a shop near here ___ sells stamps?|that;which//Річ → that / which.
o|The film we watched was boring|Фільм, який ми дивилися, був нудний.`},
{id:'ger', l:'B1', name:'-ing чи to', en:'Gerund / Infinitive',
 rule:['<b>-ing</b> після: enjoy, avoid, finish, mind, suggest, keep, give up — і після прийменників: good <b>at swimming</b>.','<b>to</b> після: want, decide, hope, plan, learn, promise, refuse, would like.','<b>stop doing</b> = перестати робити; <b>stop to do</b> = зупинитися, щоб зробити.'],
 ex:['I enjoy cooking.|Я люблю готувати.','She decided to stay.|Вона вирішила залишитися.'],
 q:`c|Do you mind ___ the window?|closing|to close|close|closed//Mind + -ing.
c|We decided ___ a taxi.|to take|taking|take|took//Decide + to.
c|He's interested in ___ photos.|taking|to take|take|takes//Після прийменника → -ing.
c|I want you ___ me.|to help|help|helping|that help//Want somebody to do.
c|She keeps ___ me the same question.|asking|to ask|ask|asks//Keep + -ing.
t|They refused ___ for the meal. (pay)|to pay//Refuse + to.
t|I've just finished ___ the kitchen. (clean)|cleaning//Finish + -ing.
o|He promised to call me back|Він пообіцяв мені передзвонити.`},
{id:'ppc', l:'B2', name:'Як довго триває', en:'Present Perfect Continuous',
 rule:['<b>have / has been + -ing</b> — дія почалася раніше й досі триває або щойно скінчилася й лишила слід.','Питання «як довго?»: How long <b>have you been waiting</b>?','Якщо важлива кількість або результат — звичайний Perfect: I\'ve <b>written</b> three letters.'],
 ex:['I\'ve been learning English for two years.|Я вчу англійську вже два роки.','You\'re wet! Have you been running in the rain?|Ти мокрий! Бігав під дощем?'],
 q:`c|How long ___ for the bus?|have you been waiting|do you wait|are you waiting|did you waiting//Почалося раніше й триває.
c|She ___ three cups of coffee today.|has drunk|has been drinking|is drinking|drank been//Кількість → Present Perfect.
c|My eyes hurt. I ___ at the screen all day.|have been staring|stare|am staring|was stare//Слід тривалої дії.
c|I ___ him for years.|have known|have been knowing|know|am knowing//Know не вживаємо з -ing.
t|It has been ___ since morning. (rain)|raining//Has been raining.
t|We ___ been looking for you everywhere!|have;'ve//We have been.
o|They have been arguing all evening|Вони сваряться весь вечір.`},
{id:'pperf', l:'B2', name:'Раніше за минуле', en:'Past Perfect',
 rule:['<b>had + третя форма</b> — те, що сталося ще раніше за іншу подію в минулому.','When we arrived, the film <b>had started</b> — спочатку почався фільм, а потім прийшли ми.','Часто поруч: <b>already, before, by the time, after</b>.'],
 ex:['I realised I had left my phone at home.|Я зрозумів, що залишив телефон удома.','She had never flown before.|Раніше вона ніколи не літала.'],
 q:`c|When I got to the station, the train ___.|had already left|already leaves|has already left|was already leave//Поїхав раніше, ніж я прийшов.
c|He was nervous because he ___ on stage before.|had never been|has never been|never is|was never being//Раніше за минулу подію.
c|By the time we arrived, they ___ all the food.|had eaten|have eaten|eat|were eaten//By the time + минуле → had eaten.
c|After she ___ the letter, she burned it.|had read|has read|reads|was read//Спочатку прочитала.
t|I didn't recognise him because he ___ grown a beard. (have)|had;'d//Had grown.
t|The house was quiet. Everyone had ___ to bed. (go)|gone//Go → gone.
o|I had seen the film before|Я вже бачив цей фільм раніше.`},
{id:'cond3', l:'B2', name:'Якби тоді…', en:'Third Conditional',
 rule:['Шкодуємо про минуле або уявляємо його іншим: <b>If + had done, would have done</b>.','If I <b>had known</b>, I <b>would have come</b> = Якби я знав, я б прийшов (але не знав і не прийшов).','Замість would можна <b>could have</b> / <b>might have</b>.'],
 ex:['If we had left earlier, we wouldn\'t have missed the plane.|Якби ми вийшли раніше, ми б не запізнилися на літак.'],
 q:`c|If you ___ me, I would have helped.|had asked|asked|would ask|have asked//Після if → had asked.
c|She wouldn't have got lost if she ___ a map.|had taken|took|would have taken|takes//Після if → had taken.
c|If I had known it was your birthday, I ___ a cake.|would have made|would make|had made|will have made//Головна частина → would have made.
c|He ___ the accident if he had been more careful.|could have avoided|could avoid|can have avoided|could had avoided//Could have + третя форма.
t|If it hadn't rained, we would have ___ for a walk. (go)|gone//Would have gone.
t|If I ___ seen you, I would have said hello. (have)|had;'d//If I had seen.
o|If I had studied more, I would have passed|Якби я більше вчився, я б склав іспит.`},
{id:'rep', l:'B2', name:'Переказуємо чужі слова', en:'Reported speech',
 rule:['Час зсуваємо на крок у минуле: «I <b>am</b> tired» → He said he <b>was</b> tired. will → <b>would</b>, can → <b>could</b>, did → <b>had done</b>.','<b>say</b> something, але <b>tell somebody</b> something: She <b>told me</b>… / She <b>said</b>…','У переказаному запитанні порядок слів звичайний: She asked where I <b>lived</b> (не where did I live).'],
 ex:['He said that he would call later.|Він сказав, що зателефонує пізніше.','They asked me if I was ready.|Мене запитали, чи я готовий.'],
 q:`c|She ___ me that she was busy.|told|said|says|spoke//Є «мені» → told me.
c|He said he ___ swim.|couldn't|can't to|doesn't can|couldn't to//Can → could.
c|They asked me where I ___.|lived|did live|do I live|did I live//Порядок слів звичайний.
c|«I'll be late.» — He said he ___ late.|would be|will be|is|was be//Will → would.
c|She asked me ___ I liked jazz.|if|that|do|what//Чи → if / whether.
t|He told me ___ to worry. (заперечення)|not//Told me not to…
o|She said she had lost her phone|Вона сказала, що загубила телефон.`},
{id:'wish', l:'B2', name:'Шкода, що…', en:'wish / if only',
 rule:['Шкода, що зараз не так: <b>wish + Past Simple</b>: I wish I <b>had</b> a car (а його нема).','Шкода, що тоді сталося не так: <b>wish + had done</b>: I wish I <b>had listened</b>.','Дратує чужа поведінка: <b>wish … would</b>: I wish you <b>would stop</b>.'],
 ex:['I wish I spoke French.|Шкода, що я не розмовляю французькою.','I wish I hadn\'t said that.|Шкода, що я це сказав.'],
 q:`c|I wish I ___ taller.|were|am|will be|have been//Зараз не так → were / was.
c|I wish I ___ so much last night.|hadn't eaten|didn't eat|haven't eaten|wouldn't eat//Минула ніч → had + третя форма.
c|I wish you ___ making that noise!|would stop|will stop|stop|had stop//Дратує → would.
c|If only I ___ her phone number!|knew|know|will know|have known//Зараз не знаю → knew.
t|I wish I ___ swim. (can)|could//Can → could.
t|He wishes he had ___ the truth. (tell)|told//Had told.
o|I wish we lived closer to the sea|Шкода, що ми не живемо ближче до моря.`},
{id:'ded', l:'B2', name:'Мабуть, не може бути', en:'must / might / can\'t (have)',
 rule:['<b>must be</b> — майже певен, що так; <b>might / could be</b> — можливо; <b>can\'t be</b> — певен, що ні.','Про минуле: <b>must have done, might have done, can\'t have done</b>.','«Точно ні» — це <b>can\'t</b>, а не mustn\'t.'],
 ex:['He must be at home, his light is on.|Він, мабуть, удома: у нього світиться.','She can\'t have seen us.|Вона не могла нас бачити.'],
 q:`c|You've been working all day. You ___ be tired.|must|can't|should to|mustn't//Логічний висновок → must.
c|That ___ be Tom. He's in Canada!|can't|mustn't|must|may to//Певен, що ні → can't.
c|I'm not sure, but she ___ be at the gym.|might|must|can't|has//Не певен → might.
c|The ground is wet. It ___ rained at night.|must have|must|can have|should//Висновок про минуле → must have.
t|I can't find my keys. I must have ___ them at work. (leave)|left//Must have left.
o|They might have missed the bus|Можливо, вони запізнилися на автобус.`},
{id:'mix', l:'C1', name:'Змішана умова', en:'Mixed conditionals',
 rule:['Минула причина, теперішній наслідок: <b>If + had done, would do</b>: If I <b>had slept</b>, I <b>wouldn\'t be</b> tired now.','Постійна риса, минулий наслідок: <b>If + Past Simple, would have done</b>: If I <b>weren\'t</b> so shy, I <b>would have spoken</b> to her.'],
 ex:['If she had taken that job, she would be living in Rome now.|Якби вона взялася за ту роботу, то жила б зараз у Римі.'],
 q:`c|If I had gone to bed earlier, I ___ so sleepy now.|wouldn't be|wouldn't have been|won't be|am not//Now → would be.
c|If he ___ afraid of heights, he would have climbed with us.|weren't|hadn't been being|isn't|wouldn't be//Постійна риса → Past Simple.
c|If they hadn't sold the flat, they ___ rich today.|would be|would have been|will be|were//Today → would be.
t|If I had studied medicine, I would ___ a doctor now. (be)|be//Would be … now.
o|If you had listened, we wouldn't be lost|Якби ти послухав, ми б зараз не блукали.`},
{id:'inv', l:'C1', name:'Підсилення порядком слів', en:'Inversion',
 rule:['Після заперечного слова на початку речення міняємо місцями, як у запитанні: <b>Never have I seen</b>…','Так само: <b>Not only did he</b>…, <b>Rarely do we</b>…, <b>No sooner had I</b>… than…, <b>Only then did I</b>…','Замість if: <b>Had I known</b>… = If I had known…'],
 ex:['Never have I felt so proud.|Ніколи ще я так не пишався.','Had I known, I would have called.|Якби я знав, то подзвонив би.'],
 q:`c|Never ___ such a beautiful sunset.|have I seen|I have seen|I saw|did I saw//Never на початку → have I.
c|Not only ___ late, but he also forgot the tickets.|was he|he was|did he|he did//Not only + was he.
c|___ I known about the strike, I would have driven.|Had|If|Have|Would//Had I known = If I had known.
c|Rarely ___ an actor so convincing.|do we see|we see|we do see|are we see//Rarely + do we see.
t|Only later ___ I realise my mistake. (do)|did//Only later did I…
o|No sooner had we left than it started raining|Щойно ми вийшли, як почався дощ.`}
];
