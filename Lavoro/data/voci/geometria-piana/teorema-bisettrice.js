window.FORMULARIO_VOCE({
  id: "teorema-bisettrice",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-notevoli",
  titolo: "Teorema della bisettrice",
  sottotitolo: "La bisettrice divide il lato opposto in parti proporzionali agli altri due lati",
  paroleChiave: ["bisettrice", "teorema", "proporzione", "talete", "lati", "AD", "DB", "AC", "CB"],
  formula: String.raw`AD : DB = AC : CB \qquad \Longleftrightarrow \qquad \frac{AD}{DB} = \frac{AC}{CB}`,
  notaFormula: String.raw`Nel triangolo $ABC$, $CD$ è la bisettrice interna dell'angolo in $C$ (con $D$ sul lato $AB$).`,
  diagramma: "bisettrice",
  partenza: String.raw`<p>Disegna un triangolo $ABC$ con un lato $AC$ più lungo dell'altro lato $CB$. Se ora tracci la <strong>bisettrice</strong> $CD$ che taglia l'angolo in $C$ esattamente a metà, dove va a cadere il punto $D$ sul lato $AB$? Non esattamente al centro! Cade più vicino al lato più corto.</p><p>In modo ancora più preciso: i due pezzetti $AD$ e $DB$ in cui viene tagliata la base stanno nello <strong>stesso identico rapporto</strong> dei due lati $AC$ e $CB$.</p>`,
  spiegazione: String.raw`<p>Puoi leggere la proporzione in due modi equivalenti (scambiando i medi, come in ogni proporzione):</p><ul><li><strong>Forma classica:</strong> $AD : DB = AC : CB$ (il rapporto dei due pezzetti sotto è uguale al rapporto dei due lati sopra).</li><li><strong>Forma "per lato":</strong> $AD : AC = DB : CB$ (ogni pezzetto sta al lato che gli sta vicino nello stesso rapporto).</li></ul><p>Nota che se il triangolo è isoscele ($AC = CB$), allora $AD : DB = 1$, cioè $AD = DB$: la bisettrice cade esattamente nel punto medio (torna la regola della mediana!).</p>`,
  titoloDimostrazione: "Dimostrazione tracciando una parallela e usando il teorema di Talete",
  dimostrazione: [
    {
      titolo: "Passo 1: Costruisci la parallela alla bisettrice",
      testo: String.raw`Dal vertice $B$, traccia una retta $r$ <strong>parallela alla bisettrice $CD$</strong> ($r \parallel CD$). Prolunga poi il lato $AC$ oltre $C$ finché incontra la retta $r$ in un punto $E$.`
    },
    {
      titolo: "Passo 2: Applica il teorema di Talete",
      testo: String.raw`Le due rette parallele $CD$ e $BE$ sono tagliate dalle due trasversali $AB$ e $AE$. Per il teorema di Talete (nel triangolo $ABE$), i segmenti tagliati sulle due trasversali sono proporzionali: $$\frac{AD}{DB} = \frac{AC}{CE}$$ Manca solo da far vedere che $CE$ è lungo esattamente quanto $CB$!`
    },
    {
      titolo: "Passo 3: Dimostra che il triangolo CBE è isoscele",
      testo: String.raw`Guarda gli angoli creati dalla parallela $BE \parallel CD$:<ul><li>$\angle ACD = \angle CEB$ perché sono <strong>corrispondenti</strong> rispetto alla trasversale $AE$.</li><li>$\angle DCB = \angle CBE$ perché sono <strong>alterni interni</strong> rispetto alla trasversale $BC$.</li></ul>Poiché $CD$ è una bisettrice, sappiamo che $\angle ACD = \angle DCB$. Quindi per confronto anche $\angle CEB = \angle CBE$! Il triangolo $CBE$ ha due angoli uguali, perciò è <strong>isoscele</strong> con $CE = CB$.`
    },
    {
      titolo: "Passo 4: Sostituisci e concludi",
      testo: String.raw`Sostituendo $CE = CB$ nella proporzione di Talete del Passo 2 otteniamo la tesi: $$\frac{AD}{DB} = \frac{AC}{CB} \qquad \text{cioè} \qquad AD : DB = AC : CB$$`
    }
  ],
  esempio: {
    testo: String.raw`Nel triangolo $ABC$ hai $AC = 10\text{ cm}$, $CB = 8\text{ cm}$ e la base $AB = 9\text{ cm}$. Tracci la bisettrice $CD$ dell'angolo in $C$. Quanto misurano i due segmenti $AD$ e $DB$?`,
    svolgimento: String.raw`<p>Applichiamo il teorema della bisettrice: $AD : DB = 10 : 8 = 5 : 4$. Questo significa che se $AD$ vale $5$ parti, $DB$ vale $4$ parti, e insieme formano $AB = 5 + 4 = 9$ parti!</p><p>Dato che l'intera base misura proprio $AB = 9\text{ cm}$, ciascuna parte vale $\frac{9}{9} = 1\text{ cm}$, quindi:</p><p>$$AD = 5\text{ cm} \qquad \text{e} \qquad DB = 4\text{ cm}$$</p><p>Guarda che bella verifica simmetrica con i numeri <strong>10-5-8-4</strong>: $\frac{AD}{DB} = \frac{5}{4} = \frac{10}{8} = \frac{AC}{CB}$! I lati $10$ e $8$ si rispecchiano esattamente dimezzati in $5$ e $4$.</p>`
  },
  attenzione: String.raw`<p>Non invertire l'ordine dei segmenti! Se al primo termine metti $AD$ (che sta sul lato di $A$, vicino ad $AC$), il terzo termine deve essere <strong>$AC$</strong>, non $CB$. Regola rapida: il pezzo di base sta sempre abbinato al lato adiacente (attaccato allo stesso vertice). E ricorda: la bisettrice <strong>non</strong> divide mai l'area a metà, tranne quando il triangolo è isoscele rispetto a quel vertice — l'area si divide nel rapporto $AC : CB$!</p>`
});
