/*
 * 冰痕博客 Service Worker
 * 目标只有两个：弱网/离线能打开页面，静态资源少走一次网络。
 * 刻意保持简单：不接管跨域请求、不缓存接口、HTML 网络优先（避免看到旧文章）。
 * 改完这个文件记得把 VERSION 往上推，老缓存才会被清掉。
 */

const VERSION = "2026-12-21-1";
const STATIC_CACHE = "static-" + VERSION;
const PAGE_CACHE = "pages-" + VERSION;

const PRECACHE_URLS = ["/", "/manifest.webmanifest", "/favicon/pwa-192.png"];

const NETWORK_TIMEOUT = 4000;

// 静态资源路径前缀（构建产物 + 资源目录）
const STATIC_PREFIXES = [
	"/_astro/",
	"/assets/",
	"/anime-covers/",
	"/gallery/",
	"/pagefind/",
	"/fonts/",
	"/pio/",
	"/favicon/",
];

const OFFLINE_HTML = [
	"<!doctype html><html lang=\"zh-CN\"><head><meta charset=\"utf-8\">",
	"<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">",
	"<title>离线了 - 冰痕</title><style>",
	"html,body{height:100%;margin:0}body{display:flex;align-items:center;justify-content:center;",
	"font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:#F1F8F6;color:#334155}",
	".box{text-align:center;padding:2rem}.t{font-size:1.25rem;font-weight:700;margin-bottom:.75rem}",
	".d{font-size:.875rem;color:#64748b;margin-bottom:1.5rem}",
	"a{display:inline-block;padding:.5rem 1.25rem;border-radius:9999px;background:#0ea5e9;color:#fff;",
	"text-decoration:none;font-size:.875rem}",
	"</style></head><body><div class=\"box\"><div class=\"t\">现在没有网络</div>",
	"<div class=\"d\">页面还没缓存过，等网络恢复再试试</div>",
	"<a href=\"/\">回首页</a></div></body></html>",
].join("");

const isStaticPath = (pathname) =>
	STATIC_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
	/\.(?:css|js|mjs|woff2?|ttf|otf|png|jpe?g|webp|avif|svg|ico|gif|mp3)$/i.test(pathname);

self.addEventListener("install", (event) => {
	event.waitUntil(
		(async () => {
			const cache = await caches.open(STATIC_CACHE);
			// 预缓存失败不该让整个 SW 装不上，逐条兜住
			await Promise.allSettled(
				PRECACHE_URLS.map((url) => cache.add(new Request(url, { cache: "reload" }))),
			);
			await self.skipWaiting();
		})(),
	);
});

self.addEventListener("activate", (event) => {
	event.waitUntil(
		(async () => {
			const keys = await caches.keys();
			await Promise.all(
				keys
					.filter((key) => key !== STATIC_CACHE && key !== PAGE_CACHE)
					.map((key) => caches.delete(key)),
			);
			await self.clients.claim();
		})(),
	);
});

/** 网络优先，超时或失败就用缓存，最后给离线页 */
async function handleNavigation(request) {
	const cache = await caches.open(PAGE_CACHE);
	try {
		const response = await Promise.race([
			fetch(request),
			new Promise((_, reject) =>
				setTimeout(() => reject(new Error("timeout")), NETWORK_TIMEOUT),
			),
		]);
		if (response && response.ok) {
			cache.put(request, response.clone());
		}
		return response;
	} catch {
		const cached = (await cache.match(request)) || (await caches.match(request));
		if (cached) return cached;
		const home = await caches.match("/");
		if (home) return home;
		return new Response(OFFLINE_HTML, {
			status: 200,
			headers: { "Content-Type": "text/html; charset=utf-8" },
		});
	}
}

/** 静态资源：缓存优先，命中后后台悄悄更新 */
async function handleStatic(request) {
	const cache = await caches.open(STATIC_CACHE);
	const cached = await cache.match(request);
	if (cached) {
		fetch(request)
			.then((response) => {
				if (response && response.ok) cache.put(request, response);
			})
			.catch(() => {});
		return cached;
	}
	try {
		const response = await fetch(request);
		if (response && response.ok) {
			cache.put(request, response.clone());
		}
		return response;
	} catch {
		return new Response("", { status: 504, statusText: "Offline" });
	}
}

self.addEventListener("fetch", (event) => {
	const { request } = event;
	if (request.method !== "GET") return;

	const url = new URL(request.url);
	if (url.origin !== self.location.origin) return;
	// 接口不缓存，避免拿到过期的动态数据
	if (url.pathname.startsWith("/api/")) return;

	if (request.mode === "navigate") {
		event.respondWith(handleNavigation(request));
		return;
	}

	if (isStaticPath(url.pathname)) {
		event.respondWith(handleStatic(request));
	}
});
