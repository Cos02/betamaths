window.FORMULARIO_VOCE({
  id: "somme-pari",
  categoria: "successioni",
  sottocategoria: "somme-notevoli",
  titolo: "Somme dei primi n numeri pari (lineari, quadrati, cubi)",
  sottotitolo: "Le tre formule rapide per 2 + ... + 2n, 2² + ... + (2n)² e 2³ + ... + (2n)³",
  paroleChiave: ["numeri pari", "somma pari", "quadrati pari", "cubi pari", "2+4+...+2n", "raccoglimento"],
  formule: [
    String.raw`2 + 4 + 6 + \dots + 2n = n(n + 1)`,
    String.raw`2^2 + 4^2 + 6^2 + \dots + (2n)^2 = \frac{2n(n + 1)(2n + 1)}{3}`,
    String.raw`2^3 + 4^3 + 6^3 + \dots + (2n)^3 = 2n^2(n + 1)^2`
  ],
  notaFormula: String.raw`<strong>Attenzione:</strong> in tutte e tre le formule $n$ indica <strong>quanti</strong> numeri pari stai sommando (non l'ultimo numero, che vale $2n$!).`,
  partenza: String.raw`<p>Non serve imparare queste tre formule a memoria come se fossero un incubo separato! Ogni numero pari ha un fattore $2$ dentro di sé ($2 = 2\cdot 1$, $4 = 2\cdot 2$, $6 = 2\cdot 3$, $\dots$, $2n = 2\cdot n$). Quindi puoi semplicemente <strong>raccogliere il fattore $2$</strong> (o $2^2$, o $2^3$) e riciclare le tre formule base già studiate!</p>`,
  spiegazione: String.raw`<p>Per usare correttamente una di queste formule:</p><ol><li>Guarda l'<strong>ultimo</strong> termine pari della somma e dividilo per $2$ per scoprire quanto vale $n$ (per esempio, se arrivi fino a $20$, hai $2n = 20 \implies n = 10$ termini!).</li><li>Inserisci quel valore di $n$ nella formula corrispondente alla potenza ($1$, $2$ oppure $3$).</li></ol>`,
  titoloDimostrazione: "Dimostrazione raccogliendo la potenza di 2",
  dimostrazione: [
    {
      titolo: "1) Somma dei primi n pari",
      testo: String.raw`Raccogliamo $2$ da ogni termine: $$2 + 4 + \dots + 2n = 2(1 + 2 + \dots + n) = 2 \cdot \frac{n(n+1)}{2} = n(n+1)$$`
    },
    {
      titolo: "2) Somma dei quadrati dei primi n pari",
      testo: String.raw`Poiché $(2k)^2 = 4k^2$, raccogliamo $4$: $$2^2 + 4^2 + \dots + (2n)^2 = 4(1^2 + 2^2 + \dots + n^2) = 4 \cdot \frac{n(n+1)(2n+1)}{6} = \frac{2n(n+1)(2n+1)}{3}$$ (Il $4$ e il $6$ si semplificano per $2$!)`
    },
    {
      titolo: "3) Somma dei cubi dei primi n pari",
      testo: String.raw`Poiché $(2k)^3 = 8k^3$, raccogliamo $8$: $$2^3 + 4^3 + \dots + (2n)^3 = 8(1^3 + 2^3 + \dots + n^3) = 8 \cdot \frac{n^2(n+1)^2}{4} = 2n^2(n+1)^2$$ (L'$8$ e il $4$ si semplificano dando $2$!)`
    }
  ],
  esempio: {
    testo: String.raw`Calcola le tre somme per i primi $3$ numeri pari ($2,\ 4,\ 6$).`,
    svolgimento: String.raw`<p>Qui ci sono $n = 3$ numeri pari (infatti l'ultimo è $2n = 6 \implies n = 3$):</p><ul><li><strong>Lineari:</strong> $3(3 + 1) = 12$. Controllo: $2 + 4 + 6 = 12$.</li><li><strong>Quadrati:</strong> $\frac{2 \cdot 3 \cdot 4 \cdot 7}{3} = 2 \cdot 4 \cdot 7 = 56$. Controllo: $4 + 16 + 36 = 56$.</li><li><strong>Cubi:</strong> $2 \cdot 3^2 \cdot (3 + 1)^2 = 2 \cdot 9 \cdot 16 = 288$. Controllo: $8 + 64 + 216 = 288$.</li></ul><p>Un extra veloce: $2 + 4 + \dots + 20$ ha $n = 10$ termini, quindi vale $10 \cdot 11 = 110$!</p>`
  },
  attenzione: String.raw`<p>La trappola numero uno è scambiare l'ultimo numero per $n$! Se il problema chiede $2 + 4 + 6 + \dots + 20$ e tu metti $n = 20$ dentro $n(n+1)$, ottieni $420$ (sbagliatissimo, quella è la somma fino a $40$!). Devi sempre dividere l'ultimo termine per $2$: $n = 10$, risultato $10 \cdot 11 = 110$.</p>`
});
