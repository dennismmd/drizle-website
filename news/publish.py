#!/usr/bin/env python3
import datetime, html, json, os, re, urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
NEWS=ROOT/'news'
SOURCES=json.loads((NEWS/'sources.json').read_text(encoding='utf-8'))
OUT=NEWS/'articles.json'
API_KEY=os.environ.get('OPENAI_API_KEY','')
MODEL=os.environ.get('OPENAI_MODEL','gpt-4o-mini')
def clean(v):
    v=re.sub(r'<[^>]+>',' ',v or '')
    return re.sub(r'\\s+',' ',html.unescape(v)).strip()
def slugify(v):
    return (re.sub(r'[^a-z0-9]+','-',v.lower()).strip('-')[:70] or 'tourism-update')
def text_of(node, names):
    for name in names:
        x=node.find(name)
        if x is not None and x.text: return x.text.strip()
    return ''
def parse_feed(raw):
    root=ET.fromstring(raw)
    items=root.findall('.//item')
    if items:
        for x in items:
            yield {'title':text_of(x,['title']),'link':text_of(x,['link']),'description':text_of(x,['description']),'date':text_of(x,['pubDate'])}
    else:
        ns='{http://www.w3.org/2005/Atom}'
        for x in root.findall('.//'+ns+'entry'):
            link=''
            for l in x.findall(ns+'link'):
                if l.get('rel','alternate')=='alternate': link=l.get('href',''); break
            yield {'title':text_of(x,[ns+'title']),'link':link,'description':text_of(x,[ns+'summary',ns+'content']),'date':text_of(x,[ns+'published',ns+'updated'])}
def summarize(title, desc, publisher):
    prompt=("Write an original 100-150 word summary for a Kenyan tourism industry journal. "
    "Use only facts explicitly in the title and feed description. Do not invent quotes, figures, dates, causes or context. "
    "Do not copy sentences verbatim. If insufficient information, return exactly INSUFFICIENT. No headline or markdown.\n\n"
    f"Publisher: {publisher}\nTitle: {title}\nFeed description: {desc[:3500]}")
    payload=json.dumps({'model':MODEL,'messages':[{'role':'system','content':'You produce careful factual news digests.'},{'role':'user','content':prompt}],'temperature':0.2,'max_tokens':260}).encode()
    req=urllib.request.Request('https://api.openai.com/v1/chat/completions',data=payload,headers={'Authorization':'Bearer '+API_KEY,'Content-Type':'application/json'})
    with urllib.request.urlopen(req,timeout=45) as r: data=json.loads(r.read().decode())
    return clean(data['choices'][0]['message']['content'])
def main():
    if not API_KEY: raise SystemExit('OPENAI_API_KEY is not configured; no automated articles were published.')
    existing=json.loads(OUT.read_text(encoding='utf-8')) if OUT.exists() else []
    known={a.get('source_url') for a in existing}; added=[]
    for source in SOURCES:
        if not source.get('enabled',False): continue
        feed=source.get('feed_url',''); publisher=source.get('publisher','Original publisher')
        if not feed.startswith('https://'): continue
        try:
            req=urllib.request.Request(feed,headers={'User-Agent':'DRIZLE-JournalBot/1.0'})
            with urllib.request.urlopen(req,timeout=30) as r: entries=list(parse_feed(r.read()))
        except Exception as e:
            print('Feed error:',publisher,str(e)); continue
        for entry in entries[:5]:
            title=clean(entry['title']); link=entry['link'].strip(); desc=clean(entry['description'])
            if not title or not link.startswith('https://') or link in known or not desc: continue
            try: summary=summarize(title,desc,publisher)
            except Exception as e: print('Summary failed:',title,str(e)); continue
            if not summary or summary.upper()=='INSUFFICIENT': continue
            date=datetime.datetime.now(datetime.timezone.utc).date().isoformat()
            rel='news/'+date+'-'+slugify(title)+'.html'
            article={'title':title,'summary':summary,'source':publisher,'source_url':link,'date':date,'path':rel}
            article_html=(
                '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
                '<meta name="description" content="'+html.escape(summary[:155],quote=True)+'"><title>'+html.escape(title)+' | DRIZLE Journal</title>'
                '<link rel="stylesheet" href="../site.css"><link rel="canonical" href="https://drizle.online/'+rel+'"></head><body>'
                '<header class="site-head"><div class="inner"><a class="site-brand" href="../index.html">DRIZLE TRAVELS</a>'
                '<nav class="site-nav"><a href="../index.html">Home</a><a href="../journal.html">Journal</a><a href="../partnerships.html">Partnerships</a></nav></div></header>'
                '<main class="page-shell"><p class="eyebrow">DRIZLE Journal - Automated source summary</p><h1>'+html.escape(title)+'</h1>'
                '<p class="article-meta">Published '+date+' - Source: '+html.escape(publisher)+'</p><p>'+html.escape(summary)+'</p>'
                '<div class="notice">This is an automated summary based on information supplied in the source feed. It may omit context or contain errors. Read the original publisher report for full details.</div>'
                '<p><a class="btn" href="'+html.escape(link,quote=True)+'" target="_blank" rel="noopener noreferrer">Read the original report</a></p>'
                '<p><a href="../journal.html">Back to DRIZLE Journal</a></p></main><footer class="page-foot"><div class="inner">DRIZLE Travels</div></footer></body></html>'
            )
            (ROOT/rel).write_text(article_html,encoding='utf-8')
            added.append(article); known.add(link)
    if added:
        combined=(added+existing)[:150]
        OUT.write_text(json.dumps(combined,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
        fixed=['','about.html','tours.html','events.html','journal.html','partnerships.html','become-a-partner.html','our-partners.html','supplier-registration.html','advertise.html','corporate-partnerships.html','partnership-enquiry.html','editorial-policy.html','privacy.html','terms.html']
        urls=['https://drizle.online/'+x for x in fixed]+['https://drizle.online/'+a['path'] for a in combined]
        sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        sitemap+=''.join('  <url><loc>'+u+'</loc></url>\n' for u in urls)
        sitemap+='</urlset>\n'
        (ROOT/'sitemap.xml').write_text(sitemap,encoding='utf-8')
    print('Published',len(added),'new DRIZLE Journal summaries.')
if __name__=='__main__': main()
