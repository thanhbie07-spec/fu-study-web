/* FU Study V5.6 — Service Worker for Offline Study */
const CACHE_NAME = 'fu-study-shell-v65';
const PRECACHE_URLS = [
  "./",
  "./assets/ocr/pdf.min.mjs",
  "./assets/ocr/pdf.worker.min.mjs",
  "./assets/ocr/eng.traineddata.gz",
  "./assets/ocr/tesseract-core-lstm.wasm.js",
  "./assets/ocr/tesseract.min.js",
  "./assets/ocr/vie.traineddata.gz",
  "./assets/ocr/worker.min.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-192.svg",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-512.svg",
  "./css/styles.css",
  "./index.html",
  "./js/app.js",
  "./js/components/dijkstraLab.js",
  "./js/components/questionRenderer.js",
  "./js/core/algorithms.js",
  "./js/core/analytics.js",
  "./js/core/appController.js",
  "./js/core/autoImporter.js",
  "./js/core/displayExplanation.js",
  "./js/core/engine.js",
  "./js/core/examBuilder.js",
  "./js/core/examPrint.js",
  "./js/core/gradedBank.js",
  "./js/core/math.js",
  "./js/core/planner.js",
  "./js/core/pwa.js",
  "./js/core/questionBank.js",
  "./js/core/questionId.js",
  "./js/core/sanitize.js",
  "./js/core/srs.js",
  "./js/core/storage.js",
  "./js/core/studio.js",
  "./js/core/subjectCatalog.js",
  "./js/core/syncManager.js",
  "./js/core/timerSync.js",
  "./js/data/curationReport.js",
  "./js/data/de02/batch01.js",
  "./js/data/de02/batch02.js",
  "./js/data/de02/batch03.js",
  "./js/data/de02/batch04.js",
  "./js/data/de02/batch05.js",
  "./js/data/de02/batch06.js",
  "./js/data/de02/batch07.js",
  "./js/data/de02/batch08.js",
  "./js/data/de02/batch09.js",
  "./js/data/de02/batch10.js",
  "./js/data/de02/batch11.js",
  "./js/data/de02/batch12.js",
  "./js/data/de02/diagramsDe02.js",
  "./js/data/demoJavaPackage.js",
  "./js/data/diagrams.js",
  "./js/data/examConfigs.js",
  "./js/data/expandedQuestions.js",
  "./js/data/fe/diagramsFe.js",
  "./js/data/fe/fa26Batch01.js",
  "./js/data/fe/fa26Batch02.js",
  "./js/data/fe/fa26Batch03.js",
  "./js/data/fe/fa26Batch04.js",
  "./js/data/fe/fa26Batch05.js",
  "./js/data/fe/feAppliedV55.js",
  "./js/data/fe/feDrills.js",
  "./js/data/fe/feExams.js",
  "./js/data/fe/feExpansionBatch.js",
  "./js/data/fe/feLessons.js",
  "./js/data/fe/feReasoning.js",
  "./js/data/fe/notebook.js",
  "./js/data/fe/su26Batch01.js",
  "./js/data/fe/su26Batch02.js",
  "./js/data/fe/su26Batch03.js",
  "./js/data/fe/su26Batch04.js",
  "./js/data/fe/su26Batch05.js",
  "./js/data/flashcards.js",
  "./js/data/javaBasics.js",
  "./js/data/lessons.js",
  "./js/data/pt3PracticeExams.js",
  "./js/data/questions.js",
  "./js/views/analyticsView.js",
  "./js/views/examBuilderView.js",
  "./js/views/flashcardsView.js",
  "./js/views/homeView.js",
  "./js/views/labView.js",
  "./js/views/learnView.js",
  "./js/views/mistakesView.js",
  "./js/views/plannerView.js",
  "./js/views/practiceExamView.js",
  "./js/views/progressView.js",
  "./js/views/settingsView.js",
  "./js/views/studioView.js",
  "./js/views/subjectsView.js",
  "./manifest.webmanifest",
  "./samples/demo-java-package.json",
  "./samples/studio-sample-package.json",
  "./vendor/katex/contrib/auto-render.min.js",
  "./vendor/katex/fonts/KaTeX_AMS-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Main-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2",
  "./vendor/katex/fonts/KaTeX_Main-Italic.woff2",
  "./vendor/katex/fonts/KaTeX_Main-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2",
  "./vendor/katex/fonts/KaTeX_Math-Italic.woff2",
  "./vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2",
  "./vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Script-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size1-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size2-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size3-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size4-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2",
  "./vendor/katex/katex.min.css",
  "./vendor/katex/katex.min.js"
];

const shellPaths = new Set(PRECACHE_URLS.map(path => new URL(path, self.location.href).pathname));

async function precacheShell() {
  const cache = await caches.open(CACHE_NAME);
  // Cache.addAll commits the batch only after every response succeeds.
  await cache.addAll(PRECACHE_URLS.map(url =>
    new Request(new URL(url, self.location.href), { cache: 'reload' })
  ));
  return cache.keys();
}

self.addEventListener('install', event => {
  event.waitUntil(
    precacheShell()
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('fu-study-') && k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/api/') || url.pathname.startsWith('/review/')) return;

  if (!shellPaths.has(url.pathname)) return;
  const entry = new URL('./index.html', self.location.href);
  const isEntry = url.pathname === entry.pathname || url.pathname === new URL('./', entry).pathname;
  if (req.mode === 'navigate' && !isEntry) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(isEntry ? entry.href : req, { ignoreSearch: true });
    // Revalidate application code on each load. Large bundled OCR files are versioned with the shell.
    if (cached && url.pathname.includes('/assets/ocr/')) return cached;
    try {
      const response = await fetch(req);
      if (response.status >= 500 && cached) return cached;
      if (response.ok && response.status === 200 && !response.redirected) {
        try {
          await cache.put(isEntry ? entry.href : url.origin + url.pathname, response.clone());
        } catch { /* Keep the network response if storage is full. */ }
      }
      return response;
    } catch (error) {
      if (cached) return cached;
      throw error;
    }
  })());
});

self.addEventListener('message', event => {
  const type = event.data?.type;
  const port = event.ports?.[0];
  if (type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (type === 'GET_PWA_CACHE_INFO') {
    event.waitUntil(
      caches.open(CACHE_NAME)
        .then(c => c.keys())
        .then(keys => {
          if (port) port.postMessage({ cacheName: CACHE_NAME, cachedCount: keys.length });
        })
    );
    return;
  }
  if (type === 'REFRESH_PWA_CACHE') {
    event.waitUntil(
      precacheShell().then(keys => {
        port?.postMessage({ ok: true, cacheName: CACHE_NAME, cachedCount: keys.length });
      }).catch(() => port?.postMessage({ ok: false }))
    );
    return;
  }
  if (type === 'CLEAR_PWA_CACHE') {
    event.waitUntil(
      caches.keys()
        .then(keys => Promise.all(keys.filter(k => k.startsWith('fu-study-')).map(k => caches.delete(k))))
        .then(() => {
          if (port) port.postMessage({ cacheName: CACHE_NAME, cachedCount: 0 });
        })
    );
  }
});
