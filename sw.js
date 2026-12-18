const V='dani50-shell-2';
const SHELL=['./','index.html','manifest.webmanifest','dani-ongi.jpg','icon-192.png','icon-512.png','apple-touch-icon.png','fonts/suez-one.woff2','fonts/plex-400.woff2','fonts/plex-500.woff2','fonts/plex-700.woff2','tracks.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>(k.startsWith('dani50-shell')&&k!==V)||k==='dani50-audio').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
async function ranged(req,res){const range=req.headers.get('range');if(!range)return res;const buf=await res.arrayBuffer();const m=/bytes=(\d*)-(\d*)/.exec(range);const size=buf.byteLength;let s=m&&m[1]?+m[1]:0,e=m&&m[2]?+m[2]:size-1;e=Math.min(e,size-1);
 return new Response(buf.slice(s,e+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||'audio/mp4','Content-Range':`bytes ${s}-${e}/${size}`,'Content-Length':String(e-s+1),'Accept-Ranges':'bytes'}})}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin)return;
 if(u.pathname.includes('/audio/')){e.respondWith((async()=>{const c=await caches.open('dani50-audio');const hit=await c.match(u.href);if(hit)return ranged(e.request,hit);return fetch(e.request)})());return}
 if(u.pathname.endsWith('tracks.json')||e.request.mode==='navigate'||u.pathname.endsWith('index.html')){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
