window.FORMULARIO_VOCE({
  id: "teorema-coseno",
  categoria: "trigonometria",
  sottocategoria: "teoremi-triangoli-trig",
  titolo: "Teorema del coseno (di Carnot)",
  sottotitolo: "La generalizzazione di Pitagora che funziona su qualunque triangolo",
  paroleChiave: ["coseno", "carnot", "teorema del coseno", "pitagora generalizzato", "triangolo qualsiasi", "3 lati"],
  formula: String.raw`a^2 = b^2 + c^2 - 2bc\cos\alpha`,
  notaFormula: String.raw`Forme cicliche: $b^2 = a^2 + c^2 - 2ac\cos\beta$ e $c^2 = a^2 + b^2 - 2ab\cos\gamma$.`,
  diagramma: "triangolo-generico-trig",
  partenza: String.raw`<p>Il teorema di Pitagora $a^2 = b^2 + c^2$ è meraviglioso, ma funziona solo quando l'angolo $\alpha$ opposto ad $a$ misura esattamente $90^\circ$. Se allarghi un po' l'angolo ($\alpha > 90^\circ$), il lato $a$ si allunga e diventa più grande; se lo stringi ($\alpha < 90^\circ$), il lato $a$ si accorcia!</p><p>Il <strong>teorema del coseno</strong> (in Italia noto anche come <strong>teorema di Carnot</strong>) aggiunge proprio il "termine correttivo" $-2bc\cos\alpha$ che rende Pitagora valido per <strong>ogni triangolo esistente</strong>.</p>`,
  spiegazione: String.raw`<p><strong>Le tre forme cicliche</strong> (una per ciascun lato $a, b, c$ e il rispettivo angolo opposto $\alpha, \beta, \gamma$):</p><ul><li>$a^2 = b^2 + c^2 - 2bc\cos\alpha$</li><li>$b^2 = a^2 + c^2 - 2ac\cos\beta$</li><li>$c^2 = a^2 + b^2 - 2ab\cos\gamma$</li></ul><p><strong>Schema semplice per non sbagliare mai:</strong> il quadrato di un lato = somma dei quadrati degli altri due lati, <strong>meno</strong> il doppio prodotto di quegli altri due lati per il coseno dell'angolo <strong>compreso tra essi</strong> (che è quello opposto al primo lato).</p><p><strong>Formula inversa (trovare un angolo conoscendo i 3 lati!):</strong></p><p>$$\cos\alpha = \frac{b^2 + c^2 - a^2}{2bc}$$</p><p>Guarda come funziona bene la "correzione":</p><ul><li>Se $\alpha = 90^\circ$: $\cos 90^\circ = 0 \implies$ torna esattamente <strong>Pitagora</strong> ($a^2 = b^2 + c^2$)!</li><li>Se $\alpha < 90^\circ$ (acuto): $\cos\alpha > 0 \implies$ si <em>toglie</em> qualcosa, quindi $a^2 < b^2 + c^2$.</li><li>Se $\alpha > 90^\circ$ (ottuso): $\cos\alpha < 0 \implies$ "meno per meno fa più", si <em>aggiunge</em> qualcosa, quindi $a^2 > b^2 + c^2$!</li></ul>`,
  titoloDimostrazione: "Dimostrazione con Pitagora sui due triangoli rettangoli",
  dimostrazione: [
    {
      titolo: "Passo 1: Taglia il triangolo con l'altezza CH",
      testo: String.raw`Appoggia il triangolo $ABC$ sul lato $c = AB$ come base e traccia l'altezza $h = CH$ ($H$ sulla retta $AB$). Nel caso in cui $\alpha$ sia acuto, nel triangolo rettangolo $ACH$ hai: $$h = b\sin\alpha \qquad \text{e} \qquad AH = b\cos\alpha$$ Il pezzo rimasto della base è quindi $HB = c - b\cos\alpha$.`
    },
    {
      titolo: "Passo 2: Applica Pitagora al triangolo rettangolo BCH",
      testo: String.raw`Nel secondo triangolo rettangolo $BCH$, l'ipotenusa è $a = BC$ e i cateti sono $h$ e $HB$: $$\begin{aligned}a^2 &= h^2 + HB^2 = (b\sin\alpha)^2 + (c - b\cos\alpha)^2 \\ &= b^2\sin^2\alpha + c^2 - 2bc\cos\alpha + b^2\cos^2\alpha\end{aligned}$$`
    },
    {
      titolo: "Passo 3: Raccogli b² e usa l'identità fondamentale",
      testo: String.raw`Metti insieme i due termini con $b^2$: $$a^2 = b^2(\sin^2\alpha + \cos^2\alpha) + c^2 - 2bc\cos\alpha$$ Siccome $\sin^2\alpha + \cos^2\alpha = 1$, scompare ogni traccia del seno e ottieni esattamente: $$a^2 = b^2 + c^2 - 2bc\cos\alpha$$`
    },
    {
      titolo: "Passo 4: Cosa cambia se α è ottuso (o retto)?",
      testo: String.raw`Se $\alpha > 90^\circ$, il piede $H$ cade fuori dal triangolo (oltre $A$), con $h = b\sin(180^\circ - \alpha) = b\sin\alpha$ e $AH = b\cos(180^\circ - \alpha) = -b\cos\alpha$. Quindi $HB = c + AH = c - b\cos\alpha$, la <strong>stessa identica espressione</strong> di prima! E se $\alpha = 90^\circ$, $\cos 90^\circ = 0$ e si riduce a Pitagora. La formula vale davvero sempre!`
    }
  ],
  esempio: {
    testo: String.raw`In un triangolo $ABC$ conosci due lati, $b = 5\text{ cm}$ e $c = 8\text{ cm}$, e l'angolo compreso $\alpha = 60^\circ$. Trova il terzo lato $a$.`,
    svolgimento: String.raw`<p>È il caso ideale per Carnot (LAL: due lati e angolo compreso):</p><p>$$\begin{aligned}a^2 &= b^2 + c^2 - 2bc\cos\alpha = 5^2 + 8^2 - 2 \cdot 5 \cdot 8 \cdot \cos 60^\circ \\ &= 25 + 64 - 80 \cdot \frac{1}{2} = 89 - 40 = 49\end{aligned}$$ Estraendo la radice quadrata: $$a = \sqrt{49} = 7\text{ cm}$$</p>`
  },
  attenzione: String.raw`<p>Tre errori classicissimi:</p><ul><li>Dimenticare il segno <strong>meno</strong> (o il fattore <strong>2</strong>) davanti a $2bc\cos\alpha$.</li><li>Quando l'angolo è <strong>ottuso</strong> ($\alpha > 90^\circ$), il coseno è <strong>negativo</strong>: quindi $-2bc\cos\alpha$ diventa un numero <strong>positivo</strong> da sommare! (Ad es. con $\cos 120^\circ = -\frac{1}{2}$, $-2bc\left(-\frac{1}{2}\right) = +bc$.)</li><li>Dimenticare la <strong>radice quadrata finale</strong>: Carnot ti dà $a^2$, non $a$!</li></ul>`
});
