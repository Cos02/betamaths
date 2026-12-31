window.FORMULARIO_VOCE({
  id: "triangolo-18-72-90",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-notevoli",
  titolo: "Triangolo rettangolo 18°-72°-90°",
  sottotitolo: "Il triangolo segreto legato al pentagono regolare e alla sezione aurea",
  paroleChiave: ["18", "72", "90", "36", "sezione aurea", "triangolo aureo", "pentagono", "radice di 5", "sin 18"],
  formula: String.raw`c_1 = i\,\frac{\sqrt{5}-1}{4} \qquad \text{e} \qquad c_2 = i\,\frac{\sqrt{10+2\sqrt{5}}}{4}`,
  notaFormula: String.raw`Con ipotenusa $i$: $c_1$ è il cateto minore (opposto a $18^\circ$), $c_2$ è il cateto maggiore (opposto a $72^\circ$).`,
  diagramma: "triangolo-18-72-90",
  partenza: String.raw`<p>Di solito a scuola si memorizzano subito i triangoli $30^\circ\text{-}60^\circ\text{-}90^\circ$ e $45^\circ\text{-}45^\circ\text{-}90^\circ$. Quello da $18^\circ\text{-}72^\circ\text{-}90^\circ$ sembra molto più strano a prima vista, eppure compare ovunque ci sia un <strong>pentagono regolare</strong> o una stella a cinque punte!</p><p>Il bello è che non serve affatto impararlo a memoria alla cieca: viene fuori da un trucco geniale che usa il <strong>triangolo aureo</strong> ($36^\circ\text{-}72^\circ\text{-}72^\circ$) e la sola similitudine dei triangoli.</p>`,
  spiegazione: String.raw`<p>Se raddoppi un triangolo $18^\circ\text{-}72^\circ\text{-}90^\circ$ lungo il cateto maggiore $c_2$, ottieni un triangolo isoscele con angolo al vertice $36^\circ$ e angoli alla base $72^\circ$ — esattamente lo spicchio di una punta del pentagramma! I suoi lati stanno in rapporto aureo.</p><ul><li>Cateto opposto a $18^\circ$ (che dà anche il valore esatto di $\sin 18^\circ = \cos 72^\circ$): $$c_1 = i\,\frac{\sqrt{5}-1}{4} \approx 0{,}309\,i$$</li><li>Cateto opposto a $72^\circ$ (che dà anche il valore esatto di $\cos 18^\circ = \sin 72^\circ$): $$c_2 = i\,\frac{\sqrt{10+2\sqrt{5}}}{4} \approx 0{,}951\,i$$</li></ul><p>Nota come $\frac{\sqrt{5}-1}{2} \approx 0{,}618$ sia proprio il celebre rapporto aureo inverso ($\frac{1}{\varphi}$): $c_1$ è la metà di quella frazione dell'ipotenusa!</p>`,
  titoloDimostrazione: "Dimostrazione con il triangolo aureo (36°-72°-72°), bisettrice e triangoli simili",
  dimostrazione: [
    {
      titolo: "Passo 1: Costruisci il triangolo aureo",
      testo: String.raw`Prendi il triangolo isoscele $ABC$ con lati obliqui $AB = AC = i$, angolo al vertice $\angle A = 36^\circ$ e angoli alla base $\angle B = \angle C = 72^\circ$. Chiamiamo $x = BC$ la base. Tracciando l'altezza da $A$ lo tagli in due triangoli $18^\circ\text{-}72^\circ\text{-}90^\circ$ identici: ciascuno ha ipotenusa $i$ e cateto minore $c_1 = \frac{x}{2}$.`
    },
    {
      titolo: "Passo 2: Traccia la bisettrice di B e scopri due triangoli isosceli",
      testo: String.raw`Traccia la bisettrice $BD$ dell'angolo $\angle B = 72^\circ$ ($D \in AC$). Essa lo taglia in due angoli da $36^\circ$: $\angle ABD = \angle DBC = 36^\circ$. Guarda ora i due triangolini che si formano:<ul><li>In $\triangle ABD$, hai $\angle A = 36^\circ$ e $\angle ABD = 36^\circ$: quindi è <strong>isoscele</strong> e $AD = BD$.</li><li>In $\triangle BCD$, l'angolo mancante è $\angle BDC = 180^\circ - 36^\circ - 72^\circ = 72^\circ = \angle C$: quindi anche $\triangle BCD$ è <strong>isoscele</strong> e $BD = BC = x$!</li></ul>Di conseguenza $AD = BD = BC = x$, e il pezzetto rimasto sul lato $AC$ vale $DC = i - x$.`
    },
    {
      titolo: "Passo 3: Usa la similitudine e risolvi l'equazione per x",
      testo: String.raw`Il triangolino $\triangle BCD$ ha angoli $36^\circ\text{-}72^\circ\text{-}72^\circ$, identici a quelli del triangolo grande $\triangle ABC$! Quindi $\triangle ABC \sim \triangle BCD$. Mettendo in rapporto lato obliquo e base nei due triangoli: $$\frac{AB}{BC} = \frac{BC}{DC} \implies \frac{i}{x} = \frac{x}{i - x}$$ Moltiplicando in croce otteniamo $x^2 = i(i - x)$, cioè $x^2 + ix - i^2 = 0$. Con la formula risolutiva (tenendo la soluzione positiva, visto che $x$ è una lunghezza): $$x = \frac{-i + \sqrt{i^2 + 4i^2}}{2} = i\,\frac{\sqrt{5}-1}{2}$$`
    },
    {
      titolo: "Passo 4: Dimezza per c₁ e usa Pitagora per c₂",
      testo: String.raw`Poiché $c_1 = \frac{x}{2}$, otteniamo subito: $$c_1 = i\,\frac{\sqrt{5}-1}{4}$$ Ora troviamo $c_2$ con il teorema di Pitagora: $$c_2^2 = i^2 - c_1^2 = i^2\left(1 - \frac{(\sqrt{5}-1)^2}{16}\right) = i^2\left(1 - \frac{5 - 2\sqrt{5} + 1}{16}\right) = i^2\,\frac{16 - 6 + 2\sqrt{5}}{16} = i^2\,\frac{10 + 2\sqrt{5}}{16}$$ Estraendo la radice quadrata otteniamo: $$c_2 = i\,\frac{\sqrt{10+2\sqrt{5}}}{4}$$`
    }
  ],
  esempio: {
    testo: String.raw`Un triangolo rettangolo $18^\circ\text{-}72^\circ\text{-}90^\circ$ ha ipotenusa $i = 8\text{ cm}$. Calcola i valori esatti (e approssimati) dei due cateti.`,
    svolgimento: String.raw`<p><strong>Cateto minore $c_1$ (opposto a $18^\circ$):</strong></p><p>$$c_1 = 8 \cdot \frac{\sqrt{5}-1}{4} = 2(\sqrt{5}-1)\text{ cm} \approx 2(2{,}236 - 1) \approx 2{,}47\text{ cm}$$</p><p><strong>Cateto maggiore $c_2$ (opposto a $72^\circ$):</strong></p><p>$$c_2 = 8 \cdot \frac{\sqrt{10+2\sqrt{5}}}{4} = 2\sqrt{10+2\sqrt{5}}\text{ cm} \approx 2 \cdot 3{,}804 \approx 7{,}61\text{ cm}$$</p><p>(Verifica rapida con Pitagora: $2{,}47^2 + 7{,}61^2 \approx 6{,}10 + 57{,}91 = 64{,}01 \approx 8^2$!)</p>`
  },
  attenzione: String.raw`<p>Attento a <strong>non</strong> semplificare $\sqrt{10 + 2\sqrt{5}}$ come se fosse $\sqrt{10} + \sqrt{2\sqrt{5}}$: non si può spezzare una radice su una somma! Lascia il radicale doppio così com'è, ed eventualmente fai attenzione a controllare il segno: in $c_1$ c'è il <strong>meno</strong> ($\sqrt{5} - 1$), in $c_2$ c'è il <strong>più</strong> ($10 + 2\sqrt{5}$).</p>`
});
