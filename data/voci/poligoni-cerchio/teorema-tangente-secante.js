window.FORMULARIO_VOCE({
  id: "teorema-tangente-secante",
  categoria: "poligoni-cerchio",
  sottocategoria: "circonferenza-teoremi",
  titolo: "Teorema della tangente e della secante",
  sottotitolo: "Il segmento di tangente è medio proporzionale tra l'intera secante e la sua parte esterna",
  paroleChiave: ["tangente", "secante", "medio proporzionale", "circonferenza", "triangoli simili"],
  formula: String.raw`PA^2 = PC \cdot PD`,
  notaFormula: String.raw`Equivalente alla proporzione $PD : PA = PA : PC$, dove $PC$ è la parte esterna e $PD$ è l'intera secante (quaderno, pag. 34).`,
  diagramma: "tangente-secante",
  partenza: String.raw`<p>Scegli un punto $P$ fuori dalla circonferenza e traccia da esso due rette: una <strong>tangente</strong> che tocca la circonferenza in un solo punto $A$, e una <strong>secante</strong> che la attraversa prima in $C$ (punto più vicino a $P$) e poi in $D$ (punto più lontano). Esiste un legame algebrico pulitissimo tra $PA$, $PC$ e $PD$!</p>`,
  spiegazione: String.raw`<p>Il segmento di tangente $PA$ è il <strong>medio proporzionale</strong> tra l'intera secante $PD$ e la sua parte esterna $PC$:</p>
<p>$PD : PA = PA : PC \iff PA^2 = PC \cdot PD$.</p>
<p>Quindi se conosci $PC$ e $PD$, puoi trovare subito la lunghezza della tangente con $PA = \sqrt{PC \cdot PD}$ (che è la media geometrica di $PC$ e $PD$).</p>`,
  titoloDimostrazione: "Dimostrazione con i triangoli simili",
  dimostrazione: [
    {
      titolo: "Passo 1: Disegna due triangoli incastrati",
      testo: String.raw`Unisci il punto di tangenza $A$ con entrambi i punti $C$ e $D$, ottenendo il triangolo piccolo $\triangle PAC$ e il triangolo grande $\triangle PDA$.`
    },
    {
      titolo: "Passo 2: Individua due angoli uguali",
      testo: String.raw`Primo angolo: $\angle APC = \angle DPA$ perché è esattamente lo stesso angolo in $P$, in comune ai due triangoli! Secondo angolo: $\angle PAC = \angle PDA$. Perché? Perché $\angle PDA$ è un angolo alla circonferenza che insiste sull'arco $AC$, e $\angle PAC$ è un angolo formato da una tangente ($PA$) e da una corda ($AC$) sullo <em>stesso</em> arco $AC$: vale sempre la metà dell'angolo al centro su quell'arco, quindi sono identici!`
    },
    {
      titolo: "Passo 3: Imposta la proporzione dalla similitudine",
      testo: String.raw`Avendo due angoli uguali, $\triangle PAC \sim \triangle PDA$ (con corrispondenza $P \leftrightarrow P$, $A \leftrightarrow D$, $C \leftrightarrow A$). Confrontando i lati opposti agli angoli corrispondenti si ottiene: $\frac{PD}{PA} = \frac{PA}{PC}$, cioè $PD : PA = PA : PC$.`
    },
    {
      titolo: "Passo 4: Moltiplica a croce",
      testo: String.raw`Prodotto degli estremi uguale al prodotto dei medi: $PA \cdot PA = PC \cdot PD$, ovvero $PA^2 = PC \cdot PD$.`
    }
  ],
  esempio: {
    testo: String.raw`Dal punto esterno $P$ partono una tangente $PA$ e una secante che incontra la circonferenza in $C$ e $D$, con parte esterna $PC = 4\text{ cm}$ e corda interna $CD = 5\text{ cm}$. Quanto misura la tangente $PA$?`,
    svolgimento: String.raw`<p>Prima calcoliamo l'<strong>intera</strong> secante $PD$: $PD = PC + CD = 4 + 5 = 9\text{ cm}$.</p><p>Ora applichiamo il teorema: $PA^2 = PC \cdot PD = 4 \cdot 9 = 36$.</p><p>Estraiamo la radice: $PA = \sqrt{36} = 6\text{ cm}$. Verifica nella proporzione: $9 : 6 = 6 : 4$ (entrambi $1{,}5$).</p>`
  },
  attenzione: String.raw`<p>L'errore classico in questo teorema è moltiplicare $PC$ per la sola corda interna $CD$ ($4 \cdot 5 = 20$, sbagliato!). Nella formula compare sempre l'<strong>intera secante $PD = PC + CD$</strong>, misurata partendo sempre dal punto esterno $P$!</p>`
});
