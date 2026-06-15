const CACHE_NAME = 'madam-seun-v2';
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/track.html',
    '/css/styles.css',
    '/js/products.js',
    '/js/cart.js',
    '/js/toast.js',
    '/js/cart-ui.js',
    '/js/quickview.js',
    '/js/checkout.js',
    '/js/main.js',
    '/js/tracking.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(STATIC_ASSETS);
        })
    );
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
            );
        })
    );
    self.clients.claim();
});

self.addEventListener('fetch', event => {
    const url = new URL(event.request.url);

    // Skip video requests
    if (url.pathname.includes('/Video/') || event.request.destination === 'video') {
        return; 
    }

    // Network-first for API requests
    if (url.pathname.startsWith('/api/')) {
        event.respondWith(
            fetch(event.request)
                .then(response => {
                    if (event.request.method === 'GET') {
                        const resClone = response.clone();
                        caches.open(CACHE_NAME).then(cache => cache.put(event.request, resClone));
                    }
                    return response;
                })
                .catch(() => {
                    if (event.request.method === 'GET') {
                        return caches.match(event.request);
                    }
                    return new Response(JSON.stringify({ error: 'You are currently offline.' }), {
                        status: 503,
                        headers: { 'Content-Type': 'application/json' }
                    });
                })
        );
        return;
    }

    // Stale-while-revalidate for everything else
    event.respondWith(
        caches.match(event.request).then(cachedResponse => {
            const fetchPromise = fetch(event.request).then(networkResponse => {
                if (event.request.method === 'GET') {
                    caches.open(CACHE_NAME).then(cache => cache.put(event.request, networkResponse.clone()));
                }
                return networkResponse;
            }).catch(() => {
                // Return cached fallback if available
            });
            return cachedResponse || fetchPromise;
        })
    );
});
