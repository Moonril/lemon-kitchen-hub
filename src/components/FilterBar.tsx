import { useRecipeStore } from '@/store/recipe-store';
import { SortOption } from '@/types/recipe';
import { useT } from '@/hooks/use-language';

export function FilterBar() {
  const t = useT();
  const {
    filterCategory,
    setFilterCategory,
    filterMaxPrepTime,
    setFilterMaxPrepTime,
    sortBy,
    setSortBy,
    getCategories,
  } = useRecipeStore();

  const categories = getCategories();

  const prepTimeOptions = [
    { label: t('filter.any'), value: null },
    { label: '≤ 15m', value: 15 },
    { label: '≤ 30m', value: 30 },
    { label: '≤ 60m', value: 60 },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3 py-4 border-b border-border">
      {/* Categories */}
      <div className="flex gap-1 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setFilterCategory(null)}
          className={`shrink-0 px-3 py-1.5 text-xs font-mono uppercase tracking-widest border transition-colors ${
            filterCategory === null
              ? 'border-foreground bg-foreground text-background'
              : 'border-border text-muted-foreground hover:text-foreground'
          }`}
        >
          {t('filter.all')}
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(filterCategory === cat ? null : cat)}
            className={`shrink-0 px-3 py-1.5 text-xs font-mono uppercase tracking-widest border transition-colors ${
              filterCategory === cat
                ? 'border-foreground bg-foreground text-background'
                : 'border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="h-4 w-px bg-border hidden sm:block" />

      {/* Prep time */}
      <div className="flex gap-1">
        {prepTimeOptions.map((opt) => (
          <button
            key={opt.label}
            onClick={() => setFilterMaxPrepTime(opt.value)}
            className={`shrink-0 px-3 py-1.5 text-xs font-mono uppercase tracking-widest border transition-colors ${
              filterMaxPrepTime === opt.value
                ? 'border-foreground bg-foreground text-background'
                : 'border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="h-4 w-px bg-border hidden sm:block" />

      {/* Sort */}
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value as SortOption)}
        className="bg-transparent text-xs font-mono uppercase tracking-widest text-muted-foreground border border-border px-3 py-1.5 focus:outline-none focus:border-foreground cursor-pointer"
      >
        <option value="newest">{t('filter.sort.newest')}</option>
        <option value="alphabetical">{t('filter.sort.alpha')}</option>
      </select>
    </div>
  );
}
