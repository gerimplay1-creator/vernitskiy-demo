export type ServiceCategory = 'hair' | 'beard' | 'care'
export type ServiceFilter = 'all' | ServiceCategory

export interface Service {
  id: string
  category: ServiceCategory
  name: string
  tagline: string
  description: string
  includes: string[]
  duration: string
  price: string
  featured?: boolean
  badge?: string
}

export interface NavItem {
  id: string
  label: string
}

export interface GalleryCategory {
  id: 'all' | 'hair' | 'beard' | 'atmosphere'
  label: string
}

export interface GalleryItem {
  id: string
  category: Exclude<GalleryCategory['id'], 'all'>
  title: string
  subtitle: string
  alt: string
  src: string
  srcSet: string
  width: number
  height: number
  smallWidth: number
  smallHeight: number
}

export interface Principle {
  number: string
  title: string
  text: string
}

export interface FaqItem {
  question: string
  answer: string
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'Главная' },
  { id: 'services', label: 'Услуги' },
  { id: 'gallery', label: 'Работы' },
  { id: 'about', label: 'Мастер' },
  { id: 'contacts', label: 'Контакты' },
]

export const sectionIds = ['home', 'services', 'gallery', 'about', 'booking', 'contacts'] as const

export const serviceCategories: { id: ServiceFilter; label: string }[] = [
  { id: 'all', label: 'Все услуги' },
  { id: 'hair', label: 'Стрижки' },
  { id: 'beard', label: 'Борода и бритьё' },
  { id: 'care', label: 'Комплексы и уход' },
]

export const services: Service[] = [
  {
    id: 'signature-cut',
    category: 'hair',
    name: 'Авторская стрижка',
    tagline: 'Форма под ваш характер',
    description:
      'Разбираем структуру волос, посадку головы и привычный ритм. Собираем форму, которая выглядит цельно и не требует укладки каждый час.',
    includes: ['Консультация и разбор формы', 'Стрижка ножницами и машинкой', 'Мытьё и финишная укладка'],
    duration: '60 минут',
    price: '4 500 ₽',
    featured: true,
    badge: 'Выбор студии',
  },
  {
    id: 'fade',
    category: 'hair',
    name: 'Fade / Точный переход',
    tagline: 'Чистая геометрия',
    description:
      'Плавная тушевка от виска до затылка, выверенная линия роста и аккуратный верх. Классика, в которой не бывает мелочей.',
    includes: ['Подбор высоты перехода', 'Машинка, бритва и ножницы', 'Фиксация и уход за кожей'],
    duration: '50 минут',
    price: '3 800 ₽',
  },
  {
    id: 'beard',
    category: 'beard',
    name: 'Оформление бороды',
    tagline: 'Линия, форма, характер',
    description:
      'Работаем с длиной и контуром, учитывая черты лица и густоту волос. Борода становится продолжением стрижки, а не отдельной деталью.',
    includes: ['Анализ формы лица', 'Контур опасной бритвой', 'Масло и финишный уход'],
    duration: '40 минут',
    price: '2 900 ₽',
  },
  {
    id: 'royal-shave',
    category: 'beard',
    name: 'Королевское бритьё',
    tagline: 'Ритуал без спешки',
    description:
      'Горячее полотенце, мягкая пена и опасная бритва. Гладкий финиш, спокойное дыхание и ощущение, что время остановилось.',
    includes: ['Горячий компресс и прешейв', 'Бритьё опасной бритвой', 'Холодный компресс и бальзам'],
    duration: '60 минут',
    price: '4 200 ₽',
  },
  {
    id: 'complex',
    category: 'care',
    name: 'Стрижка + борода',
    tagline: 'Полный образ за один визит',
    description:
      'Голова и борода в одной логике: общий ритм, пропорции и настроение. Самый спокойный способ выйти обновлённым.',
    includes: ['Авторская стрижка', 'Оформление бороды', 'Укладка и финишный уход'],
    duration: '90 минут',
    price: '6 700 ₽',
    featured: true,
    badge: 'Выгоднее на 700 ₽',
  },
  {
    id: 'camouflage',
    category: 'care',
    name: 'Камуфляж седины',
    tagline: 'Естественный оттенок',
    description:
      'Мягкое тонирование без эффекта краски. Убирает седину на 4–6 недель, сохраняя глубину и естественную текстуру волос.',
    includes: ['Подбор оттенка', 'Тонирование волос и бороды', 'Уход после процедуры'],
    duration: '40 минут',
    price: '2 700 ₽',
  },
  {
    id: 'ritual',
    category: 'care',
    name: 'Ритуал ухода',
    tagline: 'Пауза, которая нужна',
    description:
      'Скраб кожи головы, массаж, горячее полотенце и увлажнение. Короткий сеанс, после которого голова чувствует себя легче.',
    includes: ['Скраб и очищение', 'Массаж головы и шеи', 'Горячее полотенце и тоник'],
    duration: '30 минут',
    price: '2 400 ₽',
  },
  {
    id: 'kids',
    category: 'hair',
    name: 'Стрижка 6–12 лет',
    tagline: 'Спокойно и бережно',
    description:
      'Без уговоров и лишней суеты. Находим общий язык с юным гостем и делаем форму, которая нравится и ему, и родителям.',
    includes: ['Мягкий старт и знакомство', 'Аккуратная стрижка', 'Лёгкая укладка'],
    duration: '40 минут',
    price: '2 800 ₽',
  },
]

