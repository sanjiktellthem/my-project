const SearchBar = ({ value, onChange }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs uppercase tracking-wide text-slate-400">
        Поиск
      </label>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Название или автор"
        className="rounded-2xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-400 focus:outline-none"
      />
    </div>
  );
};

export default SearchBar;
