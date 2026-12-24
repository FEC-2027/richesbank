/* Riches Bank offline cache: NEWEST VERSION FIRST, saved copy only when there is no internet. */
var C='bank-v2';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.add(new Request('./',{cache:'reload'})).catch(function(){})}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){
   if(r&&r.ok&&new URL(e.request.url).origin===location.origin){var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp)})}
   return r}).catch(function(){return caches.open(C).then(function(c){return c.match(e.request,{ignoreSearch:true})})}))});
