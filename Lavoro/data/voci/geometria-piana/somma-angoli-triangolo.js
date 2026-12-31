window.FORMULARIO_VOCE({
  id: "somma-angoli-triangolo",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-fondamenti",
  titolo: "Somma degli angoli del triangolo e angolo esterno",
  sottotitolo: "Perché in ogni triangolo gli angoli interni sommano sempre a 180 gradi",
  paroleChiave: ["somma", "angoli", "triangolo", "180", "angolo esterno", "dimostrazione", "parallela"],
  formula: String.raw`\alpha + \beta + \gamma = 180^\circ \qquad \text{e} \qquad \gamma_{\text{est}} = \alpha + \beta`,
  notaFormula: String.raw`In radianti: $\alpha + \beta + \gamma = \pi$. Ogni angolo esterno è uguale alla somma dei due interni non adiacenti.`,
  diagramma: "somma-angoli-triangolo",
  partenza: String.raw`<p>Puoi disegnare un triangolo enorme, microscopico, schiacciatissimo o perfettamente equilatero: se strappi i suoi tre angoli di carta e li appoggi uno accanto all'altro facendo combaciare le punte, formano <strong>sempre esattamente una linea dritta</strong>, cioè un angolo piatto di $180^\circ$.</p><p>Da questa stessa proprietà nasce anche il <strong>teorema dell'angolo esterno</strong>: se prolunghi un lato del triangolo oltre un vertice (diciamo $C$), l'angolo che si forma all'esterno non è un numero misterioso, ma semplicemente la somma degli altri due angoli interni.</p>`,
  spiegazione: String.raw`<p>Indichiamo con $\alpha, \beta, \gamma$ gli angoli interni nei vertici $A, B, C$. Il teorema garantisce due fatti collegati:</p><ul><li><strong>Somma interna costante:</strong> $\alpha + \beta + \gamma = 180^\circ$. Quindi se conosci 2 angoli, il terzo è subito $180^\circ - (\alpha + \beta)$.</li><li><strong>Angolo esterno:</strong> prolungando il lato $BC$ (o $AC$) oltre $C$, l'angolo esterno $\gamma_{\text{est}}$ adiacente a $\gamma$ soddisfa $\gamma_{\text{est}} = \alpha + \beta$. Di conseguenza, un angolo esterno è sempre <em>maggiore</em> di ciascuno dei due angoli interni non adiacenti ($\gamma_{\text{est}} > \alpha$ e $\gamma_{\text{est}} > \beta$).</li></ul>`,
  titoloDimostrazione: "Dimostrazione tracciando la parallela per il vertice C",
  dimostrazione: [
    {
      titolo: "Passo 1: Traccia la retta parallela alla base",
      testo: String.raw`Nel triangolo $ABC$ con angoli $\alpha$ (in $A$), $\beta$ (in $B$) e $\gamma$ (in $C$), traccia la retta $r$ passante per il vertice $C$ e <strong>parallela al lato $AB$</strong> ($r \parallel AB$).`
    },
    {
      titolo: "Passo 2: Trasporta gli angoli in alto",
      testo: String.raw`Guarda il lato $AC$ come una trasversale che taglia le parallele $AB$ e $r$: l'angolo che si forma tra $r$ e $AC$ (sul lato opposto a $B$) è <strong>alterno interno</strong> rispetto ad $\alpha$, quindi misura esattamente $\alpha$. Allo stesso modo, usando $BC$ come trasversale, l'angolo tra $r$ e $BC$ (sul lato opposto ad $A$) è alterno interno rispetto a $\beta$, quindi misura esattamente $\beta$.`
    },
    {
      titolo: "Passo 3: Somma lungo la linea dritta",
      testo: String.raw`Attorno al punto $C$, dallo stesso lato della retta $r$, ora si trovano affiancati esattamente $\alpha$, $\gamma$ e $\beta$. Poiché giacciono sulla stessa retta $r$, formano un angolo piatto: $$\alpha + \gamma + \beta = 180^\circ$$`
    },
    {
      titolo: "Passo 4: Ricava l'angolo esterno",
      testo: String.raw`L'angolo esterno $\gamma_{\text{est}}$ in $C$ è adiacente a $\gamma$ lungo il prolungamento del lato, quindi $\gamma_{\text{est}} + \gamma = 180^\circ$, cioè $\gamma_{\text{est}} = 180^\circ - \gamma$. Dal passo precedente sappiamo anche che $\alpha + \beta = 180^\circ - \gamma$. Confrontando le due uguaglianze segue subito $$\gamma_{\text{est}} = \alpha + \beta$$`
    }
  ],
  esempio: {
    testo: String.raw`In un triangolo $ABC$ sai che $\alpha = 48^\circ$ e $\beta = 73^\circ$. Calcola l'angolo interno $\gamma$ e l'angolo esterno $\gamma_{\text{est}}$.`,
    svolgimento: String.raw`<p><strong>Angolo interno $\gamma$:</strong> sottrai da $180^\circ$ la somma degli altri due:</p><p>$$\gamma = 180^\circ - (48^\circ + 73^\circ) = 180^\circ - 121^\circ = 59^\circ$$</p><p><strong>Angolo esterno $\gamma_{\text{est}}$:</strong> puoi calcolarlo direttamente con il teorema dell'angolo esterno:</p><p>$$\gamma_{\text{est}} = \alpha + \beta = 48^\circ + 73^\circ = 121^\circ$$</p><p>(Verifica rapida: $\gamma + \gamma_{\text{est}} = 59^\circ + 121^\circ = 180^\circ$.)</p>`
  },
  attenzione: String.raw`<p>Questo teorema vale nella <strong>geometria piana (euclidea)</strong>, cioè su un foglio piatto. Sulla superficie curva di una sfera (come il globo terrestre) un triangolo può avere somma degli angoli <em>maggiore</em> di $180^\circ$! Inoltre ricorda che l'angolo esterno è quello tra un lato e il <strong>prolungamento</strong> del lato vicino, non l'intero angolo esplementare $360^\circ - \gamma$.</p>`
});
