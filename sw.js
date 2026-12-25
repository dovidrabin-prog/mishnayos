const C="mishnayos-v3";
const CORE=["./","index.html","today.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(sweep).catch(()=>{}).then(()=>self.clients.claim()))});
// Save only our own pages and files – never a page that a phone filter or a Wi-Fi login put in their place
const OURS=/My ?Mishna|משנה שלי|feedback\.js|splitjs|splitFrame|window\.BUILD/;
const mine=async r=>{const t=r.headers.get("content-type")||"";if(!/html/.test(t))return true;return OURS.test(await r.clone().text())};
const put=(req,r)=>{if(r&&(r.ok||r.type==="opaque")&&!r.redirected){const cp=r.clone(),page=/(\.html|\/)$/.test(new URL(req.url).pathname);
  mine(cp).then(ok=>{if(ok&&(page||!/html/.test(cp.headers.get("content-type")||"")))return caches.open(C).then(c=>c.put(req,cp))}).catch(()=>{})}return r};
const sweep=async()=>{const c=await caches.open(C);for(const q of await c.keys()){const r=await c.match(q);if(r&&!(await mine(r)))await c.delete(q)}};
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const u=new URL(req.url);
  if(u.origin!==location.origin||u.pathname.includes("/audio/")||u.pathname.includes("/api/"))return; // leave these alone
  // Versioned files (…?v=hash) never change: saved copy first
  if(u.searchParams.has("v")&&/\.js$/.test(u.pathname)){
    e.respondWith(caches.match(req).then(h=>h||fetch(req).then(r=>r.ok?r:fetch(req.url,{cache:"reload"})).then(r=>put(req,r))));return}
  // Pages: newest from the network, but don't wait more than 1.2s if a saved copy exists
  e.respondWith(new Promise(res=>{let done=false;
    const net=fetch(req).then(r=>put(req,r));
    const saved=()=>caches.match(req).then(h=>h||caches.match(req,{ignoreSearch:true}));
    // the main page may stand in only for a page, and only when there is no internet – never for a script or a slow page
    const fall=()=>saved().then(h=>h||(req.mode==="navigate"?caches.match("index.html"):undefined));
    const t=setTimeout(()=>saved().then(h=>{if(h&&!done){done=true;res(h)}}),1200);
    net.then(r=>{if(!done){done=true;clearTimeout(t);res(r)}}).catch(()=>fall().then(h=>{if(!done){done=true;clearTimeout(t);res(h||Response.error())}}));
  }));
});
