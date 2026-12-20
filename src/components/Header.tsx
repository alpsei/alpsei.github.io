import { uiCopy } from '../data/siteContent';
import type { Language, Theme } from '../types';
import { MoonIcon, SunIcon } from './Icons';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ lang, onChangeLang, theme, onToggleTheme }: HeaderProps) {
  const copy = uiCopy[lang];

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-canvas/85 backdrop-blur-md">
      {/* Subtle architectural cobalt hairline along the top edge */}
      <div className="h-[2px] w-full bg-accent" aria-hidden="true" />

      <div className="mx-auto flex h-15 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-mono text-sm font-medium tracking-tight text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span>alpsei</span>
        </a>

        <div className="flex items-center gap-4 sm:gap-6">
          <nav aria-label="Primary" className="hidden items-center gap-6 sm:flex">
            <a
              href="#projects"
              className="text-sm font-medium text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {copy.nav.projects}
            </a>
            <a
              href="#stack"
              className="text-sm font-medium text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {copy.nav.stack}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {/* EN / TR segmented switcher */}
            <div
              role="group"
              aria-label={copy.langSwitcherLabel}
              className="inline-flex items-center rounded-lg border border-border bg-surface-subtle p-0.5"
            >
              {(['en', 'tr'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      active
                        ? 'bg-surface text-ink shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>

            {/* Light / Dark theme toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? copy.themeToggle.toLight : copy.themeToggle.toDark
              }
              title={
                theme === 'dark' ? copy.themeToggle.toLight : copy.themeToggle.toDark
              }
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-ink-muted transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {theme === 'dark' ? (
                <SunIcon className="h-4 w-4" />
              ) : (
                <MoonIcon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
