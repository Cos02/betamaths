window.FORMULARIO_VOCE({
  id: "teorema-talete",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-notevoli",
  titolo: "Teorema di Talete",
  sottotitolo: "Un fascio di rette parallele taglia su due trasversali segmenti proporzionali",
  paroleChiave: ["talete", "fascio di parallele", "proporzionali", "trasversali", "corrispondenti", "rapporti", "ombra"],
  formula: String.raw`AB : A'B' = CD : C'D' \qquad \Longleftrightarrow \qquad AB : CD = A'B' : C'D'`,
  notaFormula: String.raw`Le due scritture sono equivalenti (basta scambiare i termini medi): vale anche in forma di frazione $\frac{AB}{CD} = \frac{A'B'}{C'D'}$.`,
  diagramma: "talete",
  partenza: String.raw`<p>Immagina un quaderno a righe orizzontali perfettamente parallele e appoggia sopra due matite inclinate in modo diverso (due <strong>trasversali</strong>). La matita più inclinata tocca righe più distanti lungo la sua lunghezza rispetto a quella messa verticale, ma entrambe saltano lo stesso identico numero di righe!</p><p>Quindi se sulla prima matita un tratto è il <strong>doppio</strong> (o il triplo) di un altro tratto, anche il tratto corrispondente sulla seconda matita sarà esattamente il <strong>doppio</strong> (o il triplo) del suo corrispondente!</p>`,
  spiegazione: String.raw`<p>Considera un <strong>fascio di rette parallele</strong> (tre o più rette parallele) tagliato da due trasversali $t$ e $t'$. Chiamiamo $A, B, C, D$ i punti sulla prima trasversale e $A', B', C', D'$ i punti <strong>corrispondenti</strong> (sulle stesse rette parallele) sulla seconda trasversale.</p><ul><li><strong>Confronto tra le due trasversali:</strong> $AB : A'B' = CD : C'D'$ (il fattore di "allungamento" $\frac{A'B'}{AB}$ è costante per tutte le coppie!).</li><li><strong>Confronto sulla stessa trasversale:</strong> $AB : CD = A'B' : C'D'$ (ottenuta permutando i medi: se $CD$ è il doppio di $AB$, allora $C'D'$ è il doppio di $A'B'$).</li></ul><p><strong>Corollario nei triangoli:</strong> se in un triangolo $ABC$ tracci una retta parallela alla base $AB$ che taglia $AC$ in $D$ e $BC$ in $E$, i lati restano tagliati in segmenti proporzionali ($AD : DC = BE : EC$) e il triangolino $CDE$ risulta simile al triangolo grande $ABC$!</p>`,
  titoloDimostrazione: "Spiegazione intuitiva con il 'taglio a fettine uguali'",
  dimostrazione: [
    {
      titolo: "Passo 1: Cosa succede se due segmenti sono uguali (AB = CD)",
      testo: String.raw`Disegna la parallela alla prima trasversale passante per $A'$ e quella passante per $C'$. Si formano due parallelogrammi (che copiano $AB$ e $CD$ accanto ad $A'B'$ e $C'D'$) e due triangolini con gli stessi identici angoli (corrispondenti fra parallele) e un lato uguale ($AB = CD$). Per il 2° criterio <strong>ALA</strong>, i due triangolini sono congruenti, quindi <strong>$A'B' = C'D'$</strong>! Se i gradini sono uguali a sinistra, sono uguali anche a destra.`
    },
    {
      titolo: "Passo 2: Taglia in unità uguali (esempio 2 : 3)",
      testo: String.raw`Immagina che $AB$ misuri $2$ unità e $CD$ misuri $3$ unità (quindi $AB : CD = 2 : 3$). Passando rette parallele in ogni tacca, spezzi $AB$ in $2$ fettine uguali e $CD$ in $3$ fettine uguali. Per il Passo 1, anche sulla seconda trasversale $A'B'$ si divide in $2$ fettine tutte uguali tra loro e $C'D'$ si divide in $3$ di quelle stesse fettine!`
    },
    {
      titolo: "Passo 3: Leggi la proporzione",
      testo: String.raw`Contando le fettine sulla seconda trasversale trovi subito che $A'B' : C'D' = 2 : 3 = AB : CD$. E scambiando i medi della proporzione ottieni anche la forma equivalente $AB : A'B' = CD : C'D'$! (Lo stesso principio vale per qualsiasi rapporto reale, approssimando con tacche sempre più fini.)`
    }
  ],
  esempio: {
    testo: String.raw`Tre rette parallele tagliano due trasversali nei punti $A, B, C$ e $A', B', C'$. Sai che $AB = 3\text{ cm}$, $BC = 6\text{ cm}$ e $A'B' = 5\text{ cm}$. Quanto misura $B'C'$?`,
    svolgimento: String.raw`<p>Applichiamo Talete nella forma $AB : BC = A'B' : B'C'$:</p><p>$$3 : 6 = 5 : B'C' \implies B'C' = \frac{6 \cdot 5}{3} = 10\text{ cm}$$</p><p>Controllo intuitivo: sulla prima trasversale $BC$ è il <strong>doppio</strong> di $AB$ ($6 = 2 \cdot 3$), quindi sulla seconda $B'C'$ deve essere il doppio di $A'B'$ ($10 = 2 \cdot 5$). Oppure usando l'altra forma: $\frac{AB}{A'B'} = \frac{3}{5} = \frac{6}{10} = \frac{BC}{B'C'}$!</p>`
  },
  attenzione: String.raw`<p>Il teorema di Talete garantisce la proporzionalità tra <strong>segmenti corrispondenti</strong>, cioè compresi esattamente tra le <strong>stesse due rette parallele</strong>. Non abbinare un segmento "superiore" sulla prima trasversale con uno "inferiore" sulla seconda! Inoltre, le rette devono essere davvero parallele: basta che una sia leggermente storta e la proporzione si rompe.</p>`
});
