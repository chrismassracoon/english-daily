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
o|No sooner had we left than it started raining|Щойно ми вийшли, як почався дощ.`},
{id:'poss', l:'A1', name:'Чий: мій, її, Оленин', en:"'s / my / mine",
 rule:["Чиє — через <b>'s</b>: <b>Olena's car</b> (машина Олени), а не «car of Olena».","Перед предметом: <b>my, your, his, her, its, our, their</b>: <b>my car</b>.","Без предмета: <b>mine, yours, his, hers, ours, theirs</b>: <b>It's mine</b>."],
 ex:["My friend's keys are on the table.|Ключі мого друга на столі.",'That red bike is mine.|Той червоний велосипед мій.'],
 q:`c|My ___ car is very old.|brother's|brother|brothers|of brother//Машина кого? Brother's.
c|This isn't my bag, it's ___.|hers|her|she|her's//Без предмета → hers, без апострофа.
c|We love ___ new flat.|our|ours|us|we//Далі йде предмет → our.
c|The dog is looking for ___ ball.|its|it's|it|hers//Its = його. It's = it is.
c|Don't take that phone, it's ___!|mine|my|me|our//Без предмета → mine.
t|These are my ___ toys. (children)|children's//Іграшки дітей → children's.
t|Is this ___ seat? (you)|your//Перед предметом → your.
t|They live with ___ parents. (they)|their//Перед іменником → their.
o|My sister's husband is a doctor|Чоловік моєї сестри — лікар.
o|Is this umbrella yours|Ця парасолька твоя?`},
{id:'quest', l:'A1', name:'Питальні слова', en:'where / when / how / who',
 rule:['Порядок такий: питальне слово, потім <b>do / does</b>, хто і дієслово: <b>Where do you live?</b>','З to be допоміжне не потрібне: <b>Where is he?</b>','Коли питаємо, <i>хто</i> робить, теж без do: <b>Who lives here?</b>'],
 ex:['What time do you finish work?|О котрій ти закінчуєш роботу?','Who wants coffee?|Хто хоче кави?'],
 q:`c|Where ___ you work?|do|are|does|is//Work — дієслово, you → do.
c|___ is your birthday, in May or in June?|When|Where|Who|Whose//Питаємо про час.
c|What time ___ the film start?|does|do|is|has//The film = it → does.
c|___ lives in this house?|Who|Who does|Where|Whose//Питаємо, хто живе: без does.
c|How ___ is this jacket, forty euros or fifty?|much|many|long|far//Ціна → How much.
c|___ don't you like coffee?|Why|Who|What|Whose//Чому → Why.
t|How ___ people are coming tonight? (скільки)|many//People можна порахувати → many.
t|___ are you going, home or to the shop? (куди)|where//Куди й де — однаково: where.
o|What do you do in the evening|Що ти робиш увечері?
o|How often does she visit you|Як часто вона до тебе приходить?`},
{id:'pron', l:'A1', name:'Мене, його, їм', en:'me / him / her / us / them',
 rule:['Хто робить — перед дієсловом: <b>I, he, she, we, they</b>.','Кого, кому, з ким — після дієслова чи прийменника: <b>me, him, her, us, them</b>: <b>I know him. Come with us.</b>','Про речі: одна — <b>it</b>, кілька — <b>them</b>.'],
 ex:['I see them every day.|Я бачу їх щодня.','Can you come with me?|Можеш піти зі мною?'],
 q:`c|They are new here. I don't know ___.|them|they|their|they're//Знаю кого? → them.
c|Can you help ___, please?|us|we|our|we're//Допомогти кому? → us.
c|This present is for ___.|her|she|hers|she's//Після for → her.
c|___ often calls me in the evening.|She|Her|Hers|Them//Хто телефонує → She.
c|Where are my glasses? I can't find ___.|them|it|they|their//Glasses — множина → them.
t|I love this song. Listen to ___!|it//Song — одна річ → it.
t|My dad is at home. Call ___ now! (he)|him//Після дієслова → him.
t|Can you send ___ the address? (I)|me//Надіслати кому? → me.
o|Tell us about your holiday|Розкажи нам про свою відпустку.
o|She never listens to me|Вона ніколи мене не слухає.`},
{id:'adv', l:'A2', name:'Повільний чи повільно', en:'slow / slowly, good / well',
 rule:['Який предмет — прикметник: <b>a slow car</b>. Як відбувається дія — прислівник на <b>-ly</b>: <b>drive slowly</b>.','Винятки: good → <b>well</b>, fast → <b>fast</b>, hard → <b>hard</b>. <b>Hardly</b> означає «ледве».','Після <b>be, look, feel, taste</b> беремо прикметник: <b>It tastes good</b>.'],
 ex:['She sings beautifully.|Вона гарно співає.','The soup smells delicious.|Суп смачно пахне.'],
 q:`c|She speaks English very ___.|well|good|goodly|nice//Як говорить? → well.
