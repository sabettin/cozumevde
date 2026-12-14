import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Yayın sırasında /images klasöründeki görselleri küçültür (en fazla 1600 px genişlik)
// ve sıkıştırır. Dosya adları değişmez; panelden büyük dosya yüklense de site hızlı kalır.
// Yayın sırasında /images klasöründeki görselleri küçültür (en fazla 1600 px), sıkıştırır,
// yanına WebP sürümlerini (1600 ve 800 px) üretir ve sayfalardaki <img> etiketlerini
// WebP destekli <picture> yapısına çevirir; genişlik/yükseklik ekleyerek kaymayı önler.
const optimizeImages = () => ({
  name: 'gorsel-kucult',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      let sharp;
      try { sharp = (await import('sharp')).default; } catch { logger.warn('sharp bulunamadı, görseller küçültülmedi'); return; }
      const root = fileURLToPath(dir);
      const imgDir = path.join(root, 'images');
      const info = {};
      let files = [];
      try { files = await readdir(imgDir); } catch { return; }
      for (const f of files) {
        const ext = path.extname(f).toLowerCase();
        if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
        const p = path.join(imgDir, f);
        const base = f.slice(0, -ext.length);
        try {
          const input = await readFile(p);
          let img = sharp(input, { failOn: 'none' }).rotate().resize({ width: 1600, withoutEnlargement: true });
          if (ext === '.png') img = img.png({ compressionLevel: 9, palette: true });
          else if (ext === '.webp') img = img.webp({ quality: 82 });
          else img = img.jpeg({ quality: 82, progressive: true, mozjpeg: true });
          const out = await img.toBuffer();
          const final = out.length < input.length ? out : input;
          if (final === out) await writeFile(p, out);
          const meta = await sharp(final).metadata();
          const w = meta.width, h = meta.height;
          const src = sharp(final, { failOn: 'none' });
          if (ext !== '.webp') await src.clone().webp({ quality: 78 }).toFile(path.join(imgDir, base + '.webp'));
          const small = w > 800;
          if (small) await src.clone().resize({ width: 800 }).webp({ quality: 76 }).toFile(path.join(imgDir, base + '-800.webp'));
          info['/images/' + f] = { w, h, webp: '/images/' + base + '.webp', small: small ? '/images/' + base + '-800.webp' : null };
        } catch (e) { logger.warn(`${f} küçültülemedi: ${e.message}`); }
      }
      // HTML içindeki görselleri <picture> ile sar
      const walk = async (d) => (await Promise.all((await readdir(d, { withFileTypes: true }))
        .map((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))).flat();
      const htmls = (await walk(root)).filter((f) => f.endsWith('.html'));
      const re = /<img\s([^>]*?)src="(\/images\/[^"]+)"([^>]*)>/g;
      for (const h of htmls) {
        const html = await readFile(h, 'utf8');
        const outHtml = html.replace(re, (m, pre, src, post) => {
          const i = info[decodeURI(src)] || info[src];
          if (!i) return m;
          let attrs = pre + 'src="' + src + '"' + post;
          let sizes = '(max-width: 820px) 100vw, 820px';
          attrs = attrs.replace(/\s*data-sizes="([^"]*)"/, (_, v) => { sizes = v; return ''; });
          if (!/\swidth=/.test(' ' + attrs)) attrs += ` width="${i.w}" height="${i.h}"`;
          if (!/loading=|fetchpriority=/.test(attrs)) attrs += ' loading="lazy" decoding="async"';
          const set = i.small ? `${i.small} 800w, ${i.webp} ${i.w}w` : `${i.webp} ${i.w}w`;
          if (src.toLowerCase().endsWith('.webp') && !i.small) return `<img ${attrs}>`;
          return `<picture><source type="image/webp" srcset="${set}" sizes="${sizes}"><img ${attrs}></picture>`;
        });
        if (outHtml !== html) await writeFile(h, outHtml);
      }
      logger.info(`${Object.keys(info).length} görsel işlendi, ${htmls.length} sayfa güncellendi`);
    },
  },
});

// Yayında olmayan (taslak ya da ileri tarihli) sayfalara giden iç bağlantıları düz metne çevirir.
// Böylece kırık (404) bağlantı oluşmaz; hedef yazı yayına girince sonraki derlemede bağlantı geri gelir.
const fixInternalLinks = () => ({
  name: 'kirik-ic-baglanti',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      const { existsSync } = await import('node:fs');
      const walk = async (d) => (await Promise.all((await readdir(d, { withFileTypes: true }))
        .map((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))).flat();
      const htmls = (await walk(root)).filter((f) => f.endsWith('.html'));
      const exists = (href) => {
        let p = href.split('#')[0].split('?')[0];
        if (!p || p === '/') return true;
        try { p = decodeURI(p); } catch {}
        const f = path.join(root, p);
        return existsSync(f) && (!p.endsWith('/') || existsSync(path.join(f, 'index.html')));
      };
      const re = /<a\s[^>]*?href="(\/(?!\/)[^"]*)"[^>]*>([\s\S]*?)<\/a>/g;
      let fixed = 0;
      for (const h of htmls) {
        const html = await readFile(h, 'utf8');
        const out = html.replace(re, (m, href, text) => (exists(href) ? m : (fixed++, text)));
        if (out !== html) await writeFile(h, out);
      }
      logger.info(`${fixed} yayında olmayan iç bağlantı düz metne çevrildi`);
    },
  },
});


