import type { Language, SocialLink, TechCategory } from '../types';

export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/alpsei',
    handle: '@alpsei',
  },
  {
    id: 'huggingface',
    label: 'Hugging Face',
    url: 'https://huggingface.co/alpsei',
    handle: '@alpsei',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/alper-serin',
    handle: 'in/alper-serin',
  },
  {
    id: 'x',
    label: 'X',
    url: 'https://x.com/alpsei06',
    handle: '@alpsei06',
  },
  {
    id: 'medium',
    label: 'Medium',
    url: 'https://medium.com/@alpersrn06',
    handle: '@alpersrn06',
  },
];

export const techCategories: TechCategory[] = [
  {
    id: 'ai-ml',
    title: {
      en: 'AI / ML',
      tr: 'Yapay Zeka / ML',
    },
    items: ['PyTorch', 'Hugging Face', 'CUDA', 'Ollama', 'MCP'],
  },
  {
    id: 'systems-desktop',
    title: {
      en: 'Systems & Desktop',
      tr: 'Sistem & Masaüstü',
    },
    items: ['Rust', 'Tauri', 'C/C++', 'Python', 'Linux'],
  },
  {
    id: 'app-web',
    title: {
      en: 'App & Web',
      tr: 'Uygulama & Web',
    },
    items: ['Flutter', 'C# / .NET', 'React', 'TypeScript'],
  },
];

export const uiCopy: Record<
  Language,
  {
    pageTitle: string;
    skipToContent: string;
    nav: {
      projects: string;
      stack: string;
    };
    themeToggle: {
      toDark: string;
      toLight: string;
    };
    langSwitcherLabel: string;
    hero: {
      name: string;
      headline: string;
      summary: string;
    };
    sections: {
      projectsTitle: string;
      projectsSubtitle: string;
      stackTitle: string;
      stackSubtitle: string;
    };
    footer: {
      contactPrompt: string;
      rights: string;
    };
  }
> = {
  en: {
    pageTitle: 'Alper Serin — Local AI, Multimodal Retrieval & Systems Tools',
    skipToContent: 'Skip to content',
    nav: {
      projects: 'Projects',
      stack: 'Tech Stack',
    },
    themeToggle: {
      toDark: 'Switch to dark mode',
      toLight: 'Switch to light mode',
    },
    langSwitcherLabel: 'Language selector',
    hero: {
      name: 'Alper Serin',
      headline:
        'AI & Systems Developer | Local AI, Multimodal Retrieval, RAG/MCP & Desktop Tools',
      summary:
        'Building local-first AI software, Turkish multimodal retrieval models, open-source MCP servers, and fast cross-platform desktop utilities.',
    },
    sections: {
      projectsTitle: 'Featured Projects',
      projectsSubtitle:
        'Open-source tools, multimodal models, and research built around local intelligence and reliable systems.',
      stackTitle: 'Technical Focus',
      stackSubtitle: 'Core languages, runtimes, and frameworks I work with day to day.',
    },
    footer: {
      contactPrompt: 'Open to collaboration and research discussions.',
      rights: 'Alper Serin',
    },
  },
  tr: {
    pageTitle: 'Alper Serin — Yerel Yapay Zeka, Çok Modlu Arama & Sistem Araçları',
    skipToContent: 'İçeriğe geç',
    nav: {
      projects: 'Projeler',
      stack: 'Teknik Odak',
    },
    themeToggle: {
      toDark: 'Koyu temaya geç',
      toLight: 'Açık temaya geç',
    },
    langSwitcherLabel: 'Dil seçimi',
    hero: {
      name: 'Alper Serin',
      headline:
        'Yapay Zeka & Sistem Geliştiricisi | Yerel Yapay Zeka, Çok Modlu Arama, RAG/MCP ve Masaüstü Araçları',
      summary:
        'Gizlilik odaklı yerel yapay zeka yazılımları, Türkçe çok modlu arama modelleri, açık kaynak MCP sunucuları ve hızlı masaüstü sistem araçları geliştiriyorum.',
    },
    sections: {
      projectsTitle: 'Öne Çıkan Projeler',
      projectsSubtitle:
        'Yerel yapay zeka, çok modlu arama ve güvenilir sistem araçları odağında geliştirdiğim açık kaynak çalışmalar ve araştırmalar.',
      stackTitle: 'Teknik Odak',
      stackSubtitle: 'Günlük geliştirmede aktif olarak kullandığım diller, araçlar ve kütüphaneler.',
    },
    footer: {
      contactPrompt: 'İş birliği, açık kaynak projeler ve araştırma konuları için iletişime geçebilirsiniz.',
      rights: 'Alper Serin',
    },
  },
};
