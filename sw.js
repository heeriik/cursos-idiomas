/* Primero la red; sin conexión, lo último que se abrió. */
const CAJA='cursos-idiomas-1';
const BASE=['./','datos.js','lib/marked.min.js','lib/purify.min.js','manifest.webmanifest','iconos/icono-192.png','lecciones/pt/indice.json','lecciones/zh/indice.json'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(CAJA).then(c=>c.addAll(BASE)))});
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('cursos-idiomas-')&&k!==CAJA)await caches.delete(k);await clients.claim()})()));
addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(CAJA);
  try{const r=await fetch(e.request);if(r.ok)e.waitUntil(c.put(e.request,r.clone()));return r}
  catch(x){const g=await c.match(e.request);if(g)return g;throw x}})());
});
