window.FORMULARIO_VOCE({
  id: "triangolo-30-60-90",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-notevoli",
  titolo: "Triangolo rettangolo 30°-60°-90°",
  sottotitolo: "La classica squadra stretta: esattamente la metà di un triangolo equilatero",
  paroleChiave: ["30", "60", "90", "triangolo rettangolo", "notevole", "squadra", "radice di 3", "equilatero"],
  formula: String.raw`c_1 = \frac{i}{2} \qquad \text{e} \qquad c_2 = \frac{\sqrt{3}}{2}\,i = c_1\sqrt{3}`,
  notaFormula: String.raw`Con ipotenusa $i$: $c_1$ è il cateto minore (opposto a $30^\circ$), $c_2$ è il cateto maggiore (opposto a $60^\circ$).`,
  diagramma: "triangolo-30-60-90",
  partenza: String.raw`<p>Hai presente la squadra lunga e appuntita dell'astuccio? Ha angoli di $30^\circ$, $60^\circ$ e $90^\circ$. È un triangolo così comodo che, appena conosci <strong>un solo lato qualsiasi</strong>, puoi ricavare gli altri due a mente senza bisogno della calcolatrice!</p><p>Il segreto è uno solo: questo triangolo non è altro che un <strong>triangolo equilatero tagliato perfettamente a metà</strong>.</p>`,
  spiegazione: String.raw`<p>I tre lati stanno sempre nel rapporto fisso <strong>$1 : \sqrt{3} : 2$</strong> (dal più corto al più lungo):</p><div class="math-table-wrap"><table class="math-table"><thead><tr><th>Dato che conosci</th><th>Cateto minore $c_1$ (opp. $30^\circ$)</th><th>Cateto maggiore $c_2$ (opp. $60^\circ$)</th><th>Ipotenusa $i$ (opp. $90^\circ$)</th></tr></thead><tbody><tr><td>Ipotenusa $i$</td><td>$\frac{i}{2}$</td><td>$\frac{\sqrt{3}}{2}\,i$</td><td>$i$</td></tr><tr><td>Cateto minore $c_1$</td><td>$c_1$</td><td>$c_1\sqrt{3}$</td><td>$2c_1$</td></tr><tr><td>Cateto maggiore $c_2$</td><td>$\frac{c_2}{\sqrt{3}} = \frac{\sqrt{3}}{3}\,c_2$</td><td>$c_2$</td><td>$\frac{2c_2}{\sqrt{3}} = \frac{2\sqrt{3}}{3}\,c_2$</td></tr></tbody></table></div><p>Come ricordare chi è opposto a chi? L'angolo più piccolo ($30^\circ$) ha di fronte il lato più corto ($1$); l'angolo di mezzo ($60^\circ$) il lato di mezzo ($\sqrt{3} \approx 1{,}73$); l'angolo più grande ($90^\circ$) il lato più lungo ($2$).</p>`,
  titoloDimostrazione: "Dimostrazione raddoppiando il triangolo in un equilatero",
  dimostrazione: [
    {
      titolo: "Passo 1: Raddoppia lungo il cateto maggiore",
      testo: String.raw`Prendi il triangolo rettangolo $ABC$ con angoli $30^\circ$ in $A$, $60^\circ$ in $B$ e $90^\circ$ in $C$ (ipotenusa $AB = i$). Ribaltalo come in uno specchio attorno al cateto maggiore $AC$: si forma un triangolo grande $ABD$ con angoli $30^\circ + 30^\circ = 60^\circ$ in $A$, $60^\circ$ in $B$ e $60^\circ$ in $D$.`
    },
    {
      titolo: "Passo 2: Trova il cateto minore",
      testo: String.raw`Avendo tutti e tre gli angoli da $60^\circ$, il triangolo $ABD$ è <strong>equilatero</strong>! Quindi tutti i suoi lati misurano $i$, compresa la base $BD$. Poiché $C$ è il punto medio di $BD$, il cateto minore $c_1 = BC$ è esattamente la metà dell'ipotenusa: $$c_1 = \frac{i}{2}$$`
    },
    {
      titolo: "Passo 3: Ricava il cateto maggiore con Pitagora",
      testo: String.raw`Ora applica il teorema di Pitagora al triangolo originale $ABC$: $$c_2^2 = i^2 - c_1^2 = i^2 - \left(\frac{i}{2}\right)^2 = i^2 - \frac{i^2}{4} = \frac{3}{4}\,i^2$$ Estraendo la radice quadrata (le lunghezze sono positive): $$c_2 = \frac{\sqrt{3}}{2}\,i$$ E siccome $c_1 = \frac{i}{2}$, vedi subito anche che $c_2 = c_1\sqrt{3}$!`
    }
  ],
  esempio: {
    testo: String.raw`Un triangolo rettangolo ha un angolo di $30^\circ$ e l'ipotenusa lunga $i = 10\text{ cm}$. Calcola i due cateti e l'area.`,
    svolgimento: String.raw`<p>Il cateto opposto a $30^\circ$ è metà ipotenusa: $c_1 = \frac{10}{2} = 5\text{ cm}$.</p><p>Il cateto opposto a $60^\circ$ è $c_1\sqrt{3}$: $c_2 = \frac{\sqrt{3}}{2}\cdot 10 = 5\sqrt{3}\text{ cm} \approx 8{,}66\text{ cm}$.</p><p>L'area è: $A = \frac{c_1 \cdot c_2}{2} = \frac{5 \cdot 5\sqrt{3}}{2} = \frac{25\sqrt{3}}{2}\text{ cm}^2 \approx 21{,}65\text{ cm}^2$.</p>`
  },
  attenzione: String.raw`<p>Attento a <strong>non scambiare</strong> i due cateti! Se conosci l'ipotenusa $i = 10$, il cateto più corto è $5$, non $5\sqrt{3} \approx 8{,}66$. In più, moltiplicare per $\sqrt{3}$ serve per passare dal cateto <em>corto</em> a quello <em>lungo</em>; se devi tornare indietro (dal lungo al corto), devi <strong>dividere</strong> per $\sqrt{3}$ (cioè moltiplicare per $\frac{\sqrt{3}}{3}$).</p>`
});
