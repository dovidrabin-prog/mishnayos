# After any change in js/early.js, menu.js, ask.js, offline.js or data/ask-*.js: python3 src/wire.py (from the main folder). Puts early.js in every page and refreshes the version marks.
import re,glob,hashlib,json,os
h=lambda f:hashlib.md5(open(f,'rb').read()).hexdigest()[:8]
import hashlib as H
a=open('js/ask.js').read();dv=H.md5(b''.join(open('data/ask-'+x+'.js','rb').read() for x in ('m','yi','he','en'))).hexdigest()[:8];a=re.sub(r'V="[0-9a-f]{8}"; // the mark','V="'+dv+'"; // the mark',a);open('js/ask.js','w').write(a)
s=open('js/menu.js').read();s=re.sub(r'"ask": "[0-9a-f]+"','"ask": "'+h('js/ask.js')+'"',s);s=re.sub(r'"offline": "[0-9a-f]+"','"offline": "'+h('js/offline.js')+'"',s);open('js/menu.js','w').write(s)
ve,vm=h('js/early.js'),h('js/menu.js');n=0
for f in glob.glob('*.html')+glob.glob('daf/*.html'):
    if f=='daf/print.html':continue
    x=open(f).read();y=re.sub(r'<script src="(\.\./)?js/early\.js\?v=[0-9a-f]+"></script>','',x)
    y=re.sub(r'<head>','<head><script src="'+('../' if f.startswith('daf/') else '')+'js/early.js?v='+ve+'"></script>',y,count=1)
    y=re.sub(r'menu\.js\?v=[0-9a-f]+','menu.js?v='+vm,y)
    if y!=x:open(f,'w').write(y);n+=1
x=open('daf/feedback.js').read();y=re.sub(r'menu\.js\?v=[0-9a-f]+','menu.js?v='+vm,x);open('daf/feedback.js','w').write(y)
o=json.load(open('offline.json'));raw=open('offline.json').read()
for k,v in o.items():
    F=[];seen=set()
    for u,z in v['f']:
        b=u.split('?')[0]
        if b=='js/early.js':continue
        if b=='js/menu.js':u,z='js/menu.js?v='+vm,vm
        if b=='js/offline.js':u,z='js/offline.js?v='+h('js/offline.js'),h('js/offline.js')
        F.append([u,z])
    F=[x for x in F if not x[0].startswith(('js/ask.js','data/ask-'))];F.insert(3,['js/early.js?v='+ve,ve]);F+=([['js/ask.js?v='+h('js/ask.js'),h('js/ask.js')]]+[['data/ask-'+x+'.js?v='+dv,dv] for x in ('m','yi','he','en')]) if k=='mish' else [];v['f']=F
json.dump(o,open('offline.json','w'),ensure_ascii=False,separators=((', ',': ') if '", "' in raw[:400] else (',',':')))
print('pages',n,'early',ve,'menu',vm)
