// Preserve existing cached encrypted chapters when the design updates.
const CACHE='gu-private-online-v1';
const FILES=['./','./index.html','./style.css','./library.css','./app.js?v=bookshelf-2','../bookshelf.css','../bookshelf.js','./cover-source.webp','./vendor/fflate-0.8.4.js','./icon.svg','./manifest.webmanifest','./config.json'];
const STATIC_URLS=new Set(FILES.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||(!url.href.startsWith(self.registration.scope)&&!STATIC_URLS.has(url.href)))return;
  const store=response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(event.request,copy)).catch(()=>{}));}return response;};
  if(url.pathname.includes('/data/')){event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request).then(store)));return;}
  event.respondWith(fetch(event.request).then(store).catch(()=>caches.match(event.request).then(hit=>hit||(event.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
