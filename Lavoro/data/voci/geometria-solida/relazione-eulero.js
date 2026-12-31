window.FORMULARIO_VOCE({
  id: "relazione-eulero",
  categoria: "geometria-solida",
  sottocategoria: "solidi-eulero",
  titolo: "Relazione di Eulero per i poliedri",
  sottotitolo: "Il legame magico tra facce, vertici e spigoli di ogni poliedro convesso",
  paroleChiave: ["Eulero", "poliedri", "facce", "vertici", "spigoli", "cubo", "piramide", "ottaedro"],
  formula: String.raw`V - S + F = 2`,
  notaFormula: String.raw`$V$ = vertici, $S$ = spigoli, $F$ = facce. Equivalente a $F + V = S + 2$ (quaderno, pag. 36).`,
  diagramma: "eulero-poliedri",
  partenza: String.raw`<p>Prendi una scatola da scarpe, un dado da gioco o una piramide egizia: sono tutti <strong>poliedri convessi</strong> (solidi chiusi fatti di facce poligonali piatte, senza buchi). Anche se hanno forme completamente diverse, contando i loro <em>vertici</em> ($V$), gli <em>spigoli</em> ($S$) e le <em>facce</em> ($F$), la combinazione $V - S + F$ dà <strong>sempre esattamente $2$</strong>!</p>`,
  spiegazione: String.raw`<p>Ecco la verifica della relazione $V - S + F = 2$ sui principali poliedri:</p>
<table>
  <thead>
    <tr><th>Poliedro</th><th>Vertici ($V$)</th><th>Spigoli ($S$)</th><th>Facce ($F$)</th><th>$V - S + F$</th></tr>
  </thead>
  <tbody>
    <tr><td>Cubo</td><td>$8$</td><td>$12$</td><td>$6$</td><td>$8 - 12 + 6 = 2$</td></tr>
    <tr><td>Tetraedro (piramide triangolare)</td><td>$4$</td><td>$6$</td><td>$4$</td><td>$4 - 6 + 4 = 2$</td></tr>
    <tr><td>Piramide a base quadrata</td><td>$5$</td><td>$8$</td><td>$5$</td><td>$5 - 8 + 5 = 2$</td></tr>
    <tr><td>Ottaedro regolare</td><td>$6$</td><td>$12$</td><td>$8$</td><td>$6 - 12 + 8 = 2$</td></tr>
    <tr><td>Prisma a base triangolare</td><td>$6$</td><td>$9$</td><td>$5$</td><td>$6 - 9 + 5 = 2$</td></tr>
    <tr><td>Prisma a base esagonale</td><td>$12$</td><td>$18$</td><td>$8$</td><td>$12 - 18 + 8 = 2$</td></tr>
  </tbody>
</table>`,
  titoloDimostrazione: "Perché dà sempre 2 (l'idea dello schiacciamento sul tavolo)",
  dimostrazione: [
    {
      titolo: "Passo 1: Togli una faccia e apri il solido piatto",
      testo: String.raw`Immagina che il poliedro sia fatto di gomma: rimuovi una faccia (così $F$ scende temporaneamente a $F - 1$), afferra i bordi del foro e appiattisci tutto il resto su un tavolo senza strapparlo. Ottieni una rete piatta di poligoni che non si sovrappongono.`
    },
    {
      titolo: "Passo 2: Riduci ogni faccia a triangoli",
      testo: String.raw`Se una faccia della rete ha più di $3$ lati, traccia una diagonale al suo interno: aggiungi $+1$ spigolo e $+1$ faccia, ma il numero di vertici non cambia. Così la quantità $V - S + F_{\text{piana}}$ resta invariata ($0 + (-1) + 1 = 0$)!`
    },
    {
      titolo: "Passo 3: Rimuovi i triangoli dal bordo uno alla volta",
      testo: String.raw`Finché restano più triangoli, togli un triangolo esterno: se ha $1$ spigolo libero sul bordo, toglierlo elimina $1$ faccia, $1$ spigolo e $0$ vertici (variazione: $0 - (-1) + (-1) = 0$); se ha $2$ spigoli liberi, elimina $1$ faccia, $2$ spigoli e $1$ vertice (variazione: $-1 - (-2) + (-1) = 0$). Quindi $V - S + F_{\text{piana}}$ non cambia mai!`
    },
    {
      titolo: "Passo 4: Arriva all'ultimo triangolo e rimetti la faccia tolta",
      testo: String.raw`Alla fine resta un solo triangolo piatto: ha $V = 3$, $S = 3$, $F_{\text{piana}} = 1$, quindi $V - S + F_{\text{piana}} = 3 - 3 + 1 = 1$. Rimettendo al suo posto la faccia che avevamo tolto all'inizio ($+1$ faccia), torniamo al solido completo: $V - S + F = 1 + 1 = 2$.`
    }
  ],
  esempio: {
    testo: String.raw`Un poliedro convesso (come un prisma o un solido a facce miste) ha $12$ vertici e $20$ facce (è un icosaedro!). Quanti spigoli possiede?`,
    svolgimento: String.raw`<p>Dalla formula $V - S + F = 2$ ricaviamo gli spigoli: $S = V + F - 2$.</p><p>Sostituiamo $V = 12$ e $F = 20$: $S = 12 + 20 - 2 = 30$ spigoli.</p><p>Verifica: $12 - 30 + 20 = 2$. Esatto!</p>`
  },
  attenzione: String.raw`<p>Attenzione al segno meno davanti agli <strong>spigoli</strong> $S$! Un trucco per non dimenticare quale lettera ha il meno è pensare a un cubo: ha più spigoli ($12$) che vertici ($8$) o facce ($6$), quindi l'unico modo per ottenere $2$ è $8 + 6 - 12 = 2$. Inoltre la formula vale per i poliedri senza "buchi" (come quelli convessi): se un solido è forato come una ciambella, $V - S + F$ scende a $0$!</p>`
});
