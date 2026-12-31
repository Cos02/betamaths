/* Indice modulare del Formulario di Matematica.
 * Per aggiungere una nuova voce:
 *  1) Crea un nuovo file .js dentro data/voci/<categoria>/<id>.js
 *  2) Aggiungi il percorso del file nella lista fileVoci qui sotto.
 * Per modificare una formula esistente: modifica SOLO il suo file .js!
 */

window.FORMULARIO_INDICE = {
  categorie: [
    {
      id: "aritmetica",
      titolo: "Aritmetica e Numeri",
      icona: "🔢",
      colore: "#38bdf8",
      descrizione: "Divisibilità, criteri, divisori, fattoriali, cambi di base e aritmetica modulare.",
      sottocategorie: [
        {
          id: "divisibilita",
          titolo: "Divisibilità e Criteri",
          descrizione: "Multipli, criteri rapidi da 2 a 25, MCD, mcm, algoritmo di Euclide e numeri coprimi."
        },
        {
          id: "divisori-fattoriali",
          titolo: "Divisori e Fattoriali",
          descrizione: "Contare e sommare i divisori, formula di Legendre e zeri finali di n!."
        },
        {
          id: "basi-trucchi",
          titolo: "Basi e Trucchi di Calcolo",
          descrizione: "Sistema decimale, binario, cifre di un prodotto, radice a mano e terne pitagoriche."
        },
        {
          id: "aritmetica-modulare",
          titolo: "Aritmetica Modulare",
          descrizione: "Congruenze, operazioni con i resti, potenze enormi e moduli coprimi."
        }
      ]
    },
    {
      id: "algebra",
      titolo: "Algebra, Polinomi e Funzioni",
      icona: "𝑥",
      colore: "#a78bfa",
      descrizione: "Prodotti notevoli, identità famose, equazioni, Viète, funzioni e numeri complessi.",
      sottocategorie: [
        {
          id: "identita-prodotti",
          titolo: "Prodotti Notevoli e Identità",
          descrizione: "Quadrati, cubi, identità di Gauss, Fibonacci e completamento dei quadrati."
        },
        {
          id: "polinomi-equazioni",
          titolo: "Polinomi ed Equazioni",
          descrizione: "Monici, identità dei polinomi, 2° grado, Viète, diofantee e scomposizioni."
        },
        {
          id: "funzioni-complessi",
          titolo: "Funzioni e Numeri Complessi",
          descrizione: "Cos'è una funzione, composizione f(g(x)) e introduzione all'unità immaginaria i."
        }
      ]
    },
    {
      id: "successioni",
      titolo: "Successioni, Somme e Induzione",
      icona: "∞",
      colore: "#34d399",
      descrizione: "Progressioni aritmetiche e geometriche, somme notevoli, Peano, induzione e limiti.",
      sottocategorie: [
        {
          id: "progressioni",
          titolo: "Progressioni e Simboli",
          descrizione: "Progressione aritmetica, geometrica, ricorsioni, sommatoria Σ e produttoria Π."
        },
        {
          id: "somme-notevoli",
          titolo: "Somme Notevoli",
          descrizione: "Naturali, quadrati, cubi, quarte potenze, pari, dispari e trucco della differenza."
        },
        {
          id: "logica-limiti",
          titolo: "Dimostrazioni, Induzione e Limiti",
          descrizione: "Metodi dimostrativi, assiomi di Peano, induzione (base e generalizzata) e limiti."
        }
      ]
    },
    {
      id: "geometria-piana",
      titolo: "Angoli e Triangoli",
      icona: "△",
      colore: "#fbbf24",
      descrizione: "Basi di geometria euclidea, rette parallele, punti notevoli, Pitagora, Euclide e triangoli speciali.",
      sottocategorie: [
        {
          id: "angoli-rette",
          titolo: "Angoli e Rette Parallele",
          descrizione: "Complementari, supplementari, opposti al vertice, parallele con trasversale e distanze."
        },
        {
          id: "triangoli-fondamenti",
          titolo: "Fondamenti dei Triangoli",
          descrizione: "Classificazione, somma angoli, congruenza, segmenti e punti notevoli, punti medi."
        },
        {
          id: "triangoli-notevoli",
          titolo: "Teoremi e Triangoli Notevoli",
          descrizione: "Pitagora, Euclide, 30-60-90, 45-45-90, 18-72-90, equilatero, Erone, bisettrice e Talete."
        }
      ]
    },
    {
      id: "poligoni-cerchio",
      titolo: "Poligoni, Cerchio e Analitica",
      icona: "◯",
      colore: "#f472b6",
      descrizione: "Poligoni regolari, pentagono aureo, corde, secanti, tangenti ed equazione della circonferenza.",
      sottocategorie: [
        {
          id: "poligoni",
          titolo: "Poligoni e Quadrilateri",
          descrizione: "Concavi/convessi, angoli, diagonali, triangolazione, aree, apotema, pentagono ed esagono."
        },
        {
          id: "circonferenza-teoremi",
          titolo: "Circonferenza e Teoremi",
          descrizione: "Lunghezza, area, angoli al centro, ciclici, raggi inscritti/circoscritti, corde e secanti."
        },
        {
          id: "analitica-base",
          titolo: "Piano Cartesiano",
          descrizione: "Equazione della circonferenza, punti interni, baricentro geometrico e centro di massa."
        }
      ]
    },
    {
      id: "geometria-solida",
      titolo: "Geometria Solida",
      icona: "⬡",
      colore: "#fb923c",
      descrizione: "Relazione di Eulero e formule di superfici e volumi per prismi, piramidi, coni, cilindri e sfere.",
      sottocategorie: [
        {
          id: "solidi-eulero",
          titolo: "Poliedri, Solidi e Tronchi",
          descrizione: "Eulero, prisma, parallelepipedo, piramide, tronco di piramide, cilindro, cono, tronco e sfera."
        }
      ]
    },
    {
      id: "trigonometria",
      titolo: "Trigonometria",
      icona: "∿",
      colore: "#2dd4bf",
      descrizione: "Seno, coseno, tangente, angoli notevoli, addizione/sottrazione, teorema dei seni e Carnot.",
      sottocategorie: [
        {
          id: "funzioni-identita-trig",
          titolo: "Funzioni e Identità",
          descrizione: "Definizioni su cerchio e triangolo, identità fondamentale, tabella 0°–180° e addizione."
        },
        {
          id: "teoremi-triangoli-trig",
          titolo: "Teoremi sui Triangoli",
          descrizione: "Teorema dei seni, teorema del coseno (Carnot) e lunghezza di una corda."
        }
      ]
    },
    {
      id: "combinatoria-statistica",
      titolo: "Combinatoria, Probabilità e Statistica",
      icona: "🎲",
      colore: "#fb7185",
      descrizione: "Permutazioni, disposizioni, combinazioni, probabilità classica e condizionata, medie.",
      sottocategorie: [
        {
          id: "calcolo-combinatorio",
          titolo: "Calcolo Combinatorio",
          descrizione: "Fattoriale, permutazioni, disposizioni, combinazioni e guida rapida per scegliere."
        },
        {
          id: "probabilita",
          titolo: "Probabilità",
          descrizione: "Casi favorevoli/possibili, eventi esclusivi e compatibili, condizionata e combinatoria."
        },
        {
          id: "statistica",
          titolo: "Medie e Statistica",
          descrizione: "Media aritmetica, mediana, moda, media ponderata e media geometrica."
        }
      ]
    }
  ],

  fileVoci: [
    // 1. Aritmetica e Numeri (20)
    "data/voci/aritmetica/divisibilita-base.js",
    "data/voci/aritmetica/criteri-divisibilita-base.js",
    "data/voci/aritmetica/criteri-divisibilita-primi.js",
    "data/voci/aritmetica/mcd-mcm.js",
    "data/voci/aritmetica/algoritmo-euclide.js",
    "data/voci/aritmetica/numeri-coprimi.js",
    "data/voci/aritmetica/numero-divisori.js",
    "data/voci/aritmetica/somma-divisori.js",
    "data/voci/aritmetica/formula-legendre.js",
    "data/voci/aritmetica/zeri-finali-fattoriale.js",
    "data/voci/aritmetica/notazione-posizionale.js",
    "data/voci/aritmetica/cambio-base.js",
    "data/voci/aritmetica/cifre-prodotto.js",
    "data/voci/aritmetica/radice-quadrata-mano.js",
    "data/voci/aritmetica/terne-pitagoriche-dispari.js",
    "data/voci/aritmetica/congruenze-modulo.js",
    "data/voci/aritmetica/operazioni-modulari.js",
    "data/voci/aritmetica/numeri-grandi-potenze-mod.js",
    "data/voci/aritmetica/resti-quadrati.js",
    "data/voci/aritmetica/teorema-moduli-coprimi.js",

    // 2. Algebra, Polinomi e Funzioni (17)
    "data/voci/algebra/prodotti-notevoli-base.js",
    "data/voci/algebra/somma-differenza-cubi.js",
    "data/voci/algebra/identita-gauss.js",
    "data/voci/algebra/identita-fibonacci.js",
    "data/voci/algebra/completamento-quadrato-trick.js",
    "data/voci/algebra/polinomio-monico.js",
    "data/voci/algebra/principio-identita-polinomi.js",
    "data/voci/algebra/somma-coefficienti-polinomio.js",
    "data/voci/algebra/equazione-secondo-grado.js",
    "data/voci/algebra/formule-viete-grado2.js",
    "data/voci/algebra/formule-viete-generale.js",
    "data/voci/algebra/equazioni-diofantee-quadrati.js",
    "data/voci/algebra/scomposizione-frazione-intera.js",
    "data/voci/algebra/sostituzione-variabile.js",
    "data/voci/algebra/concetto-funzione.js",
    "data/voci/algebra/composizione-funzioni.js",
    "data/voci/algebra/numeri-complessi-base.js",

    // 3. Successioni, Somme e Induzione (16)
    "data/voci/successioni/progressione-aritmetica.js",
    "data/voci/successioni/progressione-geometrica.js",
    "data/voci/successioni/successioni-ricorsive.js",
    "data/voci/successioni/sommatoria-produttoria.js",
    "data/voci/successioni/somma-naturali.js",
    "data/voci/successioni/somma-quadrati.js",
    "data/voci/successioni/somma-cubi.js",
    "data/voci/successioni/somma-quarte-potenze.js",
    "data/voci/successioni/somme-pari.js",
    "data/voci/successioni/somme-dispari.js",
    "data/voci/successioni/somma-non-da-uno.js",
    "data/voci/successioni/metodi-dimostrativi.js",
    "data/voci/successioni/assiomi-peano.js",
    "data/voci/successioni/principio-induzione.js",
    "data/voci/successioni/induzione-generalizzata.js",
    "data/voci/successioni/limiti-convergenza.js",

    // 4. Angoli e Triangoli (18)
    "data/voci/geometria-piana/angoli-complementari-suppl.js",
    "data/voci/geometria-piana/angoli-opposti-vertice.js",
    "data/voci/geometria-piana/rette-parallele-trasversale.js",
    "data/voci/geometria-piana/distanza-punto-retta.js",
    "data/voci/geometria-piana/classificazione-triangoli.js",
    "data/voci/geometria-piana/somma-angoli-triangolo.js",
    "data/voci/geometria-piana/criteri-congruenza.js",
    "data/voci/geometria-piana/altezze-mediane-assi-bisettrici.js",
    "data/voci/geometria-piana/punti-notevoli.js",
    "data/voci/geometria-piana/teorema-punti-medi.js",
    "data/voci/geometria-piana/pitagora-euclide.js",
    "data/voci/geometria-piana/triangolo-30-60-90.js",
    "data/voci/geometria-piana/triangolo-45-45-90.js",
    "data/voci/geometria-piana/triangolo-18-72-90.js",
    "data/voci/geometria-piana/triangolo-equilatero.js",
    "data/voci/geometria-piana/formula-erone.js",
    "data/voci/geometria-piana/teorema-bisettrice.js",
    "data/voci/geometria-piana/teorema-talete.js",

    // 5. Poligoni, Cerchio e Analitica (21)
    "data/voci/poligoni-cerchio/poligoni-concavi-convessi.js",
    "data/voci/poligoni-cerchio/somma-angoli-poligono.js",
    "data/voci/poligoni-cerchio/numero-diagonali.js",
    "data/voci/poligoni-cerchio/triangolazione-punti-interni.js",
    "data/voci/poligoni-cerchio/quadrilateri-aree.js",
    "data/voci/poligoni-cerchio/apotema-poligoni-regolari.js",
    "data/voci/poligoni-cerchio/pentagono-aureo.js",
    "data/voci/poligoni-cerchio/area-esagono-apotema.js",
    "data/voci/poligoni-cerchio/circonferenza-cerchio.js",
    "data/voci/poligoni-cerchio/angolo-centro-circonferenza.js",
    "data/voci/poligoni-cerchio/poligoni-inscritti-circoscritti.js",
    "data/voci/poligoni-cerchio/area-poligoni-circoscritti.js",
    "data/voci/poligoni-cerchio/raggio-circoscritto-inscritto.js",
    "data/voci/poligoni-cerchio/raggio-inscritta-rettangolo.js",
    "data/voci/poligoni-cerchio/teorema-corde.js",
    "data/voci/poligoni-cerchio/teorema-tangente-secante.js",
    "data/voci/poligoni-cerchio/teorema-secanti.js",
    "data/voci/poligoni-cerchio/tre-circonferenze-tangenti.js",
    "data/voci/poligoni-cerchio/equazione-circonferenza.js",
    "data/voci/poligoni-cerchio/baricentro-geometrico.js",
    "data/voci/poligoni-cerchio/centro-di-massa.js",

    // 6. Geometria Solida (8)
    "data/voci/geometria-solida/relazione-eulero.js",
    "data/voci/geometria-solida/parallelepipedo-prisma.js",
    "data/voci/geometria-solida/piramide.js",
    "data/voci/geometria-solida/tronco-piramide.js",
    "data/voci/geometria-solida/cilindro.js",
    "data/voci/geometria-solida/cono.js",
    "data/voci/geometria-solida/tronco-cono.js",
    "data/voci/geometria-solida/sfera.js",

    // 7. Trigonometria (7)
    "data/voci/trigonometria/seno-coseno-tangente.js",
    "data/voci/trigonometria/identita-fondamentale-trig.js",
    "data/voci/trigonometria/tabella-angoli-notevoli.js",
    "data/voci/trigonometria/addizione-sottrazione-angoli.js",
    "data/voci/trigonometria/teorema-seni.js",
    "data/voci/trigonometria/teorema-coseno.js",
    "data/voci/trigonometria/lunghezza-corda.js",

    // 8. Combinatoria, Probabilità e Statistica (11)
    "data/voci/combinatoria-statistica/fattoriale-e-permutazioni.js",
    "data/voci/combinatoria-statistica/disposizioni.js",
    "data/voci/combinatoria-statistica/combinazioni.js",
    "data/voci/combinatoria-statistica/tabella-scelta-combinatoria.js",
    "data/voci/combinatoria-statistica/probabilita-classica.js",
    "data/voci/combinatoria-statistica/eventi-esclusivi-compatibili.js",
    "data/voci/combinatoria-statistica/probabilita-condizionata.js",
    "data/voci/combinatoria-statistica/probabilita-con-combinazioni.js",
    "data/voci/combinatoria-statistica/media-aritmetica-mediana-moda.js",
    "data/voci/combinatoria-statistica/media-ponderata.js",
    "data/voci/combinatoria-statistica/media-geometrica.js"
  ]
};
