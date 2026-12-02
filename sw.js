// Deixa o app funcionando sem internet e recebe PDFs pelo "Compartilhar" do Android.
const CACHE = 'leitor-v1'
const ARQUIVOS = [
  './', 'index.html', 'manifest.json', 'icons/icon.svg', 'icons/icon-192.png',
  'vendor/pdf.min.mjs', 'vendor/pdf.worker.min.mjs', 'vendor/pdf-lib.esm.min.js'
]

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()))
})

function guardarEntrada(arquivos) {
  return new Promise((ok, erro) => {
    const r = indexedDB.open('leitor-pdf', 1)
    r.onupgradeneeded = () => {
      r.result.createObjectStore('arquivos', { keyPath: 'id' })
      r.result.createObjectStore('entrada', { autoIncrement: true })
    }
    r.onerror = () => erro(r.error)
    r.onsuccess = () => {
      const tx = r.result.transaction('entrada', 'readwrite')
      for (const f of arquivos) tx.objectStore('entrada').add(f)
      tx.oncomplete = () => ok()
      tx.onerror = () => erro(tx.error)
    }
  })
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url)
  if (url.origin !== location.origin) return

  // PDF recebido pelo "Compartilhar"
  if (e.request.method === 'POST' && url.pathname.endsWith('/compartilhar')) {
    e.respondWith((async () => {
      try {
        const form = await e.request.formData()
        const arquivos = form.getAll('pdf').filter(f => f && typeof f !== 'string')
        await guardarEntrada(arquivos)
      } catch {}
      return Response.redirect('./?compartilhado=1', 303)
    })())
    return
  }
  if (e.request.method !== 'GET') return

  // bibliotecas e fontes: cache primeiro (não mudam)
  if (url.pathname.includes('/vendor/')) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
      const copia = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); return resp
    })))
    return
  }
  // resto: rede primeiro, cache se estiver sem internet
  e.respondWith(
    fetch(e.request).then(resp => {
      const copia = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); return resp
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./')))
  )
})
