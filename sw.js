const C='purpose-v22';
const A=['./','./index.html','./manifest.webmanifest','./bg.jpg','./intro.jpg','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
async function aud(r){const c=await caches.open(C);let m=await c.match(r.url);if(!m){m=await fetch(r.url);if(!m.ok)return m;await c.put(r.url,m.clone())}const b=await m.blob(),g=/bytes=(\d*)-(\d*)/.exec(r.headers.get('range')||'');if(!g)return new Response(b,{headers:{'Content-Type':'audio/mpeg','Content-Length':b.size,'Accept-Ranges':'bytes'}});const s=g[1]?+g[1]:0,n=g[2]?+g[2]:b.size-1;return new Response(b.slice(s,n+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':'bytes '+s+'-'+n+'/'+b.size,'Content-Length':n-s+1,'Accept-Ranges':'bytes'}})}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(new URL(e.request.url).pathname.includes('/music/')){e.respondWith(aud(e.request));return}
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(h=>h||caches.match('./index.html'))))});
