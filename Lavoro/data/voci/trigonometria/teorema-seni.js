window.FORMULARIO_VOCE({
  id: "teorema-seni",
  categoria: "trigonometria",
  sottocategoria: "teoremi-triangoli-trig",
  titolo: "Teorema dei seni",
  sottotitolo: "In qualsiasi triangolo il rapporto tra ogni lato e il seno dell'angolo opposto è costante e vale 2R",
  paroleChiave: ["teorema dei seni", "seni", "2R", "diametro", "raggio circoscritto", "abc/4A", "triangolo qualsiasi"],
  formula: String.raw`\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R`,
  notaFormula: String.raw`Dove $a, b, c$ sono i lati opposti rispettivamente ad $\alpha, \beta, \gamma$, e $R$ è il raggio della circonferenza circoscritta ($R = \frac{abc}{4A}$).`,
  diagramma: "triangolo-generico-trig",
  partenza: String.raw`<p>Quando un triangolo <strong>non è rettangolo</strong>, non puoi più usare direttamente Pitagora né $\sin = \frac{\text{opp}}{\text{ip}}$. Il <strong>teorema dei seni</strong> è il primo grande passepartout per risolvere <em>qualsiasi</em> triangolo!</p><p>Esprime un'armonia bellissima: più grande è un angolo (cioè più grande è il suo seno), più lungo è il lato di fronte — e il rapporto tra lato e seno dell'angolo opposto è <strong>sempre uguale al diametro $2R$</strong> del cerchio che passa per i tre vertici.</p>`,
  spiegazione: String.raw`<p><strong>Quando conviene usarlo?</strong> Ogni volta che conosci almeno <strong>una coppia completa "lato + angolo opposto"</strong> (ad es. conosci $a$ e $\alpha$) più un altro dato (un secondo angolo oppure un secondo lato):</p><ul><li>Se conosci <strong>2 angoli e 1 lato</strong>: trovi subito il 3° angolo da $180^\circ$ e poi gli altri due lati con il teorema dei seni (soluzione unica!).</li><li>Se conosci <strong>2 lati e l'angolo opposto a uno di essi</strong>: trovi il seno dell'altro angolo (attento al caso ambiguo: un seno positivo corrisponde sia ad $\alpha$ sia a $180^\circ - \alpha$!).</li></ul><p><strong>Legame magico con l'area e il raggio circoscritto $R$:</strong> l'area di qualsiasi triangolo è $A = \frac{1}{2}ab\sin\gamma$. Poiché dal teorema dei seni sappiamo che $\sin\gamma = \frac{c}{2R}$, sostituendo otteniamo:</p><p>$$A = \frac{1}{2}ab \cdot \frac{c}{2R} = \frac{abc}{4R} \qquad \Longleftrightarrow \qquad R = \frac{abc}{4A}$$</p><p>È una formula comodissima per trovare il raggio del cerchio circoscritto conoscendo solo i tre lati (usando prima Erone per $A$!).</p>`,
  titoloDimostrazione: "Dimostrazione in due mosse: altezza e angolo inscritto",
  dimostrazione: [
    {
      titolo: "Passo 1: Uguaglia i tre rapporti usando l'altezza",
      testo: String.raw`Traccia l'altezza $h_c = CH$ relativa alla base $c = AB$. Guarda i due triangoli rettangoli $ACH$ e $BCH$: in entrambi puoi scrivere l'altezza usando il seno! $$h_c = b\sin\alpha \qquad \text{e} \qquad h_c = a\sin\beta$$ (Funziona anche se $\alpha$ è ottuso, perché $h_c = b\sin(180^\circ - \alpha) = b\sin\alpha$!) Uguagliando le due espressioni di $h_c$ si ha $b\sin\alpha = a\sin\beta$, e dividendo per $\sin\alpha\sin\beta$: $$\frac{a}{\sin\alpha} = \frac{b}{\sin\beta}$$ Ripetendo il trucco con un'altra altezza si ottiene anche l'uguaglianza con $\frac{c}{\sin\gamma}$.`
    },
    {
      titolo: "Passo 2: Dimostra che il rapporto vale esattamente 2R",
      testo: String.raw`Disegna la circonferenza circoscritta al triangolo $ABC$ (centro $O$, raggio $R$). Dal vertice $B$ traccia il <strong>diametro</strong> $BD = 2R$ e collega $D$ con $C$. Il triangolo $BCD$ è inscritto in una semicirconferenza, quindi ha l'angolo retto in $C$ ($\angle BCD = 90^\circ$)!<ul><li>Se $\alpha$ è <strong>acuto</strong>, gli angoli alla circonferenza $\angle BDC$ e $\angle BAC = \alpha$ insistono sullo stesso arco $BC$, quindi sono uguali: $\angle BDC = \alpha$.</li><li>Nel triangolo rettangolo $BCD$, il cateto opposto a $\angle BDC$ è proprio $a = BC$, e l'ipotenusa è il diametro $BD = 2R$: quindi $a = 2R\sin\alpha$, cioè $$\frac{a}{\sin\alpha} = 2R$$</li></ul>(Se $\alpha$ è ottuso, il quadrilatero $ABDC$ è inscritto nel cerchio quindi $\angle BDC = 180^\circ - \alpha$, il cui seno coincide comunque con $\sin\alpha$! Se $\alpha = 90^\circ$, allora $a = 2R$ e $\sin 90^\circ = 1$, quindi vale ancora $\frac{a}{\sin\alpha} = 2R$.)`
    }
  ],
  esempio: {
    testo: String.raw`Nel triangolo $ABC$ sai che $a = 10\text{ cm}$, $\alpha = 30^\circ$ e $\beta = 45^\circ$. Trova il lato $b$ e il raggio $R$ della circonferenza circoscritta.`,
    svolgimento: String.raw`<p><strong>Lato $b$:</strong> applichiamo $\frac{a}{\sin\alpha} = \frac{b}{\sin\beta}$:</p><p>$$\frac{10}{\sin 30^\circ} = \frac{b}{\sin 45^\circ} \implies \frac{10}{1/2} = \frac{b}{\sqrt{2}/2} \implies 20 = \frac{b}{\sqrt{2}/2} \implies b = 20 \cdot \frac{\sqrt{2}}{2} = 10\sqrt{2}\text{ cm} \approx 14{,}14\text{ cm}$$</p><p><strong>Raggio circoscritto $R$:</strong> usiamo $\frac{a}{\sin\alpha} = 2R$: $$2R = \frac{10}{1/2} = 20 \implies R = 10\text{ cm}$$</p><p>(E come bonus, se hai il triangolo 13-14-15 con area $A = 84$, la formula $R = \frac{abc}{4A} = \frac{13\cdot 14\cdot 15}{4\cdot 84} = \frac{2730}{336} = 8{,}125\text{ cm}$ ti dà subito il raggio senza calcolare nemmeno un angolo!)</p>`
  },
  attenzione: String.raw`<p>Stai attento al <strong>caso ambiguo</strong> quando usi il teorema dei seni per trovare un <em>angolo</em>! Se ottieni ad esempio $\sin\beta = \frac{1}{2}$, ci sono due angoli tra $0^\circ$ e $180^\circ$ con quel seno: $\beta_1 = 30^\circ$ e $\beta_2 = 150^\circ$. Controlla sempre se $\alpha + \beta_2 < 180^\circ$: se ci sta, esistono due triangoli possibili! Inoltre ricorda di non dimenticare il fattore <strong>2</strong> in $2R$ (è il <em>diametro</em>, non il raggio!).</p>`
});
