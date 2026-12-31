import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Writes sw.js with the list of files to keep offline. The version changes by itself whenever a file changes.
function serviceWorker() {
  return {
    name: 'gebeta-service-worker',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const hash = createHash('sha256'), icons = readdirSync('public/icons').sort(), source = readFileSync('src/sw.js', 'utf8');
      const files = Object.keys(bundle).filter((f) => !f.endsWith('.map')).sort();
      for (const f of files) { const x = bundle[f]; hash.update(f).update(x.type === 'chunk' ? x.code : x.source); }
      for (const f of icons) hash.update(readFileSync(`public/icons/${f}`));
      hash.update(readFileSync('public/manifest.webmanifest')).update(source);
      const shell = ['./', ...new Set(['index.html', ...files]), 'manifest.webmanifest', ...icons.map((f) => `icons/${f}`)];
      this.emitFile({
        type: 'asset', fileName: 'sw.js',
        source: source.replace("'__VERSION__'", () => JSON.stringify(`gebeta-${hash.digest('hex').slice(0, 10)}`)).replace("['__FILES__']", () => JSON.stringify(shell)),
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), serviceWorker()],
  server: { port: 5500 },
  preview: { port: 5500 },
});
