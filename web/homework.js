/* Домашние задания от репетитора.
   Формат: HOMEWORK — список листов. У каждого: теория, алгоритм, фразы-помощники,
   письменная часть (writing: вопрос + подсказка + образец) и тренировка (drill —
   урок с hw: true, который добавляется в COURSE.lessons и работает на общем движке). */

const HOMEWORK = [
  {
    id: "hw31",
    title: "Homework 31 — Bare Infinitive (Would Rather)",
    source: "Kami Export - Homework 31 - Bare Infinitive (would you rather)_writing.pdf",
    added: "2026-12-14",
    due: "",
    goal: "Письменно ответить на 26 вопросов «Would you rather…?» и закрепить would rather + голый инфинитив.",
    task: "Answer the questions below. Give your reasons.",
    theory: [
      { h: "would rather + голый инфинитив",
        p: "После would rather глагол идёт без to: I'd rather stay at home. Сокращённая форма I'd rather = I would rather — так говорят почти всегда. Ошибка «I'd rather to stay» — самая частая в этой теме.",
        ex: [["I'd rather stay at home tonight.", "Я бы предпочёл остаться сегодня дома."],
             ["Would you rather live in a quiet neighbourhood?", "Ты бы предпочёл жить в тихом районе?"]] },
      { h: "Сравнение: would rather … than …",
        p: "Когда сравниваете два варианта, второй вводится словом than, и после него тоже голый инфинитив: I'd rather walk than take a bus. Никакого to после than: «than to take» — ошибка.",
        ex: [["I'd rather walk than take a bus.", "Я бы предпочёл пойти пешком, чем ехать на автобусе."],
             ["She'd rather work from home than go to the office.", "Она бы предпочла работать из дома, чем ездить в офис."]] },
      { h: "Отрицание: would rather not",
        p: "Частица not встаёт перед инфинитивом: I'd rather not go out today. Вариант «I'd rather don't go» невозможен.",
        ex: [["I'd rather not talk about it.", "Я бы предпочёл не говорить об этом."],
             ["We'd rather not wait for the next train.", "Мы бы предпочли не ждать следующий поезд."]] },
      { h: "would rather somebody did",
        p: "Если речь о другом человеке, после would rather идёт подлежащее, а глагол ставится в прошедшую форму — хотя говорим о настоящем или будущем: I'd rather you didn't tell anyone. Это не прошедшее время, а вежливая форма.",
        ex: [["I'd rather you didn't tell anyone.", "Я бы предпочёл, чтобы ты никому не говорил."],
             ["Would you rather I paid by card?", "Ты бы предпочёл, чтобы я заплатил картой?"]] },
      { h: "would rather или would prefer",
        p: "Один смысл, разная грамматика: would rather + голый инфинитив, would prefer + to + инфинитив. I'd rather stay = I'd prefer to stay. Не смешивайте: «I'd prefer stay» и «I'd rather to stay» — обе формы неверны.",
        ex: [["I'd rather stay at home. = I'd prefer to stay at home.", "Я бы предпочёл остаться дома."]] },
      { h: "Как отвечать: причина в одном предложении",
        p: "Начните с выбора: I'd rather… Затем дайте причину через because, the thing is или for me. Лучше две конкретные причины, чем пять общих слов: «It keeps me on the edge of my seat» звучит сильнее, чем «it is interesting».",
        ex: [["I'd rather watch a thriller because it keeps me on the edge of my seat.", "Я бы предпочёл смотреть триллер, потому что он держит в напряжении."],
             ["The thing is, I'm not really into crowds, so a quiet neighbourhood suits me better.", "Дело в том, что я не люблю толпу, поэтому тихий район мне подходит больше."]] }
    ],
    algorithm: [
      "Выберите вариант, который ближе лично вам, — не тот, что «правильнее».",
      "Начните с I'd rather + глагол без to (watch, live, work, wear, eat…).",
      "Добавьте причину: because… / the thing is… / for me…",
      "Одно предложение о другом варианте: I'd miss… / It sounds… / …, but…",
      "Проверьте: после would rather и после than — нет to."
    ],
    phrases: [
      { en: "I'd rather … than …", ru: "Я бы предпочёл…, чем…" },
      { en: "because / since", ru: "потому что" },
      { en: "The thing is, …", ru: "Дело в том, что…" },
      { en: "For me, …", ru: "Для меня…" },
      { en: "It keeps me on the edge of my seat.", ru: "Это держит меня в напряжении." },
      { en: "I'm not really into …", ru: "Мне не очень нравится…" },
      { en: "I can't stand …", ru: "Терпеть не могу…" },
      { en: "It sounds stressful / boring / exciting.", ru: "Это звучит напряжённо / скучно / увлекательно." },
      { en: "I'd miss …", ru: "Мне бы не хватало…" },
      { en: "It's more relaxing / cheaper / convenient.", ru: "Это более спокойно / дешевле / удобнее." }
    ],
    writing: [
      { q: "Would you rather watch a thriller movie or a romance movie?",
        hint: "thriller → keeps me on the edge of my seat; romance → too predictable",
        model: "I'd rather watch a thriller because it keeps me on the edge of my seat. Romance movies are nice, but they're too predictable for me.",
        modelRu: "Я бы предпочёл смотреть триллер, потому что он держит в напряжении. Романтические фильмы милые, но для меня слишком предсказуемые." },
      { q: "Would you rather live in a bubbly neighborhood or a quiet neighborhood?",
        hint: "quiet → I need silence to sleep well; I can always go to the centre",
        model: "I'd rather live in a quiet neighbourhood than in a bubbly one. I need silence to sleep well, and I can always go to the city centre when I want some noise.",
        modelRu: "Я бы предпочёл жить в тихом районе, а не в оживлённом. Мне нужна тишина, чтобы хорошо спать, а в центр я всегда могу поехать, когда захочу шума." },
      { q: "Would you rather work for yourself from home or work at a professional establishment?",
        hint: "from home → plan my own day; but I'd miss my colleagues",
        model: "I'd rather work for myself from home because I can plan my own day. Still, I'd miss my colleagues and the office coffee.",
        modelRu: "Я бы предпочёл работать на себя из дома, потому что могу сам планировать день. Правда, мне бы не хватало коллег и офисного кофе." },
      { q: "Would you rather travel by road or travel by air?",
        hint: "by road → watch the country through the window; no two hours early",
        model: "I'd rather travel by road than by air. I like watching the country change through the window, and I don't have to arrive two hours early.",
        modelRu: "Я бы предпочёл ездить по земле, а не летать. Мне нравится смотреть, как меняется страна за окном, и не нужно приезжать за два часа." },
      { q: "Would you rather do online dating or go on a blind date?",
        hint: "online dating → chat before we meet; a blind date sounds stressful",
        model: "I'd rather try online dating because I can chat with a person before we meet. A blind date sounds too stressful for me.",
        modelRu: "Я бы предпочёл онлайн-знакомства, потому что можно пообщаться до встречи. Свидание вслепую звучит для меня слишком напряжённо." },
      { q: "Would you rather live somewhere really hot or live somewhere really cold?",
        hint: "hot → I hate being cold; I can jump into the sea",
        model: "I'd rather live somewhere really hot than somewhere really cold. I hate being cold, and in hot weather I can always jump into the sea.",
        modelRu: "Я бы предпочёл жить там, где очень жарко, а не там, где очень холодно. Я ненавижу мёрзнуть, а в жару всегда можно прыгнуть в море." },
      { q: "Would you rather wear a suit or a casual outfit?",
        hint: "casual → I feel stiff in a suit; I work from home anyway",
        model: "I'd rather wear a casual outfit every day. A suit looks smart, but I feel stiff in it, and I work from home anyway.",
        modelRu: "Я бы предпочёл каждый день носить повседневную одежду. Костюм выглядит солидно, но в нём я чувствую себя скованно, а я всё равно работаю из дома." },
      { q: "Would you rather eat a home-cooked meal or eat take-out?",
        hint: "home-cooked → cheaper; I know exactly what's in it",
        model: "I'd rather eat a home-cooked meal than take-out. It's cheaper, and I know exactly what's in it.",
        modelRu: "Я бы предпочёл домашнюю еду, а не еду на вынос. Это дешевле, и я точно знаю, что в ней." },
      { q: "Would you rather go to a gym or work out from home?",
        hint: "from home → no time on the way; a mat and a good video",
        model: "I'd rather work out from home because I don't want to spend time on the way to the gym. I just need a mat and a good video.",
        modelRu: "Я бы предпочёл заниматься дома, потому что не хочу тратить время на дорогу в зал. Мне нужен только коврик и хорошее видео." },
      { q: "Would you rather win gift cards or win cash?",
        hint: "cash → buy exactly what I need",
        model: "I'd rather win cash than gift cards. With cash I can buy exactly what I need, not what a shop wants me to buy.",
        modelRu: "Я бы предпочёл выиграть деньги, а не подарочные карты. За деньги я куплю именно то, что нужно, а не то, что хочет продать магазин." },
      { q: "Would you rather buy an expensive car or be gifted with a cheap car?",
        hint: "a car is just a way to get from A to B",
        model: "I'd rather be gifted a cheap car than buy an expensive one. A car is just a way to get from A to B for me.",
        modelRu: "Я бы предпочёл получить в подарок недорогую машину, чем покупать дорогую. Для меня машина — просто способ добраться из точки А в точку Б." },
      { q: "Would you rather go out to eat or have food delivered to your place?",
        hint: "go out → it's a small event, not just a way to get food",
        model: "I'd rather go out to eat than have food delivered. For me, eating out is a small event, not just a way to get food.",
        modelRu: "Я бы предпочёл сходить куда-нибудь поесть, а не заказывать доставку. Для меня поход в кафе — маленькое событие, а не просто способ утолить голод." },
      { q: "Would you rather go to a wine tasting event or a food tasting event?",
        hint: "food tasting → I enjoy trying new dishes more than drinking wine",
        model: "I'd rather go to a food tasting event because I enjoy trying new dishes more than drinking wine.",
        modelRu: "Я бы предпочёл фестиваль еды, потому что мне интереснее пробовать новые блюда, чем пить вино." },
      { q: "Would you rather be able to speak a bit of three different languages or be able to speak one language fluently?",
        hint: "a bit of three → helps when you travel",
        model: "I'd rather speak a bit of three different languages. It helps when you travel, and you can always learn more later.",
        modelRu: "Я бы предпочёл говорить понемногу на трёх языках. Это помогает в путешествиях, а выучить больше можно и потом." },
      { q: "Would you rather get a house with lots of space or a house with a great view?",
        hint: "lots of space → room for my things and my family",
        model: "I'd rather have a house with lots of space than a great view. I need room for my things and for my family.",
        modelRu: "Я бы предпочёл дом с большим пространством, а не с красивым видом. Мне нужно место для вещей и для семьи." },
      { q: "Would you rather look after a friend's child or a friend's pet for the weekend?",
        hint: "pet → a dog is happy with a walk and some food",
        model: "I'd rather look after a friend's pet for the weekend. A dog is happy with a walk and some food, and you can leave it alone for an hour.",
        modelRu: "Я бы предпочёл присмотреть за питомцем друга на выходных. Собаке достаточно прогулки и еды, и её можно оставить одну на час." },
      { q: "Would you rather do karaoke or watch karaoke performances?",
        hint: "watch → I'm a bit shy; I'd sing terribly",
        model: "I'd rather watch karaoke performances than sing myself. I'm a bit shy, and I'd sing terribly.",
        modelRu: "Я бы предпочёл смотреть караоке, а не петь самому. Я немного стесняюсь и спел бы ужасно." },
      { q: "Would you rather go for a walk early in the morning or late at night?",
        hint: "late at night → the streets are empty; not a morning person",
        model: "I'd rather go for a walk late at night. The streets are empty, and I'm definitely not a morning person.",
        modelRu: "Я бы предпочёл гулять поздно вечером. Улицы пустые, а я точно не из тех, кто встаёт рано." },
      { q: "Would you rather take selfies or take pictures of nature?",
        hint: "nature → a sunset is different every evening",
        model: "I'd rather take pictures of nature. Selfies always look the same to me, but a sunset is different every evening.",
        modelRu: "Я бы предпочёл фотографировать природу. Селфи всегда выглядят одинаково, а закат каждый вечер разный." },
      { q: "Would you rather make a lot of money at work or get a lot of vacations from work?",
        hint: "vacations → time is more important; I can live on less",
        model: "I'd rather get a lot of vacations from work than make a lot of money. Time is more important to me, and I can live on less.",
        modelRu: "Я бы предпочёл много отпуска, а не много денег. Время для меня важнее, а прожить можно и на меньшее." },
      { q: "Would you rather do without your phone for a month or without your laptop for a month?",
        hint: "without phone → I need my laptop for work",
        model: "I'd rather do without my phone for a month than without my laptop. I need my laptop for work, and I can always use the phone of a friend.",
        modelRu: "Я бы предпочёл месяц без телефона, чем месяц без ноутбука. Ноутбук нужен для работы, а телефон всегда можно попросить у друга." },
      { q: "Would you rather visit someone in the hospital or visit someone in an elderly home?",
        hint: "elderly home → a lonely person needs a conversation",
        model: "I'd rather visit someone in an elderly home. People in hospital need rest and doctors, while a lonely person in an elderly home needs a conversation.",
        modelRu: "Я бы предпочёл навестить человека в доме престарелых. Больным в больнице нужен покой и врачи, а одинокому человеку в доме престарелых — просто разговор." },
      { q: "Would you rather be an expert at one thing or have general knowledge on lots of things?",
        hint: "expert → people ask you for help; you can earn more",
        model: "I'd rather be an expert at one thing. If you're really good at something, people ask you for help, and you can earn more.",
        modelRu: "Я бы предпочёл быть экспертом в одном деле. Если ты в чём-то действительно хорош, к тебе обращаются за помощью, и зарабатывать можно больше." },
      { q: "Would you rather have a photographic memory or a long-term memory?",
        hint: "long-term → what's the point of remembering every detail today?",
        model: "I'd rather have a long-term memory than a photographic one. What's the point of remembering every detail today if you forget it all next week?",
        modelRu: "Я бы предпочёл долговременную память, а не фотографическую. Какой смысл помнить каждую деталь сегодня, если через неделю всё забудешь?" },
      { q: "Would you rather have a running nose or a blocked nose?",
        hint: "running nose → with a blocked nose I can't breathe or sleep",
        model: "I'd rather have a running nose than a blocked one. With a blocked nose I can't breathe or sleep at all.",
        modelRu: "Я бы предпочёл насморк, чем заложенный нос. С заложенным носом я вообще не могу ни дышать, ни спать." },
      { q: "Would you rather have an automated home or a self-driving car?",
        hint: "automated home → I spend more time at home",
        model: "I'd rather have an automated home. I spend more time at home than in the car, so smart lights and heating would help me every day.",
        modelRu: "Я бы предпочёл умный дом. Дома я провожу больше времени, чем в машине, так что умный свет и отопление помогали бы мне каждый день." }
    ]
  },
  {
    "id": "hw32a",
    "title": "Homework 32 (Part 1) — Bare Infinitive vs To-Infinitive",
    "source": "Kami_Export_Homework_32_Part_1_Bare_Infinitive_vs_To_Infinitive.pdf",
    "added": "2026-12-21",
    "due": "",
    "goal": "Пройти лист из 5 упражнений (A–E): где инфинитив голый, а где с to, и закрепить правило в тренировке.",
    "task": "A. Open the brackets. Use the infinitive with or without TO. B. Correct or not? C. Choose the correct option. D. Complete the sentences with your own ideas. E. Translate into English.",
    "theory": [
      {
        "h": "Голый инфинитив: модальные и полумодальные",
        "p": "После модальных глаголов (must, can, should, may, might, will, would) глагол идёт без to: must finish, can speak, shouldn't spend. Туда же полумодальные: had better, would rather, why not, needn't — had better leave, would rather stay, why not try, needn't bring. Это самая частая часть листа: ошибки «must to finish», «should to talk», «had better not to be» — неверны.",
        "ex": [
          [
            "You must finish your homework before you go out.",
            "Ты должен закончить домашку, прежде чем пойдёшь гулять."
          ],
          [
            "You needn't bring anything to the party.",
            "Тебе не нужно ничего приносить на вечеринку."
          ]
        ]
      },
      {
        "h": "let / make + объект + голый инфинитив",
        "p": "После let (разрешать) и make (заставлять) сначала идёт объект, а потом глагол без to: My parents let me stay out. The teacher made us rewrite. Ошибки «let me to stay», «made us to rewrite» — самые частые в разделе B. Но в пассиве у make появляется to: She was made to stay after school.",
        "ex": [
          [
            "My parents let me stay out until midnight.",
            "Родители разрешают мне гулять до полуночи."
          ],
          [
            "She was made to stay after school.",
            "Её заставили остаться после уроков."
          ]
        ]
      },
      {
        "h": "to-инфинитив после глаголов и выражений",
        "p": "После decide, hope, want, would like, seem, manage, expect, plan, agree, promise, refuse, learn, ought, be supposed нужен to: decided to take, hope to see, seems to know, managed to solve, ought to apologise, are supposed to wear. Ошибки «managed finish», «seems know», «ought apologise» — пропущенное to.",
        "ex": [
          [
            "We decided to take a taxi because it was getting late.",
            "Мы решили взять такси, потому что уже становилось поздно."
          ],
          [
            "They managed to solve the problem without any help.",
            "Им удалось решить проблему без чьей-либо помощи."
          ]
        ]
      },
      {
        "h": "Глаголы восприятия: hear / see / watch / notice / feel + объект + голый инфинитив",
        "p": "После hear, see, watch, notice, feel объект идёт без to: We heard someone shout. I saw a boy cross the road. We watched the children play. I felt someone touch my shoulder. I heard my phone ring. Если важно, что действие длилось в момент речи, можно -ing (I heard my phone ringing), но в этом листе везде голый инфинитив: действие увидено или услышано целиком.",
        "ex": [
          [
            "We heard someone shout outside the house.",
            "Мы услышали, как кто-то крикнул на улице."
          ],
          [
            "I saw a little boy cross the road without looking.",
            "Я видел, как маленький мальчик перебежал дорогу, не посмотрев."
          ]
        ]
      },
      {
        "h": "Отрицание: not после первого глагола",
        "p": "Отрицание ставится перед смысловым глаголом, а не перед to: shouldn't spend, won't let me use, had better not tell, would rather not discuss, Why not ask? Сравните: «had better not to tell» — лишнее to, «Why not to ask» — тоже ошибка.",
        "ex": [
          [
            "You had better not tell anyone about our plans.",
            "Тебе лучше никому не рассказывать о наших планах."
          ],
          [
            "I would rather not discuss this matter now.",
            "Я бы предпочёл не обсуждать этот вопрос сейчас."
          ]
        ]
      },
      {
        "h": "Ловушки из раздела «Correct or not?» — запомните пары",
        "p": "should to talk → should talk; made me to clean → made me clean; I'd rather to travel → I'd rather travel; Why not to invite → Why not invite; let us to use → let us use; needn't to bring → needn't bring; managed finish → managed to finish; was made apologise → was made to apologise. В каждом случае либо лишнее to, либо его не хватает.",
        "ex": [
          [
            "You should talk to your parents about it. (NOT should to talk)",
            "Тебе следует поговорить с родителями об этом."
          ],
          [
            "She was made to apologise to her colleague.",
            "Её заставили извиниться перед коллегой."
          ]
        ]
      }
    ],
    "algorithm": [
      "Посмотрите на слово перед пропуском: must, can, should, would, let, make, heard, saw, watched, noticed, felt, had better, would rather, why not, needn't — после них инфинитив без to.",
      "Увидели decide, hope, want, would like, seem, manage, expect, plan, ought, be supposed — ставьте to + глагол.",
      "После let / make / hear / see / watch / notice / feel сначала объект (me, us, someone, the children), потом голый инфинитив. В пассиве be made + to: was made to stay.",
      "Отрицание — after первого глагола: shouldn't spend, had better not tell, would rather not discuss, won't let me use, Why not ask?",
      "В «Correct or not?» ищите лишнее to (should to, had better not to, let us to) и пропущенное to (managed finish, was made apologise)."
    ],
    "phrases": [
      {
        "en": "must / can / should + V",
        "ru": "должен / могу / следует + глагол без to"
      },
      {
        "en": "had better + V / had better not + V",
        "ru": "лучше бы… / лучше бы не…"
      },
      {
        "en": "would rather + V / would rather not + V",
        "ru": "предпочёл бы… / предпочёл бы не…"
      },
      {
        "en": "Why not + V?",
        "ru": "Почему бы не…?"
      },
      {
        "en": "let somebody do",
        "ru": "разрешить кому-то сделать"
      },
      {
        "en": "make somebody do → be made to do",
        "ru": "заставить кого-то сделать → быть вынужденным сделать"
      },
      {
        "en": "hear / see / watch / notice somebody do",
        "ru": "слышать / видеть, как кто-то что-то делает"
      },
      {
        "en": "seem to do / manage to do",
        "ru": "казаться / суметь сделать"
      },
      {
        "en": "needn't do / don't have to do",
        "ru": "не нужно делать"
      },
      {
        "en": "be supposed to do / ought to do",
        "ru": "предполагается / следует делать"
      }
    ],
    "writing": [
      {
        "q": "A1. You must ___ (finish) your homework before you go out.",
        "hint": "(finish) — после must",
        "model": "You must finish your homework before you go out.",
        "modelRu": "Ты должен закончить домашку, прежде чем пойдёшь гулять."
      },
      {
        "q": "A2. My parents let me ___ (stay) out until midnight at weekends.",
        "hint": "let + me + (stay) — без to",
        "model": "My parents let me stay out until midnight at weekends.",
        "modelRu": "На выходных родители разрешают мне гулять до полуночи."
      },
      {
        "q": "A3. We decided ___ (take) a taxi because it was getting late.",
        "hint": "decide + to",
        "model": "We decided to take a taxi because it was getting late.",
        "modelRu": "Мы решили взять такси, потому что уже становилось поздно."
      },
      {
        "q": "A4. You had better ___ (not / tell) anyone about our plans.",
        "hint": "had better not + V",
        "model": "You had better not tell anyone about our plans.",
        "modelRu": "Тебе лучше никому не рассказывать о наших планах."
      },
      {
        "q": "A5. Why not ___ (try) a different approach?",
        "hint": "Why not + V",
        "model": "Why not try a different approach?",
        "modelRu": "Почему бы не попробовать другой подход?"
      },
      {
        "q": "A6. I would rather ___ (stay) at home tonight.",
        "hint": "would rather + V",
        "model": "I would rather stay at home tonight.",
        "modelRu": "Я бы предпочёл сегодня вечером остаться дома."
      },
      {
        "q": "A7. She can ___ (speak) three foreign languages.",
        "hint": "can + V",
        "model": "She can speak three foreign languages.",
        "modelRu": "Она говорит на трёх иностранных языках."
      },
      {
        "q": "A8. The teacher made us ___ (rewrite) the whole exercise.",
        "hint": "make + us + V",
        "model": "The teacher made us rewrite the whole exercise.",
        "modelRu": "Учитель заставил нас переписать всё упражнение."
      },
      {
        "q": "A9. I hope ___ (see) you again soon.",
        "hint": "hope + to",
        "model": "I hope to see you again soon.",
        "modelRu": "Надеюсь скоро снова тебя увидеть."
      },
      {
        "q": "A10. You shouldn't ___ (spend) so much money on clothes.",
        "hint": "shouldn't + V",
        "model": "You shouldn't spend so much money on clothes.",
        "modelRu": "Тебе не стоит тратить столько денег на одежду."
      },
      {
        "q": "A11. Why ___ (not / ask) your teacher for help?",
        "hint": "Why not + V",
        "model": "Why not ask your teacher for help?",
        "modelRu": "Почему бы не попросить учителя о помощи?"
      },
      {
        "q": "A12. We heard someone ___ (shout) outside the house.",
        "hint": "hear + somebody + V",
        "model": "We heard someone shout outside the house.",
        "modelRu": "Мы услышали, как кто-то крикнул на улице."
      },
      {
        "q": "A13. He seems ___ (know) everyone in this town.",
        "hint": "seem + to",
        "model": "He seems to know everyone in this town.",
        "modelRu": "Кажется, он знает всех в этом городе."
      },
      {
        "q": "A14. You needn't ___ (bring) anything to the party.",
        "hint": "needn't + V",
        "model": "You needn't bring anything to the party.",
        "modelRu": "Тебе не нужно ничего приносить на вечеринку."
      },
      {
        "q": "A15. I'd like ___ (book) a table for two, please.",
        "hint": "would like + to",
        "model": "I'd like to book a table for two, please.",
        "modelRu": "Я бы хотел забронировать столик на двоих, пожалуйста."
      },
      {
        "q": "A16. I saw a little boy ___ (cross) the road without looking.",
        "hint": "see + somebody + V",
        "model": "I saw a little boy cross the road without looking.",
        "modelRu": "Я видел, как маленький мальчик перебежал дорогу, не посмотрев."
      },
      {
        "q": "A17. You ought ___ (apologise) to your sister.",
        "hint": "ought + to",
        "model": "You ought to apologise to your sister.",
        "modelRu": "Тебе следует извиниться перед сестрой."
      },
      {
        "q": "A18. My mum won't let me ___ (use) her laptop.",
        "hint": "let + me + V",
        "model": "My mum won't let me use her laptop.",
        "modelRu": "Мама не разрешает мне пользоваться её ноутбуком."
      },
      {
        "q": "A19. We watched the children ___ (play) in the garden.",
        "hint": "watch + somebody + V",
        "model": "We watched the children play in the garden.",
        "modelRu": "Мы смотрели, как дети играют в саду."
      },
      {
        "q": "A20. You had better ___ (leave) now if you don't want to be late.",
        "hint": "had better + V",
        "model": "You had better leave now if you don't want to be late.",
        "modelRu": "Тебе лучше выйти сейчас, если не хочешь опоздать."
      },
      {
        "q": "A21. They managed ___ (solve) the problem without any help.",
        "hint": "manage + to",
        "model": "They managed to solve the problem without any help.",
        "modelRu": "Им удалось решить проблему без чьей-либо помощи."
      },
      {
        "q": "A22. I felt someone ___ (touch) my shoulder.",
        "hint": "feel + somebody + V",
        "model": "I felt someone touch my shoulder.",
        "modelRu": "Я почувствовал, как кто-то коснулся моего плеча."
      },
      {
        "q": "A23. You are supposed ___ (wear) a uniform at this school.",
        "hint": "be supposed + to",
        "model": "You are supposed to wear a uniform at this school.",
        "modelRu": "В этой школе ты должен носить форму."
      },
      {
        "q": "A24. Why ___ (not / go) for a walk? The weather is lovely!",
        "hint": "Why not + V",
        "model": "Why not go for a walk? The weather is lovely!",
        "modelRu": "Почему бы не пойти погулять? Погода чудесная!"
      },
      {
        "q": "A25. She was made ___ (stay) after school.",
        "hint": "be made + to (пассив)",
        "model": "She was made to stay after school.",
        "modelRu": "Её заставили остаться после уроков."
      },
      {
        "q": "A26. We noticed him ___ (leave) the building through the back door.",
        "hint": "notice + somebody + V",
        "model": "We noticed him leave the building through the back door.",
        "modelRu": "Мы заметили, как он вышел из здания через заднюю дверь."
      },
      {
        "q": "A27. I would rather ___ (not / discuss) this matter now.",
        "hint": "would rather not + V",
        "model": "I would rather not discuss this matter now.",
        "modelRu": "Я бы предпочёл не обсуждать этот вопрос сейчас."
      },
      {
        "q": "A28. You must ___ (be) more careful when you cross the road.",
        "hint": "must + V",
        "model": "You must be more careful when you cross the road.",
        "modelRu": "Ты должен быть внимательнее, когда переходишь дорогу."
      },
      {
        "q": "A29. They seem ___ (enjoy) their holiday.",
        "hint": "seem + to",
        "model": "They seem to enjoy their holiday.",
        "modelRu": "Кажется, им нравится их отпуск."
      },
      {
        "q": "A30. I heard my phone ___ (ring) in the middle of the night.",
        "hint": "hear + object + V",
        "model": "I heard my phone ring in the middle of the night.",
        "modelRu": "Я услышал, как среди ночи зазвонил телефон."
      },
      {
        "q": "B1. You should to talk to your parents about it. — Correct or not?",
        "hint": "should + V",
        "model": "Incorrect → You should talk to your parents about it.",
        "modelRu": "После should — голый инфинитив, to не нужен."
      },
      {
        "q": "B2. My brother made me clean his room. — Correct or not?",
        "hint": "make + me + V",
        "model": "Correct: My brother made me clean his room.",
        "modelRu": "Конструкция make + me + голый инфинитив — верно."
      },
      {
        "q": "B3. I'd rather to travel by train than by plane. — Correct or not?",
        "hint": "would rather + V",
        "model": "Incorrect → I'd rather travel by train than by plane.",
        "modelRu": "После would rather — голый инфинитив, лишнее to убираем."
      },
      {
        "q": "B4. Why not to invite Anna to the party? — Correct or not?",
        "hint": "Why not + V",
        "model": "Incorrect → Why not invite Anna to the party?",
        "modelRu": "После why not — голый инфинитив."
      },
      {
        "q": "B5. We saw the man enter the shop. — Correct or not?",
        "hint": "see + somebody + V",
        "model": "Correct: We saw the man enter the shop.",
        "modelRu": "После see объект и голый инфинитив — верно."
      },
      {
        "q": "B6. You had better not to be late again. — Correct or not?",
        "hint": "had better not + V",
        "model": "Incorrect → You had better not be late again.",
        "modelRu": "После had better not — голый инфинитив, to лишнее."
      },
      {
        "q": "B7. She managed finish the project on time. — Correct or not?",
        "hint": "manage + to V",
        "model": "Incorrect → She managed to finish the project on time.",
        "modelRu": "После manage нужен to."
      },
      {
        "q": "B8. They let us to use their swimming pool. — Correct or not?",
        "hint": "let + us + V",
        "model": "Incorrect → They let us use their swimming pool.",
        "modelRu": "После let — голый инфинитив, to лишнее."
      },
      {
        "q": "B9. I heard someone call my name. — Correct or not?",
        "hint": "hear + somebody + V",
        "model": "Correct: I heard someone call my name.",
        "modelRu": "Глаголы восприятия + объект + голый инфинитив — верно."
      },
      {
        "q": "B10. He might come to the party later. — Correct or not?",
        "hint": "might + V",
        "model": "Correct: He might come to the party later.",
        "modelRu": "После might — голый инфинитив, всё верно."
      },
      {
        "q": "B11. The teacher made the students to repeat the sentence. — Correct or not?",
        "hint": "make + somebody + V",
        "model": "Incorrect → The teacher made the students repeat the sentence.",
        "modelRu": "После make — голый инфинитив; to появляется только в пассиве (were made to repeat)."
      },
      {
        "q": "B12. You needn't to bring any food. — Correct or not?",
        "hint": "needn't + V",
        "model": "Incorrect → You needn't bring any food.",
        "modelRu": "После needn't — голый инфинитив, to не нужен."
      },
      {
        "q": "B13. I would like to visit Italy one day. — Correct or not?",
        "hint": "would like + to V",
        "model": "Correct: I would like to visit Italy one day.",
        "modelRu": "После would like нужен to — предложение верное."
      },
      {
        "q": "B14. Why don't we go out for dinner? — Correct or not?",
        "hint": "Why don't we + V",
        "model": "Correct: Why don't we go out for dinner?",
        "modelRu": "Конструкция why don't we + голый инфинитив — верно."
      },
      {
        "q": "B15. She was made apologise to her colleague. — Correct or not?",
        "hint": "be made + to V",
        "model": "Incorrect → She was made to apologise to her colleague.",
        "modelRu": "В пассиве после be made нужен to."
      },
      {
        "q": "C1. You ought (to apologise / apologise) for your behaviour.",
        "hint": "ought + to V",
        "model": "You ought to apologise for your behaviour.",
        "modelRu": "После ought нужен to."
      },
      {
        "q": "C2. I heard someone (to open / open) the front door.",
        "hint": "hear + somebody + V",
        "model": "I heard someone open the front door.",
        "modelRu": "После hear — голый инфинитив."
      },
      {
        "q": "C3. We'd better (to hurry / hurry) or we'll miss the bus.",
        "hint": "had better + V",
        "model": "We'd better hurry or we'll miss the bus.",
        "modelRu": "После had better — голый инфинитив."
      },
      {
        "q": "C4. She wants (to become / become) a doctor.",
        "hint": "want + to V",
        "model": "She wants to become a doctor.",
        "modelRu": "После want — to-инфинитив."
      },
      {
        "q": "C5. My parents don't allow me (stay / to stay) out late.",
        "hint": "allow + somebody + to V",
        "model": "My parents don't allow me to stay out late.",
        "modelRu": "После allow нужен to: allow me to stay."
      },
      {
        "q": "C6. Why (not to try / not try) asking him?",
        "hint": "Why not + V",
        "model": "Why not try asking him?",
        "modelRu": "После why not — голый инфинитив."
      },
      {
        "q": "C7. He was made (to pay / pay) for the damage.",
        "hint": "be made + to V",
        "model": "He was made to pay for the damage.",
        "modelRu": "В пассиве после be made нужен to."
      },
      {
        "q": "C8. I would rather (to wait / wait) a little longer.",
        "hint": "would rather + V",
        "model": "I would rather wait a little longer.",
        "modelRu": "После would rather — голый инфинитив."
      },
      {
        "q": "C9. You don't have (to finish / finish) it today.",
        "hint": "don't have to + V",
        "model": "You don't have to finish it today.",
        "modelRu": "После have to нужен to: don't have to finish."
      },
      {
        "q": "C10. We noticed the dog (run / to run) across the road.",
        "hint": "notice + somebody + V",
        "model": "We noticed the dog run across the road.",
        "modelRu": "После notice — голый инфинитив."
      },
      {
        "q": "D1. I would rather ________________ than ________________.",
        "hint": "сравните два занятия: stay at home / go to a noisy party",
        "model": "I'd rather stay at home tonight than go to a noisy party.",
        "modelRu": "Я бы предпочёл сегодня остаться дома, чем идти на шумную вечеринку."
      },
      {
        "q": "D2. My parents never let me ________________.",
        "hint": "let + me + V (без to): stay out late / go to parties",
        "model": "My parents never let me stay out late on weekdays.",
        "modelRu": "Родители никогда не разрешают мне гулять допоздна по будням."
      },
      {
        "q": "D3. I had better ________________ before ________________.",
        "hint": "had better + V … before + V-ing",
        "model": "I had better book the tickets before the prices go up.",
        "modelRu": "Мне лучше забронировать билеты, пока цены не выросли."
      },
      {
        "q": "D4. Why not ________________ this weekend?",
        "hint": "Why not + V",
        "model": "Why not go hiking this weekend?",
        "modelRu": "Почему бы не сходить в поход на выходных?"
      },
      {
        "q": "D5. I would like ________________ one day.",
        "hint": "would like + to V",
        "model": "I would like to visit Japan one day.",
        "modelRu": "Я бы хотел когда-нибудь побывать в Японии."
      },
      {
        "q": "D6. I once heard someone ________________.",
        "hint": "hear + somebody + V (без to)",
        "model": "I once heard someone sing in the street.",
        "modelRu": "Однажды я услышал, как кто-то пел на улице."
      },
      {
        "q": "D7. My friends made me ________________.",
        "hint": "make + me + V",
        "model": "My friends made me try sushi.",
        "modelRu": "Друзья заставили меня попробовать суши."
      },
      {
        "q": "D8. I would rather not ________________ because ________________.",
        "hint": "would rather not + V + because + причина",
        "model": "I would rather not talk about it because it's too personal.",
        "modelRu": "Я бы предпочёл не говорить об этом, потому что это слишком личное."
      },
      {
        "q": "E1. Тебе следует поговорить с родителями об этой проблеме.",
        "hint": "should + talk · to your parents · about this problem",
        "model": "You should talk to your parents about this problem.",
        "modelRu": "Тебе следует поговорить с родителями об этой проблеме."
      },
      {
        "q": "E2. Почему бы не пригласить их?",
        "hint": "Why not + invite",
        "model": "Why not invite them?",
        "modelRu": "Почему бы не пригласить их?"
      },
      {
        "q": "E3. Мои родители не разрешают мне поздно возвращаться домой.",
        "hint": "let + me + V: don't let",
        "model": "My parents don't let me come home late.",
        "modelRu": "Мои родители не разрешают мне поздно возвращаться домой."
      },
      {
        "q": "E4. Она заставила меня извиниться.",
        "hint": "make + me + V",
        "model": "She made me apologise.",
        "modelRu": "Она заставила меня извиниться."
      },
      {
        "q": "E5. Тебе лучше не опаздывать.",
        "hint": "had better not + V",
        "model": "You had better not be late.",
        "modelRu": "Тебе лучше не опаздывать."
      },
      {
        "q": "E6. Я бы предпочёл остаться дома.",
        "hint": "would rather + V",
        "model": "I would rather stay at home.",
        "modelRu": "Я бы предпочёл остаться дома."
      },
      {
        "q": "E7. Я слышал, как кто-то открыл дверь.",
        "hint": "hear + somebody + V",
        "model": "I heard someone open the door.",
        "modelRu": "Я слышал, как кто-то открыл дверь."
      },
      {
        "q": "E8. Ей удалось закончить работу вовремя.",
        "hint": "manage + to finish",
        "model": "She managed to finish the work on time.",
        "modelRu": "Ей удалось закончить работу вовремя."
      },
      {
        "q": "E9. Почему бы не попробовать ещё раз?",
        "hint": "Why not + try",
        "model": "Why not try again?",
        "modelRu": "Почему бы не попробовать ещё раз?"
      },
      {
        "q": "E10. Мама разрешила мне пойти на вечеринку.",
        "hint": "let + me + go",
        "model": "My mum let me go to the party.",
        "modelRu": "Мама разрешила мне пойти на вечеринку."
      },
      {
        "q": "E11. Я бы предпочёл обсудить эту проблему сейчас.",
        "hint": "would rather + discuss",
        "model": "I would rather discuss this problem now.",
        "modelRu": "Я бы предпочёл обсудить эту проблему сейчас."
      },
      {
        "q": "E12. Тебе не нужно приносить еду на вечеринку.",
        "hint": "needn't + bring",
        "model": "You needn't bring any food to the party.",
        "modelRu": "Тебе не нужно приносить еду на вечеринку."
      },
      {
        "q": "E13. Учитель заставил учеников переписать упражнение.",
        "hint": "make + the students + rewrite",
        "model": "The teacher made the students rewrite the exercise.",
        "modelRu": "Учитель заставил учеников переписать упражнение."
      },
      {
        "q": "E14. Тебе лучше взять такси.",
        "hint": "had better + take",
        "model": "You had better take a taxi.",
        "modelRu": "Тебе лучше взять такси."
      },
      {
        "q": "E15. Я хочу научиться водить машину.",
        "hint": "want + to learn to drive",
        "model": "I want to learn to drive.",
        "modelRu": "Я хочу научиться водить машину."
      },
      {
        "q": "E16. Я бы хотел когда-нибудь посетить Японию.",
        "hint": "would like + to visit",
        "model": "I would like to visit Japan one day.",
        "modelRu": "Я бы хотел когда-нибудь посетить Японию."
      },
      {
        "q": "E17. Его заставили заплатить за разбитое окно.",
        "hint": "be made + to pay (пассив)",
        "model": "He was made to pay for the broken window.",
        "modelRu": "Его заставили заплатить за разбитое окно."
      },
      {
        "q": "E18. Я бы предпочёл поехать на поезде.",
        "hint": "would rather + go by train",
        "model": "I would rather go by train.",
        "modelRu": "Я бы предпочёл поехать на поезде."
      }
    ]
  },
  {
    "id": "hw32b",
    "title": "Homework 32 (Part 2) — Complex Object: want somebody to do",
    "source": "Kami Export - Homework 32 (Part 2) - Complex Object.pdf",
    "added": "2026-12-21",
    "due": "",
    "goal": "Освоить конструкцию verb + object + infinitive: want / would like / ask / tell / expect / need / help + somebody + to do.",
    "task": "1 Make sentences with want or would like. 2 Different people want Alice to do different things. Complete the sentences. 3 Change the sentences. 4 Dan's family wanted different things from him. Write sentences. 5 What do/did people want you to do/be in life?",
    "theory": [
      {
        "h": "want / would like + somebody + to do",
        "p": "We often say that we want somebody to do something: My boyfriend wants me to do all the cooking. (NOT … wants that I do all the cooking.) С would like так же: I'd like you to listen to this song. (NOT I'd like that you listen…) Схема одна: want/would like + объект (me, John, the government) + to + глагол.",
        "ex": [
          [
            "My boyfriend wants me to do all the cooking.",
            "Мой парень хочет, чтобы я готовила всю еду."
          ],
          [
            "I'd like you to listen to this song.",
            "Я бы хотел, чтобы ты послушал эту песню."
          ]
        ]
      },
      {
        "h": "ask, tell, expect, need, help",
        "p": "С теми же словами работают и другие глаголы: I asked Peter to go to America with me. The doctor told me to take a holiday. We don't expect you to work at weekends. I need you to translate this letter. После help to можно и опустить: I helped Joe (to) carry the books.",
        "ex": [
          [
            "The doctor told me to take a holiday.",
            "Врач сказал мне взять отпуск."
          ],
          [
            "We don't expect you to work at weekends.",
            "Мы не ожидаем, что ты будешь работать по выходным."
          ]
        ]
      },
      {
        "h": "Отрицание: didn't want / didn't tell",
        "p": "Отрицание ставится перед первым глаголом: His grandfather didn't want him to be a politician. I didn't tell Alan to go home. Схема та же: didn't + want/tell + объект + to + глагол.",
        "ex": [
          [
            "His grandfather didn't want him to be a politician.",
            "Его дед не хотел, чтобы он стал политиком."
          ],
          [
            "I didn't tell Alan to go home.",
            "Я не говорил Алану идти домой."
          ]
        ]
      },
      {
        "h": "Кто кому: местоимения и имена из прямой речи",
        "p": "Переделывая просьбу, следите за объектом: Ann, can you post my letters? → Mrs Lewis wants Ann to post her letters. Helen, please wash your face → Helen's mother wants her to wash her face. Roger: Karen, could you lend me some money? → Roger would like Karen to lend him some money. «me» из прямой речи превращается в him/her, если говорит третье лицо.",
        "ex": [
          [
            "Roger would like Karen to lend him some money.",
            "Роджер хотел бы, чтобы Карен одолжила ему немного денег."
          ],
          [
            "Helen's mother wants her to wash her face.",
            "Мать Хелен хочет, чтобы та умылась."
          ]
        ]
      },
      {
        "h": "Переделка предложений: tell / ask / expect / need / help",
        "p": "«Go home» → I told Alan to go home. «Please be quiet» → I asked Fred to be quiet. Do you think she'll phone? → Do you expect her to phone? I think she'll pass → I expect her to pass. «You must stay with me» → I need you to stay with me. «I carried the books with Joe» → I helped Joe (to) carry the books.",
        "ex": [
          [
            "I asked Fred to be quiet.",
            "Я попросил Фреда помолчать."
          ],
          [
            "I need you to stay with me.",
            "Мне нужно, чтобы ты остался со мной."
          ]
        ]
      },
      {
        "h": "Сравнение: с to и без to",
        "p": "want / would like / ask / tell / expect / need + somebody + to do — всегда с to: She wants to become a doctor, they allow me to stay. А make / let + somebody + do — без to: My parents let me stay out, the teacher made us rewrite. В пассиве make опять с to: He was made to pay for the damage.",
        "ex": [
          [
            "They let us use their swimming pool.",
            "Они разрешили нам пользоваться своим бассейном."
          ],
          [
            "He was made to pay for the damage.",
            "Его заставили заплатить за ущерб."
          ]
        ]
      }
    ],
    "algorithm": [
      "Определите, кто хочет и кто должен сделать: «кто → кого → что сделать».",
      "Ставьте глагол в нужную форму (want / wants / wanted / didn't want; would like / 'd like), затем объект (me, him, her, Ann, the students), затем to + глагол.",
      "Просьбу из прямой речи переводите по смыслу: «Can you…?» → want/would like + объект + to do; «Please…» → ask/want + объект + to do; «Don't…» → didn't want + объект + to do.",
      "Если в первом предложении сказуемое think — заменяйте на expect: I think she'll pass → I expect her to pass.",
      "Проверьте порядок: want somebody to do — никаких that и никакого -ing; me в косвенной речи → him/her."
    ],
    "phrases": [
      {
        "en": "want somebody to do something",
        "ru": "хотеть, чтобы кто-то что-то сделал"
      },
      {
        "en": "would like somebody to do something",
        "ru": "хотел бы, чтобы кто-то что-то сделал"
      },
      {
        "en": "ask somebody to do something",
        "ru": "попросить кого-то сделать"
      },
      {
        "en": "tell somebody to do something",
        "ru": "сказать/велеть кому-то сделать"
      },
      {
        "en": "expect somebody to do something",
        "ru": "ожидать, что кто-то что-то сделает"
      },
      {
        "en": "need somebody to do something",
        "ru": "нужно, чтобы кто-то что-то сделал"
      },
      {
        "en": "help somebody (to) do something",
        "ru": "помочь кому-то сделать"
      },
      {
        "en": "didn't want him to…",
        "ru": "не хотел, чтобы он…"
      },
      {
        "en": "wanted her to lend him…",
        "ru": "хотел, чтобы она одолжила ему…"
      },
      {
        "en": "wanted him to be…",
        "ru": "хотел, чтобы он был…"
      }
    ],
    "writing": [
      {
        "q": "1.1. SARAH: John, could you cook tonight? (would like)",
        "hint": "would like + John + to cook",
        "model": "Sarah would like John to cook tonight.",
        "modelRu": "Сара хотела бы, чтобы Джон сегодня приготовил ужин."
      },
      {
        "q": "1.2. POLICEMAN: Please move your car, sir. (want)",
        "hint": "want + the man + to move his car",
        "model": "The policeman wants the man to move his car.",
        "modelRu": "Полицейский хочет, чтобы мужчина переставил свою машину."
      },
      {
        "q": "1.3. MOTHER: Helen, please wash your face. (want)",
        "hint": "Helen's mother wants her to wash her face",
        "model": "Helen's mother wants her to wash her face.",
        "modelRu": "Мать Хелен хочет, чтобы она умылась."
      },
      {
        "q": "1.4. BILL: Andy, can you help me? (would like)",
        "hint": "would like + Andy + to help him (me → him)",
        "model": "Bill would like Andy to help him.",
        "modelRu": "Билл хотел бы, чтобы Энди помог ему."
      },
      {
        "q": "1.5. ROGER: Karen, could you lend me some money? (would like)",
        "hint": "lend him some money (me → him)",
        "model": "Roger would like Karen to lend him some money.",
        "modelRu": "Роджер хотел бы, чтобы Карен одолжила ему немного денег."
      },
      {
        "q": "1.6. JESSIE: Be quiet for a minute, Peter. (want)",
        "hint": "want + Peter + to be quiet",
        "model": "Jessie wants Peter to be quiet for a minute.",
        "modelRu": "Джесси хочет, чтобы Питер помолчал минуту."
      },
      {
        "q": "1.7. DAVID: Alice, can you have dinner with me? (would like)",
        "hint": "have dinner with him (me → him)",
        "model": "David would like Alice to have dinner with him.",
        "modelRu": "Дэвид хотел бы, чтобы Элис поужинала с ним."
      },
      {
        "q": "1.8. MIKE: The government should put more money into schools. (would like)",
        "hint": "would like + the government + to put more money into schools",
        "model": "Mike would like the government to put more money into schools.",
        "modelRu": "Майк хотел бы, чтобы правительство вкладывало больше денег в школы."
      },
      {
        "q": "1.9. LUCY: Bill, stop playing that terrible music. (want)",
        "hint": "want + Bill + to stop playing…",
        "model": "Lucy wants Bill to stop playing that terrible music.",
        "modelRu": "Люси хочет, чтобы Билл перестал включать эту ужасную музыку."
      },
      {
        "q": "1.10. MARY: Gordon, could you make the bed for once? (would like)",
        "hint": "would like + Gordon + to make the bed",
        "model": "Mary would like Gordon to make the bed for once.",
        "modelRu": "Мэри хотела бы, чтобы Гордон хоть раз застелил постель."
      },
      {
        "q": "2.1. Her boss ___ harder. (word bank: work)",
        "hint": "work → to work harder",
        "model": "Her boss wants her to work harder.",
        "modelRu": "Её начальник хочет, чтобы она работала усерднее."
      },
      {
        "q": "2.2. Her little brother ___ a bicycle. (word bank: buy him)",
        "hint": "buy him → buy him a bicycle",
        "model": "Her little brother wants her to buy him a bicycle.",
        "modelRu": "Её младший брат хочет, чтобы она купила ему велосипед."
      },
      {
        "q": "2.3. Her dog ___ a walk. (word bank: take him for)",
        "hint": "take him for → take him for a walk",
        "model": "Her dog wants her to take him for a walk.",
        "modelRu": "Её собаке нужно, чтобы она вывела его погулять."
      },
      {
        "q": "2.4. Her boyfriend ___. (word bank: go to America with him)",
        "hint": "go to America with him",
        "model": "Her boyfriend wants her to go to America with him.",
        "modelRu": "Её парень хочет, чтобы она поехала с ним в Америку."
      },
      {
        "q": "2.5. Her friend Martha ___ a blue dress. (word bank: lend her)",
        "hint": "lend her → lend her a blue dress",
        "model": "Her friend Martha wants her to lend her a blue dress.",
        "modelRu": "Её подруга Марта хочет, чтобы она одолжила ей синее платье."
      },
      {
        "q": "2.6. Her guitar teacher ___. (word bank: buy a better guitar)",
        "hint": "buy a better guitar",
        "model": "Her guitar teacher wants her to buy a better guitar.",
        "modelRu": "Её учитель гитары хочет, чтобы она купила гитару получше."
      },
      {
        "q": "2.7. Her mother ___ at home. (word bank: spend every weekend)",
        "hint": "spend every weekend at home",
        "model": "Her mother wants her to spend every weekend at home.",
        "modelRu": "Её мама хочет, чтобы она проводила выходные дома."
      },
      {
        "q": "2.8. Her sister ___. (word bank: go to Russia with her)",
        "hint": "go to Russia with her",
        "model": "Her sister wants her to go to Russia with her.",
        "modelRu": "Её сестра хочет, чтобы она поехала с ней в Россию."
      },
      {
        "q": "2.9. The people downstairs ___ playing loud music at night. (word bank: stop)",
        "hint": "stop playing loud music",
        "model": "The people downstairs want her to stop playing loud music at night.",
        "modelRu": "Соседи снизу хотят, чтобы она перестала включать громкую музыку по ночам."
      },
      {
        "q": "2.10. Her father ___ economics. (word bank: study)",
        "hint": "study economics",
        "model": "Her father wants her to study economics.",
        "modelRu": "Её отец хочет, чтобы она изучала экономику."
      },
      {
        "q": "3.1. I didn't say to Alan 'Go home.' (tell)",
        "hint": "didn't tell Alan to go home",
        "model": "I didn't tell Alan to go home.",
        "modelRu": "Я не говорил Алану идти домой."
      },
      {
        "q": "3.2. I said to Fred 'Please be quiet.' (ask)",
        "hint": "ask + Fred + to be quiet",
        "model": "I asked Fred to be quiet.",
        "modelRu": "Я попросил Фреда помолчать."
      },
      {
        "q": "3.3. Do you think she'll phone? (expect)",
        "hint": "expect + her + to phone",
        "model": "Do you expect her to phone?",
        "modelRu": "Ты ожидаешь, что она позвонит?"
      },
      {
        "q": "3.4. I carried the books with Joe. (help)",
        "hint": "help + Joe + (to) carry the books",
        "model": "I helped Joe to carry the books.",
        "modelRu": "Я помог Джо нести книги."
      },
      {
        "q": "3.5. The policewoman said to me 'Show me your driving licence.' (tell)",
        "hint": "told me to show her my driving licence",
        "model": "The policewoman told me to show her my driving licence.",
        "modelRu": "Женщина-полицейский сказала мне показать ей водительские права."
      },
      {
        "q": "3.6. Ann finished the work with me. (help)",
        "hint": "help + me + (to) finish the work",
        "model": "Ann helped me to finish the work.",
        "modelRu": "Энн помогла мне закончить работу."
      },
      {
        "q": "3.7. I said to the shop assistant 'Can you help me?' (ask)",
        "hint": "ask + the shop assistant + to help me",
        "model": "I asked the shop assistant to help me.",
        "modelRu": "Я попросил продавца помочь мне."
      },
      {
        "q": "3.8. You must stay with me. (need)",
        "hint": "need + you + to stay",
        "model": "I need you to stay with me.",
        "modelRu": "Мне нужно, чтобы ты остался со мной."
      },
      {
        "q": "3.9. I think she'll pass her exam. (expect)",
        "hint": "expect + her + to pass",
        "model": "I expect her to pass her exam.",
        "modelRu": "Я ожидаю, что она сдаст экзамен."
      },
      {
        "q": "3.10. Some people must help with the party. (need)",
        "hint": "need + some people + to help",
        "model": "I need some people to help with the party.",
        "modelRu": "Мне нужно, чтобы несколько человек помогли с вечеринкой."
      },
      {
        "q": "4.1. His father: 'Get rich'",
        "hint": "wanted him to get rich",
        "model": "His father wanted him to get rich.",
        "modelRu": "Его отец хотел, чтобы он разбогател."
      },
      {
        "q": "4.2. His sister Isabel: 'Be good at sport'",
        "hint": "wanted him to be good at sport",
        "model": "His sister Isabel wanted him to be good at sport.",
        "modelRu": "Его сестра Изабель хотела, чтобы он хорошо занимался спортом."
      },
      {
        "q": "4.3. His brother Andy: 'Go to university'",
        "hint": "wanted him to go to university",
        "model": "His brother Andy wanted him to go to university.",
        "modelRu": "Его брат Энди хотел, чтобы он пошёл в университет."
      },
      {
        "q": "4.4. His sister Nicole: 'Don't go to university'",
        "hint": "didn't want him to go to university",
        "model": "His sister Nicole didn't want him to go to university.",
        "modelRu": "Его сестра Николь не хотела, чтобы он шёл в университет."
      },
      {
        "q": "4.5. His brother Henry: 'Be a racing driver'",
        "hint": "wanted him to be a racing driver",
        "model": "His brother Henry wanted him to be a racing driver.",
        "modelRu": "Его брат Генри хотел, чтобы он стал автогонщиком."
      },
      {
        "q": "4.6. His grandmother: 'Be a doctor'",
        "hint": "wanted him to be a doctor",
        "model": "His grandmother wanted him to be a doctor.",
        "modelRu": "Его бабушка хотела, чтобы он стал врачом."
      },
      {
        "q": "4.7. His friend Anthony: 'Have an easy life'",
        "hint": "wanted him to have an easy life",
        "model": "His friend Anthony wanted him to have an easy life.",
        "modelRu": "Его друг Энтони хотел, чтобы у него была лёгкая жизнь."
      },
      {
        "q": "4.8. His maths teacher: 'Study maths'",
        "hint": "wanted him to study maths",
        "model": "His maths teacher wanted him to study maths.",
        "modelRu": "Его учитель математики хотел, чтобы он изучал математику."
      },
      {
        "q": "4.9. His literature teacher: 'Study literature'",
        "hint": "wanted him to study literature",
        "model": "His literature teacher wanted him to study literature.",
        "modelRu": "Его учитель литературы хотел, чтобы он изучал литературу."
      },
      {
        "q": "4.10. His music teacher: 'Don't study music. Please.'",
        "hint": "didn't want him to study music",
        "model": "His music teacher didn't want him to study music.",
        "modelRu": "Его учитель музыки не хотел, чтобы он изучал музыку."
      },
      {
        "q": "5. What do/did people want you to do/be in life? Write 5–8 sentences about your family, teachers and friends.",
        "hint": "My parents wanted me to be a doctor. My teacher wanted me to study engineering. My friends want me to…",
        "model": "My parents wanted me to become a doctor, but I wanted to be a programmer. My teacher wanted me to study engineering, and my friends wanted me to go to university with them. Now my boss wants me to work harder.",
        "modelRu": "Родители хотели, чтобы я стал врачом, но я хотел быть программистом. Учитель хотел, чтобы я изучал инженерию, а друзья хотели, чтобы я поступил с ними в университет. Сейчас начальник хочет, чтобы я работал усерднее."
      }
    ]
  }
];

