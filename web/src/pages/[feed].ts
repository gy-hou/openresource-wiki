import type { APIRoute } from 'astro';
import rss from '@astrojs/rss';
import { gzipSync } from 'node:zlib';
import { getWiki } from '../lib/wiki';
import { url } from '../lib/paths';
import { SITE_CONFIG } from '../config/site';

const absolute = (route: string) => new URL(url(route), SITE_CONFIG.url).href;
const xmlEscape = (s: string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

export function getStaticPaths() {
  return ['rss.xml','feed_rss_created.xml','feed_rss_updated.xml','feed_json_created.json',
    'feed_json_updated.json','sitemap.xml','sitemap.xml.gz','robots.txt'].map(feed => ({params:{feed}}));
}

export const GET: APIRoute = async ({params}) => {
  const feed = params.feed!;
  const {entries} = await getWiki();
  if (feed === 'robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: '+absolute('/sitemap.xml')+'\n');
  if (feed.startsWith('sitemap')) {
    const routes = new Set([...entries.map(e=>e.data.route).filter(r=>r!=='/404/'), '/', '/search/', '/graph/']);
    const xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
      [...routes].sort().map(r=>'<url><loc>'+xmlEscape(absolute(r))+'</loc></url>').join('')+'</urlset>';
    return feed.endsWith('.gz') ? new Response(new Uint8Array(gzipSync(xml)),{headers:{'Content-Type':'application/gzip'}})
      : new Response(xml, {headers:{'Content-Type':'application/xml'}});
  }
  const updated = feed.includes('updated');
  const published = entries.filter(e=>e.data.type==='article' && e.data.pubDate).map(({data:d})=>({
    title:d.title, description:d.summary, link:absolute(d.route), categories:d.tags, published:d.pubDate!, updated:d.updatedDate,
    pubDate:(updated ? d.updatedDate : undefined) ?? d.pubDate!, author:d.author ?? SITE_CONFIG.author,
  })).sort((a,b)=>b.pubDate.getTime()-a.pubDate.getTime());
  if (feed.endsWith('.json')) return Response.json({
    version:'https://jsonfeed.org/version/1.1', title:SITE_CONFIG.title, home_page_url:absolute('/'),
    feed_url:absolute('/'+feed), description:SITE_CONFIG.description, language:'zh-CN',
    items:published.map(p=>({id:p.link, url:p.link,title:p.title,content_text:p.description, tags:p.categories,
      date_published:p.published.toISOString(), ...(p.updated && {date_modified:p.updated.toISOString()}), authors:[{name:p.author}]})),
  });
  return rss({title:SITE_CONFIG.title, description:SITE_CONFIG.description, site:absolute('/'),
    items:published.map(({title,description,link,pubDate,categories})=>({title,description,link,pubDate,categories})),
    customData:'<language>zh-CN</language>'});
};
