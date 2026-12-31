window.FORMULARIO_VOCE({
  id: "cifre-prodotto",
  categoria: "aritmetica",
  sottocategoria: "basi-trucchi",
  titolo: "Numero di cifre di un prodotto",
  sottotitolo: "Sapere subito quante cifre avrà A · B senza fare la moltiplicazione",
  paroleChiave: ["cifre prodotto", "quante cifre", "m+n", "m+n-1", "ordine grandezza", "stima"],
  formula: String.raw`A \text{ di } m \text{ cifre},\; B \text{ di } n \text{ cifre} \implies A \cdot B \text{ ha } (m + n - 1) \text{ oppure } (m + n) \text{ cifre}`,
  notaFormula: String.raw`Vale per interi positivi $A$ e $B$ scritti in base $10$ (senza zeri iniziali).`,
  partenza: String.raw`<p>Moltiplichi un numero di $2$ cifre per un numero di $5$ cifre: quanto viene grande il risultato? Senza fare neanche un conto puoi rispondere subito: avrà <strong>$6$ oppure $7$ cifre</strong>! Questa regola è comodissima per stimare risultati al volo e per accorgerti subito se hai sbagliato un calcolo o perso uno zero per strada.</p>`,
  spiegazione: String.raw`<p>La regola dice che quando moltiplichi un numero da $m$ cifre per un numero da $n$ cifre ci sono solo <strong>due possibilità</strong>:</p>
<ul>
  <li><strong>$m + n - 1$ cifre</strong> (il caso più "corto"), per esempio $100 \cdot 10 = 1000$ ($3$ cifre $\times$ $2$ cifre = $4$ cifre), oppure $213 \cdot 23 = 4899$ ($4$ cifre).</li>
  <li><strong>$m + n$ cifre</strong> (il caso più "lungo"), per esempio $999 \cdot 99 = 98\,901$ ($3$ cifre $\times$ $2$ cifre = $5$ cifre), oppure $48 \cdot 36 = 1728$ ($2$ cifre $\times$ $2$ cifre = $4$ cifre).</li>
</ul>
<p>Non può mai venire più corto di $m + n - 1$ cifre e non può mai venire più lungo di $m + n$ cifre!</p>`,
  titoloDimostrazione: "Dimostrazione usando le potenze di 10",
  dimostrazione: [
    {
      titolo: "Intrappola A e B tra due potenze di 10",
      testo: String.raw`Un intero positivo $A$ ha esattamente $m$ cifre se e solo se parte almeno da $10^{m-1}$ (un $1$ seguito da $m-1$ zeri) e resta strettamente sotto $10^m$: $$10^{m-1} \le A < 10^m.$$ Per esempio, per $m = 3$: $100 \le A < 1000$. Allo stesso modo, se $B$ ha $n$ cifre: $$10^{n-1} \le B < 10^n.$$`
    },
    {
      titolo: "Moltiplica tra loro i limiti inferiori e quelli superiori",
      testo: String.raw`Poiché tutti i numeri sono positivi, possiamo moltiplicare le disuguaglianze membro a membro (e sommare gli esponenti delle potenze di $10$): $$10^{m-1} \cdot 10^{n-1} \le A \cdot B < 10^m \cdot 10^n \implies 10^{m+n-2} \le A \cdot B < 10^{m+n}.$$`
    },
    {
      titolo: "Conta le cifre in base all'intervallo",
      testo: String.raw`Guarda i due estremi: <ul>
  <li>Il numero $10^{m+n-2}$ è il più piccolo numero con <strong>$m + n - 1$ cifre</strong>.</li>
  <li>Il numero $10^{m+n}$ è il più piccolo numero con $m + n + 1$ cifre; siccome $A \cdot B$ è strettamente più piccolo, al massimo può arrivare a $10^{m+n} - 1$, che è il più grande numero con <strong>$m + n$ cifre</strong>.</li>
</ul>
Quindi il prodotto $A \cdot B$ ha obbligatoriamente $m + n - 1$ oppure $m + n$ cifre!`
    }
  ],
  esempio: {
    testo: String.raw`Quante cifre hanno $213 \cdot 23$, $999 \cdot 99$, $48 \cdot 36$ e $12 \cdot 15$ (esempi del quaderno e di confronto)?`,
    svolgimento: String.raw`<ul>
  <li><strong>$213 \cdot 23$:</strong> $m=3, n=2 \implies 4$ o $5$ cifre. Risultato: $4899$ → <strong>$4$ cifre</strong> ($m+n-1$).</li>
  <li><strong>$999 \cdot 99$:</strong> $m=3, n=2 \implies 4$ o $5$ cifre. Risultato: $98\,901$ → <strong>$5$ cifre</strong> ($m+n$).</li>
  <li><strong>$48 \cdot 36$:</strong> $m=2, n=2 \implies 3$ o $4$ cifre. Risultato: $1728$ → <strong>$4$ cifre</strong> ($m+n$).</li>
  <li><strong>$12 \cdot 15$:</strong> $m=2, n=2 \implies 3$ o $4$ cifre. Risultato: $180$ → <strong>$3$ cifre</strong> ($m+n-1$).</li>
</ul>
<p>Trucco mentale: per capire quale dei due casi esce in $48 \cdot 36$, approssima leggermente: $48 \cdot 36 > 40 \cdot 30 = 1200$, che ha già $4$ cifre!</p>`
  },
  attenzione: String.raw`<p>Questa regola vale per <strong>due fattori</strong> in base $10$ (e funziona tale e quale in qualunque altra base $b$, sostituendo $10$ con $b$ nella dimostrazione!). Attenzione se hai $3$ o più fattori: il prodotto di $3$ numeri di $m, n, p$ cifre può avere $m+n+p-2$, $m+n+p-1$ oppure $m+n+p$ cifre.</p>`
});
