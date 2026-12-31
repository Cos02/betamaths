window.FORMULARIO_VOCE({
  id: "classificazione-triangoli",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-fondamenti",
  titolo: "Classificazione dei triangoli",
  sottotitolo: "Come riconoscere un triangolo guardando i suoi lati o i suoi angoli",
  paroleChiave: ["triangolo", "classificazione", "scaleno", "isoscele", "equilatero", "acutangolo", "rettangolo", "ottusangolo", "disuguaglianza triangolare"],
  formula: String.raw`\text{3 lati} \quad \text{e} \quad \text{3 angoli} \qquad \text{con } \alpha + \beta + \gamma = 180^\circ`,
  notaFormula: String.raw`Ogni triangolo riceve sempre due etichette: una per i lati e una per gli angoli.`,
  diagramma: "classificazione-triangoli",
  partenza: String.raw`<p>Il triangolo è il poligono più semplice che esista: 3 lati, 3 vertici e 3 angoli. Eppure non sono tutti uguali: uno può essere lungo e appuntito, uno perfettamente simmetrico, uno con una "squadra" da $90^\circ$.</p><p>Per descrivere subito che tipo di triangolo abbiamo davanti, usiamo due criteri indipendenti: la <strong>lunghezza dei lati</strong> e l'<strong>ampiezza degli angoli</strong>.</p>`,
  spiegazione: String.raw`<p><strong>1. Classificazione rispetto ai lati:</strong></p><div class="math-table-wrap"><table class="math-table"><thead><tr><th>Nome</th><th>Lati</th><th>Cosa succede agli angoli</th></tr></thead><tbody><tr><td><strong>Scaleno</strong></td><td>Tutti e 3 diversi</td><td>Tutti e 3 diversi</td></tr><tr><td><strong>Isoscele</strong></td><td>Almeno 2 congruenti (lati obliqui)</td><td>I 2 angoli alla base sono congruenti</td></tr><tr><td><strong>Equilatero</strong></td><td>Tutti e 3 congruenti</td><td>Tutti e 3 congruenti e pari a $60^\circ$</td></tr></tbody></table></div><p><strong>2. Classificazione rispetto agli angoli:</strong></p><div class="math-table-wrap"><table class="math-table"><thead><tr><th>Nome</th><th>Angoli</th><th>Nota utile</th></tr></thead><tbody><tr><td><strong>Acutangolo</strong></td><td>Tutti e 3 acuti ($< 90^\circ$)</td><td>Include sempre l'equilatero</td></tr><tr><td><strong>Rettangolo</strong></td><td>1 retto ($= 90^\circ$) e 2 acuti</td><td>I 2 angoli acuti sono complementari (somma $90^\circ$)</td></tr><tr><td><strong>Ottusangolo</strong></td><td>1 ottuso ($> 90^\circ$) e 2 acuti</td><td>Non può avere più di un angolo ottuso</td></tr></tbody></table></div><p>Un triangolo può combinare le due etichette! Ad esempio, una squadra da disegno da $45^\circ\text{-}45^\circ\text{-}90^\circ$ è un triangolo <strong>rettangolo isoscele</strong>.</p>`,
  titoloDimostrazione: "Come capire se tre segmenti chiudono davvero un triangolo",
  dimostrazione: [
    {
      titolo: "Passo 1: Disuguaglianza triangolare",
      testo: String.raw`Non tre bastoncini qualunque riescono a formare un triangolo! Prova con $2\text{ cm}$, $3\text{ cm}$ e $10\text{ cm}$: anche stesi piatti, i due piccoli insieme arrivano solo a $5\text{ cm}$ e non si toccano mai. Regola d'oro: <strong>ogni lato deve essere strettamente minore della somma degli altri due</strong> (in pratica basta controllare il lato più lungo $c < a + b$).`
    },
    {
      titolo: "Passo 2: Perché al massimo un angolo retto o ottuso",
      testo: String.raw`La somma degli angoli interni è sempre $180^\circ$. Se ci fossero due angoli retti, farebbero già $90^\circ + 90^\circ = 180^\circ$ lasciando $0^\circ$ al terzo angolo (impossibile). A maggior ragione non possono esserci due angoli ottusi.`
    },
    {
      titolo: "Passo 3: Relazione tra lato e angolo opposto",
      testo: String.raw`In ogni triangolo, a lato maggiore sta opposto angolo maggiore, e a lati congruenti stanno opposti angoli congruenti. Ecco perché nel triangolo rettangolo l'ipotenusa (opposta ai $90^\circ$) è sempre il lato più lungo, e nel triangolo isoscele gli angoli alla base sono uguali.`
    }
  ],
  esempio: {
    testo: String.raw`Un triangolo ha lati $5\text{ cm}, 5\text{ cm}, 8\text{ cm}$ e angoli $37^\circ, 37^\circ, 106^\circ$ (arrotondati). Come lo classifichi? È costruibile?`,
    svolgimento: String.raw`<p><strong>Controllo esistenza:</strong> il lato più lungo è $8\text{ cm}$. Confrontiamo con la somma degli altri due: $5 + 5 = 10 > 8$. Sì, esiste!</p><p><strong>Rispetto ai lati:</strong> due lati sono uguali ($5\text{ cm}$), quindi è <strong>isoscele</strong>.</p><p><strong>Rispetto agli angoli:</strong> c'è un angolo ottuso ($106^\circ > 90^\circ$), quindi è <strong>ottusangolo</strong>. Risposta completa: triangolo <strong>isoscele ottusangolo</strong>.</p>`
  },
  attenzione: String.raw`<p>Secondo la definizione matematica moderna, un triangolo <strong>equilatero è anche isoscele</strong> (perché "almeno 2 lati congruenti" è soddisfatta anche quando sono 3!). Invece un triangolo equilatero non potrà <em>mai</em> essere rettangolo né ottusangolo, perché i suoi angoli sono sempre fissati a $60^\circ$.</p>`
});
