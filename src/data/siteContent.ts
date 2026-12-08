import {
  ArabicWordItem,
  ContactChannelSlot,
  PlatformConfig,
  TeamMemberSlot,
} from '../types';

export const BRAND_IMAGES = {
  heroDialogue: '/src/assets/images/hero_language_dialogue_1796724503287.jpg',
  englishSession: '/src/assets/images/english_conversation_session_1796724503959.jpg',
  arabicCulture: '/src/assets/images/arabic_calligraphy_culture_1796724503443.jpg',
  kidsLearning: '/src/assets/images/kids_engaged_learning_1796724505110.jpg',
  onlineWorkspace: '/src/assets/images/online_study_workspace_1796724505721.jpg',
  realLifeTravel: '/src/assets/images/real_life_travel_culture_1796724507578.jpg',
} as const;

export const ARABIC_VOCABULARY: ArabicWordItem[] = [
  {
    id: 'marhaban',
    arabic: 'مَرْحَبًا',
    transliteration: 'мархабан',
    translation: 'Привет / Добро пожаловать',
    context: 'Тёплое универсальное приветствие в начале разговора.',
    literalNote: 'Исторически означает «простор и гостеприимство для гостя».',
  },
  {
    id: 'shukran',
    arabic: 'شُكْرًا',
    transliteration: 'шукран',
    translation: 'Спасибо',
    context: 'Используется в повседневном общении, в кафе, в поездке и на занятии.',
    literalNote: 'Одно из первых слов, которое сразу создаёт доброжелательный контакт.',
  },
  {
    id: 'sabah',
    arabic: 'صَبَاحُ الْخَيْرِ',
    transliteration: 'саба̄ху ль-хайр',
    translation: 'Доброе утро',
    context: 'Утреннее приветствие. В ответ принято говорить «саба̄ху н-нӯр» (утро света).',
    literalNote: 'Буквально переводится как «утро добра».',
  },
  {
    id: 'kayfa',
    arabic: 'كَيْفَ حَالُكَ؟',
    transliteration: 'кайфа ха̄люка?',
    translation: 'Как дела? (к мужчине)',
    context: 'К женщине обращаются «كَيْفَ حَالُكِ؟» (кайфа ха̄люки?).',
    literalNote: 'Показывает, как огласовка в конце слова меняет обращение.',
  },
  {
    id: 'minfadlika',
    arabic: 'مِنْ فَضْلِكَ',
    transliteration: 'мин фадлика',
    translation: 'Пожалуйста (просьба)',
    context: 'Вежливое обращение при заказе, вопросе о дороге или просьбе помочь.',
    literalNote: 'К женщине произносится «мин фадлики» (مِنْ فَضْلِكِ).',
  },
  {
    id: 'salamah',
    arabic: 'مَعَ السَّلَامَةِ',
    transliteration: 'ма‘а с-саля̄ма',
    translation: 'До свидания',
    context: 'Доброе прощание, когда собеседник уходит или отправляется в путь.',
    literalNote: 'Буквальный смысл — «с миром и благополучием».',
  },
  {
    id: 'lugha',
    arabic: 'لُغَةٌ',
    transliteration: 'люгатун / люга',
    translation: 'Язык',
    context: 'Слово, с которого начинается знакомство с темой обучения и культур.',
    literalNote: '«اللُّغَةُ الْعَرَبِيَّةُ» — арабский язык.',
  },
  {
    id: 'sadiq',
    arabic: 'صَدِيقٌ',
    transliteration: 'садӣк',
    translation: 'Друг',
    context: 'Помогает говорить о знакомствах, близких и общении.',
    literalNote: 'В женском роде — «صَدِيقَةٌ» (садӣка — подруга).',
  },
];

