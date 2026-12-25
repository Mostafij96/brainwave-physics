// Which study resources exist for a chapter.
import { getCollection } from 'astro:content';

// Flashcards: src/data/flashcards/<spec>/<chapter>.json
export interface Card {
  tag?: string;
  q: string[];
  a: string[];
}
export interface Deck {
  chapterTitle: string;
  sections: { title: string; spec: string; cards: Card[] }[];
}

const decks = import.meta.glob<Deck>('../data/flashcards/*/*.json', { eager: true, import: 'default' });

export const getDeck = (specSlug: string, chapterSlug: string): Deck | undefined => {
  const key = Object.keys(decks).find((k) => k.endsWith(`/${specSlug}/${chapterSlug}.json`));
  return key ? decks[key] : undefined;
};
export const cardCount = (deck?: Deck) => (deck ? deck.sections.reduce((n, s) => n + s.cards.length, 0) : 0);

export interface ChapterResources {
  deck?: Deck;
  cards: number;
  mcq?: string; // lesson slug of the multiple-choice revision
  exam?: string; // lesson slug of the exam questions
}
export const resourcesFor = async (specSlug: string, chapterSlug: string): Promise<ChapterResources> => {
  const deck = getDeck(specSlug, chapterSlug);
  const lessons = (await getCollection('lessons')).filter((l) => {
    const [spec, , chapter] = l.id.split('/');
    return spec === specSlug && chapter === chapterSlug;
  });
  const slugOf = (kind: string) => lessons.find((l) => l.data.kind === kind)?.id.split('/')[3];
  return { deck, cards: cardCount(deck), mcq: slugOf('mcq'), exam: slugOf('exam') };
};
