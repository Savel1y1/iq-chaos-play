const files=["/app.webmanifest","/atlas.svg","/index.html","/iq192.png","/iq512.png","/menu.webp","/objects.webp","/portraits.webp","/studio.webp","/topics.webp","/varsity.webp","/assets/anywhere-at53A7o5.js","/assets/index-BtyLu_wo.js","/assets/index-eXYUtOhM.css","/assets/rooms-DDrUEqg5.js","/assets/solo-BPH_Q8a2.js","/assets/unbounded-cyrillic-600-normal-B-s5c2Kn.woff","/assets/unbounded-cyrillic-600-normal-DW6uzIMB.woff2","/assets/unbounded-cyrillic-900-normal-PukI78a9.woff","/assets/unbounded-cyrillic-900-normal-_ZC4uVSi.woff2","/assets/unbounded-latin-600-normal-BPdB_PEv.woff","/assets/unbounded-latin-600-normal-oRSANpZr.woff2","/assets/unbounded-latin-900-normal-4cp7xOrc.woff","/assets/unbounded-latin-900-normal-DrIEwloP.woff2","/assets/unbounded-latin-ext-600-normal-0iZLtTDV.woff2","/assets/unbounded-latin-ext-600-normal-ClMPf-bu.woff","/assets/unbounded-latin-ext-900-normal-B5P44sdX.woff2","/assets/unbounded-latin-ext-900-normal-CDSUdEfC.woff","/assets/unbounded-vietnamese-600-normal-BzfrgZ_C.woff","/assets/unbounded-vietnamese-600-normal-Cx2bTSHN.woff2","/assets/unbounded-vietnamese-900-normal-BuhHLwBE.woff2","/assets/unbounded-vietnamese-900-normal-Ca71clKU.woff"], key="iq-176436d3b369344d";
const scope = self.registration.scope;
const here = path => new URL(path.slice(1),scope).href;
const cacheName = key+"-"+new URL(scope).pathname;
self.addEventListener("install", event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(files.map(path=>new Request(here(path),{cache:"reload"})))
 await self.skipWaiting()
})()))
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const old of await caches.keys())if(old.startsWith("iq-")&&old!==cacheName&&old.endsWith("-"+new URL(scope).pathname))await caches.delete(old)
 await clients.claim()
})()))
self.addEventListener("fetch",event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=="GET"||!url.href.startsWith(scope))return
 const relative=url.pathname.slice(new URL(scope).pathname.length)
 const path="/"+(relative||"index.html")
 if(!files.includes(path))return
 event.respondWith((async()=>{
 const cache=await caches.open(cacheName)
 if(path==="/index.html"&&event.request.mode==="navigate"){
   try{const response=await fetch(event.request);if(response.ok)return response}catch{}
 }
 return (await cache.match(here(path)))||fetch(event.request)
 })())
})
