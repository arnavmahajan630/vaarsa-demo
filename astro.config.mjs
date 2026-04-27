// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://vaarsa.example.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
