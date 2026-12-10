var V='mg-v2';
var SHELL=['./','index.html','data.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);
  var fresh=u.origin===location.origin&&(u.pathname.endsWith('data.js')||u.pathname.endsWith('index.html')||u.pathname.endsWith('/'));
  if(fresh){ // eerst netwerk, zodat nieuwe gegevens direct zichtbaar zijn
    e.respondWith(fetch(r,{cache:'no-cache'}).then(function(res){var c=res.clone();caches.open(V).then(function(h){h.put(r,c)});return res}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('index.html')})}));
    return;
  }
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){var c=res.clone();caches.open(V).then(function(h){h.put(r,c)});return res})}));
});
