// 候位系統已搬到 /queue/；移除舊版註冊在根目錄的 service worker。
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => {
  event.waitUntil(caches.delete("qing-queue-v1").then(() => self.registration.unregister()));
});
