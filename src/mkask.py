#!/usr/bin/env python3
"""Search file of "Ask Reb Mishna" (js/ask.js). Run again when the texts change:
   1. node src/mkask-read.js  (reads every mishna out of the site in a browser -> /tmp/ask-raw.json)
   2. python3 src/mkask.py    (writes data/ask-m.js, ask-yi.js, ask-he.js, ask-en.js)"""
import json,re,glob,html,os,sys
raw=json.load(open(sys.argv[1] if len(sys.argv)>1 else '/tmp/ask-raw.json'))
NIK=re.compile('[\u0591-\u05bd\u05bf-\u05c7]')
bare=lambda s:NIK.sub('',s).replace('\u05be',' ')
strip=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',s))).strip()
tok=lambda s:re.findall(r"[a-z']+|[א-ת׳״]+|\d+",bare(s).lower())
K=sorted(raw,key=lambda k:(list(dict.fromkeys(x.split(':')[0] for x in raw)).index(k.split(':')[0]),int(k.split(':')[1]),int(k.split(':')[2])))
js=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
w=lambda f,name,o:(open(f,'w').write('window.ASK=window.ASK||{};ASK.'+name+'='+js(o)+';\n'),print(f,os.path.getsize(f)//1024,'KB'))
w('data/ask-m.js','m',{'k':K,'t':[bare(raw[k]['t']) for k in K]})
dafs=[f for f in glob.glob('daf/*.html') if re.match(r'daf/(?!gemara|list|print|index)[a-z]+-\d+[ab]?\.html$',f)]
dafs.sort(key=lambda f:(re.match(r'daf/([a-z]+)',f)[1],int(re.search(r'-(\d+)',f)[1]),f))
for l in('yi','he','en'):
    T,L,B=[],[],[]
    for k in K:
        x=raw[k][l];h=[strip(re.sub(r'^[–\-]\s*','',z)) for z in (x['h'] or x['b'])];T.append(strip(x['t']));L.append(h)
        have=set(tok(' '.join(h)+' '+x['t']));B.append(' '.join(dict.fromkeys(t for t in tok(' '.join(x['b'])+' '+x['sh']+' '+x['s']) if t not in have and len(t)>1)))
    D=[]
    for f in dafs:
        g=f if l=='yi' else f[:-5]+'.'+l+'.html'
        if not os.path.exists(g):continue
        s=open(g).read();m=s[s.find('<main'):s.find('</main>')];p=re.search(r'<header>.*?<p>(.*?)</p>',s,re.S)
        H=[strip(x) for x in re.findall(r'<h2[^>]*>(.*?)</h2>',m,re.S)];H=[x for x in H if '🧠' not in x]
        m2=re.sub(r'<a class="dl".*?</a>','',m,flags=re.S);P=[strip(x) for x in re.findall(r'<div class="box[^"]*"[^>]*>(.*?)</div>',m2,re.S)]+[strip(x) for x in re.findall(r'<div class="mkh">(.*?)</div>',m2,re.S)]
        P=[x for x in dict.fromkeys(P) if len(x)>12]
        D.append([re.match(r'daf/(.*)\.html',f)[1],strip(p[1]) if p else '',H,[x[:260] for x in P][:34]])
    w(f'data/ask-{l}.js',l,{'t':T,'l':L,'b':B,'d':D})
