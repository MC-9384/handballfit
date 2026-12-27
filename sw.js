const CACHE = "hbfit-v7";
const ASSETS = ["./", "./index.html", "./manifest.json", "./icon.svg",
  ...["ausfallrot.png", "aussenrot.png", "bankdruecken.png", "bike.png", "boxjump.png", "brust.png", "cleanpress.png", "copenhagen.png", "einarmrudern.png", "einbeinrdl.png", "facepull.png", "farmer.png", "frontsquat.png", "goblet.png", "hipthrust.png", "hueftbeuger.png", "hueftbruecke.png", "kbswing.png", "khrudern.png", "klimmzug.png", "kniebeuge.png", "nordic.png", "pallof.png", "pallofoben.png", "pullaparts.png", "pushpress.png", "rdl.png", "renegade.png", "rotwurf.png", "rudern.png", "schlitten.png", "schulter.png", "schulterdruecken.png", "seitausfall.png", "seitausfallkb.png", "seitstuetz.png", "snatch.png", "splitsquat.png", "suitcase.png", "swings.png", "trapbar.png"].map((n) => "./img/" + n)];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network first, Cache als Offline-Fallback
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
