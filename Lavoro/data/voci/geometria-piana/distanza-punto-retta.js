window.FORMULARIO_VOCE({
  id: "distanza-punto-retta",
  categoria: "geometria-piana",
  sottocategoria: "angoli-rette",
  titolo: "Distanza di un punto da una retta",
  sottotitolo: "Perché il segmento perpendicolare è sempre il percorso più corto",
  paroleChiave: ["distanza", "punto", "retta", "perpendicolare", "minima", "piede", "proiezione", "pitagora"],
  formula: String.raw`d(P, r) = PH \qquad \text{con } PH \perp r \text{ e } H \in r`,
  notaFormula: String.raw`Per qualsiasi altro punto $Q \in r$ diverso da $H$, vale sempre $PQ > PH$.`,
  diagramma: "distanza-punto-retta",
  partenza: String.raw`<p>Immagina di essere in un punto $P$ in mezzo a un prato e di dover raggiungere una strada dritta $r$ camminando il meno possibile. Hai infinite strade possibili verso la retta: andare dritto davanti a te a $90^\circ$, oppure camminare in diagonale verso destra o sinistra.</p><p>Intuitivamente vai "dritto a squadra", cioè lungo la <strong>perpendicolare</strong>. In geometria la <strong>distanza</strong> tra un punto e una retta è definita proprio come la lunghezza del segmento perpendicolare $PH$, dove il punto $H$ sulla retta si chiama <strong>piede della perpendicolare</strong> (o proiezione ortogonale di $P$ su $r$).</p>`,
  spiegazione: String.raw`<p>La proprietà fondamentale è che <strong>$PH$ è il segmento più corto in assoluto</strong> tra tutti quelli che uniscono $P$ a un punto qualsiasi della retta $r$.</p><p>Esiste inoltre un'unica retta passante per $P$ e perpendicolare a $r$, quindi la distanza $d(P, r)$ è un numero unico e ben definito. Nel caso particolare in cui il punto $P$ sta già sulla retta ($P \in r$), il segmento si riduce a un punto e la distanza vale $d(P, r) = 0$.</p>`,
  titoloDimostrazione: "Dimostrazione con il teorema di Pitagora",
  dimostrazione: [
    {
      titolo: "Passo 1: Scegli un altro punto qualsiasi sulla retta",
      testo: String.raw`Supponiamo $P \notin r$ e tracciamo il segmento perpendicolare $PH \perp r$ con $H \in r$. Scegliamo poi un qualunque altro punto $Q \in r$ diverso da $H$, e uniamolo con $P$ formando il segmento obliquo $PQ$.`
    },
    {
      titolo: "Passo 2: Riconosci il triangolo rettangolo",
      testo: String.raw`Poiché $PH \perp r$ e $Q$ si trova su $r$, l'angolo $\angle PHQ$ misura $90^\circ$. Il triangolo $PHQ$ è quindi <strong>rettangolo</strong> in $H$: $PH$ e $HQ$ sono i cateti, mentre il segmento obliquo $PQ$ è l'<strong>ipotenusa</strong>.`
    },
    {
      titolo: "Passo 3: Applica Pitagora e concludi",
      testo: String.raw`Per il teorema di Pitagora vale: $$PQ^2 = PH^2 + HQ^2$$ Poiché $Q \neq H$, la lunghezza $HQ$ è strettamente positiva ($HQ > 0$), quindi anche $HQ^2 > 0$. Aggiungendo una quantità positiva a $PH^2$ otteniamo $PQ^2 > PH^2$. Dato che le lunghezze sono numeri positivi, segue subito $$PQ > PH$$`
    }
  ],
  esempio: {
    testo: String.raw`Un punto $P$ dista $6\text{ cm}$ da una retta $r$ (quindi $PH = 6\text{ cm}$). Un punto $Q$ sulla retta si trova a $8\text{ cm}$ dal piede $H$. Quanto è lungo il percorso obliquo $PQ$?`,
    svolgimento: String.raw`<p>Nel triangolo rettangolo $PHQ$ i cateti sono $PH = 6\text{ cm}$ e $HQ = 8\text{ cm}$. Con il teorema di Pitagora:</p><p>$$PQ = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10\text{ cm}$$</p><p>Come previsto, il percorso obliquo ($10\text{ cm}$) è più lungo della distanza perpendicolare ($6\text{ cm}$).</p>`
  },
  attenzione: String.raw`<p>Non confondere la distanza di un punto da una retta con la lunghezza di un lato obliquo di un triangolo o di un trapezio! L'<strong>altezza</strong> di un triangolo è proprio la distanza del vertice dalla retta del lato opposto: se il triangolo è ottusangolo, il piede $H$ può cadere sul prolungamento esterno del lato.</p>`
});
