window.FORMULARIO_VOCE({
  id: "tre-circonferenze-tangenti",
  categoria: "poligoni-cerchio",
  sottocategoria: "circonferenza-teoremi",
  titolo: "Tre circonferenze tangenti a una retta",
  sottotitolo: "Il raggio della terza circonferenza incastrata tra due cerchi appoggiati sulla stessa linea",
  paroleChiave: ["tre circonferenze", "tangenti", "retta", "Pitagora", "radice", "raggio"],
  formula: String.raw`\frac{1}{\sqrt{r_3}} = \frac{1}{\sqrt{r_1}} + \frac{1}{\sqrt{r_2}}`,
  notaFormula: String.raw`In forma esplicita: $r_3 = \frac{r_1 r_2}{\left(\sqrt{r_1}+\sqrt{r_2}\right)^2}$ (con $r_3$ il cerchietto incastrato in mezzo).`,
  diagramma: "tre-cerchi-tangenti",
  partenza: String.raw`<p>Appoggia due ruote (circonferenze di raggi $r_1$ e $r_2$) su un pavimento piano (una retta) in modo che si tocchino tra loro. Nello spazio triangolare curvo rimasto libero sotto il punto di contatto puoi incastrare una terza ruotina più piccola di raggio $r_3$, tangente sia al pavimento sia a entrambe le altre ruote. Qual è il suo raggio esatto?</p>`,
  spiegazione: String.raw`<p>La formula $\frac{1}{\sqrt{r_3}} = \frac{1}{\sqrt{r_1}} + \frac{1}{\sqrt{r_2}}$ è sorprendentemente elegante e facile da memorizzare perché ricorda quella delle resistenze in parallelo, solo con le radici quadrate dei raggi!</p>
<p>Un caso facilissimo da tenere a mente: se le due circonferenze grandi sono uguali ($r_1 = r_2 = R$), allora $\frac{1}{\sqrt{r_3}} = \frac{2}{\sqrt{R}}$, quindi $r_3 = \frac{R}{4}$ (esattamente un quarto del raggio grande!).</p>`,
  titoloDimostrazione: "Derivazione completa dal teorema di Pitagora",
  dimostrazione: [
    {
      titolo: "Passo 1: Distanza tra i punti di tangenza di due cerchi",
      testo: String.raw`Prendi due circonferenze qualsiasi di raggi $r_a$ e $r_b$ tangenti tra loro e appoggiate sulla stessa retta nei punti $T_a$ e $T_b$. Forma un triangolo rettangolo tracciando dal centro del cerchio più piccolo la parallela alla retta fino al raggio verticale dell'altro cerchio: l'ipotenusa unisce i due centri e vale $r_a + r_b$; il cateto verticale è la differenza dei raggi $|r_a - r_b|$; il cateto orizzontale è la distanza cercata $d = T_a T_b$.`
    },
    {
      titolo: "Passo 2: Applica Pitagora",
      testo: String.raw`Calcoliamo: $d^2 = (r_a + r_b)^2 - (r_a - r_b)^2 = (r_a^2 + 2r_a r_b + r_b^2) - (r_a^2 - 2r_a r_b + r_b^2) = 4r_a r_b$. Estraendo la radice positiva troviamo la formula magica: $d = 2\sqrt{r_a r_b}$.`
    },
    {
      titolo: "Passo 3: Somma i due tratti sulla retta",
      testo: String.raw`Sulla retta il punto di appoggio $T_3$ del cerchio piccolo sta esattamente tra $T_1$ e $T_2$, quindi: $T_1 T_2 = T_1 T_3 + T_3 T_2$. Applicando $d = 2\sqrt{r_a r_b}$ a tutte e tre le coppie otteniamo: $2\sqrt{r_1 r_2} = 2\sqrt{r_1 r_3} + 2\sqrt{r_2 r_3}$.`
    },
    {
      titolo: "Passo 4: Dividi tutto per 2√(r₁r₂r₃)",
      testo: String.raw`Semplificando ogni frazione: $\frac{2\sqrt{r_1 r_2}}{2\sqrt{r_1 r_2 r_3}} = \frac{2\sqrt{r_1 r_3}}{2\sqrt{r_1 r_2 r_3}} + \frac{2\sqrt{r_2 r_3}}{2\sqrt{r_1 r_2 r_3}}$, che si riduce esattamente a $\frac{1}{\sqrt{r_3}} = \frac{1}{\sqrt{r_2}} + \frac{1}{\sqrt{r_1}} = \frac{1}{\sqrt{r_1}} + \frac{1}{\sqrt{r_2}}$!`
    }
  ],
  esempio: {
    testo: String.raw`Due circonferenze di raggi $r_1 = 4\text{ cm}$ e $r_2 = 4\text{ cm}$ poggiano sulla stessa retta e si toccano. Trova il raggio $r_3$ della circonferenza più piccola incastrata fra loro e la retta.`,
    svolgimento: String.raw`<p>Applichiamo la formula con $\sqrt{4} = 2$:</p><p>$\frac{1}{\sqrt{r_3}} = \frac{1}{\sqrt{4}} + \frac{1}{\sqrt{4}} = \frac{1}{2} + \frac{1}{2} = 1 \implies \sqrt{r_3} = 1 \implies r_3 = 1\text{ cm}$.</p><p>Verifica con le distanze sulla retta: $T_1 T_2 = 2\sqrt{4\cdot 4} = 8\text{ cm}$, $T_1 T_3 = 2\sqrt{4\cdot 1} = 4\text{ cm}$, $T_3 T_2 = 2\sqrt{4\cdot 1} = 4\text{ cm}$, e infatti $4 + 4 = 8\text{ cm}$!</p>`
  },
  attenzione: String.raw`<p><strong>Correzione del quaderno (pag. 37):</strong> negli appunti compariva scritta la relazione $\sqrt{r_1} \cdot \sqrt{r_2} = \sqrt{r_3}$. Facciamo la prova del nove con $r_1 = 4$ e $r_2 = 4$: quella formula darebbe $\sqrt{r_3} = 2 \cdot 2 = 4$, cioè $r_3 = 16$ — un cerchio gigante che non può certo stare incastrato sotto due cerchi di raggio $4$! La formula vera è con i <strong>reciproci</strong>: $\frac{1}{\sqrt{r_3}} = \frac{1}{\sqrt{r_1}} + \frac{1}{\sqrt{r_2}}$, che dà correttamente $r_3 = 1$.</p>`
});
