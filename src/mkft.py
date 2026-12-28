#!/usr/bin/env python3
"""Temporary filter test (mymishna.com/ft/): a phone with a filter asks for every page and file of the site, and for single lines of the dapim whose own words were blocked.
   python3 src/mkft.py  makes it; git rm -r ft  takes it away."""
import re,os,json,html,glob,shutil
shutil.rmtree('ft',ignore_errors=True);os.makedirs('ft')
P=sorted(glob.glob('*.html'))+sorted(glob.glob('daf/*.html'));J=[f for f in sorted(glob.glob('js/*.js'))+sorted(glob.glob('data/*.js'))+['daf/print.js','daf/dafmas.js','daf/feedback.js'] if 'pdf' not in f]
L={}
def put(n,t,l):
    t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',t))).strip()
    if len(t)<4:return
    d='he' if l=='he' else 'yi'
    open('ft/'+n+'.html','w').write('<!DOCTYPE html><html lang="'+d+'" dir="rtl"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>'+n+' · My Mishna</title></head><body><main><p>'+html.escape(t)+'</p></main><!--MMPIECE--></body></html>');L[n]=t
for d,ls in((6,['yi']),(9,['yi','he']),(17,['yi'])):
    s=open(f'daf/gemara-temurah-{d}.html').read();m=s[s.index('<main'):s.index('</main>')]
    for x in re.split(r'(?=<div class="sg" id=)',m)[1:]:
        k=re.search(r'id="([ab]\d+)"',x)[1]
        for l in ls:
            for i,(tag,t) in enumerate(re.findall(r'<(span|div)(?: class="rb")? lang="'+l+r'">(.*?)</\1>',x,re.S)):put(f'{d}{l}-{k}-{i}',t,l)
s=open('daf/temurah-22.he.html').read();m=s[s.index('<main'):s.index('</main>')]
for i,t in enumerate(re.findall(r'<div class="(?:box|mkh|mko)[^"]*"[^>]*>(.*?)</div>|<t[dh][^>]*>(.*?)</t[dh]>|<h2[^>]*>(.*?)</h2>',m,re.S)):put(f'b22he-{i}',' '.join(t),'he')
json.dump(L,open('/tmp/ft-lines.json','w'),ensure_ascii=False)
print('pages',len(P),'files',len(J),'lines',len(L),'MB',round(sum(os.path.getsize(f) for f in P+J)/1e6))
T='''<!DOCTYPE html><html lang="yi" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Filter test · My Mishna</title><style>body{font:18px/1.55 Heebo,Arial,sans-serif;max-width:640px;margin:0 auto;padding:18px;color:#1a2438;background:#fbf9f3}h1{font-size:25px;color:#1d3e7a;margin:0 0 8px}button{min-height:54px;width:100%;border:0;border-radius:14px;background:#1d3e7a;color:#fff;font:700 19px Heebo,Arial,sans-serif;margin:10px 0}button:disabled{opacity:.5}#b{height:14px;border-radius:9px;background:#e6dcc4;overflow:hidden}#b i{display:block;height:100%;width:0;background:#2e7d32}pre{white-space:pre-wrap;overflow-wrap:anywhere;direction:ltr;text-align:left;background:#fff;border:1.5px solid #d9cba5;border-radius:12px;padding:12px;font:14px/1.5 monospace}</style></head><body><h1>פילטער טעסט: דער גאנצער סייט</h1><p>זייט אויף WiFi, דריקט „אנהייבן” און לאזט דעם בלאט אפן ביז עס ענדיגט זיך (עטליכע מינוט). נאכדעם דריקט „קאפירן” און שיקט עס.</p><button id="go">אנהייבן</button><div id="b"><i></i></div><p id="s"></p><pre id="o" hidden></pre><button id="cp" hidden>קאפירן</button><script>
const P=__P__,J=__J__,L=__L__,$=i=>document.getElementById(i),OURS=/early\\.js|My ?Mishna|משנה שלי/;
const kind={p:t=>OURS.test(t)&&!/<title>[^<]*block/i.test(t.slice(0,3000)),j:t=>!/^\\s*<(!doctype|html)/i.test(t),l:t=>t.includes("MMPIECE")};
async function one(u,k){let r="e";for(let i=0;i<3;i++){const c=new AbortController(),z=setTimeout(()=>c.abort(),40000);try{const x=await fetch(u+(u.includes("?")?"&":"?")+"ft="+Date.now(),{cache:"no-store",signal:c.signal}),t=await x.text();r=kind[k](t)?"":x.status===200?"b":"s"+x.status;if(!r)return "";if(r==="b"&&i)return r}catch(e){r="e"}finally{clearTimeout(z)}await new Promise(q=>setTimeout(q,400*(i+1)))}return r}
async function run(){$("go").disabled=true;let w=null;try{w=await navigator.wakeLock.request("screen")}catch(e){}
 const Q=[...L.map(x=>[x+".html","l",x]),...P.map(x=>["../"+x,"p",x]),...J.map(x=>["../"+x,"j",x])],N=Q.length,B=[],E=[];let n=0;const w1=async()=>{while(Q.length){const[u,k,x]=Q.shift(),r=await one(u,k);if(r==="b")B.push([k,x]);else if(r)E.push(x+":"+r);n++;$("b").firstChild.style.width=100*n/N+"%";$("s").textContent=n+" / "+N+" · געבלאקט: "+B.length}};await Promise.all([1,2,3,4,5].map(w1));
 const g=k=>B.filter(x=>x[0]===k).map(x=>x[1].replace(/^daf\\//,"").replace(/\\.html$/,"")).sort().join(" ");$("o").textContent="SITE TEST "+N+"\\nPAGES "+B.filter(x=>x[0]==="p").length+"/"+P.length+": "+g("p")+"\\nFILES "+B.filter(x=>x[0]==="j").length+"/"+J.length+": "+g("j")+"\\nLINES "+B.filter(x=>x[0]==="l").length+"/"+L.length+": "+g("l")+(E.length?"\\nNO ANSWER "+E.length+": "+E.slice(0,60).join(" "):"");$("o").hidden=$("cp").hidden=false;$("s").textContent="פארטיג!";$("go").disabled=false;if(w)w.release()}
// the saved copies of the site must not answer in place of the filter
const off=async()=>{try{const R=await navigator.serviceWorker.getRegistrations();if(R.length){await Promise.all(R.map(r=>r.unregister()))}return !!navigator.serviceWorker.controller}catch(e){return false}};
$("go").onclick=async()=>{if(await off()){location.href="./?go=1";return}run()};if(/go=1/.test(location.search))off().then(c=>{history.replaceState(null,"","./");if(!c)run()});
$("cp").onclick=async()=>{try{await navigator.clipboard.writeText($("o").textContent);$("cp").textContent="✓ קאפירט"}catch(e){const r=document.createRange();r.selectNodeContents($("o"));getSelection().removeAllRanges();getSelection().addRange(r)}};
</script></body></html>'''
j=lambda x:json.dumps(x,separators=(',',':'))
open('ft/index.html','w').write(T.replace('__P__',j(P)).replace('__J__',j(J)).replace('__L__',j(list(L))))
