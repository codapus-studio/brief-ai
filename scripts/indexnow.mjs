import { createHash } from 'node:crypto';
import { appendFile, readFile, readdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

export const origin = 'https://ai.codapus.studio';
const host = new URL(origin).hostname;
const endpoint = 'https://api.indexnow.org/indexnow';
const contentPath = /^\/(?:articles\/\d{4}-\d{2}-\d{2}\/[a-z0-9][a-z0-9-]*|guides\/[a-z0-9][a-z0-9-]*)\/$/;
const maxBatch = 100;
export const digest = bytes => createHash('sha256').update(bytes).digest('hex');

function inScope(raw) {
  try {
    const url = new URL(raw);
    return url.origin === origin && url.href === raw && !url.search && !url.hash
      && !url.username && !url.password && contentPath.test(url.pathname);
  } catch { return false; }
}

export function readSitemap(xml) {
  if (!/<urlset\b/.test(xml) || !/<\/urlset>\s*$/.test(xml) || !/<loc>/.test(xml)) {
    throw new Error('Expected the AI Brief sitemap; refusing to guess what changed');
  }
  const pages = new Map();
  for (const [_, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const url = entry.match(/<loc>\s*([^<]+?)\s*<\/loc>/)?.[1];
    if (!url || !inScope(url)) continue;
    if (pages.has(url)) throw new Error('Duplicate canonical URL in sitemap');
    const modified = entry.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/)?.[1] ?? '';
    pages.set(url, modified);
  }
  if (!pages.size) throw new Error('No AI Brief articles or guides in sitemap');
  return pages;
}

export function candidates(before, after) {
  return [...after].filter(([url, changed]) => !before.has(url) ||
    // Adding lastmod to an existing page is not itself a content change.
    (Boolean(before.get(url)) && Boolean(changed) && changed > before.get(url))).map(([url]) => url);
}

function checkPlan(plan) {
  if (!Array.isArray(plan) || plan.length > maxBatch || plan.some(p =>
    !p || !inScope(p.url) || !/^[a-f0-9]{64}$/.test(p.digest)
  ) || new Set(plan.map(p=>p.url)).size !== plan.length) throw new Error('Invalid IndexNow plan');
  return plan;
}

const request = (url, opts={}) => fetch(url,{redirect:'error',signal:AbortSignal.timeout(6000),
  headers:{'Cache-Control':'no-cache',...opts.headers},...opts});

async function plan() {
  const local = readSitemap(await readFile('dist/sitemap.xml','utf8'));
  const current = await request(origin+'/sitemap.xml');
  if (!current.ok) throw new Error('Live sitemap unavailable: '+current.status);
  const remote = readSitemap(await current.text());
  const urls = candidates(remote,local);
  if (urls.length > maxBatch) throw new Error('Unexpectedly large IndexNow batch; verify the baseline');
  const pages = checkPlan(await Promise.all(urls.map(async url=>{
    const route=new URL(url).pathname;
    return {url,digest:digest(await readFile('dist'+route+'index.html'))};
  })));
  await appendFile(process.env.GITHUB_OUTPUT, 'search_changes='+JSON.stringify(pages)+'\n');
  console.log(`Prepared ${pages.length} changed article or guide URLs.`);
}

export async function confirmedPages(plan, get=request) {
  const results = [];
  for (let at=0; at<plan.length; at+=8) {
    results.push(...await Promise.all(plan.slice(at,at+8).map(async p=>{
      try {
        const response=await get(p.url);
        if (response.status !== 200 || !/^text\/html\b/i.test(response.headers.get('content-type')??'')) return false;
        const html=Buffer.from(await response.arrayBuffer());
        return html.toString('utf8').includes(`<link rel="canonical" href="${p.url}"`) && digest(html)===p.digest;
      } catch { return false; }
    })));
  }
  return plan.filter((_,i)=>results[i]);
}

async function notify() {
  const points=checkPlan(JSON.parse(process.env.SEARCH_CHANGES??'[]'));
  if (!points.length) return;
  const keys=(await readdir('public')).filter(name=>/^[a-f0-9]{32}\.txt$/.test(name));
  if (keys.length!==1) throw new Error('Expected exactly one public IndexNow key file');
  const [filename]=keys, key=filename.slice(0,-4), keyLocation=origin+'/'+filename;
  if ((await readFile('public/'+filename,'utf8')).trim()!==key) throw new Error('IndexNow key file does not match');
  let confirmed=[];
  for (let attempt=0;attempt<5;attempt++) {
    confirmed=await confirmedPages(points);
    if (confirmed.length===points.length) break;
    if (attempt<4) await sleep(6000);
  }
  if (!confirmed.length) throw new Error('No changed pages match the deployed HTML; no URLs submitted');
  const keyResponse=await request(keyLocation);
  if (keyResponse.status!==200 || (await keyResponse.text()).trim()!==key) throw new Error('Public key file unavailable');
  const response=await request(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({host,key,keyLocation,urlList:confirmed.map(({url})=>url)})});
  if (response.status!==200 && response.status!==202) throw new Error('IndexNow returned HTTP '+response.status);
  console.log(`IndexNow HTTP ${response.status} for ${confirmed.length} live URLs (not an indexing result).`);
  if (confirmed.length!==points.length) throw new Error('Some changed pages did not match the live deployment and were not submitted');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const mode=process.argv[2];
  try {
    if (mode==='plan') await plan();
    else if (mode==='notify') await notify();
    else throw new Error('Expected plan or notify mode');
  } catch (error) {
    console.error(error.message);
    process.exitCode=1;
  }
}
