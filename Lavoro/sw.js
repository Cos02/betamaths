/* Service Worker del Formulario di Matematica — Cache 100% offline */
const CACHE_NAME = "formulario-matematica-v1";

const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./diagrammi.js",
  "./manifest.webmanifest",
  "./data/indice.js",
  "./vendor/katex/katex.min.css",
  "./vendor/katex/katex.min.js",
  "./vendor/katex/contrib/auto-render.min.js",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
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
  "./data/voci/aritmetica/divisibilita-base.js",
  "./data/voci/aritmetica/criteri-divisibilita-base.js",
  "./data/voci/aritmetica/criteri-divisibilita-primi.js",
  "./data/voci/aritmetica/mcd-mcm.js",
  "./data/voci/aritmetica/algoritmo-euclide.js",
  "./data/voci/aritmetica/numeri-coprimi.js",
  "./data/voci/aritmetica/numero-divisori.js",
  "./data/voci/aritmetica/somma-divisori.js",
  "./data/voci/aritmetica/formula-legendre.js",
  "./data/voci/aritmetica/zeri-finali-fattoriale.js",
  "./data/voci/aritmetica/notazione-posizionale.js",
  "./data/voci/aritmetica/cambio-base.js",
  "./data/voci/aritmetica/cifre-prodotto.js",
  "./data/voci/aritmetica/radice-quadrata-mano.js",
  "./data/voci/aritmetica/terne-pitagoriche-dispari.js",
  "./data/voci/aritmetica/congruenze-modulo.js",
  "./data/voci/aritmetica/operazioni-modulari.js",
  "./data/voci/aritmetica/numeri-grandi-potenze-mod.js",
  "./data/voci/aritmetica/resti-quadrati.js",
  "./data/voci/aritmetica/teorema-moduli-coprimi.js",
  "./data/voci/algebra/prodotti-notevoli-base.js",
  "./data/voci/algebra/somma-differenza-cubi.js",
  "./data/voci/algebra/identita-gauss.js",
  "./data/voci/algebra/identita-fibonacci.js",
  "./data/voci/algebra/completamento-quadrato-trick.js",
  "./data/voci/algebra/polinomio-monico.js",
  "./data/voci/algebra/principio-identita-polinomi.js",
  "./data/voci/algebra/somma-coefficienti-polinomio.js",
  "./data/voci/algebra/equazione-secondo-grado.js",
  "./data/voci/algebra/formule-viete-grado2.js",
  "./data/voci/algebra/formule-viete-generale.js",
  "./data/voci/algebra/equazioni-diofantee-quadrati.js",
  "./data/voci/algebra/scomposizione-frazione-intera.js",
  "./data/voci/algebra/sostituzione-variabile.js",
  "./data/voci/algebra/concetto-funzione.js",
  "./data/voci/algebra/composizione-funzioni.js",
  "./data/voci/algebra/numeri-complessi-base.js",
  "./data/voci/successioni/progressione-aritmetica.js",
  "./data/voci/successioni/progressione-geometrica.js",
  "./data/voci/successioni/successioni-ricorsive.js",
  "./data/voci/successioni/sommatoria-produttoria.js",
  "./data/voci/successioni/somma-naturali.js",
  "./data/voci/successioni/somma-quadrati.js",
  "./data/voci/successioni/somma-cubi.js",
  "./data/voci/successioni/somma-quarte-potenze.js",
  "./data/voci/successioni/somme-pari.js",
  "./data/voci/successioni/somme-dispari.js",
  "./data/voci/successioni/somma-non-da-uno.js",
  "./data/voci/successioni/metodi-dimostrativi.js",
  "./data/voci/successioni/assiomi-peano.js",
  "./data/voci/successioni/principio-induzione.js",
  "./data/voci/successioni/induzione-generalizzata.js",
  "./data/voci/successioni/limiti-convergenza.js",
  "./data/voci/geometria-piana/angoli-complementari-suppl.js",
  "./data/voci/geometria-piana/angoli-opposti-vertice.js",
  "./data/voci/geometria-piana/rette-parallele-trasversale.js",
  "./data/voci/geometria-piana/distanza-punto-retta.js",
  "./data/voci/geometria-piana/classificazione-triangoli.js",
  "./data/voci/geometria-piana/somma-angoli-triangolo.js",
  "./data/voci/geometria-piana/criteri-congruenza.js",
  "./data/voci/geometria-piana/altezze-mediane-assi-bisettrici.js",
  "./data/voci/geometria-piana/punti-notevoli.js",
  "./data/voci/geometria-piana/teorema-punti-medi.js",
  "./data/voci/geometria-piana/pitagora-euclide.js",
  "./data/voci/geometria-piana/triangolo-30-60-90.js",
  "./data/voci/geometria-piana/triangolo-45-45-90.js",
  "./data/voci/geometria-piana/triangolo-18-72-90.js",
  "./data/voci/geometria-piana/triangolo-equilatero.js",
  "./data/voci/geometria-piana/formula-erone.js",
  "./data/voci/geometria-piana/teorema-bisettrice.js",
  "./data/voci/geometria-piana/teorema-talete.js",
  "./data/voci/poligoni-cerchio/poligoni-concavi-convessi.js",
  "./data/voci/poligoni-cerchio/somma-angoli-poligono.js",
  "./data/voci/poligoni-cerchio/numero-diagonali.js",
  "./data/voci/poligoni-cerchio/triangolazione-punti-interni.js",
  "./data/voci/poligoni-cerchio/quadrilateri-aree.js",
  "./data/voci/poligoni-cerchio/apotema-poligoni-regolari.js",
  "./data/voci/poligoni-cerchio/pentagono-aureo.js",
  "./data/voci/poligoni-cerchio/area-esagono-apotema.js",
  "./data/voci/poligoni-cerchio/circonferenza-cerchio.js",
  "./data/voci/poligoni-cerchio/angolo-centro-circonferenza.js",
  "./data/voci/poligoni-cerchio/poligoni-inscritti-circoscritti.js",
  "./data/voci/poligoni-cerchio/area-poligoni-circoscritti.js",
  "./data/voci/poligoni-cerchio/raggio-circoscritto-inscritto.js",
  "./data/voci/poligoni-cerchio/raggio-inscritta-rettangolo.js",
  "./data/voci/poligoni-cerchio/teorema-corde.js",
  "./data/voci/poligoni-cerchio/teorema-tangente-secante.js",
  "./data/voci/poligoni-cerchio/teorema-secanti.js",
  "./data/voci/poligoni-cerchio/tre-circonferenze-tangenti.js",
  "./data/voci/poligoni-cerchio/equazione-circonferenza.js",
  "./data/voci/poligoni-cerchio/baricentro-geometrico.js",
  "./data/voci/poligoni-cerchio/centro-di-massa.js",
  "./data/voci/geometria-solida/relazione-eulero.js",
  "./data/voci/geometria-solida/parallelepipedo-prisma.js",
  "./data/voci/geometria-solida/piramide.js",
  "./data/voci/geometria-solida/tronco-piramide.js",
  "./data/voci/geometria-solida/cilindro.js",
  "./data/voci/geometria-solida/cono.js",
  "./data/voci/geometria-solida/tronco-cono.js",
  "./data/voci/geometria-solida/sfera.js",
  "./data/voci/trigonometria/seno-coseno-tangente.js",
  "./data/voci/trigonometria/identita-fondamentale-trig.js",
  "./data/voci/trigonometria/tabella-angoli-notevoli.js",
  "./data/voci/trigonometria/addizione-sottrazione-angoli.js",
  "./data/voci/trigonometria/teorema-seni.js",
  "./data/voci/trigonometria/teorema-coseno.js",
  "./data/voci/trigonometria/lunghezza-corda.js",
  "./data/voci/combinatoria-statistica/fattoriale-e-permutazioni.js",
  "./data/voci/combinatoria-statistica/disposizioni.js",
  "./data/voci/combinatoria-statistica/combinazioni.js",
  "./data/voci/combinatoria-statistica/tabella-scelta-combinatoria.js",
  "./data/voci/combinatoria-statistica/probabilita-classica.js",
  "./data/voci/combinatoria-statistica/eventi-esclusivi-compatibili.js",
  "./data/voci/combinatoria-statistica/probabilita-condizionata.js",
  "./data/voci/combinatoria-statistica/probabilita-con-combinazioni.js",
  "./data/voci/combinatoria-statistica/media-aritmetica-mediana-moda.js",
  "./data/voci/combinatoria-statistica/media-ponderata.js",
  "./data/voci/combinatoria-statistica/media-geometrica.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => {
          if (event.request.mode === "navigate") {
            return caches.match("./index.html");
          }
          return new Response("Contenuto non disponibile offline.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
        });
    })
  );
});