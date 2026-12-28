/* Tope Compliance service worker — offline app shell.
   Cache-first for same-origin pages/assets so the lab keeps working
   with no connection; network updates refresh the cache in the background. */
var TC_CACHE = "tope-compliance-v2-20261224";
var TC_CORE = ["./", "./index.html", "./manifest.webmanifest", "./og-image.png", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(TC_CACHE).then(function(c){ return c.addAll(TC_CORE); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ return k === TC_CACHE ? null : caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.match(req, {ignoreSearch:true}).then(function(hit){
      var net = fetch(req).then(function(res){
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(TC_CACHE).then(function(c){ c.put(req, copy); });
        }
        return res;
      }).catch(function(){ return hit; });
      return hit || net;
    })
  );
});
