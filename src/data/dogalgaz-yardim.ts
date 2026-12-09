import { ILLER, AYLAR, KADEME_FIYAT } from './dogalgaz-limit';
export const tr = (x: number, d = 2) => x.toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
export const gunluk = (aylik: number, ay: number) => Math.round((aylik / new Date(Date.UTC(2026, ay + 1, 0)).getUTCDate()) * 100) / 100;
export const ilBul = (slug: string) => ILLER.find((i) => i.slug === slug)!;
// Örnek: limiti biraz aşan hane için BOTAŞ payı farkı
export const ornek = (limit: number) => {
  const alt = Math.floor(limit * 0.9), ust = Math.ceil(limit) + 5;
  return { alt, ust, altBedel: alt * KADEME_FIYAT.k1, ustBedel: ust * KADEME_FIYAT.k2, ustK1: ust * KADEME_FIYAT.k1 };
};
export { AYLAR };
// Türkçe ek: ek(il,'de') → "İzmir'de", "Kars'ta"; ek(il,'e') → "Rize'ye", "Kars'a"
export const ek = (ad: string, tur: 'de' | 'e' | 'in') => {
  const k = ad.toLocaleLowerCase('tr');
  const sesli = [...k].reverse().find((c) => 'aıoueiöü'.includes(c)) || 'a';
  const kalin = 'aıou'.includes(sesli);
  const son = k[k.length - 1];
  if (tur === 'de') return `${ad}'${'fstkçşhp'.includes(son) ? 't' : 'd'}${kalin ? 'a' : 'e'}`;
  if (tur === 'in') { const h = 'aı'.includes(sesli) ? 'ı' : 'ei'.includes(sesli) ? 'i' : 'ou'.includes(sesli) ? 'u' : 'ü'; return `${ad}'${'aıoueiöü'.includes(son) ? 'n' : ''}${h}n`; }
  return `${ad}'${'aıoueiöü'.includes(son) ? 'y' : ''}${kalin ? 'a' : 'e'}`;
};
