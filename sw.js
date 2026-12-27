/* 童趣屋片單編輯器 Service Worker：主程式走網路優先，改版後重新整理立刻看得到新版；片單永遠從 GitHub 抓最新版 */
const CACHE = "kidsplayer-editor-v3";
const SHELL = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", (event) => {
  // 安裝新版時先把舊快取全部清掉，再抓新版外殼
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => caches.open(CACHE)).then((c) => c.addAll(SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  // 片單和 GitHub API 永遠走網路，不快取
  if (url.hostname.includes("github") || url.hostname.includes("githubusercontent") || url.hostname.includes("ytimg")) return;
  if (event.request.method !== "GET") return;
  // 主程式和設定走網路優先：改版後重新整理立刻看得到新版，沒網路才用快取
  const networkFirst = event.request.mode === "navigate" || url.pathname.endsWith("index.html") || url.pathname.endsWith("manifest.json") || url.pathname.endsWith("sw.js");
  if (networkFirst) {
    event.respondWith(
      fetch(event.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(event.request, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(event.request).then((hit) => hit || caches.match("./index.html")))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((hit) => hit || fetch(event.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(event.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match("./index.html")))
  );
});
