window.FORMULARIO_VOCE({
  id: "angoli-opposti-vertice",
  categoria: "geometria-piana",
  sottocategoria: "angoli-rette",
  titolo: "Angoli opposti al vertice",
  sottotitolo: "Quando due rette si incrociano, gli angoli uno di fronte all'altro sono uguali",
  paroleChiave: ["angoli", "opposti", "vertice", "rette", "incidenti", "congruenti", "dimostrazione", "supplementari"],
  formula: String.raw`\alpha \cong \gamma \qquad \text{e} \qquad \beta \cong \delta`,
  notaFormula: String.raw`Nati dall'incrocio di due rette: ciascuna coppia di angoli opposti ha la stessa ampiezza.`,
  diagramma: "opposti-vertice",
  partenza: String.raw`<p>Disegna una grande <strong>X</strong> con due rette che si tagliano in un punto $V$ (il vertice). Si formano quattro angoli: in senso orario chiamiamoli $\alpha$, $\beta$, $\gamma$ e $\delta$.</p><p>A occhio si vede subito che l'angolo di sinistra e quello di destra sembrano identici, così come quello sopra e quello sotto. Questi angoli "faccia a faccia", che hanno in comune solo il vertice e i lati sui prolungamenti l'uno dell'altro, si chiamano <strong>angoli opposti al vertice</strong>.</p>`,
  spiegazione: String.raw`<p>Il teorema dice che <strong>due angoli opposti al vertice sono sempre congruenti</strong> (cioè hanno esattamente la stessa misura, $\alpha = \gamma$ e $\beta = \delta$).</p><p>Non è una coincidenza del disegno: vale sempre, anche se inclini una delle due rette come vuoi. Il motivo sta tutto negli angoli supplementari da $180^\circ$ che stanno lungo ciascuna retta.</p>`,
  titoloDimostrazione: "Dimostrazione usando gli angoli supplementari",
  dimostrazione: [
    {
      titolo: "Passo 1: Guarda la prima retta",
      testo: String.raw`Gli angoli $\alpha$ e $\beta$ stanno appoggiati sulla stessa retta e formano insieme un angolo piatto. Quindi sono supplementari: $$\alpha + \beta = 180^\circ \implies \alpha = 180^\circ - \beta$$`
    },
    {
      titolo: "Passo 2: Guarda la seconda retta",
      testo: String.raw`Anche gli angoli $\gamma$ e $\beta$ (che sono vicini lungo l'altra retta) formano un angolo piatto, quindi anche loro sono supplementari: $$\gamma + \beta = 180^\circ \implies \gamma = 180^\circ - \beta$$`
    },
    {
      titolo: "Passo 3: Confronta i due risultati",
      testo: String.raw`Sia $\alpha$ sia $\gamma$ sono uguali alla stessa quantità ($180^\circ - \beta$): se togli lo stesso angolo $\beta$ da $180^\circ$, ottieni per forza lo stesso resto! Dunque $\alpha = \gamma$, cioè $\alpha \cong \gamma$. Con lo stesso identico ragionamento (usando $\alpha$ al posto di $\beta$) si dimostra che $\beta \cong \delta$.`
    }
  ],
  esempio: {
    testo: String.raw`Due rette si incrociano formando un angolo $\alpha = 42^\circ$. Trova gli altri tre angoli $\beta, \gamma, \delta$.`,
    svolgimento: String.raw`<p>L'angolo $\gamma$ è opposto al vertice ad $\alpha$, quindi è subito uguale: $\gamma = 42^\circ$.</p><p>L'angolo $\beta$ è adiacente (supplementare) ad $\alpha$, quindi $\beta = 180^\circ - 42^\circ = 138^\circ$.</p><p>Infine $\delta$ è opposto al vertice a $\beta$, quindi $\delta = 138^\circ$. Verifica: $42^\circ + 138^\circ + 42^\circ + 138^\circ = 360^\circ$.</p>`
  },
  attenzione: String.raw`<p>Due angoli opposti al vertice si formano solo quando le due linee sono <strong>rette che continuano dritte</strong>. Se due angoli si toccano per la punta ma i lati sono piegati (come in due triangoli appoggiati a caso), non è detto che siano congruenti.</p>`
});
