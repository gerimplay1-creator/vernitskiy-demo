# VERNITSKIY BARBER STUDIO — демонстрационный концепт сайта

Одностраничный премиальный сайт-концепт барбершопа: тёмный чёрно-графитовый фон, белая типографика, золотистые акценты, плавные анимации и адаптив под смартфоны.

> **DEMO / CONCEPT.** Это демонстрационный макет, а не официальный сайт реального мастера или студии. Имя мастера, цены, адрес, график и работы — вымышленные. Сайт не принимает оплату и не бронирует время.

## Стек

- Vite 8 + React 19 + TypeScript 7
- Чистый CSS с токенами (`src/styles/`) — без UI-библиотек и тяжёлых анимационных движков
- Шрифты самохостятся через `@fontsource` (Cormorant Garamond + Manrope), иконки — `lucide-react`
- Фотографии — WebP с ресайзом под смартфоны (`srcset`), hero-изображение предзагружается

## Публикация на GitHub Pages

Проект настроен для размещения как project site репозитория `vernitskiy-demo`:
адрес будет `https://<ваш-логин>.github.io/vernitskiy-demo/`.

В `vite.config.ts` задан `base: '/vernitskiy-demo/'`, все пути к картинкам,
шрифтам и бандлам строятся от `import.meta.env.BASE_URL`, поэтому сайт
работает из подпапки домена. В репозиторий включён workflow
`.github/workflows/deploy.yml`, который собирает и публикует сайт при каждом
push в `main`.

Шаги публикации:

1. Создайте на GitHub публичный репозиторий `vernitskiy-demo` и запушьте код в ветку `main`.
2. В репозитории откройте **Settings → Pages → Build and deployment → Source** и выберите **GitHub Actions**.
3. Дождитесь завершения workflow **Deploy to GitHub Pages** (вкладка **Actions**). Сайт появится по адресу `https://<ваш-логин>.github.io/vernitskiy-demo/`.

Если репозиторий называется иначе — поменяйте значение `base` в `vite.config.ts` на `/<имя-репозитория>/` и пересоберите `npm run build`.

## Команды

```bash
npm install       # установка зависимостей
npm run dev       # dev-сервер Vite (http://localhost:5173)
npm run build     # проверка типов (tsc -b) и production-сборка в dist/
npm run preview   # локальный просмотр собранного dist/
npm run lint      # oxlint
```

## Разделы страницы

1. **Главная** — hero с портретом, штамп-эмблема, ключевые преимущества, бегущая строка.
2. **Услуги и цены** — 8 услуг с фильтром по категориям (стрижки, борода и бритьё, уход). Кнопка «Записаться» подставляет выбранную услугу в форму записи.
3. **Галерея работ** — 10 кадров с фильтром и полноэкранным просмотром (стрелки, Escape, счётчик, свайп-навигация с клавиатуры).
4. **О мастере** — портрет, принципы работы, метрики, предупреждение о вымышленном персонаже.
5. **Контакты** — Telegram, локация, график, блок «Важно» с дисклеймером, FAQ.
6. **Запись через Telegram** — форма собирает текст заявки и передаёт его в Telegram.

## Как работает запись через Telegram

Сайт не имеет backend и ничего не отправляет на сервер. Форма записи:

1. Собирает черновик сообщения (услуга, желаемая дата и время, имя, контакт, комментарий) и показывает его в блоке предпросмотра.
2. Кнопка **«Скопировать текст»** кладёт готовое сообщение в буфер обмена.
3. Кнопка **«Открыть Telegram с заявкой»** открывает официальную страницу `https://t.me/share/url?url=…&text=…` в новой вкладке. Дальше пользователь сам выбирает чат и отправляет сообщение.

В текст сообщения добавляется пометка о том, что это демо-заявка и время не забронировано. Сайт **не бронирует время, не хранит персональные данные и не принимает оплату**. Чтобы подключить реальную запись, потребуется собственный бот или аккаунт Telegram и, при необходимости, backend.

## Структура проекта

```
index.html                  метатеги, OG, favicon, preload hero-фото
public/images/              оптимизированные WebP-фотографии и версии -640 для мобильных
public/favicon.svg          монограмма V
src/main.tsx                точка входа, подключение шрифтов и стилей
src/App.tsx                 сборка страницы, активная секция, переход по hash
src/data/content.ts         услуги, галерея, FAQ, шаги записи, слоты времени
src/utils/telegram.ts       сборка текста заявки и share-ссылки Telegram, копирование
src/utils/scroll.ts         плавная прокрутка к секции с учётом prefers-reduced-motion
src/hooks/useLockBodyScroll.ts
src/components/             Header, Hero, Marquee, Services, Gallery, About, Booking, Contacts, Footer, MobileCta, Reveal, Logo
src/styles/                 base.css (токены и база), theme.css, components.css, sections.css, responsive.css
```

## Доступность и адаптив

- Семантические ориентиры (`header`, `main`, `section`, `footer`, `aside`), ссылка «к содержанию», видимый фокус.
- Меню и лайтбокс закрываются по Escape, удерживают фокус, блокируют прокрутку фона.
- Анимации появления отключаются при `prefers-reduced-motion`.
- Брейкпоинты для смартфонов, планшетов и десктопа; на мобильных есть плавающая кнопка записи.

## Фотографии

Все изображения — стоковые референсы с Pixabay (лицензия Pixabay Content License), а не портфолио реального мастера. Оригиналы и промежуточные JPG лежат в `public/stock/` и в сборке не используются — перед публикацией папку `public/stock/` можно удалить.

| Файл в `public/images/` | Автор на Pixabay | Источник |
| --- | --- | --- |
| `hero-portrait.webp` | mostafa_meraji | https://pixabay.com/photos/hair-stylist-business-barber-7099179/ |
| `master-portrait.webp` | Macroodry | https://pixabay.com/photos/barber-men-beard-barbershop-style-8254067/ |
| `work-low-fade.webp` | louiscarter196 | https://pixabay.com/photos/hairstyle-low-fade-mens-haircut-10552929/ |
| `work-beard.webp` | mostafa_meraji | https://pixabay.com/photos/barber-barber-shop-men-haircut-6818727/ |
| `work-fade.webp` | mostafa_meraji | https://pixabay.com/photos/haircut-barbershop-iran-barber-6974237/ |
| `work-straight-razor.webp` | 12019 | https://pixabay.com/photos/barber-barbershop-shave-shaving-1979440/ |
| `interior-chair.webp` | ClickerHappy | https://pixabay.com/photos/barber-chair-salon-hairdresser-1453064/ |
| `work-haircut.webp` | mostafa_meraji | https://pixabay.com/photos/barber-shop-iran-cosmetology-5212058/ |
| `work-crop.webp` | vahidkanani | https://pixabay.com/photos/barber-barbershop-haircut-5194406/ |
| `work-shave.webp` | jackmac34 | https://pixabay.com/photos/barber-beard-shaver-shaving-3173419/ |
| `work-salon.webp` | mostafa_meraji | https://pixabay.com/photos/barber-shop-job-work-occupation-6797998/ |

## Ограничения концепта

- Нет backend, базы данных, аналитики, онлайн-оплаты и реального бронирования.
- Нет платных API и внешних сервисов, кроме открытия официальной share-страницы Telegram по действию пользователя.
- В `index.html` стоит `noindex, nofollow`, чтобы демо-концепт не выдавался поисковиками за официальный сайт.
- Цены, услуги, адрес («Москва · Патриаршие пруды»), график и слоты времени — демонстрационные.
