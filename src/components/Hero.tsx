import { socialLinks, uiCopy } from '../data/siteContent';
import type { Language, SocialKind } from '../types';
import {
  GitHubIcon,
  HuggingFaceIcon,
  LinkedInIcon,
  MediumIcon,
  XIcon,
} from './Icons';

interface HeroProps {
  lang: Language;
}

function SocialIcon({ id }: { id: SocialKind }) {
  const cls = 'h-4 w-4 shrink-0';
  switch (id) {
    case 'github':
      return <GitHubIcon className={cls} />;
    case 'huggingface':
      return <HuggingFaceIcon className={cls} />;
    case 'linkedin':
      return <LinkedInIcon className={cls} />;
    case 'x':
      return <XIcon className={cls} />;
    case 'medium':
      return <MediumIcon className={cls} />;
  }
}

export function Hero({ lang }: HeroProps) {
  const { hero } = uiCopy[lang];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/70"
    >
      {/* Quiet architectural dot-grid scoped strictly to the Hero */}
      <div
        className="hero-dot-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {hero.name}
          </h1>

          <p className="mt-4 text-base font-medium leading-relaxed text-accent sm:text-lg">
            {hero.headline}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-7 text-ink-muted">
            {hero.summary}
          </p>

          <ul
            aria-label="Social and platform profiles"
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            {socialLinks.map((social) => (
              <li key={social.id}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-accent/50 hover:bg-accent-tint/60 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <SocialIcon id={social.id} />
                  <span>{social.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
