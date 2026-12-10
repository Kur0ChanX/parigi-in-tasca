/* Lumière (Parigi e Disneyland, prima «Parigi e Disney a Natale»): la pagina si apre anche senza internet (metro, poco segnale, niente roaming).
   Prima prova la rete (pagina sempre aggiornata); se non risponde entro 4 secondi usa la copia salvata.
   Stesso metodo della guida di novembre, con un cassetto suo: le due pagine non si toccano. */
const CASSETTO = 'parigi-natale-v1';
const BASE = ['./', 'icona-192.png', 'icona-512.png', 'icona-180.png', 'manifest.webmanifest',
  // v58: foto delle copertine, salvate subito così si vedono anche senza rete
  'foto/jack.webp', 'foto/remy.webp', 'foto/disney-parata.webp', 'foto/up.webp', 'foto/malefica.webp', 'foto/harry-potter.webp',
  // v59: facce di Jack che cadono coi fiocchi
  'foto/jack-facce.webp',
  // v62: personaggi della barra in basso
  'foto/nav-adesso.webp', 'foto/nav-domenica.webp', 'foto/nav-mangiare.webp', 'foto/nav-disney.webp', 'foto/nav-ritorno.webp', 'foto/nav-info.webp',
  // v64: Malefica e Jack interi che salutano
  'foto/sal-malefica.webp', 'foto/sal-jack.webp'];
const FONT = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
// Mappa del viaggio (C15): libreria Leaflet e pezzi della mappa IGN già guardati, in un cassetto a parte
// (non comincia con «parigi-natale-», così non lo cancella il cambio di versione). Al massimo ~900 pezzi (~50 MB).
const MAPPA = 'mappa-natale-v1';
const DA_MAPPA = /^https:\/\/(cdnjs\.cloudflare\.com\/ajax\/libs\/leaflet\/1\.9\.4\/|data\.geopf\.fr\/wmts\?)/;
let pezziNuovi = 0;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CASSETTO).then((c) => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  // Cancella solo i propri cassetti vecchi: quello della guida di novembre resta.
  e.waitUntil(
    caches.keys()
      .then((k) => Promise.all(k.filter((n) => n.startsWith('parigi-natale-') && n !== CASSETTO).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

function conTempo(promessa, ms) {
  return new Promise((ok, no) => {
    const t = setTimeout(() => no(new Error('rete lenta')), ms);
    promessa.then((r) => { clearTimeout(t); ok(r); }, (err) => { clearTimeout(t); no(err); });
  });
}

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  if (FONT.test(r.url)) {
    e.respondWith(caches.match(r).then((salvata) => salvata || fetch(r).then((risposta) => {
      if (risposta.ok || risposta.type === 'opaque') {
        const copia = risposta.clone();
        e.waitUntil(caches.open(CASSETTO).then((c) => c.put(r, copia)));
      }
      return risposta;
    })));
    return;
  }
  if (DA_MAPPA.test(r.url)) {
    e.respondWith(caches.open(MAPPA).then((c) => c.match(r).then((salvata) => salvata || fetch(r).then((risposta) => {
      if (risposta.ok) {
        const copia = risposta.clone();
        e.waitUntil(c.put(r, copia).then(() => (++pezziNuovi % 50 ? null : c.keys().then((k) => Promise.all(k.slice(0, Math.max(0, k.length - 900)).map((x) => c.delete(x)))))));
      }
      return risposta;
    }))));
    return;
  }
  if (url.origin !== self.location.origin) return; // Google Maps, Booking, siti ufficiali: non si toccano
  const pagina = r.mode === 'navigate';
  const chiave = pagina ? './' : r;
  const daRete = fetch(r).then((risposta) => {
    if (risposta.ok) {
      const copia = risposta.clone();
      e.waitUntil(caches.open(CASSETTO).then((c) => c.put(chiave, copia)));
    }
    return risposta;
  });
  e.respondWith(
    conTempo(daRete, 4000).catch(() =>
      caches.match(chiave, { ignoreSearch: true }).then((salvata) => salvata || daRete),
    ),
  );
});
