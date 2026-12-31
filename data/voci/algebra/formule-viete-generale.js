window.FORMULARIO_VOCE({
  id: "formule-viete-generale",
  categoria: "algebra",
  sottocategoria: "polinomi-equazioni",
  titolo: "Formule di Viète (grado 3, 4 e generale)",
  sottotitolo: "Somma, prodotti a coppie e prodotto totale per qualunque grado n",
  paroleChiave: ["viete generale", "terzo grado", "quarto grado", "grado n", "somma radici", "prodotto radici"],
  formule: [
    String.raw`a_n x^n + a_{n-1}x^{n-1} + a_{n-2}x^{n-2} + \dots + a_0 = 0`,
    String.raw`x_1 + x_2 + \dots + x_n = -\frac{a_{n-1}}{a_n}, \qquad \sum_{i < j} x_i x_j = +\frac{a_{n-2}}{a_n}`,
    String.raw`x_1 x_2 \cdots x_n = (-1)^n \frac{a_0}{a_n}`
  ],
  notaFormula: String.raw`<strong>Grado 3</strong> ($ax^3+bx^2+cx+d=0$): $x_1+x_2+x_3=-\frac{b}{a}$, $x_1x_2+x_1x_3+x_2x_3=\frac{c}{a}$, $x_1x_2x_3=-\frac{d}{a}$.<br><strong>Grado 4</strong> ($ax^4+bx^3+cx^2+dx+e=0$): somma $=-\frac{b}{a}$, a coppie $=\frac{c}{a}$, a terne $=-\frac{d}{a}$, tutte e 4 $=\frac{e}{a}$.`,
  partenza: String.raw`<p>Le formule di Viète non funzionano solo per il 2° grado: valgono per <strong>qualsiasi</strong> grado $n$! Anche per un'equazione di 3°, 4° o 10° grado (dove spesso non c'è una formula semplice per trovare le singole soluzioni), puoi conoscere all'istante la somma delle radici, la somma dei prodotti a coppie e il prodotto di tutte le radici (stile appunti, pp. 22, 23, 30, 42).</p>`,
  spiegazione: String.raw`<p>Il segreto è uno schema ritmico super facile da ricordare: i segni si <strong>alternano sempre</strong> partendo da meno! Dividi sempre per $a_n$ (il coefficiente della potenza più alta) e procedi scendendo di un grado alla volta:</p><ul><li><strong>Somma delle radici (a 1 a 1):</strong> segno $-$, coefficiente $a_{n-1}/a_n$.</li><li><strong>Somma dei prodotti a 2 a 2:</strong> segno $+$, coefficiente $a_{n-2}/a_n$.</li><li><strong>Somma dei prodotti a 3 a 3:</strong> segno $-$, coefficiente $a_{n-3}/a_n$.</li><li><strong>...e così via fino al prodotto di tutte le $n$ radici:</strong> segno $(-1)^n$ (cioè $-$ se $n$ è dispari, $+$ se $n$ è pari!), coefficiente $a_0/a_n$.</li></ul>`,
  titoloDimostrazione: "Come nasce lo schema dei segni alternati",
  dimostrazione: [
    {
      titolo: "Passo 1: forma fattorizzata",
      testo: String.raw`Nel campo dei numeri complessi, ogni polinomio di grado $n$ con coefficiente direttivo $a_n$ si scrive come: $$a_n x^n + a_{n-1}x^{n-1} + \dots + a_0 = a_n(x - x_1)(x - x_2)\cdots(x - x_n)$$ (contando ogni radice tante volte quant'è la sua molteplicità).`
    },
    {
      titolo: "Passo 2: scegliamo le x quando moltiplichiamo le n parentesi",
      testo: String.raw`Espandendo il prodotto delle $n$ parentesi, per ottenere una potenza $x^{n-k}$ devi scegliere la lettera $x$ da $n-k$ parentesi e un termine $-x_i$ dalle restanti $k$ parentesi.<ul><li>Per $k = 1$ (termine $x^{n-1}$): prendi un solo $-x_i$ alla volta, ottenendo $-(x_1+\dots+x_n)x^{n-1}$.</li><li>Per $k = 2$ (termine $x^{n-2}$): prendi due termini $(-x_i)(-x_j) = +x_ix_j$, ottenendo $+\left(\sum_{i<j} x_ix_j\right)x^{n-2}$.</li><li>Per $k = n$ (termine noto): prendi tutti gli $n$ termini $(-x_1)\cdots(-x_n) = (-1)^n x_1\cdots x_n$.</li></ul>`
    },
    {
      titolo: "Passo 3: uguagliamo i coefficienti",
      testo: String.raw`Moltiplicando per $a_n$ e confrontando con $a_n x^n + a_{n-1}x^{n-1} + \dots + a_0$, per il principio di identità dei polinomi ricaviamo ogni formula dividendo per $a_n$.`
    }
  ],
  esempio: {
    testo: String.raw`Trova somma, somma dei prodotti a coppie e prodotto delle radici di $x^3 - 7x + 6 = 0$.`,
    svolgimento: String.raw`<p>Attenzione al tranello! Manca il termine con $x^2$: significa che il suo coefficiente è $0$. Riscriviamo il polinomio completo: $$1\cdot x^3 + 0\cdot x^2 - 7x + 6 = 0$$ Qui $a = 1$, $b = 0$, $c = -7$, $d = 6$. Usiamo le formule di grado 3:</p><ul><li>Somma: $x_1 + x_2 + x_3 = -\frac{0}{1} = 0$</li><li>Prodotti a coppie: $x_1x_2 + x_1x_3 + x_2x_3 = +\frac{-7}{1} = -7$</li><li>Prodotto totale: $x_1 x_2 x_3 = -\frac{6}{1} = -6$</li></ul><p>Verifica (le radici effettive sono $1$, $2$ e $-3$, infatti $(x-1)(x-2)(x+3) = x^3 - 7x + 6$): somma $1+2-3 = 0$, a coppie $2 - 3 - 6 = -7$, prodotto $1\cdot 2\cdot(-3) = -6$. Tutto esatto!</p>`
  },
  attenzione: String.raw`<p>Il pericolo numero uno nelle formule di Viète di grado alto sono i <strong>termini mancanti</strong>! In $x^3 - 7x + 6 = 0$ non devi pensare che $b = -7$: $b$ è il coefficiente di $x^2$, quindi $b = 0$! Un altro errore classico è dimenticare il segno $(-1)^n$ sul prodotto totale: per grado 2 e grado 4 c'è $+$, per grado 3 e grado 5 c'è $-$. Inoltre le radici devono essere contate <em>con molteplicità</em> (una radice doppia conta due volte).</p>`
});
