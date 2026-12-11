import { LayoutGrid, List } from 'lucide-react';

export function FilterBar({
  categories,
  selectedCategory,
  onSelectCategory,
  pricing,
  onPricingChange,
  sort,
  onSortChange,
  viewMode,
  onViewModeChange
}) {
  return (
    <section className="filter-bar flex flex-col gap-3 border-b border-zinc-200 pb-4 lg:flex-row lg:items-center lg:justify-between dark:border-zinc-800/80">
      <div className="category-tabs flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter by category">
        <button
          type="button"
          onClick={() => onSelectCategory('All')}
          className={`category-tab rounded-full px-3 py-1.5 text-xs font-medium transition ${
            selectedCategory === 'All'
              ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
              : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200'
          }`}
        >
          All
        </button>
        {categories.map((cat) => {
          const active = selectedCategory === cat.category;
          return (
            <button
              key={cat.category}
              type="button"
              onClick={() => onSelectCategory(cat.category)}
              className={`category-tab rounded-full px-3 py-1.5 text-xs font-medium transition ${
                active
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200'
              }`}
            >
              {cat.category}{' '}
              <span className={active ? 'opacity-70' : 'text-zinc-400 dark:text-zinc-500'}>
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="filter-controls flex flex-wrap items-center gap-2">
        <select
          value={pricing}
          onChange={(e) => onPricingChange(e.target.value)}
          aria-label="Filter by pricing"
          className="filter-select rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
        >
          <option value="All">All Pricing</option>
          <option value="Free">Free</option>
          <option value="Open Source">Open Source</option>
          <option value="Freemium">Freemium</option>
          <option value="Paid">Paid</option>
        </select>

        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort results"
          className="filter-select rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
        >
          <option value="relevance">Sort: Best Match</option>
          <option value="rating">Sort: Highest Rated</option>
          <option value="name">Sort: Name (A–Z)</option>
        </select>

        <div className="view-toggle flex items-center rounded-xl border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            aria-label="Grid view"
            className={`rounded-lg p-1.5 transition ${
              viewMode === 'grid'
                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                : 'text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('list')}
            aria-label="List view"
            className={`rounded-lg p-1.5 transition ${
              viewMode === 'list'
                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                : 'text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
            }`}
          >
            <List className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
