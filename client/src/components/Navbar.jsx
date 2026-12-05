import { Moon, Plus, Sun } from 'lucide-react';
import { WebAppGuyLogo } from './WebAppGuyLogo';

export function Navbar({ totalIndexed, theme, onToggleTheme, onOpenAddModal, onResetHome }) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/80 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <button
          type="button"
          onClick={onResetHome}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <WebAppGuyLogo className="h-9 w-9 shadow-md shadow-indigo-500/20 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3" />
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              Web App <span className="bg-gradient-to-r from-indigo-500 to-cyan-400 bg-clip-text text-transparent">Guy</span>
            </span>
            <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              MVP
            </span>
          </div>
        </button>

        <div className="flex items-center gap-2.5">
          <span className="hidden rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 sm:inline-flex dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            {totalIndexed} web apps indexed
          </span>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm shadow-indigo-600/25 transition hover:from-indigo-500 hover:to-violet-500 active:translate-y-px"
          >
            <Plus className="h-4 w-4" />
            <span>Add Web App</span>
          </button>
        </div>
      </div>
    </header>
  );
}