/* Тренировка к домашке — урок с hw: true, живёт в общем движке */
COURSE.lessons.push({
  id: "hw31",
  hw: true,
  n: 0,
  title: "Homework 31 — тренировка: would rather",
  goal: "Отработать формулу would rather + голый инфинитив на фразах из домашки.",
  theory: [],
  items: [
    { t: "choice", q: "I'd rather ___ a thriller than a romance.", opts: ["watch", "to watch", "watching"], a: 0,
      rule: "would rather + V (без to)",
      why: "После would rather — голый инфинитив: I'd rather watch. Форма «I'd rather to watch» — типичная ошибка: would rather ведёт себя как модальный глагол." },
    { t: "gap", q: "Would you rather ___ (live) in a quiet neighbourhood?", a: ["live"],
      rule: "would rather + V",
      why: "Вопрос строится так же: would you rather + глагол без to. Подлежащее you стоит после would rather, а глагол остаётся голым." },
    { t: "error", q: "I'd rather to stay at home tonight.", a: ["I'd rather stay at home tonight."],
      rule: "would rather + V",
      why: "Лишнее to: после would rather его не бывает. Сокращённая форма I'd rather = I would rather, и дальше сразу глагол: stay." },
    { t: "choice", q: "She'd rather walk ___ take the bus.", opts: ["than", "then", "to"], a: 0,
      rule: "would rather … than …",
      why: "Второй вариант сравнения вводится словом than — это союз сравнения, как в «better than». Then — «потом, затем», другое слово." },
    { t: "gap", q: "I'd rather ___ (not / go) out today.", a: ["not go"],
      rule: "would rather not + V",
      why: "Отрицание ставится перед инфинитивом: I'd rather not go out. После not глагол по-прежнему без to." },
    { t: "transform", q: "I'd rather stay at home. Напишите то же самое через would prefer:", a: ["I'd prefer to stay at home.", "I would prefer to stay at home."],
      rule: "would prefer + to V",
      why: "У would prefer другая грамматика: обязательный to перед глаголом. Смысл тот же: I'd rather stay = I'd prefer to stay." },
    { t: "order", words: ["I'd", "rather", "live", "in", "a", "quiet", "neighborhood"], a: "I'd rather live in a quiet neighborhood.", ru: "Я бы предпочёл жить в тихом районе.",
      rule: "would rather + V",
      why: "Порядок фиксированный: I'd rather + глагол + остальное. Никакого to между rather и live." },
    { t: "translate", q: "Я бы предпочёл поехать поездом, чем лететь.", a: ["I'd rather travel by train than fly.", "I'd rather go by train than fly.", "I would rather travel by train than fly.", "I would rather go by train than fly."],
      rule: "would rather + V … than + V",
      why: "Обе части без to: I'd rather go by train than fly. Слово «чем» переводится как than, а не «then» и не «to»." },
    { t: "choice", q: "I'd rather you ___ tell anyone about it.", opts: ["didn't", "don't", "not"], a: 0,
      rule: "would rather + somebody + did",
      why: "Когда речь о другом человеке, после подлежащего идёт прошедшая форма: I'd rather you didn't tell. Это не прошедшее время, а вежливая конструкция." },
    { t: "multi", q: "Какие предложения верны?", opts: ["I'd rather stay at home.", "I'd rather to stay at home.", "I'd rather stay than go out.", "I'd rather staying at home."], a: [0, 2],
      rule: "would rather + V / would rather … than …",
      why: "Верны первое и третье. Во втором лишнее to, в четвёртом — -ing: после would rather только голый инфинитив." },
    { t: "gap", q: "Would you rather ___ (work) from home or at an office?", a: ["work"],
      rule: "would rather + V",
      why: "В вопросе с or частица rather остаётся перед голым инфинитивом: would you rather work. Второй вариант просто присоединяется через or." },
    { t: "error", q: "I'd rather go by road than to fly.", a: ["I'd rather go by road than fly.", "I'd rather travel by road than fly."],
      rule: "would rather … than + V",
      why: "После than to не нужен: than fly. Вторая часть симметрична первой — голый инфинитив." }
  ]
});