export const galleryCategories: GalleryCategory[] = [
  { id: 'all', label: 'Все работы' },
  { id: 'hair', label: 'Стрижки' },
  { id: 'beard', label: 'Борода' },
  { id: 'atmosphere', label: 'Атмосфера' },
]

export const galleryItems: GalleryItem[] = [
  {
    id: 'low-fade',
    category: 'hair',
    title: 'Low fade',
    subtitle: 'Чистая геометрия перехода',
    alt: 'Мужская стрижка low fade с плавным переходом, вид сбоку',
    src: '/images/work-low-fade.webp',
    srcSet: '/images/work-low-fade-640.webp 640w, /images/work-low-fade.webp 1280w',
    width: 1280,
    height: 853,
    smallWidth: 640,
    smallHeight: 427,
  },
  {
    id: 'portrait',
    category: 'hair',
    title: 'Классика ножницами',
    subtitle: 'Мягкая форма и естественная текстура',
    alt: 'Барбер оформляет волнистые волосы клиента ножницами в тёмном зале',
    src: '/images/hero-portrait.webp',
    srcSet: '/images/hero-portrait.webp 853w',
    width: 853,
    height: 1280,
    smallWidth: 853,
    smallHeight: 1280,
  },
  {
    id: 'beard',
    category: 'beard',
    title: 'Оформление бороды',
    subtitle: 'Линия, форма, характер',
    alt: 'Барбер аккуратно подравнивает бороду клиента',
    src: '/images/work-beard.webp',
    srcSet: '/images/work-beard-640.webp 640w, /images/work-beard.webp 1280w',
    width: 1280,
    height: 854,
    smallWidth: 640,
    smallHeight: 427,
  },
  {
    id: 'fade',
    category: 'hair',
    title: 'Текстурная стрижка',
    subtitle: 'Объём, который держится',
    alt: 'Барбер работает над объёмной текстурной стрижкой клиента',
    src: '/images/work-fade.webp',
    srcSet: '/images/work-fade-640.webp 640w, /images/work-fade.webp 853w',
    width: 853,
    height: 1280,
    smallWidth: 640,
    smallHeight: 960,
  },
  {
    id: 'straight-razor',
    category: 'beard',
    title: 'Опасная бритва',
    subtitle: 'Ритуал в чёрно-белом',
    alt: 'Чёрно-белый кадр: барбер бреет клиента опасной бритвой',
    src: '/images/work-straight-razor.webp',
    srcSet: '/images/work-straight-razor-640.webp 640w, /images/work-straight-razor.webp 1280w',
    width: 1280,
    height: 854,
    smallWidth: 640,
    smallHeight: 427,
  },
  {
    id: 'interior-chair',
    category: 'atmosphere',
    title: 'Кресло мастера',
    subtitle: 'Место, где начинается ритуал',
    alt: 'Винтажное барберское кресло в тёплом свете',
    src: '/images/interior-chair.webp',
    srcSet: '/images/interior-chair-640.webp 640w, /images/interior-chair.webp 1280w',
    width: 1280,
    height: 853,
    smallWidth: 640,
    smallHeight: 427,
  },
  {
    id: 'haircut',
    category: 'hair',
    title: 'Работа в деталях',
    subtitle: 'Каждый сантиметр имеет значение',
    alt: 'Барбер стрижёт клиента в кресле под тёплым светом',
    src: '/images/work-haircut.webp',
    srcSet: '/images/work-haircut-640.webp 640w, /images/work-haircut.webp 1280w',
    width: 1280,
    height: 853,
    smallWidth: 640,
    smallHeight: 427,
  },
  {
    id: 'crop',
    category: 'atmosphere',
    title: 'Мастер за работой',
    subtitle: 'Ножницы, гребень, выверенный жест',
    alt: 'Барбер в шляпе стрижёт клиента ножницами и гребнем',
    src: '/images/work-crop.webp',
    srcSet: '/images/work-crop-640.webp 640w, /images/work-crop.webp 1280w',
    width: 1280,
    height: 888,
    smallWidth: 640,
    smallHeight: 444,
  },
  {
    id: 'shave',
    category: 'beard',
    title: 'Линия усов',
    subtitle: 'Точность до миллиметра',
    alt: 'Крупный план: мастер выводит линию усов опасной бритвой',
    src: '/images/work-shave.webp',
    srcSet: '/images/work-shave-640.webp 640w, /images/work-shave.webp 1280w',
    width: 1280,
    height: 935,
    smallWidth: 640,
    smallHeight: 468,
  },
  {
    id: 'salon',
    category: 'atmosphere',
    title: 'Атмосфера студии',
    subtitle: 'Тишина, свет и любимое дело',
    alt: 'Барбер в клетчатой рубашке работает с клиентом в студии',
    src: '/images/work-salon.webp',
    srcSet: '/images/work-salon-640.webp 640w, /images/work-salon.webp 1280w',
    width: 1280,
    height: 853,
    smallWidth: 640,
    smallHeight: 427,
  },
]