c|Drive ___, the road is wet.|carefully|careful|care|caring//Як їхати? → carefully.
c|He's a ___ driver.|careful|carefully|care|with care//Який водій? → careful.
c|This soup tastes ___.|great|greatly|well|goodly//Після taste — прикметник.
c|You look ___. Is everything OK?|tired|tiredly|tiredness|tire//Після look — прикметник.
c|He works very ___, even at weekends.|hard|hardly|hardy|hardness//Hard = багато, наполегливо.
t|The children are playing ___. (quiet)|quietly//Як граються? + ly.
t|She opened the door ___ and went in. (slow)|slowly//Як відчинила? + ly.
t|Don't talk so ___, I can't understand you. (fast)|fast//Fast не змінюється.
o|He answered all the questions correctly|Він правильно відповів на всі запитання.`},
{id:'freq', l:'A2', name:'Завжди, часто, ніколи', en:'always / usually / never',
 rule:['<b>Always, usually, often, never</b> ставимо перед дієсловом: <b>I never eat fish</b>.','Але після to be: <b>She is always late</b>.','<b>Never</b> уже заперечує, тому без don\'t. <b>Every day, twice a week</b> — у кінці речення.'],
 ex:['We usually have lunch at one.|Ми зазвичай обідаємо о першій.','He is never at home.|Його ніколи немає вдома.'],
 q:`c|She ___ late for work.|is never|never is|isn't never|never//Після to be: is never.
c|I ___ breakfast at home.|usually have|have usually|am usually have|usually having//Перед дієсловом.
c|We go swimming ___.|twice a week|twice in week|two in a week|second a week//Двічі на тиждень = twice a week.
c|My parents ___ TV in the morning.|never watch|don't never watch|watch never|are never watch//Never без don't і перед дієсловом.
c|Do you ___ walk to work?|always|every day|twice a week|on Mondays//Перед дієсловом стоїть always, решта — у кінці.
c|I ___ on Sundays.|don't usually work|usually not work|not usually work|don't work usual//Don't usually + дієслово.
t|How ___ do you call your parents? (часто)|often//Як часто → How often.
t|He goes to the gym three ___ a week. (рази)|times//Three times a week.
o|I always forget people's names|Я завжди забуваю імена людей.
o|Our bus is usually full|Наш автобус зазвичай повний.`},
{id:'eding', l:'A2', name:'Нудний чи знуджений', en:'boring / bored',
 rule:['<b>-ed</b> — що людина відчуває: <b>I\'m bored</b> (мені нудно).','<b>-ing</b> — яка річ або подія: <b>The film is boring</b> (фільм нудний).','Обережно: <b>I\'m boring</b> означає «я нудна людина».'],
 ex:["I'm interested in history.|Мене цікавить історія.",'It was a tiring week.|Це був виснажливий тиждень.'],
 q:`c|I was ___ during the lesson.|bored|boring|bore|to bore//Що я відчував → bored.
c|The news was ___.|shocking|shocked|shock|shocks//Які новини → shocking.
c|Are you ___ in history?|interested|interesting|interest|interests//Людині цікаво → interested.
c|It was a very ___ day.|tiring|tired|tire|tiredness//Який день → tiring.
c|The kids were ___ about the trip.|excited|exciting|excite|excitement//Що відчували діти → excited.
c|Her story was really ___.|surprising|surprised|surprise|surprises//Яка історія → surprising.
t|I'm ___ of flying. (frighten)|frightened//Моє відчуття → -ed.
t|The instructions are very ___. (confuse)|confusing//Які інструкції → -ing.
o|We were disappointed with the hotel|Ми були розчаровані готелем.
o|This is the most exciting match of the year|Це найзахопливіший матч року.`},
{id:'tag', l:'B1', name:'…, чи не так?', en:"isn't it? / do you?",
 rule:['Речення ствердне — хвостик заперечний: <b>You\'re tired, aren\'t you?</b>','Речення заперечне — хвостик ствердний: <b>You don\'t smoke, do you?</b>','Допоміжне слово беремо з речення, а якщо його немає — <b>do, does, did</b>. Після Let\'s: <b>shall we?</b>'],
 ex:["You're from Lviv, aren't you?|Ти зі Львова, правда?","He doesn't eat meat, does he?|Він не їсть м’яса, так?"],
 q:`c|It's cold today, ___?|isn't it|doesn't it|it isn't|aren't it//It is → isn't it?
