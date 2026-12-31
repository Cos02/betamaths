window.FORMULARIO_VOCE({
  id: "lunghezza-corda",
  categoria: "trigonometria",
  sottocategoria: "teoremi-triangoli-trig",
  titolo: "Teorema della corda",
  sottotitolo: "Calcolare la lunghezza di una corda sia con il seno dell'angolo a metà sia con Carnot",
  paroleChiave: ["corda", "teorema della corda", "circonferenza", "raggio", "angolo al centro", "carnot", "seno"],
  formula: String.raw`c = 2r\sin\frac{\alpha}{2} = \sqrt{2r^2 - 2r^2\cos\alpha}`,
  notaFormula: String.raw`Dove $r$ è il raggio della circonferenza e $\alpha$ è l'<strong>angolo al centro</strong> sotteso dalla corda (se usi l'angolo alla circonferenza $\beta = \frac{\alpha}{2}$, vale $c = 2r\sin\beta$).`,
  diagramma: "corda-cerchio",
  partenza: String.raw`<p>Una <strong>corda</strong> è un segmento che unisce due punti $A$ e $B$ sulla circonferenza. Se conosci il raggio $r$ e l'apertura dell'angolo al centro $\alpha = \angle AOB$, puoi trovare subito quanto è lunga la corda $c = AB$ in due modi diversi: uno super rapido col <strong>seno</strong> e uno che nasce direttamente dal <strong>teorema di Carnot</strong>.</p><p>Ancora più bello: anche se sembrano completamente diverse, le due formule danno sempre <strong>lo stesso identico numero</strong>!</p>`,
  spiegazione: String.raw`<p>Unisci gli estremi $A$ e $B$ della corda con il centro $O$: si forma un <strong>triangolo isoscele</strong> $OAB$ con due lati uguali al raggio ($OA = OB = r$) e l'angolo al vertice $\alpha$.</p><div class="math-table-wrap"><table class="math-table"><thead><tr><th>Formula</th><th>Espressione</th><th>Quando è più comoda</th></tr></thead><tbody><tr><td><strong>Forma col seno</strong></td><td>$c = 2r\sin\frac{\alpha}{2}$ (oppure $2r\sin\beta$ con $\beta$ alla circonferenza)</td><td>Più corta e veloce, perfetta se conosci $\frac{\alpha}{2}$ o $\beta$</td></tr><tr><td><strong>Forma di Carnot</strong></td><td>$c = \sqrt{2r^2 - 2r^2\cos\alpha} = r\sqrt{2(1 - \cos\alpha)}$</td><td>Diretta se hai già $\cos\alpha$ senza dover dimezzare l'angolo</td></tr></tbody></table></div><p><strong>Casi speciali da verificare a mente:</strong></p><ul><li>Se $\alpha = 0^\circ$: $c = 2r\sin 0^\circ = 0$ (i due punti coincidono).</li><li>Se $\alpha = 60^\circ$: $c = 2r\sin 30^\circ = 2r \cdot \frac{1}{2} = r$ (il triangolo $OAB$ è equilatero!).</li><li>Se $\alpha = 180^\circ$: $c = 2r\sin 90^\circ = 2r$ (la corda più lunga possibile: il <strong>diametro</strong>!).</li></ul>`,
  titoloDimostrazione: "Come si ricavano entrambe — e la prova che sono identiche!",
  dimostrazione: [
    {
      titolo: "Passo 1: Ricava la forma col seno (triangolo isoscele dimezzato)",
      testo: String.raw`Nel triangolo isoscele $OAB$ ($OA = OB = r$), traccia l'altezza $OH$ relativa alla corda $AB$. Essendo isoscele, $OH$ è anche bisettrice e mediana: quindi taglia l'angolo al centro a metà ($\angle AOH = \frac{\alpha}{2}$) e taglia la corda a metà ($AH = \frac{c}{2}$). Nel triangolo rettangolo $OAH$ (ipotenusa $r$): $$\frac{c}{2} = r\sin\frac{\alpha}{2} \implies c = 2r\sin\frac{\alpha}{2}$$`
    },
    {
      titolo: "Passo 2: Ricava la forma di Carnot (triangolo OAB intero)",
      testo: String.raw`Applica direttamente il teorema del coseno (Carnot) al triangolo $OAB$, dove i due lati adiacenti ad $\alpha$ sono entrambi lunghi $r$: $$c^2 = r^2 + r^2 - 2\cdot r\cdot r\cos\alpha = 2r^2 - 2r^2\cos\alpha$$ Estraendo la radice quadrata: $$c = \sqrt{2r^2 - 2r^2\cos\alpha} = r\sqrt{2(1 - \cos\alpha)}$$`
    },
    {
      titolo: "Passo 3: Dimostra che le due formule sono esattamente identiche!",
      testo: String.raw`Usa la formula di addizione del coseno per scrivere $\cos\alpha = \cos\left(\frac{\alpha}{2} + \frac{\alpha}{2}\right)$: $$\cos\alpha = \cos^2\frac{\alpha}{2} - \sin^2\frac{\alpha}{2}$$ Dalla relazione fondamentale sappiamo che $\cos^2\frac{\alpha}{2} = 1 - \sin^2\frac{\alpha}{2}$, quindi sostituendo: $$\cos\alpha = 1 - 2\sin^2\frac{\alpha}{2} \implies 1 - \cos\alpha = 2\sin^2\frac{\alpha}{2}$$ Inserisci ora questa uguaglianza dentro la radice di Carnot: $$\sqrt{2r^2(1 - \cos\alpha)} = \sqrt{2r^2 \cdot 2\sin^2\frac{\alpha}{2}} = \sqrt{4r^2\sin^2\frac{\alpha}{2}} = 2r\left|\sin\frac{\alpha}{2}\right|$$ Poiché per una corda vale $0^\circ \le \alpha \le 360^\circ$, l'angolo metà sta in $0^\circ \le \frac{\alpha}{2} \le 180^\circ$, dove il seno è sempre $\ge 0$! Quindi il valore assoluto sparisce e ritroviamo esattamente: $$c = 2r\sin\frac{\alpha}{2}$$`
    }
  ],
  esempio: {
    testo: String.raw`In una circonferenza di raggio $r = 10\text{ cm}$, calcola la lunghezza della corda sottesa da un angolo al centro $\alpha = 120^\circ$ usando <strong>entrambe</strong> le formule.`,
    svolgimento: String.raw`<p><strong>Metodo 1 (seno):</strong> $\frac{\alpha}{2} = 60^\circ$, quindi:</p><p>$$c = 2 \cdot 10 \cdot \sin 60^\circ = 20 \cdot \frac{\sqrt{3}}{2} = 10\sqrt{3}\text{ cm} \approx 17{,}32\text{ cm}$$</p><p><strong>Metodo 2 (Carnot):</strong> sappiamo che $\cos 120^\circ = -\frac{1}{2}$, quindi:</p><p>$$c = \sqrt{2\cdot 10^2 - 2\cdot 10^2 \cdot \left(-\frac{1}{2}\right)} = \sqrt{200 + 100} = \sqrt{300} = 10\sqrt{3}\text{ cm} \approx 17{,}32\text{ cm}$$</p><p>Risultato identico al centesimo!</p>`
  },
  attenzione: String.raw`<p>L'errore più frequente è <strong>confondere l'angolo al centro $\alpha$ con l'angolo alla circonferenza $\beta$</strong>! Ricorda che $\alpha = 2\beta$ (l'angolo al centro è il doppio): quindi se il problema ti dà l'angolo al <em>centro</em> devi <strong>dimezzarlo</strong> in $2r\sin\frac{\alpha}{2}$ (oppure usarlo intero in Carnot); se invece ti dà l'angolo alla <em>circonferenza</em>, entra già intero in $2r\sin\beta$!</p>`
});
