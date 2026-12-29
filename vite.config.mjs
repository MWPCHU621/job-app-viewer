import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // same port, browser launch and output folder as before the move from react-scripts.
  server: { port: 3000, open: true },
  build: { outDir: 'build' },
  test: { environment: 'jsdom' },
});
