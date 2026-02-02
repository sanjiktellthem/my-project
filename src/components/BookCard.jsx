import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

const BookCard = ({ book }) => {
  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.includes(book.id);

  const handleFavorite = () => {
    toggleFavorite(book.id);
    window.dispatchEvent(
      new CustomEvent('ol-toast', {
        detail: {
          message: isFavorite
            ? `«${book.title}» удалена из избранного`
            : `«${book.title}» добавлена в избранное`
        }
      })
    );
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/40 shadow-lg shadow-slate-900/50 transition hover:-translate-y-1 hover:border-brand-400">
      <div className="relative h-56 overflow-hidden">
        <img
          src={book.cover}
          alt={book.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <button
          type="button"
          onClick={handleFavorite}
          className={`absolute right-4 top-4 rounded-full px-3 py-2 text-xs font-semibold transition ${
            isFavorite
              ? 'bg-brand-500 text-white'
              : 'bg-slate-900/80 text-slate-200 hover:bg-brand-500'
          }`}
        >
          {isFavorite ? 'В избранном' : 'В избранное'}
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>{book.category}</span>
          <span>{book.year}</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">{book.title}</h3>
          <p className="text-sm text-slate-400">{book.author}</p>
        </div>
        <p className="text-sm text-slate-300">{book.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-sm font-semibold text-amber-300">⭐ {book.rating}</span>
          <Link
            to={`/book/${book.id}`}
            className="text-sm font-semibold text-brand-300 transition hover:text-brand-200"
          >
            Подробнее →
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BookCard;
