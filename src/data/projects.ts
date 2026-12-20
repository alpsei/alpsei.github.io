import type { Project } from '../types';

/**
 * Single source of truth for Featured Projects.
 * To add a new project, append an entry to this array—the responsive grid adjusts automatically.
 */
export const projects: Project[] = [
  {
    id: 'kasif',
    title: {
      en: 'Kâşif',
      tr: 'Kâşif',
    },
    description: {
      en: 'Privacy-first desktop RAG search engine and MCP server for local documents and images.',
      tr: 'Yerel belgeler ve görseller için gizlilik odaklı masaüstü RAG arama motoru ve MCP sunucusu.',
    },
    tags: ['Tauri v2', 'Python', 'MCP', 'Local LLM', 'RAG'],
    links: [
      {
        label: { en: 'Live Page', tr: 'Canlı Sayfa' },
        url: 'https://alpsei.github.io/kasif',
        kind: 'live',
      },
      {
        label: { en: 'GitHub', tr: 'GitHub' },
        url: 'https://github.com/alpsei/kasif',
        kind: 'github',
      },
    ],
  },
  {
    id: 'gozcu-bilge',
    title: {
      en: 'Gözcü-Bilge',
      tr: 'Gözcü-Bilge',
    },
    description: {
      en: 'Lightweight multimodal adapter model for Turkish text-to-image retrieval alongside a 35K Turkish COCO dataset.',
      tr: 'Türkçe metinlerle görsel arama yapan hafif çok modlu (multimodal) adaptör modeli ve 35K Türkçe COCO veri seti.',
    },
    tags: ['PyTorch', 'SigLIP', 'Turkish NLP', 'Hugging Face'],
    links: [
      {
        label: { en: 'Hugging Face', tr: 'Hugging Face' },
        url: 'https://huggingface.co/alpsei',
        kind: 'huggingface',
      },
    ],
  },
  {
    id: 'pre',
    title: {
      en: 'PRE (Post-format Recovery Engine)',
      tr: 'PRE (Post-format Recovery Engine)',
    },
    description: {
      en: 'Desktop utility that automatically backs up and restores applications and system configurations before and after formatting.',
      tr: 'Format öncesi ve sonrası uygulamaları ve sistem ayarlarını otomatik yedekleyip geri yükleyen masaüstü araç.',
    },
    tags: ['Rust', 'Tauri v2', 'zstd', 'Systems'],
    links: [
      {
        label: { en: 'Live Page', tr: 'Canlı Sayfa' },
        url: 'https://alpsei.github.io/PRE',
        kind: 'live',
      },
      {
        label: { en: 'GitHub', tr: 'GitHub' },
        url: 'https://github.com/alpsei/PRE',
        kind: 'github',
      },
    ],
  },
  {
    id: 'aseprite-lua-mcp',
    title: {
      en: 'aseprite-lua-mcp',
      tr: 'aseprite-lua-mcp',
    },
    description: {
      en: 'Open-source MCP server enabling AI agents to create pixel art and animations directly inside Aseprite.',
      tr: 'Yapay zeka ajanlarının Aseprite içinde piksel sanat ve animasyon üretmesini sağlayan açık kaynak MCP sunucusu.',
    },
    tags: ['MCP', 'Lua', 'TypeScript', 'npm'],
    links: [
      {
        label: { en: 'GitHub', tr: 'GitHub' },
        url: 'https://github.com/alpsei/aseprite-lua-mcp',
        kind: 'github',
      },
    ],
  },
];
