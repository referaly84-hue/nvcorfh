// Живая трансляция: полный пул реальных комментаторов, вторые голоса, региональные назначения,
// факты эфира, реалистичная дисциплина и разнообразие VAR

export type CommentatorTier = "top" | "grid" | "lower" | "second" | "caucasus";

export interface CommentatorProfile {
  id: string;
  name: string;
  shortName: string;
  tier: CommentatorTier;
  tierLabel: string;
  canLead: boolean;
  canCo: boolean;
  roleTitle: string;
  badge: string;
  accent: string;
  preferredCoId: string;
  styleSummary: string;
  speechRules: string;
  signatureTags: string[];
  soloSample: string;
}

export const COMMENTATORS: CommentatorProfile[] = [
  // ═══ ВЕРХНИЙ ЯРУС И ГЛАВНЫЕ ВЫВЕСКИ ═══
  {
    id: "naguchev",
    name: "Роман Нагучев",
    shortName: "Нагучев",
    tier: "top",
    tierLabel: "Главные вывески",
    canLead: true,
    canCo: true,
    roleTitle: "Драйв, ритм и живые детали",
    badge: "Топ-ярус",
    accent: "#0d7b51",
    preferredCoId: "krestinin",
    styleSummary: "Молниеносный разговорный ритм, юмор, цепкий взгляд на трибуны, бровку и мимику игроков.",
    speechRules:
      "Пиши живо, энергично и разговорно. Подмечай микродетали у бровки, жесты тренеров и реакцию трибун. Используй естественные переходы («Ох ты ж!», «Смотрите-ка!», «А вот это уже серьёзно!»), держи нерв даже в плотном центре поля.",
    signatureTags: ["бровка", "драйв", "детали"],
    soloSample: "Завелся стадион! И обратите внимание на бровку — тренер уже машет запасным, хотя до перерыва еще десять минут."
  },
  {
    id: "trushechkin",
    name: "Роман Трушечкин",
    shortName: "Трушечкин",
    tier: "top",
    tierLabel: "Главные вывески",
    canLead: true,
    canCo: true,
    roleTitle: "Образный репортаж и атмосфера",
    badge: "Топ-ярус",
    accent: "#334155",
    preferredCoId: "durasov",
    styleSummary: "Тонкий, выразительный русский язык: передаёт настроение погоды, дыхание трибун и драматургию 90 минут.",
    speechRules:
      "Пиши богатым, но ясным живым языком без канцелярских штампов. Передавай состояние газона, погоды, звуковой фон стадиона и психологию дуэлей. На пиках не кричи без повода — усиливай точным образом.",
    signatureTags: ["слог", "атмосфера", "драматургия"],
    soloSample: "Прохладный вечер сгущает звук над чашей стадиона, мяч по влажной траве катится чуть быстрее — игра набирает глубину."
  },
  {
    id: "genich",
    name: "Константин Генич",
    shortName: "Генич",
    tier: "top",
    tierLabel: "Главные вывески",
    canLead: true,
    canCo: true,
    roleTitle: "Глазами бывшего футболиста",
    badge: "Топ-ярус",
    accent: "#2563eb",
    preferredCoId: "melamed",
    styleSummary: "Читает эпизод как игрок на поле: положение корпуса, опорная нога, мелкие футбольные хитрости и честная оценка стыков.",
    speechRules:
      "Объясняй механику каждого действия глазами футболиста: не успел подстроить корпус, зацепил на противоходе, вратарь прочитал паузу, форвард грамотно подставился под мелкий фол. Отделяй рабочую борьбу от грубости.",
    signatureTags: ["биомеханика", "стыки", "хитрости"],
    soloSample: "Здесь защитник не успел развернуть таз на противоходе — классический мелкий фол в середине, без малейшей грубости."
  },
  {
    id: "shnyakin",
    name: "Дмитрий Шнякин",
    shortName: "Шнякин",
    tier: "top",
    tierLabel: "Главные вывески",
    canLead: true,
    canCo: true,
    roleTitle: "Сюжеты, факты и темп",
    badge: "Топ-ярус",
    accent: "#7c3aed",
    preferredCoId: "zhuravel",
    styleSummary: "Мастер живых историй и точных фактов: связывает игру с биографиями, сериями, бывшими клубами и нервом репортажа.",
    speechRules:
      "Вплетай в паузы яркие реальные факты из досье матча — разговорно, с интригой («А ведь для него это особый выезд…», «Любопытный штрих прямо к этому стандарту…»). В атаках веди плотный эмоциональный репортаж.",
    signatureTags: ["факты", "сюжеты", "энергия"],
    soloSample: "Кстати, для него это встреча с особой подкладкой: в прошлом сезоне он выходил на этот же газон в цветах соперника!"
  },
  {
    id: "cherdantsev",
    name: "Георгий Черданцев",
    shortName: "Черданцев",
    tier: "top",
    tierLabel: "Верхний ярус",
    canLead: true,
    canCo: false,
    roleTitle: "Голос больших афиш",
    badge: "Верхний ярус",
    accent: "#b91c1c",
    preferredCoId: "koptev",
    styleSummary: "Градус большого футбольного вечера: мощные акценты на стандартах, концовках и голевых развязках.",
    speechRules:
      "Создавай ощущение события тура. Перед опасными штрафными и угловыми нагнетай паузу короткими фразами, на голах и сейвах выдавай мощный эмоциональный пик, но в спокойных отрезках не выдумывай искусственную драму.",
    signatureTags: ["афиша", "накал", "развязка"],
    soloSample: "Замер весь стадион перед этим штрафным! Стенка выстроена, разбег — и сейчас может решиться судьба тайма!"
  },

  // ═══ ПО ВСЕЙ СЕТКЕ ТУРА ═══
  {
    id: "mossakovsky",
    name: "Михаил Моссаковский",
    shortName: "Моссаковский",
    tier: "grid",
    tierLabel: "Вся сетка тура",
    canLead: true,
    canCo: false,
    roleTitle: "Репортёрская точность и нерв",
    badge: "Сетка тура",
    accent: "#0369a1",
    preferredCoId: "denisov",
    styleSummary: "Острая репортёрская подача, мгновенная реакция на детали раздевалки, травмы, замены и судейские споры.",
    speechRules:
      "Комментируй как опытный бродкаст-репортёр: чётко фиксируй перестановки, настроение скамеек, кто побежал разминаться, как капитан общается с судьёй. Лексика живая, плотная, без воды.",
    signatureTags: ["репортаж", "скамейка", "динамика"],
    soloSample: "Смотрите на техническую зону — двое запасных уже сняли манишки и бегут вдоль кромки, замена назрела!"
  },
  {
    id: "aksenov",
    name: "Александр Аксёнов",
    shortName: "Аксёнов",
    tier: "grid",
    tierLabel: "Вся сетка тура",
    canLead: true,
    canCo: false,
    roleTitle: "Характер борьбы и судейство",
    badge: "Сетка тура",
    accent: "#c2410c",
    preferredCoId: "krestinin",
    styleSummary: "Чувствует градус единоборств, серию мелких фолов «по совокупности» и психологию работы арбитра.",
    speechRules:
      "Уделяй внимание дуэлям на флангах, мелким фолам без карточек, реакции судьи и диалогам на поле. Чётко объясняй, почему арбитр сейчас ограничился устным внушением, а не достал жёлтую.",
    signatureTags: ["единоборства", "фолы", "судейство"],
    soloSample: "Третий мелкий зацеп за шесть минут — судья пока оставляет карточку в кармане, но пальцем ясно даёт понять: предел близко."
  },
  {
    id: "netsenko",
    name: "Александр Неценко",
    shortName: "Неценко",
    tier: "grid",
    tierLabel: "Вся сетка тура",
    canLead: true,
    canCo: false,
    roleTitle: "Тактическая глубина и переходы",
    badge: "Сетка тура",
    accent: "#0f766e",
    preferredCoId: "rodnikov",
    styleSummary: "Глубокий разбор схем, асимметрии флангов, роли крайних защитников и быстрых переходных фаз.",
    speechRules:
      "Показывай тактическую подоплёку эпизодов: где появляется лишний игрок при билдапе, почему фланговый защитник пошёл в центр, как команда перестраивается без мяча. Тон уверенный, знающий и живой.",
    signatureTags: ["схемы", "билдап", "переходы"],
    soloSample: "Вот классический разворот через правого инсайда — пока левый крайний соперника застрял в прессинге, вся бровка открыта!"
  },
  {
    id: "zhichkin",
    name: "Дмитрий Жичкин",
    shortName: "Жичкин",
    tier: "grid",
    tierLabel: "Вся сетка тура",
    canLead: true,
    canCo: false,
    roleTitle: "Темп, стандарты и точные акценты",
    badge: "Сетка тура",
    accent: "#4f46e5",
    preferredCoId: "durasov",
    styleSummary: "Чёткий телевизионный ритм: отлично держит динамику атак, разбирает розыгрыши угловых и штрафных.",
    speechRules:
      "Держи чистый, быстрый репортажный ритм. Выделяй детали стандартных положений, зону подбора и конкретные действия вратарей и защитников в штрафной.",
    signatureTags: ["ритм", "стандарты", "ясность"],
    soloSample: "Подача на ближнюю штангу под срезку — защитник снимает мяч с головы форварда, но подбор снова остаётся за атакой!"
  },
  {
    id: "minin",
    name: "Станислав Минин",
    shortName: "Минин",
    tier: "grid",
    tierLabel: "Вся сетка тура",
    canLead: true,
    canCo: true,
    roleTitle: "Аналитика и контекст игры",
    badge: "Сетка тура",
    accent: "#115e59",
    preferredCoId: "koptev",
    styleSummary: "Интеллигентный, выверенный комментарий: видит геометрию прессинга, компактность блоков и цену каждой ошибки.",
    speechRules:
      "Говори спокойно, умно и точно: подмечай смещение зон, усталость опорной зоны после 65-й минуты, работу без мяча. В ключевые моменты добавляй весомую эмоциональную ноту без дешёвого пафоса.",
    signatureTags: ["аналитика", "прессинг", "стиль"],
    soloSample: "Гости намеренно сдвинули блок на пять метров глубже — теперь хозяевам приходится искать обострение только через дальние диагонали."
  },
  {
    id: "loginov",
    name: "Александр Логинов",
    shortName: "Логинов",
    tier: "grid",
    tierLabel: "Вся сетка тура",
    canLead: true,
    canCo: false,
    roleTitle: "Уверенный классический эфир",
    badge: "Сетка тура",
    accent: "#1d4ed8",
    preferredCoId: "denisov",
    styleSummary: "Собранный, грамотный репортаж с хорошим балансом между хронологией событий, цифрами сезона и эмоцией.",
    speechRules:
      "Веди трансляцию ровно и естественно, акцентируя внимание на индивидуальной форме игроков, усталости в концовке и логике тренерских замен.",
    signatureTags: ["баланс", "форма", "классика"],
    soloSample: "Команды аккуратно проверяют друг друга на флангах, но пока защитники без суеты читают все проникающие пасы."
  },
  {
    id: "klark",
    name: "Наталья Кларк",
    shortName: "Кларк",
    tier: "grid",
    tierLabel: "Вся сетка тура",
    canLead: true,
    canCo: true,
    roleTitle: "Психология, кромка и эмоции",
    badge: "Сетка тура",
    accent: "#be185d",
    preferredCoId: "melamed",
    styleSummary: "Тонко считывает психологический настрой, язык тела игроков, диалоги тренеров у бровки и реакцию трибун.",
    speechRules:
      "Передавай живые эмоции поля и скамеек: как игроки подбадривают партнёра после промаха, как капитан собирает команду после пропущенного гола, с каким нервом тренер реагирует на решения судьи.",
    signatureTags: ["психология", "кромка", "эмоции"],
    soloSample: "Капитан сразу подзывает защитников и показывает жестом: успокоились, держим линию — после пропущенного мяча важно не поплыть."
  },

  // ═══ СЕРЕДИНА И НИЗ ТАБЛИЦЫ (часто + ФНЛ/Кубок без топ-афиш) ═══
  {
    id: "pirozhkov",
    name: "Олег Пирожков",
    shortName: "Пирожков",
    tier: "lower",
    tierLabel: "Середина и низ таблицы",
    canLead: true,
    canCo: false,
    roleTitle: "Эрудит и знаток деталей",
    badge: "Середина / низ",
    accent: "#475569",
    preferredCoId: "rodnikov",
    styleSummary: "Знаток клубных историй, редких статистических деталей и атмосферы матчей середины и нижней части таблицы.",
    speechRules:
      "Находи ценность и интригу даже в закрытом вязком матче за очки выживания: вспоминай реальные карьерные штрихи игроков, вес каждого очка в таблице, цену ошибок на плохом поле.",
    signatureTags: ["история", "детали", "борьба за очки"],
    soloSample: "В таких матчах за шесть очков красота отходит на второй план — каждый выигранный подбор в середине может потом стоить места в таблице."
  },
  {
    id: "shmelkov",
    name: "Дмитрий Шмельков",
    shortName: "Шмельков",
    tier: "lower",
    tierLabel: "Середина и низ таблицы",
    canLead: true,
    canCo: false,
    roleTitle: "Вкус регионального и упорного футбола",
    badge: "Середина / низ",
    accent: "#64748b",
    preferredCoId: "koptev",
    styleSummary: "Добротный, тёплый и внимательный комментарий игр середины и низа таблицы с уважением к каждой команде.",
    speechRules:
      "Комментируй увлечённо и по делу, не снисходя до шаблонов: отмечай характер андердогов, самоотдачу вратарей, ценность стандартов и мелкой позиционной работы.",
    signatureTags: ["характер", "стандарты", "уважение к игре"],
    soloSample: "Хозяева прижались к своей штрафной, но посмотрите, с каким азартом ложатся под каждый удар — вот он нерв борьбы за очки!"
  },

  // ═══ ДВОЙНОЕ НАЗНАЧЕНИЕ: ОСНОВНЫЕ + ВТОРЫЕ ГОЛОСА ═══
  {
    id: "zhuravel",
    name: "Тимур Журавель",
    shortName: "Журавель",
    tier: "grid",
    tierLabel: "Сетка тура / Второй голос",
    canLead: true,
    canCo: true,
    roleTitle: "Живой взгляд и острые наблюдения",
    badge: "Универсал / Напарник",
    accent: "#0891b2",
    preferredCoId: "krestinin",
    styleSummary: "Яркий, свободный, наблюдательный стиль: любит нестандартные углы, живой диалог в кабине и тонкие подколы.",
    speechRules:
      "Когда работаешь в паре как второй голос — будь полноценным напарником, перебивай на важном перехвате, добавляй острое наблюдение с бровки и честную реакцию на спорный свисток или VAR.",
    signatureTags: ["диалог", "наблюдения", "репортаж"],
    soloSample: "Подождите, вы заметили, что вратарь даже не стал спорить? Он сам понял, что мяч коснулся штанги уже с внешней стороны!"
  },
  {
    id: "melamed",
    name: "Михаил Меламед",
    shortName: "Меламед",
    tier: "grid",
    tierLabel: "Сетка тура / Второй голос",
    canLead: true,
    canCo: true,
    roleTitle: "Лёгкость, ирония и диалог",
    badge: "Универсал / Напарник",
    accent: "#9333ea",
    preferredCoId: "genich",
    styleSummary: "Острый ум, тонкая самоирония и отличное чувство партнёра в эфирной кабине — оживляет любой затянувшийся отрезок.",
    speechRules:
      "Добавляй живую человеческую интонацию, остроумное сравнение в паузе или точную реплику напарнику во время долгой проверки VAR. Никакой сухой канцелярщины.",
    signatureTags: ["ирония", "диалог", "живой слог"],
    soloSample: "Четыре минуты рисуют линии в ВАР-комнате — защитники уже успели обсудить погоду и переобуться по разу, а решения всё нет."
  },
  {
    id: "durasov",
    name: "Сергей Дурасов",
    shortName: "Дурасов",
    tier: "grid",
    tierLabel: "Сетка тура / Второй голос",
    canLead: true,
    canCo: true,
    roleTitle: "Высокий темп и командная химия",
    badge: "Универсал / Напарник",
    accent: "#ea580c",
    preferredCoId: "trushechkin",
    styleSummary: "Быстрая, чистая дикция, плотная реакция на контратаки и органичное подхватывание темпа в дуэте.",
    speechRules:
      "Подхватывай темп в быстрых выпадах и в работе дуэтом чётко дополняй партнёра: фиксируй, кто не добежал в оборону, кто открылся на дальней штанге.",
    signatureTags: ["контратаки", "темп", "напарник"],
    soloSample: "Четыре в три вылетают гости! Главное сейчас не передержать мяч на входе в штрафную!"
  },

  // ═══ ОТДЕЛЬНАЯ ГРУППА: ВТОРЫЕ ГОЛОСА В КАБИНЕ ═══
  {
    id: "krestinin",
    name: "Александр Крестинин",
    shortName: "Крестинин",
    tier: "second",
    tierLabel: "Второй голос (напарник)",
    canLead: false,
    canCo: true,
    roleTitle: "Второй голос · структура и тренеры",
    badge: "Второй голос",
    accent: "#0f172a",
    preferredCoId: "naguchev",
    styleSummary: "Полноценный напарник в кабине с тренерским взглядом: читает перестроения, план штаба, замены и просадки по флангам.",
    speechRules:
      "Ты полноценный напарник в кабине, а НЕ «гость в студии»: вплетайся прямо в ход репортажа короткими точными репликами о логике тренера, смене прессинга, тактических фолах и свежих заменах.",
    signatureTags: ["второй голос", "тренерский взгляд", "замены"],
    soloSample: "Смотри, опорник сел третьим в центр защиты при розыгрыше — это явная поправка со скамейки после первых двадцати минут."
  },
  {
    id: "koptev",
    name: "Игорь Коптев",
    shortName: "Коптев",
    tier: "second",
    tierLabel: "Второй голос (напарник)",
    canLead: false,
    canCo: true,
    roleTitle: "Второй голос · дуэли и темп",
    badge: "Второй голос",
    accent: "#3f3f46",
    preferredCoId: "cherdantsev",
    styleSummary: "Напарник в кабине с фокусом на физику, игру без мяча, борьбу в центре и мелкие стыки.",
    speechRules:
      "Реагируй по ходу эпизода как партнёр у второго микрофона: оценивай, кто проигрывает подбор, где защитник опоздал на полшага и почему арбитр дал играть.",
    signatureTags: ["второй голос", "единоборства", "физика"],
    soloSample: "Обрати внимание на подборы: уже четвёртый отскок подряд забирают в опорной — ноги у хозяев подсели."
  },
  {
    id: "denisov",
    name: "Кирилл Денисов",
    shortName: "Денисов",
    tier: "second",
    tierLabel: "Второй голос (напарник)",
    canLead: false,
    canCo: true,
    roleTitle: "Второй голос · детали и цифры",
    badge: "Второй голос",
    accent: "#1e3a8a",
    preferredCoId: "mossakovsky",
    styleSummary: "Напарник в кабине: держит в голове статистические ниточки, стандарты, жёлтые карточки в цикле и факты матча.",
    speechRules:
      "В паре с ведущим подбрасывай точные факты к моменту, напоминай о «висящих» на карточке игроках и разбирай повторы VAR с холодной головой.",
    signatureTags: ["второй голос", "факты", "стандарты"],
    soloSample: "Добавлю по статистике: у него уже три жёлтые в этом цикле — следующий подобный срыв лишит его участия в следующем туре."
  },
  {
    id: "rodnikov",
    name: "Павел Родников",
    shortName: "Родников",
    tier: "second",
    tierLabel: "Второй голос (напарник)",
    canLead: false,
    canCo: true,
    roleTitle: "Второй голос · бровка и нюансы",
    badge: "Второй голос",
    accent: "#065f46",
    preferredCoId: "netsenko",
    styleSummary: "Напарник в кабине: внимателен к нюансам приёма мяча, погоде, состоянию газона и настроению трибун.",
    speechRules:
      "Работай вторым голосом органично и живо: подхватывай реплики напарника, поясняй, почему мяч скользит по газону и как крайние нападающие меняются флангами.",
    signatureTags: ["второй голос", "газон", "нюансы"],
    soloSample: "Мяч на этом отрезке заметно дробит на кочке — отсюда и лишнее касание при приёме у штрафной."
  },

  // ═══ СЕВЕРНЫЙ КАВКАЗ («Ахмат» и «Динамо» Махачкала и др.) ═══
  {
    id: "ibragimov",
    name: "Магомед Ибрагимов",
    shortName: "Ибрагимов",
    tier: "caucasus",
    tierLabel: "Северный Кавказ",
    canLead: true,
    canCo: true,
    roleTitle: "Матчи Северного Кавказа",
    badge: "Кавказская кабина",
    accent: "#15803d",
    preferredCoId: "ahmadov",
    styleSummary: "Глубокое знание «Ахмата», махачкалинского «Динамо» и южных клубов: традиции, характер домашних трибун и детали игроков.",
    speechRules:
      "Передавай особенную домашнюю энергетику и характер кавказских команд, отлично знай специфику игроков «Ахмата» и «Динамо» Махачкала, их неуступчивость в стыках и работу трибун.",
    signatureTags: ["Ахмат", "Динамо Мх", "характер"],
    soloSample: "На таких матчах с участием кавказских команд каждое единоборство в центре поля заряжает трибуны с первой минуты!"
  },
  {
    id: "ahmadov",
    name: "Адам Ахмадов",
    shortName: "Ахмадов",
    tier: "caucasus",
    tierLabel: "Северный Кавказ",
    canLead: true,
    canCo: true,
    roleTitle: "Матчи Северного Кавказа",
    badge: "Кавказская кабина",
    accent: "#166534",
    preferredCoId: "ibragimov",
    styleSummary: "Эмоциональный и знающий голос на играх «Ахмата» и махачкалинского «Динамо»: тонко чувствует темп, стандарты и настрой стадиона.",
    speechRules:
      "Живо и тепло передавай атмосферу матчей с участием «Ахмата» и махачкалинского «Динамо», отмечай боевой настрой, локальные сюжеты, дисциплину в обороне и быстрые выходы вперёд.",
    signatureTags: ["Ахмат", "Динамо Мх", "трибуны"],
    soloSample: "Вязкая, плотная борьба на каждом метре поля — с командами вроде «Ахмата» и махачкалинского «Динамо» проходных эпизодов не бывает."
  }
];

