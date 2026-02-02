import { useMemo, useState } from 'react';
import BookList from '../components/BookList';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';
import SortSelect from '../components/SortSelect';
import { useFavorites } from '../context/FavoritesContext';
import { useBooks } from '../hooks/useBooks';
import { books } from '../data/books';

const Catalog = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все');
  const [sort, setSort] = useState('popular');
  const { favorites } = useFavorites();

  const categories = useMemo(() => {
    const unique = new Set(books.map((book) => book.category));
    return ['Все', ...Array.from(unique)];
  }, []);

  const filtered = useBooks({ query, category, sort });
  const favoritesList = filtered.filter((book) => favorites.includes(book.id));

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold text-white">Каталог</h1>
        <p className="text-slate-400">
          Быстрый поиск по коллекции, фильтры и сортировки для удобного выбора.
        </p>
      </div>

      <section className="mt-8 grid gap-4 rounded-3xl border border-slate-800 bg-slate-900/40 p-6 md:grid-cols-3">
        <SearchBar value={query} onChange={setQuery} />
        <CategoryFilter
          categories={categories}
          value={category}
          onChange={setCategory}
        />
        <SortSelect value={sort} onChange={setSort} />
      </section>

      <section className="mt-10 space-y-6">
        <h2 className="text-xl font-semibold text-white">Все книги</h2>
        <BookList books={filtered} />
      </section>

      <section id="favorites" className="mt-14 space-y-6">
        <h2 className="text-xl font-semibold text-white">Избранное</h2>
        {favorites.length ? (
          <BookList books={favoritesList} />
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900/40 p-10 text-center text-slate-300">
            Добавьте книги в избранное, чтобы увидеть их здесь.
          </div>
        )}
      </section>
    </div>
  );
};

export default Catalog;
