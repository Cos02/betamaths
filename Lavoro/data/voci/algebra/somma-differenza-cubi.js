window.FORMULARIO_VOCE({
  id: "somma-differenza-cubi",
  categoria: "algebra",
  sottocategoria: "identita-prodotti",
  titolo: "Somma e differenza di cubi",
  sottotitolo: "Come scomporre a³ + b³ e a³ − b³ con il falso quadrato",
  paroleChiave: ["cubi", "somma di cubi", "differenza di cubi", "scomposizione", "falso quadrato"],
  formule: [
    String.raw`a^3 + b^3 = (a + b)(a^2 - ab + b^2)`,
    String.raw`a^3 - b^3 = (a - b)(a^2 + ab + b^2)`
  ],
  notaFormula: String.raw`La seconda parentesi si chiama <strong>falso quadrato</strong> perché assomiglia al quadrato di un binomio, ma manca il $2$ davanti al termine $ab$.`,
  partenza: String.raw`<p>Abbiamo appena visto che $(a+b)^3$ non è la stessa cosa di $a^3 + b^3$. E allora come si fa se in un esercizio trovi proprio $a^3 + b^3$ oppure $a^3 - b^3$ e devi scomporli in un prodotto? Esiste una formula gemella per entrambi i casi.</p>`,
  spiegazione: String.raw`<p>Una regola d'oro per ricordare i segni senza mai confondersi:</p><ul><li>La <strong>prima parentesi</strong> ha lo <strong>stesso segno</strong> della formula di partenza: se parti da $+$, metti $(a+b)$; se parti da $-$, metti $(a-b)$.</li><li>La <strong>seconda parentesi</strong> ha il segno del termine centrale $ab$ <strong>opposto</strong> alla prima parentesi: in $(a+b)(\dots)$ trovi $-ab$, mentre in $(a-b)(\dots)$ trovi $+ab$. Il termine $b^2$ finale è sempre positivo!</li></ul><p>Un trucco comodo: $a^3 + b^3$ si può scomporre sempre, a differenza della somma di quadrati $a^2 + b^2$ che nei numeri reali non si scompone.</p>`,
  titoloDimostrazione: "Verifica diretta moltiplicando le parentesi",
  dimostrazione: [
    {
      titolo: "Controllo della somma di cubi",
      testo: String.raw`Moltiplichiamo ogni termine di $(a+b)$ per ogni termine di $(a^2 - ab + b^2)$: $$(a+b)(a^2 - ab + b^2) = a^3 - a^2b + ab^2 + a^2b - ab^2 + b^3$$ Guarda i termini in mezzo: $-a^2b$ e $+a^2b$ si cancellano; $+ab^2$ e $-ab^2$ si cancellano. Rimane esattamente $a^3 + b^3$.`
    },
    {
      titolo: "Controllo della differenza di cubi",
      testo: String.raw`Stesso identico procedimento per il segno meno: $$(a-b)(a^2 + ab + b^2) = a^3 + a^2b + ab^2 - a^2b - ab^2 - b^3$$ Anche qui $+a^2b - a^2b = 0$ e $+ab^2 - ab^2 = 0$. Rimane esattamente $a^3 - b^3$.`
    },
    {
      titolo: "Un modo furbo per passare da una all'altra",
      testo: String.raw`Una volta che conosci la formula della somma $a^3 + b^3$, ti basta sostituire $b$ con $-b$. Poiché $(-b)^3 = -b^3$, $(-b)^2 = b^2$ e $-a(-b) = +ab$, la prima formula si trasforma automaticamente nella seconda!`
    }
  ],
  esempio: {
    testo: String.raw`Scomponi $8x^3 + 27$ e verifica con un trucco numerico che $999$ è divisibile per $9$ e per $111$.`,
    svolgimento: String.raw`<p><strong>1) Scomposizione algebrica:</strong> riconosciamo i due cubi perfetti: $8x^3 = (2x)^3$ e $27 = 3^3$. Quindi $a = 2x$ e $b = 3$: $$8x^3 + 27 = (2x + 3)\big((2x)^2 - (2x)(3) + 3^2\big) = (2x + 3)(4x^2 - 6x + 9)$$ Controllo con $x = 1$: a sinistra $8 + 27 = 35$; a destra $5 \cdot (4 - 6 + 9) = 5 \cdot 7 = 35$.</p><p><strong>2) Trucco numerico:</strong> notiamo che $999 = 10^3 - 1^3$: $$999 = (10 - 1)(10^2 + 10 \cdot 1 + 1^2) = 9 \cdot 111$$</p>`
  },
  attenzione: String.raw`<p>Non provare a scomporre ulteriormente il falso quadrato $a^2 \mp ab + b^2$ nei numeri reali! Il suo discriminante (rispetto ad $a$) è $\Delta = b^2 - 4b^2 = -3b^2 \le 0$: non ha mai radici reali distinte e, se $a$ e $b$ non sono entrambi zero, è sempre strettamente positivo.</p>`
});
