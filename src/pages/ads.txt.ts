import { SITE } from '../data/site';

export function GET() {
  const pub = SITE.adsenseClient.replace('ca-', '');
  const body = pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` : '# AdSense yayıncı kimliği eklenince burası otomatik dolar.\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
