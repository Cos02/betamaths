window.FORMULARIO_VOCE({
  id: "equazioni-diofantee-quadrati",
  categoria: "algebra",
  sottocategoria: "polinomi-equazioni",
  titolo: "Equazioni diofantee con differenza di quadrati",
  sottotitolo: "Trovare tutte le soluzioni intere di x² − y² = N fattorizzando",
  paroleChiave: ["diofantee", "interi", "differenza di quadrati", "x^2 - y^2", "fattorizzazione", "parita"],
  formula: String.raw`x^2 - y^2 = N \iff (x + y)(x - y) = N`,
  notaFormula: String.raw`Ponendo $a = x + y$ e $b = x - y$, si ha $x = \frac{a + b}{2}$ e $y = \frac{a - b}{2}$: affinché $x, y$ siano interi, $a$ e $b$ devono avere la <strong>stessa parità</strong> (entrambi pari oppure entrambi dispari).`,
  partenza: String.raw`<p>Un'<strong>equazione diofantea</strong> è un'equazione in cui cerchi solo soluzioni fatte da <strong>numeri interi</strong> (niente frazioni né virgole!). Di solito una sola equazione con due incognite $x$ e $y$ ha infinite soluzioni reali, ma se pretendi numeri interi e riesci a riscriverla come un <em>prodotto uguale a un numero</em>, i casi diventano pochissimi e puoi trovarli tutti senza perderne uno.</p>`,
  spiegazione: String.raw`<p>Il segreto è trasformare la differenza di quadrati in un prodotto: $(x + y)(x - y) = N$. Così il problema diventa: "quali coppie di numeri interi $(a, b)$ danno $a \cdot b = N$?".</p><p>Per trovare <strong>tutte</strong> le soluzioni intere di $x^2 - y^2 = N$ segui questa scaletta infallibile:</p><ol><li>Elenca tutte le coppie ordinate di divisori $(a, b)$ tali che $a \cdot b = N$, ricordando sia quelle <strong>positive</strong> sia quelle <strong>negative</strong> (perché $(-a)(-b) = +N$!).</li><li>Tieni solo le coppie in cui $a$ e $b$ hanno la <strong>stessa parità</strong> (altrimenti $\frac{a+b}{2}$ viene con la virgola!).</li><li>Per ogni coppia valida, calcola $x = \frac{a+b}{2}$ e $y = \frac{a-b}{2}$.</li></ol>`,
  titoloDimostrazione: "Perché a e b devono avere la stessa parità",
  dimostrazione: [
    {
      titolo: "Passo 1: ricaviamo x e y da a e b",
      testo: String.raw`Poniamo $a = x + y$ e $b = x - y$.<ul><li>Sommando le due equazioni: $a + b = 2x \implies x = \frac{a+b}{2}$.</li><li>Sottraendo la seconda dalla prima: $a - b = 2y \implies y = \frac{a-b}{2}$.</li></ul>`
    },
    {
      titolo: "Passo 2: quando la divisione per 2 è esatta?",
      testo: String.raw`Un numero intero si divide esattamente per $2$ quando è <strong>pari</strong>. E la somma $a + b$ (così come la differenza $a - b$) è pari <em>solo</em> se $a$ e $b$ sono entrambi pari (pari $+$ pari $=$ pari) oppure entrambi dispari (dispari $+$ dispari $=$ pari). Se uno è pari e l'altro è dispari, $\frac{a+b}{2}$ non sarà mai intero!`
    }
  ],
  esempio: {
    testo: String.raw`Trova tutte le soluzioni intere $(x, y) \in \mathbb{Z}^2$ di $x^2 - y^2 = 16$ (esempio dagli appunti, p. 26).`,
    svolgimento: String.raw`<p>Fattorizziamo: $(x + y)(x - y) = 16$. Poniamo $a = x+y$ e $b = x-y$ con $a \cdot b = 16$.</p><p>Tutte le coppie ordinate di interi che danno prodotto $16$ sono: $(1,16)$, $(2,8)$, $(4,4)$, $(8,2)$, $(16,1)$ e le rispettive negative $(-1,-16)$, $(-2,-8)$, $(-4,-4)$, $(-8,-2)$, $(-16,-1)$.</p><p>Scartiamo quelle con parità diversa: $(1,16)$, $(16,1)$, $(-1,-16)$ e $(-16,-1)$. Restano <strong>6 coppie valide</strong> (entrambe pari):</p><ul><li>$(2, 8) \implies x = \frac{2+8}{2} = 5,\ y = \frac{2-8}{2} = -3$</li><li>$(8, 2) \implies x = 5,\ y = 3$</li><li>$(4, 4) \implies x = 4,\ y = 0$</li><li>$(-2, -8) \implies x = -5,\ y = 3$</li><li>$(-8, -2) \implies x = -5,\ y = -3$</li><li>$(-4, -4) \implies x = -4,\ y = 0$</li></ul><p>Verifica rapida: $(\pm 5)^2 - (\pm 3)^2 = 25 - 9 = 16$ e $(\pm 4)^2 - 0^2 = 16$. Ci sono quindi <strong>6 soluzioni intere</strong> (e solo 2 se cerchi numeri naturali $x, y \ge 0$: $(5,3)$ e $(4,0)$).</p>`
  },
  attenzione: String.raw`<p>Non fermarti ai divisori positivi e non dimenticare lo scambio $(a, b) \neq (b, a)$! Quando il testo chiede soluzioni in $\mathbb{Z}$, anche i segni negativi generano soluzioni valide. Inoltre, un bel trucco da gara: se $N$ è divisibile per $2$ ma <strong>non</strong> per $4$ (come $6, 10, 14, 18, \dots$), l'equazione $x^2 - y^2 = N$ non ha <em>nessuna</em> soluzione intera, perché in ogni coppia $ab = N$ un fattore è pari e l'altro è dispari!</p>`
});
