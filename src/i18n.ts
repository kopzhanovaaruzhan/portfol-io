export type Language = 'kk' | 'ru' | 'en';
export const languages: Language[] = ['kk', 'ru', 'en'];
export const sectionIds = ['intro', 'education', 'subjects', 'activities', 'projects', 'plans', 'contact', 'privacy'] as const;
export type SectionId = (typeof sectionIds)[number];

type Project = { title: string; description: string; tag: string; url?: string };
type Translation = {
  name: string; firstName: string; lastName: string; title: string; description: string;
  portfolio: string; nav: string[]; skip: string; menu: string; closeMenu: string;
  languageNames: Record<Language, string>;
  eyebrow: string; tagline: string; intro: string; viewProjects: string; getInTouch: string;
  avatarAlt: string; yearShort: string; avatarNote: string; interests: string[];
  headings: Record<SectionId, string>; labels: Record<SectionId, string>;
  university: string; universityFull: string; degree: string; year: string; major: string;
  highSchool: string; highSchoolName: string;
  subjectsIntro: string; semesters: string[]; subjects: string[][]; courseCount: string;
  learningTitle: string; learning: string;
  hobbies: { title: string; text: string }[]; achievement: string; achievementText: string;
  projectsIntro: string; projects: Project[]; projectLink: string;
  plansIntro: string; plans: { title: string; text: string }[];
  contactIntro: string; email: string; emailAddress: string; githubUrl: string;
  privacy: string; footer: string; backTop: string;
};

