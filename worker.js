const root = self.registration.scope,
  prefix = "kong:" + root,
  cacheName = prefix + build;
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(cacheName)
      .then((c) =>
        c.addAll(
          files.map((f) => new Request(new URL(f, root), { cache: "reload" })),
        ),
      ),
  );
self.onactivate = (e) =>
  e.waitUntil(
    (async () => {
      await self.clients.claim();
      for (const k of await caches.keys())
        if (k.startsWith(prefix) && k !== cacheName) await caches.delete(k);
    })(),
  );
self.onfetch = (e) => {
  const req = e.request;
  if (req.method !== "GET" || !req.url.startsWith(root)) return;
  e.respondWith(
    caches
      .open(cacheName)
      .then(
        async (c) =>
          (await c.match(
            req.mode === "navigate" ? new URL("index.html", root) : req,
          )) || fetch(req),
      ),
  );
};
self.onmessage = (e) =>
  e.waitUntil(
    (async () => {
      const c = await caches.open(cacheName);
      const all = await Promise.all(
        files.map((f) => c.match(new URL(f, root))),
      );
      e.source.postMessage(all.every(Boolean) ? "ready" : "incomplete");
    })(),
  );
