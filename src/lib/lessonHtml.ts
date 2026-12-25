// Turns a lesson's stored HTML into what the page shows.
export interface TocItem {
  id: string;
  text: string;
  sub: boolean;
}

const strip = (html: string) =>
  html.replace(/<math[\s\S]*?<\/math>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const attr = (t: string) => t.replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Screen-reader text for diagrams: the "Figure n: ..." caption if there is one,
// otherwise the name of the section the diagram belongs to.
function describeImages(html: string, title: string) {
  return html.replace(/alt="Diagram"/g, (_, offset: number) => {
    const after = html.slice(offset, offset + 900).replace(/^[^>]*>(\s*<\/p>)?/, '');
    const caption = strip(after.match(/^\s*<p>([\s\S]*?)<\/p>/)?.[1] ?? '');
    if (/^Figure\s*\d+/i.test(caption)) return `alt="${attr(caption)}"`;
    const headings = html.slice(0, offset).match(/<h[23][^>]*>[\s\S]*?<\/h[23]>/g);
    const section = strip(headings?.at(-1) ?? '') || title;
    const label = /^Diagram\s*\d+/i.test(caption) ? caption : 'Diagram';
    return `alt="${attr(`${label}: ${section}`)}"`;
  });
}

export function lessonHtml(raw: string, base: string, title: string) {
  const toc: TocItem[] = [];
  let count = 0; // every heading gets its own id, listed or not
  let html = raw.replaceAll('@@/', base);
  // "On this page": give each heading an id while collecting them
  html = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, level, inner) => {
    const text = strip(inner);
    const id = `s${++count}`;
    if (!/^Question/i.test(text)) toc.push({ id, text, sub: level === '3' });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  // an equation on its own line gets its own block
  html = html.replace(/<p>(\s*<math(?:(?!<\/math>)[\s\S])*<\/math>\s*(?:✓\s*)?)<\/p>/g, '<p class="equation">$1</p>');
  html = describeImages(html, title);
  return { html, toc };
}
