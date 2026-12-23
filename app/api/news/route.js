import { NextResponse } from 'next/server';

const TOPICS = {
  all: '(health OR science OR technology OR education OR environment OR climate OR business OR economy OR sports OR entertainment OR innovation OR culture OR agriculture OR humanitarian)',
  health: '(health OR public health OR medical research OR wellness)',
  science: '(science OR research OR innovation OR space)',
  technology: '(technology OR artificial intelligence OR cybersecurity OR gadgets)',
  education: '(education OR schools OR universities OR learning)',
  environment: '(environment OR climate OR conservation OR renewable energy)',
  business: '(business OR economy OR entrepreneurship OR jobs)',
  sports: '(sports OR football OR athletics OR Olympics)',
  entertainment: '(entertainment OR film OR music OR arts OR culture)',
  human: '(human interest OR community OR humanitarian OR development)'
};
const BLOCK = /\b(election|politic|politician|political|president|governor|senator|parliament|campaign|party manifesto|legislature|coup|protest|vote|voting)\b/i;
function decode(s='') { return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').trim(); }
function tag(xml, name) { const m = xml.match(new RegExp('<'+name+'[^>]*>([\\s\\S]*?)</'+name+'>','i')); return m ? decode(m[1].replace(/<[^>]+>/g,'')) : ''; }
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const topic = searchParams.get('topic') || 'all';
  const q = TOPICS[topic] || TOPICS.all;
  const query = encodeURIComponent(q + ' when:7d');
  const url = 'https://news.google.com/rss/search?q=' + query + '&hl=en-NG&gl=NG&ceid=NG:en';
  try {
    const response = await fetch(url, { headers: { 'User-Agent': 'NewsroomStudio/1.0' }, next: { revalidate: 600 } });
    if (!response.ok) throw new Error('News provider returned ' + response.status);
    const xml = await response.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map((m, i) => {
      const x = m[1];
      const title = tag(x,'title');
      const link = tag(x,'link');
      const pubDate = tag(x,'pubDate');
      const source = tag(x,'source');
      const description = tag(x,'description').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').slice(0,500);
      return { id: i + '-' + Buffer.from(link).toString('base64').slice(0,18), title, link, pubDate, source: source || 'Google News result', description };
    }).filter(x => x.title && x.link && !BLOCK.test(x.title + ' ' + x.description));
    const unique = [...new Map(items.map(x => [x.title.toLowerCase(), x])).values()].slice(0,30);
    return NextResponse.json({ items: unique, fetchedAt: new Date().toISOString(), topic, count: unique.length });
  } catch (e) {
    return NextResponse.json({ error: 'Could not retrieve news at this time.', detail: e.message }, { status: 502 });
  }
}
