import { techCategories, uiCopy } from '../data/siteContent';
import type { Language } from '../types';

interface TechStackSectionProps {
  lang: Language;
}

export function TechStackSection({ lang }: TechStackSectionProps) {
  const { sections } = uiCopy[lang];

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-t border-border/70"
    >
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <h2
            id="stack-heading"
            className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            {sections.stackTitle}
          </h2>
          <p className="mt-2 text-sm leading-6 text-ink-muted sm:text-base">
            {sections.stackSubtitle}
          </p>
        </div>

        <div className="mt-8 divide-y divide-border/70 rounded-xl border border-border bg-surface">
          {techCategories.map((category) => (
            <div
              key={category.id}
              className="grid grid-cols-1 gap-3 px-6 py-5 sm:grid-cols-[12rem_1fr] sm:items-center sm:gap-6"
            >
              <h3 className="text-sm font-semibold text-ink">
                {category.title[lang]}
              </h3>

              <ul className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border bg-canvas px-3 py-1.5 font-mono text-xs font-medium text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
