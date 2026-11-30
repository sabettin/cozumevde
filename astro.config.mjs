import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Yayın sırasında /images klasöründeki görselleri küçültür (en fazla 1600 px genişlik)
// ve sıkıştırır. Dosya adları değişmez; panelden büyük dosya yüklense de site hızlı kalır.
const optimizeImages = () => ({
  name: 'gorsel-kucult',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      let sharp;
      try { sharp = (await import('sharp')).default; } catch { logger.warn('sharp bulunamadı, görseller küçültülmedi'); return; }
      const imgDir = path.join(fileURLToPath(dir), 'images');
      let files = [];
      try { files = await readdir(imgDir); } catch { return; }
      for (const f of files) {
        const ext = path.extname(f).toLowerCase();
        if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
        const p = path.join(imgDir, f);
        try {
          const input = await readFile(p);
          let img = sharp(input, { failOn: 'none' }).rotate().resize({ width: 1600, withoutEnlargement: true });
          if (ext === '.png') img = img.png({ compressionLevel: 9, palette: true });
          else if (ext === '.webp') img = img.webp({ quality: 82 });
          else img = img.jpeg({ quality: 82, progressive: true, mozjpeg: true });
          const out = await img.toBuffer();
          if (out.length < input.length) await writeFile(p, out);
        } catch (e) { logger.warn(`${f} küçültülemedi: ${e.message}`); }
      }
    },
  },
});

export default defineConfig({
  site: 'https://cozumevde.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => !p.includes('/ara/') }), optimizeImages()],
});
