import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// A new id for every build. The app compares it with /version.json so that
// phones and iPads pick up a new deploy instead of showing an old copy.
const BUILD_ID = new Date().toISOString();

function versionFile(): Plugin {
  return {
    name: 'version-file',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ build: BUILD_ID }) });
    },
  };
}

// The site is served from https://<user>.github.io/swasthya/
export default defineConfig({
  base: '/swasthya/',
  define: { __BUILD_ID__: JSON.stringify(BUILD_ID) },
  plugins: [react(), versionFile()],
});
