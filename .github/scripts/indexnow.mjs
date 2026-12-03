// Yeni yayınlanan ya da değişen yazıları IndexNow ile Bing, Yandex vb. arama motorlarına bildirir.
// Zamanlanmış çalışmada: son 6 saatte yayın saati gelmiş yazılar.
// Push sonrası: değişen yazı dosyaları (CHANGED ortam değişkeni, satır satır).
import { readdir, readFile } from 'node:fs/promises';
const KEY = '2a64d0cdb42515a7d022bc42775a90d2';
const HOST = 'cozumevde.com';
const dir = 'src/content/yazilar';
const now = Date.now(), TR = 3 * 3600 * 1000;
const changed = (process.env.CHANGED || '').split('\n').map((s) => s.trim()).filter(Boolean);
const urls = [];
for (const f of await readdir(dir)) {
  if (!f.endsWith('.md')) continue;
  const fm = (await readFile(`${dir}/${f}`, 'utf8')).split('---')[1] || '';
  if (/^draft:\s*true/m.test(fm)) continue;
  const m = fm.match(/^date:\s*['"]?([\d-]{10}(?:[T ]\d\d:\d\d(?::\d\d)?)?)['"]?\s*$/m);
  if (!m) continue;
  let s = m[1].replace(' ', 'T');
  if (s.length === 10) s += 'T00:00:00'; else if (s.length === 16) s += ':00';
  const t = Date.parse(s + 'Z') - TR;
  if (t > now) continue;
  const slug = (fm.match(/^slug:\s*['"]?([\w-]+)['"]?\s*$/m) || [])[1] || f.replace(/\.md$/, '');
  const recent = t > now - 6 * 3600 * 1000;
  if (recent || changed.includes(`${dir}/${f}`)) urls.push(`https://${HOST}/${slug}/`);
}
// Yalnızca canlıda açılan adresleri gönder
const live = [];
for (const u of urls) {
  try { const r = await fetch(u, { method: 'HEAD' }); if (r.ok) live.push(u); else console.log('Henüz canlı değil:', u); }
  catch { console.log('Kontrol edilemedi:', u); }
}
if (!live.length) { console.log('Bildirilecek adres yok'); process.exit(0); }
live.push(`https://${HOST}/`);
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: live }),
});
console.log(`IndexNow yanıtı: ${r.status}`); live.forEach((u) => console.log(' -', u));
if (r.status >= 400) process.exit(1);