COURSE.lessons.push({
  "id": "hw32a",
  "hw": true,
  "n": 0,
  "title": "Homework 32 (Part 1) — тренировка: голый инфинитив или to",
  "goal": "Отработать выбор между голым инфинитивом и to-инфинитивом на фразах из листа Part 1.",
  "theory": [],
  "items": [
    {
      "t": "choice",
      "q": "You must ___ your homework before you go out.",
      "opts": [
        "to finish",
        "finish",
        "finishing"
      ],
      "a": 1,
      "rule": "must + V (без to)",
      "why": "После модального must — голый инфинитив: must finish. Форма «must to finish» невозможна: модальные глаголы не дружат с to."
    },
    {
      "t": "gap",
      "q": "My parents let me ___ (stay) out until midnight at weekends.",
      "a": [
        "stay"
      ],
      "rule": "let + somebody + V",
      "why": "После let объект идёт без to: let me stay. «let me to stay» — типичная ошибка из раздела «Correct or not?»."
    },
    {
      "t": "error",
      "q": "The teacher made us to rewrite the whole exercise.",
      "a": [
        "The teacher made us rewrite the whole exercise."
      ],
      "rule": "make + somebody + V",
      "why": "Make требует голого инфинитива: made us rewrite. To появляется только в пассиве: We were made to rewrite."
    },
    {
      "t": "choice",
      "q": "You had better ___ anyone about our plans.",
      "opts": [
        "not tell",
        "not to tell",
        "don't tell"
      ],
      "a": 0,
      "rule": "had better (not) + V",
      "why": "После had better — голый инфинитив, отрицание через not: had better not tell. Варианты с to и с don't неверны."
    },
    {
      "t": "gap",
      "q": "She was made ___ (stay) after school.",
      "a": [
        "to stay"
      ],
      "rule": "be made + to V (пассив)",
      "why": "В пассиве к make возвращается to: She was made to stay. Сравните: The teacher made her stay — там to нет."
    },
    {
      "t": "judge",
      "q": "I saw a little boy cross the road without looking.",
      "a": true,
      "rule": "see + somebody + V",
      "why": "Верно: после see объект и голый инфинитив, если действие увидено целиком — от начала до конца."
    },
    {
      "t": "sort",
      "q": "He seems to know everyone in this town.",
      "cats": [
        "голый инфинитив",
        "to + инфинитив"
      ],
      "a": 1,
      "rule": "seem + to V",
      "why": "После seem нужен to: seems to know. Голый инфинитив бывает после модальных, let/make и глаголов восприятия."
    },
    {
      "t": "multi",
      "q": "Какие предложения правильные?",
      "opts": [
        "You shouldn't spend so much money.",
        "You needn't to bring anything.",
        "They managed to solve the problem.",
        "Why not to go for a walk?"
      ],
      "a": [
        0,
        2
      ],
      "rule": "shouldn't + V; needn't + V; manage + to V; why not + V",
      "why": "Верны 1 и 3. В 2 лишнее to после needn't, в 4 — лишнее to после why not: why not go for a walk."
    },
    {
      "t": "translate",
      "q": "Почему бы не попробовать ещё раз?",
      "a": [
        "Why not try again?",
        "Why not try once again?"
      ],
      "rule": "Why not + V?",
      "why": "«Почему бы не» = Why not + голый инфинитив: Why not try again? Частица to здесь не нужна."
    },
    {
      "t": "gap",
      "q": "You are supposed ___ (wear) a uniform at this school.",
      "a": [
        "to wear"
      ],
      "rule": "be supposed + to V",
      "why": "Be supposed требует to: are supposed to wear. Это устойчивое выражение «должен по правилам»."
    },
    {
      "t": "order",
      "words": [
        "I'd",
        "rather",
        "not",
        "discuss",
        "this",
        "matter",
        "now"
      ],
      "a": "I'd rather not discuss this matter now.",
      "ru": "Я бы предпочёл не обсуждать этот вопрос сейчас.",
      "rule": "would rather not + V",
      "why": "Порядок такой: I'd rather + not + голый инфинитив + остальные слова. To после not тоже не ставится."
    },
    {
      "t": "error",
      "q": "She managed finish the project on time.",
      "a": [
        "She managed to finish the project on time."
      ],
      "rule": "manage + to V",
      "why": "После manage нужен to: managed to finish. Без to предложение звучит как «managed finish» — так не говорят."
    },
    {
      "t": "choice",
      "q": "We heard someone ___ outside the house.",
      "opts": [
        "to shout",
        "shout",
        "shouts"
      ],
      "a": 1,
      "rule": "hear + somebody + V",
      "why": "После hear — объект и голый инфинитив: heard someone shout. Форма с to или с -s после объекта невозможна."
    },
    {
      "t": "gap",
      "q": "You needn't ___ (bring) anything to the party.",
      "a": [
        "bring"
      ],
      "rule": "needn't + V",
      "why": "Needn't — модальный, после него голый инфинитив: needn't bring. «needn't to bring» — ошибка из листа."
    }
  ]
});

