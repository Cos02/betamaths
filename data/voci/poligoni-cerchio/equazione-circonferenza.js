window.FORMULARIO_VOCE({
  id: "equazione-circonferenza",
  categoria: "poligoni-cerchio",
  sottocategoria: "analitica-base",
  titolo: "Equazione della circonferenza nel piano cartesiano",
  sottotitolo: "Come leggere centro e raggio dall'equazione x² + y² + ax + by + c = 0",
  paroleChiave: ["equazione", "circonferenza", "piano cartesiano", "centro", "raggio", "origine", "analitica"],
  formula: String.raw`x^2 + y^2 + ax + by + c = 0`,
  notaFormula: String.raw`Centro: $C\left(-\frac{a}{2},\,-\frac{b}{2}\right)$. Raggio: $r = \sqrt{\left(\frac{a}{2}\right)^2 + \left(\frac{b}{2}\right)^2 - c}$.`,
  diagramma: "equazione-circonferenza",
  partenza: String.raw`<p>Sul piano cartesiano una circonferenza è l'insieme di tutti i punti $P(x, y)$ che hanno sempre la stessa distanza $r$ (il raggio) da un punto fisso $C(x_C, y_C)$ (il centro). Traducendo questa frase in algebra si ottiene l'equazione canonica della circonferenza!</p>`,
  spiegazione: String.raw`<ul>
  <li><strong>Forma generale:</strong> $x^2 + y^2 + ax + by + c = 0$ (i coefficienti davanti a $x^2$ e $y^2$ devono essere entrambi uguali a $1$, oppure uguali fra loro e allora si divide tutta l'equazione per quel numero, e <em>non</em> deve esserci il termine misto $xy$).</li>
  <li><strong>Coordinate del centro:</strong> $x_C = -\frac{a}{2}$ e $y_C = -\frac{b}{2}$ (cioè prendi i coefficienti di $x$ e $y$, cambia segno e dividi per $2$!).</li>
  <li><strong>Misura del raggio:</strong> $r = \sqrt{\left(\frac{a}{2}\right)^2 + \left(\frac{b}{2}\right)^2 - c}$. Perché la circonferenza sia reale, il radicando deve essere strettamente positivo ($> 0$).</li>
  <li><strong>Centro nell'origine $(0, 0)$:</strong> se $a = 0$ e $b = 0$, l'equazione diventa semplicemente $x^2 + y^2 = r^2$. I punti <strong>interni</strong> al cerchio soddisfano la disequazione $x^2 + y^2 < r^2$, quelli esterni $x^2 + y^2 > r^2$.</li>
</ul>`,
  titoloDimostrazione: "Da dove vengono centro e raggio",
  dimostrazione: [
    {
      titolo: "Passo 1: Usa la formula della distanza",
      testo: String.raw`Imponiamo che la distanza tra $P(x, y)$ e $C(x_C, y_C)$ valga $r$, poi eleviamo al quadrato per togliere la radice: $(x - x_C)^2 + (y - y_C)^2 = r^2$.`
    },
    {
      titolo: "Passo 2: Sviluppa i quadrati",
      testo: String.raw`Svolgendo i prodotti notevoli e portando $r^2$ a sinistra otteniamo: $x^2 + y^2 - 2x_C x - 2y_C y + (x_C^2 + y_C^2 - r^2) = 0$.`
    },
    {
      titolo: "Passo 3: Confronta i coefficienti",
      testo: String.raw`Chiamando $a = -2x_C$, $b = -2y_C$ e $c = x_C^2 + y_C^2 - r^2$, ritroviamo esattamente $x^2 + y^2 + ax + by + c = 0$. Ricavando $x_C, y_C$ e $r^2$ si ottiene: $x_C = -\frac{a}{2}$, $y_C = -\frac{b}{2}$ e $r^2 = x_C^2 + y_C^2 - c = \left(\frac{a}{2}\right)^2 + \left(\frac{b}{2}\right)^2 - c$.`
    }
  ],
  esempio: {
    testo: String.raw`Trova centro e raggio della circonferenza di equazione $x^2 + y^2 - 6x + 4y - 12 = 0$.`,
    svolgimento: String.raw`<p>Leggiamo i coefficienti: $a = -6$, $b = 4$, $c = -12$.</p><p><strong>Centro:</strong> $x_C = -\frac{-6}{2} = 3$ e $y_C = -\frac{4}{2} = -2$, quindi $C(3, -2)$.</p><p><strong>Raggio:</strong> $r = \sqrt{(-3)^2 + 2^2 - (-12)} = \sqrt{9 + 4 + 12} = \sqrt{25} = 5$.</p>`
  },
  attenzione: String.raw`<p><strong>Correzione del quaderno (pag. 37):</strong> nella formula del raggio c'è il segno <strong>meno</strong> davanti a $c$: $r = \sqrt{\left(\frac{a}{2}\right)^2 + \left(\frac{b}{2}\right)^2 - c}$ (negli appunti era scappato un $+c$). Prova sull'equazione semplice $x^2 + y^2 - 9 = 0$ (raggio ovviamente $3$): qui $a=b=0$ e $c=-9$. Con $-c$ ottieni $\sqrt{-(-9)} = \sqrt{9} = 3$! Con $+c$ otterresti $\sqrt{-9}$, impossibile!</p>`
});
