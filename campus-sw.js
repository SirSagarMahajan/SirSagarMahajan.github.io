const cacheName='ssm-campus-20261221-1';
const paths=['campus.html','learn.html','campus.webmanifest','campus-icon.svg'].map(p=>new URL(p,self.location).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(paths)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ssm-campus-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!paths.includes(e.request.url))return;
 e.respondWith((async()=>{let c=await caches.open(cacheName);try{let r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}catch(err){return await c.match(e.request)||Response.error()}})())
});
