window.FORMULARIO_VOCE({
  id: "somma-non-da-uno",
  categoria: "successioni",
  sottocategoria: "somme-notevoli",
  titolo: "Somme che non partono da 1 (trucco della differenza)",
  sottotitolo: "Calcolare ∑ da k = a fino a b sottraendo i termini mancanti da 1 a a − 1",
  paroleChiave: ["somma non da 1", "intervallo", "differenza somme", "a-1", "da 4 a 16", "sommatoria parziale"],
  formula: String.raw`\sum_{k=a}^{b} f(k) = \sum_{k=1}^{b} f(k) - \sum_{k=1}^{a-1} f(k) \qquad (1 < a \le b)`,
  notaFormula: String.raw`<strong>Attenzione al "meno 1":</strong> si toglie la somma fino ad <strong>$a - 1$</strong>, non fino ad $a$! Altrimenti cancelleresti anche il termine $f(a)$ che invece vuoi tenere.`,
  partenza: String.raw`<p>Tutte le belle formule che abbiamo visto ($n(n+1)/2$, somma dei quadrati, cubi, ecc.) pretendono che la somma parta esattamente da $1$. E se un esercizio ti chiede $4 + 5 + 6 + \dots + 16$ oppure $5^2 + 6^2 + \dots + 10^2$? Nessun problema: <strong>fai finta che parta da $1$ e poi tagli via la coda iniziale che non ti serve!</strong></p>`,
  spiegazione: String.raw`<p>Immagina un righello lungo $16$ cm di cui vuoi misurare solo il pezzo che va dal numero $4$ al numero $16$ (inclusi entrambi). Calcoli tutta la lunghezza da $1$ a $16$, e poi togli il pezzo di troppo che va da $1$ a $3$. Funziona allo stesso identico modo per qualsiasi somma: naturali, quadrati, cubi, pari, dispari, quarte potenze!</p>`,
  titoloDimostrazione: "Verifica scrivendo esplicitamente tutti i termini",
  dimostrazione: [
    {
      titolo: "Passo 1: scriviamo la somma intera fino a b",
      testo: String.raw`$$\sum_{k=1}^{b} f(k) = \underbrace{f(1) + f(2) + \dots + f(a-1)}_{\text{pezzo da togliere}} + \underbrace{f(a) + \dots + f(b)}_{\text{pezzo che vogliamo}}$$`
    },
    {
      titolo: "Passo 2: sottraiamo il pezzo da 1 ad (a − 1)",
      testo: String.raw`Sottraendo $\sum_{k=1}^{a-1} f(k)$ da entrambi i lati, la prima parte sparisce e rimane esattamente $\sum_{k=a}^{b} f(k)$!`
    }
  ],
  esempio: {
    testo: String.raw`1) Calcola $4 + 5 + 6 + \dots + 16$ (esempio dagli appunti, p. 36).<br>2) Calcola $5^2 + 6^2 + \dots + 10^2$.`,
    svolgimento: String.raw`<p><strong>1) Numeri naturali da $a = 4$ a $b = 16$:</strong> togliamo i termini da $1$ a $a - 1 = 3$: $$4 + 5 + \dots + 16 = \sum_{k=1}^{16} k - \sum_{k=1}^{3} k = \frac{16 \cdot 17}{2} - \frac{3 \cdot 4}{2} = 136 - 6 = 130$$ Verifica con la progressione aritmetica: ci sono $16 - 4 + 1 = 13$ termini e la media tra primo e ultimo è $\frac{4+16}{2} = 10$, quindi $13 \cdot 10 = 130$!</p><p><strong>2) Quadrati da $a = 5$ a $b = 10$:</strong> togliamo i quadrati da $1$ a $a - 1 = 4$: $$\sum_{k=1}^{10} k^2 - \sum_{k=1}^{4} k^2 = \frac{10 \cdot 11 \cdot 21}{6} - \frac{4 \cdot 5 \cdot 9}{6} = 385 - 30 = 355$$ Controllo a mano: $25 + 36 + 49 + 64 + 81 + 100 = 355$. Perfetto!</p>`
  },
  attenzione: String.raw`<p>Quasi tutti, la prima volta, fanno l'errore di calcolare $S(16) - S(4)$ invece di $S(16) - S(3)$! Chiediti sempre: "qual è l'ultimo numero che <em>non</em> voglio nella mia somma?". Per $4 + 5 + \dots + 16$, l'ultimo escluso è il $3$, non il $4$. Per i numeri <strong>dispari</strong> o <strong>pari</strong> funziona uguale, ricordandoti però di contare quanti sono fino a $b$ e quanti sono quelli esclusi prima di $a$!</p>`
});