COURSE.lessons.push({
  "id": "hw32b",
  "hw": true,
  "n": 0,
  "title": "Homework 32 (Part 2) — тренировка: want somebody to do",
  "goal": "Отработать конструкцию verb + object + infinitive (want / would like / tell / ask / expect / need) на фразах из листа Part 2.",
  "theory": [],
  "items": [
    {
      "t": "choice",
      "q": "My boyfriend wants me ___ all the cooking.",
      "opts": [
        "do",
        "to do",
        "doing"
      ],
      "a": 1,
      "rule": "want + somebody + to V",
      "why": "После want объект и to-инфинитив: wants me to do. Никакого -ing или голого инфинитива без to."
    },
    {
      "t": "gap",
      "q": "Ann, can you post my letters? — Mrs Lewis wants Ann ___ (post) her letters.",
      "a": [
        "to post"
      ],
      "rule": "want + somebody + to V",
      "why": "В косвенной речи просьба превращается в wants + объект + to + глагол: wants Ann to post her letters."
    },
    {
      "t": "error",
      "q": "My boyfriend wants that I do all the cooking.",
      "a": [
        "My boyfriend wants me to do all the cooking."
      ],
      "rule": "want + somebody + to V (не that)",
      "why": "После want не бывает придаточного с that: вместо «wants that I do» говорят wants me to do — объект плюс to-инфинитив."
    },
    {
      "t": "transform",
      "q": "Roger says to Karen: «Could you lend me some money?» Переделайте с would like:",
      "a": [
        "Roger would like Karen to lend him some money."
      ],
      "rule": "would like + somebody + to V",
      "why": "Would like + объект (Karen) + to lend. Местоимение me из просьбы становится him, потому что говорит третье лицо."
    },
    {
      "t": "gap",
      "q": "The doctor told me ___ (take) a holiday.",
      "a": [
        "to take"
      ],
      "rule": "tell + somebody + to V",
      "why": "После tell — объект и to-инфинитив: told me to take. Голый инфинитив после tell невозможен."
    },
    {
      "t": "gap",
      "q": "I asked Peter ___ (go) to America with me.",
      "a": [
        "to go"
      ],
      "rule": "ask + somebody + to V",
      "why": "Ask в значении «попросить» требует to: asked Peter to go. Сравните: ask somebody to do something."
    },
    {
      "t": "choice",
      "q": "His grandfather didn't want him ___ a politician.",
      "opts": [
        "be",
        "to be",
        "being"
      ],
      "a": 1,
      "rule": "didn't want + somebody + to V",
      "why": "Отрицание на want, а после объекта всё то же to + глагол: didn't want him to be a politician."
    },
    {
      "t": "judge",
      "q": "I didn't tell Alan to go home.",
      "a": true,
      "rule": "tell + somebody + to V",
      "why": "Верно: отрицание перед tell, затем объект и to-инфинитив. «didn't tell Alan go home» — ошибка."
    },
    {
      "t": "translate",
      "q": "Она заставила меня извиниться.",
      "a": [
        "She made me apologise.",
        "She made me apologize."
      ],
      "rule": "make + somebody + V",
      "why": "Make — без to: She made me apologise. To появилось бы только в пассиве: I was made to apologise."
    },
    {
      "t": "translate",
      "q": "Я хочу, чтобы ты помог мне.",
      "a": [
        "I want you to help me."
      ],
      "rule": "want + somebody + to V",
      "why": "«Хочу, чтобы ты» — это want you to: I want you to help me. Никакого that и никакого -ing."
    },
    {
      "t": "order",
      "words": [
        "My",
        "parents",
        "want",
        "me",
        "to",
        "study",
        "economics"
      ],
      "a": "My parents want me to study economics.",
      "ru": "Мои родители хотят, чтобы я изучал экономику.",
      "rule": "want + somebody + to V",
      "why": "Порядок фиксированный: want + объект (me) + to + глагол (study). Другого порядка в этой конструкции нет."
    },
    {
      "t": "multi",
      "q": "Какие предложения верные?",
      "opts": [
        "I need you to translate this letter.",
        "We don't expect you to work at weekends.",
        "They let us to use their swimming pool.",
        "She was made apologise."
      ],
      "a": [
        0,
        1
      ],
      "rule": "need expect + somebody + to V; let + somebody + V; be made + to V",
      "why": "Верны 1 и 2. В 3 лишнее to после let (let us use), в 4 пропущено to в пассиве: was made to apologise."
    },
    {
      "t": "sort",
      "q": "We don't expect you to work at weekends.",
      "cats": [
        "to + инфинитив",
        "голый инфинитив"
      ],
      "a": 0,
      "rule": "expect + somebody + to V",
      "why": "После expect нужен to: expect you to work. Голый инфинитив был бы после let, make или модального глагола."
    },
    {
      "t": "error",
      "q": "She was made apologise to her colleague.",
      "a": [
        "She was made to apologise to her colleague."
      ],
      "rule": "be made + to V",
      "why": "В пассиве make требует to: was made to apologise. В активной форме было бы: They made her apologise."
    }
  ]
});