// "Şunu da okuyun" kutusunu yazının ortasına (ikinci ara başlığın önüne) taşır.
// Sayfa ilk açılışta kaymaz; yazıda ikiden az ara başlık varsa kutu yazının sonunda kalır.
const midReadNext = () => ({
  name: 'okuma-onerisi',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      const walk = async (d) => (await Promise.all((await readdir(d, { withFileTypes: true }))
        .map((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))).flat();
      const htmls = (await walk(root)).filter((f) => f.endsWith('.html'));
      let moved = 0;
      for (const h of htmls) {
        let html = await readFile(h, 'utf8');
        // Doldurulmamış yazar notu / görsel yer tutucularını (✍️ [SENİN NOTUN], 📷 [GÖRSEL]) yayında gizler.
        const clean = html.replace(/<blockquote>\s*<p>\s*(✍️|📷)[\s\S]*?<\/blockquote>\s*/g, '');
        if (clean !== html) { html = clean; await writeFile(h, html); }
        // "> **Dikkat:**" gibi satırları renkli uyarı / ipucu kutusuna çevirir.
        const kinds = { 'Dikkat': 'warn', 'Güvenlik': 'warn', 'Uyarı': 'warn', 'İpucu': 'tip', 'Püf noktası': 'tip', 'Püf Noktası': 'tip', 'Önemli': 'info', 'Not': 'info' };
        const styled = html.replace(/<blockquote>(\s*<p>\s*<strong>([^<:]+):?<\/strong>)/g, (m, rest, k) => {
          const c = kinds[k.trim().replace(/:$/, '')];
          return c ? `<blockquote class="callout ${c}">${rest}` : m;
        });
        if (styled !== html) { html = styled; await writeFile(h, html); }
        const box = html.match(/<aside class="readnext"[\s\S]*?<\/aside>/);
        const start = html.indexOf('<div class="prose">');
        if (!box || start < 0) continue;
        const end = html.indexOf(box[0]);
        const body = html.slice(start, end);
        const hs = [...body.matchAll(/<h2[\s>]/g)];
        if (hs.length < 2) continue;
        const at = start + hs[1].index;
        const out = html.slice(0, at) + box[0] + html.slice(at, end) + html.slice(end + box[0].length);
        await writeFile(h, out); moved++;
      }
      logger.info(`${moved} yazıda okuma önerisi ortaya taşındı`);
    },
  },
});

// Site haritası için yazıların son değişiklik tarihleri (Türkiye saati)
const lastmods = (() => {
  const map = {}, dir = 'src/content/yazilar', TR = 3 * 3600 * 1000;
  const toDate = (v) => {
    let x = v.replace(' ', 'T');
    if (x.length === 10) x += 'T00:00:00'; else if (x.length === 16) x += ':00';
    return new Date(Date.parse(x + 'Z') - TR);
  };
  try {
    for (const f of readdirSync(dir)) {
      if (!f.endsWith('.md')) continue;
      const fm = readFileSync(`${dir}/${f}`, 'utf8').split('---')[1] || '';
      const get = (k) => (fm.match(new RegExp(`^${k}:\\s*['"]?([\\d-]{10}(?:[T ]\\d\\d:\\d\\d(?::\\d\\d)?)?)['"]?\\s*$`, 'm')) || [])[1];
      const ds = [get('updated'), get('date')].filter(Boolean).map(toDate).filter((x) => !isNaN(x));
      if (!ds.length) continue;
      const d = new Date(Math.max(...ds));
      const slug = (fm.match(/^slug:\s*['"]?([\w-]+)['"]?\s*$/m) || [])[1] || f.replace(/\.md$/, '');
      map[`https://cozumevde.com/${slug}/`] = d;
    }
  } catch {}
  return map;
})();

// Veri dosyasından üretilen sayfaların (hata kodları, doğalgaz limitleri) güncelleme tarihleri
const dataDate = (file, key) => { try { const m = readFileSync(file, 'utf8').match(new RegExp(key + "\\s*=\\s*'([\\d-]{10})'")); return m ? new Date(m[1] + 'T12:00:00Z') : null; } catch { return null; } };
const hataTarih = dataDate('src/data/kombi-hata.ts', 'HATA_GUNCELLEME');
const limitTarih = dataDate('src/data/dogalgaz-limit.ts', 'LIMIT_GUNCELLEME');

export default defineConfig({
  site: 'https://cozumevde.com',
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (p) => !p.includes('/ara/') && !p.includes('/aktuel/'),
    serialize: (item) => {
      let d = lastmods[item.url];
      if (!d && item.url.includes('/kombi-hata-kodlari/')) d = hataTarih;
      if (!d && item.url.includes('/dogalgaz-limitleri/')) d = limitTarih;
      if (d && !isNaN(d)) item.lastmod = d.toISOString();
      return item;
    },
  }), midReadNext(), fixInternalLinks(), optimizeImages()],
});
