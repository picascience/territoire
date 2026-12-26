import { defineConfig } from 'vite';
export default defineConfig({ base: './', build: { target: 'es2022', chunkSizeWarningLimit: 1400 }, server: { watch: { ignored: ['**/Territoire image/**', '**/dist/**', '**/travail/**'] } } });
