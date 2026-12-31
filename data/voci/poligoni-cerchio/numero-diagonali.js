window.FORMULARIO_VOCE({
  id: "numero-diagonali",
  categoria: "poligoni-cerchio",
  sottocategoria: "poligoni",
  titolo: "Numero di diagonali di un poligono",
  sottotitolo: "Quanti segmenti interni uniscono vertici non consecutivi",
  paroleChiave: ["diagonali", "poligono", "vertici", "combinazioni", "doppio conteggio"],
  formula: String.raw`D = \frac{n(n-3)}{2}`,
  notaFormula: String.raw`Dove $n$ è il numero di lati (e di vertici) del poligono, con $n \ge 3$.`,
  diagramma: "diagonali-poligono",
  partenza: String.raw`<p>Una <strong>diagonale</strong> è un segmento che collega due vertici <em>non consecutivi</em> di un poligono (cioè due vertici che non sono già uniti da un lato). Quante diagonali in tutto si possono tracciare in un pentagono, in un esagono o in un poligono da $20$ lati senza mettersi a contarle a mano?</p>`,
  spiegazione: String.raw`<p>La formula $D = \frac{n(n-3)}{2}$ ti permette di calcolare subito il numero totale di diagonali conoscendo soltanto il numero di lati $n$.</p>
<ul>
  <li>Triangolo ($n=3$): $D = \frac{3\cdot 0}{2} = 0$ diagonali.</li>
  <li>Quadrilatero ($n=4$): $D = \frac{4\cdot 1}{2} = 2$ diagonali.</li>
  <li>Pentagono ($n=5$): $D = \frac{5\cdot 2}{2} = 5$ diagonali.</li>
  <li>Esagono ($n=6$): $D = \frac{6\cdot 3}{2} = 9$ diagonali.</li>
</ul>`,
  titoloDimostrazione: "Da dove viene la formula (e perché si divide per 2)",
  dimostrazione: [
    {
      titolo: "Passo 1: Diagonali che partono da un solo vertice",
      testo: String.raw`Mettiti su uno qualsiasi degli $n$ vertici. A quali altri vertici puoi collegarti per formare una diagonale? Devi escludere $3$ vertici: te stesso ($1$) e i due vertici immediatamente vicini ($2$, perché quelli formerebbero dei lati e non delle diagonali). Quindi da ogni vertice partono esattamente $n - 3$ diagonali.`
    },
    {
      titolo: "Passo 2: Ripeti per tutti gli n vertici",
      testo: String.raw`Poiché i vertici sono $n$ e da ciascuno ne partono $n - 3$, un primo conteggio dà $n \cdot (n - 3)$.`
    },
    {
      titolo: "Passo 3: Correggi il doppio conteggio dividendo per 2",
      testo: String.raw`Attenzione: la diagonale che va dal vertice $A$ al vertice $C$ è esattamente lo stesso segmento della diagonale che va da $C$ ad $A$! Il prodotto $n(n-3)$ conta ogni diagonale due volte (una per ciascuno dei suoi due estremi). Per ottenere il numero vero bisogna quindi dividere per $2$: $D = \frac{n(n-3)}{2}$.`
    }
  ],
  esempio: {
    testo: String.raw`Quante diagonali ha un decagono ($n = 10$)?`,
    svolgimento: String.raw`<p>Sostituiamo $n = 10$ nella formula:</p><p>$D = \frac{10\cdot (10-3)}{2} = \frac{10\cdot 7}{2} = \frac{70}{2} = 35$.</p><p>Un decagono ha quindi $35$ diagonali.</p>`
  },
  attenzione: String.raw`<p><strong>Correzione del quaderno (pag. 3):</strong> negli appunti è facile dimenticare il "/ 2" finale e scrivere $n(n-3)$. Controlla sempre su un quadrato ($n=4$): senza dividere otterresti $4 \cdot 1 = 4$ diagonali, ma un quadrato ne ha chiaramente solo $2$! Dividere per $2$ elimina il doppio conteggio di ogni segmento.</p>`
});