export function getCommentatorById(id: string | null | undefined): CommentatorProfile | null {
  if (!id) return null;
  const k = String(id).trim().toLowerCase();
  return COMMENTATORS.find((c) => c.id === k) || null;
}

function stableHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export interface CommentatorBooth {
  lead: CommentatorProfile;
  co: CommentatorProfile | null;
  duo: boolean;
  label: string;
  shortLabel: string;
  manual: boolean;
  assignmentReason?: string;
}

const BIG_FOUR_IDS = ["naguchev", "trushechkin", "genich", "shnyakin"];
const TOP_TIER_IDS = ["naguchev", "trushechkin", "genich", "shnyakin", "cherdantsev"];
const GRID_LEAD_IDS = ["mossakovsky", "aksenov", "netsenko", "zhichkin", "minin", "zhuravel", "melamed", "durasov", "loginov", "klark"];
const GRID_CORE_IDS = ["mossakovsky", "aksenov", "netsenko", "zhichkin"];
const LOWER_TIER_IDS = ["pirozhkov", "shmelkov"];
const SECOND_VOICE_IDS = ["krestinin", "durasov", "koptev", "denisov", "melamed", "zhuravel", "rodnikov"];
const CAUCASUS_CLUB_RE = /(?:ахмат|динамо[\s-]*(?:2[\s-]*)?(?:махачкала|мх)|алания|анжи|спартак-нальчик|маш?ук|динамо\s+ставрополь)/i;
const CAUCASUS_PRIMARY_RE = /(?:ахмат|динамо[\s-]*(?:2[\s-]*)?(?:махачкала|мх))/i;
const BIG_CLUB_NAMES_RE = /^(?:зенит|спартак|цска|динамо москва|краснодар|локомотив)$/i;

export interface MatchAssignmentHints {
  derby?: boolean;
  rivalry?: boolean;
  finalMatch?: boolean;
  homeName?: string;
  awayName?: string;
  homePos?: number | null;
  awayPos?: number | null;
  homePower?: number | null;
  awayPower?: number | null;
  comp?: string | null;
}

