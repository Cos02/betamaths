window.FORMULARIO_VOCE({
  id: "probabilita-classica",
  categoria: "combinatoria-statistica",
  sottocategoria: "probabilita",
  titolo: "Probabilità classica ed eventi di base",
  sottotitolo: "Casi favorevoli su casi possibili, evento contrario e uso di 'e' / 'o'",
  paroleChiave: ["probabilità", "classica", "casi favorevoli", "casi possibili", "complementare", "carte"],
  formule: [
    String.raw`P(E) = \frac{f}{n} = \frac{\text{numero di casi favorevoli}}{\text{numero di casi possibili}}`,
    String.raw`0 \le P(E) \le 1 \qquad \text{e} \qquad P(\bar{E}) = 1 - P(E)`
  ],
  notaFormula: String.raw`La probabilità è sempre compresa tra $0$ (evento impossibile) e $1$ (evento certo). Per esprimerla in percentuale basta moltiplicare per $100$.`,
  partenza: String.raw`<p>Se lanci un dado equilibrato, hai $6$ facce con la stessa identica chance di uscire. La <strong>probabilità classica</strong> misura quanto è facile che accada un evento confrontando quanti esiti ti vanno bene ($f$) con tutti gli esiti possibili ($n$).</p>`,
  spiegazione: String.raw`<p><strong>Evento contrario ($\bar{E}$):</strong> la probabilità che un evento <em>non</em> accada è sempre ciò che manca a $1$ (cioè al $100\%$): $P(\bar{E}) = 1 - P(E)$. Ad esempio, se la probabilità che piova è $0{,}3$, la probabilità che non piova è $1 - 0{,}3 = 0{,}7$.</p>
<p><strong>La parola "e" (entrambi gli eventi):</strong> quando vuoi che accadano un evento <strong>E</strong> l'altro (in sequenza o indipendenti), <strong>moltiplichi</strong> le probabilità. Se non rimetti dentro l'oggetto estratto, ricorda di aggiornare il denominatore per la seconda estrazione!</p>
<p><strong>La parola "o" (almeno uno):</strong> quando gli eventi sono incompatibili (non possono accadere insieme, come fare "2" o "5" con un solo lancio di dado), <strong>sommi</strong> le probabilità.</p>`,
  titoloDimostrazione: "Da dove viene e come si ricava",
  dimostrazione: [
    {
      titolo: "Passo 1: perché 0 ≤ P(E) ≤ 1",
      testo: String.raw`I casi favorevoli $f$ sono una parte dei casi possibili $n$, quindi vale sempre $0 \le f \le n$. Dividendo tutto per $n$ (che è positivo) si ottiene $0 \le \frac{f}{n} \le 1$, cioè $0 \le P(E) \le 1$.`
    },
    {
      titolo: "Passo 2: perché l'evento contrario vale 1 − P(E)",
      testo: String.raw`Tutti gli esiti possibili sono o favorevoli ($f$) oppure sfavorevoli ($n - f$). Quindi la probabilità che l'evento non si verifichi è $P(\bar{E}) = \frac{n - f}{n} = \frac{n}{n} - \frac{f}{n} = 1 - P(E)$.`
    },
    {
      titolo: "Passo 3: quando vale davvero la definizione classica",
      testo: String.raw`La formula $\frac{f}{n}$ funziona solo se tutti i casi possibili sono <strong>equiprobabili</strong> (hanno la stessa chance di uscire, come le facce di un dado non truccato o le carte di un mazzo ben mescolato).`
    }
  ],
  esempio: {
    testo: String.raw`Da un mazzo italiano da $40$ carte ben mescolato estrai due carte di seguito <strong>senza rimetterle nel mazzo</strong>. Qual è la probabilità di pescare prima l'<strong>Asso di cuori</strong> e poi il <strong>Re di picche</strong>?`,
    svolgimento: String.raw`<p>Cerchiamo la probabilità di un evento <strong>e</strong> un altro in sequenza, quindi moltiplichiamo:</p>
<p>• Prima carta (Asso di cuori): nel mazzo c'è $1$ sola carta giusta su $40$, quindi $P(E_1) = \frac{1}{40}$.</p>
<p>• Seconda carta (Re di picche): essendo rimasta fuori la prima carta, ora ne restano $39$ nel mazzo, e il Re di picche è ancora dentro: $P(E_2 \text{ dopo } E_1) = \frac{1}{39}$.</p>
<p>$$P = \frac{1}{40} \cdot \frac{1}{39} = \frac{1}{1560} \approx 0{,}00064 \;\;(0{,}064\%)$$</p>`
  },
  attenzione: String.raw`<p>Un errore super comune è scrivere $P = \frac{1}{40} \cdot \frac{1}{40}$ anche quando l'estrazione è <strong>senza reinserimento</strong>. Se non rimetti dentro la prima carta, le carte totali scendono a $39$! Controlla sempre se il problema dice "con reimmissione" o "senza reimmissione".</p>`
});
