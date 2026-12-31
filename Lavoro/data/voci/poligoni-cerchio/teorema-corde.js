window.FORMULARIO_VOCE({
  id: "teorema-corde",
  categoria: "poligoni-cerchio",
  sottocategoria: "circonferenza-teoremi",
  titolo: "Teorema delle corde",
  sottotitolo: "Prodotto dei segmenti formati da due corde che si incrociano dentro il cerchio",
  paroleChiave: ["corde", "cerchio", "circonferenza", "proporzione", "triangoli simili", "intersezione"],
  formula: String.raw`AO \cdot OB = CO \cdot OD`,
  notaFormula: String.raw`Equivalente alla proporzione $AO : CO = OD : OB$ (dove $O$ è il punto d'incrocio delle due corde).`,
  diagramma: "teorema-corde",
  partenza: String.raw`<p>Immagina di tracciare due corde qualsiasi $AB$ e $CD$ all'interno di una circonferenza in modo che si incrocino in un punto $O$ (attenzione: $O$ qui è semplicemente il punto di incrocio, <em>non</em> deve per forza essere il centro del cerchio!). Ciascuna corda viene spezzata in due pezzetti. Incredibilmente, moltiplicando tra loro i due pezzetti della prima corda si ottiene sempre lo stesso risultato che moltiplicando i due pezzetti della seconda!</p>`,
  spiegazione: String.raw`<p>Il teorema afferma che i due pezzetti di una corda sono i <strong>medi</strong> e i due pezzetti dell'altra sono gli <strong>estremi</strong> di una proporzione:</p>
<p>$AO : CO = OD : OB$, che per la proprietà fondamentale delle proporzioni (prodotto degli estremi $=$ prodotto dei medi) equivale a $AO \cdot OB = CO \cdot OD$.</p>
<p>Un caso speciale famoso: se $AB$ è un diametro e $CD$ gli è perpendicolare, allora $CO = OD = h$ e si ritrova il secondo teorema di Euclide: $h^2 = AO \cdot OB$!</p>`,
  titoloDimostrazione: "Dimostrazione con i triangoli simili",
  dimostrazione: [
    {
      titolo: "Passo 1: Chiudi due triangoli",
      testo: String.raw`Congiungi $A$ con $C$ e $D$ con $B$, formando i due triangoli $\triangle AOC$ e $\triangle DOB$.`
    },
    {
      titolo: "Passo 2: Trova gli angoli uguali",
      testo: String.raw`I due triangoli hanno: $\angle AOC = \angle DOB$ perché sono angoli opposti al vertice; $\angle OAC = \angle ODB$ perché sono entrambi angoli alla circonferenza che insistono sullo stesso arco $CB$! (Di conseguenza anche il terzo angolo è uguale: $\angle OCA = \angle OBD$, entrambi sull'arco $AD$.)`
    },
    {
      titolo: "Passo 3: Scrivi la proporzione tra lati corrispondenti",
      testo: String.raw`Poiché $\triangle AOC \sim \triangle DOB$ (con corrispondenza $A \leftrightarrow D$, $O \leftrightarrow O$, $C \leftrightarrow B$), i rapporti tra lati opposti agli stessi angoli sono uguali: $\frac{AO}{OD} = \frac{CO}{OB}$.`
    },
    {
      titolo: "Passo 4: Scambia i medi e moltiplica a croce",
      testo: String.raw`Scambiando i medi si ottiene la proporzione $AO : CO = OD : OB$; moltiplicando a croce si arriva alla formula compatta $AO \cdot OB = CO \cdot OD$.`
    }
  ],
  esempio: {
    testo: String.raw`Due corde $AB$ e $CD$ si incrociano nel punto $O$. Sapendo che $AO = 4\text{ cm}$, $OB = 6\text{ cm}$ e $CO = 3\text{ cm}$, quanto misura $OD$?`,
    svolgimento: String.raw`<p>Applichiamo la formula $AO \cdot OB = CO \cdot OD$:</p><p>$4 \cdot 6 = 3 \cdot OD \implies 24 = 3 \cdot OD \implies OD = \frac{24}{3} = 8\text{ cm}$.</p><p>Controllo nella proporzione: $4 : 3 = 8 : 6$ (entrambi i rapporti valgono $1{,}333\dots$). Esatto!</p>`
  },
  attenzione: String.raw`<p><strong>Correzione del quaderno (pag. 34):</strong> negli appunti compariva scritta la proporzione $AO : CO = OA \cdot OB$ (un piccolo refuso di copiatura). La forma corretta è $AO : CO = OD : OB$, che moltiplicando estremi e medi dà $AO \cdot OB = CO \cdot OD$. Ricorda anche di abbinare sempre i due pezzi della <em>stessa</em> corda nel prodotto!</p>`
});