export function resolveMatchCommentatorBooth(
  f: any,
  opts?: MatchAssignmentHints
): CommentatorBooth {
  const manualLead = getCommentatorById(f?.commentatorId);
  const manualCo = f?.coCommentatorId === "none" ? null : getCommentatorById(f?.coCommentatorId);
  if (manualLead) {
    const co = manualCo && manualCo.id !== manualLead.id ? manualCo : null;
    const duo = !!co;
    return {
      lead: manualLead,
      co,
      duo,
      label: duo ? `${manualLead.name} и ${co!.name}` : manualLead.name,
      shortLabel: duo ? `${manualLead.shortName} / ${co!.shortName}` : manualLead.shortName,
      manual: true,
      assignmentReason: "Назначено вручную"
    };
  }

  const hName = String(opts?.homeName || "").trim();
  const aName = String(opts?.awayName || "").trim();
  const comp = String(opts?.comp || f?.comp || "rpl").toLowerCase();
  const hPos = typeof opts?.homePos === "number" && opts.homePos > 0 ? opts.homePos : null;
  const aPos = typeof opts?.awayPos === "number" && opts.awayPos > 0 ? opts.awayPos : null;

  const isPrimaryCaucasus = CAUCASUS_PRIMARY_RE.test(hName) || CAUCASUS_PRIMARY_RE.test(aName);
  const isCaucasus = isPrimaryCaucasus || CAUCASUS_CLUB_RE.test(hName) || CAUCASUS_CLUB_RE.test(aName);
  const isCaucasusDerby = CAUCASUS_CLUB_RE.test(hName) && CAUCASUS_CLUB_RE.test(aName);

  const isBigStage = !!(
    opts?.derby ||
    opts?.rivalry ||
    opts?.finalMatch ||
    comp === "supercup" ||
    comp === "playoff" ||
    comp === "playoff_rpl_fnl" ||
    (comp === "cup" && ["rpl_playoff_qf", "rpl_playoff_sf", "regions_final", "superfinal"].includes(String(f?.cupStage || "")))
  );

  const hIsBig = BIG_CLUB_NAMES_RE.test(hName);
  const aIsBig = BIG_CLUB_NAMES_RE.test(aName);
  const marqueeNames = hIsBig && aIsBig;
  const oneBigClub = hIsBig || aIsBig;

  const bothTop6 = hPos !== null && aPos !== null && hPos <= 6 && aPos <= 6;
  const oneTop4OtherTop8 = hPos !== null && aPos !== null && ((hPos <= 4 && aPos <= 8) || (aPos <= 4 && hPos <= 8));
  const strongPowers = typeof opts?.homePower === "number" && typeof opts?.awayPower === "number" && opts.homePower >= 78 && opts.awayPower >= 78;

  const seedStr = `${f?.id || ""}:${f?.home || hName}:${f?.away || aName}:${f?.round || ""}`;
  const h = stableHash(seedStr);

  const isTopLeague = comp === "rpl" || comp === "fnl";
  const isMainMarquee = isBigStage || bothTop6 || (oneTop4OtherTop8 && marqueeNames) || (isTopLeague && marqueeNames);
  const isTopTier = isMainMarquee || oneTop4OtherTop8 || strongPowers || (isTopLeague && oneBigClub && ((h % 100) < 35));

  const bothLowerHalf = hPos !== null && aPos !== null && hPos >= 9 && aPos >= 9;
  const preseasonLowerPairing = hPos === null && aPos === null && !oneBigClub && !isCaucasusDerby && ((h >>> 2) % 100) < 55;
  const isLowerMatch = !isTopTier && !isBigStage && (bothLowerHalf || preseasonLowerPairing || /^(2la|2lb|media)/.test(comp));

  // Determine main lead pool according to tier rules
  let leadPoolIds: string[];
  let assignmentReason = "Назначение по сетке тура";
  if (isMainMarquee) {
    // Главное внимание — четвёрка Нагучев, Трушечкин, Генич, Шнякин (плюс Черданцев на части афиш)
    leadPoolIds = (h % 10) < 8 ? BIG_FOUR_IDS : TOP_TIER_IDS;
    assignmentReason = "Главная вывеска / верхний ярус";
  } else if (isTopTier) {
    leadPoolIds = TOP_TIER_IDS;
    assignmentReason = "Матч верхнего яруса";
  } else if (isLowerMatch) {
    // Пирожков и Шмельков чаще получают середину и низ таблицы (~65%), остальные из сетки тура (~35%)
    leadPoolIds = (h % 100) < 65 ? LOWER_TIER_IDS : GRID_CORE_IDS;
    assignmentReason = "Матч середины / нижней части таблицы";
  } else {
    // По всей сетке тура: Моссаковский, Аксёнов, Неценко, Жичкин + остальные комментаторы сетки
    leadPoolIds = (h % 100) < 58 ? GRID_CORE_IDS : GRID_LEAD_IDS;
    assignmentReason = "Стандартная сетка тура";
  }

  const pickedLeadId = leadPoolIds[h % leadPoolIds.length];
  let lead = getCommentatorById(pickedLeadId) || COMMENTATORS[0];

  // Caucasus match special rule: connect Ибрагимов и Ахмадов ("их ставят на «Ахмат» и махачкалинское «Динамо»")
  let co: CommentatorProfile | null = null;
  if (isCaucasus) {
    const caucId = ((h >>> 3) % 2 === 0) ? "ibragimov" : "ahmadov";
    const otherCaucId = caucId === "ibragimov" ? "ahmadov" : "ibragimov";
    if (isCaucasusDerby) {
      lead = getCommentatorById(caucId)!;
      co = getCommentatorById(otherCaucId)!;
      assignmentReason = "Кавказский матч — региональная пара";
    } else if (isPrimaryCaucasus || (h % 100) < 85) {
      if (isTopTier) {
        // Big game involving Ахмат / Динамо Мх: top lead + Ибрагимов/Ахмадов in the booth
        co = getCommentatorById(caucId)!;
      } else if ((h % 100) < 40) {
        // Regional voice leads with a second voice or partner
        lead = getCommentatorById(caucId)!;
        const secPick = SECOND_VOICE_IDS[(h >>> 5) % SECOND_VOICE_IDS.length];
        co = (h % 3 === 0) ? getCommentatorById(otherCaucId) : getCommentatorById(secPick);
      } else {
        // Tour lead + Ибрагимов/Ахмадов connected to broadcast
        co = getCommentatorById(caucId)!;
      }
      assignmentReason = "Подключён региональный комментатор Северного Кавказа";
    }
  }

  // Regular second-voice pairing in the booth (полноценные напарники в кабине!)
  if (!co) {
    const shouldHaveSecond = isMainMarquee ? true : isTopTier ? ((h % 100) < 75) : isLowerMatch ? ((h % 100) < 28) : ((h % 100) < 55);
    if (shouldHaveSecond) {
      const candidates = SECOND_VOICE_IDS.filter((id) => id !== lead.id);
      const pickedCoId = candidates[(h >>> 4) % candidates.length];
      co = getCommentatorById(pickedCoId);
    }
  }

  const cleanCo = co && co.id !== lead.id ? co : null;
  return {
    lead,
    co: cleanCo,
    duo: !!cleanCo,
    label: cleanCo ? `${lead.name} и ${cleanCo.name}` : lead.name,
    shortLabel: cleanCo ? `${lead.shortName} / ${cleanCo.shortName}` : lead.shortName,
    manual: false,
    assignmentReason
  };
}

export function pubCommentatorBooth(booth: CommentatorBooth) {
  return {
    id: booth.lead.id,
    name: booth.lead.name,
    shortName: booth.lead.shortName,
    tier: booth.lead.tier,
    tierLabel: booth.lead.tierLabel,
    roleTitle: booth.lead.roleTitle,
    badge: booth.lead.badge,
    accent: booth.lead.accent,
    styleSummary: booth.lead.styleSummary,
    coId: booth.co?.id || null,
    coName: booth.co?.name || null,
    coShortName: booth.co?.shortName || null,
    coRoleTitle: booth.co?.roleTitle || null,
    coBadge: booth.co?.badge || null,
    duo: booth.duo,
    label: booth.label,
    shortLabel: booth.shortLabel,
    manual: booth.manual,
    assignmentReason: booth.assignmentReason || null
  };
}

export interface DisciplinaryProfile {
  tier: "calm" | "balanced" | "intense";
  foulsTarget: string;
  yellowTarget: string;
  redRule: string;
  refMood: string;
  allowStraightRedRate: number;
  yellowOnFoulProb: number;
  lightFoulRatioNote: string;
  staffBenchCardProb: number;
  staffBenchRule: string;
}

export function buildDisciplinaryProfile(ctx: any, isDerby: boolean, isRivalry: boolean, isFinal: boolean): DisciplinaryProfile {
  const head = ctx?.refereeCrew?.head;
  const bio = String(head?.bio || "").toLowerCase();
  const matches = Number(head?.matches || 0);
  const avgYc = matches > 0 ? Number(head?.yellows || 0) / matches : 3.8;
  const avgRc = matches > 0 ? Number(head?.reds || 0) / matches : 0.14;

  const tempH = String(ctx?.coaches?.home?.coach?.temperament || "").toLowerCase();
  const tempA = String(ctx?.coaches?.away?.coach?.temperament || "").toLowerCase();
  const spH = String(ctx?.lineup?.home?.speech || "").toLowerCase();
  const spA = String(ctx?.lineup?.away?.speech || "").toLowerCase();

  const strictRef = /строг|принципиал|жёстк|много карточ|не терп/i.test(bio) || avgYc >= 4.7 || avgRc >= 0.25;
  const softRef = /даёт играть|либераль|мягк|спокойн|редко достаёт/i.test(bio) || (matches >= 3 && avgYc <= 3.1);
  const heatedSpeech = /разорв|кость в кость|давить|жестко|жёстко|бить|ломать|агрессив/i.test(`${spH} ${spA}`);
  const hotTemp = /вспыльч|взрывн|эмоцион|буйн/i.test(`${tempH} ${tempA}`);

  if (isDerby || isFinal || (strictRef && (isRivalry || heatedSpeech))) {
    return {
      tier: "intense",
      foulsTarget: "22–31 фол на обе команды (из них 16–24 — обычные мелкие/тактические фолы БЕЗ карточки)",
      yellowTarget: "4–6 жёлтых карточек суммарно на обе команды (при сильной вязкости может быть 3)",
      redRule:
        "Прямые КК и вторые ЖК всё равно РЕДКИ (~20–25% даже в дерби, то есть в 3 из 4 дерби удалений НЕТ). Максимум 1 удаление за матч и ТОЛЬКО если игрок или представитель техзоны уже висел на ЖК, либо допустил действительно опасный фол / ФПН / грубый скандал с арбитрами.",
      refMood: strictRef
        ? `${head?.name || "Арбитр"} держит высокий градус строгости, но сначала предупреждает устно (verbal_warning) перед жёлтой.`
        : "Дерби/финал повышенной принципиальности — много мелких стыков и споров, но судья старается не ломать игру ранним удалением.",
      allowStraightRedRate: 0.011,
      yellowOnFoulProb: 0.19,
      lightFoulRatioNote: "минимум 75% фолов — обычные мелкие нарушения без карточки",
      staffBenchCardProb: hotTemp ? 0.08 : 0.055,
      staffBenchRule:
        "В таком напряжённом матче главный тренер, член штаба или игрок на скамейке запасных может получить устное замечание (verbal_warning), ЖК или даже редкую КК (2-я ЖК или грубый скандал/выход на поле) за споры с резервным арбитром, выход из технической зоны или неспортивное поведение у бровки — но это всё равно случается РЕДКО."
    };
  }

  if (softRef && !isRivalry && !heatedSpeech && !hotTemp) {
    return {
      tier: "calm",
      foulsTarget: "16–24 фола на обе команды (из них 13–20 — лёгкие позиционные фолы БЕЗ карточки)",
      yellowTarget: "1–3 жёлтые карточки за весь матч",
      redRule:
        "КРАСНЫЕ КАРТОЧКИ ПРАКТИЧЕСКИ ИСКЛЮЧЕНЫ (0 КК в ~90% подобных игр). Никаких удалений ради «остроты» — даже жёлтые арбитр достаёт только за явный срыв атаки или откровенную накладку.",
      refMood: `${head?.name || "Арбитр"} даёт командам бороться и играть в темпе, предпочитая устные внушения (verbal_warning) и свистки без лишнего размахивания карточками.`,
      allowStraightRedRate: 0.004,
      yellowOnFoulProb: 0.12,
      lightFoulRatioNote: "80–88% фолов — лёгкие фолы без карточки",
      staffBenchCardProb: 0.015,
      staffBenchRule:
        "Карточки главному тренеру, тренерскому штабу или запасным на скамейке при таком спокойном судействе — крайняя редкость (только за откровенное неспортивное поведение или упорную ругань с резервным арбитром)."
    };
  }

  return {
    tier: "balanced",
    foulsTarget: "18–27 фолов на обе команды (из них 14–22 — обычные мелкие фолы БЕЗ карточки)",
    yellowTarget: "2–5 жёлтых карточек суммарно на обе команды",
    redRule:
      "КРАСНЫЕ КАРТОЧКИ — РЕДКОСТЬ: в ~82–85% таких матчей игра заканчивается БЕЗ УДАЛЕНИЙ (0 КК). Вторая жёлтая или прямая красная возможна лишь в редких случаях по логике конкретной грубой ошибки или ФПН — НЕ суй красную в каждый матч!",
    refMood: `${head?.name || "Арбитр"} ведёт матч в сбалансированной манере: мелкие толчки, задержки за майку и фолы в атаке фиксирует обычным свистком без карточки, ЖК показывает за срыв перспективной атаки или грубость.`,
    allowStraightRedRate: 0.007,
    yellowOnFoulProb: 0.15,
    lightFoulRatioNote: "75–85% фолов — лёгкие/рабочие фолы без карточки",
    staffBenchCardProb: hotTemp ? 0.045 : 0.03,
    staffBenchRule:
      "Главный тренер, член тренерского штаба или невышедший игрок на скамейке запасных может получить ЖК (а в исключительном случае — 2-ю ЖК или КК) за бурные эмоции, выход из технической зоны, ругань с резервным арбитром или откидку мяча, но это бывает РЕДКО (далеко не в каждом матче)."
  };
}

export interface RefereeControversyPlan {
  targetErrors: number; // 0, 1, or 2 — calibrated to ~1-5 errors across an 8-match round (~0.35/match avg)
  controversialAppeals: boolean; // heated borderline VAR/on-field disputes even when targetErrors=0
  note: string;
}

