import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function serveImagesDir() {
  const imagesRoot = path.resolve(__dirname, 'images');
  const mime = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
  return {
    name: 'serve-images-dir',
    configureServer(server) {
      server.middlewares.use('/images', (req, res, next) => {
        const rel = decodeURIComponent((req.url || '/').split('?')[0]);
        const filePath = path.join(imagesRoot, rel);
        if (filePath.startsWith(imagesRoot) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          res.setHeader('Content-Type', mime[path.extname(filePath).toLowerCase()] || 'application/octet-stream');
          fs.createReadStream(filePath).pipe(res);
          return;
        }
        next();
      });
    },
    writeBundle() {
      const dest = path.resolve(__dirname, 'dist', 'images');
      if (fs.existsSync(imagesRoot)) {
        fs.cpSync(imagesRoot, dest, { recursive: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), serveImagesDir()],
});
