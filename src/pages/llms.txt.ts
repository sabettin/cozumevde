import { getPosts, postUrl } from '../data/posts';
import { SITE, CATEGORIES } from '../data/site';

export async function GET() {
  const posts = await getPosts();
  const lines = [`# ${SITE.name}`, '', `> ${SITE.description}`, '',
    'Türkçe ev ve yaşam rehberleri: temizlik, mutfak, düzen, tasarruf, bakım-onarım ve bitki bakımı.', '',
    '## Araçlar', `- [Doğalgaz limitleri 2026 – 81 il tablosu ve hesaplama](${SITE.url}/dogalgaz-limitleri/)`, '',
    '## Kurumsal', `- [Hakkımızda](${SITE.url}/hakkimizda/)`, `- [Yayın İlkeleri](${SITE.url}/yayin-ilkeleri/)`, `- [İletişim](${SITE.url}/iletisim/)`, ''];
  for (const c of CATEGORIES) {
    const list = posts.filter((p) => p.data.category === c.slug);
    if (!list.length) continue;
    lines.push(`## ${c.name}`, `- [${c.name} kategorisi](${SITE.url}/kategori/${c.slug}/)`);
    for (const p of list) lines.push(`- [${p.data.title}](${SITE.url}${postUrl(p)}): ${p.data.description}`);
    lines.push('');
  }
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
