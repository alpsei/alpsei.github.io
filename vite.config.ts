import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// User/organization GitHub Pages site at https://alpsei.github.io/
// Base stays '/' so sibling repo pages like /PRE are never shadowed or rewritten.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
});
