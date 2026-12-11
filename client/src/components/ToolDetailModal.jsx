import { useEffect } from 'react';
import { BookOpen, ExternalLink, Globe, ShieldCheck, Star, Trash2, X } from 'lucide-react';

export function ToolDetailModal({ tool, onClose, onSearchTerm, onDelete }) {
  useEffect(() => {
    if (!tool) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tool, onClose]);

  if (!tool) return null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="modal-panel animate-card-in w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-start justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{tool.name}</h2>
              <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                {tool.pricing}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-zinc-500">{tool.category}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 px-6 py-5">
          <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{tool.description}</p>

          <div className="grid grid-cols-3 gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs dark:border-zinc-800 dark:bg-zinc-950/60">
            <div>
              <span className="text-zinc-400">Rating (MVP)</span>
              <div className="mt-1 flex items-center gap-1 font-semibold text-amber-500">
                <Star className="h-3.5 w-3.5 fill-amber-500" />
                {tool.rating.toFixed(1)} / 5.0
              </div>
            </div>
            <div>
              <span className="text-zinc-400">URL Status (V2)</span>
              <div className="mt-1 flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                {tool.status}
              </div>
            </div>
            <div>
              <span className="text-zinc-400">Availability (V2)</span>
              <div className="mt-1 flex items-center gap-1 font-medium text-zinc-700 dark:text-zinc-300">
                <Globe className="h-3.5 w-3.5 text-sky-500" />
                {tool.region_availability}
              </div>
            </div>
          </div>

          {tool.tags.length > 0 && (
            <div>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">Tags</h3>
              <div className="flex flex-wrap gap-1.5">
                {tool.tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      onSearchTerm(tag);
                      onClose();
                    }}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs text-zinc-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:text-indigo-300"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {tool.alternatives.length > 0 && (
            <div>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Listed Alternatives
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {tool.alternatives.map((alt) => (
                  <button
                    key={alt}
                    type="button"
                    onClick={() => {
                      onSearchTerm(alt);
                      onClose();
                    }}
                    className="rounded-lg border border-indigo-500/20 bg-indigo-500/5 px-2.5 py-1 text-xs font-medium text-indigo-600 transition hover:bg-indigo-500/15 dark:text-indigo-400"
                  >
                    {alt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-950/50">
          <button
            type="button"
            onClick={() => onDelete(tool.id)}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-red-500 transition hover:bg-red-500/10"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Remove
          </button>

          <div className="flex items-center gap-2">
            {tool.tutorial_url && (
              <a
                href={tool.tutorial_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Tutorial
              </a>
            )}
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:from-indigo-500 hover:to-violet-500"
            >
              Visit Web App
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
