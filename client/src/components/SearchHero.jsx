import { useRef, useEffect } from 'react';
import { Search, Sparkles, Wand2, X } from 'lucide-react';

const EXAMPLE_QUERIES = [
  { label: 'Remove photo background', query: 'remove background from photo for free' },
  { label: 'Free Photoshop alternative', query: 'free alternative to photoshop' },
  { label: 'Fix noisy podcast audio', query: 'my podcast audio has background noise' },
  { label: 'System architecture diagrams', query: 'create system architecture diagrams' },
  { label: 'Test REST APIs', query: 'test REST API endpoints in browser' },
  { label: 'Learn coding tutorials', query: 'learn to code from scratch with tutorials' }
];

export function SearchHero({ query, onQueryChange, intent, modalOpen }) {
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (modalOpen) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  return (
    <section className="pt-10 pb-6 text-center sm:pt-14 sm:pb-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-300">
          <Wand2 className="h-3.5 w-3.5" />
          <span>Your smart guide to the best web apps &amp; tutorials</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
          Tell Web App Guy what you need.{' '}
          <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">
            Get the right tool.
          </span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
          Natural-language semantic search that understands your task, intent, and budget—not just exact keywords.
        </p>

        {/* Glowing Search Input */}
        <div className="group relative mt-7">
          <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 opacity-20 blur transition duration-300 group-focus-within:opacity-45" />
          <div className="relative flex items-center rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-xl shadow-zinc-900/5 transition focus-within:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/95 dark:shadow-black/40">
            <Search className="ml-3.5 h-5 w-5 shrink-0 text-indigo-500" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="e.g. my podcast has background noise, free photoshop, merge pdfs..."
              aria-label="Search web apps and tools"
              className="w-full bg-transparent px-3 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none sm:text-base dark:text-zinc-100 dark:placeholder-zinc-500"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  onQueryChange('');
                  inputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="mr-1.5 rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <kbd className="mr-2 hidden rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-xs font-medium text-zinc-400 sm:inline-block dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-500">
                /
              </kbd>
            )}
          </div>
        </div>

        {/* Example Prompts */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">Try asking:</span>
          {EXAMPLE_QUERIES.map((item) => (
            <button
              key={item.query}
              type="button"
              onClick={() => onQueryChange(item.query)}
              className="rounded-full border border-zinc-200 bg-white/90 px-3 py-1 text-xs font-medium text-zinc-600 transition hover:-translate-y-0.5 hover:border-indigo-400/50 hover:bg-indigo-500/10 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400 dark:hover:border-indigo-500/40 dark:hover:text-indigo-300"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* NLP Understanding Strip */}
        {intent && query.trim() && (
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-3.5 py-2.5 text-left text-xs backdrop-blur-sm dark:bg-indigo-500/10">
            <span className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-indigo-400">
              <Sparkles className="h-3.5 w-3.5" />
              NLP Understood:
            </span>
            {intent.detectedTask && (
              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-medium text-violet-700 dark:text-violet-300">
                Task: {intent.detectedTask}
              </span>
            )}
            {intent.keywords.length > 0 && (
              <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                Keywords: <strong className="font-medium text-zinc-900 dark:text-zinc-100">{intent.keywords.join(', ')}</strong>
              </span>
            )}
            {intent.alternativeTarget && (
              <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                Alternatives to: <strong className="font-medium text-zinc-900 dark:text-zinc-100">{intent.alternativeTarget}</strong>
              </span>
            )}
            {intent.pricingFilter && (
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-medium text-emerald-700 dark:text-emerald-300">
                {intent.pricingFilter === 'open_source' ? 'Open Source' : 'Free / Open Source'}
              </span>
            )}
            {intent.wantsTutorial && (
              <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-medium text-sky-700 dark:text-sky-300">
                Includes Tutorials
              </span>
            )}
            {intent.expandedConcepts.length > 0 && (
              <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
                Related: {intent.expandedConcepts.slice(0, 5).join(', ')}
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
