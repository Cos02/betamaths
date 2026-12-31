window.FORMULARIO_VOCE({
  id: "eventi-esclusivi-compatibili",
  categoria: "combinatoria-statistica",
  sottocategoria: "probabilita",
  titolo: "Eventi esclusivi e compatibili",
  sottotitolo: "Calcolare la probabilità di 'A oppure B' senza contare due volte",
  paroleChiave: ["unione", "incompatibili", "esclusivi", "compatibili", "intersezione", "dado", "probabilità totale"],
  formule: [
    String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B) \qquad \text{(eventi compatibili)}`,
    String.raw`P(A \cup B) = P(A) + P(B) \qquad \text{(eventi esclusivi / incompatibili)}`
  ],
  notaFormula: String.raw`Il simbolo $\cup$ si legge "unione" e corrisponde alla parola <strong>o</strong> (almeno uno dei due). Il simbolo $\cap$ si legge "intersezione" e corrisponde a <strong>e</strong> (entrambi contemporaneamente).`,
  partenza: String.raw`<p>Quando lanci un dado, uscire "1" e uscire "6" sono eventi che <strong>non possono succedere insieme</strong> (eventi esclusivi). Ma uscire "pari" e uscire "maggiore di 4" <em>possono</em> succedere insieme, perché il numero $6$ è sia pari sia maggiore di $4$ (eventi compatibili)!</p>`,
  spiegazione: String.raw`<p>Se vuoi la probabilità che accada $A$ <strong>oppure</strong> $B$, verrebbe voglia di sommare $P(A) + P(B)$.</p>
<p>Questo funziona benissimo quando $A$ e $B$ sono <strong>mutuamente esclusivi</strong> (cioè non hanno nulla in comune, $P(A \cap B) = 0$).</p>
<p>Ma se sono <strong>compatibili</strong>, sommando $P(A) + P(B)$ conti gli esiti in comune <strong>due volte</strong>! Per correggere il tiro basta sottrarre una volta la loro intersezione $P(A \cap B)$.</p>`,
  titoloDimostrazione: "Da dove viene e come si ricava",
  dimostrazione: [
    {
      titolo: "Passo 1: visualizzare i due insiemi (Venn)",
      testo: String.raw`Immagina $A$ e $B$ come due cerchi parzialmente sovrapposti. Se sommi l'area di $A$ con l'area di $B$, la lente centrale (l'intersezione $A \cap B$) viene contata due volte: una dentro $A$ e una dentro $B$.`
    },
    {
      titolo: "Passo 2: togliere la sovrapposizione",
      testo: String.raw`Per contare ogni esito una sola volta, sottrai una volta l'intersezione: otteniamo $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`
    },
    {
      titolo: "Passo 3: caso particolare degli eventi esclusivi",
      testo: String.raw`Se i due cerchi non si toccano ($A \cap B = \emptyset$), la probabilità dell'intersezione è $0$. La formula generale si semplifica automaticamente in $P(A \cup B) = P(A) + P(B)$.`
    }
  ],
  esempio: {
    testo: String.raw`Lanciamo un dado equilibrato a $6$ facce. Qual è la probabilità che esca un numero <strong>pari</strong> oppure un numero <strong>maggiore di $4$</strong>?`,
    svolgimento: String.raw`<p>Definiamo i due eventi:</p>
<p>• $A = \{\text{pari}\} = \{2, 4, 6\} \implies P(A) = \frac{3}{6} = \frac{1}{2}$</p>
<p>• $B = \{\text{maggiore di } 4\} = \{5, 6\} \implies P(B) = \frac{2}{6} = \frac{1}{3}$</p>
<p>I due eventi sono <strong>compatibili</strong> perché hanno in comune il $6$: $A \cap B = \{6\}$, quindi $P(A \cap B) = \frac{1}{6}$.</p>
<p>Applichiamo la formula dell'unione:</p>
<p>$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = \frac{1}{2} + \frac{1}{3} - \frac{1}{6} = \frac{3 + 2 - 1}{6} = \frac{4}{6} = \frac{2}{3} \approx 66{,}7\%$$</p>
<p><em>Verifica rapida:</em> i casi buoni sono $\{2, 4, 5, 6\}$, cioè $4$ su $6$, che semplificato fa proprio $\frac{2}{3}$!</p>`
  },
  attenzione: String.raw`<p>Non confondere eventi <strong>esclusivi</strong> (incompatibili) con eventi <strong>indipendenti</strong>: due eventi esclusivi con probabilità positiva non sono mai indipendenti, perché se succede uno è sicuro che l'altro <em>non</em> succede. Inoltre, se sommi due probabilità e ottieni più di $1$, hai quasi certamente dimenticato di sottrarre $P(A \cap B)$!</p>`
});