export const principles: Principle[] = [
  {
    number: '01',
    title: 'Форма начинается с разговора',
    text: 'Сначала слушаю, как вы живёте и что хотите видеть в зеркале. Потом беру инструмент.',
  },
  {
    number: '02',
    title: 'Тишина — часть сервиса',
    text: 'Один гость, одно кресло, никакой спешки и очередей. Время визита принадлежит только вам.',
  },
  {
    number: '03',
    title: 'Детали решают',
    text: 'Линия виска, переход, посадка бороды. Именно в них читается характер и уровень работы.',
  },
]

export const bookingSteps = [
  {
    number: '01',
    title: 'Выберите услугу и желаемое время',
    text: 'Отметьте то, что важно: формат, день и удобный час. Это пожелание, а не бронь.',
  },
  {
    number: '02',
    title: 'Соберите текст заявки',
    text: 'Форма ниже сразу покажет сообщение. Ничего не отправляется на сервер и не сохраняется.',
  },
  {
    number: '03',
    title: 'Отправьте сообщение в Telegram',
    text: 'Откроется официальная страница t.me/share. Вы сами выберете чат и подтвердите детали в переписке.',
  },
]

export const timeSlots = ['Гибко', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00']

export const faqItems: FaqItem[] = [
  {
    question: 'Это официальный сайт барбершопа?',
    answer:
      'Нет. VERNITSKIY BARBER STUDIO — демонстрационный концепт. Студия, мастер, цены и локация вымышлены и созданы только для показа дизайна и сценария сервиса.',
  },
  {
    question: 'Можно ли забронировать время через сайт?',
    answer:
      'Нет. Форма лишь собирает текст заявки и открывает Telegram. Время не резервируется, оплата не проводится, данные никуда не отправляются и не сохраняются.',
  },
  {
    question: 'Фотографии в галерее — работы мастера?',
    answer:
      'Нет. Это стоковые изображения с Pixabay, подобранные как визуальный референс для демонстрации дизайна. Они не являются портфолио реального мастера или студии.',
  },
  {
    question: 'Как работает кнопка «Открыть Telegram»?',
    answer:
      'Она открывает официальную страницу t.me/share с уже заполненным текстом. Вы сами выбираете получателя и отправляете сообщение. Сайт не имеет доступа к вашему Telegram и не отправляет заявку автоматически.',
  },
  {
    question: 'Можно ли использовать концепт как основу для реального проекта?',
    answer:
      'Да, как дизайнерскую и структурную основу. Перед запуском нужно заменить демо-контент, фотографии, цены и контакты, а для записи подключить реальный Telegram-аккаунт или бота.',
  },
]
