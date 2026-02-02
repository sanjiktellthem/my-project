import {
  BookOpen,
  Calendar,
  Headphones,
  HeartHandshake,
  Laptop2,
  Search,
  Star,
  Users,
} from "lucide-react";

const highlights = [
  {
    title: "Сканируем, чтобы беречь книги",
    description:
      "Новые поступления оцифровываются за 48 часов и доступны для онлайн-чтения в личном кабинете.",
  },
  {
    title: "Персональные рекомендации",
    description:
      "Алгоритм учитывает вашу историю чтения, темп и любимые жанры, чтобы находить идеальные книги.",
  },
  {
    title: "Библиотека без границ",
    description:
      "Доступ к фонду из любого устройства и синхронизация заметок между мобильным и десктопом.",
  },
];

const categories = [
  { name: "Современная проза", count: "1 280 книг" },
  { name: "Научпоп", count: "860 книг" },
  { name: "Детская литература", count: "540 книг" },
  { name: "Классика", count: "1 110 книг" },
  { name: "Бизнес и маркетинг", count: "420 книг" },
  { name: "Комиксы и графика", count: "390 книг" },
];

const featuredBooks = [
  {
    title: "Город среди облаков",
    author: "Айлин Рахимова",
    tag: "Новинка недели",
  },
  {
    title: "Технологии для жизни",
    author: "Дамир Кенжебеков",
    tag: "Популярное",
  },
  {
    title: "Маленькая лаборатория",
    author: "Алексей Мартынов",
    tag: "Детям",
  },
];

const events = [
  {
    time: "10:00",
    title: "Утренняя читательская сессия",
    description: "Тихий час, совместное чтение, плейлист от кураторов.",
  },
  {
    time: "14:00",
    title: "Лекция «Будущее библиотек»",
    description: "Онлайн-встреча с архитекторами цифровых фондов.",
  },
  {
    time: "18:30",
    title: "Клуб любителей фантастики",
    description: "Обсуждаем «Марсианские хроники» и новые релизы.",
  },
];

