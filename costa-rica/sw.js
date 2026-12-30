// Mode hors ligne. Change VERSION si la liste des fichiers change.
const VERSION='cr-5', TILES='cr-tiles', MAX_TILES=400;
const FILES=["./", "style.css", "leaflet.css", "leaflet.js", "route.js", "data.js", "photos.js", "app.js", "manifest.webmanifest", "icon-192.png", "fonts/hanken.woff2", "fonts/shrikhand.woff2", "photos/arenal-s.webp", "photos/arenal.webp", "photos/baleines-s.webp", "photos/baleines.webp", "photos/biesanz-s.webp", "photos/biesanz.webp", "photos/cabo-s.webp", "photos/cabo.webp", "photos/cascade-s.webp", "photos/cascade.webp", "photos/catuvita-s.webp", "photos/catuvita.webp", "photos/celeste-s.webp", "photos/celeste.webp", "photos/choyin-s.webp", "photos/choyin.webp", "photos/damas-s.webp", "photos/damas.webp", "photos/dominical-s.webp", "photos/dominical.webp", "photos/espadilla-s.webp", "photos/espadilla.webp", "photos/etape-for.webp", "photos/etape-man.webp", "photos/etape-san.webp", "photos/etape-uvi.webp", "photos/hermosa-s.webp", "photos/hermosa.webp", "photos/mistico-s.webp", "photos/mistico.webp", "photos/montezuma-s.webp", "photos/montezuma.webp", "photos/nauyaca-s.webp", "photos/nauyaca.webp", "photos/parc-s.webp", "photos/parc.webp", "photos/queue-s.webp", "photos/queue.webp", "photos/salto-s.webp", "photos/salto.webp", "photos/surf-s.webp", "photos/surf.webp", "photos/tortuga-s.webp", "photos/tortuga.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('cr-')&&k!==VERSION&&k!==TILES).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const key=u=>u.origin+u.pathname;
async function fresh(req,u){ // réseau d'abord, copie locale si ça tarde ou si ça échoue
  const c=await caches.open(VERSION), old=await c.match(key(u));
  const net=fetch(req).then(r=>{if(r.ok)c.put(key(u),r.clone());return r});
  if(!old) return net;
  return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),3000))]);
}
async function kept(req,u){const c=await caches.open(VERSION);const r=await c.match(key(u));if(r)return r;const n=await fetch(req);if(n.ok)c.put(key(u),n.clone());return n}
async function tile(req){ // garde seulement les tuiles déjà affichées
  const c=await caches.open(TILES);
  try{const r=await fetch(req);if(r.ok){await c.put(req,r.clone());const k=await c.keys();for(let i=0;i<k.length-MAX_TILES;i++)c.delete(k[i])}return r}
  catch(e){return (await c.match(req))||Response.error()}
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;const u=new URL(e.request.url);
  if(u.hostname==='tile.openstreetmap.org')return e.respondWith(tile(e.request));
  if(u.origin!==location.origin||!u.pathname.startsWith(new URL('./',location).pathname))return;
  e.respondWith(/\/(photos|fonts)\//.test(u.pathname)?kept(e.request,u):fresh(e.request,u));
});
