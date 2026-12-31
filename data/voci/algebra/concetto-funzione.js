window.FORMULARIO_VOCE({
  id: "concetto-funzione",
  categoria: "algebra",
  sottocategoria: "funzioni-complessi",
  titolo: "Cos'è una funzione (dominio, codominio, valore)",
  sottotitolo: "L'analogia della macchina che trasforma ogni ingresso in una sola uscita",
  paroleChiave: ["funzione", "dominio", "codominio", "immagine", "f(x)", "valutare funzione"],
  formula: String.raw`f : A \to B, \qquad x \mapsto y = f(x)`,
  notaFormula: String.raw`Si legge "$f$ è una funzione da $A$ (dominio) a $B$ (codominio), che a ogni elemento $x$ associa l'unico risultato $y = f(x)$".`,
  partenza: String.raw`<p>Pensa a una <strong>macchina del caffè o un distributore</strong>: tu inserisci un codice $x$ (l'ingresso), la macchina applica una regola precisa $f$ e ti restituisce <em>un solo</em> risultato $f(x)$ (l'uscita). In matematica una funzione è esattamente questo: una regola chiara che a ogni numero ammissibile $x$ assegna <strong>un unico</strong> numero di uscita $y = f(x)$.</p>`,
  spiegazione: String.raw`<p>Ecco il vocabolario essenziale spiegato senza parole difficili:</p><ul><li><strong>Dominio ($A$):</strong> l'insieme di tutti i numeri che puoi "infilare" nella macchina senza romperla (ad esempio, non puoi dividere per zero, e nei reali non puoi fare la radice quadrata di un numero negativo).</li><li><strong>Codominio ($B$):</strong> l'insieme "bersaglio" dove vanno a finire i risultati (spesso è tutto $\mathbb{R}$, l'insieme dei numeri reali).</li><li><strong>Immagine:</strong> i risultati che escono <em>davvero</em> dalla macchina. Per esempio per $f(x) = x^2$ il codominio può essere $\mathbb{R}$, ma l'immagine sono solo i numeri $\ge 0$ (perché nessun quadrato reale è negativo!).</li><li><strong>Calcolare $f(2)$:</strong> significa semplicemente prendere la formula di $f(x)$ e sostituire il numero $2$ <em>al posto di ogni $x$</em>.</li></ul>`,
  titoloDimostrazione: "La regola d'oro: ogni ingresso ha una sola uscita",
  dimostrazione: [
    {
      titolo: "Cosa è permesso e cosa no",
      testo: String.raw`Due ingressi <em>diversi</em> possono tranquillamente dare la stessa uscita (ad esempio, per $f(x) = x^2$ sia $x = 2$ sia $x = -2$ escono come $4$: è una funzione perfettamente valida!). Quello che è <strong>vietato</strong> è che lo stesso ingresso $x$ dia due uscite diverse: se schiacci il tasto "3" della macchinetta non può uscire un giorno caffè e un giorno aranciata!`
    },
    {
      titolo: "Attenzione alla scrittura f(x)",
      testo: String.raw`In matematica $f(x)$ <strong>non significa</strong> "$f$ moltiplicato per $x$". È solo un'etichetta che indica "il risultato della funzione $f$ quando l'ingresso è $x$".`
    }
  ],
  esempio: {
    testo: String.raw`Data la funzione $f(x) = 3x^3 - 2x^2$, calcola $f(2)$, $f(-1)$ e $f(0)$ (esempio dagli appunti, pp. 16–17).`,
    svolgimento: String.raw`<p>Sostituiamo ciascun valore al posto della $x$, usando sempre le parentesi attorno ai numeri negativi:</p><ul><li>$f(2) = 3\cdot(2)^3 - 2\cdot(2)^2 = 3\cdot 8 - 2\cdot 4 = 24 - 8 = 16$</li><li>$f(-1) = 3\cdot(-1)^3 - 2\cdot(-1)^2 = 3\cdot(-1) - 2\cdot 1 = -3 - 2 = -5$</li><li>$f(0) = 3\cdot 0^3 - 2\cdot 0^2 = 0$</li></ul><p>Nota il dominio: essendo un polinomio (nessuna divisione né radice), va bene qualunque $x \in \mathbb{R}$!</p>`
  },
  attenzione: String.raw`<p>Quando valuti una funzione in un numero negativo, mettilo <strong>sempre tra parentesi</strong>! Se devi calcolare $f(-2)$ per $f(x) = -x^2$, scrivi $-(-2)^2 = -4$, e non $--2^2$. Un altro classico errore è confondere $f(2x)$ con $2f(x)$: in $f(2x)$ sostituisci $2x$ al posto di $x$, mentre in $2f(x)$ raddoppi il risultato finale.</p>`
});
