const C="mishnayos-v3";
const CORE=["./","index.html","today.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(sweep).catch(()=>{}).then(()=>self.clients.claim()))});
// Save only our own pages and files – never a page that a phone filter or a Wi-Fi login put in their place
const OURS=/My ?Mishna|משנה שלי|feedback\.js|splitjs|splitFrame|window\.BUILD/;
const mine=async r=>{const t=r.headers.get("content-type")||"";if(!/html/.test(t))return true;return OURS.test(await r.clone().text())};
// A page is the same file whatever stands after the "?" (which day, which perek): one saved copy for all of them, so nobody gets an old one
const isPage=u=>/(\.html|\/)$/.test(new URL(u).pathname),key=req=>{const u=new URL(req.url);return isPage(req.url)?u.origin+u.pathname:req};
const put=(req,r)=>{if(r&&(r.ok||r.type==="opaque")&&!r.redirected){const cp=r.clone(),page=isPage(req.url);
  mine(cp).then(ok=>{if(ok&&(page||!/html/.test(cp.headers.get("content-type")||"")))return caches.open(C).then(c=>c.put(key(req),cp))}).catch(()=>{})}return r};
const sweep=async()=>{const c=await caches.open(C);for(const q of await c.keys()){if(isPage(q.url)&&new URL(q.url).search){await c.delete(q);continue}const r=await c.match(q);if(r&&!(await mine(r)))await c.delete(q)}};
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const u=new URL(req.url);
  if(u.origin!==location.origin||u.pathname.includes("/audio/")||u.pathname.includes("/api/"))return; // leave these alone
  // Versioned files (…?v=hash) never change: saved copy first
  if(u.searchParams.has("v")&&/\.js$/.test(u.pathname)){
    e.respondWith(caches.match(req).then(h=>h||fetch(req).then(r=>r.ok?r:fetch(req.url,{cache:"reload"})).then(r=>put(req,r))));return}
  // Pages: a saved copy opens at once, and the newest is fetched behind it (it is there at the next opening; the page shows a button when it changed).
  // Only a page asked for with "refresh" (reload, or ?r=) and files that are not pages go to the network first, with 1.2s at most when a saved copy exists.
  // The PDF page always comes new (its layout changes); the saved copy only when there is no internet.
  const fresh=/\/daf\/print(\.html|\.js)?$/.test(u.pathname);
  const page=req.mode==="navigate"&&req.cache!=="reload"&&req.cache!=="no-cache"&&!u.searchParams.has("r")&&!fresh;
  const net=fetch(req).then(r=>{if(r.ok&&!r.redirected&&page)news(req,r.clone(),e.resultingClientId||e.clientId);return put(req,r)});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(new Promise(res=>{let done=false;
    const saved=()=>caches.match(key(req)).then(h=>h||caches.match(req,{ignoreSearch:true}));
    // the main page may stand in only for a page, and only when there is no internet – never for a script or a slow page
    const fall=()=>saved().then(h=>h||(req.mode==="navigate"?caches.match("index.html"):undefined));
    const t=setTimeout(()=>saved().then(h=>{if(h&&!done){done=true;res(h)}}),fresh?9000:page?0:1200);
    net.then(r=>{if(!done){done=true;clearTimeout(t);res(r)}}).catch(()=>fall().then(h=>{if(!done){done=true;clearTimeout(t);res(h||Response.error())}}));
  }));
});
// did the page change since the saved copy? Tell the open page
const news=async(req,r,id)=>{try{const h=await caches.match(key(req));if(!h)return;const a=h.text(),b=r.text(),x=await a,y=await b;if(x===y||!OURS.test(y))return;
  for(let i=0;i<12;i++){const c=id&&await self.clients.get(id);if(c){c.postMessage({t:"new-page"});return}await new Promise(z=>setTimeout(z,500))}}catch(e){}};
