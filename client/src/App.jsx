import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, SearchX } from 'lucide-react';
import { toolsApi } from './api/toolsApi';
import { useDebounce } from './hooks/useDebounce';
import { FloatingBackdrop } from './components/FloatingBackdrop';
import { Navbar } from './components/Navbar';
import { SearchHero } from './components/SearchHero';
import { FilterBar } from './components/FilterBar';
import { ToolCard } from './components/ToolCard';
import { ToolDetailModal } from './components/ToolDetailModal';
import { AddToolModal } from './components/AddToolModal';

export function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [pricing, setPricing] = useState('All');
  const [sort, setSort] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');

  const [results, setResults] = useState([]);
  const [categories, setCategories] = useState([]);
  const [totalIndexed, setTotalIndexed] = useState(0);
  const [intent, setIntent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedTool, setSelectedTool] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('wag-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const cursorRef = useRef(null);

  const debouncedQuery = useDebounce(query, 180);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('wag-theme', theme);
  }, [theme]);

  useEffect(() => {
    const pointer = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!pointer.matches) return undefined;

    document.documentElement.classList.add('cursor-ready');
    const moveCursor = (event) => {
      const cursor = cursorRef.current;
      if (!cursor) return;
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.classList.add('cursor-visible');
      const target = event.target instanceof Element
        ? event.target.closest('a, button, input, select, textarea, [role="button"]')
        : null;
      cursor.classList.toggle('is-hovering', Boolean(target));
    };
    const hideCursor = () => cursorRef.current?.classList.remove('cursor-visible', 'is-hovering');
    const updatePointerMode = () => {
      document.documentElement.classList.toggle('cursor-ready', pointer.matches);
      if (!pointer.matches) hideCursor();
    };

    window.addEventListener('pointermove', moveCursor, { passive: true });
    window.addEventListener('pointerleave', hideCursor);
    pointer.addEventListener('change', updatePointerMode);
    return () => {
      window.removeEventListener('pointermove', moveCursor);
      window.removeEventListener('pointerleave', hideCursor);
      pointer.removeEventListener('change', updatePointerMode);
      document.documentElement.classList.remove('cursor-ready');
    };
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(''), 3200);
  }, []);

  const fetchTools = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await toolsApi.search({
        q: debouncedQuery,
        category,
        pricing,
        sort
      });
      setResults(data.results);
      setCategories(data.categories);
      setTotalIndexed(data.totalIndexed);
      setIntent(data.intent);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load web apps.');
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, category, pricing, sort]);

  useEffect(() => {
    fetchTools();
  }, [fetchTools]);

  function resetAll() {
    setQuery('');
    setCategory('All');
    setPricing('All');
    setSort('relevance');
  }

  async function handleDeleteTool(id) {
    try {
      await toolsApi.deleteTool(id);
      setSelectedTool(null);
      showToast('Web app removed from database.');
      fetchTools();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not delete web app.');
    }
  }

  return (
    <div className="app-shell relative min-h-screen transition-colors">
      <FloatingBackdrop />
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
        <span className="cursor-arm cursor-arm--top" />
        <span className="cursor-arm cursor-arm--right" />
        <span className="cursor-arm cursor-arm--bottom" />
        <span className="cursor-arm cursor-arm--left" />
      </div>

      <Navbar
        totalIndexed={totalIndexed}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenAddModal={() => setAddModalOpen(true)}
        onResetHome={resetAll}
      />

      <main className="page-frame mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <SearchHero
          query={query}
          onQueryChange={setQuery}
          intent={intent}
          modalOpen={addModalOpen || selectedTool !== null}
        />

        <FilterBar
          categories={categories}
          selectedCategory={category}
          onSelectCategory={setCategory}
          pricing={pricing}
          onPricingChange={setPricing}
          sort={sort}
          onSortChange={setSort}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        <div className="result-meta mt-4 mb-4 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
          <span>
            {debouncedQuery.trim()
              ? `Showing ${results.length} semantic match${results.length === 1 ? '' : 'es'} for “${debouncedQuery.trim()}”`
              : `Showing ${results.length} web app${results.length === 1 ? '' : 's'}${category !== 'All' ? ` in ${category}` : ''}`}
          </span>
        </div>

        {error && (
          <div className="status-error mb-6 rounded-2xl border border-red-500/25 bg-red-500/10 p-4 text-sm text-red-500">
            {error}
          </div>
        )}

        {loading ? (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3' : 'space-y-3'}>
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="tool-skeleton h-52 animate-pulse rounded-2xl border border-zinc-200 bg-white/70 p-5 dark:border-zinc-800 dark:bg-zinc-900/50"
              />
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="empty-state rounded-2xl border border-dashed border-zinc-300 bg-white/70 px-6 py-16 text-center backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/40">
            <SearchX className="mx-auto h-10 w-10 text-zinc-400" />
            <h3 className="mt-3 text-base font-semibold text-zinc-900 dark:text-zinc-100">
              No matching web apps found
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
              Try describing your goal differently, clearing category filters, or add this web app to your database.
            </p>
            <div className="mt-5 flex justify-center gap-2.5">
              <button
                type="button"
                onClick={resetAll}
                className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() => setAddModalOpen(true)}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
              >
                + Add Web App
              </button>
            </div>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3' : 'space-y-3'}>
            {results.map((tool, index) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                index={index}
                viewMode={viewMode}
                onTagClick={(tag) => setQuery(tag)}
                onOpenDetails={setSelectedTool}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="app-footer border-t border-zinc-200 py-6 text-center text-xs text-zinc-400 dark:border-zinc-800/80 dark:text-zinc-500">
        Web App Guy MVP &middot; Dummy dataset active &middot; Ready for V2: URL health checks, region availability, voting &amp; AI assessment.
      </footer>

      <ToolDetailModal
        tool={selectedTool}
        onClose={() => setSelectedTool(null)}
        onSearchTerm={(term) => setQuery(term)}
        onDelete={handleDeleteTool}
      />

      <AddToolModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onCreated={(msg) => {
          showToast(msg);
          fetchTools();
        }}
      />

      {toast && (
        <div className="animate-card-in fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-zinc-900 px-4 py-2.5 text-xs font-medium text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