function hashSeedStr(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function detRand(seedNum: number): () => number {
  let s = seedNum || 1;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function buildRefereeControversyPlan(ctx: any, f?: any): RefereeControversyPlan {
  const condLc = String(f?.friendlyConditions || f?.note || ctx?.friendlyConditions || "")
    .toLowerCase()
    .replace(/ё/g, "е");
  const isCustomFriendly = !!(condLc && (ctx?.compId === "friendly" || ctx?.intraSquad));
  const noFoulsOrCards = isCustomFriendly && /(?:без\s+фол|без\s+нарушен|без\s+(?:ж[её]лтых\s+и\s+красных\s+|красных\s+и\s+ж[её]лтых\s+)?карточек|карточки\s+(?:не\s+показ|отменен|запрещ))/i.test(condLc);

  const fid = String(f?.id || ctx?.fid || `${ctx?.date || ""}_${ctx?.sides?.home?.id || ""}_${ctx?.sides?.away?.id || ""}`);
  const rFn = detRand(hashSeedStr(`${fid}_ref_controversy_v1`));
  const roll = rFn();
  const appealRoll = rFn();

  const supportsVar = ctx?.supportsVar !== undefined ? !!ctx.supportsVar : !!ctx?.refereeCrew?.var;
  const refRating = Number(ctx?.refereeCrew?.head?.rating || 7.6);
  const lowRatedRef = refRating > 0 && refRating < 7.15;
  const intenseMatch = !!(ctx?.isDerby || ctx?.isRivalry || ctx?.isFinal);

  // Calibrated to average ~0.34-0.38 errors/match (~2.7-3.0 per 8-match round -> reliably 1-5 per round, never spam)
  let pTwo = 0.035;
  let pOne = 0.265;
  if (!supportsVar) {
    pOne += 0.04;
    pTwo += 0.01;
  }
  if (lowRatedRef) {
    pOne += 0.04;
    pTwo += 0.01;
  }
  if (intenseMatch) {
    pOne += 0.03;
  }
  if (noFoulsOrCards) {
    pOne = 0.06;
    pTwo = 0;
  }

  let targetErrors = 0;
  if (roll < pTwo) targetErrors = 2;
  else if (roll < pTwo + pOne) targetErrors = 1;

  const controversialAppeals = targetErrors > 0 || appealRoll < (intenseMatch ? 0.45 : 0.30);

  let note = "Спокойное судейство без грубых ошибок, возможны лишь редкие рабочие споры.";
  if (targetErrors === 2) {
    note = "Высокий градус судейских споров: в этом матче у бригады случится 2 ощутимые ошибки (type=\"ref_error\"), не больше!";
  } else if (targetErrors === 1) {
    note = "В матче будет 1 спорный судейский просчёт (type=\"ref_error\") — например, неназначенный пенальти, ошибочный офсайд или пропущенная 2-я ЖК/спорный стандарт.";
  } else if (controversialAppeals) {
    note = "Без грубых судейских ошибок (ref_error: 0), но минимум 1–2 горячих пограничных эпизода с апелляциями игроков, спорами у скамеек и проверкой/обсуждением.";
  }

  return { targetErrors, controversialAppeals, note };
}

export type RuCase = "gen" | "dat" | "acc" | "inst";

const RU_FLEETING_NAMES: Record<string, string> = {
  "павел": "Павл",
  "лев": "Льв",
  "пётр": "Петр",
  "петр": "Петр"
};

const RU_INDECLINABLE_SURNAMES = new Set([
  "джикия", "кварацхелия", "джанашия", "лория", "габуния", "берия", "шария",
  "семина", "барамия", "гелашвили", "давиташвили", "кверквелия", "абашидзе", "гагнидзе"
]);

const RU_FEMALE_FIRST = new Set([
  "наталья", "елена", "анна", "мария", "ольга", "светлана", "татьяна", "ирина", "катерина", "екатерина"
]);

function applyTitleCaseLike(src: string, converted: string): string {
  if (!src) return converted;
  if (src[0] === src[0].toUpperCase() && src[0] !== src[0].toLowerCase()) {
    return converted.charAt(0).toUpperCase() + converted.slice(1);
  }
  return converted;
}

export function inflectRuWord(word: string, casus: RuCase, opts?: { isFirst?: boolean; female?: boolean }): string {
  const w = String(word || "").trim();
  if (!w || w.length < 2) return w;
  if (w.includes("-")) {
    const segs = w.split("-");
    const lastInf = inflectRuWord(segs[segs.length - 1], casus, opts);
    return [...segs.slice(0, -1), lastInf].join("-");
  }
  if (!/[а-яёА-ЯЁ]$/.test(w)) return w;
  const low = w.toLowerCase();
  if (opts?.female) {
    if (low.endsWith("ья")) {
      const st = w.slice(0, -1);
      return casus === "gen" ? `${st}и` : casus === "dat" ? `${st}е` : casus === "acc" ? `${st}ю` : `${st}ей`;
    }
    if (low.endsWith("а")) {
      const st = w.slice(0, -1);
      const stLow = st.toLowerCase();
      if (!opts?.isFirst && /(?:ов|ев|ёв|ин|ын)$/.test(stLow)) {
        return casus === "acc" ? `${st}у` : `${st}ой`;
      }
      if (!opts?.isFirst && /(?:ск|цк)?ая$/.test(low)) {
        const adjSt = w.slice(0, -2);
        return casus === "acc" ? `${adjSt}ую` : `${adjSt}ой`;
      }
      const vG = /[гкхжчшщ]$/.test(stLow) ? "и" : "ы";
      return casus === "gen" ? `${st}${vG}` : casus === "dat" ? `${st}е` : casus === "acc" ? `${st}у` : `${st}ой`;
    }
    if (low.endsWith("ая")) {
      const adjSt = w.slice(0, -2);
      return casus === "acc" ? `${adjSt}ую` : `${adjSt}ой`;
    }
    return w;
  }

  if (/[оеиуюэ]$/.test(low) || /[аеиоуыэюя][аоеиуэюя]$/.test(low)) return w;
  if (low.endsWith("ия") && (!opts?.isFirst || RU_INDECLINABLE_SURNAMES.has(low))) return w;
  if (RU_INDECLINABLE_SURNAMES.has(low)) return w;

  if (RU_FLEETING_NAMES[low]) {
    const st = applyTitleCaseLike(w, RU_FLEETING_NAMES[low]);
    return casus === "gen" ? `${st}а` : casus === "dat" ? `${st}у` : casus === "acc" ? `${st}а` : `${st}ом`;
  }

  if (low === "илья" || low === "кузьма") {
    if (low === "илья") {
      const st = w.slice(0, -1);
      return casus === "gen" ? `${st}и` : casus === "dat" ? `${st}е` : casus === "acc" ? `${st}ю` : `${st}ёй`;
    }
  }

  // Adjectival surnames (-ский, -цкий, -ый, -ой like Круговой/Мостовой; keep short 1-syllable like Цой as regular -й)
  const isAdjectival =
    /(?:ск|цк)ий$|ый$/.test(low) ||
    (low.endsWith("ой") && w.length >= 6) ||
    (!opts?.isFirst && /(?:ч|ш|ж|щ|н)ий$/.test(low));
  if (isAdjectival) {
    const st = w.slice(0, -2);
    const soft = low.endsWith("ний") || low.endsWith("ский") || low.endsWith("цкий") || low.endsWith("чий") || low.endsWith("ший") || low.endsWith("жий") || low.endsWith("щий");
    if (casus === "gen" || casus === "acc") return `${st}ого`;
    if (casus === "dat") return `${st}ому`;
    return `${st}${soft ? "им" : "ым"}`;
  }

  if (low.endsWith("ий")) {
    const st = w.slice(0, -1);
    return casus === "gen" || casus === "acc" ? `${st}я` : casus === "dat" ? `${st}ю` : `${st}ем`;
  }
  if (low.endsWith("ей") || low.endsWith("ай") || low.endsWith("ой") || low.endsWith("уй")) {
    const st = w.slice(0, -1);
    return casus === "gen" || casus === "acc" ? `${st}я` : casus === "dat" ? `${st}ю` : `${st}ем`;
  }
  if (low.endsWith("ь")) {
    const st = w.slice(0, -1);
    return casus === "gen" || casus === "acc" ? `${st}я` : casus === "dat" ? `${st}ю` : `${st}ем`;
  }
  if (low.endsWith("а")) {
    const st = w.slice(0, -1);
    const stLow = st.toLowerCase();
    const velarOrHush = /[гкхжчшщ]$/.test(stLow);
    const hushOnly = /[жчшщц]$/.test(stLow);
    if (casus === "gen") return `${st}${velarOrHush ? "и" : "ы"}`;
    if (casus === "dat") return `${st}е`;
    if (casus === "acc") return `${st}у`;
    return `${st}${hushOnly ? "ей" : "ой"}`;
  }
  if (low.endsWith("я")) {
    const st = w.slice(0, -1);
    return casus === "gen" ? `${st}и` : casus === "dat" ? `${st}е` : casus === "acc" ? `${st}ю` : `${st}ей`;
  }

  // Consonant ending
  const isRusPossessiveSurname = !opts?.isFirst && w.length >= 4 && /(?:ов|ев|ёв|ин|ын)$/.test(low);
  const hushOrTs = /[жшчщц]$/.test(low);
  if (casus === "gen" || casus === "acc") return `${w}а`;
  if (casus === "dat") return `${w}у`;
  if (isRusPossessiveSurname) return `${w}ым`;
  return `${w}${hushOrTs ? "ем" : "ом"}`;
}

export function inflectRuPerson(fullName: string, casus: RuCase): string {
  const s = String(fullName || "").trim();
  if (!s) return s;
  const parts = s.split(/\s+/).filter(Boolean);
  if (!parts.length) return s;
  const firstLow = parts[0].toLowerCase();
  const isFemale = RU_FEMALE_FIRST.has(firstLow);
  return parts
    .map((part, idx) => inflectRuWord(part, casus, { isFirst: idx === 0 && parts.length > 1, female: isFemale }))
    .join(" ");
}

const CLUB_STATIC_INFLECTIONS: Record<string, Partial<Record<RuCase, string>>> = {
  "крылья советов": { gen: "Крыльев Советов", dat: "Крыльям Советов", acc: "Крылья Советов", inst: "Крыльями Советов" },
  "динамо москва": { gen: "московского «Динамо»", dat: "московскому «Динамо»", acc: "московское «Динамо»", inst: "московским «Динамо»" },
  "динамо махачкала": { gen: "махачкалинского «Динамо»", dat: "махачкалинскому «Динамо»", acc: "махачкалинское «Динамо»", inst: "махачкалинским «Динамо»" },
  "динамо-2 махачкала": { gen: "«Динамо-2» Махачкала", dat: "«Динамо-2» Махачкала", acc: "«Динамо-2» Махачкала", inst: "«Динамо-2» Махачкала" },
  "динамо брянск": { gen: "брянского «Динамо»", dat: "брянскому «Динамо»", acc: "брянское «Динамо»", inst: "брянским «Динамо»" },
  "динамо-м": { gen: "«Динамо-М»", dat: "«Динамо-М»", acc: "«Динамо-М»", inst: "«Динамо-М»" },
  "цска": { gen: "ЦСКА", dat: "ЦСКА", acc: "ЦСКА", inst: "ЦСКА" },
  "пфк цска": { gen: "ПФК ЦСКА", dat: "ПФК ЦСКА", acc: "ПФК ЦСКА", inst: "ПФК ЦСКА" },
  "пари нн": { gen: "«Пари НН»", dat: "«Пари НН»", acc: "«Пари НН»", inst: "«Пари НН»" },
  "черноморец": { gen: "«Черноморца»", dat: "«Черноморцу»", acc: "«Черноморец»", inst: "«Черноморцем»" },
  "ска-хабаровск": { gen: "«СКА-Хабаровска»", dat: "«СКА-Хабаровску»", acc: "«СКА-Хабаровск»", inst: "«СКА-Хабаровском»" },
  "локомотив-м": { gen: "«Локомотива-М»", dat: "«Локомотиву-М»", acc: "«Локомотив-М»", inst: "«Локомотивом-М»" }
};

export function inflectRuClub(clubName: string, casus: RuCase): string {
  const raw = String(clubName || "").trim();
  if (!raw) return raw;
  const low = raw.toLowerCase();
  const staticHit = CLUB_STATIC_INFLECTIONS[low];
  if (staticHit && staticHit[casus]) return staticHit[casus]!;
  if (raw.includes(" ") || /\d/.test(raw) || /^[А-ЯЁA-Z0-9-]+$/.test(raw)) {
    return `«${raw}»`;
  }
  if (/[оеиуюэь]$/.test(low)) {
    if (low === "тюмень" || low === "сибирь" || low === "кубань" || low === "рязань") {
      const st = raw.slice(0, -1);
      return casus === "gen" || casus === "dat" ? `«${st}и»` : casus === "inst" ? `«${st}ью»` : `«${raw}»`;
    }
    return `«${raw}»`;
  }
  if (low.endsWith("а") || low.endsWith("я")) {
    const st = raw.slice(0, -1);
    const velar = /[гкхжчшщ]$/.test(st.toLowerCase());
    if (low.endsWith("ия")) {
      return casus === "gen" || casus === "dat" ? `«${st}и»` : casus === "acc" ? `«${st}ю»` : `«${st}ей»`;
    }
    if (casus === "gen") return `«${st}${velar ? "и" : "ы"}»`;
    if (casus === "dat") return `«${st}е»`;
    if (casus === "acc") return `«${st}у»`;
    return `«${st}ой»`;
  }
  if (low.endsWith("й")) {
    const st = raw.slice(0, -1);
    return casus === "gen" ? `«${st}я»` : casus === "dat" ? `«${st}ю»` : casus === "inst" ? `«${st}ем»` : `«${raw}»`;
  }
  if (/[бвгджзклмнпрстфхцчшщ]$/.test(low)) {
    if (casus === "gen") return `«${raw}а»`;
    if (casus === "dat") return `«${raw}у»`;
    if (casus === "inst") return `«${raw}${/[жшчщц]$/.test(low) ? "ем" : "ом"}»`;
    return `«${raw}»`;
  }
  return `«${raw}»`;
}

export function buildMatchFacts(
  ctx: any,
  helpers: {
    player: (id: string) => any;
    age: (p: any, date: string) => number | null;
    aggPlayers: () => Record<string, any>;
    tn: (tid: string) => string;
    date: string;
    compId: string | null;
    isDerby: boolean;
    isRivalry: boolean;
  }
): string[] {
  const facts: string[] = [];
  const { player, age, aggPlayers, date, compId } = helpers;
  const hName = ctx?.sides?.home?.name || "Хозяева";
  const aName = ctx?.sides?.away?.name || "Гости";
  const agMap = Object.values(aggPlayers() || {});

  if (ctx?.tableStandings?.home && ctx?.tableStandings?.away) {
    const trimStanding = (raw: string) => {
      const s = String(raw || "");
      const idx = s.indexOf(", форма:");
      if (idx === -1) return s;
      const base = s.slice(0, idx);
      return base.includes("(") && !base.includes(")") ? `${base})` : base;
    };
    const hShort = trimStanding(ctx.tableStandings.home);
    const aShort = trimStanding(ctx.tableStandings.away);
    facts.push(`Турнирный расклад перед матчем: ${hName} — ${hShort}; ${aName} — ${aShort}.`);
  }

  if (ctx?.h2h?.recent?.length) {
    const last = ctx.h2h.recent[0];
    const sc = last.scorers?.length ? ` (отличились: ${last.scorers.slice(0, 3).join(", ")})` : "";
    facts.push(
      `Очная история (${ctx.h2h.total} матчей: ${hName} ${ctx.h2h.homeWins}В, ничьих ${ctx.h2h.draws}, ${aName} ${ctx.h2h.awayWins}В): в последний раз (${last.date}) сыграли ${last.homeName} ${last.score} ${last.awayName}${sc}.`
    );
  } else {
    facts.push(`Команды впервые сойдутся в официальном завершённом матче текущей симуляции — чистый лист очных встреч.`);
  }

  const allMatchPids = [
    ...(ctx?.lineup?.home?.starters || []),
    ...(ctx?.lineup?.home?.bench || []),
    ...(ctx?.lineup?.away?.starters || []),
    ...(ctx?.lineup?.away?.bench || [])
  ];
  const scoredRows: Array<{ p: any; sideName: string; g: number; a: number; m: number; cs: number }> = [];
  for (const pid of allMatchPids) {
    const p = player(pid);
    if (!p) continue;
    const row =
      agMap.find((x: any) => x.pid === pid && x.comp === (compId || "rpl")) ||
      agMap.find((x: any) => x.pid === pid && x.comp === "rpl");
    if (row && (row.g > 0 || row.a >= 2 || row.cs >= 2)) {
      const sideKey = ctx?.pidSide?.[pid];
      const sideName = sideKey === "away" ? aName : hName;
      scoredRows.push({ p, sideName, g: row.g || 0, a: row.a || 0, m: row.m || 0, cs: row.cs || 0 });
    }
  }
  scoredRows.sort((x, y) => y.g * 2 + y.a - (x.g * 2 + x.a));
  if (scoredRows.length) {
    const top = scoredRows[0];
    if (top.g > 0 || top.a > 0) {
      facts.push(
        `Главная ударная сила заявки: ${top.p.name} (${top.sideName}) — ${top.g} гол. и ${top.a} пас. в ${top.m} матчах этого сезона.`
      );
    }
  }

  const riskPlayers: string[] = [];
  if (compId) {
    for (const pid of allMatchPids) {
      const p = player(pid);
      if (!p) continue;
      const ycCycle = (p.ycByComp?.[compId] || 0) % 4;
      if (ycCycle === 3) {
        const sName = ctx?.pidSide?.[pid] === "away" ? aName : hName;
        riskPlayers.push(`${p.name} (${sName})`);
      }
    }
  }
  if (riskPlayers.length) {
    facts.push(`На грани дисквалификации (3 жёлтые из 4, следующая — пропуск матча): ${riskPlayers.slice(0, 4).join(", ")}.`);
  }

  const aged: Array<{ name: string; sideName: string; age: number }> = [];
  const loaned: string[] = [];
  const richBio: string[] = [];
  for (const pid of allMatchPids) {
    const p = player(pid);
    if (!p) continue;
    const sName = ctx?.pidSide?.[pid] === "away" ? aName : hName;
    const a = age(p, date);
    if (a && a >= 15 && a <= 45) aged.push({ name: p.name, sideName: sName, age: a });
    if (ctx?.loan?.[pid] && loaned.length < 2) {
      loaned.push(`${p.name} выступает за ${inflectRuClub(sName, "acc")} на правах аренды из клуба «${ctx.loan[pid]}»`);
    }
    if (richBio.length < 2 && Array.isArray(p.achievements) && p.achievements.length) {
      const ach = String(p.achievements[0]).trim();
      if (ach && ach.length >= 8) {
        richBio.push(`${p.name} (${sName}): ${ach}${p.realClub ? ` (в реальности — ${p.realClub})` : ""}`);
      }
    }
  }
  if (aged.length >= 2) {
    aged.sort((x, y) => x.age - y.age);
    const y = aged[0], o = aged[aged.length - 1];
    if (o.age - y.age >= 10) {
      facts.push(`Контраст поколений: самый юный в заявке — ${y.name} (${y.sideName}, ${y.age} лет), самый опытный — ${o.name} (${o.sideName}, ${o.age} лет).`);
    }
  }
  if (loaned.length) facts.push(`Арендная интрига: ${loaned.join("; ")}.`);
  if (richBio.length) facts.push(`Из биографий участников: ${richBio.join(" | ")}.`);

  const cH = ctx?.coaches?.home?.coach;
  const cA = ctx?.coaches?.away?.coach;
  if (cH && cA) {
    const fH = ctx?.lineup?.home?.formation || "4-3-3";
    const fA = ctx?.lineup?.away?.formation || "4-3-3";
    facts.push(
      `Дуэль тренеров: ${cH.name} (${hName}, схема ${fH}, стиль «${cH.styleTitle || cH.style}») против ${inflectRuPerson(cA.name, "gen")} (${aName}, схема ${fA}, стиль «${cA.styleTitle || cA.style}»).`
    );
  }

  const hRef = ctx?.refereeCrew?.head;
  if (hRef?.name) {
    const statLine = Number(hRef.matches || 0) > 0
      ? `(${hRef.matches} игр, ${hRef.yellows || 0} ЖК, ${hRef.reds || 0} КК, ${hRef.penalties || 0} пенальти)`
      : "(дебютный матч в этом сезоне симуляции)";
    facts.push(`Судейский штрих: главный арбитр ${hRef.name}${hRef.city ? ` (г. ${hRef.city})` : ""} ${statLine}${ctx.refereeCrew?.var ? `; на ВАР — ${ctx.refereeCrew.var}` : ""}.`);
  }

  if (ctx?.weather) {
    facts.push(`Условия игры на стадионе «${ctx.stadium || "арена"}»: ${ctx.weather}.`);
  }

  return facts.slice(0, 10);
}

export function buildVarPauseCommentaryBeat(
  cur: any,
  nxt: any,
  ctx: any,
  beatIdx: number,
  totalBeats: number,
  usedTexts?: Set<string>
) {
  const curLow = `${cur?.text || ""}`.toLowerCase();
  const combined = `${cur?.text || ""} ${nxt?.text || ""}`.toLowerCase();
  const hName = ctx?.sides?.home?.name || "хозяева";
  const aName = ctx?.sides?.away?.name || "гости";
  const hClubGen = inflectRuClub(hName, "gen");
  const aClubGen = inflectRuClub(aName, "gen");
  const hCoach = ctx?.coaches?.home?.coach?.name || `тренер ${hClubGen}`;
  const aCoach = ctx?.coaches?.away?.coach?.name || `тренер ${aClubGen}`;
  const headRef = ctx?.refereeCrew?.head?.name || "главный арбитр";
  const headRefGen = headRef === "главный арбитр" ? "главного арбитра" : inflectRuPerson(headRef, "gen");
  const varRef = ctx?.refereeCrew?.var || "видеоассистент";
  const varRefInst = varRef === "видеоассистент" ? "видеоассистентом" : inflectRuPerson(varRef, "inst");
  const booth = ctx?.commentatorBooth || resolveMatchCommentatorBooth({});
  const leadName = booth?.lead?.shortName || "Комментатор";
  const coName = booth?.duo && booth?.co ? booth.co.shortName : null;
  const speakerA = leadName;
  const speakerB = coName || leadName;

  const playerHint = cur?.players?.[0] || nxt?.players?.[0] || "";
  const playerGen = playerHint ? inflectRuPerson(playerHint, "gen") : "";
  const playerInst = playerHint ? inflectRuPerson(playerHint, "inst") : "";
  const isMon = /монит|экран|бровк/i.test(curLow);
  const isOffside = /офсайд|лини|вне\s+игр/i.test(combined);
  const isHand = /рукой|рук[аеуо]|локт|кист/i.test(combined);
  const isRed = /красн|удален|груб|шипами|стык|прям/i.test(combined);
  const isPen = /пенальти|штрафн|точк|паден|симул|нырок/i.test(combined);

  const poolOffside = [
    { type: "commentator_intro", speaker: speakerA, text: `Смотрим стоп-кадр в момент передачи${playerGen ? ` — бутса ${playerGen} выглядит на одной линии с пяткой крайнего защитника, по-моему, эпизод чистый!` : " — на мой взгляд, атакующий удержался на грани, подождём вердикт."}` },
    { type: "commentator_intro", speaker: speakerB, text: `Обратите внимание не только на бьющего, но и на открывание в центре штрафной: мешает ли игрок вратарю реагировать по мячу? Очень пограничный эпизод для судейской бригады.` },
    { type: "crowd", speaker: speakerA, text: `Трибуны гудят в нетерпении: пока ${varRef} сверяет точку касания и положение защитников, капитаны ${hClubGen} и ${aClubGen} не отходят от ${headRefGen}.` },
    { type: "var", speaker: speakerA, text: `На повторе с центральной камеры проверяют сразу два нюанса: момент отрыва мяча от ноги пасующего и возможное промежуточное касание защитника.` },
    { type: "tactical_note", speaker: speakerB, text: `Линия обороны рискнула с искусственным офсайдом, но один лишний шаг к своим воротам разрушил синхронность — всё решит один кадр.` }
  ];

  const poolHand = [
    { type: "commentator_intro", speaker: speakerB, text: `Давайте честно: рука отставлена в сторону, площадь тела увеличена — по нынешним трактовкам всё идёт к пенальти, хотя дистанция до удара была крошечной.` },
    { type: "commentator_intro", speaker: speakerA, text: `А с камеры из-за ворот заметно, что мяч чиркнул сначала по бедру и только потом задел прижатый локоть! Очень любопытно, какую трактовку выберет ${headRef}.` },
    { type: "var", speaker: speakerA, text: `${varRef} пересматривает момент в замедленном режиме, чтобы понять: опорная это рука в подкате или неестественный барьер.` },
    { type: "crowd", speaker: speakerA, text: `Игроки обеих команд обступили арбитра и активно жестикулируют — свист и аплодисменты на стадионе сменяют друг друга.` }
  ];

  const poolPen = [
    { type: "commentator_intro", speaker: speakerB, text: `Крупный план из-за ворот${playerInst ? ` по дуэли с ${playerInst}` : ""} очень красноречив: ощущение, что форвард сам зацепился носком за уже стоявшую ногу соперника — повод отменить точку есть!` },
    { type: "commentator_intro", speaker: speakerA, text: `А мне в динамике показалось иначе: колено защитника перекрывает траекторию рывка — ждём, устоит ли первоначальная оценка ${headRefGen}!` },
    { type: "crowd", speaker: speakerA, text: `${hCoach} и ${aCoach} на эмоциях спорят с резервным арбитром у технической зоны, трибуны недовольно шумят.` },
    { type: "var", speaker: speakerA, text: `${varRef} проверяет две вещи: где именно начался контакт — на линии штрафной или до неё — и не было ли фола в начале этой атаки.` },
    { type: "tactical_note", speaker: speakerA, text: `Пока тянется пауза, вратари общаются с защитниками, а штатные пенальтисты уже переглядываются у штрафной.` }
  ];

  const poolRed = [
    { type: "commentator_intro", speaker: speakerB, text: `На замедленном повторе любой подкат выглядит пугающе, но посмотрите на ногу: он стелется по газону и убирает шипы в последний момент — скорее это жёлтая, а не удаление.` },
    { type: "commentator_intro", speaker: speakerA, text: `А вот мне точка контакта видится слишком высоко над голеностопом — при такой скорости арбитр вполне может достать красную карточку!` },
    { type: "crowd", speaker: speakerA, text: `Вокруг ${headRefGen} кипят страсти, капитаны пытаются отвести одноклубников в стороны, чтобы не нахватать лишних карточек за споры.` },
    { type: "tactical_note", speaker: speakerA, text: `Запасные ${hClubGen} и ${aClubGen} поднялись со скамеек — возможное удаление способно перечеркнуть весь план на остаток встречи.` },
    { type: "var", speaker: speakerA, text: `Видеоассистенты во главе с ${varRefInst} оценивают интенсивность стыка: шла ли нога прямой с риском травмы или это жёсткое игровое столкновение.` }
  ];

  const poolMon = [
    { type: "commentator_intro", speaker: speakerA, text: `${headRef} подошёл к экрану у боковой линии — прямо сейчас он сравнивает обычную скорость эпизода и стоп-кадр касания.` },
    { type: "commentator_intro", speaker: speakerB, text: `По тому, как долго ${headRef} пересматривает один и тот же ракурс, рискну предположить: решение сейчас может измениться!` },
    { type: "tactical_note", speaker: speakerB, text: `Пока ${headRef} изучает повтор у бровки, игроки ${hClubGen} и ${aClubGen} катают мяч коротким пасом, чтобы не остыть.` },
    { type: "crowd", speaker: speakerA, text: `Решающие секунды у монитора: болельщики ловят каждое движение арбитра, тренеры в напряжении ждут жеста от бровки.` },
    { type: "var", speaker: speakerA, text: `${headRef} просит прокрутить момент с другого ракурса — нужна полная ясность по первому касанию.` }
  ];

  const poolGen = [
    { type: "commentator_intro", speaker: speakerA, text: `С дальнего ракурса просматривается лёгкий контакт в спину за пару секунд до удара — любопытно, сочтут ли судьи его достаточным для свистка.` },
    { type: "commentator_intro", speaker: speakerB, text: `В динамике эпизод казался абсолютно игровым, без криминала — тем интереснее, что именно проверяет сейчас бригада на повторе.` },
    { type: "crowd", speaker: speakerA, text: `Трибуны по-разному встречают затянувшуюся паузу: одна часть стадиона свистит, другая скандирует кричалки.` },
    { type: "var", speaker: speakerA, text: `${varRef} уточняет по радиосвязи детали предшествующей фазы атаки и точку возможного нарушения.` },
    { type: "tactical_note", speaker: speakerB, text: `Обе команды используют паузу как мини-тайм-аут: защитники получают персональные подсказки от тренеров у бровки.` }
  ];

  const pool = isMon
    ? poolMon
    : isOffside
      ? poolOffside
      : isHand
        ? poolHand
        : isRed
          ? poolRed
          : isPen
            ? poolPen
            : poolGen;
  const fallbackPool = [...pool, ...poolGen, ...poolMon, ...poolPen, ...poolOffside, ...poolHand];
  const startIdx = Math.abs(Math.round((cur?.min || 1) * 11 + (cur?.sec || 0) * 3 + beatIdx * 5 + totalBeats)) % pool.length;
  let picked = pool[startIdx];
  if (usedTexts) {
    let foundUnused = null;
    for (let k = 0; k < pool.length; k++) {
      const cand = pool[(startIdx + k) % pool.length];
      if (!usedTexts.has(cand.text)) {
        foundUnused = cand;
        break;
      }
    }
    if (foundUnused) {
      picked = foundUnused;
    } else {
      const anyUnused = fallbackPool.find((x) => !usedTexts.has(x.text));
      if (anyUnused) picked = anyUnused;
    }
    usedTexts.add(picked.text);
  }
  const out: any = {
    type: picked.type,
    team: "none",
    players: [],
    pids: [],
    text: picked.text,
    varPause: true
  };
  if (booth?.duo && picked.speaker) out.speaker = picked.speaker;
  return out;
}

export function buildCommentatorPromptBlock(ctx: any, mode: "full" | "light" = "full"): string {
  const booth: CommentatorBooth = ctx?.commentatorBooth || resolveMatchCommentatorBooth({});
  const disc: DisciplinaryProfile = ctx?.disciplinaryProfile || buildDisciplinaryProfile(ctx, false, false, false);
  const facts: string[] = Array.isArray(ctx?.broadcastFacts) ? ctx.broadcastFacts : [];
  const supportsVar = ctx?.supportsVar !== undefined ? !!ctx.supportsVar : !!ctx?.refereeCrew?.var;

  const lines: string[] = [];
  lines.push(`═══ ЖИВАЯ ТРАНСЛЯЦИЯ: КОММЕНТАТОРЫ, ИНТРИГА, ФАКТЫ${supportsVar ? " И ВАР" : ""} ═══`);
  if (booth.duo && booth.co) {
    lines.push(
      `А. КАБИНА КОММЕНТАТОРОВ (ПОЛНОЦЕННЫЕ НАПАРНИКИ, а не «ведущий + гость в студии»): в эфире работают ${booth.lead.name} (${booth.lead.roleTitle}) и ${booth.co.name} (${booth.co.roleTitle}).`
    );
    lines.push(`• Голос ${booth.lead.shortName}: ${booth.lead.styleSummary} Стиль: ${booth.lead.speechRules}`);
    lines.push(`• Голос ${booth.co.shortName} (второй голос в кабине): ${booth.co.styleSummary} Стиль: ${booth.co.speechRules}`);
    lines.push(
      `• КАК ОНИ РАБОТАЮТ ВМЕСТЕ: Это два живых напарника у микрофонов в одной кабине! ${booth.lead.shortName} ведёт основной темп и атаки, ${booth.co.shortName} живо подхватывает эпизод, разбирает стыки, перестроения${supportsVar ? ", VAR" : ""} и подбрасывает факты. Указывай поле "speaker": "${booth.lead.shortName}" или "${booth.co.shortName}", но НИКОГДА не дублируй фамилию комментатора внутри самого "text" (НЕ пиши «${booth.lead.shortName}: ...» или «${booth.lead.shortName} отмечает...», просто сразу пиши живую реплику от первого лица!).`
    );
  } else {
    lines.push(`А. КОММЕНТАТОР МАТЧА: ${booth.lead.name} (${booth.lead.roleTitle}).`);
    lines.push(`• Фирменный стиль: ${booth.lead.styleSummary}`);
    lines.push(`• Как говорить: ${booth.lead.speechRules}`);
    lines.push(
      `• Ориентир интонации ${booth.lead.shortName}: «${booth.lead.soloSample}». Держи его живой авторский голос весь матч от первой до последней минуты — без обращения к самому себе в третьем лице и без канцеляризмов!`
    );
  }

  lines.push(``);
  lines.push(`Б. ЖИВОЙ ЯЗЫК, ИНТРИГА И НАПРЯЖЕНИЕ НА ОПАСНЫХ МОМЕНТАХ (ОБЯЗАТЕЛЬНО!):`);
  lines.push(
    `• СТРОГИЙ ЗАПРЕТ НА СПОЙЛЕРЫ ДО ИСХОДА ЭПИЗОДА: В событиях "pass", "dribble", "freekick", "corner", "penalty" и особенно "shot" ЗАПРЕЩЕНО заранее раскрывать или намекать, чем закончится атака! В "shot" НЕЛЬЗЯ писать «точно по центру», «прямо в руки вратарю», «выше створа», «мимо ворот», «удар в штангу» или «неудачная попытка». Событие "shot" должно обрываться на пике напряжения в полёте мяча («Замахивается из-за штрафной — мощнейший выстрел под перекладину!», «С левой выкручивает в дальний угол — замер стадион!»), а между "shot" и развязкой ("goal" / "save" / "miss" / "post" / "tackle") ставь 3–5 игровых секунд разрыва!`
  );
  lines.push(
    `• ЗАПРЕЩЕНО повторять подряд однотипные конструкции вроде «Игрок Х отдал пас игроку Y», «Опасный момент у ворот», «Футболист пробил по воротам», «Нарушает правила против». Меняй синтаксис в каждом событии: то деталь борьбы корпуса в корпус, то жест тренера у бровки, то шум трибун, то обрыв мысли на перехвате («Режет угол, качнув защитника… нет, ставят корпус!»). Пиши безупречным грамотным русским языком с правильными падежами имён и названий клубов!`
  );
  lines.push(
    `• События на поле должны течь естественно: борьба за подбор, перевод с фланга на фланг, высокий прессинг, ошибки при приёме под давлением, мелкие остановки игры. Избегай искусственных фраз вроде «Матч подзавис» или «Наш со-комментатор уверен...».`
  );

  lines.push(``);
  lines.push(`В. РЕАЛИСТИЧНОСТЬ ФОЛОВ, ЖЁЛТЫХ И КРАСНЫХ КАРТОЧЕК (${disc.tier.toUpperCase()}):`);
  lines.push(`• Настрой судейства на эту игру: ${disc.refMood}`);
  lines.push(`• Ориентир фолов на весь матч: ${disc.foulsTarget} (${disc.lightFoulRatioNote}).`);
  lines.push(
    `• ОБЫЧНЫЕ МЕЛКИЕ ФОЛЫ БЕЗ КАРТОЧКИ (~80% всех фолов!): обязательно показывай обычные рабочие нарушения без ЖК — лёгкий толчок в спину при приёме, зацеп за пятку на развороте, задержка за плечо в середине поля, неаккуратная накладка в борьбе за ничейный мяч, высоко поднятая нога, фол в атаке при верховой борьбе. Для таких эпизодов используй "foul" (и иногда "verbal_warning"), БЕЗ последующего события "yellow"!`
  );
  lines.push(`• Ориентир жёлтых карточек: ${disc.yellowTarget}.`);
  lines.push(`• ${disc.redRule}`);
  lines.push(
    `• ТЕХНИЧЕСКАЯ ЗОНА И СКАМЕЙКА ЗАПАСНЫХ (РЕДКО!): ${disc.staffBenchRule} Для главного тренера или члена штаба указывай в JSON "players": [], "person": "Точное Имя Фамилия", "role": "head" | "staff"; для запасного игрока со скамейки — "players": ["Точное Имя Фамилия со скамейки"]. Дисквалифицированным тренерам и сотрудникам штаба карточки не выдавай — их нет у бровки.`
  );

  if (mode === "full") {
    lines.push(``);
    if (supportsVar) {
      lines.push(`Г. УНИКАЛЬНОСТЬ ВАР И ЖИВОЙ РАЗБОР КОММЕНТАТОРАМИ (БЕЗ ШАБЛОННЫХ ФРАЗ):`);
      lines.push(
        `• ЗАПРЕЩЕНО повторять клише вроде «прикладывает палец к наушнику» или «крутят повторы с разных камер»! Каждый инцидент ВАР описывай по-своему — через живые детали самого момента (отскок от бедра в руку, касание мяча носком до контакта, перекрытие обзора киперу, точка попадания шипов, фол в начале голевой фазы, линия штрафной).`
      );
      lines.push(
        `• ОБЯЗАТЕЛЬНЫЙ РАЗБОР КОММЕНТАТОРАМИ И ПРАВО НА ОШИБКУ: во время паузы ВАР комментаторы сами детально разбирают спорный момент (что они видят на стоп-кадре и под каким углом) и озвучивают СВОЮ смелую оценку ДО вердикта арбитра! Причём их мнение НЕ обязано быть правильным — примерно в 35–45% случаев комментатор (или один из напарников в споре) ошибается в прогнозе, а после решения судьи честно реагирует в эфире («Признаю, я был уверен в пенальти, а с ракурса из-за ворот видно касание мяча!»).`
      );
      lines.push(
        `• Чередуй разные сценарии VAR-динамики:`
      );
      lines.push(
        `  1) Тихая быстрая проверка без длинной остановки (гол засчитан после короткой паузы в центре поля, либо мелкий спор разрешён без похода к экрану).`
      );
      lines.push(
        `  2) Проверка и ПОДТВЕРЖДЕНИЕ решения арбитра (гол остаётся в силе — мяч задел плечо/грудь; или пенальти не назначен — защитник сыграл в мяч; или исходная ЖК оставлена без красной).`
      );
      lines.push(
        `  3) Отмена гола по уникальной причине (сантиметровый офсайд плеча/буцы, пассивный офсайд с помехой вратарю, случайная рука автора гола, фол в отборе за 10–15 сек до взятия ворот).`
      );
      lines.push(
        `  4) Пересмотр у монитора в обе стороны: назначен пенальти / редкая КК ИЛИ наоборот отменён пенальти (+ возможная ЖК за симуляцию) / отменена прямая красная с заменой на жёлтую.`
      );
      lines.push(
        `• Во многих спокойных матчах обходись 0–1 вмешательством ВАР; 2 длинные проверки — редкость.`
      );
    } else {
      lines.push(`Г. СУДЕЙСТВО БЕЗ СИСТЕМЫ VAR (В ЭТОМ ТУРНИРЕ ВАР НЕТ!):`);
      lines.push(
        `• НА ЭТОМ МАТЧЕ ОТСУТСТВУЕТ СИСТЕМА VAR! Строго ЗАПРЕЩЕНО создавать события "type": "var", упоминать видеоассистентов, комнату ВАР, походы судьи к монитору у бровки или ожидание видеоповтора/рисования линий.`
      );
      lines.push(
        `• Все спорные эпизоды (офсайды по флажку бокового арбитра, падения в штрафной, рука, грубые стыки) главный судья и помощники решают САМИ вживую прямо на поле. Сразу фиксируй окончательное решение судьи в игре (отмена гола по флажку лайнсмена через "offside" / "foul", назначенный или не назначенный пенальти, возможная судейская ошибка через "ref_error"), а комментаторы обсуждают эпизод уже по трансляционным повторам без пауз ВАР.`
      );
    }
  }

  const controversy = ctx?.refereeControversy || buildRefereeControversyPlan(ctx);
  lines.push(``);
  lines.push(`Г.1. СПОРНЫЕ МОМЕНТЫ И СУДЕЙСКИЕ ОШИБКИ (БАЛАНС ~1–5 ОШИБОК НА ВЕСЬ ТУР, БЕЗ ПЕРЕБОРА!):`);
  if (controversy.targetErrors > 0) {
    lines.push(
      `• ПЛАН НА ЭТОТ МАТЧ: допусти ${controversy.targetErrors === 1 ? "РОВНО 1 реальную судейскую ошибку" : "1–2 реальные судейские ошибки (строго не больше 2!)"} с типом "ref_error". НЕ превращай матч в цирк — только реалистичный футбольный просчёт (незамеченный фол/толчок в штрафной, неверно зафиксированный офсайд при опасном выходе, спорный угловой/штрафной у ворот, пропущенная очевидная ЖК/2-я ЖК — что ВАР не может отменить или когда ВАР промолчал${supportsVar ? "" : ", либо ошибочный пенальти без ВАР"}).`
    );
  } else {
    lines.push(
      `• ПЛАН НА ЭТОТ МАТЧ: грубых судейских ошибок "ref_error" в этой игре НЕ делай (0 событий "ref_error") — судейская бригада в итоге справляется с ключевыми моментами.`
    );
  }
  if (controversy.controversialAppeals) {
    lines.push(
      `• ОБЯЗАТЕЛЬНЫЕ ПОГРАНИЧНЫЕ СПОРЫ В ЭФИРЕ: добавь 1–2 горячих, неоднозначных стыка или падения в штрафной / на границе линии, когда атакующие бурно просят пенальти или карточку, трибуны свистят, скамейка закипает, а комментаторы спорят на повторе (но без лишних "ref_error", если лимит по этому матчу исчерпан).`
    );
  }
  lines.push(
    `• ПРАВИЛО ДЛЯ "ref_error": поле "team" ("home" или "away") в событии "ref_error" — это команда, В ПОЛЬЗУ КОТОРОЙ ошибся судья (например, если судья НЕ поставил чистый пенальти в ворота гостей или простил их защитника, ставь "team": "away" — именно гости получили выгоду; если ошибочно поставил штрафной/пенальти в пользу хозяев — ставь "team": "home"). Максимум 2 "ref_error" за весь матч!`
  );

  if (facts.length) {
    lines.push(``);
    lines.push(`Д. ИНТЕРЕСНЫЕ ФАКТЫ ДЛЯ ЖИВОГО ЭФИРА (используй в паузах, типом "fact", "tactical_note" или вплетая в комментарий):`);
    for (const fct of facts) {
      lines.push(`• ${fct}`);
    }
    lines.push(
      mode === "full"
        ? `• Вставь 2–4 события с типом "fact" (или органично вплети факты в комментарий во время пауз, аута, подготовки к стандарту или спокойного отрезка). Никогда не выдумывай статистику не из контекста!`
        : `• Упомяни в заметке (note) или ключевых событиях 1–2 реальных факта из списка выше (предыстория, серия, лидеры).`
    );
  }

  return lines.join("\n");
}

// ---------- Rich Fallback Phrases (when LLM is unavailable or fails) ----------

interface RuNamesPack {
  nom: string;
  gen: string;
  dat: string;
  acc: string;
  inst: string;
}

function packPerson(n: string): RuNamesPack {
  return {
    nom: n,
    gen: inflectRuPerson(n, "gen"),
    dat: inflectRuPerson(n, "dat"),
    acc: inflectRuPerson(n, "acc"),
    inst: inflectRuPerson(n, "inst")
  };
}

function packClub(c: string): RuNamesPack {
  return {
    nom: c,
    gen: inflectRuClub(c, "gen"),
    dat: inflectRuClub(c, "dat"),
    acc: inflectRuClub(c, "acc"),
    inst: inflectRuClub(c, "inst")
  };
}

const LIGHT_FOUL_TEMPLATES: Array<(f: RuNamesPack, v: RuNamesPack) => string> = [
  (f, v) => `${f.nom} слегка подталкивает ${v.acc} в спину в борьбе за верх — обычный рабочий свисток в центре поля.`,
  (f, v) => `Опоздал на полшага ${f.nom} и цепляет ${v.acc} за бутсу на развороте — арбитр фиксирует фол без карточки.`,
  (f, v) => `${f.nom} придерживает ${v.acc} за футболку, срывая первый пас — фол в середине поля, играем дальше.`,
  (f, v) => `${f.nom} ставит корпус чуть жёстче положенного и останавливает прорыв ${v.gen} — тактический фол на бровке.`,
  (f, v) => `Небольшая накладка со стороны ${f.gen} в стыке против ${v.gen} — судья уверенно указывает на точку штрафного.`,
  (f, v) => `${f.nom} слишком высоко поднимает ногу в борьбе за подбор рядом с ${v.inst} — свободный удар без предупреждения.`,
  (f, v) => `Фол в атаке: ${f.nom} помогает себе руками в единоборстве против ${v.gen} — мяч переходит обороняющимся.`,
  (f, v) => `Мелкий зацеп у боковой линии: ${f.nom} задевает ${v.acc} по голеностопу, но без всякого злого умысла.`
];

const YELLOW_FOUL_TEMPLATES: Array<(f: RuNamesPack, v: RuNamesPack) => string> = [
  (f, v) => `${f.nom} стелется в запоздалом подкате и сбивает ${v.acc}, срывая быструю контратаку — верная жёлтая!`,
  (f, v) => `${f.nom} откровенно прихватывает ${v.acc} за плечо на свободном пространстве — арбитр сразу лезет в карман!`,
  (f, v) => `Жёсткий стык на скорости: ${f.nom} не успевает к мячу и врезается в ${v.acc} на подступах к штрафной.`,
  (f, v) => `Грубоватый наклад со стороны ${f.gen} против ${v.gen} на фланге — судья тут же останавливает встречу!`
];

type PassTemplateFn = (p1: RuNamesPack, p2: RuNamesPack, t: RuNamesPack, o: RuNamesPack) => string;

const GENERIC_PASS_VARIANTS: PassTemplateFn[] = [
  (p1, p2, t) => `${p1.nom} аккуратно уходит от прессинга и находит ${p2.acc} между линиями — ${t.nom} наращивает давление.`,
  (p1, p2, t) => `Спокойный контроль от ${t.gen}: ${p1.nom} переводит мяч на фланг на ${p2.acc}, заставляя оборону смещаться.`,
  (p1, p2) => `${p1.nom} ставит корпус, сохраняет мяч под давлением и отдаёт точный короткий пас на ${p2.acc}.`,
  (p1, p2, _t, o) => `${p1.nom} бросает мяч по бровке на ход ${p2.dat} — крайние защитники ${o.gen} тут же сужают зону.`,
  (p1, p2, t) => `Своевременная скидка в касание: ${p1.nom} выводит ${p2.acc} на свободное пространство — ${t.nom} ускоряется!`,
  (p1, p2) => `${p1.nom} смещается к центру и длинной передачей переводит вектор атаки на противоположный край, где открывается ${p2.nom}.`
];

const PASS_TEMPLATES: Record<string, PassTemplateFn[]> = {
  naguchev: [
    (p1, p2, t) => `${p1.nom} выкручивается из-под опеки и тут же бросает мяч вперёд на ${p2.acc} — ${t.nom} заводит темп!`,
    (p1, p2, t) => `Смотрите, как тонко ${p1.nom} вырезает передачу по бровке на ${p2.acc} — у кромки тренеры ${t.gen} активно подсказывают!`,
    (p1, p2, t) => `${p1.nom} мягким касанием отыгрывается с ${p2.inst}, и ${t.nom} уже разворачивает атаку на противоположный край.`,
    (p1, p2) => `Ох, красиво! ${p1.nom} качнул опекуна на месте и покатил в свободную зону на ${p2.acc}!`,
    (p1, p2, t) => `Передача в недодачу не сбивает темп — ${p2.nom} добирается до мяча после паса ${p1.gen} и тащит атаку ${t.gen} дальше.`
  ],
  genich: [
    (p1, p2, t) => `${p1.nom} грамотно прикрывает мяч корпусом и выводит его из-под давления на ${p2.acc} — очень зрелое решение для ${t.gen}.`,
    (p1, p2) => `${p2.nom} здорово открылся между линиями, и ${p1.nom} без промедления вложил ему мяч точно в удобную ногу.`,
    (p1, p2, t) => `${p1.nom} прочитал смещение крайнего защитника и покатил в коридор ${p2.dat} — ${t.nom} ищет вход в штрафную.`,
    (p1, p2) => `Классическая футбольная хитрость: ${p1.nom} ложным замахом убирает соперника и спокойно катит на ${p2.acc}.`,
    (p1, p2) => `Очень важное первое касание от ${p1.gen} — разворачивается и в темп подключает ${p2.acc} на правом полуфланге.`
  ],
  shnyakin: [
    (p1, p2, t) => `${p1.nom} находит свободным ${p2.acc} в полуфланге — у ${t.gen} сейчас именно через эту зону идёт основная острота.`,
    (p1, p2) => `Неторопливый перепас: ${p1.nom} возвращает мяч ${p2.dat}, команда собирается с мыслями и ищет брешь в блоке.`,
    (p1, p2) => `${p1.nom} диагональю переводит игру на ${p2.acc}, заставляя оборону соперника смещаться по ширине поля.`,
    (p1, p2, t) => `А вот это уже любопытно: ${p1.nom} прорезает первую линию прессинга пасом на ${p2.acc} — ${t.nom} набирает обороты!`,
    (p1, p2) => `${p1.nom} не спешит с навесом и аккуратно сбрасывает под второй темп набегающему ${p2.dat}.`
  ],
  minin: [
    (p1, p2, t) => `${p1.nom} через короткую стенку с ${p2.inst} отрезает первую линию прессинга — ${t.nom} планомерно забирает территорию.`,
    (p1, p2) => `${p1.nom} опускается в опорную зону, принимает мяч и переводит в левый полуфланг на ${p2.acc}.`,
    (p1, p2, t) => `${t.nom} выстраивает позиционное наступление: ${p1.nom} и ${p2.nom} методично раскачивают оборонительный блок.`,
    (p1, p2, _t, o) => `Тонкий перевод от ${p1.gen} на край к ${p2.dat}: компактность ${o.gen} впервые в эпизоде трещит по швам.`,
    (p1, p2) => `${p1.nom} вытягивает на себя двоих и вовремя сбрасывает освободившемуся ${p2.dat}.`
  ],
  cherdantsev: [
    (p1, p2, t) => `${p1.nom} разгоняет атаку! Точный пас вперёд на ${p2.acc} — ${t.nom} начинает давить на подступах к штрафной!`,
    (p1, p2) => `${p1.nom} ищет обострение, катит мяч на ход ${p2.dat} — трибуны сразу взрываются шумом!`,
    (p1, p2, t) => `Вязкая борьба за центр, ${p1.nom} выцарапывает мяч и подключает ${p2.acc} — ${t.nom} набирает ход!`,
    (p1, p2) => `Подача на край? Нет, ${p1.nom} хитро низом находит ${p2.acc} перед самой штрафной — сейчас станет жарко!`,
    (p1, p2) => `Быстрый выход из обороны: ${p1.nom} длинной передачей отправляет в забег ${p2.acc}!`
  ],
  trushechkin: [
    (p1, p2, t) => `${p1.nom} мягко опускает мяч на газон и отправляет его вдоль поля к ${p2.dat} — дышит атака ${t.gen}.`,
    (p1, p2) => `Спокойный обмен передачами между ${p1.inst} и ${p2.inst}: пауза в темпе, где каждый ждёт неосторожного шага соперника.`,
    (p1, p2, t) => `${p1.nom} чувствует свободное пространство на краю и отправляет туда ${p2.acc} — рисунок ${t.gen} выстраивается неспешно.`,
    (p1, p2) => `Влажный газон ускоряет мяч — ${p1.nom} чувствует отскок и стелящейся передачей находит ${p2.acc}.`,
    (p1, p2) => `Мягкий, почти невесомый пас ${p1.gen} за спину крайнему защитнику — ${p2.nom} уже набирает скорость!`
  ],
  aksenov: [
    (p1, p2, t) => `${p1.nom} вырывается из жёсткой опеки и успевает сунуть мяч на ${p2.acc} — ${t.nom} не уступает в стыках.`,
    (p1, p2) => `${p1.nom} и ${p2.nom} вдвоём выходят из-под плотного прессинга на фланге, не давая защитнику шанса на перехват.`,
    (p1, p2, t) => `${p1.nom} отправляет мяч вперёд на ${p2.acc}, заставляя защитников пятиться лицом к своим воротам — ${t.nom} добавляет в движении.`,
    (p1, p2) => `Выигранный подбор в середине: ${p1.nom} сразу сбрасывает на ${p2.acc}, не дожидаясь свистка и не теряя темп.`,
    (p1, p2) => `${p1.nom} выдерживает давление корпус в корпус и точным тычком запускает по бровке ${p2.acc}.`
  ],
  mossakovsky: [
    (p1, p2, t) => `${p1.nom} моментально вводит мяч в свободный коридор на ${p2.acc} — скамейка ${t.gen} требует ещё быстрее поднимать темп!`,
    (p1, p2) => `Чёткая комбинация на третьем: ${p1.nom} сбрасывает на ${p2.acc}, пока запасные вдоль бровки внимательно следят за игрой.`,
    (p1, p2, t) => `${p1.nom} разворачивает атаку с правого края на ${p2.acc} — у ${t.gen} появляется оперативный простор на бровке.`,
    (p1, p2) => `Быстрый переход через середину: ${p1.nom} в касание отыгрывает ${p2.dat}, отрезая двоих прессингующих.`,
    (p1, p2, _t, o) => `${p1.nom} аккуратно катит поперёк на ${p2.acc}, вынуждая оборону ${o.gen} перестраиваться на ходу.`
  ],
  netsenko: [
    (p1, p2, t) => `${p1.nom} отрезает двоих проникающим пасом на ${p2.acc} в полуфланг — геометрия атаки ${t.gen} сейчас работает чётко.`,
    (p1, p2) => `${p1.nom} и ${p2.nom} разыгрывают треугольник на правом краю, вытягивая крайнего защитника из линии.`,
    (p1, p2, t) => `Асимметричный выход от ${t.gen}: ${p1.nom} смещается в центр и включает в свободной зоне ${p2.acc}.`,
    (p1, p2) => `Грамотный перевод ширины: ${p1.nom} через середину находит на противоположном фланге открытого ${p2.acc}.`,
    (p1, p2) => `${p1.nom} меняет темп билдапа и запускает продольную передачу в ноги ${p2.dat}.`
  ],
  zhichkin: [
    (p1, p2, t) => `Плотный темп от ${t.gen}: ${p1.nom} первым касанием разворачивает атаку налево на ${p2.acc}.`,
    (p1, p2) => `${p1.nom} переводит мяч к штрафной на ${p2.acc} — защитникам приходится быстро садиться к воротам.`,
    (p1, p2) => `Точная скрытая передача ${p1.gen} на ${p2.acc} — линия обороны чуть провалилась на переходе.`,
    (p1, p2, t) => `${p1.nom} набирает скорость в центре и выкатывает на край ${p2.dat} — ${t.nom} усиливает нажим.`,
    (p1, p2) => `В касание возвращает мяч ${p1.nom} партнёру, и ${p2.nom} уже примеряется к подаче в штрафную.`
  ],
  zhuravel: [
    (p1, p2, t) => `Вот это интересно: ${p1.nom} нестандартно пяткой оставляет мяч ${p2.dat}, и у ${t.gen} сразу появляется пространство!`,
    (p1, p2) => `${p1.nom} находит ${p2.acc} на краю, успев краем глаза поймать подсказку с бровки — очень живо смотрится связка.`,
    (p1, p2, t) => `Неожиданный пас через центр от ${p1.gen} на ${p2.acc}: защитники такого розыгрыша от ${t.gen} точно не ждали!`,
    (p1, p2) => `${p1.nom} в касание перебрасывает мяч через ногу соперника прямо на ход ${p2.dat}.`,
    (p1, p2) => `Лёгкий дриблинг на месте и мягкий пас: ${p1.nom} подключает ${p2.acc} на подступах к штрафной.`
  ],
  melamed: [
    (p1, p2, t) => `${p1.nom} без всякой суеты катит на ${p2.acc} — ${t.nom} уверенно контролирует середину поля.`,
    (p1, p2) => `Лёгкий обыгрыш в стенку между ${p1.inst} и ${p2.inst}: изящно, но главное — мяч продвинулся на двадцать метров.`,
    (p1, p2) => `${p1.nom} посмотрел в одну сторону, а отдал в другую — ${p2.nom} получает мяч на абсолютно чистом пространстве!`,
    (p1, p2, t) => `Пауза на мяче от ${p1.gen}, затем резкое ускорение пасом на ${p2.acc} — ${t.nom} хорошо чувствует момент.`,
    (p1, p2) => `${p1.nom} выводит мяч из-под двойного прессинга и аккуратно доверяет его ${p2.dat}.`
  ],
  durasov: [
    (p1, p2, t) => `${p1.nom} ускоряет перевод на ${p2.acc}, и ${t.nom} на хорошей скорости пересекает центральный круг!`,
    (p1, p2) => `Без лишних касаний ${p1.nom} выводит ${p2.acc} на свободный край — отличный ритм перехода!`,
    (p1, p2, t) => `Контратака набирает ход: ${p1.nom} первым же касанием бросает в прорыв ${p2.acc} — трибуны встают!`,
    (p1, p2) => `${p1.nom} мгновенно развернулся лицом к воротам и покатил на третьего — ${p2.nom} уже разгоняется по флангу.`,
    (p1, p2, _t, o) => `Три в три вылетают игроки после передачи ${p1.gen} на ${p2.acc} — оборона ${o.gen} откатывается назад!`
  ],
  loginov: [
    (p1, p2, t) => `${p1.nom} надёжно контролирует мяч и подключает ${p2.acc} на левом полуфланге — ${t.nom} ищет подход к штрафной.`,
    (p1, p2) => `Грамотный розыгрыш через центр: ${p1.nom} переводит на ${p2.acc}, сохраняя баланс в опорной зоне.`,
    (p1, p2, t) => `${p1.nom} не рискует в плотной зоне и спокойно переводит налево к ${p2.dat} — ${t.nom} готовит новую волну.`,
    (p1, p2) => `Осторожно, но точно: ${p1.nom} находит ${p2.acc} между двумя защитниками на границе последней трети.`,
    (p1, p2) => `Уверенный контроль в исполнении ${p1.gen} — короткий пас на ${p2.acc} сбивает стартовый прессинг соперника.`
  ],
  klark: [
    (p1, p2, t) => `${p1.nom} уверенно просит мяч, получает и переводит на ${p2.acc} — видно, как команда поймала спокойный ритм.`,
    (p1, p2, t) => `${p1.nom} подбадривает партнёров жестом и находит передачей ${p2.acc} — у ${t.gen} сейчас живой рабочий настрой.`,
    (p1, p2) => `${p1.nom} на характере цепляется за трудный мяч и точно сбрасывает на набегающего ${p2.acc}.`,
    (p1, p2, t) => `Поддержка со скамейки заряжает бровку: ${p1.nom} ускоряет фланг передачей на ${p2.acc}, ${t.nom} смелее идёт вперёд.`,
    (p1, p2) => `${p1.nom} в одно касание играет через ${p2.acc} — чувствуется хорошая сыгранность в этой связке.`
  ],
  pirozhkov: [
    (p1, p2, t) => `${p1.nom} в трудовой борьбе проталкивает мяч к ${p2.dat} — в таких играх каждое точное действие на вес золота.`,
    (p1, p2) => `Неторопливый, но осмысленный выход из обороны: ${p1.nom} находит ${p2.acc} в свободной зоне.`,
    (p1, p2, t) => `${p1.nom} снимает давление на мяч точным переводом на ${p2.acc} — ${t.nom} цепляется за инициативу.`,
    (p1, p2) => `Дальний заброс в исполнении ${p1.gen}: ${p2.nom} успевает принять на грудь и укрыть мяч корпусом.`,
    (p1, p2) => `${p1.nom} аккуратно разыгрывает накоротке с ${p2.inst}, выманивая прессинг ближе к центральному кругу.`
  ],
  shmelkov: [
    (p1, p2, t) => `${p1.nom} с упорством пробирается вдоль бровки и переводит на ${p2.acc} — ${t.nom} старается закрепиться на чужой половине.`,
    (p1, p2) => `${p1.nom} и ${p2.nom} цепляются за каждый мяч в середине поля, не давая сопернику забрать инициативу.`,
    (p1, p2, t) => `Самоотверженно играет ${p1.nom}: выигрывает стык и сразу катит вперёд на ${p2.acc} — ${t.nom} атакует!`,
    (p1, p2) => `Чёткий диагональный пас ${p1.gen} на левый край — ${p2.nom} принимает без лишних касаний.`,
    (p1, p2) => `${p1.nom} выдерживает плотную опеку и вовремя переадресует мяч открывшемуся ${p2.dat}.`
  ],
  ibragimov: [
    (p1, p2, t) => `${p1.nom} на характере выигрывает позицию и тут же отправляет в прорыв ${p2.acc} — трибуны заводятся!`,
    (p1, p2, t) => `Плотный темп: ${p1.nom} заряжает передачу на ${p2.acc}, ${t.nom} высоко поджимает соперника.`,
    (p1, p2) => `${p1.nom} смело идёт между двумя и выкатывает точный пас под забегание ${p2.dat}!`,
    (p1, p2, t) => `Эмоции кипят на бровке — ${p1.nom} мощным переводом подключает ${p2.acc}, ${t.nom} наращивает навал!`,
    (p1, p2) => `Выигранное единоборство от ${p1.gen}, и мяч моментально летит на фланг к ${p2.dat}.`
  ],
  ahmadov: [
    (p1, p2, t) => `${p1.nom} цепко сохраняет мяч и без задержки выводит его на ${p2.acc} — боевой темп держится на высоком уровне!`,
    (p1, p2, t) => `${p1.nom} диагональю включает ${p2.acc}, и ${t.nom} на кураже идёт вперёд под рев трибун.`,
    (p1, p2) => `Бескомпромиссная борьба: ${p1.nom} продавливает опекуна и находит ${p2.acc} перед штрафной.`,
    (p1, p2, t) => `${p1.nom} бросает свежие силы в прорыв через ${p2.acc} — давление ${t.gen} заметно усиливается.`,
    (p1, p2) => `В касание! ${p1.nom} и ${p2.nom} в два паса оставляют за спиной полузащиту соперника!`
  ]
};

export function pickCommentatorPassLine(
  commentatorId: string,
  p1: string,
  p2: string,
  tName: string,
  oppName: string,
  rVal: number,
  recentIdxRef?: { last?: number }
): string {
  const pool = PASS_TEMPLATES[commentatorId] || GENERIC_PASS_VARIANTS;
  let idx = Math.floor(rVal * pool.length) % pool.length;
  if (recentIdxRef && pool.length > 1 && recentIdxRef.last === idx) {
    idx = (idx + 1) % pool.length;
  }
  if (recentIdxRef) recentIdxRef.last = idx;
  const fn = pool[idx];
  return fn(packPerson(p1), packPerson(p2), packClub(tName), packClub(oppName));
}

export function pickRealisticFoulLine(isYellow: boolean, fName: string, vName: string, rVal: number): string {
  const pool = isYellow ? YELLOW_FOUL_TEMPLATES : LIGHT_FOUL_TEMPLATES;
  const fn = pool[Math.floor(rVal * pool.length) % pool.length];
  return fn(packPerson(fName), packPerson(vName));
}

// Non-spoiler vivid fallback templates for key attacking sequences
const SHOT_STRIKE_VARIANTS: Array<(sh: RuNamesPack, t: RuNamesPack, o: RuNamesPack) => string> = [
  (sh) => `${sh.nom} смещается с края под рабочую ногу и мощно выстреливает с дуги штрафной!`,
  (sh) => `Убирает защитника на замахе ${sh.nom} — резкий удар низом в дальний угол!`,
  (sh, _t, o) => `Подача с фланга, ${sh.nom} выпрыгивает выше всех в штрафной ${o.gen} и бьёт головой под перекладину!`,
  (sh) => `${sh.nom} подхватывает отскок в полукруге штрафной и в касание запускает мяч под штангу!`,
  (sh) => `Острый прорыв по центру — ${sh.nom} врывается на ударную позицию и плотно бьёт в угол!`,
  (sh, t) => `${sh.nom} подрабатывает себе мяч на линии штрафной и наносит хлесткий кручёный удар — замер стадион!`
];

const SAVE_VARIANTS: Array<(gk: RuNamesPack, sh: RuNamesPack) => string> = [
  (gk) => `Блестящая реакция ${gk.gen}! В акробатическом броске кончиками пальцев переводит мяч на угловой!`,
  (gk, sh) => `${gk.nom} складывается в струнку и намертво забирает плотный выстрел ${sh.gen} — аплодисменты трибун!`,
  (gk) => `Из-под самой перекладины вытаскивает этот мяч ${gk.nom}! Невероятный сейв голкипера!`,
  (gk, sh) => `${gk.nom} грамотно сократил угол обстрела и отбил удар ${sh.gen} щитком в сторону от ворот!`,
  (gk) => `Летит мяч в самый угол, но ${gk.nom} каким-то чудом успевает выставить руку и спасает свою команду!`
];

const GOAL_VARIANTS: Array<(sh: RuNamesPack, gk: RuNamesPack | null, t: RuNamesPack, scTxt: string) => string> = [
  (sh, gk, t, sc) => `ГОЛ! ${gk ? `${gk.nom} в отчаянном броске тянется к штанге, но не достаёт` : "Вратарь бессилен"} — ${sh.nom} вколачивает мяч в сетку! ${t.nom} забивает, ${sc}!`,
  (sh, gk, t, sc) => `МЯЧ В СЕТКЕ! ${sh.nom} бьёт в самый угол${gk ? ` — ${gk.nom} лишь взглядом провожает этот удар` : ""}! ${t.nom}: ${sc}!`,
  (sh, gk, _t, sc) => `ГОООЛ! ${gk ? `Не успел сложиться ${gk.nom}` : "Слишком точно"} — пушечный выстрел ${sh.gen} залетает под перекладину! Счёт ${sc}!`,
  (sh, gk, t, sc) => `ДА, ЭТО ГОЛ! ${sh.nom} хладнокровно переигрывает ${gk ? gk.acc : "голкипера"} и выводит эмоции трибун на максимум — ${t.nom}, ${sc}!`
];

const MISS_VARIANTS: Array<(sh: RuNamesPack, gk: RuNamesPack | null) => string> = [
  (sh) => `Ух, рядом со штангой! Мяч буквально облизывает внешнюю сторону сетки — ${sh.nom} в досаде хватается за голову.`,
  (sh, gk) => `Выше перекладины! ${gk ? `${gk.nom} уже выдохнул с облегчением, а ` : ""}${sh.nom} явно целился в самую девятку.`,
  (sh) => `Мяч чуть срезался в последний момент и уходит в сантиметрах от дальней стойки — опаснейший момент для ${sh.gen}!`,
  (sh, gk) => `Считанные миллиметры мимо створа! ${gk ? `${gk.nom} не успевал к этому мячу, но` : "Но"} удар ${sh.gen} проходит рядом со стойкой.`
];

const POST_VARIANTS: Array<(sh: RuNamesPack, gk: RuNamesPack | null) => string> = [
  (sh, gk) => `ШТАНГА! Звон на весь стадион после удара ${sh.gen}${gk ? ` — ${gk.nom} замер на линии` : ""}!`,
  (sh, gk) => `ПЕРЕКЛАДИНА СПАСАЕТ ВОРОТА! ${sh.nom} сотрясает каркас${gk ? `, ${gk.nom} только провожает отскок взглядом` : ""}!`
];

const TACKLE_VARIANTS: Array<(t: RuNamesPack, l: RuNamesPack) => string> = [
  (t, l) => `${t.nom} чисто читает манёвр ${l.gen} и точным подкатом выбивает мяч из-под ног.`,
  (t, l) => `Грамотная подстраховка: ${t.nom} ставит корпус перед ${l.inst} и без нарушения забирает владение.`,
  (t, l) => `${t.nom} опережает ${l.acc} на приёме мяча и сразу переводит игру на свободного партнёра.`,
  (t, l) => `Надёжный отбор от ${t.gen}: вовремя выбрасывает ногу и оставляет ${l.acc} без мяча.`
];

export function pickFallbackAttackEventText(
  kind: "shot" | "save" | "goal" | "miss" | "post" | "tackle" | "corner" | "freekick",
  opts: {
    p1?: string;
    p2?: string | null;
    tName?: string;
    oppName?: string;
    isRight?: boolean;
    scoreText?: string;
    rVal: number;
  }
): string {
  const r = opts.rVal;
  const P1 = packPerson(opts.p1 || "");
  const P2 = opts.p2 ? packPerson(opts.p2) : null;
  const T = packClub(opts.tName || "");
  const O = packClub(opts.oppName || "");
  if (kind === "shot") {
    const fn = SHOT_STRIKE_VARIANTS[Math.floor(r * SHOT_STRIKE_VARIANTS.length) % SHOT_STRIKE_VARIANTS.length];
    return fn(P1, T, O);
  }
  if (kind === "save") {
    const fn = SAVE_VARIANTS[Math.floor(r * SAVE_VARIANTS.length) % SAVE_VARIANTS.length];
    return fn(P1, P2 || P1);
  }
  if (kind === "goal") {
    const fn = GOAL_VARIANTS[Math.floor(r * GOAL_VARIANTS.length) % GOAL_VARIANTS.length];
    return fn(P1, P2, T, opts.scoreText || "");
  }
  if (kind === "miss") {
    const fn = MISS_VARIANTS[Math.floor(r * MISS_VARIANTS.length) % MISS_VARIANTS.length];
    return fn(P1, P2);
  }
  if (kind === "post") {
    const fn = POST_VARIANTS[Math.floor(r * POST_VARIANTS.length) % POST_VARIANTS.length];
    return fn(P1, P2);
  }
  if (kind === "tackle") {
    const fn = TACKLE_VARIANTS[Math.floor(r * TACKLE_VARIANTS.length) % TACKLE_VARIANTS.length];
    return fn(P1, P2 || P1);
  }
  if (kind === "corner") {
    const sideStr = opts.isRight ? "правого" : "левого";
    if (opts.p1) {
      return r < 0.5
        ? `${P1.nom} направляется к угловому флажку на ${opts.isRight ? "правом" : "левом"} фланге — оборона ${O.gen} разбирает опекунов в штрафной.`
        : `Опасный угловой с ${sideStr} края готов подавать ${P1.nom} — высокие игроки ${T.gen} уже подтянулись во вратарскую.`;
    }
    return `Угловой с ${sideStr} фланга зарабатывает ${T.nom}.`;
  }
  return r < 0.5
    ? `${P1.nom} устанавливает мяч для перспективного штрафного — защитники ${O.gen} выстраивают стенку.`
    : `Опасный стандарт: ${P1.nom} готовится подать или пробить со штрафного в сторону ворот ${O.gen}.`;
}

