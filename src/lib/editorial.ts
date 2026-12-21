import { getCollection } from 'astro:content';
import { articlePath, editorialOrder } from './order.mjs';

export const withBase = (path = '') =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');

export const rankLabels = { A: 'Lead story', B: 'Analysis', C: 'Brief' } as const;

export const displayDate = (date: string) => new Intl.DateTimeFormat('en-IE', {
  dateStyle: 'long', timeZone: 'Europe/Dublin',
}).format(new Date(date + 'T12:00:00Z'));

export async function allArticles() {
  const entries = (await getCollection('articles')).sort(editorialOrder);
  return entries.map((entry) => {
    const path = articlePath(entry.id, entry.data.date);
    return { entry, path, href: withBase(`articles/${path}/`), data: entry.data };
  });
}

export async function allGuides() {
  const entries = (await getCollection('guides')).sort((a,b) => a.id.localeCompare(b.id));
  return entries.map(entry => ({entry, href: withBase(`guides/${entry.id}/`), data: entry.data}));
}
