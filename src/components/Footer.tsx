import { uiCopy } from '../data/siteContent';
import type { Language } from '../types';
import { GitHubIcon, LinkedInIcon } from './Icons';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const { footer } = uiCopy[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/70 bg-surface/50">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-sm text-ink-muted">{footer.contactPrompt}</p>
          <div className="mt-2.5 flex items-center gap-4">
            <a
              href="https://linkedin.com/in/alper-serin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/alpsei"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <p className="font-mono text-xs text-ink-muted">
          © {year} {footer.rights}
        </p>
      </div>
    </footer>
  );
}
