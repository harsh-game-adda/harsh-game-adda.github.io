// Harsh Game Adda — smoothness cache. Thumbs: stale-while-revalidate. Pages: network-first.
var V='hga-v6-vintage-logos';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!=V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var req=e.request;if(req.method!='GET')return;
 var url=new URL(req.url);if(url.origin!=location.origin)return;
 if(url.pathname.indexOf('/thumbs/')>=0||url.pathname.endsWith('.jpg')){
  e.respondWith(caches.open(V).then(function(c){return c.match(req).then(function(hit){
   var net=fetch(req).then(function(r){if(r.ok)c.put(req,r.clone());return r}).catch(function(){return hit});
   return hit||net})}));
  return}
 if(req.mode=='navigate'||url.pathname.endsWith('.html')||url.pathname=='/'){
  e.respondWith(fetch(req).then(function(r){var cp=r.clone();caches.open(V).then(function(c){c.put(req,cp)});return r}).catch(function(){return caches.match(req)}))}});
