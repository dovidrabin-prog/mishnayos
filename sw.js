const C="mishnayos-v3";
const CORE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const put=(req,r)=>{if(r&&(r.ok||r.type==="opaque")){const cp=r.clone();caches.open(C).then(c=>c.put(req,cp))}return r};
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const u=new URL(req.url);
  if(u.origin!==location.origin||u.pathname.includes("/audio/")||u.pathname.includes("/api/"))return; // leave these alone
  // Versioned files (…?v=hash) never change: saved copy first
  if(u.searchParams.has("v")&&/\.js$/.test(u.pathname)){
    e.respondWith(caches.match(req).then(h=>h||fetch(req).then(r=>put(req,r))));return}
  // Pages: newest from the network, but don't wait more than 3s if a saved copy exists
  e.respondWith(new Promise(res=>{let done=false;
    const net=fetch(req).then(r=>put(req,r));
    const fall=()=>caches.match(req).then(h=>h||caches.match("index.html"));
    const t=setTimeout(()=>fall().then(h=>{if(h&&!done){done=true;res(h)}}),3000);
    net.then(r=>{if(!done){done=true;clearTimeout(t);res(r)}}).catch(()=>fall().then(h=>{if(!done){done=true;clearTimeout(t);res(h||Response.error())}}));
  }));
});
