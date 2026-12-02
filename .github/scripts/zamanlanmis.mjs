// Yayın saati gelmiş ama canlı sitede henüz görünmeyen yazı var mı? Varsa "1" yazar.
// GitHub'ın zamanlanmış görevleri saatlerce gecikebildiği için sabit bir zaman penceresine
// bakmak yerine canlı sitedeki yazı sayısıyla karşılaştırır; geciken yazılar da yakalanır.
import { readdir, readFile } from 'node:fs/promises';
import { appendFileSync } from 'node:fs';
const dir = 'src/content/yazilar';
const now = Date.now(), TR = 3 * 3600 * 1000;
let dueCount = 0, recent = [];
for (const f of await readdir(dir)) {
  if (!f.endsWith('.md')) continue;
  const fm = (await readFile(`${dir}/${f}`, 'utf8')).split('---')[1] || '';
  if (/^draft:\s*true/m.test(fm)) continue;
  const m = fm.match(/^date:\s*['"]?([\d-]{10}(?:[T ]\d\d:\d\d(?::\d\d)?)?)['"]?\s*$/m);
  if (!m) continue;
  let s = m[1].replace(' ', 'T');
  if (s.length === 10) s += 'T00:00:00'; else if (s.length === 16) s += ':00';
  const t = Date.parse(s + 'Z') - TR;
  if (t <= now) { dueCount++; if (t > now - 90 * 60 * 1000) recent.push(f); }
}
let due = recent.length > 0;
try {
  const r = await fetch(`https://cozumevde.com/arama.json?t=${now}`, { headers: { 'Cache-Control': 'no-cache' } });
  const live = (await r.json()).length;
  console.log(`Yayın saati gelmiş yazı: ${dueCount}, canlı sitede: ${live}`);
  if (live < dueCount) due = true;
} catch (e) {
  console.log('Canlı site okunamadı:', e.message);
}
console.log(due ? 'Site yeniden derlenecek' : 'Yeni yayınlanacak yazı yok');
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `due=${due ? 1 : 0}\n`);