export const EDTECH_PLATFORMS: PlatformConfig[] = [
  {
    key: 'wordwall',
    name: 'Wordwall',
    role: 'Игровые задания и сопоставление',
    shortDesc:
      'Интерактивные мини-игры для закрепления живых фраз английского и арабского языков без монотонной зубрёжки.',
    howToEmbed:
      'В Wordwall откройте задание → «Поделиться» → «Встроить» (Embed) и скопируйте ссылку из src="..." или весь тег <iframe>.',
    sampleUrlHint: 'https://wordwall.net/embed/...',
  },
  {
    key: 'wordstool',
    name: 'WordsTool',
    role: 'Словарь, карточки и тренажёр лексики',
    shortDesc:
      'Умные карточки слов с контекстом, примерами и тренировкой запоминания для самостоятельной практики между занятиями.',
    howToEmbed:
      'В WordsTool скопируйте публичную ссылку на ваш набор карточек или код встраивания и вставьте её в поле ниже.',
    sampleUrlHint: 'https://wordstool.com/...',
  },
  {
    key: 'onlinetestpad',
    name: 'Online Test Pad',
    role: 'Диагностика и интерактивное тестирование',
    shortDesc:
      'Полноценное онлайн-тестирование уровня и прогресса. На этой странице уже встроен интерактивный тест D&D Languages, а также есть слот для вашего теста из Online Test Pad.',
    howToEmbed:
      'В Online Test Pad откройте раздел «Виджет» или «Ссылка на тест» и вставьте URL или iframe-код.',
    sampleUrlHint: 'https://onlinetestpad.com/...',
  },
  {
    key: 'simpoll',
    name: 'Simpoll',
    role: 'Опросы интересов и обратная связь',
    shortDesc:
      'Короткие опросы помогают команде школы понимать цели учеников, любимые темы диалогов и удобные форматы.',
    howToEmbed:
      'В Simpoll перейдите во вкладку «Распространение» → «Вставка на сайт» и вставьте полученную ссылку или iframe.',
    sampleUrlHint: 'https://simpoll.ru/run/survey/...',
  },
  {
    key: 'gamma',
    name: 'Gamma',
    role: 'Интерактивные презентации и гайды',
    shortDesc:
      'Визуальные презентации концепции школы, культурных заметок и тематических подборок для занятий.',
    howToEmbed:
      'В Gamma нажмите Share → Embed и скопируйте ссылку формата https://gamma.app/embed/...',
    sampleUrlHint: 'https://gamma.app/embed/...',
  },
  {
    key: 'suno',
    name: 'Suno',
    role: 'Аудио-ритмика и звуковая атмосфера',
    shortDesc:
      'Короткие музыкальные и ритмические треки для запоминания интонаций, приветствий и создания спокойной учебной атмосферы.',
    howToEmbed:
      'В Suno откройте трек → Share → Embed / ссылка на композицию (https://suno.com/embed/... или ссылка на трек).',
    sampleUrlHint: 'https://suno.com/embed/...',
  },
  {
    key: 'genially',
    name: 'Genially',
    role: 'Интерактивные сцены и культурные карты',
    shortDesc:
      'Интерактивные диалоги и визуальные маршруты, где ученик исследует реальные ситуации общения: кафе, аэропорт, знакомство.',
    howToEmbed:
      'В Genially нажмите Share → Insert / Embed и вставьте iframe-код или ссылку https://view.genially.com/...',
    sampleUrlHint: 'https://view.genially.com/...',
  },
];

export const DEFAULT_TEAM_SLOTS: TeamMemberSlot[] = [
  {
    id: 'founder-1',
    roleLabel: 'Сооснователь проекта',
    name: 'Место для имени участника 1',
    specialization: 'Направление и роль в проекте (заполняется командой)',
    experience:
      'Редактируемая карточка-заглушка: добавьте реальный рассказ об идее проекта, языковом опыте и интересах.',
    initials: 'D1',
    isPlaceholder: true,
  },
  {
    id: 'founder-2',
    roleLabel: 'Сооснователь проекта',
    name: 'Место для имени участника 2',
    specialization: 'Направление и роль в проекте (заполняется командой)',
    experience:
      'Редактируемая карточка-заглушка: укажите вклад в концепцию D&D Languages, методику и визуальное развитие.',
    initials: 'D2',
    isPlaceholder: true,
  },
  {
    id: 'teacher-en',
    roleLabel: 'Преподаватель английского',
    name: 'Профиль преподавателя English',
    specialization: 'Специализация: разговорная практика, дети и взрослые',
    experience:
      'Заглушка для будущего профиля: здесь появятся реальное фото, подход к занятиям и опыт после формирования команды.',
    initials: 'EN',
    isPlaceholder: true,
  },
  {
    id: 'teacher-ar',
    roleLabel: 'Преподаватель арабского',
    name: 'Профиль преподавателя العربية',
    specialization: 'Специализация: старт с нуля, чтение и культурный контекст',
    experience:
      'Заглушка для будущего профиля: здесь будут размещены реальные сведения о преподавателе и практике с носителем.',
    initials: 'ع',
    isPlaceholder: true,
  },
];

export const DEFAULT_CONTACT_SLOTS: ContactChannelSlot[] = [
  {
    id: 'email',
    label: 'Электронная почта',
    value: 'Место для e-mail школы',
    hint: 'Укажите рабочий адрес команды проекта перед публикацией',
    isPlaceholder: true,
  },
  {
    id: 'messenger',
    label: 'Мессенджеры',
    value: 'Место для Telegram / WhatsApp',
    hint: 'Ссылка или контакт для быстрых вопросов о занятиях',
    isPlaceholder: true,
  },
  {
    id: 'social',
    label: 'Социальные сети',
    value: 'Место для страниц проекта',
    hint: 'Сообщество с полезными фразами, культурой и анонсами',
    isPlaceholder: true,
  },
  {
    id: 'location',
    label: 'Формат и география',
    value: 'Онлайн / очный формат уточняется',
    hint: 'Адрес добавляется только после подтверждения площадки',
    isPlaceholder: true,
  },
];
