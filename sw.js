// Guarda os arquivos do app para funcionar sem internet.
// Ao mudar qualquer arquivo do app, aumente o número da versão abaixo.
const CACHE = "coral-cidada-v11";
const ARQUIVOS = ["./", "index.html", "config.js", "manifest.json", "icon.svg", "icon-192.png", "icon-512.png", "logos/scuba-quadrado.jpg", "logos/scuba-turismo.jpg",
  "especies/abudefduf-saxatilis.jpg", "especies/acanthurus-bahianus.jpg", "especies/acanthurus-chirurgus.jpg", "especies/acanthurus-coeruleus.jpg", "especies/anisotremus-virginicus.jpg", "especies/balistes-vetula.jpg", "especies/canthigaster-figueiredoi.jpg", "especies/chaetodon-striatus.jpg", "especies/chelonia-mydas.jpg", "especies/condylactis-gigantea.jpg", "especies/echinometra-lucunter.jpg", "especies/elacatinus-figaro.jpg", "especies/favia-gravida.jpg", "especies/epinephelus-morio.jpg", "especies/eretmochelys-imbricata.jpg", "especies/caretta-caretta.jpg", "especies/lepidochelys-olivacea.jpg", "especies/gramma-brasiliensis.jpg", "especies/gymnothorax-funebris.jpg", "especies/gymnothorax-moringa.jpg", "especies/haemulon-aurolineatum.jpg", "especies/haemulon-plumierii.jpg", "especies/holacanthus-ciliaris.jpg", "especies/holocentrus-adscensionis.jpg", "especies/lutjanus-jocu.jpg", "especies/megaptera-novaeangliae.jpg", "especies/millepora-alcicornis.jpg", "especies/montastraea-cavernosa.jpg", "especies/mussismilia-braziliensis.jpg", "especies/mussismilia-harttii.jpg", "especies/mussismilia-hispida.jpg", "especies/mycteroperca-bonaci.jpg", "especies/ocyurus-chrysurus.jpg", "especies/palythoa-caribaeorum.jpg", "especies/phyllogorgia-dilatata.jpg", "especies/pomacanthus-arcuatus.jpg", "especies/pomacanthus-paru.jpg", "especies/pseudupeneus-maculatus.jpg", "especies/pterois-volitans.jpg", "especies/scarus-trispinosus.jpg", "especies/scarus-zelindae.jpg", "especies/siderastrea-stellata.jpg", "especies/sparisoma-axillare.jpg", "especies/sparisoma-frondosum.jpg", "especies/stegastes-fuscus.jpg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(chaves => Promise.all(chaves.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Rede primeiro (para pegar atualizações); sem internet, usa a cópia guardada.
  e.respondWith(
    fetch(req).then(resp => {
      const copia = resp.clone();
      caches.open(CACHE).then(c => c.put(req, copia));
      return resp;
    }).catch(() => caches.match(req).then(r => r || caches.match("index.html")))
  );
});