const testimonials = [
  {
    quote:
      "«За неделю собрала свою полку мечты. Удобный поиск, никакой рекламы и живые рекомендации».",
    name: "Алина • дизайнер",
  },
  {
    quote:
      "«Очень нравятся подборки по настроению. Вечером включаю аудиокнигу и расслабляюсь».",
    name: "Руслан • продукт-менеджер",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/20 text-emerald-300">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-emerald-300/80">
                Lumi Library
              </p>
              <p className="text-lg font-semibold">Онлайн-библиотека</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a className="transition hover:text-white" href="#catalog">
              Каталог
            </a>
            <a className="transition hover:text-white" href="#events">
              События
            </a>
            <a className="transition hover:text-white" href="#membership">
              Подписка
            </a>
            <button className="rounded-full border border-emerald-400/40 px-5 py-2 text-emerald-200 transition hover:border-emerald-300 hover:text-white">
              Войти
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-emerald-400/20 blur-[120px]" />
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest text-slate-200">
                <Star className="h-4 w-4 text-emerald-300" />
                150 000+ книг онлайн
              </span>
              <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
                Библиотека, которая живёт вместе с вами
              </h1>
              <p className="text-lg text-slate-300">
                Ищите, читайте, слушайте и сохраняйте любимые истории. Создавайте
                цифровые полки, делитесь рецензиями и присоединяйтесь к
                комьюнити читателей.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300">
                  Открыть каталог
                </button>
                <button className="rounded-full border border-white/20 px-6 py-3 text-sm text-white transition hover:border-white/40">
                  Посмотреть демо
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                    <p className="mt-2 text-xs text-slate-300">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Поиск по фонду</span>
                  <span>Сегодня доступно 18 240</span>
                </div>
                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3">
                  <Search className="h-4 w-4 text-emerald-300" />
                  <input
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-400"
                    placeholder="Найдите книгу, автора или тему"
                    type="text"
                  />
                </div>
                <div className="mt-6 space-y-3">
                  {featuredBooks.map((book) => (
                    <div
                      key={book.title}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold">{book.title}</p>
                        <p className="text-xs text-slate-400">{book.author}</p>
                      </div>
                      <span className="rounded-full border border-emerald-400/30 px-3 py-1 text-[11px] text-emerald-200">
                        {book.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-emerald-400/20 p-3 text-emerald-200">
                      <Headphones className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Аудиокниги</p>
                      <p className="text-xs text-slate-400">
                        3 200 часов звучания
                      </p>
                    </div>
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-emerald-400/20 p-3 text-emerald-200">
                      <Laptop2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Синхронизация</p>
                      <p className="text-xs text-slate-400">
                        Читайте без потери заметок
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="catalog" className="mx-auto w-full max-w-6xl px-6 py-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                Категории
              </p>
              <h2 className="mt-3 text-3xl font-semibold">
                Соберите персональную полку
              </h2>
            </div>
            <button className="rounded-full border border-white/20 px-5 py-2 text-sm text-white transition hover:border-emerald-300">
              Смотреть весь каталог
            </button>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {categories.map((category) => (
              <div
                key={category.name}
                className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:border-emerald-300/70"
              >
                <p className="text-lg font-semibold">{category.name}</p>
                <p className="mt-2 text-sm text-slate-400">{category.count}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-10">
          <div className="grid gap-6 rounded-[32px] border border-white/10 bg-gradient-to-br from-emerald-400/20 via-slate-950/40 to-slate-950 px-8 py-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold">
                Гибкий формат доступа к фонду
              </h3>
              <p className="text-sm text-slate-300">
                Подключайте читательский билет, семейные профили и корпоративные
                аккаунты. Весь прогресс сохраняется автоматически.
              </p>
              <div className="flex flex-wrap gap-3 text-xs text-slate-200">
                <span className="rounded-full border border-white/20 px-4 py-2">
                  Электронная полка
                </span>
                <span className="rounded-full border border-white/20 px-4 py-2">
                  Гибкие лицензии
                </span>
                <span className="rounded-full border border-white/20 px-4 py-2">
                  Коллекции для команд
                </span>
              </div>
            </div>
            <div className="grid gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-emerald-300" />
                  <div>
                    <p className="text-sm font-semibold">12 400 активных</p>
                    <p className="text-xs text-slate-400">читателей в месяц</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-3">
                  <HeartHandshake className="h-5 w-5 text-emerald-300" />
                  <div>
                    <p className="text-sm font-semibold">450 партнёров</p>
                    <p className="text-xs text-slate-400">издательств</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="events" className="mx-auto w-full max-w-6xl px-6 py-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                События
              </p>
              <h2 className="mt-3 text-3xl font-semibold">
                Программы и встречи для читателей
              </h2>
            </div>
            <button className="rounded-full border border-white/20 px-5 py-2 text-sm text-white transition hover:border-emerald-300">
              Календарь встреч
            </button>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-5"
              >
                <div className="flex items-center gap-2 text-sm text-emerald-200">
                  <Calendar className="h-4 w-4" />
                  {event.time}
                </div>
                <p className="mt-3 text-lg font-semibold">{event.title}</p>
                <p className="mt-2 text-sm text-slate-400">{event.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="membership" className="mx-auto w-full max-w-6xl px-6 py-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
              <h3 className="text-2xl font-semibold">Тариф «Читатель+»</h3>
              <p className="mt-3 text-sm text-slate-400">
                Всё для вдумчивого чтения: безлимитный каталог, офлайн-доступ и
                семейные профили.
              </p>
              <div className="mt-6 space-y-3 text-sm text-slate-200">
                <p>• 12 книг в офлайне одновременно</p>
                <p>• аудиокниги и заметки</p>
                <p>• приоритетная поддержка</p>
              </div>
              <div className="mt-8 flex items-end gap-3">
                <span className="text-4xl font-semibold">1 290 ₸</span>
                <span className="text-sm text-slate-400">/ месяц</span>
              </div>
              <button className="mt-6 w-full rounded-full bg-emerald-400 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300">
                Подключить тариф
              </button>
            </div>
            <div className="grid gap-4">
              {testimonials.map((item) => (
                <div
                  key={item.name}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6"
                >
                  <p className="text-sm text-slate-200">{item.quote}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.3em] text-slate-400">
                    {item.name}
                  </p>
                </div>
              ))}
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-lg font-semibold">Нужно решение для школы?</p>
                <p className="mt-2 text-sm text-slate-400">
                  Подключим доступ для групп, настроим подборки и аналитические
                  отчёты для педагогов.
                </p>
                <button className="mt-4 rounded-full border border-white/20 px-5 py-2 text-sm text-white transition hover:border-emerald-300">
                  Запросить демо
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-10 border-t border-white/10 bg-slate-950/80">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="space-y-3">
            <p className="text-lg font-semibold">Lumi Library</p>
            <p className="text-sm text-slate-400">
              Онлайн-платформа для чтения и совместных образовательных
              программ. Открываем доступ к знаниям из любой точки мира.
            </p>
          </div>
          <div className="space-y-2 text-sm text-slate-400">
            <p className="font-semibold text-slate-200">Сервис</p>
            <p>Каталог</p>
            <p>Подписка</p>
            <p>Для школ</p>
          </div>
          <div className="space-y-2 text-sm text-slate-400">
            <p className="font-semibold text-slate-200">Связаться</p>
            <p>support@lumilibrary.kz</p>
            <p>+7 (727) 000-24-24</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
