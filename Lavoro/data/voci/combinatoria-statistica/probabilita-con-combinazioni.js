window.FORMULARIO_VOCE({
  id: "probabilita-con-combinazioni",
  categoria: "combinatoria-statistica",
  sottocategoria: "probabilita",
  titolo: "Probabilità con le combinazioni",
  sottotitolo: "Estrarre più oggetti insieme da un'urna senza curarsi dell'ordine",
  paroleChiave: ["urna", "bocce", "combinazioni", "estrazione in blocco", "ipergeometrica", "probabilità"],
  formula: String.raw`P = \frac{\text{combinazioni favorevoli}}{\text{combinazioni possibili}} = \frac{C_{v,a} \cdot C_{n,b}}{C_{\text{tot},\, a+b}}`,
  notaFormula: String.raw`Si usa quando peschi un gruppetto di oggetti tutti insieme (oppure uno dopo l'altro senza reinserimento) e ti interessa solo la composizione finale, non l'ordine di uscita.`,
  partenza: String.raw`<p>Quando devi calcolare la probabilità di pescare esattamente 2 bocce verdi e 2 nere da un sacchetto pieno di colori diversi, fare i conti carta per carta diventa lungo e rischioso. Usando le <strong>combinazioni</strong> vai dritto al risultato in due righe!</p>`,
  spiegazione: String.raw`<p>Il trucco è applicare la definizione classica $P = \frac{f}{n}$ usando le combinazioni semplici per contare sia $f$ che $n$:</p>
<p><strong>Al denominatore (casi possibili):</strong> in quanti modi puoi scegliere il numero totale di oggetti estratti partendo da tutti quelli nel sacchetto.</p>
<p><strong>Al numeratore (casi favorevoli):</strong> per ogni colore scelto, calcoli in quanti modi puoi prendere esattamente la quantità richiesta da quel colore, e poi <strong>moltiplichi</strong> i risultati tra loro.</p>`,
  titoloDimostrazione: "Da dove viene e come si ricava",
  dimostrazione: [
    {
      titolo: "Passo 1: perché non conta l'ordine",
      testo: String.raw`Immagina di numerare tutte le bocce in modo da poterle distinguere una per una. Ogni manciata estratta è un sottoinsieme (combinazione semplice) di $k$ bocce. Tutte le manciate hanno esattamente la stessa probabilità di uscire.`
    },
    {
      titolo: "Passo 2: perché si moltiplica al numeratore",
      testo: String.raw`Ogni modo di scegliere le bocce verdi può essere abbinato a qualunque modo di scegliere le bocce nere. Per il principio fondamentale del calcolo combinatorio, il numero totale di manciate "vincenti" è il prodotto delle combinazioni dei singoli colori.`
    }
  ],
  esempio: {
    testo: String.raw`Un sacchetto contiene <strong>$5$ bocce rosse</strong>, <strong>$4$ verdi</strong>, <strong>$3$ blu</strong> e <strong>$10$ nere</strong> (totale $22$ bocce). Ne estrai $4$ in blocco: qual è la probabilità di ottenere esattamente <strong>$2$ verdi e $2$ nere</strong>?`,
    svolgimento: String.raw`<p>Totale bocce nel sacchetto: $5 + 4 + 3 + 10 = 22$. Ne estraiamo $4$.</p>
<p><strong>1) Casi possibili</strong> (scegliere $4$ bocce qualsiasi su $22$):</p>
<p>$$C_{22,4} = \binom{22}{4} = \frac{22 \cdot 21 \cdot 20 \cdot 19}{4 \cdot 3 \cdot 2 \cdot 1} = 11 \cdot 7 \cdot 5 \cdot 19 = 7315$$</p>
<p><strong>2) Casi favorevoli</strong> (scegliere $2$ verdi su $4$ <em>e</em> $2$ nere su $10$):</p>
<p>$$C_{4,2} = \frac{4 \cdot 3}{2 \cdot 1} = 6 \qquad \text{e} \qquad C_{10,2} = \frac{10 \cdot 9}{2 \cdot 1} = 45$$</p>
<p>Moltiplichiamo: $C_{4,2} \cdot C_{10,2} = 6 \cdot 45 = 270$.</p>
<p><strong>3) Probabilità finale:</strong></p>
<p>$$P = \frac{C_{4,2} \cdot C_{10,2}}{C_{22,4}} = \frac{6 \cdot 45}{7315} = \frac{270}{7315} = \frac{54}{1463} \approx 0{,}0369 \;\;(3{,}69\%)$$</p>
<p>(Abbiamo semplificato dividendo numeratore e denominatore per $5$.)</p>`
  },
  attenzione: String.raw`<p>Un controllo lampo che evita tantissimi errori: la <strong>somma delle quantità richieste</strong> al numeratore deve uguagliare il numero di oggetti estratti al denominatore ($2 + 2 = 4$). E attenzione a non <em>sommare</em> $C_{4,2} + C_{10,2}$: devi <strong>moltiplicarle</strong>!</p>`
});
