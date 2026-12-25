type Lesson = { u: string; t: string; c: string; h: string; b: string };

const form = document.getElementById('search-form') as HTMLFormElement;
const input = document.getElementById('q') as HTMLInputElement;
const course = document.getElementById('course') as HTMLSelectElement;
const status = document.getElementById('status')!;
const list = document.getElementById('results')!;
let index: Lesson[] | undefined;
let loading: Promise<void> | undefined;

// ignore case, curly apostrophes and long dashes: "newtons law" finds "Newton’s law"
const norm = (s: string) => s.toLowerCase().replace(/['’]/g, '').replace(/[–—-]/g, ' ');

const load = () =>
  (loading ??= fetch(form.dataset.index!)
    .then((r) => r.json())
    .then((d: Lesson[]) => {
      index = d;
    }));

// built with textContent, so lesson text is never treated as HTML
function add(parent: HTMLElement, tag: string, cls: string, text = '') {
  const el = document.createElement(tag);
  el.className = cls;
  el.textContent = text;
  parent.append(el);
  return el;
}

function snippet(body: string, word: string) {
  const at = Math.max(0, body.toLowerCase().indexOf(word));
  const from = Math.max(0, at - 60);
  return `${from ? '…' : ''}${body.slice(from, at + 120)}…`;
}

async function run() {
  const words = norm(input.value).split(/\s+/).filter((w) => w.length > 1);
  list.replaceChildren();
  if (!words.length) {
    status.textContent = '';
    return;
  }
  if (!index) {
    status.textContent = 'Loading…';
    try {
      await load();
    } catch {
      loading = undefined;
      status.textContent = 'Search could not load. Check your connection and try again.';
      return;
    }
    return run();
  }
  const found = index
    .filter((l) => !course.value || l.c === course.value)
    .map((l) => {
      const t = norm(l.t), h = norm(l.h), b = norm(l.b);
      let score = 0;
      for (const w of words) {
        const s = (t.includes(w) ? 20 : 0) + (h.includes(w) ? 6 : 0) + Math.min(b.split(w).length - 1, 5);
        if (!s) return { l, score: 0 }; // every word must appear
        score += s;
      }
      return { l, score };
    })
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score);

  status.textContent = found.length
    ? `${found.length} lesson${found.length > 1 ? 's' : ''} found${found.length > 30 ? ', showing the best 30' : ''}`
    : 'No lessons found. Try a shorter word.';
  for (const { l } of found.slice(0, 30)) {
    const li = add(list, 'li', '');
    const a = add(li, 'a', 'card block p-4') as HTMLAnchorElement;
    a.href = l.u;
    add(a, 'span', 'block text-xs font-extrabold text-sky', l.c);
    add(a, 'span', 'block font-display text-lg font-extrabold', l.t);
    add(a, 'span', 'mt-1 block text-sm text-ink/60', snippet(l.b, words[0]));
  }
}

input.addEventListener('focus', () => load().catch(() => (loading = undefined)), { once: true });
input.addEventListener('input', run);
course.addEventListener('change', run);
form.addEventListener('submit', (e) => {
  e.preventDefault();
  run();
});
input.value = new URLSearchParams(location.search).get('q') ?? '';
if (input.value) run();
