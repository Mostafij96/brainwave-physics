// Lesson tools: completion ticks, click-to-answer quizzes and printing.
// Progress is stored only in the student's own browser.
const KEY = 'bw-done';
const read = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
};
const write = (v: string[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(v));
  } catch {}
};

function paint() {
  const done = new Set(read());
  document.querySelectorAll<HTMLElement>('[data-tick]').forEach((el) => {
    el.classList.toggle('hidden', !done.has(el.dataset.tick!));
  });
  document.querySelectorAll<HTMLButtonElement>('[data-complete]').forEach((b) => {
    const is = done.has(b.dataset.complete!);
    b.textContent = is ? '✓ Completed (undo)' : 'Mark as completed';
    b.setAttribute('aria-pressed', String(is));
  });
  document.querySelectorAll<HTMLElement>('[data-progress]').forEach((el) => {
    const ids = el.dataset.progress!.split(' ');
    const n = ids.filter((i) => done.has(i)).length;
    el.textContent = `${n} of ${ids.length} lessons completed`;
    el.parentElement?.querySelector<HTMLElement>('[data-bar]')?.style.setProperty('width', `${(n / ids.length) * 100}%`);
  });
}

document.querySelectorAll<HTMLButtonElement>('[data-complete]').forEach((b) =>
  b.addEventListener('click', () => {
    const id = b.dataset.complete!;
    const done = read();
    write(done.includes(id) ? done.filter((d) => d !== id) : [...done, id]);
    paint();
  }),
);
paint();

document.querySelector('[data-print]')?.addEventListener('click', () => {
  document.querySelectorAll('img').forEach((i) => (i.loading = 'eager'));
  setTimeout(() => window.print(), 300);
});

// ---------- quizzes ----------
// Turns the A–D options under "Multiple-choice" / "Extra practice" into buttons,
// using the answers written in the lesson's own solutions.
function quiz() {
  const root = document.querySelector('.lesson-prose');
  if (!root) return;
  // past-paper and practice questions are numbered separately, so keep two answer keys
  type Set_ = 'practice' | 'past';
  const answers: Record<Set_, Map<string, { letter: string; why: string }>> = { practice: new Map(), past: new Map() };
  const questions: { set: Set_; num: string; options: HTMLElement[]; block: HTMLElement }[] = [];
  let zone: Set_ | 'none' | 'solutions' = 'none';
  let num = '';

  for (const el of Array.from(root.children) as HTMLElement[]) {
    if (el.tagName === 'H2') {
      const t = el.textContent || '';
      if (/^\s*(worked\s+)?solutions/i.test(t)) zone = 'solutions';
      else if (/past[- ]paper/i.test(t)) zone = 'past';
      else zone = /multiple-choice|extra practice|practice questions|independent practice/i.test(t) ? 'practice' : 'none';
      num = '';
      continue;
    }
    if (zone === 'solutions') {
      const set: Set_ = /past[- ]paper/i.test(el.querySelector('summary')?.textContent || '') ? 'past' : 'practice';
      el.querySelectorAll('p').forEach((p) => {
        const m = (p.textContent || '').match(/^\s*(\d{1,2})\s*\.?\s+([A-D])(?=\s*[.,✓]|\s*$)/);
        if (m && !answers[set].has(m[1])) answers[set].set(m[1], { letter: m[2], why: p.innerHTML });
      });
      continue;
    }
    if (zone === 'none') continue;
    const q = el.tagName === 'P' && (el.textContent || '').match(/^\s*(\d{1,2})[.\s]/);
    if (q) num = q[1];
    let options: HTMLElement[] = [];
    if (el.matches('ul.options')) options = Array.from(el.querySelectorAll('li'));
    else if (el.matches('.table-wrap')) {
      const cells = Array.from(el.querySelectorAll<HTMLElement>('th, td'));
      if (cells.length === 4 && cells.every((c) => /^\s*[A-D]\s/.test(c.textContent || ''))) options = cells;
    }
    if (options.length && num) {
      questions.push({ set: zone, num, options, block: el });
      num = '';
    }
  }

  let right = 0;
  let tried = 0;
  const usable = questions.filter((q) => answers[q.set].has(q.num));
  if (!usable.length) return;
  const score = document.createElement('p');
  score.className = 'quiz-feedback no-print';
  score.setAttribute('aria-live', 'polite');

  for (const { set, num, options, block } of usable) {
    const answer = answers[set].get(num)!;
    options.forEach((opt) => {
      opt.classList.add('quiz-option');
      opt.tabIndex = 0;
      opt.setAttribute('role', 'button');
      const choose = () => {
        if (block.classList.contains('quiz-done')) return;
        block.classList.add('quiz-done');
        const letter = (opt.textContent || '').trim()[0];
        const ok = letter === answer.letter;
        tried++;
        if (ok) right++;
        options.forEach((o) => {
          if ((o.textContent || '').trim()[0] === answer.letter) o.classList.add('is-right');
        });
        if (!ok) opt.classList.add('is-wrong');
        const fb = document.createElement('div');
        fb.className = 'quiz-feedback';
        fb.setAttribute('aria-live', 'polite');
        fb.innerHTML = `<p><strong>${ok ? '✓ Correct.' : `✗ Not quite. The answer is ${answer.letter}.`}</strong></p><p>${answer.why}</p>`;
        block.after(fb);
        score.textContent = `Your score: ${right} of ${tried} answered (${usable.length} questions).`;
        if (!score.isConnected) usable[usable.length - 1].block.after(score);
      };
      opt.addEventListener('click', choose);
      opt.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          choose();
        }
      });
    });
  }
}
quiz();

// ---------- highlight the current section in "On this page" ----------
const spy = document.querySelector<HTMLElement>('[data-spy]');
if (spy) {
  const links = Array.from(spy.querySelectorAll<HTMLAnchorElement>('a'));
  const targets = links.map((a) => document.getElementById(a.hash.slice(1)));
  let current: HTMLAnchorElement | undefined;
  const update = () => {
    let i = 0;
    targets.forEach((el, n) => {
      if (el && el.getBoundingClientRect().top < 140) i = n;
    });
    const next = links[i];
    if (next === current) return;
    current?.removeAttribute('aria-current');
    next.setAttribute('aria-current', 'location');
    current = next;
    const box = next.parentElement!;
    box.scrollTop = next.offsetTop - box.offsetTop - box.clientHeight / 2;
  };
  addEventListener('scroll', update, { passive: true });
  update();
}
