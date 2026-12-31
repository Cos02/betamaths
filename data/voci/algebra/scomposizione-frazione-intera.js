window.FORMULARIO_VOCE({
  id: "scomposizione-frazione-intera",
  categoria: "algebra",
  sottocategoria: "polinomi-equazioni",
  titolo: "Quando una frazione algebrica è un numero intero",
  sottotitolo: "Spezzare la frazione per isolare il resto numerico e studiare i divisori",
  paroleChiave: ["frazione intera", "divisori", "divisione polinomi", "n^2+12", "n+4", "valori interi"],
  formula: String.raw`\frac{P(n)}{D(n)} = Q(n) + \frac{r}{D(n)} \in \mathbb{Z} \iff D(n) \mid r`,
  notaFormula: String.raw`Il simbolo $D(n) \mid r$ si legge "$D(n)$ divide $r$": significa che $D(n)$ deve essere un divisore del numero intero $r$ (rispettando però il dominio richiesto per $n$!).`,
  partenza: String.raw`<p>Quando in una frazione come $\frac{n^2 + 12}{n + 4}$ la lettera $n$ compare sia sopra sia sotto, è impossibile indovinare a occhio per quali numeri interi il risultato esce "pulito" (cioè intero, senza resto). Il trucco è "tirar fuori" dal numeratore tutto ciò che è già divisibile per il denominatore, finché la lettera $n$ resta <strong>solo al denominatore</strong>!</p>`,
  spiegazione: String.raw`<p>Una volta riscritta la frazione come <em>parte intera + frazione con un numero fisso sopra</em>:</p><ul><li>La parte intera $Q(n)$ è automaticamente un numero intero per qualunque $n \in \mathbb{Z}$.</li><li>Quindi tutta l'espressione è intera <strong>se e solo se</strong> la frazione finale $\frac{r}{D(n)}$ è intera, cioè $D(n)$ divide esattamente il numero fisso $r$.</li><li>A quel punto ti basta elencare i divisori di $r$, trovare i corrispondenti valori di $n$ e <strong>controllare sempre</strong> che ogni $n$ trovato appartenga all'insieme richiesto (solo naturali $\mathbb{N}$? positivi? oppure tutti gli interi $\mathbb{Z}$?).</li></ul>`,
  titoloDimostrazione: "Come spezzare il numeratore senza fare errori",
  dimostrazione: [
    {
      titolo: "Passo 1: costruiamo un multiplo di (n + 4) con la stessa potenza n²",
      testo: String.raw`Vogliamo eliminare $n^2$ usando $(n + 4)$. Un prodotto notevole comodo è $(n + 4)(n - 4) = n^2 - 16$. È quasi identico a $n^2 + 12$, cambia solo il numero finale!`
    },
    {
      titolo: "Passo 2: aggiungiamo e togliamo ciò che serve per pareggiare",
      testo: String.raw`Per passare da $-16$ a $+12$ dobbiamo aggiungere $28$ (perché $-16 + 28 = 12$): $$n^2 + 12 = (n^2 - 16) + 28 = (n + 4)(n - 4) + 28$$`
    },
    {
      titolo: "Passo 3: spezziamo la frazione",
      testo: String.raw`Per $n \neq -4$, dividiamo entrambi i pezzi per $(n + 4)$: $$\frac{n^2 + 12}{n + 4} = \frac{(n + 4)(n - 4)}{n + 4} + \frac{28}{n + 4} = n - 4 + \frac{28}{n + 4}$$ (Lo stesso risultato si ottiene anche con la normale divisione tra polinomi o con la regola di Ruffini in $n = -4$, che dà proprio il resto $(-4)^2 + 12 = 28$!)`
    }
  ],
  esempio: {
    testo: String.raw`Per quali valori di $n$ l'espressione $f(n) = \frac{n^2 + 12}{n + 4}$ è un numero intero? (esempio dagli appunti, p. 17)`,
    svolgimento: String.raw`<p>Abbiamo appena ottenuto: $$f(n) = n - 4 + \frac{28}{n + 4}$$ Perché sia intera, serve che $(n + 4)$ sia un divisore di $28 = 2^2 \cdot 7$. I divisori positivi di $28$ sono <strong>6</strong>: $\{1,\ 2,\ 4,\ 7,\ 14,\ 28\}$.</p><p><strong>Caso A — Se $n \in \mathbb{N}$ (numeri naturali, $n \ge 0$):</strong><br>Allora il denominatore deve soddisfare $n + 4 \ge 4$! Dobbiamo scartare $1$ e $2$ (che darebbero $n = -3$ e $n = -2$, negativi!). Restano 4 divisori:</p><ul><li>$n + 4 = 4 \implies n = 0$, e $f(0) = \frac{12}{4} = 3$</li><li>$n + 4 = 7 \implies n = 3$, e $f(3) = \frac{21}{7} = 3$</li><li>$n + 4 = 14 \implies n = 10$, e $f(10) = \frac{112}{14} = 8$</li><li>$n + 4 = 28 \implies n = 24$, e $f(24) = \frac{588}{28} = 21$</li></ul><p>Quindi ci sono <strong>4 valori naturali</strong> includendo $0$ (oppure <strong>3</strong> se si considerano solo i naturali positivi $n \ge 1$).</p><p><strong>Caso B — Se $n \in \mathbb{Z}$ (tutti gli interi, positivi e negativi):</strong><br>Allora $n + 4$ può essere uno qualsiasi dei 6 divisori positivi <em>oppure</em> dei 6 divisori negativi ($\pm 1, \pm 2, \pm 4, \pm 7, \pm 14, \pm 28$): otteniamo esattamente <strong>12 valori interi</strong>! (Controllo su un valore negativo: $n + 4 = -1 \implies n = -5$, e $f(-5) = \frac{37}{-1} = -37$, intero!)</p>`
  },
  attenzione: String.raw`<p><strong>Nota importante sugli appunti (p. 17):</strong> nel quaderno è scritto che i valori naturali sono "6" perché sono stati contati tutti e 6 i divisori positivi di $28$ ($1, 2, 4, 7, 14, 28$). Però se $n \in \mathbb{N}$ ($n \ge 0$), il denominatore $n + 4$ deve essere almeno $4$: i divisori $1$ e $2$ portano a $n = -3$ e $n = -2$, che non sono numeri naturali! Controlla sempre le condizioni sul denominatore dopo aver elencato i divisori.</p>`
});
