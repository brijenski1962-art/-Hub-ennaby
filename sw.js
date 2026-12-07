const C="app-v22",F=["./","index.html","manifest.json","icon-192.png","icon-512.png","icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});

const IK="idle-state";
self.addEventListener("message",e=>{const d=e.data||{};if(d.t==="idle")e.waitUntil(caches.open("idle").then(c=>c.put(IK,new Response(JSON.stringify({ms:d.ms,last:d.last})))))});
self.addEventListener("periodicsync",e=>{if(e.tag==="idle")e.waitUntil((async()=>{const c=await caches.open("idle"),r=await c.match(IK);if(!r)return;const s=await r.json();
  if(s.ms&&Date.now()-s.last>=s.ms){await self.registration.showNotification("حب النبي",{body:"﴿ فَاذْكُرُونِي أَذْكُرْكُمْ ﴾",icon:"icon-192.png",tag:"idle",renotify:true});s.last=Date.now();await c.put(IK,new Response(JSON.stringify(s)))}})())});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(l=>l.length?l[0].focus():clients.openWindow("./")))});
