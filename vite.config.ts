import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// If your GitHub Pages repo has a different name, change this string.
const REPO_NAME = 'B2B_School';

export default defineConfig({
  plugins: [react()],
  base: `/${REPO_NAME}/`,
  build: {
    outDir: 'dist',
  },
});
