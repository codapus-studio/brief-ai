import test from 'node:test';
import assert from 'node:assert/strict';
import { candidates, confirmedPages, digest, origin, readSitemap } from './indexnow.mjs';

const guide=origin+'/guides/benchmarking-llm-inference/';
const existing=origin+'/articles/2026-12-19/example/';
const make=(rows)=>'<urlset>'+rows.map(([link,stamp])=>`<url><loc>${link}</loc>${stamp?'<lastmod>'+stamp+'</lastmod>':''}</url>`).join('')+'</urlset>';

test('new guides and later article revisions are submitted, not sitemap metadata rollout',()=>{
  let before=readSitemap(make([[existing,'']]));
  let after=readSitemap(make([[existing,'2026-12-19'],[guide,'2026-12-21']]));
  assert.deepEqual(candidates(before,after),[guide]);
  assert.deepEqual(candidates(after,readSitemap(make([[existing,'2026-12-21'],[guide,'2026-12-21']]))),[existing]);
  assert.deepEqual(candidates(after,after),[]);
});
test('ignore other hosts and noncanonical locations; reject invalid or duplicate sitemap',()=>{
  const locations=[[existing,''],[guide+'?q=x',''],[guide+'#anchor',''],['https://quantum.codapus.studio/guides/test/',''],[origin+'/BingSiteAuth.xml','']];
  assert.deepEqual([...readSitemap(make(locations)).keys()],[existing]);
  assert.throws(()=>readSitemap('<html>not a sitemap</html>'));
  assert.throws(()=>readSitemap(make([[guide,''],[guide,'']])));
});
test('a live page must match both its canonical URL and the built HTML',async()=>{
  const html=`<link rel="canonical" href="${guide}"><h1>Guide</h1>`;
  const plan=[{url:guide,digest:digest(html)}];
  const respond=(body,status=200)=>async()=>new Response(body,{status,headers:{'Content-Type':'text/html'}});
  assert.deepEqual(await confirmedPages(plan,respond(html)),plan);
  assert.deepEqual(await confirmedPages(plan,respond(html+'stale')),[]);
  assert.deepEqual(await confirmedPages(plan,respond(html,404)),[]);
  const wrong=html.replace(guide,existing);
  assert.deepEqual(await confirmedPages([{url:guide,digest:digest(wrong)}],respond(wrong)),[]);
});
