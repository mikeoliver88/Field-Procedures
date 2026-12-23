// The app is no longer at this address. This takes the old saved copy off the phone.
const GONE = ["index.html", "index.json", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png", ""];
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const here = self.registration.scope;
    for (const k of await caches.keys()) { const c = await caches.open(k); for (const f of GONE) await c.delete(here + f); }
    await self.registration.unregister();
    for (const w of await self.clients.matchAll({ type: "window" })) { try { w.navigate(w.url); } catch (e) {} }
  })());
});
