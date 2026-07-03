const CACHE_NAME='flourish-crm-final';
const ASSETS=['./','index.html','css/style.css','js/app.js','assets/logo.png','manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)).catch(()=>{}));});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
