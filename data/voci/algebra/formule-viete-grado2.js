window.FORMULARIO_VOCE({
  id: "formule-viete-grado2",
  categoria: "algebra",
  sottocategoria: "polinomi-equazioni",
  titolo: "Formule di Viète (2° grado)",
  sottotitolo: "Somma e prodotto delle soluzioni senza risolvere l'equazione",
  paroleChiave: ["viete", "somma radici", "prodotto radici", "secondo grado", "s = -b/a", "p = c/a"],
  formule: [
    String.raw`x_1 + x_2 = -\frac{b}{a}`,
    String.raw`x_1 \cdot x_2 = \frac{c}{a}`
  ],
  notaFormula: String.raw`Valgono per le due soluzioni $x_1, x_2$ di $ax^2 + bx + c = 0$ (con $a \neq 0$). Se $a = 1$, l'equazione si scrive semplicemente $x^2 - Sx + P = 0$!`,
  partenza: String.raw`<p>A volte un problema non ti chiede quanto valgono singolarmente $x_1$ e $x_2$, ma ti chiede la loro somma $x_1 + x_2$, il loro prodotto $x_1 x_2$, oppure espressioni come $x_1^2 + x_2^2$. Con le formule di Viète leggi subito somma e prodotto direttamente dai coefficienti $a, b, c$ senza nemmeno calcolare il $\Delta$!</p>`,
  spiegazione: String.raw`<p>Pensa a un'equazione monica ($a = 1$), come $x^2 - 5x + 6 = 0$. Le sue radici sono $2$ e $3$: guarda i coefficienti!</p><ul><li>La loro <strong>somma</strong> è $2 + 3 = 5$, che è l'<em>opposto</em> del numero davanti a $x$ ($-(-5) = 5$).</li><li>Il loro <strong>prodotto</strong> è $2 \cdot 3 = 6$, che è esattamente il termine noto $+6$.</li></ul><p>Se $a \neq 1$, ti basta dividere prima per $a$ (rendendo monica l'equazione), ottenendo subito $-\frac{b}{a}$ e $\frac{c}{a}$. È anche un metodo fulmineo per risolvere a mente le equazioni di secondo grado facili: "due numeri la cui somma è $S$ e il prodotto è $P$".</p>`,
  titoloDimostrazione: "Come si ricavano confrontando i polinomi",
  dimostrazione: [
    {
      titolo: "Passo 1: scriviamo il polinomio usando le radici",
      testo: String.raw`Se $x_1$ e $x_2$ sono le soluzioni di $ax^2 + bx + c = 0$, allora il polinomio si scompone così: $$ax^2 + bx + c = a(x - x_1)(x - x_2)$$`
    },
    {
      titolo: "Passo 2: espandiamo le parentesi",
      testo: String.raw`Moltiplichiamo $(x - x_1)(x - x_2)$ e poi distribuiamo $a$: $$a\big[x^2 - (x_1 + x_2)x + x_1 x_2\big] = ax^2 - a(x_1 + x_2)x + a x_1 x_2$$`
    },
    {
      titolo: "Passo 3: principio di identità dei polinomi",
      testo: String.raw`Confrontiamo termine per termine con $ax^2 + bx + c$:<ul><li>Davanti a $x$: $-a(x_1 + x_2) = b \implies x_1 + x_2 = -\frac{b}{a}$.</li><li>Termine noto: $a x_1 x_2 = c \implies x_1 x_2 = \frac{c}{a}$.</li></ul>`
    }
  ],
  esempio: {
    testo: String.raw`Data l'equazione $2x^2 - 5x - 3 = 0$, calcola $x_1 + x_2$, $x_1 x_2$ e $x_1^2 + x_2^2$ senza usare la formula risolutiva.`,
    svolgimento: String.raw`<p>Qui $a = 2$, $b = -5$, $c = -3$ (verifichiamo che $\Delta = 25 + 24 = 49 \ge 0$, quindi le radici sono reali).</p><p><strong>1) Somma e prodotto:</strong> $$x_1 + x_2 = -\frac{-5}{2} = \frac{5}{2}, \qquad x_1 x_2 = \frac{-3}{2} = -\frac{3}{2}$$</p><p><strong>2) Somma dei quadrati:</strong> usiamo il quadrato di binomio $(x_1 + x_2)^2 = x_1^2 + 2x_1x_2 + x_2^2$, da cui isoliamo $x_1^2 + x_2^2$: $$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = \left(\frac{5}{2}\right)^2 - 2\left(-\frac{3}{2}\right) = \frac{25}{4} + 3 = \frac{37}{4}$$ Verifica con le radici reali $x_1 = 3$ e $x_2 = -\frac{1}{2}$: $3^2 + \left(-\frac{1}{2}\right)^2 = 9 + \frac{1}{4} = \frac{37}{4}$. Esatto!</p>`
  },
  attenzione: String.raw`<p>Prima di parlare di somma e prodotto delle radici <em>reali</em>, controlla che $\Delta \ge 0$! Le formule di Viète restano comunque vere anche quando $\Delta < 0$ (per le radici complesse), ma in quel caso non puoi dedurre che esistono due numeri reali con quella somma e quel prodotto. Attento anche al segno $-$ davanti a $\frac{b}{a}$: è la svista numero uno!</p>`
});
