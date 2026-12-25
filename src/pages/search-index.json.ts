// One small record per lesson, built with the site. The search page downloads it once.
import { getCollection } from 'astro:content';
import { findSpec } from '../data/curriculum';
import { url } from '../lib/url';

const decode = (t: string) =>
  t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const text = (html: string) =>
  decode(html.replace(/<math[\s\S]*?<\/math>/g, ' ').replace(/<\/(p|li|h\d|td|th|div)>/g, ' ').replace(/<[^>]+>/g, ''))
    .replace(/\s+/g, ' ')
    .trim();

export async function GET() {
  const lessons = await getCollection('lessons');
  const records = lessons.map((l) => {
    const [specSlug, unit, chapter, slug] = l.id.split('/');
    const spec = findSpec(specSlug)!;
    const body = l.body ?? '';
    // teaching text only: stop before the past-paper questions and solutions
    const teaching = body.split(/<h2>(?:(?!<\/h2>)[\s\S])*?(?:Past [Pp]aper|SOLUTIONS|Solutions)/)[0];
    return {
      u: url(`${spec.level}/${specSlug}/${unit}/${chapter}/${slug}/`),
      t: l.data.title,
      c: spec.name,
      h: [...body.matchAll(/<h[23]>([\s\S]*?)<\/h[23]>/g)].map((m) => text(m[1])).join(' | '),
      b: text(teaching),
    };
  });
  return new Response(JSON.stringify(records), { headers: { 'Content-Type': 'application/json' } });
}
