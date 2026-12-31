window.FORMULARIO_VOCE({
  id: "somma-quarte-potenze",
  categoria: "successioni",
  sottocategoria: "somme-notevoli",
  titolo: "Somma delle prime n quarte potenze",
  sottotitolo: "Formula chiusa per 1⁴ + 2⁴ + 3⁴ + ... + n⁴",
  paroleChiave: ["quarte potenze", "1^4+2^4+...+n^4", "somma potenze 4", "30", "telescopica"],
  formula: String.raw`1^4 + 2^4 + 3^4 + \dots + n^4 = \sum_{k=1}^{n} k^4 = \frac{n(n + 1)(2n + 1)(3n^2 + 3n - 1)}{30}`,
  notaFormula: String.raw`Osserva la parentela con la somma dei quadrati: $\sum_{k=1}^{n} k^4 = \left(\sum_{k=1}^{n} k^2\right) \cdot \frac{3n^2 + 3n - 1}{5}$!`,
  partenza: String.raw`<p>Dopo naturali, quadrati e cubi, esiste anche una formula chiusa (e utilissima nelle gare e negli esercizi di algebra avanzata) per sommare le <strong>quarte potenze</strong> $1^4 + 2^4 + 3^4 + \dots + n^4$. È un po' più lunga delle precedenti, ma ha una struttura molto simmetrica e facile da controllare!</p>`,
  spiegazione: String.raw`<p>Al numeratore ritrovi per intero il blocco della somma dei quadrati, $n(n+1)(2n+1)$, moltiplicato per il nuovo pezzo $(3n^2 + 3n - 1)$. Al denominatore trovi $30 = 6 \cdot 5$. Il grado totale del polinomio in $n$ è $5$ (infatti vale sempre la regola: la somma delle potenze $p$-esime è un polinomio di grado $p + 1$!).</p>`,
  titoloDimostrazione: "Schema di derivazione via somma telescopica (k+1)⁵ − k⁵",
  dimostrazione: [
    {
      titolo: "Passo 1: espandiamo (k + 1)⁵ − k⁵",
      testo: String.raw`Usando la quinta riga del triangolo di Tartaglia ($1, 5, 10, 10, 5, 1$): $$(k+1)^5 - k^5 = 5k^4 + 10k^3 + 10k^2 + 5k + 1$$`
    },
    {
      titolo: "Passo 2: sommiamo da k = 1 a k = n",
      testo: String.raw`Il lato sinistro è telescopico e si riduce a $(n+1)^5 - 1$. A destra compaiono le tre somme che conosciamo già ($S_1$, $S_2$, $S_3$) più la nostra incognita $S_4$: $$(n+1)^5 - 1 = 5S_4 + 10S_3 + 10S_2 + 5S_1 + n$$`
    },
    {
      titolo: "Passo 3: sostituiamo S₁, S₂, S₃ e isoliamo S₄",
      testo: String.raw`Moltiplichiamo tutto per $6$ e inseriamo $S_1 = \frac{n(n+1)}{2}$, $S_2 = \frac{n(n+1)(2n+1)}{6}$, $S_3 = \frac{n^2(n+1)^2}{4}$: $$30S_4 = 6\big[(n+1)^5 - (n+1)\big] - 15n^2(n+1)^2 - 10n(n+1)(2n+1) - 15n(n+1)$$ Sviluppando i termini si semplifica fino al polinomio pulito: $$30S_4 = 6n^5 + 15n^4 + 10n^3 - n$$`
    },
    {
      titolo: "Passo 4: fattorizziamo e dividiamo per 30",
      testo: String.raw`Raccogliendo $n(n+1)(2n+1) = 2n^3 + 3n^2 + n$, si trova proprio $6n^5 + 15n^4 + 10n^3 - n = n(n+1)(2n+1)(3n^2+3n-1)$. Dividendo per $30$ otteniamo la formula finale!`
    }
  ],
  esempio: {
    testo: String.raw`Verifica la formula per $n = 1,\ 2,\ 3$ e calcola $1^4 + 2^4 + 3^4 + 4^4$.`,
    svolgimento: String.raw`<ul><li><strong>$n = 1$:</strong> $\frac{1 \cdot 2 \cdot 3 \cdot (3 + 3 - 1)}{30} = \frac{6 \cdot 5}{30} = 1$. Vero ($1^4 = 1$)!</li><li><strong>$n = 2$:</strong> $\frac{2 \cdot 3 \cdot 5 \cdot (12 + 6 - 1)}{30} = \frac{30 \cdot 17}{30} = 17$. Vero ($1 + 16 = 17$)!</li><li><strong>$n = 3$:</strong> $\frac{3 \cdot 4 \cdot 7 \cdot (27 + 9 - 1)}{30} = \frac{84 \cdot 35}{30} = \frac{2940}{30} = 98$. Vero ($1 + 16 + 81 = 98$)!</li><li><strong>$n = 4$:</strong> $\frac{4 \cdot 5 \cdot 9 \cdot (48 + 12 - 1)}{30} = \frac{180 \cdot 59}{30} = 6 \cdot 59 = 354$. Verifica: $98 + 4^4 = 98 + 256 = 354$!</li></ul>`
  },
  attenzione: String.raw`<p>Il termine finale della parentesi quadratica è $3n^2 + 3n \mathbf{- 1}$ (con il segno <strong>meno</strong>, non più!). Se hai un dubbio a memoria, controlla subito con $n = 1$: deve uscire $1$, e infatti $\frac{1\cdot 2\cdot 3 \cdot (3+3-1)}{30} = \frac{30}{30} = 1$. Se ci fosse $+1$ uscirebbe $\frac{42}{30}$ (nemmeno intero!).</p>`
});
