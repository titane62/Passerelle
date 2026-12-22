const V='passerelle-v42',F=['./','./index.html','./icon.png','./manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(r.ok)return c.put(u,r)})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='passerelle-pref').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 if(e.request.mode==='navigate'){e.respondWith((async()=>{
  const off=await caches.match('./__offline');const cached=await caches.match('./index.html');
  if((off||new URL(e.request.url).searchParams.has('mic'))&&cached)return cached;
  try{const r=await fetch(e.request.url,{cache:'no-store'});if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put('./index.html',c))}return r}catch(err){return cached||Response.error()}})());return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
