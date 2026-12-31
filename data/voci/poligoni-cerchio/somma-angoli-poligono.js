window.FORMULARIO_VOCE({
  id: "somma-angoli-poligono",
  categoria: "poligoni-cerchio",
  sottocategoria: "poligoni",
  titolo: "Somma degli angoli di un poligono",
  sottotitolo: "Angoli interni, angolo singolo regolare e somma degli angoli esterni",
  paroleChiave: ["somma", "angoli", "interni", "esterni", "poligono", "regolare", "triangolazione"],
  formula: String.raw`S_i = (n-2)\cdot 180^\circ = 180^\circ n - 360^\circ`,
  notaFormula: String.raw`Poligono regolare: singolo angolo $\alpha = \frac{(n-2)\cdot 180^\circ}{n}$. Somma angoli esterni (convesso): $S_e = 360^\circ$.`,
  diagramma: "somma-angoli-poligono",
  partenza: String.raw`<p>Sappiamo che in ogni triangolo gli angoli interni sommano $180^\circ$. Cosa succede se il poligono ha $4$, $5$, $6$ o $n$ lati? Basta tagliarlo in triangoli senza incrociare le linee per scoprire una regola semplicissima che vale per qualunque numero di lati $n \ge 3$.</p>`,
  spiegazione: String.raw`<p>In un poligono di $n$ lati:</p>
<ul>
  <li><strong>Somma degli angoli interni:</strong> $S_i = (n-2)\cdot 180^\circ$, equivalente a $180^\circ n - 360^\circ$. Ogni volta che aggiungi un lato al poligono, la somma cresce di $180^\circ$.</li>
  <li><strong>Singolo angolo interno (solo se il poligono è regolare):</strong> poiché tutti gli $n$ angoli sono uguali, basta dividere per $n$: $\alpha = \frac{(n-2)\cdot 180^\circ}{n}$.</li>
  <li><strong>Somma degli angoli esterni (poligono convesso):</strong> vale sempre $360^\circ$, indipendentemente dal numero di lati! Se il poligono è regolare, ogni angolo esterno misura $\beta = \frac{360^\circ}{n}$.</li>
</ul>`,
  titoloDimostrazione: "Da dove viene la formula (triangolazione)",
  dimostrazione: [
    {
      titolo: "Passo 1: Scegli un vertice e traccia le diagonali",
      testo: String.raw`Prendi un poligono convesso di $n$ lati e scegli un solo vertice $A$. Traccia tutte le diagonali che partono da $A$: non puoi tracciarle verso $A$ stesso né verso i $2$ vertici vicini (quelli sono lati), quindi partono esattamente $n - 3$ diagonali.`
    },
    {
      titolo: "Passo 2: Conta i triangoli formati",
      testo: String.raw`Queste $n - 3$ diagonali tagliano il poligono in $n - 2$ triangoli (controlla: nel quadrato $n=4$ tracci $1$ diagonale e ottieni $2$ triangoli; nel pentagono $n=5$ tracci $2$ diagonali e ottieni $3$ triangoli).`
    },
    {
      titolo: "Passo 3: Somma gli angoli di tutti i triangoli",
      testo: String.raw`Gli angoli di quei $n - 2$ triangoli ricoprono perfettamente tutti gli angoli interni del poligono, senza sovrapposizioni. Poiché ogni triangolo vale $180^\circ$, otteniamo: $S_i = (n-2)\cdot 180^\circ = 180^\circ n - 360^\circ$.`
    },
    {
      titolo: "Passo 4: Perché gli angoli esterni sommano 360°",
      testo: String.raw`In ogni vertice, l'angolo interno più il corrispondente angolo esterno formano un angolo piatto ($180^\circ$). Sommando su tutti gli $n$ vertici si ottiene $180^\circ n$. Togliendo la somma degli interni resta: $S_e = 180^\circ n - (180^\circ n - 360^\circ) = 360^\circ$. Immagina anche di camminare lungo il perimetro: per tornare al punto di partenza devi fare esattamente un giro completo ($360^\circ$).`
    }
  ],
  esempio: {
    testo: String.raw`Trova la somma degli angoli interni, la misura di un angolo interno e quella di un angolo esterno di un ottagono regolare ($n = 8$).`,
    svolgimento: String.raw`<p><strong>Somma angoli interni:</strong> $S_i = (8-2)\cdot 180^\circ = 6 \cdot 180^\circ = 1080^\circ$.</p><p><strong>Singolo angolo interno:</strong> $\alpha = \frac{1080^\circ}{8} = 135^\circ$.</p><p><strong>Singolo angolo esterno:</strong> $\beta = \frac{360^\circ}{8} = 45^\circ$. Verifica: $\alpha + \beta = 135^\circ + 45^\circ = 180^\circ$.</p>`
  },
  attenzione: String.raw`<p>Spesso nei poligoni regolari è molto più rapido trovare prima l'angolo esterno $\beta = \frac{360^\circ}{n}$ e poi fare $\alpha = 180^\circ - \beta$. Per un ottagono: $360^\circ / 8 = 45^\circ$, quindi $180^\circ - 45^\circ = 135^\circ$ in un secondo! Ricorda inoltre che la formula per il singolo angolo $\frac{(n-2)\cdot 180^\circ}{n}$ funziona solo se il poligono è <strong>equiangolo</strong> (ad esempio regolare).</p>`
});
