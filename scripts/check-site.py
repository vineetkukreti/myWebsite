#!/usr/bin/env python3
"""Check generated public HTML and every same-site asset/anchor reference."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
from xml.etree import ElementTree
ROOT=Path(__file__).resolve().parents[1]
class Doc(HTMLParser):
 def __init__(self,path):
  super().__init__();self.ids=set();self.links=[];self.h1s=0;self.feed(path.read_text())
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if a.get('id'):
   assert a['id'] not in self.ids,f'Duplicate id: {a["id"]}'
   self.ids.add(a['id'])
  self.h1s+=tag=='h1'
  for name in ['href','src','poster','data-film','data-poster']:
   if a.get(name):self.links.append(a[name])
paths=[ROOT/'index.html',ROOT/'work/index.html',*(ROOT/'work/projects').glob('*.html')]
docs={p.resolve():Doc(p) for p in paths}
for p,d in docs.items():
 assert d.h1s==1,f'{p}: expected exactly one H1'
 for link in d.links:
  u=urlsplit(link)
  if u.scheme or u.netloc:continue
  target=(p.parent/unquote(u.path)).resolve() if u.path else p
  if target.is_dir():target=target/'index.html'
  assert target.is_relative_to(ROOT),f'{p}: path outside site: {link}'
  assert target.exists(),f'{p}: missing {link}'
  if u.fragment and target in docs:assert u.fragment in docs[target].ids,f'{p}: missing anchor {link}'
ElementTree.parse(ROOT/'sitemap.xml')
print(f'PASS: {len(docs)} public HTML pages, unique IDs, one H1, local assets, media sources, project links, anchors and sitemap.')
