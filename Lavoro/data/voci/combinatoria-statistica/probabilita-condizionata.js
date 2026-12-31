window.FORMULARIO_VOCE({
  id: "probabilita-condizionata",
  categoria: "combinatoria-statistica",
  sottocategoria: "probabilita",
  titolo: "Probabilità condizionata",
  sottotitolo: "Come cambia la probabilità quando sai già che un altro evento è successo",
  paroleChiave: ["condizionata", "dado che", "sapendo che", "prodotto", "indipendenti", "dipendenti"],
  formule: [
    String.raw`P(E_1 \mid E_2) = \frac{P(E_1 \cap E_2)}{P(E_2)} \qquad \text{con } P(E_2) > 0`,
    String.raw`P(E_1 \cap E_2) = P(E_1 \mid E_2) \cdot P(E_2) \qquad \text{(regola del prodotto)}`,
    String.raw`P(E_1 \cap E_2) = P(E_1) \cdot P(E_2) \qquad \text{(se } E_1 \text{ ed } E_2 \text{ sono indipendenti)}`
  ],
  notaFormula: String.raw`La barra verticale $\mid$ si legge "dato che" o "sapendo che": $P(E_1 \mid E_2)$ significa la probabilità che accada $E_1$ sapendo già che $E_2$ si è verificato.`,
  partenza: String.raw`<p>Le nuove informazioni cambiano le probabilità! Se ti chiedo quanto è probabile che sia uscito un $6$ da un dado, rispondi $\frac{1}{6}$. Ma se ti dico prima <em>"ho sbirciato ed è uscito un numero pari"</em>, i casi possibili si restringono a $\{2, 4, 6\}$ e la probabilità sale a $\frac{1}{3}$. Questa è la <strong>probabilità condizionata</strong>.</p>`,
  spiegazione: String.raw`<p>Quando sai che $E_2$ è già successo, tutto ciò che sta fuori da $E_2$ non esiste più: il tuo nuovo "universo" di riferimento diventa $E_2$ stesso. Per questo al denominatore compare $P(E_2)$, mentre al numeratore compare la parte di $E_1$ che sta dentro $E_2$, cioè $P(E_1 \cap E_2)$.</p>
<p>Moltiplicando entrambi i membri per $P(E_2)$ ottieni la <strong>regola del prodotto</strong>, utilissima per calcolare la probabilità che accadano due eventi insieme anche quando il secondo dipende dal primo.</p>
<p>Se invece sapere $E_2$ non cambia in alcun modo la probabilità di $E_1$, i due eventi si dicono <strong>indipendenti</strong>: in tal caso $P(E_1 \mid E_2) = P(E_1)$ e basta fare $P(E_1) \cdot P(E_2)$.</p>`,
  titoloDimostrazione: "Da dove viene e come si ricava",
  dimostrazione: [
    {
      titolo: "Passo 1: restringere i casi possibili",
      testo: String.raw`Con la probabilità classica abbiamo $P(E_2) = \frac{f_2}{n}$ e $P(E_1 \cap E_2) = \frac{f_{1 \cap 2}}{n}$. Se sappiamo che $E_2$ si è verificato, i casi possibili diventano solo i $f_2$ casi di $E_2$, e quelli favorevoli a $E_1$ sono solo i $f_{1 \cap 2}$ casi in comune.`
    },
    {
      titolo: "Passo 2: dividere sopra e sotto per n",
      testo: String.raw`Quindi $P(E_1 \mid E_2) = \frac{f_{1 \cap 2}}{f_2}$. Dividendo numeratore e denominatore per $n$ (il totale iniziale) si ottiene $P(E_1 \mid E_2) = \frac{f_{1 \cap 2}/n}{f_2/n} = \frac{P(E_1 \cap E_2)}{P(E_2)}$.`
    },
    {
      titolo: "Passo 3: ricavare la regola del prodotto",
      testo: String.raw`Moltiplicando entrambi i membri per $P(E_2)$ isoliamo l'intersezione: $P(E_1 \cap E_2) = P(E_1 \mid E_2) \cdot P(E_2)$.`
    }
  ],
  esempio: {
    testo: String.raw`Lanciamo un dado equilibrato. <strong>Sapendo che è uscito un numero pari</strong> ($E_2$), qual è la probabilità che il numero sia <strong>maggiore di $4$</strong> ($E_1$)?`,
    svolgimento: String.raw`<p>Calcoliamo le due probabilità di partenza:</p>
<p>• $E_2 = \{2, 4, 6\} \implies P(E_2) = \frac{3}{6} = \frac{1}{2}$</p>
<p>• $E_1 = \{5, 6\}$, quindi l'intersezione è $E_1 \cap E_2 = \{6\} \implies P(E_1 \cap E_2) = \frac{1}{6}$</p>
<p>Applichiamo la formula della probabilità condizionata:</p>
<p>$$P(E_1 \mid E_2) = \frac{P(E_1 \cap E_2)}{P(E_2)} = \frac{1/6}{1/2} = \frac{1}{6} \cdot 2 = \frac{1}{3} \approx 33{,}3\%$$</p>
<p><em>Verifica intuitiva:</em> tra i tre numeri pari $\{2, 4, 6\}$, solo uno (il $6$) è maggiore di $4$: quindi $1$ su $3$.</p>`
  },
  attenzione: String.raw`<p>Fai molta attenzione all'ordine: <strong>$P(E_1 \mid E_2)$ non è uguale a $P(E_2 \mid E_1)$!</strong> L'evento scritto <em>dopo</em> la barra verticale è sempre ciò che è già noto e va sempre al denominatore. Nel nostro esempio, $P(>4 \mid \text{pari}) = \frac{1}{3}$, ma $P(\text{pari} \mid >4) = \frac{1}{2}$.</p>`
});
