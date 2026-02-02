import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-6xl font-semibold text-brand-400">404</p>
      <h1 className="mt-4 text-3xl font-semibold text-white">Страница не найдена</h1>
      <p className="mt-3 text-slate-400">
        Возможно, страница была удалена или вы ошиблись адресом.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white"
      >
        Вернуться домой
      </Link>
    </div>
  );
};

export default NotFound;
