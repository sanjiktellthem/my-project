import { Link } from 'react-router-dom';
import BookList from '../components/BookList';
import { books } from '../data/books';

const Home = () => {
  const topRated = [...books].sort((a, b) => b.rating - a.rating).slice(0, 6);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-10">
      <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-brand-200">
            Online Library
          </p>
          <h1 className="text-4xl font-semibold text-white md:text-5xl">
            Цифровая библиотека для внимательных читателей
          </h1>
          <p className="text-lg text-slate-300">
            Исследуйте коллекцию из тщательно отобранных книг, сохраняйте любимые
            истории и открывайте новые жанры в одном месте.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/catalog"
              className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-400"
            >
              Открыть каталог
            </Link>
            <Link
              to="/catalog#favorites"
              className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-brand-400"
            >
              Мои избранные
            </Link>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Что внутри</h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>• 20+ тщательно подобранных книг и жанров</li>
              <li>• Быстрый поиск, фильтры и сортировка</li>
              <li>• Избранное, сохраненное в localStorage</li>
              <li>• Тёмная тема для комфортного чтения</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-16 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white">Лучший рейтинг</h2>
          <Link to="/catalog" className="text-sm font-semibold text-brand-300">
            Смотреть все →
          </Link>
        </div>
        <BookList books={topRated} />
      </section>
    </div>
  );
};

export default Home;
