const CACHE="kernalkrossword-v1.4.7";
const ASSETS=["./vr/index.html","./","./index.html","./manifest.json","./icon-192.svg","./icon-512.svg","./apple-touch-icon.svg"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  if(req.mode==="navigate"||url.pathname.endsWith(".html")||url.pathname.endsWith("/")){
    const key=url.pathname.endsWith("/vr/")||url.pathname.endsWith("/vr/index.html")?"./vr/index.html":"./index.html";
    e.respondWith(fetch(req,{cache:"no-store"}).then(res=>{
      const copy=res.clone();caches.open(CACHE).then(c=>c.put(key,copy));return res;
    }).catch(()=>caches.match(key)));
    return;
  }
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{
    const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));return res;
  })));
});