c|You live near here, ___?|don't you|aren't you|isn't it|you don't//Live → don't you?
c|She can't swim, ___?|can she|can't she|does she|is she//Can't → can she?
c|They went home, ___?|didn't they|weren't they|haven't they|don't they//Went → didn't they?
c|You haven't seen my keys, ___?|have you|haven't you|do you|did you//Haven't → have you?
c|Let's go for a walk, ___?|shall we|will we|don't we|do we//Після Let's — shall we?
t|Your brother speaks German, ___ he?|doesn't//Speaks → doesn't.
t|He was at the party, ___ he?|wasn't//Was → wasn't.
t|You won't tell anyone, ___ you?|will//Won't → will.
t|We've met before, ___ we?|haven't//We have met → haven't.`},
{id:'indq', l:'B1', name:'Ввічливе запитання', en:'Do you know where he is?',
 rule:['Після <b>Can you tell me, Do you know, I wonder</b> порядок слів прямий: <b>Do you know where he is?</b>','Do, does, did зникають: Where does she live? → <b>Do you know where she lives?</b>','Якщо питального слова немає, ставимо <b>if</b> або <b>whether</b> (чи).'],
 ex:['Could you tell me where the lift is?|Не підкажете, де ліфт?',"I wonder if he's at home.|Цікаво, чи він удома."],
 q:`c|Could you tell me where ___?|the station is|is the station|the station|is station//Прямий порядок слів.
c|Do you know what time ___?|the shop opens|does the shop open|opens the shop|does open the shop//Без does: the shop opens.
c|I wonder why ___.|she left|did she leave|she did left|left she//Без did: she left.
c|Can you tell me ___ this bus goes to the centre?|if|do|does|is//Чи їде → if.
c|I don't remember what ___.|his name is|is his name|his name|does his name//Прямий порядок слів.
c|Do you know how much ___?|it costs|does it cost|costs it|it does costs//Без does: it costs.
t|Do you know where she ___? (work)|works//She works, як у звичайному реченні.
t|I'd like to know ___ you have any free rooms. (чи)|if;whether//Чи → if або whether.
o|Do you know where the nearest bank is|Ти не знаєш, де найближчий банк?
o|Can you tell me what this word means|Можеш сказати, що означає це слово?`},
{id:'too', l:'B1', name:'Занадто і достатньо', en:'too / enough',
 rule:['<b>Too</b> (занадто) — перед прикметником: <b>too cold</b>. З предметами: <b>too much sugar, too many people</b>.','<b>Enough</b> (достатньо) — після прикметника, але перед предметом: <b>warm enough, enough time</b>.','Для чого — далі <b>to</b>: <b>too tired to cook, old enough to drive</b>.'],
 ex:["It's too late to call him.|Йому вже запізно дзвонити.","We don't have enough chairs.|Нам бракує стільців."],
 q:`c|This bag is ___ heavy for me.|too|enough|too much|too many//Перед прикметником → too.
c|He isn't ___ to drive.|old enough|enough old|old too|too old enough//Enough після прикметника.
c|We don't have ___ for the tickets.|enough money|too money|enough moneys|enough of money//Enough перед іменником.
c|There are ___ people here. Let's go somewhere else.|too many|too much|too|enough many//People можна порахувати → too many.
c|It's ___ cold to swim.|too|enough|too much|very much//Занадто холодно, щоб… → too.
c|The box was too heavy ___.|for me to lift|for me lift|that I lift|for lifting me//For me to lift.
t|Is your coffee sweet ___? (достатньо)|enough//Після прикметника → enough.
t|You work ___ much. Have a rest! (занадто)|too//Занадто багато = too much.
o|I was too tired to cook|Я був надто втомлений, щоб готувати.
o|The water isn't warm enough to swim|Вода недостатньо тепла, щоб плавати.`},
{id:'such', l:'B1', name:'Такий гарний!', en:'so / such',
 rule:['<b>So</b> — перед прикметником чи прислівником: <b>so good, so quickly</b>.','<b>Such</b> — коли далі є предмет: <b>such a good film, such nice people</b>.','Але <b>so much, so many</b>. «Такий, що…»: <b>so tired that…</b>'],
 ex:["It's such a beautiful day!|Такий гарний день!",'The music was so loud that we left.|Музика була така гучна, що ми пішли.'],
 q:`c|It was ___ good film.|such a|so|so a|such//Є предмет, однина → such a.
c|The film was ___ good!|so|such|such a|so much//Лише прикметник → so.
c|They are ___ nice people.|such|so|such a|so much//Множина → such без a.
c|I've got ___ many things to do.|so|such|such a|too much//Перед many → so.
c|She was ___ tired that she fell asleep on the bus.|so|such|too|very//So … that.
c|We had ___ bad weather that we stayed at home.|such|such a|so|too//Weather не рахуємо → such без a.
t|It was ___ a long day. (такий)|such//Перед a → such.
t|Why are you driving ___ fast? (так)|so//Перед прислівником → so.
o|He spoke so quietly that nobody heard him|Він говорив так тихо, що ніхто його не почув.
o|I've never seen such a big dog|Я ще ніколи не бачив такого великого собаки.`},
{id:'agree', l:'B1', name:'Я теж. І я ні', en:'so do I / neither do I',
 rule:['«Я теж» — <b>So + допоміжне + I</b>: She likes jazz, and <b>so do I</b>.','«Я теж ні» — <b>Neither + допоміжне + I</b>: He can\'t swim, and <b>neither can I</b>.','Допоміжне слово беремо з першого речення. Розмовно кажуть <b>Me too. Me neither.</b>'],
 ex:['She likes jazz, and so do I.|Вона любить джаз, і я теж.',"He can't swim, and neither can I.|Він не вміє плавати, і я теж."],
 q:`c|You're hungry, and so ___ I.|am|are|do|have//You are … so am I.
c|He hasn't finished, and neither ___ I.|have|has|haven't|do//Hasn't finished → neither have I.
c|Tom went home early, and so ___ we.|did|went|do|were//Went → did.
c|I don't eat meat, and ___.|neither does my wife|so does my wife|neither my wife does|neither doesn't my wife//Neither + does + хто.
c|I can't drive, and ___ can my sister.|neither|so|too|either//Заперечення → neither.
c|We're tired, and ___ are the children.|so|too|neither|as//Ствердження → so.
t|My parents live in Odesa, and so ___ my brother.|does//Live, he → does.
t|I didn't like the film, and neither ___ my friends.|did//Didn't → did.
o|She loves dogs and so do I|Вона любить собак, і я теж.
o|I don't like fish and neither does he|Я не люблю рибу, і він теж.`},
{id:'both', l:'B1', name:'Обидва, жоден, будь-який', en:'both / either / neither',
 rule:['<b>Both</b> — обидва, далі множина: <b>both answers are</b>.','<b>Either</b> — будь-який із двох, <b>neither</b> — жоден із двох; далі однина: <b>either day is</b>.','Пари: <b>both … and, either … or, neither … nor</b>.'],
 ex:['Both my parents are teachers.|Обоє моїх батьків учителі.','You can pay either by card or in cash.|Можна заплатити або карткою, або готівкою.'],
 q:`c|___ my brothers are taller than me.|Both|Either|Neither|Every//Обидва → both.
c|You can have ___ tea or coffee.|either|both|neither|or//Або … або → either … or.
c|___ of us speaks French, so we need a translator.|Neither|Both|Either|Any//Жоден із нас двох → neither.
c|He's ___ clever and funny.|both|either|neither|too//І … і → both … and.
c|___ day is fine for me, so you choose.|Either|Both|Neither|Two//Будь-який із двох → either.
c|I like neither tea ___ coffee.|nor|or|and|not//Neither … nor.
t|___ of my sisters live abroad. (обидві)|both//Обидві → both.
t|We can ___ walk or take a taxi. (або)|either//Either … or.
o|Both answers are correct|Обидві відповіді правильні.
o|Neither of them called me|Жоден із них мені не подзвонив.`},
{id:'vprep', l:'B1', name:'Дієслово і його прийменник', en:'wait for / listen to / depend on',
 rule:['Прийменник учимо разом із дієсловом, дослівно він часто не збігається: <b>depend on</b> (залежати від), <b>wait for</b> (чекати на).','Після прийменника дієслово має <b>-ing</b>: <b>think about moving</b>.','У запитанні прийменник іде в кінець: <b>What are you waiting for?</b> А <b>answer, call, discuss</b> — без прийменника.'],
 ex:['It depends on the price.|Це залежить від ціни.','Who are you waiting for?|На кого ти чекаєш?'],
 q:`c|It depends ___ the weather.|on|from|of|at//Залежати від = depend on.
c|I'm waiting ___ the bus.|for|to|of|with//Чекати на = wait for.
c|She's very good ___ maths.|at|by|on|of//Добре вміти = good at.
c|Who does this car belong ___?|to|for|at|of//Належати = belong to.
c|We spent a lot of money ___ the repair.|on|for|in|at//Витратити на = spend on.
c|He apologised ___ being late.|for|on|from|of//Вибачитися за = apologise for.
t|I agree ___ you.|with//Погоджуватися з = agree with.
t|She's thinking ___ changing her job.|about;of//Думати про = think about.
t|Thank you ___ helping us.|for//Дякувати за = thank for + -ing.
o|What are you looking at|На що ти дивишся?
o|I didn't answer his question|Я не відповів на його запитання.`},
{id:'when', l:'B1', name:'Коли, щойно, якщо не', en:'when / as soon as / unless',
 rule:['Про майбутнє після <b>when, as soon as, before, after, until</b> ставимо теперішній час, без will: <b>I\'ll call you when I get home</b>.','<b>Until</b> — доки не: <b>Wait until I come back</b>.','<b>Unless</b> = if not (якщо не): <b>unless it rains</b>. Друге заперечення не потрібне.'],
 ex:["I'll text you as soon as I land.|Напишу тобі, щойно приземлюся.","We'll go out unless it rains.|Ми підемо гуляти, якщо не буде дощу."],
 q:`c|I'll call you when I ___ home.|get|will get|got|would get//Після when — без will.
c|We can't start until everyone ___ here.|is|will be|was|would be//Після until — теперішній час.
c|As soon as it ___ raining, we'll go out.|stops|will stop|stopped|is stop//Після as soon as — без will.
c|I won't go ___ you come with me.|unless|without|except|whether//Якщо не = unless.
c|___ you hurry, you'll miss the train.|Unless|If|When|Until//Якщо не поспішиш → unless.
c|What will you do after you ___ school?|finish|will finish|finished|would finish//Після after — без will.
t|I'll tell her as soon as she ___. (arrive)|arrives;has arrived//She → arrives.
t|Wait here until I ___ back. (come)|come//Після until — без will.
o|I'll be ready before you get here|Я буду готовий, перш ніж ти сюди приїдеш.
o|Don't open the door unless I call you|Не відчиняй двері, якщо я тобі не подзвоню.`},
{id:'able', l:'B1', name:'Міг, зміг, зможу', en:'can / could / be able to',
 rule:['Загальне вміння в минулому — <b>could</b>: I <b>could</b> swim at five. Вдалося одного разу — <b>was / were able to</b>.','У can немає майбутнього й форми з to, тому: <b>I\'ll be able to, I\'d like to be able to</b>.','Не зміг — <b>couldn\'t</b> підходить завжди.'],
 ex:["I'll be able to drive next year.|Наступного року я зможу водити.","She couldn't open the window.|Вона не змогла відчинити вікно."],
 q:`c|I ___ swim when I was five.|could|can|was able|could to//Уміння в минулому → could.
c|I'll ___ help you tomorrow.|be able to|can|could|able to//Після will → be able to.
c|The door was locked, but we ___ get in through the window.|were able to|could to|can|were able//Вдалося один раз → were able to.
c|I haven't ___ sleep well this week.|been able to|could|can|been able//Після have → been able to.
c|It's nice to ___ see the sea from the window.|be able to|can|could|able to//Після to → be able to.
c|She ___ come yesterday because she was ill.|couldn't|can't|wasn't able|couldn't to//Не змогла → couldn't.
t|Will you be ___ to finish it today?|able//Be able to.
t|He ___ speak three languages when he was ten. (can)|could//Уміння в минулому → could.
o|I've never been able to whistle|Я ніколи не вмів свистіти.
o|We couldn't find a parking space|Ми не змогли знайти місце для паркування.`},
{id:'done', l:'B2', name:'Мені зробили', en:'have something done',
 rule:['Коли роботу для нас робить хтось інший: <b>have + річ + третя форма</b>: <b>I had my hair cut</b> (мене підстригли).','Порівняй: <b>I cut my hair</b> — я підстригся сам.','Розмовно замість have кажуть <b>get</b>: <b>get the car fixed</b>.'],
 ex:['I had my hair cut yesterday.|Учора я підстригся в перукарні.','We need to get the roof fixed.|Нам треба полагодити дах.'],
 q:`c|I ___ at the hairdresser's yesterday.|had my hair cut|had cut my hair|made cut my hair|have cut my hair//Have + річ + третя форма.
c|We're going to have the kitchen ___.|painted|paint|painting|to paint//Третя форма → painted.
c|Where did you have your car ___?|repaired|repair|to repair|repairing//Третя форма → repaired.
c|She has her eyes ___ once a year.|tested|test|to test|testing//Третя форма → tested.
c|How often do you ___ your windows cleaned?|have|make|do|let//Have + річ + cleaned.
c|I need to get this document ___.|translated|translate|translating|to translate//Get + річ + третя форма.
t|We had our photo ___ in front of the castle. (take)|taken//Take → taken.
t|They had the contract ___ by a lawyer. (check)|checked//Третя форма → checked.
o|I need to have my passport renewed|Мені треба поновити паспорт.
o|She had her phone stolen on the bus|В автобусі в неї вкрали телефон.`},
{id:'futc', l:'B2', name:'Буду саме робити, уже зроблю', en:'will be doing / will have done',
 rule:['<b>Will be doing</b> — у той момент дія триватиме: <b>This time tomorrow I\'ll be flying</b>.','<b>Will have done</b> — до того часу вже буде зроблено: <b>I\'ll have finished by Friday</b>.','<b>By</b> тут означає «до, не пізніше ніж».'],
 ex:["At eight I'll be having dinner.|О восьмій я саме вечерятиму.","She'll have left by then.|До того часу вона вже піде."],
 q:`c|This time tomorrow we ___ on the beach.|will be lying|will have lain|lie|have been lying//Дія триватиме → will be lying.
c|By Friday I ___ the report.|will have finished|will be finish|finish|have finished//До п'ятниці вже буде готово.
c|Don't call at eight. We ___ dinner.|will be having|will have had|have had|had//О восьмій дія триватиме.
c|By next year they ___ here for ten years.|will have lived|will live|are living|have lived//До того часу мине десять років.
c|___ you be using the car tonight?|Will|Do|Are|Have//Will you be using…?
c|The film will ___ by the time we get there.|have started|be start|started|has started//Will + have + третя форма.
t|By the end of the month she will have ___ fifty pages. (write)|written//Write → written.
t|At ten o'clock I'll be ___, so text me instead. (work)|working//Will be + -ing.
o|We'll have moved by the summer|До літа ми вже переїдемо.
o|What will you be doing at nine tomorrow|Що ти робитимеш завтра о дев'ятій?`},
{id:'getused', l:'B2', name:'Звик і звикаю', en:'be used to / get used to',
 rule:['<b>Used to do</b> — колись робив: I <b>used to smoke</b>.','<b>Be used to doing</b> — уже звик: <b>I\'m used to getting up early</b>.','<b>Get used to doing</b> — звикати. Тут to — прийменник, тому далі <b>-ing</b> або іменник.'],
 ex:["I'm used to working at night.|Я звик працювати вночі.","You'll get used to it.|Ти до цього звикнеш."],
 q:`c|I'm used to ___ early.|getting up|get up|got up|gets up//Be used to + -ing.
c|She ___ living alone now.|is used to|used to|uses to|is use to//Уже звикла → is used to.
c|It took me months to ___ the cold.|get used to|be used|used to|get use to//Звикнути → get used to.
c|He ___ smoke, but he stopped.|used to|is used to|gets used to|was used to//Колись робив → used to + дієслово.
c|We're slowly getting used to ___ on the left.|driving|drive|drove|driven//Get used to + -ing.
c|___ you used to the noise now?|Are|Did|Do|Have//Чи звик → Are you used to.
t|You'll soon get used to ___ here. (live)|living//Get used to + -ing.
t|I'm not used to ___ spicy food. (eat)|eating//Be used to + -ing.
o|I can't get used to this weather|Я не можу звикнути до цієї погоди.
o|My grandma is used to living in the village|Моя бабуся звикла жити в селі.`},
{id:'though', l:'B2', name:'Хоча і попри', en:'although / despite / however',
 rule:['<b>Although, even though</b> (хоча) — далі ціле речення: <b>although it was late</b>.','<b>Despite, in spite of</b> (попри) — далі іменник або -ing: <b>despite the rain, despite being tired</b>.','Разом з although не ставимо but. <b>However</b> (однак) починає нове речення.'],
 ex:['Although it was late, nobody was tired.|Хоча було пізно, ніхто не втомився.','We went out despite the rain.|Ми вийшли попри дощ.'],
 q:`c|___ it was raining, we went for a walk.|Although|Despite|In spite|However//Далі ціле речення → although.
c|We enjoyed the trip ___ the bad weather.|despite|although|in spite|even though//Далі іменник → despite.
c|___ being tired, she finished the race.|Despite|Even though|However|In spite//Далі -ing → despite.
c|He passed the exam ___ he hadn't studied much.|even though|despite|in spite of|even//Далі ціле речення → even though.
c|The hotel was cheap. ___, it was very clean.|However|Although|Despite|Even though//Нове речення й кома → however.
c|Although he is rich, ___ happy.|he isn't|but he isn't|however he isn't|despite he isn't//Після although — без but.
t|In ___ of the traffic, we arrived on time.|spite//In spite of.
t|Despite ___ the rules, he made a mistake. (know)|knowing//Despite + -ing.
o|She smiled despite the pain|Вона усміхнулася попри біль.
o|I went to work even though I was ill|Я пішов на роботу, хоча був хворий.`},
{id:'ingcl', l:'B2', name:'Коротше без who і because', en:'the man sitting there',
 rule:['<b>-ing</b> замість who is: the man <b>sitting</b> there. Третя форма, коли дію робили з предметом: the car <b>stolen</b> yesterday.','На початку речення — причина: <b>Feeling tired</b>, I went to bed. Хто робить, має бути той самий.','Одна дія вже закінчилася — <b>Having done</b>: <b>Having eaten</b>, we left.'],
 ex:['The girl singing on the stage is my cousin.|Дівчина, що співає на сцені, — моя двоюрідна сестра.','Not knowing what to say, he smiled.|Не знаючи, що сказати, він усміхнувся.'],
 q:`c|Do you know the woman ___ to Mark?|talking|talks|is talking|talked//Who is talking → talking.
c|The window ___ last night has been repaired.|broken|breaking|broke|was broken//Його розбили → broken.
c|___ tired, I went to bed early.|Feeling|Felt|Feel|I felt//Причина на початку → -ing.
c|___ finished her work, she went home.|Having|Have|Has|Being//Спершу закінчила → Having finished.
c|I hurt my back ___ a heavy box.|lifting|lift|lifted|to lift//Піднімаючи → lifting.
c|Not ___ the way, we used a map.|knowing|know|knew|known//Не знаючи → Not knowing.
t|Most of the people ___ to the party were students. (invite)|invited//Їх запросили → третя форма.
t|There's a taxi ___ outside. (wait)|waiting//Таксі, що чекає → waiting.
o|The road leading to the village is closed|Дорога, що веде до села, перекрита.
o|Who is the man standing by the door|Хто той чоловік, що стоїть біля дверей?`},
{id:'rather', l:'B2', name:'Я б краще, тобі краще', en:"I'd rather / you'd better",
 rule:['<b>I\'d rather + дієслово</b> без to — я б краще: <b>I\'d rather stay</b>. Порівнюємо через <b>than</b>.','Хочемо чогось від іншого — минула форма: <b>I\'d rather you didn\'t smoke</b>.','<b>You\'d better</b> (had better) — наполеглива порада: <b>You\'d better hurry</b>. Заперечення: <b>better not</b>.'],
 ex:["I'd rather walk than drive.|Я б краще пройшовся, ніж їхав.","You'd better not be late.|Краще не запізнюйся."],
 q:`c|I'd rather ___ at home tonight.|stay|to stay|staying|stayed//Would rather + дієслово без to.
c|You'd better ___ an umbrella.|take|to take|taking|took//Had better + дієслово без to.
c|I'd rather walk ___ wait for the bus.|than|then|that|as//Радше … ніж → than.
c|We'd better ___ late.|not be|don't be|not to be|not being//Had better not + дієслово.
c|I'd rather you ___ anyone about it.|didn't tell|don't tell|not tell|won't tell//Прохання до іншого → минула форма.
c|You ___ better see a doctor.|had|would|should|have//Had better.
t|Would you ___ have tea or coffee?|rather//Would you rather…?
t|You'd better ___ now, or you'll miss the train. (leave)|leave//Без to.
o|I'd rather not talk about it|Я б краще про це не говорив.
o|You'd better call her today|Краще подзвони їй сьогодні.`},
{id:'the', l:'B2', name:'The з назвами місць', en:'the Alps, but Japan',
 rule:['Без артикля: країни, міста, вулиці, озера, окремі гори: <b>Ukraine, Lviv, Lake Como, Mount Everest</b>.','З <b>the</b>: річки, моря, океани, гірські хребти, групи островів: <b>the Danube, the Black Sea, the Alps</b>.','З <b>the</b> і країни, де є Kingdom, States, Republic або множина: <b>the UK, the USA, the Netherlands</b>.'],
 ex:['The Danube flows into the Black Sea.|Дунай впадає в Чорне море.','Have you ever been to Japan?|Ти колись був у Японії?'],
 q:`c|We sailed down ___ Nile.|the|—|a|an//Річка → the.
c|They live in ___ Netherlands.|the|—|a|an//Назва в множині → the.
c|Who first climbed ___ Mount Everest?|—|the|a|an//Окрема гора → без артикля.
c|I've never been to ___ Italy.|—|the|a|an//Країна → без артикля.
c|She moved to ___ United States.|the|—|a|an//States → the.
c|We spent a week in ___ Alps.|the|—|a|an//Гірський хребет → the.
c|My cousin lives in ___ north of Spain.|the|—|a|an//The north of…
t|Vienna stands on ___ Danube.|the//Річка → the.
o|We went swimming in the Black Sea|Ми купалися в Чорному морі.
o|The Canary Islands belong to Spain|Канарські острови належать Іспанії.`},
{id:'cleft', l:'C1', name:'Саме це і є головне', en:'What I need is… / It was you who…',
 rule:['Щоб виділити головне, починаємо з <b>What</b>: <b>What I need is a holiday</b>.','Або з <b>It is / It was … who / that</b>: <b>It was Mark who called</b> (саме Марк).','Так само: <b>All I want is…, The reason I\'m calling is that…</b>'],
 ex:['What I love about this city is the sea.|Що я люблю в цьому місті, то це море.','It was Mark who called, not me.|Це Марк дзвонив, а не я.'],
 q:`c|___ I need is a good night's sleep.|What|That|Which|It//Те, що мені треба → What I need.
c|It was my brother ___ found the keys.|who|what|whom|he//Саме брат, який → who.
c|___ in 2010 that they first met.|It was|There was|He was|What was//It was … that.
c|What annoys me ___ the noise.|is|are|does|it is//What annoys me is…
c|All I want ___ some peace and quiet.|is|are|it's|does//All I want is…
c|The reason I'm calling is ___ I've lost my card.|that|what|which|for//The reason … is that…
t|It wasn't until midnight ___ we got home.|that//It wasn't until … that.
t|___ happened was that we ran out of petrol. (те, що)|what//What happened was that…
o|It was you who told me about it|Саме ти мені про це розповів.
o|What I like most is the silence|Найбільше мені подобається тиша.`},
{id:'subj', l:'C1', name:'Час би вже. Наполягаю, щоб', en:"it's time we went / suggest that he go",
 rule:['<b>It\'s time + минула форма</b> — давно пора: <b>It\'s time we went</b>.','Після <b>suggest, insist, demand, recommend, it\'s essential</b> + that беремо просту форму дієслова, навіть для he: <b>She insisted that he stay</b>.','<b>As if</b> + минула форма, коли насправді не так: <b>He talks as if he knew everything</b>.'],
 ex:["It's time the children went to bed.|Дітям уже час спати.",'She suggested that he see a doctor.|Вона порадила йому піти до лікаря.'],
 q:`c|It's time you ___ to bed.|went|will go|going|gone//It's time + минула форма.
c|The doctor suggested that he ___ more.|rest|to rest|resting|will rest//Suggest that + проста форма.
c|She insisted that we ___ for dinner.|stay|to stay|staying|are stay//Insist that + проста форма.
c|It's essential that everyone ___ on time.|be|to be|being|been//Проста форма → be.
c|He talks as if he ___ everything.|knew|know|knowing|to know//Насправді не знає → knew.
c|It's high time they ___ the roof.|repaired|will repair|repairing|to repair//It's high time + минула форма.
t|The teacher recommended that she ___ the course. (take)|take;should take//Проста форма без -s.
t|It's time we ___ home. (go)|went//It's time + went.
o|They demanded that the meeting be cancelled|Вони вимагали, щоб зустріч скасували.
o|It's time I found a new job|Мені вже час знайти нову роботу.`},
{id:'said', l:'C1', name:'Кажуть, що він…', en:'he is said to be',
 rule:['Кажуть, що він багатий: <b>He is said to be rich</b> або <b>It is said that he is rich</b>.','Про минуле: <b>to have done</b>: <b>He is said to have left</b>.','Так само: <b>is believed, is thought, is expected, is known, is supposed to</b>.'],
 ex:['She is said to be very strict.|Кажуть, що вона дуже сувора.','He is believed to have left the country.|Вважають, що він виїхав із країни.'],
 q:`c|She is said ___ five languages.|to speak|that she speaks|speaking|speak//Is said to + дієслово.
c|The thieves are thought ___ the country last night.|to have left|to leave|that they left|leaving//Про минуле → to have left.
c|___ is believed that the painting is a fake.|It|There|He|What//It is believed that…
c|The strike is expected ___ tomorrow.|to end|ending|that it ends|will end//Is expected to + дієслово.
c|He ___ to be the best surgeon in the city.|is known|knows|known|is knowing//Відомо, що він → is known to be.
c|You're ___ to wear a helmet here.|supposed|suppose|supposing|supposes//Be supposed to = маєш.
t|The castle is said to ___ haunted. (be)|be//To + be.
t|Two people are reported to have ___ injured. (be)|been//To have been.
o|He is believed to be living abroad|Вважають, що він живе за кордоном.
o|The film is supposed to be very good|Кажуть, що фільм дуже хороший.`}
];
