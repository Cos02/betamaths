window.FORMULARIO_VOCE({
  id: "teorema-secanti",
  categoria: "poligoni-cerchio",
  sottocategoria: "circonferenza-teoremi",
  titolo: "Teorema delle due secanti",
  sottotitolo: "Da un punto esterno, intera secante per parte esterna è sempre costante",
  paroleChiave: ["secanti", "punto esterno", "circonferenza", "proporzione", "potenza di un punto"],
  formula: String.raw`PA \cdot PB = PC \cdot PD`,
  notaFormula: String.raw`Equivalente alla proporzione $PB : PD = PC : PA$ (quaderno, pag. 35).`,
  diagramma: "secanti",
  partenza: String.raw`<p>Traccia da un punto esterno $P$ due rette secanti che tagliano la circonferenza: la prima entra in $A$ ed esce in $B$, la seconda entra in $C$ ed esce in $D$. Sia per la prima sia per la seconda vale la stessa regola d'oro: <strong>parte esterna × segmento intero = costante</strong>!</p>`,
  spiegazione: String.raw`<p>Conoscendo tre dei quattro segmenti misurati a partire da $P$ ($PA$, $PB$, $PC$, $PD$), puoi trovare subito il quarto usando la formula:</p>
<p>$PA \cdot PB = PC \cdot PD$, oppure in forma di proporzione: $PB : PD = PC : PA$.</p>
<p>Nota come questo teorema sia il "fratello" del teorema della tangente e della secante: se avvicini $A$ e $B$ fino a farli coincidere in un unico punto di tangenza, $PA \cdot PB$ diventa semplicemente $PA^2$!</p>`,
  titoloDimostrazione: "Dimostrazione con i triangoli simili",
  dimostrazione: [
    {
      titolo: "Passo 1: Disegna due corde incrociate",
      testo: String.raw`Unisci $B$ con $C$ e $D$ con $A$, formando i due triangoli $\triangle PBC$ e $\triangle PDA$.`
    },
    {
      titolo: "Passo 2: Confronta i loro angoli",
      testo: String.raw`I due triangoli hanno in comune l'angolo $\angle P$ ($\angle BPC = \angle DPA$). Inoltre gli angoli $\angle PBC$ e $\angle PDA$ sono entrambi angoli alla circonferenza che insistono sullo stesso arco $AC$, quindi sono uguali: $\angle PBC = \angle PDA$.`
    },
    {
      titolo: "Passo 3: Scrivi la proporzione",
      testo: String.raw`Per il primo criterio di similitudine, $\triangle PBC \sim \triangle PDA$ (corrispondenza $P \leftrightarrow P$, $B \leftrightarrow D$, $C \leftrightarrow A$). Il rapporto tra lati corrispondenti dà: $\frac{PB}{PD} = \frac{PC}{PA}$, cioè $PB : PD = PC : PA$.`
    },
    {
      titolo: "Passo 4: Moltiplica a croce",
      testo: String.raw`Uguagliando il prodotto degli estremi e quello dei medi otteniamo immediatamente: $PA \cdot PB = PC \cdot PD$.`
    }
  ],
  esempio: {
    testo: String.raw`Da $P$ partono due secanti: sulla prima $PA = 3\text{ cm}$ e la corda interna $AB = 5\text{ cm}$; sulla seconda la parte esterna misura $PC = 4\text{ cm}$. Trova $PD$ e la corda interna $CD$.`,
    svolgimento: String.raw`<p>Calcoliamo l'intera prima secante: $PB = PA + AB = 3 + 5 = 8\text{ cm}$.</p><p>Applichiamo il teorema: $3 \cdot 8 = 4 \cdot PD \implies 24 = 4 \cdot PD \implies PD = \frac{24}{4} = 6\text{ cm}$.</p><p>Infine la corda interna $CD = PD - PC = 6 - 4 = 2\text{ cm}$.</p>`
  },
  attenzione: String.raw`<p>Anche qui la trappola numero uno è usare la corda interna al posto dell'intera secante! Ogni singolo segmento della formula ($PA, PB, PC, PD$) deve <strong>sempre iniziare dal punto esterno $P$</strong>. Fai attenzione anche all'ordine nella proporzione: $PB$ e $PA$ (stessa secante) vanno rispettivamente come primo estremo e secondo medio, non sulla stessa coppia!</p>`
});
