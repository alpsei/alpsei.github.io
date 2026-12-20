import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { uiCopy } from './data/siteContent';
import { useLanguage } from './hooks/useLanguage';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const copy = uiCopy[lang];

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-3.5 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:text-slate-950"
      >
        {copy.skipToContent}
      </a>

      <Header
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="flex-1">
        <Hero lang={lang} />
        <ProjectsSection lang={lang} />
        <TechStackSection lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  );
}

export default App;
