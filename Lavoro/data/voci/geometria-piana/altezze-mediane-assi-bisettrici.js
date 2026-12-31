window.FORMULARIO_VOCE({
  id: "altezze-mediane-assi-bisettrici",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-fondamenti",
  titolo: "Altezze, mediane, assi e bisettrici",
  sottotitolo: "I quattro segmenti e rette notevoli di ogni triangolo spiegati da zero",
  paroleChiave: ["altezza", "mediana", "asse", "bisettrice", "segmenti notevoli", "punto medio", "perpendicolare"],
  formula: String.raw`\text{Altezza } (\perp) \quad | \quad \text{Mediana } (M) \quad | \quad \text{Asse } (\perp \text{ in } M) \quad | \quad \text{Bisettrice } (\tfrac{\alpha}{2})`,
  notaFormula: String.raw`Ogni triangolo ne ha 3 per tipo (una per ogni lato o angolo).`,
  diagramma: "segmenti-notevoli",
  partenza: String.raw`<p>All'interno (o a volte appena fuori) di un triangolo si possono tracciare quattro linee speciali che compaiono in quasi tutti i problemi di geometria. Il trucco per non confonderle mai è chiedere per ciascuna due sole cose: <strong>da dove parte?</strong> e <strong>cosa fa?</strong></p>`,
  spiegazione: String.raw`<div class="math-table-wrap"><table class="math-table"><thead><tr><th>Nome</th><th>Cos'è</th><th>Da dove parte</th><th>Cosa fa</th></tr></thead><tbody><tr><td><strong>Altezza</strong></td><td>Segmento</td><td>Dal vertice opposto</td><td>Cade <strong>perpendicolare</strong> ($90^\circ$) sul lato opposto (o sul suo prolungamento)</td></tr><tr><td><strong>Mediana</strong></td><td>Segmento</td><td>Dal vertice opposto</td><td>Arriva al <strong>punto medio</strong> $M$ del lato opposto (lo taglia a metà)</td></tr><tr><td><strong>Asse</strong> (di un lato)</td><td><strong>Retta</strong></td><td><em>Non</em> per forza dal vertice!</td><td>È <strong>perpendicolare</strong> ($90^\circ$) al lato e passa per il suo <strong>punto medio</strong> $M$</td></tr><tr><td><strong>Bisettrice</strong> (di un angolo)</td><td>Segmento / semiretta</td><td>Dal vertice dell'angolo</td><td>Taglia l'angolo esattamente in <strong>due angoli uguali</strong></td></tr></tbody></table></div><p>Ogni linea ha anche un "superpotere" geometrico facile da ricordare:</p><ul><li>L'<strong>altezza</strong> serve per l'area: $A = \frac{\text{base} \cdot \text{altezza}}{2}$.</li><li>La <strong>mediana</strong> divide il triangolo in <strong>due triangoli di uguale area</strong> (stessa base $\frac{b}{2}$ e stessa altezza!).</li><li>L'<strong>asse</strong> è formato da tutti i punti <strong>equidistanti dai due estremi</strong> del lato.</li><li>La <strong>bisettrice</strong> è formata da tutti i punti <strong>equidistanti dai due lati</strong> dell'angolo.</li></ul>`,
  titoloDimostrazione: "Quando queste quattro linee coincidono",
  dimostrazione: [
    {
      titolo: "Passo 1: Triangolo scaleno (tutte e 4 diverse)",
      testo: String.raw`In un triangolo scaleno generico, altezza, mediana, asse e bisettrice relative allo stesso lato sono quattro linee distinte. Nota in particolare che l'asse di un lato spesso passa lontano dal vertice opposto.`
    },
    {
      titolo: "Passo 2: Triangolo isoscele (coincidono sulla base)",
      testo: String.raw`In un triangolo isoscele ($AC = BC$), tracciando l'altezza $CH$ sulla base $AB$, si ottengono due triangoli rettangoli congruenti (criterio CI). Di conseguenza $AH = BH$ (quindi è <strong>mediana</strong> e anche <strong>asse</strong>!) e $\angle ACH = \angle BCH$ (quindi è anche <strong>bisettrice</strong>!). Su quel lato tutte e 4 coincidono in un'unica linea di simmetria.`
    },
    {
      titolo: "Passo 3: Triangolo equilatero (coincidono su tutti e 3 i lati)",
      testo: String.raw`Poiché un triangolo equilatero è isoscele rispetto a ciascuno dei suoi tre lati, su tutti e tre i lati altezza, mediana, asse e bisettrice coincidono perfettamente e hanno tutte la stessa lunghezza $h = \frac{\sqrt{3}}{2}l$.`
    }
  ],
  esempio: {
    testo: String.raw`In un triangolo $ABC$ hai la base $AB = 10\text{ cm}$ e l'altezza $CH = 6\text{ cm}$. Tracci la mediana $CM$ ($M$ punto medio di $AB$). Quali sono le aree dei due triangoli $ACM$ e $BCM$?`,
    svolgimento: String.raw`<p>Poiché $M$ è il punto medio di $AB$, le basi dei due triangolini sono uguali: $AM = MB = \frac{10}{2} = 5\text{ cm}$.</p><p>Inoltre hanno la <strong>stessa altezza</strong> $CH = 6\text{ cm}$ (la distanza di $C$ dalla retta $AB$ è sempre la stessa!). Quindi:</p><p>$$A_{ACM} = \frac{5 \cdot 6}{2} = 15\text{ cm}^2 \qquad \text{e} \qquad A_{BCM} = \frac{5 \cdot 6}{2} = 15\text{ cm}^2$$</p><p>Entrambe sono esattamente la metà dell'area totale ($\frac{10 \cdot 6}{2} = 30\text{ cm}^2$).</p>`
  },
  attenzione: String.raw`<p>L'errore più frequente è pensare che l'<strong>asse</strong> debba partire dal vertice opposto! No: l'asse guarda <em>solo</em> il lato (passa per il suo punto medio ed è perpendicolare ad esso). Inoltre, in un triangolo ottusangolo, due delle tre <strong>altezze</strong> cadono completamente fuori dal triangolo, sui prolungamenti dei lati.</p>`
});
