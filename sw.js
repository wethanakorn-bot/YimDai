const scope=new URL(self.registration.scope),prefix='yimdai-',key=prefix+'2.4-'+scope.pathname;
const files=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(p=>new URL(p,scope).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{let cache=await caches.open(key);await cache.addAll(files);await self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET')return
let u=new URL(e.request.url);if(u.origin!==scope.origin)return
let resource=u.pathname===scope.pathname?files[0]:u.origin+u.pathname
if(resource===files[0]){e.respondWith(fetch(e.request).then(r=>{if(!r.ok)throw Error();return r}).catch(()=>caches.open(key).then(c=>c.match(resource))));return}
if(files.includes(resource))e.respondWith(caches.open(key).then(c=>c.match(resource)).then(hit=>hit||fetch(e.request)))
})