window.FORMULARIO_VOCE({
  id: "pentagono-aureo",
  categoria: "poligoni-cerchio",
  sottocategoria: "poligoni",
  titolo: "Pentagono regolare e sezione aurea",
  sottotitolo: "Il rapporto tra diagonale e lato vale esattamente il numero aureo φ",
  paroleChiave: ["pentagono", "sezione aurea", "phi", "diagonale", "lato", "triangoli simili"],
  formula: String.raw`\frac{d}{l} = \phi = \frac{1+\sqrt{5}}{2} \approx 1{,}618`,
  notaFormula: String.raw`Da cui $d = \phi \cdot l$ e $l = \frac{d}{\phi} = (\phi - 1)\cdot d$.`,
  diagramma: "pentagono-aureo",
  partenza: String.raw`<p>Nel pentagono regolare compare spontaneamente uno dei numeri più famosi di tutta la matematica: la <strong>sezione aurea</strong> $\phi \approx 1{,}618$. Se misuri una qualsiasi diagonale $d$ e la dividi per il lato $l$, ottieni sempre $\frac{1+\sqrt{5}}{2}$ (quaderno, pag. 26)!</p>`,
  spiegazione: String.raw`<p>Conoscendo il lato $l$ di un pentagono regolare puoi trovare subito la lunghezza della diagonale moltiplicando per $\phi \approx 1{,}618$ (cioè circa il $61{,}8\%$ in più rispetto al lato).</p>
<p>Una proprietà curiosa del numero aureo $\phi$ è che soddisfa $\phi^2 = \phi + 1$ e $\frac{1}{\phi} = \phi - 1 \approx 0{,}618$. Ecco perché per ricavare il lato dalla diagonale puoi fare direttamente $l \approx 0{,}618 \cdot d$!</p>`,
  titoloDimostrazione: "Dimostrazione con i triangoli simili 36°-72°-72°",
  dimostrazione: [
    {
      titolo: "Passo 1: Trova gli angoli del pentagono e delle sue diagonali",
      testo: String.raw`Ogni angolo interno del pentagono regolare $ABCDE$ misura $\frac{(5-2)\cdot 180^\circ}{5} = 108^\circ$. Traccia le diagonali $AC$, $AD$ e $BD$, e chiama $Q$ il punto in cui $AC$ e $BD$ si incrociano.`
    },
    {
      titolo: "Passo 2: Individua il triangolo grande 36°-72°-72°",
      testo: String.raw`Il triangolo isoscele $\triangle ABC$ ha angolo al vertice $108^\circ$ e angoli alla base di $\frac{180^\circ - 108^\circ}{2} = 36^\circ$. Lo stesso vale per $\triangle AED$ e $\triangle BCD$. Togliendo i due angoli da $36^\circ$ all'angolo di $108^\circ$ in $A$, resta $\angle CAD = 36^\circ$. Quindi il triangolo isoscele $\triangle ACD$ ha lati $AC = AD = d$, base $CD = l$ e angoli $36^\circ, 72^\circ, 72^\circ$.`
    },
    {
      titolo: "Passo 3: Individua il triangolo piccolo simile 36°-72°-72°",
      testo: String.raw`Nel triangolo $\triangle QCD$ l'angolo in $C$ è $108^\circ - 36^\circ = 72^\circ$ e l'angolo in $D$ è $36^\circ$ (da $\triangle BCD$), quindi anche l'angolo in $Q$ vale $180^\circ - 72^\circ - 36^\circ = 72^\circ$. Così $\triangle QCD$ è simile a $\triangle ACD$ (entrambi $36^\circ$-$72^\circ$-$72^\circ$) ed è isoscele con $QD = CD = l$. Inoltre in $\triangle AQD$ gli angoli in $A$ e in $D$ valgono entrambi $36^\circ$ (con $\angle AQD = 108^\circ$), quindi $AQ = QD = l$. Ne segue che $QC = AC - AQ = d - l$.`
    },
    {
      titolo: "Passo 4: Imposta la proporzione e risolvi l'equazione",
      testo: String.raw`Nei due triangoli simili $\triangle ACD$ e $\triangle QCD$, il rapporto tra lato lungo e base è lo stesso: $\frac{d}{l} = \frac{l}{d-l}$. Chiamando $x = \frac{d}{l}$, la proporzione diventa $x = \frac{1}{x-1}$, cioè $x^2 - x - 1 = 0$. Con la formula risolutiva: $x = \frac{1 \pm \sqrt{1 + 4}}{2} = \frac{1 \pm \sqrt{5}}{2}$. Poiché un rapporto di lunghezze è positivo, resta $\phi = \frac{1+\sqrt{5}}{2} \approx 1{,}618$.`
    }
  ],
  esempio: {
    testo: String.raw`Un pentagono regolare ha il lato lungo $l = 6\text{ cm}$. Quanto misura la sua diagonale?`,
    svolgimento: String.raw`<p>Moltiplichiamo il lato per il numero aureo:</p><p>$d = \frac{1+\sqrt{5}}{2} \cdot 6 = 3(1+\sqrt{5})\text{ cm} \approx 3 \cdot 3{,}236 \approx 9{,}71\text{ cm}$.</p><p>Verifica veloce: $\frac{d}{l} \approx \frac{9{,}71}{6} \approx 1{,}618$, e anche $\frac{l}{d-l} \approx \frac{6}{3{,}71} \approx 1{,}617$ (piccola differenza dovuta solo all'arrotondamento).</p>`
  },
  attenzione: String.raw`<p>Non confondere il rapporto $\frac{d}{l} = \frac{1+\sqrt{5}}{2} \approx 1{,}618$ con l'inverso $\frac{l}{d} = \frac{\sqrt{5}-1}{2} \approx 0{,}618$! Il trucco per non sbagliare mai è ovvio: la diagonale è <strong>più lunga</strong> del lato, quindi $d/l$ deve essere maggiore di $1$ (cioè $1{,}618$, con il segno $+$ davanti a $\sqrt{5}$).</p>`
});
