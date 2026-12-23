// Garde l'app sur le téléphone. En ligne, la copie est mise à jour en arrière-plan.
const C='fart-v4',F=['./','manifest.json','icone.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fart-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
// L'app elle-même : version du réseau si elle arrive vite, sinon copie du téléphone
if(r.mode==='navigate'){e.respondWith(caches.open(C).then(async c=>{const n=fetch(r,{cache:'no-cache'}).then(x=>{if(!x.ok)throw 0;c.put('./',x.clone());return x});n.catch(()=>{});
const g=await c.match('./');if(!g)return n;return Promise.race([n,new Promise(k=>setTimeout(()=>k(g),2500))]).catch(()=>g)}));return}
const k=r;
e.respondWith(caches.open(C).then(async c=>{const g=await c.match(k),n=fetch(r).then(x=>{if(x.ok)c.put(k,x.clone());return x});if(g){e.waitUntil(n.catch(()=>{}));return g}return n}))});
