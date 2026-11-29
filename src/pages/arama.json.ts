import { getPosts, postUrl } from '../data/posts';
import { catBySlug } from '../data/site';

export async function GET() {
  const posts = await getPosts();
  return new Response(JSON.stringify(posts.map((p) => ({
    t: p.data.title, d: p.data.description, c: catBySlug(p.data.category)?.name, u: postUrl(p),
  }))), { headers: { 'Content-Type': 'application/json' } });
}
