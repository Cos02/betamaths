window.FORMULARIO_VOCE({
  id: "triangolo-45-45-90",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-notevoli",
  titolo: "Triangolo rettangolo 45°-45°-90°",
  sottotitolo: "La squadra isoscele: esattamente la metà di un quadrato tagliato sulla diagonale",
  paroleChiave: ["45", "90", "triangolo rettangolo isoscele", "quadrato", "diagonale", "radice di 2", "squadra"],
  formula: String.raw`i = l\sqrt{2} \qquad \Longleftrightarrow \qquad l = \frac{i}{\sqrt{2}} = \frac{\sqrt{2}}{2}\,i`,
  notaFormula: String.raw`I due cateti sono uguali ($c_1 = c_2 = l$); l'ipotenusa $i$ è la diagonale del quadrato di lato $l$.`,
  diagramma: "triangolo-45-45-90",
  partenza: String.raw`<p>Prendi un foglio perfettamente quadrato di lato $l$ e piegalo lungo una diagonale. Ottieni l'altra squadra del tuo astuccio: un triangolo con angoli di $45^\circ$, $45^\circ$ e $90^\circ$.</p><p>Avendo due angoli uguali ($45^\circ$), è un triangolo <strong>rettangolo isoscele</strong>: i due cateti hanno la stessa identica lunghezza $l$.</p>`,
  spiegazione: String.raw`<p>I tre lati stanno sempre nel rapporto fisso <strong>$1 : 1 : \sqrt{2}$</strong> (dove $\sqrt{2} \approx 1{,}414$):</p><ul><li>Se conosci il <strong>cateto $l$</strong>, trovi l'ipotenusa moltiplicando per $\sqrt{2}$: $$i = l\sqrt{2}$$</li><li>Se conosci l'<strong>ipotenusa $i$</strong>, trovi il cateto dividendo per $\sqrt{2}$ (razionalizzando il denominatore, cioè moltiplicando sopra e sotto per $\sqrt{2}$): $$l = \frac{i}{\sqrt{2}} = \frac{i\sqrt{2}}{\sqrt{2}\cdot\sqrt{2}} = \frac{\sqrt{2}}{2}\,i$$</li><li>L'<strong>area</strong> è semplicissima (metà quadrato!): $A = \frac{l \cdot l}{2} = \frac{l^2}{2}$, oppure in funzione dell'ipotenusa $A = \frac{i^2}{4}$.</li></ul><p>Questa formula ti salva anche ogni volta che ti serve la <strong>diagonale di un quadrato</strong>: $d = l\sqrt{2}$!</p>`,
  titoloDimostrazione: "Dimostrazione come metà di un quadrato",
  dimostrazione: [
    {
      titolo: "Passo 1: Completa il quadrato",
      testo: String.raw`Raddoppia il triangolo $45^\circ\text{-}45^\circ\text{-}90^\circ$ riflettendolo lungo la sua ipotenusa $i$: ottieni un quadrilatero con quattro angoli retti ($45^\circ + 45^\circ = 90^\circ$ negli altri due vertici) e quattro lati uguali a $l$. È un <strong>quadrato</strong> di lato $l$, e l'ipotenusa $i$ è la sua diagonale.`
    },
    {
      titolo: "Passo 2: Applica il teorema di Pitagora",
      testo: String.raw`Poiché i due cateti misurano entrambi $l$, Pitagora dà subito: $$i^2 = l^2 + l^2 = 2l^2$$ Estraendo la radice quadrata (con $i, l > 0$): $$i = \sqrt{2l^2} = l\sqrt{2}$$`
    },
    {
      titolo: "Passo 3: Ricava la formula inversa",
      testo: String.raw`Dividendo entrambi i membri per $\sqrt{2}$ si ha $l = \frac{i}{\sqrt{2}}$. Per togliere la radice dal denominatore (razionalizzare), moltiplica numeratore e denominatore per $\sqrt{2}$: $$l = \frac{i\sqrt{2}}{2} = \frac{\sqrt{2}}{2}\,i$$`
    }
  ],
  esempio: {
    testo: String.raw`La diagonale di un fazzoletto quadrato misura $i = 12\text{ cm}$. Quanto è lungo il lato $l$ e qual è l'area del triangolo $45^\circ\text{-}45^\circ\text{-}90^\circ$ formato piegandolo?`,
    svolgimento: String.raw`<p>Usa la formula inversa per trovare il lato:</p><p>$$l = \frac{\sqrt{2}}{2} \cdot 12 = 6\sqrt{2}\text{ cm} \approx 8{,}49\text{ cm}$$</p><p>L'area di metà quadrato è:</p><p>$$A = \frac{l^2}{2} = \frac{(6\sqrt{2})^2}{2} = \frac{36 \cdot 2}{2} = 36\text{ cm}^2$$</p><p>(Controllo veloce: $A = \frac{i^2}{4} = \frac{144}{4} = 36\text{ cm}^2$!)</p>`
  },
  attenzione: String.raw`<p>Attento a <strong>non</strong> confondere $\sqrt{2}$ (che compare nel triangolo $45^\circ\text{-}45^\circ\text{-}90^\circ$, metà di un <em>quadrato</em>) con $\sqrt{3}$ (che compare nel triangolo $30^\circ\text{-}60^\circ\text{-}90^\circ$, metà di un <em>triangolo equilatero</em>). Trucco mnemonico: il $45^\circ$ ha <strong>2</strong> angoli uguali $\to \sqrt{2}$; il $30^\circ\text{-}60^\circ\text{-}90^\circ$ ha <strong>3</strong> angoli diversi $\to \sqrt{3}$!</p>`
});
