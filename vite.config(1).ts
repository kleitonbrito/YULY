import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/TUKRTYUK/', // nome do repositório no GitHub
  plugins: [react()],
  optimizeDeps: {
    include: ['lucide-react'],
  },
});
