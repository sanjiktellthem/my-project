import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import { books } from '../data/books';
import { useFavorites } from '../context/FavoritesContext';
import Modal from '../components/Modal';
import BookList from '../components/BookList';

const BookDetails = () => {
  const { id } = useParams();
  const [isOpen, setIsOpen] = useState(false);
  const { favorites, toggleFavorite } = useFavorites();
  const book = books.find((item) => item.id === id);

  if (!book) {
    return (
      <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-10">
        <h1 className="text-2xl font-semibold text-white">Книга не найдена</h1>
        <Link to="/catalog" className="mt-4 inline-block text-brand-300">
          Вернуться в каталог →
        </Link>
      </div>
    );
  }

  const isFavorite = favorites.includes(book.id);
  const similar = books.filter(
    (item) => item.category === book.category && item.id !== book.id
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-10">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/40">
          <img
            src={book.cover}
            alt={book.title}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-widest text-brand-200">
            {book.category}
          </p>
          <h1 className="text-3xl font-semibold text-white">{book.title}</h1>
          <p className="text-slate-400">{book.author}</p>
          <div className="flex items-center gap-4 text-sm text-slate-300">
            <span>⭐ {book.rating}</span>
            <span>Год: {book.year}</span>
          </div>
          <p className="text-slate-200">{book.description}</p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white"
            >
              Читать фрагмент
            </button>
            <button
              type="button"
              onClick={() => toggleFavorite(book.id)}
              className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100"
            >
              {isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            </button>
            <Link
              to="/catalog"
              className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100"
            >
              Назад в каталог
            </Link>
          </div>
        </div>
      </div>

      <section className="mt-14 space-y-6">
        <h2 className="text-2xl font-semibold text-white">Похожие книги</h2>
        <BookList books={similar.slice(0, 3)} />
      </section>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Эксклюзивный фрагмент"
        description="Фрагмент доступен только для демонстрации в портфолио."
      >
        <p className="text-sm text-slate-300">
          «{book.title}» — это история о том, как одна идея способна изменить
          привычный ход событий. В этом фрагменте мы делимся атмосферой книги,
          чтобы вы почувствовали ритм повествования.
        </p>
      </Modal>
    </div>
  );
};

export default BookDetails;
