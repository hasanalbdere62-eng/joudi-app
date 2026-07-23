self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("joudi-cache").then(cache => {
      return cache.addAll([
        "./index.html",
        "./style.css",
        "./script.js",
        "./manifest.json",
        "./students.json",
        "./icon-192.png",
        "./icon-