export const translations: Record<Language, Translation> = {
  ru: {
    name: 'Копжанова Аружан', firstName: 'Аружан', lastName: 'Копжанова',
    title: 'Аружан Копжанова — личное портфолио',
    description: 'Портфолио Аружан Копжановой, студентки 3-го курса КБТУ: образование, интересы и путь к профессии бэкенд-разработчика.',
    portfolio: 'Личное портфолио', nav: ['Обо мне', 'Образование', 'Проекты', 'Планы', 'Контакты'],
    skip: 'Перейти к содержимому', menu: 'Открыть меню', closeMenu: 'Закрыть меню',
    languageNames: { kk: 'Қазақша', ru: 'Русский', en: 'English' },
    eyebrow: 'СТУДЕНТКА КБТУ · 3 КУРС',
    tagline: 'Код, кино и немного пряжи.',
    intro: 'Привет! Я Аружан, изучаю вычислительную технику и программное обеспечение в КБТУ. Мне интересно, как устроены системы изнутри, и я хочу стать бэкенд-разработчиком. А за пределами кода — разбираю киновселенные и вяжу.',
    viewProjects: 'Мои проекты', getInTouch: 'Связаться со мной',
    avatarAlt: 'Аватар Аружан Копжановой с инициалами AK', yearShort: '3 курс', avatarNote: 'Учусь. Создаю. Развиваюсь.',
    interests: ['Бэкенд-разработка', 'Киновселенные', 'Вязание'],
    headings: { intro: 'Аружан Копжанова', education: 'Основа моего пути.', subjects: 'Чему я учусь.', activities: 'Не только код.', projects: 'От идеи к практике.', plans: 'Что дальше?', contact: 'Давайте на связи.', privacy: 'Немного о приватности.' },
    labels: { intro: 'ОБО МНЕ', education: 'ОБРАЗОВАНИЕ', subjects: 'УЧЕБНЫЙ ПОРТФОЛИО', activities: 'ИНТЕРЕСЫ И ДОСТИЖЕНИЯ', projects: 'ПРОЕКТЫ', plans: 'ПЛАНЫ', contact: 'КОНТАКТЫ', privacy: 'ПРИВАТНОСТЬ' },
    university: 'КБТУ', universityFull: 'Казахстанско-Британский технический университет',
    degree: 'Направление обучения', year: 'Студентка 3-го курса', major: 'Вычислительная техника и программное обеспечение',
    highSchool: 'Средняя школа', highSchoolName: 'Специализированный лицей №178, г. Алматы',
    subjectsIntro: 'Пройденные дисциплины — от первых строк кода до устройства операционных систем.',
    semesters: ['1 курс · Осенний семестр', '1 курс · Весенний семестр', '2 курс · Осенний семестр', '2 курс · Весенний семестр'],
    subjects: [
      ['Английский язык — выше среднего (B2)', 'Информационно-коммуникационные технологии', 'Математический анализ 1', 'Линейная алгебра для инженеров', 'Модуль социально-политических знаний (политология, социология, культурология, психология)', 'Основы программирования I'],
      ['Дискретные структуры', 'Английский язык — выше среднего (B2)', 'История Казахстана', 'Математический анализ 2', 'Основы программирования II'],
      ['Алгоритмы и структуры данных', 'Базы данных', 'Русский язык', 'Статистика', 'Физика I', 'Физическая культура'],
      ['ИТ-аудит', 'Веб-разработка', 'Объектно-ориентированное программирование и проектирование', 'Операционные системы и системное программирование', 'Профессиональный казахский язык (C2)', 'Физическая культура'],
    ], courseCount: 'дисциплин',
    learningTitle: 'Мой фокус — бэкенд', learning: 'Я записана на элективные курсы по Go (Golang) и Spring.',
    hobbies: [
      { title: 'Кино и киновселенные', text: 'Люблю смотреть и анализировать кинофраншизы: замечать связи между историями, персонажами и целыми мирами.' },
      { title: 'Вязание', text: 'Другой способ создавать что-то своими руками. Здесь тоже есть место терпению, вниманию к деталям и творчеству.' },
    ], achievement: 'Ещё один шаг', achievementText: 'Завершила курс «Введение в 1С».',
    projectsIntro: 'Два учебных проекта: от аналитики продукта до объектно-ориентированного программирования.',
    projects: [
      { title: 'UniHub', tag: 'Проект по аналитике продукта', description: 'Платформа для студентов вузов Алматы, которые ищут поддерживающее сообщество. Создана в рамках проекта по курсу аналитики продукта.', url: 'https://unihub-almaty.lovable.app/' },
      { title: 'UniversitySystem', tag: 'Объектно-ориентированное программирование', description: 'Система управления университетом, полностью написанная на Java в рамках курса по объектно-ориентированному программированию. Включает подсистему для исследователей.' },
    ], projectLink: 'Открыть UniHub',
    plansIntro: 'Двигаюсь к профессии бэкенд-разработчика — шаг за шагом.',
    plans: [
      { title: 'Углубить знания', text: 'Продолжить изучение Go и Spring и укрепить навыки бэкенд-разработки.' },
      { title: 'Создавать реальные проекты', text: 'Применять знания на практике и разрабатывать настоящие бэкенд-проекты.' },
      { title: 'Стать бэкенд-разработчиком', text: 'Развиваться профессионально и построить карьеру в бэкенд-разработке.' },
    ],
    contactIntro: 'Для будущих разговоров о коде, проектах и новых идеях.', email: 'Электронная почта', emailAddress: 'a_kopzhanova@kbtu.kz', githubUrl: 'https://github.com/kopzhanovaaruzhan',
    privacy: 'На этом сайте опубликовано только то, чем автор решила поделиться. Здесь нет отслеживания и файлов cookie: в браузере сохраняется только выбранный язык. Оценки, номер телефона, домашний адрес и личные документы не публикуются.',
    footer: 'Личное портфолио · Аружан Копжанова', backTop: 'Наверх',
  },
  en: {
    name: 'Aruzhan Kopzhanova', firstName: 'Aruzhan', lastName: 'Kopzhanova',
    title: 'Aruzhan Kopzhanova — Personal portfolio',
    description: 'The portfolio of Aruzhan Kopzhanova, a third-year KBTU student: education, interests, and a journey towards backend development.',
    portfolio: 'Personal portfolio', nav: ['About me', 'Education', 'Projects', 'Plans', 'Contact'],
    skip: 'Skip to content', menu: 'Open menu', closeMenu: 'Close menu',
    languageNames: { kk: 'Қазақша', ru: 'Русский', en: 'English' },
    eyebrow: 'KBTU STUDENT · YEAR 3', tagline: 'Code, cinema & a little yarn.',
    intro: 'Hi, I’m Aruzhan, a Computer Engineering and Software student at KBTU. I’m curious about how systems work behind the scenes, and I aspire to become a backend developer. Away from code, you’ll find me exploring film franchises or knitting.',
    viewProjects: 'My projects', getInTouch: 'Get in touch', avatarAlt: 'Initials avatar for Aruzhan Kopzhanova, AK',
    yearShort: 'Year 3', avatarNote: 'Learning. Creating. Growing.', interests: ['Backend development', 'Film franchises', 'Knitting'],
    headings: { intro: 'Aruzhan Kopzhanova', education: 'Where it all begins.', subjects: 'What I’m learning.', activities: 'Beyond the code.', projects: 'From ideas to practice.', plans: 'What’s next?', contact: 'Let’s stay in touch.', privacy: 'A note on privacy.' },
    labels: { intro: 'ABOUT ME', education: 'EDUCATION', subjects: 'LEARNING PORTFOLIO', activities: 'INTERESTS & ACHIEVEMENTS', projects: 'PROJECTS', plans: 'LOOKING AHEAD', contact: 'CONTACT', privacy: 'PRIVACY' },
    university: 'KBTU', universityFull: 'Kazakh-British Technical University', degree: 'Field of study', year: 'Third-year student',
    major: 'Computer Engineering and Software', highSchool: 'Previous high school', highSchoolName: 'Specialized Lyceum No. 178, Almaty',
    subjectsIntro: 'Completed subjects, from my first lines of code to the inner workings of operating systems.',
    semesters: ['Year 1 · Autumn semester', 'Year 1 · Spring semester', 'Year 2 · Autumn semester', 'Year 2 · Spring semester'],
    subjects: [
      ['English Upper-Intermediate (B2)', 'Information and Communication Technologies', 'Calculus 1', 'Linear Algebra for Engineers', 'Module of Socio-Political Knowledge (political science, sociology, cultural studies, psychology)', 'Principles of Programming I'],
      ['Discrete Structures', 'English Upper-Intermediate (B2)', 'History of Kazakhstan', 'Calculus 2', 'Principles of Programming II'],
      ['Algorithms and Data Structures', 'Databases', 'Russian Language', 'Statistics', 'Physics I', 'Physical Education'],
      ['IT Audit', 'Web Development', 'Object-Oriented Programming and Design', 'Operating Systems and Systems Programming', 'Professional Kazakh Language (C2)', 'Physical Education'],
    ], courseCount: 'subjects', learningTitle: 'My focus: backend development',
    learning: 'I am enrolled in elective courses in Go (Golang) and Spring.',
    hobbies: [
      { title: 'Cinema & film franchises', text: 'I love watching and analysing film franchises, finding connections between stories, characters, and entire worlds.' },
      { title: 'Knitting', text: 'Another way to create something with my own hands, with room for patience, attention to detail, and creativity.' },
    ], achievement: 'One more step', achievementText: 'Completed the “Introduction to 1C” course.',
    projectsIntro: 'Two course projects spanning product analytics and object-oriented programming.',
    projects: [
      { title: 'UniHub', tag: 'Product analytics course project', description: 'A platform for university students in Almaty who are looking for a supportive community. It was made as a project for a product analytics course.', url: 'https://unihub-almaty.lovable.app/' },
      { title: 'UniversitySystem', tag: 'Object-Oriented Programming course', description: 'A university management system written entirely in Java for the Object-Oriented Programming course. It also includes a researchers subsystem.' },
    ], projectLink: 'Open UniHub',
    plansIntro: 'Working towards a career in backend development, one step at a time.',
    plans: [
      { title: 'Deepen my knowledge', text: 'Keep learning Go and Spring, and strengthen my backend development skills.' },
      { title: 'Build real projects', text: 'Put what I learn into practice by building real backend projects.' },
      { title: 'Become a backend developer', text: 'Grow professionally and build a career in backend development.' },
    ], contactIntro: 'For future conversations about code, projects, and new ideas.', email: 'Email', emailAddress: 'a_kopzhanova@kbtu.kz', githubUrl: 'https://github.com/kopzhanovaaruzhan',
    privacy: 'This site publishes only information the author has chosen to share. There is no tracking and no cookies: only the language preference is stored in your browser. Grades, phone numbers, home addresses, and personal documents are not published.',
    footer: 'Personal portfolio · Aruzhan Kopzhanova', backTop: 'Back to top',
  },
  kk: {
    name: 'Копжанова Аружан', firstName: 'Аружан', lastName: 'Копжанова',
    title: 'Аружан Копжанова — жеке портфолио',
    description: 'ҚБТУ-дың 3-курс студенті Аружан Копжанованың портфолиосы: білімі, қызығушылықтары және бэкенд-әзірлеуші мамандығына жолы.',
    portfolio: 'Жеке портфолио', nav: ['Мен туралы', 'Білім', 'Жобалар', 'Жоспарлар', 'Байланыс'],
    skip: 'Мазмұнға өту', menu: 'Мәзірді ашу', closeMenu: 'Мәзірді жабу',
    languageNames: { kk: 'Қазақша', ru: 'Русский', en: 'English' },
    eyebrow: 'ҚБТУ СТУДЕНТІ · 3 КУРС', tagline: 'Код, кино және аздап тоқыма.',
    intro: 'Сәлем! Мен Аружанмын, ҚБТУ-да есептеу техникасы және бағдарламалық қамтамасыз ету мамандығында оқимын. Жүйелердің ішкі жұмысын түсіну қызықты, әрі бэкенд-әзірлеуші болғым келеді. Кодтан тыс уақытта кинофраншизаларды талдаймын және тоқимын.',
    viewProjects: 'Менің жобаларым', getInTouch: 'Байланысу', avatarAlt: 'Аружан Копжанованың AK инициалдары бар аватары',
    yearShort: '3 курс', avatarNote: 'Үйренемін. Жасаймын. Дамимын.', interests: ['Бэкенд-әзірлеу', 'Киноәлемдер', 'Тоқу'],
    headings: { intro: 'Аружан Копжанова', education: 'Жолымның бастауы.', subjects: 'Нені үйреніп жүрмін.', activities: 'Кодтан тыс әлем.', projects: 'Идеядан тәжірибеге.', plans: 'Алда не бар?', contact: 'Байланыста болайық.', privacy: 'Құпиялық туралы.' },
    labels: { intro: 'МЕН ТУРАЛЫ', education: 'БІЛІМ', subjects: 'ОҚУ ПОРТФОЛИОСЫ', activities: 'ҚЫЗЫҒУШЫЛЫҚТАР МЕН ЖЕТІСТІКТЕР', projects: 'ЖОБАЛАР', plans: 'ЖОСПАРЛАР', contact: 'БАЙЛАНЫС', privacy: 'ҚҰПИЯЛЫҚ' },
    university: 'ҚБТУ', universityFull: 'Қазақстан-Британ техникалық университеті', degree: 'Мамандығым', year: '3-курс студенті',
    major: 'Есептеу техникасы және бағдарламалық қамтамасыз ету', highSchool: 'Бұрынғы орта мектеп', highSchoolName: 'Алматы қаласындағы №178 мамандандырылған лицей',
    subjectsIntro: 'Алғашқы код жолдарынан операциялық жүйелердің құрылымына дейінгі аяқталған пәндер.',
    semesters: ['1 курс · Күзгі семестр', '1 курс · Көктемгі семестр', '2 курс · Күзгі семестр', '2 курс · Көктемгі семестр'],
    subjects: [
      ['Ағылшын тілі — ортадан жоғары деңгей (B2)', 'Ақпараттық-коммуникациялық технологиялар', 'Математикалық талдау 1', 'Инженерлерге арналған сызықтық алгебра', 'Әлеуметтік-саяси білім модулі (саясаттану, әлеуметтану, мәдениеттану, психология)', 'Бағдарламалау негіздері I'],
      ['Дискретті құрылымдар', 'Ағылшын тілі — ортадан жоғары деңгей (B2)', 'Қазақстан тарихы', 'Математикалық талдау 2', 'Бағдарламалау негіздері II'],
      ['Алгоритмдер мен деректер құрылымдары', 'Деректер базалары', 'Орыс тілі', 'Статистика', 'Физика I', 'Дене шынықтыру'],
      ['АТ-аудит', 'Веб-әзірлеу', 'Объектіге бағытталған бағдарламалау және жобалау', 'Операциялық жүйелер және жүйелік бағдарламалау', 'Кәсіби қазақ тілі (C2)', 'Дене шынықтыру'],
    ], courseCount: 'пән', learningTitle: 'Менің бағытым — бэкенд',
    learning: 'Go (Golang) және Spring бойынша элективті курстарға тіркелдім.',
    hobbies: [
      { title: 'Кино және кинофраншизалар', text: 'Кинофраншизаларды көріп, талдағанды ұнатамын: оқиғалар, кейіпкерлер және тұтас әлемдер арасындағы байланыстарды байқаймын.' },
      { title: 'Тоқу', text: 'Өз қолыммен бірдеңе жасаудың тағы бір жолы. Мұнда да шыдамдылыққа, ұқыптылыққа және шығармашылыққа орын бар.' },
    ], achievement: 'Тағы бір қадам', achievementText: '«1С-ке кіріспе» курсын аяқтадым.',
    projectsIntro: 'Өнім аналитикасы мен объектіге бағытталған бағдарламалау курстарында орындалған екі жоба.',
    projects: [
      { title: 'UniHub', tag: 'Өнім аналитикасы курсының жобасы', description: 'Алматыдағы жоғары оқу орындарының қолдау көрсететін қауымдастық іздеген студенттеріне арналған платформа. Өнім аналитикасы курсының жобасы ретінде жасалған.', url: 'https://unihub-almaty.lovable.app/' },
      { title: 'UniversitySystem', tag: 'Объектіге бағытталған бағдарламалау курсы', description: 'Объектіге бағытталған бағдарламалау курсына арналған, толығымен Java тілінде жазылған университетті басқару жүйесі. Оның құрамында зерттеушілерге арналған ішкі жүйе де бар.' },
    ], projectLink: 'UniHub-ты ашу',
    plansIntro: 'Бэкенд-әзірлеуші мамандығына қадам сайын жақындап келемін.',
    plans: [
      { title: 'Білімімді тереңдету', text: 'Go және Spring тілдерін зерттеуді жалғастырып, бэкенд-әзірлеу дағдыларымды нығайту.' },
      { title: 'Нақты жобалар жасау', text: 'Білімімді тәжірибеде қолданып, нақты бэкенд-жобалар әзірлеу.' },
      { title: 'Бэкенд-әзірлеуші болу', text: 'Кәсіби дамып, бэкенд-әзірлеу саласында мансап құру.' },
    ], contactIntro: 'Код, жобалар және жаңа идеялар туралы болашақ әңгімелер үшін.', email: 'Электрондық пошта', emailAddress: 'a_kopzhanova@kbtu.kz', githubUrl: 'https://github.com/kopzhanovaaruzhan',
    privacy: 'Бұл сайтта автор өзі бөлісуді таңдаған ақпарат қана жарияланған. Бақылау мен cookie файлдары жоқ: браузерде тек таңдалған тіл сақталады. Бағалар, телефон нөмірі, үй мекенжайы және жеке құжаттар жарияланбайды.',
    footer: 'Жеке портфолио · Аружан Копжанова', backTop: 'Жоғарыға',
  },
};

export const languageStorageKey = 'portfolio-language';
export function isLanguage(value: unknown): value is Language {
  return value === 'kk' || value === 'ru' || value === 'en';
}
export function readLanguage(storage: Pick<Storage, 'getItem'>): Language {
  try { const value = storage.getItem(languageStorageKey); return isLanguage(value) ? value : 'ru'; }
  catch { return 'ru'; }
}
export function storeLanguage(storage: Pick<Storage, 'setItem'>, language: Language) {
  try { storage.setItem(languageStorageKey, language); } catch { /* The site works even when storage is blocked. */ }
}
