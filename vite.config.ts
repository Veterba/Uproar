import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Must match the GitHub repo name exactly (case-sensitive).
// Repo: https://github.com/Veterba/Uproar  →  served at /Uproar/
const REPO_NAME = 'Uproar';

export default defineConfig({
  plugins: [react()],
  base: `/${REPO_NAME}/`,
  build: {
    outDir: 'dist',
  },
});
