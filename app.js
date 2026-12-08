/* Видеокурсы · школа доктора Шурова. */
(function schoolCourses() {
  'use strict';
  const PRODUCTS = [
    {
      id: "free_consult", chip: "free", aud: "all", kind: "Знакомство",
      card: "Бесплатный разговор с куратором",
      title: "Бесплатная консультация",
      price: "бесплатно", free: true,
      image: "img/cover-desk.webp",
      forWhom: "с чего начать поиск помощи",
      audience: "Если вы пока не знаете, какой специалист или формат подойдёт вам или близкому, начать можно с разговора с куратором.",
      bullets: ["короткий разговор о вашей ситуации", "подбор направления для обращения", "ответы на вопросы о формате"],
      note: "Куратор клиники связывается по телефону после заявки и обсуждает с вами подходящие варианты помощи.",
      url: "https://bkshurov.ru/?utm_source=ai_bot",
    },
    {
      id: "test_trevoga", chip: "free", aud: "me", kind: "Тест", test: "gad7",
      card: "Тест на уровень тревоги",
      title: "Тест по тревоге",
      price: "бесплатно", free: true,
      image: "img/cover-notes.webp",
      forWhom: "как часто вы чувствуете тревогу",
      audience: "Если тревога, сильный страх или напряжение стали появляться чаще, ответьте на несколько вопросов о том, как вы себя чувствуете.",
      bullets: ["короткие вопросы о самочувствии", "оценка выраженности тревоги по ответам", "пояснение к результату теста"],
      note: "Бесплатная анкета примерно на пять минут с результатом по вашим ответам.",
      url: "https://school.shurovhelp.ru/panic_test?utm_source=ai_bot",
    },
    {
      id: "test_sdvg", chip: "free", aud: "me", kind: "Тест", test: "asrs6",
      card: "Тест на признаки СДВГ",
      title: "Тест по СДВГ",
      price: "бесплатно", free: true,
      image: "img/cover-plan.webp",
      forWhom: "когда рассеянность мешает в быту",
      audience: "Анкета для взрослых, которые часто откладывают начало дел, теряют нить задачи или забывают о договорённостях и хотят оценить эти трудности.",
      bullets: ["вопросы об отвлечениях и забывчивости", "ситуации, связанные с началом дел", "подсказки после заполнения анкеты"],
      note: "Около пяти минут на ответы, затем результат самооценки с подсказкой о дальнейших шагах.",
      url: "https://tvoi-shag.online/sdvgtest?utm_source=ai_bot",
    },
    {
      id: "video_zavisimyh", widget: "1693202", wid: "35eb58dbbe15ef91bd407f5879e832aea8499c16", chip: "video", aud: "me", kind: "Видеокурс",
      card: "«Новый старт»",
      title: "Новый старт: видеокурс поддержки при зависимом поведении",
      price: "9 990 ₽",
      image: "img/course-start.webp",
      forWhom: "откуда берётся тяга",
      audience: "Курс для тех, кто пытается сократить употребление и хочет понять, в какие моменты тяга становится особенно сильной.",
      bullets: ["ситуации, в которых появляется тяга", "иллюзия контроля над употреблением", "способы пережить напряжение без употребления", "ранние признаки возможного срыва"],
      note: "Лекции Василия Шурова доступны месяц, в курс также входят задания и чат с психологами.",
      url: "https://shurovprogram.ru/?utm_source=ai_bot",
    },
    {
      id: "video_sozavisimyh", widget: "1693204", wid: "cfd4f609c2666f7ab70b4f03dfd6a5e6d94ca16a",
      chip: "video", aud: "close", kind: "Видеокурс",
      card: "«Я выбираю спасти себя»",
      title: "«Я выбираю спасти себя»: видеокурс по созависимости",
      price: "9 900 ₽",
      image: "img/course-close.webp",
      forWhom: "когда у близкого есть зависимость",
      audience: "Если ваше настроение и планы зависят от того, употребляет ли близкий, на курсе можно разобраться, что вы можете изменить для себя.",
      bullets: ["почему хочется контролировать близкого", "за какие решения отвечаете вы", "привычные реакции на употребление близкого", "как снова учитывать собственные потребности"],
      note: "Вводная лекция, десять уроков в записи и самостоятельные задания доступны в течение трёх месяцев.",
      url: "https://tvoi-shag.online/perviyshag_12?utm_source=ai_bot",
    },
    {
      id: "video_trevoga", widget: "1693206", wid: "010693beca8b24f8e29d00aaebd24b4e7e6ca60c",
      chip: "video", aud: "me", kind: "Видеокурс",
      card: "Тревога и панические атаки",
      title: "Система выхода из тревоги, панических атак и депрессии",
      price: "9 900 ₽",
      image: "img/course-anxiety.webp",
      forWhom: "тревожные мысли и трудности со сном",
      audience: "Когда мысли мешают уснуть или сильный страх приходит внезапно, этот курс объясняет, что происходит при тревоге и панике.",
      bullets: ["как развивается паническая атака", "работа с тревожными сценариями", "приёмы самопомощи при панике", "повседневная активность в периоды апатии"],
      note: "Уроки в записи и упражнения для самостоятельной практики доступны в течение трёх месяцев.",
      url: "https://school.shurovhelp.ru/panic_lending?utm_source=ai_bot",
    },
    {
      id: "video_sdvg", widget: "1693207", wid: "0e9ebbb11fb687ffe396fef0813cf1e03ce5a641",
      chip: "video", aud: "me", kind: "Видеокурс",
      card: "СДВГ у взрослых",
      title: "«Как перестать жить в хаосе и начать управлять своей жизнью»",
      price: "9 900 ₽",
      image: "img/course-adhd.webp",
      forWhom: "дела, внимание и рабочая память",
      audience: "Курс для взрослых, которым трудно начать дело, удержать внимание и вернуться к задаче после того, как их отвлекли.",
      bullets: ["как начать дело, которое откладываете", "выбор приоритетов в длинном списке дел", "способы разгрузить рабочую память", "возвращение к задаче после отвлечения"],
      note: "Четырнадцать уроков врача-психиатра Татьяны Низовой, практика после каждого и три месяца доступа.",
      url: "https://tvoi-shag.online/sdvgkurs?utm_source=ai_bot",
    },
        {
      id: "kurs_zavisimyh", widget: "1693188", wid: "116ba540d17cd309668c286181b06ba0a8b5df61", chip: "video", aud: "me", kind: "Программа",
      card: "Внутренний мир и эмоции",
      title: "Курс для зависимых",
      price: "39 990 ₽",
      image: "img/cover-forest.webp",
      forWhom: "групповые встречи и поддержка психолога",
      audience: "Программа для тех, кто хочет разобраться, как связаны тяга и сильные эмоции, и попробовать новые способы справляться с ними при поддержке психолога.",
      bullets: ["эмоции, которые предшествуют употреблению", "как справляться с одиночеством без употребления", "видео и задания между встречами", "чат поддержки участников программы"],
      note: "Четыре недели, восемь онлайн-встреч в мини-группе и сопровождение психолога. Рассрочка от 3 330 ₽ в месяц.",
      url: "https://shurovhelp.com/?utm_source=ai_bot",
    },
    {
      id: "konsult_psiholog", widget: "1693212", wid: "5480a0f3bb4665ba4dc5148b12836e3819f67240", chip: "consult", aud: "all", kind: "Консультация",
      card: "Консультация психолога",
      title: "Консультация психолога",
      price: "6 000 ₽",
      image: "img/cover-sofa.webp",
      forWhom: "один вопрос, который сейчас беспокоит",
      audience: "Когда личная ситуация занимает все мысли, на встрече с психологом можно разобрать, что вы чувствуете и что хотите с этим сделать.",
      bullets: ["что сейчас отнимает больше всего сил", "как вы обычно реагируете на трудность", "с чего можно начать после встречи"],
      note: "Это одна онлайн-встреча с психологом, время можно согласовать с куратором школы.",
      url: "https://tvoi-shag.online/konsult_psiholog?utm_source=ai_bot",
    },
    {
      id: "konsult_psihiatr", widget: "1693218", wid: "454b7eba2b243f7678eb84f746d369c6aeb42058", chip: "consult", aud: "me", kind: "Консультация",
      card: "Консультация психиатра",
      title: "Консультация психиатра",
      price: "8 400 ₽",
      image: "img/cover-lamp.webp",
      forWhom: "обсудить сон, тревогу и настроение",
      audience: "Если изменились сон, настроение или уровень тревоги, с психиатром можно обсудить эти перемены и понять, куда обратиться дальше.",
      bullets: ["когда начались изменения самочувствия", "как симптомы влияют на повседневность", "возможные форматы дальнейшей медицинской помощи"],
      note: "На разовой онлайн-встрече врач обсудит жалобы и подскажет, когда стоит обратиться на очный приём.",
      url: "https://tvoi-shag.online/konsult_psihiatr?utm_source=ai_bot",
    },
    {
      id: "konsult_psiholog_family", widget: "1693311", wid: "45588344c7d5f02d50b11f4710aaa2a55f31769f", chip: "consult", aud: "all", kind: "Консультация",
      card: "Семейная консультация",
      title: "Семейная консультация психолога",
      price: "15 000 ₽",
      image: "img/cover-family.webp",
      forWhom: "совместная встреча пары или семьи",
      audience: "Встреча для пары или семьи, если разговоры об употреблении близкого или о том, что происходит дома, снова заканчиваются конфликтом.",
      bullets: ["взгляд каждого на общую ситуацию", "что обычно запускает семейный конфликт", "договорённости для дальнейшего общения"],
      note: "Вы подключаетесь к одной онлайн-встрече вместе с близкими, а психолог помогает вести разговор.",
      url: "https://tvoi-shag.online/konsult_psiholog_family?utm_source=ai_bot",
    },
    {
      id: "konsult_shurov", chip: "consult", aud: "all", kind: "Консультация",
      card: "Консультация Василия Шурова",
      title: "Консультация с доктором Шуровым",
      price: "60 000 ₽",
      image: "img/cover-hall.webp",
      forWhom: "личный разговор с психиатром-наркологом",
      audience: "Если вам важно мнение именно этого психиатра-нарколога, на встрече можно обсудить своё состояние, употребление или ситуацию близкого человека.",
      bullets: ["ваша история и предыдущие обращения", "что уже пробовали и с каким результатом", "вопросы о лечении или реабилитации"],
      note: "Личная онлайн-консультация с доктором Шуровым, к ней можно подключиться из любого региона.",
      url: "https://tvoi-shag.online/konsult_shurov?utm_source=ai_bot",
    },
    {
      id: "vip_terapia_8", widget: "1693295", wid: "99f366a4c9d4cc7ebddb6ee226ff577c62d551c7", chip: "vip", aud: "me", kind: "VIP · 8 встреч",
      card: "Психиатр · 8 встреч",
      title: "VIP сопровождение психиатра, 8 встреч",
      price: "94 990 ₽",
      image: "img/cover-lake.webp",
      forWhom: "обсудить, как меняется самочувствие",
      audience: "Серия встреч с психиатром для тех, кому важно обсуждать изменения сна, настроения или тревоги по мере того, как они происходят.",
      bullets: ["изменения самочувствия между встречами", "как состояние влияет на распорядок дня", "когда стоит обсудить очный приём"],
      note: "Восемь онлайн-встреч дают больше возможностей сравнить самочувствие в разные периоды.",
      url: "https://tvoi-shag.online/vip_terapia?utm_source=ai_bot",
    },
    {
      id: "vip_terapia_4", widget: "1693291", wid: "f3d888d22990e275e442b183c1b87a1544d029ce", chip: "vip", aud: "me", kind: "VIP · 4 встречи",
      card: "Психиатр · 4 встречи",
      title: "VIP сопровождение психиатра, 4 встречи",
      price: "54 990 ₽",
      image: "img/cover-lake.webp",
      forWhom: "обсудить ближайшие шаги с врачом",
      audience: "Серия встреч с психиатром для тех, кому важно обсуждать изменения сна, настроения или тревоги по мере того, как они происходят.",
      bullets: ["изменения самочувствия между встречами", "как состояние влияет на распорядок дня", "когда стоит обсудить очный приём"],
      note: "Четыре онлайн-встречи для разбора ближайших вопросов.",
      url: "https://tvoi-shag.online/vip_terapia_4session?utm_source=ai_bot",
    },
    {
      id: "vip_zavisim_8", widget: "1693283", wid: "5f933b9509350b94bacf5c4f46cbbee7eb7cf173", chip: "vip", aud: "me", kind: "VIP · 8 встреч",
      card: "Работа с зависимостью · 8 встреч",
      title: "VIP сопровождение при зависимом поведении, 8 встреч",
      price: "94 990 ₽",
      image: "img/cover-forest.webp",
      forWhom: "разбирать ситуации, когда возвращается тяга",
      audience: "Если вы пробуете жить без употребления, на встречах можно регулярно разбирать со специалистом ситуации, в которых труднее всего придерживаться своего решения.",
      bullets: ["распорядок дня в период восстановления", "что помогает в моменты тяги", "план действий, если употребление возобновится"],
      note: "Восемь онлайн-встреч дают больше времени разобрать ситуации, возникшие между сессиями.",
      url: "https://tvoi-shag.online/vip_zavisim?utm_source=ai_bot",
    },
    {
      id: "vip_zavisim_4", widget: "1693224", wid: "81524b790c79347921ffc324b631a5b55b95a351", chip: "vip", aud: "me", kind: "VIP · 4 встречи",
      card: "Работа с зависимостью · 4 встречи",
      title: "VIP сопровождение при зависимом поведении, 4 встречи",
      price: "54 990 ₽",
      image: "img/cover-forest.webp",
      forWhom: "наметить шаги на трудный день",
      audience: "Если вы пробуете жить без употребления, на встречах можно регулярно разбирать со специалистом ситуации, в которых труднее всего придерживаться своего решения.",
      bullets: ["распорядок дня в период восстановления", "что помогает в моменты тяги", "план действий, если употребление возобновится"],
      note: "Четыре онлайн-встречи для первых шагов.",
      url: "https://tvoi-shag.online/vip_zavisim_4session?utm_source=ai_bot",
    },
    {
      id: "vip_sozavisim_8", widget: "1693290", wid: "be5bb709dca3f5563a747375ffe8a5203eb9ad6d", chip: "vip", aud: "close", kind: "VIP · 8 встреч",
      card: "Поддержка близких · 8 встреч",
      title: "VIP сопровождение для близких, 8 встреч",
      price: "94 990 ₽",
      image: "img/cover-room.webp",
      forWhom: "обсуждать границы в разных семейных ситуациях",
      audience: "Если вы отменяете свои планы, выручаете близкого с зависимостью деньгами или соглашаетесь из чувства вины, на встречах можно разобрать эти ситуации.",
      bullets: ["границы помощи близкому", "разговор о деньгах и просьбах", "чувство вины после отказа"],
      note: "Восемь онлайн-встреч дают время обсудить, как проходят следующие разговоры с близким.",
      url: "https://tvoi-shag.online/vip_sozavisim?utm_source=ai_bot",
    },
    {
      id: "vip_sozavisim_4", widget: "1693286", wid: "400ce5599fbfca139f9bdf3c72a9c54e8e1e8c97", chip: "vip", aud: "close", kind: "VIP · 4 встречи",
      card: "Поддержка близких · 4 встречи",
      title: "VIP сопровождение для близких, 4 встречи",
      price: "54 990 ₽",
      image: "img/cover-room.webp",
      forWhom: "подготовиться к одному трудному разговору",
      audience: "Если вы отменяете свои планы, выручаете близкого с зависимостью деньгами или соглашаетесь из чувства вины, на встречах можно разобрать эти ситуации.",
      bullets: ["границы помощи близкому", "разговор о деньгах и просьбах", "чувство вины после отказа"],
      note: "Четыре онлайн-встречи для разбора конкретной ситуации.",
      url: "https://tvoi-shag.online/vip_sozavisim_4session?utm_source=ai_bot",
    },
    {
      id: "vip_psiholog_8", widget: "1693307", wid: "d228fc35b5232fa9dbeae44fcc85f6ff748960d6", chip: "vip", aud: "all", kind: "VIP · 8 встреч",
      card: "Психолог · 8 встреч",
      title: "VIP сопровождение психолога, 8 встреч",
      price: "94 990 ₽",
      image: "img/cover-lamp.webp",
      forWhom: "проследить свои реакции в разных ситуациях",
      audience: "Подходит, если одна и та же трудность возвращается в отношениях или на работе и хочется разобраться в ней вместе с психологом.",
      bullets: ["что вас задевает в общении", "чувства, о которых трудно говорить", "как пробовать реагировать иначе"],
      note: "Восемь онлайн-встреч дают больше времени попробовать новые реакции и обсудить, что получилось.",
      url: "https://tvoi-shag.online/vip_psiholog?utm_source=ai_bot",
    },
    {
      id: "vip_psiholog_4", widget: "1693302", wid: "aafb3291208fe68947c9aef49dc12e8be8e83dde", chip: "vip", aud: "all", kind: "VIP · 4 встречи",
      card: "Психолог · 4 встречи",
      title: "VIP сопровождение психолога, 4 встречи",
      price: "54 990 ₽",
      image: "img/cover-lamp.webp",
      forWhom: "выделить одну повторяющуюся трудность",
      audience: "Подходит, если одна и та же трудность возвращается в отношениях или на работе и хочется разобраться в ней вместе с психологом.",
      bullets: ["что вас задевает в общении", "чувства, о которых трудно говорить", "как пробовать реагировать иначе"],
      note: "Четыре онлайн-встречи для одного запроса.",
      url: "https://tvoi-shag.online/vip_psiholog_4session?utm_source=ai_bot",
    },
    {
      id: "detox_moscow", chip: "acute", aud: "all", kind: "Москва и область",
      card: "Выезд нарколога на дом",
      title: "Срочный выезд нарколога на дом",
      price: "у куратора",
      image: "img/cover-sunrise.webp",
      forWhom: "оценить, подходит ли помощь на дому",
      audience: "Для тех, кто ищет медицинскую помощь на дому после употребления и хочет уточнить, подходит ли такой формат в их ситуации.",
      bullets: ["заявка на выезд нарколога", "осмотр и оценка состояния", "детокс на дому по показаниям"],
      note: "Врач выезжает по Москве и области, оценивает состояние и решает, возможен ли детокс на дому.",
      start: "webapp_detox",
      leadText: "Заявку на выезд принимает куратор Кира в Telegram-боте: она уточнит состояние, адрес и подберёт ближайшее время. Это бесплатно и без обязательств.",
    },
    {
      id: "hospital_moscow", chip: "acute", aud: "all", kind: "Москва и область",
      card: "Круглосуточный стационар",
      title: "Госпитализация в круглосуточный стационар",
      price: "у куратора",
      image: "img/cover-hall.webp",
      forWhom: "госпитализация с помощью куратора",
      audience: "Для тех, кто ищет медицинскую помощь с возможностью остаться под наблюдением в клинике в Москве или Московской области.",
      bullets: ["связь с куратором по заявке", "согласование места и условий приёма", "наблюдение медицинской команды в стационаре"],
      note: "Куратор уточнит условия приёма в круглосуточном стационаре и поможет организовать госпитализацию.",
      start: "webapp_hospital",
      leadText: "Заявку на госпитализацию принимает куратор Кира в Telegram-боте: она уточнит состояние, подберёт отделение и сориентирует по условиям. Это бесплатно и без обязательств.",
    },
  ];

  const TESTS = {
    gad7: {
      title: "Тест по тревоге",
      intro: "Семь вопросов о том, как вы чувствовали себя в последние две недели. Результат поможет решить, стоит ли обсудить тревогу со специалистом.",
      instruction: "Как часто вас за последние 14 дней беспокоили следующие проблемы?",
      questions: [
        "Вы нервничали, тревожились или испытывали сильный стресс",
        "Вы были неспособны успокоиться или контролировать свое волнение",
        "Вы слишком сильно волновались по различным поводам",
        "Вам было трудно расслабиться",
        "Вы были настолько суетливы, что вам было тяжело усидеть на месте",
        "Вы легко злились или раздражались",
        "Вы испытывали страх, словно должно произойти нечто ужасное"
      ],
      options: [
        { value: 0, label: "Ни разу" },
        { value: 1, label: "Несколько дней" },
        { value: 2, label: "Более недели" },
        { value: 3, label: "Почти каждый день" }
      ],
      disclaimer: "Опросник не ставит диагноз и не заменяет консультацию специалиста. Он не исключает другие тревожные состояния, панические атаки или другие причины плохого самочувствия.",
      attribution: "GAD-7 · Robert L. Spitzer, Janet B. W. Williams, Kurt Kroenke и коллеги"
    },
    asrs6: {
      title: "Тест по СДВГ",
      intro: "Шесть вопросов о внимании, организации дел и активности. Для взрослых от 18 лет. Тест помогает понять, стоит ли подробнее обсудить эти трудности со специалистом.",
      instruction: "Отметьте ответ, который лучше всего описывает ваше самочувствие и поведение за последние 6 месяцев.",
      questions: [
        "Как часто вам бывает трудно закончить работу после того как самое трудное уже сделано?",
        "Как часто вам бывает трудно навести порядок перед выполнением работы, требующей организованности?",
        "Как часто у вас возникают трудности с запоминанием времени встреч или своих обязанностей?",
        "Как часто вы избегаете или откладываете начало работы, требующей больших умственных усилий?",
        "Как часто вы беспокойно перебираете руками или ногами, когда приходится долго сидеть на одном месте?",
        "Как часто вы испытываете чрезмерную активность и непреодолимое желание что-то сделать, как если бы у вас внутри был мотор?"
      ],
      options: [
        { value: 0, label: "Никогда" },
        { value: 1, label: "Редко" },
        { value: 2, label: "Иногда" },
        { value: 3, label: "Часто" },
        { value: 4, label: "Очень часто" }
      ],
      disclaimer: "ASRS — скрининг, а не диагноз. Положительный результат не подтверждает СДВГ, а отрицательный не исключает его. Диагноз устанавливает специалист после подробной оценки.",
      attribution: "ASRS v1.1 · © New York University and President and Fellows of Harvard College"
    }
  };
  const TEST_PRODUCT = {
    course_anxiety: "video_trevoga",
    psychiatrist: "konsult_psihiatr",
    psychologist: "konsult_psiholog",
    curator: "free_consult"
  };
  function gad7Result(score) {
    if (score < 5) return { display: `GAD-7: ${score} из 21. Это результат опросника, не вероятность диагноза.`,
      title: "В ответах мало признаков тревоги",
      body: "По общей сумме ответов признаков тревоги немного. Но даже одна трудность может быть важной для вас. Если вам тяжело, обратиться за поддержкой можно при любом результате.",
      primary: { label: "Завершить", to: null }, secondary: { label: "Обсудить со специалистом", to: "free_consult" } };
    if (score < 10) return { display: `GAD-7: ${score} из 21. Это результат опросника, не вероятность диагноза.`,
      title: "Тревога даёт о себе знать",
      body: "В ответах есть проявления тревоги. Обратите внимание, мешают ли они отдыхать, заниматься делами или общаться. Если мешают или сохраняются, можно обсудить это с психологом.",
      primary: { label: "Посмотреть курс о тревоге", to: "video_trevoga" }, secondary: { label: "Консультация психолога", to: "konsult_psiholog" } };
    if (score < 15) return { display: `GAD-7: ${score} из 21. Это результат опросника, не вероятность диагноза.`,
      title: "Тревогу стоит обсудить со специалистом",
      body: "По опроснику есть основания для профессиональной оценки тревоги. Специалист поможет разобраться, что с вами происходит и какая поддержка подойдёт. Сам результат не устанавливает диагноз.",
      primary: { label: "Записаться к психиатру", to: "konsult_psihiatr" }, secondary: { label: "Помощь с выбором специалиста", to: "free_consult" } };
    return { display: `GAD-7: ${score} из 21. Это результат опросника, не вероятность диагноза.`,
      title: "Сейчас стоит обратиться за поддержкой",
      body: "В ответах много проявлений тревоги. Рекомендуем запланировать консультацию психиатра в ближайшее время. На встрече можно обсудить ваше состояние и возможную помощь. Этот балл сам по себе не означает необходимость госпитализации.",
      primary: { label: "Записаться к психиатру", to: "konsult_psihiatr" }, secondary: { label: "Помощь с выбором специалиста", to: "free_consult" } };
  }
  function asrs6Result(answers) {
    const th = [2, 2, 2, 3, 3, 3];
    const score = answers.reduce((n, v, i) => n + Number(v >= th[i]), 0);
    const display = `Ответов в отмеченных категориях: ${score} из 6. Это не степень СДВГ.`;
    if (score < 4) return { display,
      title: "Порог скрининга не достигнут",
      body: "В ваших ответах недостаточно совпадений для положительного результата этого скрининга. Но тест не исключает СДВГ. Если рассеянность, забывчивость или трудности с делами мешают вам жить, их всё равно стоит обсудить со специалистом.",
      primary: { label: "Завершить", to: null }, secondary: { label: "Обсудить трудности с психиатром", to: "konsult_psihiatr" } };
    return { display,
      title: "Стоит подробнее разобраться с вниманием",
      body: "Часть ваших ответов соответствует признакам, которые встречаются при СДВГ. Похожие трудности бывают и по другим причинам. Психиатр, работающий со СДВГ у взрослых, поможет разобраться в их истории и влиянии на жизнь.",
      primary: { label: "Записаться к психиатру", to: "konsult_psihiatr" }, secondary: { label: "Помощь с выбором специалиста", to: "free_consult" } };
  }
  const SPECIALISTS = {
    shurov: { name: "Василий Шуров", role: "психиатр-нарколог · психотерапевт", note: "основатель школы, ведёт курс «Новый старт»" },
    nizova: { name: "Татьяна Низова", role: "врач-психиатр · психотерапевт · нарколог", note: "автор и ведущая курса по СДВГ" },
    degtyareva: { name: "Ирина Дегтярева", role: "психолог · супервизор", note: "зависимое поведение, созависимость, травма" },
    pikuleva: { name: "Екатерина Пикулева", role: "практикующий психолог", note: "опора на себя, отношения, границы" },
    golovanova: { name: "Екатерина Голованова", role: "практикующий психолог", note: "убеждения и сценарии в отношениях" },
    blinova: { name: "Юлия Блинова", role: "клинический психолог", note: "мысли, чувства, самооценка, стресс" },
  };
  const TEAM = {
    video_zavisimyh: ["shurov"],
    video_sozavisimyh: ["degtyareva", "shurov"],
    video_trevoga: ["shurov"],
    video_sdvg: ["nizova"],
    kurs_zavisimyh: ["shurov", "nizova", "degtyareva"],
    konsult_psiholog: ["pikuleva", "golovanova", "blinova"],
    konsult_psiholog_family: ["pikuleva", "golovanova", "blinova", "degtyareva"],
    konsult_psihiatr: ["shurov", "nizova"],
    konsult_shurov: ["shurov"],
    vip_terapia_8: ["shurov", "nizova"], vip_terapia_4: ["shurov", "nizova"],
    vip_zavisim_8: ["shurov", "nizova", "degtyareva"], vip_zavisim_4: ["shurov", "nizova", "degtyareva"],
    vip_sozavisim_8: ["degtyareva", "pikuleva", "golovanova"], vip_sozavisim_4: ["degtyareva", "pikuleva", "golovanova"],
    vip_psiholog_8: ["pikuleva", "golovanova", "blinova"], vip_psiholog_4: ["pikuleva", "golovanova", "blinova"],
    detox_moscow: ["shurov", "nizova"], hospital_moscow: ["shurov", "nizova"],
    free_consult: ["shurov"],
  };

  const CHIPS = [
    { id: "all", label: "Все" },
    { id: "me", label: "Для себя" },
    { id: "close", label: "Для близких" },
    { id: "free", label: "Бесплатно" },
  ];
  const GROUP_TITLE = {
    free: "Бесплатно",
    video: "Видеокурсы",
    consult: "Консультации",
    vip: "VIP",
    acute: "Срочная помощь",
  };
  const SITUATIONS = [
    { id: "video_zavisimyh", line: "Зависимое поведение" },
    { id: "video_sozavisimyh", line: "Рядом зависимый близкий" },
    { id: "video_trevoga", line: "Тревога и плохой сон" },
    { id: "video_sdvg", line: "Хаос дел и внимание" },
    { id: "konsult_psihiatr", line: "Нужен разбор с врачом" },
    { id: "detox_moscow", line: "Остро, Москва и область" },
  ];

  const app = document.getElementById('app');
  const tabs = document.getElementById('tabs');
  const back = document.getElementById('back');
  const buyBar = document.getElementById('buy-bar');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const sections = [
    { name: 'courses', path: '#/', label: 'Каталог', icon: 'library' },
    { name: 'pick', path: '#/pick', label: 'Подбор', icon: 'compass' },
    { name: 'school', path: '#/school', label: 'Школа', icon: 'school' }
  ];
  const paths = {
    library: '<rect x="3.3" y="5" width="4.3" height="14.8" rx="1.1"/><path d="M10.8 5.2v14.4"/><rect x="14.5" y="4.7" width="4.4" height="15" rx="1.1" transform="rotate(-12 16.7 12.2)"/>',
    compass: '<circle cx="12" cy="12" r="8.8"/><path d="m15.9 8.1-2.5 5.3-5.3 2.5 2.5-5.3z"/>',
    school: '<path d="m2.5 9.2 9.5-5 9.5 5-9.5 4.9zM6.1 11.2v5.3c3.8 2.8 8 2.8 11.8 0v-5.3M21.5 9.5v5.7"/>',
    video: '<rect x="2.8" y="5.1" width="18.4" height="13.8" rx="3.2"/><path d="m10.4 9 4.9 3-4.9 3z" fill="currentColor" stroke="none"/>',
    arrow: '<path d="M4.6 12h14.3m-6-5.9 6 5.9-6 5.9"/>',
    external: '<path d="m6 18 12-12M7.1 6H18v10.9"/>',
    right: '<path d="m9.2 5.6 6.4 6.4-6.4 6.4"/>',
    left: '<path d="m14.8 5.6-6.4 6.4 6.4 6.4"/>',
    check: '<path d="m4.7 12.3 4.7 4.6 9.9-10"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8.5v.1"/>',
    layout: '<rect x="3.7" y="3.7" width="6.8" height="6.8" rx="1.5"/><rect x="13.5" y="3.7" width="6.8" height="6.8" rx="1.5"/><rect x="3.7" y="13.5" width="6.8" height="6.8" rx="1.5"/><rect x="13.5" y="13.5" width="6.8" height="6.8" rx="1.5"/>'
  };
  let filter = 'all';
  let currentPath = '#/';
  let lastLocation = '';
  let tg = null;

  function icon(name) {
    return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]}</svg>`;
  }
  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
  }
  function state() { return history.state?.school || {}; }
  function remember(values) {
    try { history.replaceState({ ...history.state, school: { ...state(), ...values } }, ''); } catch { /* Optional inside a local file viewer. */ }
  }
  function haptic() {
    if (!tg || (tg.isVersionAtLeast && !tg.isVersionAtLeast('6.1'))) return;
    try { tg.HapticFeedback?.selectionChanged(); } catch { /* Older host. */ }
  }
  function routeTo(c) { return `#/p/${encodeURIComponent(c.id)}`; }
  function photo(c, priority = false) {
    return `<img class="course-photo" src="${esc(c.image)}" width="1400" height="900" alt="" ${priority ? 'fetchpriority="high"' : 'decoding="async"'}>`;
  }
  function pill(text, arrow = 'arrow') {
    return `<span class="cta">${esc(text)}${icon(arrow)}</span>`;
  }
  function poster(c) {
    return `<a class="poster" href="${routeTo(c)}" data-course="${esc(c.id)}">
      ${photo(c, true)}<div class="poster-shade"></div>
      <span class="video-tag">${icon('video')}Видеокурс</span>
      <div class="poster-copy"><h2>${esc(c.card)}</h2><p class="sentence">${esc(c.forWhom)}</p>
        <div class="poster-foot"><strong>${esc(c.price)}</strong>${pill('О курсе')}</div>
      </div>
    </a>`;
  }
  function smallCard(c) {
    return `<a class="mini-card" href="${routeTo(c)}" data-course="${esc(c.id)}">
      <div class="mini-photo">${photo(c)}</div>
      <div class="mini-copy"><h2>${esc(c.card)}</h2><p class="sentence">${esc(c.forWhom)}</p>
        <div class="mini-foot"><strong>${esc(c.price)}</strong><span class="round-arrow">${icon('arrow')}</span></div>
      </div>
    </a>`;
  }
  function singleCard(c) {
    return `<a class="single-card" href="${routeTo(c)}" data-course="${esc(c.id)}">
      <div class="single-photo">${photo(c, true)}</div>
      <div class="single-copy"><span class="type">${icon('video')}Видеокурс</span><h2>${esc(c.card)}</h2>
      <p>${esc(c.audience)}</p><div class="single-foot"><strong>${esc(c.price)}</strong>${pill('О курсе')}</div></div>
    </a>`;
  }
  function chooseRow() {
    return `<a class="assist-row" href="#/pick"><span class="assist-icon">${icon('compass')}</span>
      <span class="assist-copy"><strong>С чего начать?</strong><small>Подбор по ситуации</small></span>
      <span class="assist-arrow">${icon('arrow')}</span></a>`;
  }
  function countLabel(n) {
    const n10 = n % 10;
    const n100 = n % 100;
    const word = n10 === 1 && n100 !== 11 ? 'продукт' : n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14) ? 'продукта' : 'продуктов';
    return `${n} ${word}`;
  }
  function itemCard(c, index) {
    const tone = index % 4 === 1 ? ' tone-ecru' : index % 4 === 2 ? ' tone-ink' : '';
    const lead = (index === 0 || c.chip === 'acute' || c.id === 'konsult_shurov') ? ' is-lead' : '';
    return `<a class="item${lead}${tone}" href="${routeTo(c)}">
      <div class="item-photo">${photo(c)}</div>
      <div class="item-copy"><span class="item-kicker">${esc(c.kind)}</span><h2>${esc(c.card)}</h2>
        <p class="sentence">${esc(c.forWhom)}</p><strong>${esc(c.price)}</strong></div>
    </a>`;
  }
  function matchesFilter(c) {
    if (filter === 'all') return true;
    if (filter === 'free') return !!c.free;
    return c.aud === 'all' || c.aud === filter;
  }
  function gallery() {
    const items = PRODUCTS.filter(matchesFilter);
    const group = document.getElementById('course-list');
    group.className = 'groups';
    group.innerHTML = ['free', 'video', 'consult', 'vip', 'acute'].map(id => {
      const list = items.filter(c => c.chip === id);
      if (!list.length) return '';
      return `<section class="group"><h2 class="group-title">${esc(GROUP_TITLE[id])}</h2><div class="group-list">${list.map((c, i) => itemCard(c, i)).join('')}</div></section>`;
    }).join('');
    document.getElementById('result-count').textContent = countLabel(items.length);
  }
  function catalog() {
    app.innerHTML = `<section class="catalog" aria-labelledby="catalog-title">
      <h1 class="page-title" id="catalog-title">Каталог</h1>
      <div class="catalog-tools"><div class="filters" role="group" aria-label="Раздел каталога">${CHIPS.map(chip =>
        `<button type="button" class="chip" data-f="${esc(chip.id)}" aria-pressed="${chip.id === filter}" aria-controls="course-list">${esc(chip.label)}</button>`
      ).join('')}</div><span class="result-count" id="result-count" role="status" aria-live="polite"></span></div>
      <div id="course-list"></div>
    </section>${chooseRow()}`;
    gallery();
  }
  function setFilter(button) {
    if (filter === button.dataset.f) return;
    filter = button.dataset.f;
    app.querySelectorAll('.chip').forEach(chip => chip.setAttribute('aria-pressed', String(chip === button)));
    gallery();
    const bar = button.parentElement;
    if (bar.scrollWidth > bar.clientWidth) {
      bar.scrollLeft += button.getBoundingClientRect().left - bar.getBoundingClientRect().left - (bar.clientWidth - button.offsetWidth) / 2;
    }
    remember({ filter });
    haptic();
  }
  function pick() {
    const cards = SITUATIONS.map(item => {
      const c = PRODUCTS.find(product => product.id === item.id);
      return `<a class="pick-card" href="${routeTo(c)}">
        <div class="pick-photo">${photo(c)}</div>
        <div class="pick-copy"><h2>${esc(item.line)}</h2><p>${esc(c.card)}</p></div>
        <span class="pick-arrow">${icon('right')}</span>
      </a>`;
    }).join('');
    app.innerHTML = `<section class="subpage pick-page">
      <p class="eyebrow">подбор</p>
      <h1 class="page-title">По ситуации</h1>
      <p class="page-lead">Шесть частых запросов. Остальное лежит в каталоге.</p>
      <div class="pick-grid">${cards}</div>
    </section>`;
  }
  let testAnswers = {};
  let currentTestId = '';
  function testResultFor(testId, answers) {
    const vals = testAnswersOrder(testId).map(i => answers[i]);
    if (vals.some(v => v === undefined || v === null)) return null;
    if (testId === 'gad7') return gad7Result(vals.reduce((a, b) => a + b, 0));
    return asrs6Result(vals);
  }
  function testAnswersOrder(testId) {
    return TESTS[testId].questions.map((_, i) => i);
  }
  function testPage(testId) {
    const t = TESTS[testId];
    if (!t) { navigate('#/', true); return; }
    const answered = testAnswersOrder(testId).filter(i => testAnswers[i] !== undefined && testAnswers[i] !== null);
    const result = testResultFor(testId, testAnswers);
    if (!result) {
      app.innerHTML = `<section class="subpage test-page">
        <p class="eyebrow">тест</p>
        <h1 class="page-title">${esc(t.title)}</h1>
        <p class="page-lead">${esc(t.intro)}</p>
        <p class="test-instruction">${esc(t.instruction)}</p>
        <form id="test-form" novalidate>
          ${t.questions.map((q, qi) => `<fieldset class="test-q">
            <legend><span class="test-q-num">${qi + 1}</span> ${esc(q)}</legend>
            <div class="test-opts">${t.options.map(o => `<button type="button" class="test-opt" data-q="${qi}" data-v="${o.value}" aria-pressed="${testAnswers[qi] === o.value}">${esc(o.label)}</button>`).join('')}</div>
          </fieldset>`).join('')}
          <div class="test-actions">
            <span class="result-count" id="test-count">${answered.length} из ${t.questions.length}</span>
            <button class="pay-action cta" type="submit" ${answered.length < t.questions.length ? 'disabled' : ''}>Показать результат</button>
          </div>
        </form>
        <p class="test-note">Тест не ставит диагноз. Если прямо сейчас есть угроза жизни — звоните <a href="tel:112">112</a>.</p>
      </section>`;
      const form = document.getElementById('test-form');
      form.addEventListener('click', (e) => {
        const btn = e.target.closest('.test-opt');
        if (!btn) return;
        const qi = Number(btn.dataset.q), v = Number(btn.dataset.v);
        testAnswers[qi] = testAnswers[qi] === v ? null : v;
        form.querySelectorAll(`.test-opt[data-q="${qi}"]`).forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.v) === testAnswers[qi])));
        const n = testAnswersOrder(testId).filter(i => testAnswers[i] !== undefined && testAnswers[i] !== null).length;
        const cnt = document.getElementById('test-count');
        if (cnt) cnt.textContent = `${n} из ${TESTS[testId].questions.length}`;
        const submit = form.querySelector('button[type="submit"]');
        if (submit) submit.disabled = n < TESTS[testId].questions.length;
        haptic();
      });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const r = testResultFor(testId, testAnswers);
        if (r) { haptic(); lastLocation = ''; render(); }
      });
      return;
    }
    const act = (a) => {
      if (!a || !a.to) return '';
      const c = PRODUCTS.find(p => p.id === a.to);
      if (!c) return '';
      return `<a class="${a === result.primary ? 'pay-action cta' : 'test-alt'}" href="${routeTo(c)}">${esc(a.label)}</a>`;
    };
    app.innerHTML = `<section class="subpage test-page">
      <p class="eyebrow">результат</p>
      <h1 class="page-title">${esc(result.title)}</h1>
      <p class="test-display">${esc(result.display)}</p>
      <p class="page-lead">${esc(result.body)}</p>
      <div class="test-actions-col">${act(result.primary)}${act(result.secondary)}</div>
      ${result.primary && !result.primary.to ? '<p class="test-done">Спасибо, что прошли тест.</p>' : ''}
      <p class="test-note">${esc(t.disclaimer)}</p>
      <p class="test-attr">${esc(t.attribution)}</p>
    </section>`;
  }
  function school() {
    app.innerHTML = `<article class="subpage school-page">
      <p class="eyebrow">о нас</p>
      <h1 class="page-title">Школа</h1>
      <div class="about-panel"><div class="about-logo"><img src="img/logo.png" width="209" height="169" alt="Школа Шурова"></div>
        <div class="about-copy"><h2>Онлайн-школа доктора Шурова</h2>
          <p>Онлайн-школа доктора Шурова помогает людям с зависимым поведением, их близким и всем, кто устал жить в тревоге и хаосе. Здесь работают врачи и психологи.</p></div>
      </div>
      <div class="school-actions"><a class="assist-row" href="#/"><span class="assist-icon">${icon('library')}</span><span class="assist-copy"><strong>Каталог</strong><small>Все продукты школы</small></span><span class="assist-arrow">${icon('arrow')}</span></a>
        ${chooseRow()}</div>
      <div class="school-note">${icon('info')}<p>Видеокурсы не являются медицинской услугой и не заменяют лечение. Если есть угроза жизни, звоните <a href="tel:112">112</a>.</p></div>
    </article>`;
  }
  function openHref(c) { return c.url || 'https://t.me/Shurov_ai_bot'; }
  function openLabel(c) {
    if (c.test) return 'Пройти тест';
    if (!c.url && !c.widget) return 'Оставить заявку';
    if (c.free) return 'Открыть';
    if (!c.widget) return 'Подробнее';
    return 'Оплатить';
  }
  function pay(c, mobile) {
    if (c.test) return `<a class="pay-action cta" href="#/test/${esc(c.test)}">${esc(openLabel(c))}</a>`;
    if (c.widget) return `<a class="pay-action cta" href="#pay" data-payopen>${esc(openLabel(c))}</a>`;
    if (!c.url) return `<a class="pay-action cta" href="#lead" data-leadopen>${esc(openLabel(c))}</a>`;
    return `<a class="pay-action cta" ${mobile ? '' : 'id="payBtn"'} data-external href="${esc(openHref(c))}" target="_blank" rel="noopener noreferrer">${esc(openLabel(c))} ${icon('external')}</a>`;
  }
  function teamHtml(c) {
    const team = (TEAM[c.id] || []).map((k) => SPECIALISTS[k]).filter(Boolean);
    if (!team.length) return "";
    return `<section class="ps-section ps-team"><h2>Специалисты</h2><ul class="ps-list ps-people">${team.map((s) => {
      const key = Object.keys(SPECIALISTS).find((k) => SPECIALISTS[k] === s);
      return `<li class="ps-person"><img src="img/team-${key}.webp" alt="${esc(s.name)}" width="56" height="56" loading="lazy" decoding="async">
        <div><strong>${esc(s.name)}</strong><p class="ps-note">${esc(s.role)}</p><p class="ps-bio">${esc(s.note)}</p></div></li>`;
    }).join("")}</ul></section>`;
  }
  const sheet = document.getElementById('sheet-pay');
  const gcMount = document.getElementById('gc-mount');
  const payTitle = document.getElementById('pay-title');
  let payKey = '';
  function closePay() {
    if (!sheet) return;
    sheet.classList.remove('on');
    sheet.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('sheet-lock');
  }
  function mountWidget(c) {
    if (!gcMount) return;
    if (payKey === c.id && gcMount.querySelector('iframe')) return;
    gcMount.replaceChildren();
    payKey = c.id;
    const sc = document.createElement('script');
    if (c.wid) sc.id = c.wid;
    sc.src = 'https://tvoi-shag.online/pl/lite/widget/script?id=' + c.widget;
    sc.onload = () => {
      const f = window['startWidget' + c.wid];
      if (typeof f === 'function') f();
      else document.dispatchEvent(new Event('StartWidget' + c.wid));
    };
    gcMount.appendChild(sc);
  }
  function openPay(c) {
    if (!sheet) return;
    if (payTitle) payTitle.textContent = c.card || c.title || 'Оплата';
    sheet.classList.add('on');
    sheet.setAttribute('aria-hidden', 'false');
    document.body.classList.add('sheet-lock');
    mountWidget(c);
  }
  if (sheet) {
    sheet.addEventListener('click', (e) => { if (e.target === sheet) closePay(); });
    sheet.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closePay));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePay(); });
  }
  const leadSheet = document.getElementById('sheet-lead');
  const leadTitle = document.getElementById('lead-title');
  const leadText = document.getElementById('lead-text');
  const leadCta = document.getElementById('lead-cta');
  function closeLead() {
    if (!leadSheet) return;
    leadSheet.classList.remove('on');
    leadSheet.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('sheet-lock');
  }
  function openLead(c) {
    if (!leadSheet) return;
    if (leadTitle) leadTitle.textContent = c.card || c.title || 'Заявка';
    if (leadText) leadText.textContent = c.leadText || 'Заявку примет куратор в Telegram-боте — напишите ей, она подберёт формат и время.';
    if (leadCta) leadCta.href = 'https://t.me/Shurov_ai_bot?start=' + (c.start || c.id);
    leadSheet.classList.add('on');
    leadSheet.setAttribute('aria-hidden', 'false');
    document.body.classList.add('sheet-lock');
  }
  if (leadSheet) {
    leadSheet.addEventListener('click', (e) => { if (e.target === leadSheet) closeLead(); });
    leadSheet.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeLead));
    if (leadCta) leadCta.addEventListener('click', (e) => {
      const tg = window.Telegram && window.Telegram.WebApp;
      if (tg && tg.openTelegramLink) { e.preventDefault(); tg.openTelegramLink(leadCta.href); }
    });
  }
  function detail(c) {
    const backLabel = state().from === '#/pick' ? 'К подбору' : 'К каталогу';
    back.innerHTML = icon('left');
    back.setAttribute('aria-label', backLabel);
    back.href = state().from || '#/';
    const price = `<div class="price-unit"><small>Стоимость</small><strong>${esc(c.price)}</strong></div>`;
    const site = c.url && !c.widget ? `<a class="ps-details" id="siteBtn" data-external href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">Подробнее о продукте <span aria-hidden="true">↗</span></a>` : '';
    app.innerHTML = `<article class="detail">
      <a class="back-inline" href="${esc(state().from || '#/')}" data-back>${icon('left')}${backLabel}</a>
      <div class="ps-cover-wrap">${photo(c, true)}</div>
      <div class="ps-copy">
        <header class="ps-intro">
          <p class="ps-kind">${esc(c.kind)}</p>
          <h1 class="ps-title">${esc(c.title)}</h1>
          <p class="ps-description">${esc(c.audience)}</p>
          <p class="ps-facts">${esc(c.note)}</p>
          <div class="desktop-buy ps-desktop-buy">${price}${pay(c, false)}</div>
        </header>
        <section class="ps-section"><h2>Что входит</h2><ul class="ps-list">${c.bullets.map(point =>
          `<li class="ps-include"><strong>${esc(point)}</strong></li>`
        ).join('')}</ul></section>
        ${teamHtml(c)}
      </div>
    </article>`;
    buyBar.innerHTML = `<div class="buy-inner">${price}${pay(c, true)}</div>`;
    if (c.widget) {
      document.querySelectorAll('[data-payopen]').forEach(a => a.addEventListener('click', (e) => {
        e.preventDefault();
        openPay(c);
      }));
    }
    document.querySelectorAll('[data-leadopen]').forEach(a => a.addEventListener('click', (e) => {
      e.preventDefault();
      openLead(c);
    }));
  }
  function navigate(path, replace = false) {
    if (path === currentPath) { window.scrollTo(0, 0); return; }
    remember({ y: window.scrollY, filter });
    try {
      if (replace) history.replaceState({ school: {} }, '', path);
      else history.pushState({ school: { from: currentPath } }, '', path);
      render();
    } catch { location.hash = path; }
  }
  function goBack() {
    if (state().from) history.back();
    else navigate('#/', true);
  }
  function syncChrome() {
    const shade = '#DCE7D4';
    document.documentElement.dataset.appearance = 'light';
    if (!tg) return;
    if (!tg.isVersionAtLeast || tg.isVersionAtLeast('6.1')) {
      try { tg.setBackgroundColor?.(shade); } catch { /* Old client. */ }
      try { tg.setHeaderColor?.(tg.isVersionAtLeast && !tg.isVersionAtLeast('6.9') ? 'bg_color' : shade); } catch { /* Old client. */ }
      try {
        if (currentPath.startsWith('#/p/')) tg.BackButton?.show();
        else tg.BackButton?.hide();
      } catch { /* Old client. */ }
    }
    if (tg.isVersionAtLeast?.('7.10')) {
      try { tg.setBottomBarColor?.(shade); } catch { /* Old client. */ }
    }
  }
  function syncInsets() {
    for (const edge of ['top', 'bottom', 'left', 'right']) {
      const safe = Math.max(0, Number(tg?.safeAreaInset?.[edge]) || 0);
      const content = Math.max(0, Number(tg?.contentSafeAreaInset?.[edge]) || 0);
      document.documentElement.style.setProperty(`--host-${edge}`, `${safe + content}px`);
    }
  }
  function attachTelegram() {
    const api = window.Telegram?.WebApp;
    if (!api || api === tg) return;
    tg = api;
    syncChrome();
    syncInsets();
    tg.onEvent?.('safeAreaChanged', syncInsets);
    tg.onEvent?.('contentSafeAreaChanged', syncInsets);
    tg.onEvent?.('themeChanged', syncChrome);
    tg.onEvent?.('backButtonClicked', goBack);
    try { tg.ready?.(); tg.expand?.(); } catch { /* The same catalog works outside Telegram. */ }
  }
  function render() {
    if (lastLocation === location.href) return;
    const first = !lastLocation;
    lastLocation = location.href;
    const hash = location.hash;
    const testId = /^#\/test\/([\w-]+)/.exec(hash)?.[1];
    const id = /^#\/p\/([\w-]+)/.exec(hash)?.[1];
    const c = PRODUCTS.find(item => item.id === id);
    if (testId && testId !== currentTestId) { testAnswers = {}; currentTestId = testId; }
    if (hash.startsWith('#/p/') && !c) {
      try { history.replaceState(history.state, '', '#/'); } catch { /* Show the catalog anyway. */ }
      lastLocation = location.href;
    }
    const section = sections.find(item => item.path === hash) || sections[0];
    currentPath = c ? routeTo(c) : section.path;
    if (currentPath === '#/' && CHIPS.some(chip => chip.id === state().filter)) filter = state().filter;
    buyBar.innerHTML = '';
    back.hidden = !c;
    document.body.dataset.view = c ? 'detail' : section.name;
    document.getElementById('bar-title').textContent = c ? c.card : section.label;
    document.title = `${c?.card || section.label} · школа доктора Шурова`;
    if (c) detail(c);
    else if (testId && TESTS[testId]) { document.body.dataset.view = 'detail'; back.hidden = false; testPage(testId); }
    else if (section.name === 'pick') pick();
    else if (section.name === 'school') school();
    else catalog();
    const selected = c ? (state().from === '#/pick' ? 1 : 0) : sections.indexOf(section);
    tabs.style.setProperty('--tab-index', String(selected));
    tabs.querySelectorAll('a').forEach((a, i) => {
      if (i === selected) a.setAttribute('aria-current', c ? 'location' : 'page');
      else a.removeAttribute('aria-current');
    });
    syncChrome();
    if (!first) app.focus({ preventScroll: true });
    window.scrollTo(0, state().y || 0);
  }

  tabs.innerHTML = `<span class="tab-indicator" aria-hidden="true"></span>${sections.map(item =>
    `<a data-tab="${item.name}" href="${item.path}">${icon(item.icon)}<span>${item.label}</span></a>`
  ).join('')}`;
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target.closest('button,a');
    if (!target) return;
    if (target.matches('.skip')) {
      event.preventDefault();
      app.focus();
      return;
    }
    if (target.hasAttribute('data-f')) return setFilter(target);
    if (target.hasAttribute('data-back')) {
      event.preventDefault();
      haptic();
      return goBack();
    }
    if (target.hasAttribute('data-external')) {
      haptic();
      if (tg?.openLink) {
        try {
          tg.openLink(target.href, { try_instant_view: false });
          event.preventDefault();
        } catch { /* Use the real link if the host cannot open it. */ }
      }
      return;
    }
    const href = target.getAttribute('href');
    if (!href?.startsWith('#/')) return;
    event.preventDefault();
    haptic();
    navigate(href);
  });
  app.addEventListener('keydown', event => {
    if (!event.target.matches('.chip') || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const chips = [...app.querySelectorAll('.chip')];
    const adjacent = chips.indexOf(event.target) + (event.key === 'ArrowRight' ? 1 : -1);
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? chips.length - 1 : (adjacent + chips.length) % chips.length;
    chips[index].focus({ preventScroll: true });
    setFilter(chips[index]);
  });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('scroll', () => {
    document.body.classList.toggle('is-scrolled', window.scrollY > 28);
  }, { passive: true });
  window.addEventListener('popstate', render);
  window.addEventListener('hashchange', render);
  window.addEventListener('pagehide', () => remember({ y: window.scrollY }));
  window.addEventListener('school:telegram-ready', attachTelegram);
  if (prefersDark.addEventListener) prefersDark.addEventListener('change', syncChrome);
  else prefersDark.addListener(syncChrome);
  render();
  attachTelegram();
})();
