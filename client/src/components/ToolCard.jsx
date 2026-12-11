import { useState } from 'react';
import { BookOpen, ExternalLink, Info, Star } from 'lucide-react';

function getDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function getPricingStyle(pricing) {
  switch (pricing) {
    case 'Free':
    case 'Open Source':
      return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400';
    case 'Freemium':
      return 'bg-sky-500/10 text-sky-600 border-sky-500/20 dark:text-sky-400';
    case 'Paid':
      return 'bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400';
    default:
      return 'bg-zinc-500/10 text-zinc-600 border-zinc-500/20 dark:text-zinc-400';
  }
}

export function ToolCard({ tool, index, viewMode, onTagClick, onOpenDetails }) {
  const [imgError, setImgError] = useState(false);
  const domain = getDomain(tool.url);
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`;
  const matchedSet = new Set((tool.matchedConcepts ?? []).map((m) => m.toLowerCase()));
  const delayStyle = { animationDelay: `${Math.min(index * 35, 350)}ms` };

  if (viewMode === 'list') {
    return (
      <article
        style={delayStyle}
        className="tool-card tool-card--list animate-card-in group flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200/90 bg-white/90 p-4 backdrop-blur-sm transition hover:border-indigo-500/40 hover:shadow-md hover:shadow-zinc-900/5 sm:flex-row sm:items-center dark:border-zinc-800/90 dark:bg-zinc-900/75 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-900"
      >
        <div className="flex min-w-0 flex-1 items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 text-sm font-bold text-indigo-600 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-indigo-400">
            {!imgError ? (
              <img
                src={faviconUrl}
                alt=""
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-5 w-5 object-contain"
              />
            ) : (
              tool.name.charAt(0).toUpperCase()
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="truncate text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {tool.name}
              </h2>
              <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${getPricingStyle(tool.pricing)}`}>
                {tool.pricing}
              </span>
              {tool.relevanceScore != null && (
                <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                  {tool.relevanceScore}% match
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-500">
                <Star className="h-3.5 w-3.5 fill-amber-500" />
                {tool.rating.toFixed(1)}
              </span>
            </div>
            <p className="mt-1 line-clamp-1 text-sm text-zinc-600 dark:text-zinc-400">
              {tool.description}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenDetails(tool)}
            className="rounded-xl border border-zinc-200 p-2 text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-800 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
            title="View details"
          >
            <Info className="h-4 w-4" />
          </button>
          {tool.tutorial_url && (
            <a
              href={tool.tutorial_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:border-zinc-700"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Tutorial
            </a>
          )}
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
          >
            Visit
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </article>
    );
  }

  return (
    <article
      style={delayStyle}
      className="tool-card animate-card-in group flex flex-col rounded-2xl border border-zinc-200/90 bg-white/90 p-5 backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-500/45 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-zinc-800/90 dark:bg-zinc-900/75 dark:hover:border-indigo-500/45 dark:hover:bg-zinc-900 dark:hover:shadow-black/40"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 text-base font-bold text-indigo-600 transition-transform duration-200 group-hover:scale-105 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-indigo-400">
            {!imgError ? (
              <img
                src={faviconUrl}
                alt=""
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-6 w-6 object-contain"
              />
            ) : (
              tool.name.charAt(0).toUpperCase()
            )}
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {tool.name}
            </h2>
            <p className="truncate text-xs text-zinc-400 dark:text-zinc-500">{domain}</p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1">
          <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getPricingStyle(tool.pricing)}`}>
            {tool.pricing}
          </span>
          {tool.relevanceScore != null && (
            <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
              {tool.relevanceScore}% match
            </span>
          )}
        </div>
      </div>

      <div className="mt-3.5 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <span className="truncate">{tool.category}</span>
        <span>&middot;</span>
        <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
          <Star className="h-3.5 w-3.5 fill-amber-500" />
          {tool.rating.toFixed(1)}
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400" title="V2 health check ready">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          Active
        </span>
      </div>

      <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {tool.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {tool.tags.slice(0, 4).map((tag) => {
          const isMatched = matchedSet.has(tag.toLowerCase());
          return (
            <button
              key={tag}
              type="button"
              onClick={() => onTagClick(tag)}
              className={`rounded-md border px-2 py-0.5 text-[11px] transition ${
                isMatched
                  ? 'border-indigo-500/30 bg-indigo-500/10 font-medium text-indigo-600 dark:text-indigo-300'
                  : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-400 dark:hover:border-zinc-700'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-zinc-100 pt-3.5 dark:border-zinc-800/80">
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-2 text-xs font-semibold text-white transition hover:from-indigo-500 hover:to-violet-500"
        >
          Visit Web App
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        {tool.tutorial_url && (
          <a
            href={tool.tutorial_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:border-zinc-700"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Tutorial
          </a>
        )}
        <button
          type="button"
          onClick={() => onOpenDetails(tool)}
          aria-label={`Details for ${tool.name}`}
          className="rounded-xl border border-zinc-200 p-2 text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-800 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
        >
          <Info className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
