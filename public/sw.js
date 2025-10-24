// Simple service worker vault for challenge
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", () => self.clients.claim());

const SECRET = String.fromCharCode(
  0x46,
  0x4c,
  0x41,
  0x47,
  0x7b,
  0x68,
  0x61,
  0x72,
  0x64,
  0x5f,
  0x73,
  0x77,
  0x5f,
  0x66,
  0x6c,
  0x61,
  0x67,
  0x7d
);

self.addEventListener("message", (ev) => {
  const data = ev.data || {};
  // The SW will only respond when it receives the correct handshake
  if (data && data.cmd === "get_flag" && data.key === "open-sesame") {
    // ev.source may be available; fall back to clients.matchAll
    if (ev.source && ev.source.postMessage) {
      ev.source.postMessage({ flag: SECRET });
    } else {
      self.clients.matchAll().then((clients) => {
        clients.forEach((c) => c.postMessage({ flag: SECRET }));
      });
    }
  }
});
