window.FORMULARIO_VOCE({
  id: "cono",
  categoria: "geometria-solida",
  sottocategoria: "solidi-eulero",
  titolo: "Cono",
  sottotitolo: "Apotema, superficie laterale da settore circolare, area totale e volume",
  paroleChiave: ["cono", "apotema", "area laterale", "settore circolare", "volume", "Pitagora"],
  formula: String.raw`A_L = \pi r a \qquad A_T = \pi r a + \pi r^2 \qquad V = \frac{\pi r^2 h}{3}`,
  notaFormula: String.raw`L'apotema (lato inclinato) si calcola con Pitagora: $a = \sqrt{h^2 + r^2}$.`,
  diagramma: "cono",
  partenza: String.raw`<p>Pensa a un cono gelato o a un cappello da festa: il <strong>cono circolare retto</strong> si ottiene facendo ruotare di $360^\circ$ un triangolo rettangolo attorno a uno dei suoi cateti (l'altezza $h$). L'altro cateto è il raggio $r$ della base circolare, mentre l'ipotenusa è l'<strong>apotema</strong> $a$!</p>`,
  spiegazione: String.raw`<ul>
  <li><strong>Apotema:</strong> dal teorema di Pitagora sul triangolo rettangolo generatore, $a = \sqrt{h^2 + r^2}$. (Inverse: $h = \sqrt{a^2 - r^2}$ e $r = \sqrt{a^2 - h^2}$.)</li>
  <li><strong>Superficie laterale:</strong> $A_L = \pi r a$.</li>
  <li><strong>Superficie totale:</strong> si aggiunge l'unica base circolare: $A_T = \pi r a + \pi r^2 = \pi r(a + r)$.</li>
  <li><strong>Volume:</strong> esattamente un terzo del cilindro con stessa base e stessa altezza: $V = \frac{\pi r^2 h}{3}$.</li>
</ul>`,
  titoloDimostrazione: "Come si ricava A_L = πra dal settore circolare",
  dimostrazione: [
    {
      titolo: "Passo 1: Taglia il cono lungo un lato e aprilo piatto",
      testo: String.raw`Se tagli un cappello di carta da festa dal bordo fino alla punta e lo apri sul tavolo, ottieni uno spicchio di cerchio (un <strong>settore circolare</strong>) di raggio pari all'apotema $a$!`
    },
    {
      titolo: "Passo 2: Confronta l'arco con la circonferenza intera di raggio a",
      testo: String.raw`Il bordo curvo di quello spicchio era arrotolato attorno alla base del cono, quindi la sua lunghezza è esattamente $2\pi r$. Il cerchio completo di raggio $a$ ha invece circonferenza $2\pi a$ e area $\pi a^2$.`
    },
    {
      titolo: "Passo 3: Imposta la proporzione",
      testo: String.raw`In un cerchio, l'area di uno spicchio è proporzionale alla lunghezza del suo arco: $\frac{A_L}{\pi a^2} = \frac{2\pi r}{2\pi a} = \frac{r}{a}$. Moltiplicando entrambi i membri per $\pi a^2$ si semplifica una $a$ e resta: $A_L = \pi r a$.`
    },
    {
      titolo: "Passo 4: Perché il volume vale πr²h/3",
      testo: String.raw`Un cono si comporta esattamente come una piramide con tantissimi lati alla base (che approssima sempre meglio il cerchio): quindi $V = \frac{A_b \cdot h}{3} = \frac{\pi r^2 h}{3}$.`
    }
  ],
  esempio: {
    testo: String.raw`Un cono ha raggio di base $r = 3\text{ cm}$ e altezza $h = 4\text{ cm}$. Calcola apotema, $A_L$, $A_T$ e volume $V$.`,
    svolgimento: String.raw`<p><strong>Apotema:</strong> $a = \sqrt{h^2 + r^2} = \sqrt{4^2 + 3^2} = \sqrt{25} = 5\text{ cm}$.</p><p><strong>Area laterale:</strong> $A_L = \pi \cdot 3 \cdot 5 = 15\pi\text{ cm}^2 \approx 47{,}12\text{ cm}^2$.</p><p><strong>Area totale:</strong> $A_T = 15\pi + \pi \cdot 3^2 = 15\pi + 9\pi = 24\pi\text{ cm}^2 \approx 75{,}40\text{ cm}^2$.</p><p><strong>Volume:</strong> $V = \frac{\pi \cdot 3^2 \cdot 4}{3} = 12\pi\text{ cm}^3 \approx 37{,}70\text{ cm}^3$.</p>`
  },
  attenzione: String.raw`<p>Regola d'oro come nella piramide: l'<strong>apotema</strong> $a$ va nella superficie laterale ($\pi r a$), l'<strong>altezza</strong> $h$ va nel volume ($\frac{\pi r^2 h}{3}$). Controlla anche la coerenza: $a$ deve risultare sempre più grande sia di $h$ sia di $r$!</p>`
});
