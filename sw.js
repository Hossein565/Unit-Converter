const C="conv-v10",F=["./", "index.html", "engine.js", "ui.js", "manifest.json", "conv.png", "conv512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"}))))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("conv-")&&x!==C).map(x=>caches.delete(x))))));
self.addEventListener("fetch",e=>e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request))));
