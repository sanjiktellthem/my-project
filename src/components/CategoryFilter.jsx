const CategoryFilter = ({ categories, value, onChange }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs uppercase tracking-wide text-slate-400">
        Категория
      </label>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-2xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-sm text-slate-100 focus:border-brand-400 focus:outline-none"
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;
