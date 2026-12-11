const C='life-audit-v1',F=["./", "apple-touch-icon.jpg", "background.jpg", "circle.jpg", "icon-192.png", "icon-512.png", "icon-1024.png", "index.html", "manifest.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
