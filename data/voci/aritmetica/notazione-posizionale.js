window.FORMULARIO_VOCE({
  id: "notazione-posizionale",
  categoria: "aritmetica",
  sottocategoria: "basi-trucchi",
  titolo: "Notazione posizionale e basi",
  sottotitolo: "Perché la posizione di una cifra cambia il suo valore (base 10, 2 e altre)",
  paroleChiave: ["notazione posizionale", "base", "decimale", "binario", "cifre", "potenze", "polinomio"],
  formula: String.raw`(c_k c_{k-1} \dots c_1 c_0)_b = c_k \cdot b^k + c_{k-1} \cdot b^{k-1} + \dots + c_1 \cdot b^1 + c_0 \cdot b^0`,
  notaFormula: String.raw`In base $b$ (con $b \ge 2$) si usano solo le cifre da $0$ a $b - 1$. Se non scriviamo il pedice, intendiamo sempre base $10$.`,
  partenza: String.raw`<p>Nel numero $5379$ la cifra $5$ non vale «cinque»: vale <strong>cinquemila</strong> ($5 \cdot 1000$). Nel numero $9735$ c'è sempre il $5$, ma stavolta vale solo cinque ($5 \cdot 1$). Questa è l'idea della <strong>notazione posizionale</strong>: ogni cifra moltiplica una potenza della <strong>base</strong>, che dipende dal posto in cui si trova partendo da destra.</p>`,
  spiegazione: String.raw`<p>Nel nostro sistema quotidiano la base è $b = 10$ (probabilmente perché abbiamo dieci dita!), quindi abbiamo dieci cifre ($0, 1, \dots, 9$) e andando da destra verso sinistra ogni posizione vale $10$ volte la precedente: unità ($10^0 = 1$), decine ($10^1 = 10$), centinaia ($10^2 = 100$), migliaia ($10^3 = 1000$), e così via.</p>
<p>La stessa identica idea funziona con qualsiasi base $b \ge 2$:</p>
<ul>
  <li><strong>Base $2$ (binario, usata dai computer):</strong> solo le cifre $0$ e $1$. I posti da destra valgono $1, 2, 4, 8, 16, 32, \dots$ (potenze di $2$).</li>
  <li><strong>Base $5$:</strong> solo le cifre $0, 1, 2, 3, 4$. I posti da destra valgono $1, 5, 25, 125, \dots$ (potenze di $5$).</li>
  <li><strong>Base $16$ (esadecimale, usata nei colori web):</strong> sedici simboli: $0\text{–}9$ e poi $A=10, B=11, C=12, D=13, E=14, F=15$.</li>
</ul>
<p>Con $n$ cifre in base $b$, il numero più piccolo che puoi scrivere (senza zero iniziale) è $b^{n-1}$ e il più grande è $b^n - 1$. In base $10$ con $3$ cifre vai da $10^2 = 100$ a $10^3 - 1 = 999$.</p>`,
  titoloDimostrazione: "Perché non possono esistere cifre uguali o maggiori della base b?",
  dimostrazione: [
    {
      titolo: "Immagina di fare pacchetti da b oggetti",
      testo: String.raw`In base $b$, appena raccogli $b$ unità le leghi insieme in un «pacchetto» che vale $1$ nella colonna a sinistra ($1 \cdot b^1$), lasciando $0$ nella colonna delle unità.`
    },
    {
      titolo: "Ogni volta che arrivi a b, scatta il riporto",
      testo: String.raw`Succede esattamente come in base $10$: dopo il $9$ non esiste una «cifra dieci», ma si scrive $10$ (una decina e zero unità). Allo stesso modo in base $2$ dopo $1$ si scrive $10_2$ (che vale $2$), e in base $5$ dopo $4$ si scrive $10_5$ (che vale $5$).`
    },
    {
      titolo: "Unicità della scrittura",
      testo: String.raw`Imporre $0 \le c_i \le b - 1$ garantisce che ogni numero naturale abbia <strong>un'unica</strong> rappresentazione in base $b$, ricavabile passo dopo passo tramite divisioni per $b$.`
    }
  ],
  esempio: {
    testo: String.raw`Espandi $5379$ in potenze di $10$ (come sul quaderno) e calcola quanto valgono in base $10$ i numeri $(1011)_2$ e $(231)_5$.`,
    svolgimento: String.raw`<p><strong>In base $10$:</strong></p>
<p>$$5379 = 5 \cdot 10^3 + 3 \cdot 10^2 + 7 \cdot 10^1 + 9 \cdot 10^0 = 5000 + 300 + 70 + 9.$$</p>
<p><strong>Da base $2$ a base $10$:</strong> le posizioni di $(1011)_2$ da destra valgono $2^0, 2^1, 2^2, 2^3$:</p>
<p>$$(1011)_2 = 1 \cdot 2^3 + 0 \cdot 2^2 + 1 \cdot 2^1 + 1 \cdot 2^0 = 8 + 0 + 2 + 1 = 11.$$</p>
<p><strong>Da base $5$ a base $10$:</strong></p>
<p>$$(231)_5 = 2 \cdot 5^2 + 3 \cdot 5^1 + 1 \cdot 5^0 = 50 + 15 + 1 = 66.$$</p>`
  },
  attenzione: String.raw`<p>L'esponente della cifra più a <strong>destra</strong> è <strong>$0$</strong> (e qualsiasi numero diverso da zero elevato a $0$ fa $1$), non $1$! Per questo un numero di $4$ cifre ha come potenza massima $b^3$, non $b^4$.</p>
<p>Attenzione anche a come si legge $(1011)_2$: si dice «uno-zero-uno-uno in base due», mai «milleundici», perché non sono migliaia e decine!</p>`
});
