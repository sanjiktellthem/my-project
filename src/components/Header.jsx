import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { cn } from '../utils/cn';

const navLinkClass = ({ isActive }) =>
  cn(
    'rounded-full px-4 py-2 text-sm font-medium transition',
    isActive
      ? 'bg-brand-500 text-white'
      : 'text-slate-200 hover:bg-slate-800 hover:text-white'
  );

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { favorites } = useFavorites();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500 text-lg font-bold">
            OL
          </div>
          <div>
            <p className="text-lg font-semibold">Online Library</p>
            <p className="text-xs text-slate-400">Цифровая полка для вдохновения</p>
          </div>
        </Link>
        <nav className="flex items-center gap-2">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/catalog" className={navLinkClass}>
            Catalog
          </NavLink>
          <Link to="/catalog#favorites" className={navLinkClass}>
            Favorites ({favorites.length})
          </Link>
          {isAuthenticated ? (
            <button
              type="button"
              onClick={logout}
              className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-brand-400 hover:text-white"
            >
              Logout ({user?.name})
            </button>
          ) : (
            <NavLink to="/login" className={navLinkClass}>
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
