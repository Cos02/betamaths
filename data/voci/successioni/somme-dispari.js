window.FORMULARIO_VOCE({
  id: "somme-dispari",
  categoria: "successioni",
  sottocategoria: "somme-notevoli",
  titolo: "Somme dei primi n numeri dispari (lineari, quadrati, cubi)",
  sottotitolo: "Le tre formule rapide per 1 + ... + (2n−1), quadrati e cubi dei dispari",
  paroleChiave: ["numeri dispari", "somma dispari", "quadrati dispari", "cubi dispari", "n^2", "1+3+5"],
  formule: [
    String.raw`1 + 3 + 5 + \dots + (2n - 1) = n^2`,
    String.raw`1^2 + 3^2 + 5^2 + \dots + (2n - 1)^2 = \frac{n(4n^2 - 1)}{3}`,
    String.raw`1^3 + 3^3 + 5^3 + \dots + (2n - 1)^3 = n^2(2n^2 - 1)`
  ],
  notaFormula: String.raw`<strong>Attenzione:</strong> $n$ è il <strong>numero di termini dispari</strong> che stai sommando (ricavi $n$ risolvendo $2n - 1 = \text{ultimo termine}$, cioè $n = \frac{\text{ultimo} + 1}{2}$!).`,
  partenza: String.raw`<p>Guarda cosa succede quando sommi i numeri dispari partendo da $1$:<ul><li>$1 = 1 = 1^2$</li><li>$1 + 3 = 4 = 2^2$</li><li>$1 + 3 + 5 = 9 = 3^2$</li><li>$1 + 3 + 5 + 7 = 16 = 4^2$</li></ul>Esce sempre un quadrato perfetto! Con una scacchiera si vede subito: aggiungi ogni volta una "L" rovesciata (di $3$, $5$, $7$ quadretti) e il quadrato cresce da $1\times 1$ a $2\times 2$, a $3\times 3$, a $4\times 4$! E lo stesso trucco vale anche per ricavare le somme di quadrati e cubi dei dispari.</p>`,
  spiegazione: String.raw`<p>Per ottenere tutte e tre le formule senza doverle inventare da zero si usa un'idea geniale: <strong>prende la somma di TUTTI i numeri fino a $2n$ e toglie la somma dei soli PARI fino a $2n$</strong>. Quel che resta sono esattamente i primi $n$ numeri dispari!</p><p>E ricorda la forma gemella della seconda formula: $4n^2 - 1 = (2n-1)(2n+1)$, quindi $\frac{n(2n-1)(2n+1)}{3}$ è identica a $\frac{n(4n^2-1)}{3}$.</p>`,
  titoloDimostrazione: "Dimostrazione per differenza (totale fino a 2n meno pari fino a 2n)",
  dimostrazione: [
    {
      titolo: "1) Somma dei primi n dispari",
      testo: String.raw`$$\big(1+2+\dots+2n\big) - \big(2+4+\dots+2n\big) = \frac{2n(2n+1)}{2} - n(n+1)$$ $$= n(2n+1) - n(n+1) = n(2n + 1 - n - 1) = n^2$$`
    },
    {
      titolo: "2) Somma dei quadrati dei primi n dispari",
      testo: String.raw`$$\sum_{k=1}^{2n} k^2 - \sum_{k=1}^{n} (2k)^2 = \frac{2n(2n+1)(4n+1)}{6} - \frac{2n(n+1)(2n+1)}{3}$$ Raccogliamo $\frac{n(2n+1)}{3}$: $$= \frac{n(2n+1)}{3}\big[(4n+1) - 2(n+1)\big] = \frac{n(2n+1)(2n-1)}{3} = \frac{n(4n^2 - 1)}{3}$$`
    },
    {
      titolo: "3) Somma dei cubi dei primi n dispari",
      testo: String.raw`$$\sum_{k=1}^{2n} k^3 - \sum_{k=1}^{n} (2k)^3 = \frac{(2n)^2(2n+1)^2}{4} - 2n^2(n+1)^2$$ Semplificando il $4$ con $(2n)^2 = 4n^2$ e raccogliendo $n^2$: $$= n^2\big[(2n+1)^2 - 2(n+1)^2\big] = n^2\big[(4n^2+4n+1) - (2n^2+4n+2)\big] = n^2(2n^2 - 1)$$`
    }
  ],
  esempio: {
    testo: String.raw`Calcola le tre somme per i primi $3$ numeri dispari ($1,\ 3,\ 5$) e poi trova $1 + 3 + 5 + \dots + 19$.`,
    svolgimento: String.raw`<p><strong>Per $1,\ 3,\ 5$:</strong> abbiamo $n = 3$ termini (infatti $\frac{5+1}{2} = 3$):</p><ul><li><strong>Lineari:</strong> $3^2 = 9$. Controllo: $1 + 3 + 5 = 9$.</li><li><strong>Quadrati:</strong> $\frac{3(4\cdot 9 - 1)}{3} = 35$. Controllo: $1 + 9 + 25 = 35$.</li><li><strong>Cubi:</strong> $3^2(2\cdot 9 - 1) = 9 \cdot 17 = 153$. Controllo: $1 + 27 + 125 = 153$.</li></ul><p><strong>Per $1 + 3 + \dots + 19$:</strong> troviamo quanti termini ci sono: $2n - 1 = 19 \implies 2n = 20 \implies n = 10$. La somma vale subito $10^2 = 100$!</p>`
  },
  attenzione: String.raw`<p>Di nuovo, l'errore più diffuso è infilare l'ultimo numero (es. $19$) direttamente al posto di $n$! Se la somma finisce a $19$, non ci sono $19$ dispari: ce ne sono $\frac{19+1}{2} = 10$! Controlla sempre con la formula $n = \frac{\text{ultimo} + 1}{2}$.</p>`
});
