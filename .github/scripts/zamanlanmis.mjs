// Son 90 dakika içinde yayın saati gelen yazı var mı? Varsa "1" yazar.
import { readdir, readFile } from 'node:fs/promises';
const dir = 'src/content/yazilar';
const now = Date.now(), from = now - 90 * 60 * 1000, TR = 3 * 3600 * 1000;
let due = [];
for (const f of await readdir(dir)) {
  if (!f.endsWith('.md')) continue;
  const fm = (await readFile(`${dir}/${f}`, 'utf8')).split('---')[1] || '';
  if (/^draft:\s*true/m.test(fm)) continue;
  const m = fm.match(/^date:\s*['"]?([\d-]{10}(?:[T ]\d\d:\d\d(?::\d\d)?)?)['"]?\s*$/m);
  if (!m) continue;
  let s = m[1].replace(' ', 'T');
  if (s.length === 10) s += 'T00:00:00'; else if (s.length === 16) s += ':00';
  const t = Date.parse(s + 'Z') - TR;
  if (t > from && t <= now) due.push(f);
}
console.log(due.length ? `Yayın saati gelen: ${due.join(', ')}` : 'Yayın saati gelen yazı yok');
import { appendFileSync } from 'node:fs';
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `due=${due.length ? 1 : 0}\n`);
