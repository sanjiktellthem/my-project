const SortSelect = ({ value, onChange }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs uppercase tracking-wide text-slate-400">
        Сортировка
      </label>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-2xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-sm text-slate-100 focus:border-brand-400 focus:outline-none"
      >
        <option value="popular">По популярности</option>
        <option value="rating">По рейтингу</option>
        <option value="year">По году</option>
      </select>
    </div>
  );
};

export default SortSelect;
