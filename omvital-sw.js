const cacheName="omvital-caja-v1";
const home=new URL("index.html",self.registration.scope).href;
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.add(new Request(home,{cache:"reload"}));
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{
 const url=new URL(event.request.url);
 url.search="";
 if(event.request.mode!=="navigate"||![home,self.registration.scope].includes(url.href))return;
 event.respondWith((async()=>{
   const cache=await caches.open(cacheName);
   try{
     const response=await fetch(event.request);
     if(response.ok&&response.headers.get("content-type")?.includes("text/html"))await cache.put(home,response.clone());
     return response;
   }catch{return (await cache.match(home))||Response.error()}
 })());
});
