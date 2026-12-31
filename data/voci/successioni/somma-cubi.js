window.FORMULARIO_VOCE({
  id: "somma-cubi",
  categoria: "successioni",
  sottocategoria: "somme-notevoli",
  titolo: "Somma dei primi n cubi",
  sottotitolo: "La sorprendente identità di Nicomaco: la somma dei cubi è il quadrato della somma!",
  paroleChiave: ["somma cubi", "cubi perfetti", "1^3+2^3+...+n^3", "nicomaco", "quadrato della somma"],
  formula: String.raw`1^3 + 2^3 + 3^3 + \dots + n^3 = \sum_{k=1}^{n} k^3 = \left[\frac{n(n + 1)}{2}\right]^2 = \frac{n^2(n + 1)^2}{4}`,
  notaFormula: String.raw`Si può anche scrivere in modo poetico come $1^3 + 2^3 + \dots + n^3 = (1 + 2 + \dots + n)^2$!`,
  partenza: String.raw`<p>Prova a fare qualche somma di cubi a mano:<ul><li>$1^3 = 1 = 1^2$</li><li>$1^3 + 2^3 = 1 + 8 = 9 = 3^2 = (1+2)^2$</li><li>$1^3 + 2^3 + 3^3 = 1 + 8 + 27 = 36 = 6^2 = (1+2+3)^2$</li><li>$1^3 + 2^3 + 3^3 + 4^3 = 1 + 8 + 27 + 64 = 100 = 10^2 = (1+2+3+4)^2$</li></ul>Non è uno scherzo: la somma dei primi $n$ cubi è <strong>sempre</strong> esattamente il quadrato della somma dei primi $n$ numeri naturali!</p>`,
  spiegazione: String.raw`<p>È la formula più facile da ricordare di tutte le somme notevoli: calcoli la somma di Gauss $\frac{n(n+1)}{2}$ e poi la elevi semplicemente al quadrato! Così, per trovare $1^3 + \dots + 10^3$, ti basta ricordare che $1 + \dots + 10 = 55$ e fare $55^2 = 3025$.</p>`,
  titoloDimostrazione: "Dimostrazione per induzione matematica",
  dimostrazione: [
    {
      titolo: "Passo 1: caso base (n = 1)",
      testo: String.raw`A sinistra abbiamo $1^3 = 1$; a destra abbiamo $\left[\frac{1 \cdot (1+1)}{2}\right]^2 = 1^2 = 1$. Coincidono!`
    },
    {
      titolo: "Passo 2: ipotesi induttiva",
      testo: String.raw`Supponiamo che la formula sia vera per un certo numero $n$: $$1^3 + 2^3 + \dots + n^3 = \frac{n^2(n+1)^2}{4}$$ Vogliamo dimostrare che aggiungendo il cubo successivo $(n+1)^3$ otteniamo esattamente la stessa formula con $(n+1)$ al posto di $n$, cioè $\frac{(n+1)^2(n+2)^2}{4}$.`
    },
    {
      titolo: "Passo 3: aggiungiamo (n+1)³ e raccogliamo",
      testo: String.raw`$$\frac{n^2(n+1)^2}{4} + (n+1)^3 = \frac{n^2(n+1)^2 + 4(n+1)^3}{4}$$ Raccogliamo il fattore comune $(n+1)^2$ al numeratore: $$= \frac{(n+1)^2\big[n^2 + 4(n+1)\big]}{4} = \frac{(n+1)^2(n^2 + 4n + 4)}{4}$$`
    },
    {
      titolo: "Passo 4: riconosciamo il quadrato di binomio",
      testo: String.raw`Ma $n^2 + 4n + 4 = (n+2)^2$! Quindi il risultato è: $$\frac{(n+1)^2(n+2)^2}{4} = \left[\frac{(n+1)(n+2)}{2}\right]^2$$ Proprio la formula per $n+1$! Per il principio di induzione vale per tutti gli $n \ge 1$.`
    }
  ],
  esempio: {
    testo: String.raw`Calcola $1^3 + 2^3 + 3^3 + 4^3 + 5^3$.`,
    svolgimento: String.raw`<p>Calcoliamo prima la somma dei numeri da $1$ a $5$: $$\frac{5 \cdot 6}{2} = 15$$ Ora la eleviamo al quadrato: $$1^3 + 2^3 + 3^3 + 4^3 + 5^3 = 15^2 = 225$$ Verifica diretta: $1 + 8 + 27 + 64 + 125 = 100 + 125 = 225$. Perfetto!</p>`
  },
  attenzione: String.raw`<p>Attento: questa meraviglia vale <strong>solo</strong> per i cubi, non per i quadrati né per le quarte potenze! Ad esempio $1^2 + 2^2 = 5$, che non è uguale a $(1+2)^2 = 9$. Non dimenticare inoltre di elevare al quadrato anche il denominatore $2$ (che diventa $4$) se usi la forma sviluppata $\frac{n^2(n+1)^2}{4}$.</p>`
});
