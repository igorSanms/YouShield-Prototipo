import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Garante que os caminhos de CSS/JS funcionem no subdiretório do GitHub Pages
  base: '/YouShield-Prototipo/',
});