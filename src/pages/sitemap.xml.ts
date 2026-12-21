import { blog, xml } from '../lib/blog';
import { allArticles, allGuides, withBase } from '../lib/editorial';

export async function GET({site}: {site?:URL}) {
  const root = site ?? blog.origin;
  const posts = await allArticles();
  const guides = await allGuides();
  const links = [
    {href: withBase(), lastmod: undefined}, {href: withBase('articles/'), lastmod: undefined},
    ...posts.map(({href,data})=>({href,lastmod:data.updated ?? data.published ?? data.date})),
    ...guides.map(({href,data})=>({href,lastmod:data.updated ?? data.date})),
  ];
  const entries = links.map(({href,lastmod})=>'<url><loc>'+xml(new URL(href,root).href)+'</loc>'
    +(lastmod ? '<lastmod>'+xml(lastmod)+'</lastmod>' : '')+'</url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+entries+'</urlset>', {headers:{'Content-Type':'application/xml; charset=utf-8'}});
}
