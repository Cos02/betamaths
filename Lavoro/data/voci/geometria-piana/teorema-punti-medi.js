window.FORMULARIO_VOCE({
  id: "teorema-punti-medi",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-fondamenti",
  titolo: "Teorema dei punti medi",
  sottotitolo: "Unire i punti medi di due lati crea un segmento parallelo al terzo e lungo la metà",
  paroleChiave: ["punti medi", "triangolo", "parallelo", "metà", "4 triangoli congruenti", "DE", "AB"],
  formula: String.raw`DE \parallel AB \qquad \text{e} \qquad DE = \frac{1}{2}\,AB`,
  notaFormula: String.raw`In un triangolo $ABC$, $D$ è il punto medio di $AC$ ed $E$ è il punto medio di $BC$.`,
  diagramma: "punti-medi",
  partenza: String.raw`<p>Disegna un triangolo $ABC$ qualunque. Prendi il punto medio $D$ del lato $AC$ e il punto medio $E$ del lato $BC$, poi uniscili con un segmento $DE$ (spesso chiamato <em>base media</em>).</p><p>Succedono due cose sorprendenti allo stesso tempo: il segmento $DE$ corre perfettamente <strong>parallelo</strong> alla base $AB$, ed è lungo <strong>esattamente la metà</strong> di $AB$.</p>`,
  spiegazione: String.raw`<p>E se aggiungi anche il terzo punto medio $M$ sulla base $AB$ e tracci i segmenti $DM$ ed $EM$? Il triangolo grande $ABC$ si spacca in <strong>4 triangolini piccoli tutti perfettamente congruenti tra loro</strong>!</p><ul><li>I tre triangolini agli angoli ($\triangle CDE$, $\triangle DAM$, $\triangle MEB$) e il triangolino capovolto al centro ($\triangle EMD$) hanno tutti gli stessi tre lati: $\frac{a}{2}$, $\frac{b}{2}$ e $\frac{c}{2}$.</li><li>Per il criterio LLL sono congruenti, quindi ciascuno ha area pari a <strong>$\frac{1}{4}$ dell'area del triangolo grande</strong> e perimetro pari alla metà del perimetro grande!</li></ul>`,
  titoloDimostrazione: "Dimostrazione semplice usando un parallelogramma",
  dimostrazione: [
    {
      titolo: "Passo 1: Raddoppia il segmento DE",
      testo: String.raw`Prolunga il segmento $DE$ oltre $E$ fino a trovare un punto $F$ tale che $EF = DE$. Poi collega $F$ con $B$.`
    },
    {
      titolo: "Passo 2: Trova due triangoli congruenti",
      testo: String.raw`Confronta i triangoli $CDE$ e $BFE$: hanno $CE = EB$ (perché $E$ è punto medio), $DE = EF$ (per costruzione) e gli angoli $\angle CED = \angle BEF$ (opposti al vertice). Per il criterio <strong>LAL</strong> sono congruenti: $\triangle CDE \cong \triangle BFE$.`
    },
    {
      titolo: "Passo 3: Riconosci il parallelogramma ABFD",
      testo: String.raw`Dalla congruenza appena provata otteniamo due conseguenze: primo, $BF = CD = AD$ (dato che $D$ è punto medio di $AC$); secondo, gli angoli alterni interni $\angle EBF$ e $\angle DCE$ sono congruenti, quindi $BF \parallel AC$, cioè $BF \parallel AD$. Il quadrilatero $ABFD$ ha due lati opposti ($AD$ e $BF$) contemporaneamente <strong>congruenti e paralleli</strong>: dunque è un <strong>parallelogramma</strong>!`
    },
    {
      titolo: "Passo 4: Concludi su parallelismo e lunghezza",
      testo: String.raw`In un parallelogramma anche gli altri due lati opposti sono paralleli e congruenti, quindi $DF \parallel AB$ (ossia $DE \parallel AB$) e $DF = AB$. Siccome $DF = DE + EF = 2\,DE$, ricaviamo $$DE = \frac{1}{2}\,AB$$`
    },
    {
      titolo: "Passo 5: I 4 triangoli congruenti",
      testo: String.raw`Ripetendo lo stesso teorema sugli altri due lati con il punto medio $M$ di $AB$, otteniamo $DM = \frac{1}{2}BC$ ed $EM = \frac{1}{2}AC$. Così tutti e quattro i triangolini $\triangle CDE$, $\triangle DAM$, $\triangle MEB$ e $\triangle EMD$ hanno i tre lati uguali a metà di quelli di $\triangle ABC$: per il criterio <strong>LLL</strong> sono tutti congruenti!`
    }
  ],
  esempio: {
    testo: String.raw`Un triangolo $ABC$ ha base $AB = 14\text{ cm}$ e area totale $A = 48\text{ cm}^2$. Unisci i tre punti medi $D, E, M$. Quanto misura il segmento $DE$ e qual è l'area del triangolino centrale $EMD$?`,
    svolgimento: String.raw`<p>Per il teorema dei punti medi, $DE = \frac{1}{2}\,AB = \frac{14}{2} = 7\text{ cm}$ (e $DE \parallel AB$).</p><p>Il triangolino centrale $EMD$ è uno dei 4 triangoli congruenti in cui si divide $\triangle ABC$, quindi la sua area è un quarto del totale:</p><p>$$A_{EMD} = \frac{48}{4} = 12\text{ cm}^2$$</p>`
  },
  attenzione: String.raw`<p>Fai attenzione al rapporto tra <strong>lunghezze</strong> e <strong>aree</strong>! Il triangolino in alto $\triangle CDE$ ha i lati lunghi la <strong>metà</strong> ($\frac{1}{2}$) di quelli del triangolo grande, ma la sua area è un <strong>quarto</strong> ($\left(\frac{1}{2}\right)^2 = \frac{1}{4}$), non la metà! Il trapezio sottostante $ABED$ invece occupa i restanti $\frac{3}{4}$ dell'area totale.</p>`
});
