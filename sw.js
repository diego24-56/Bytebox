const C='bytebox-v14';
const A=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  const put=res=>{if(res&&(res.ok||res.type==='opaque')){const cl=res.clone();caches.open(C).then(c=>c.put(q,cl))}return res};
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(put).catch(()=>caches.match(q).then(r=>r||caches.match('./index.html'))));return}
  e.respondWith(caches.match(q).then(r=>r||fetch(q).then(put)));
});
