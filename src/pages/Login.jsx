import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { isAuthenticated, user, login, logout } = useAuth();
  const navigate = useNavigate();
  const [formState, setFormState] = useState({ name: '', email: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    login(formState);
    navigate('/catalog');
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 pb-16 pt-10">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8">
        <h1 className="text-3xl font-semibold text-white">Аккаунт</h1>
        <p className="mt-2 text-slate-400">
          Авторизуйтесь, чтобы сохранять избранное и синхронизировать прогресс.
        </p>

        {isAuthenticated ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-300">
              Вы вошли как <span className="font-semibold text-white">{user?.name}</span>
              <br />
              <span className="text-slate-400">{user?.email}</span>
            </div>
            <button
              type="button"
              onClick={logout}
              className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100"
            >
              Выйти из аккаунта
            </button>
          </div>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-xs uppercase tracking-wide text-slate-400">
                Имя
              </label>
              <input
                name="name"
                value={formState.name}
                onChange={handleChange}
                placeholder="Введите ваше имя"
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-sm text-slate-100"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wide text-slate-400">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                placeholder="name@email.com"
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-sm text-slate-100"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white"
            >
              Войти
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
