const C='derinus-v3',A=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./assets/kfuture.ttf','./assets/btn_blue.png','./assets/btn_green.png','./assets/btn_yellow.png','./assets/btn_red.png','./assets/round_blue.png','./assets/round_red.png','./assets/chars/0.png','./assets/chars/1.png','./assets/chars/2.png','./assets/chars/3.png','./assets/chars/4.png','./assets/chars/5.png','./assets/chars/6.png','./assets/chars/7.png','./assets/chars/8.png','./assets/chars/9.png','./assets/chars/10.png','./assets/chars/11.png','./assets/chars/12.png','./assets/chars/13.png','./assets/chars/14.png','./assets/chars/15.png','./assets/chars/16.png','./assets/chars/17.png','./assets/chars/18.png','./assets/chars/19.png','./assets/chars/20.png','./assets/chars/21.png','./assets/chars/22.png','./assets/chars/23.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!='GET'||u.origin!=location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
});
