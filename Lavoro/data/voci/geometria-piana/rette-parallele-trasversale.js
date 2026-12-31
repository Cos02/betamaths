window.FORMULARIO_VOCE({
  id: "rette-parallele-trasversale",
  categoria: "geometria-piana",
  sottocategoria: "angoli-rette",
  titolo: "Rette parallele tagliate da una trasversale",
  sottotitolo: "Tutti gli 8 angoli che si formano e quali sono uguali o supplementari",
  paroleChiave: ["rette", "parallele", "trasversale", "corrispondenti", "alterni", "interni", "esterni", "coniugati", "180"],
  formula: String.raw`r \parallel s \implies \begin{cases} \text{corrispondenti e alterni: } \alpha \cong \beta \\ \text{coniugati: } \alpha + \beta = 180^\circ \end{cases}`,
  notaFormula: String.raw`Basta conoscere 1 solo degli 8 angoli per trovarli tutti gli altri 7!`,
  diagramma: "rette-parallele",
  partenza: String.raw`<p>Immagina due binari del treno perfettamente paralleli ($r \parallel s$) attraversati da una strada dritta inclinata, chiamata <strong>trasversale</strong> ($t$). Si creano due incroci identici, ciascuno con 4 angoli: in tutto <strong>8 angoli</strong>.</p><p>Chiamiamo <strong>fascia interna</strong> la striscia compresa tra le due parallele $r$ e $s$, e <strong>zona esterna</strong> tutto ciò che sta sopra $r$ o sotto $s$. Per orientarci rispetto alla trasversale $t$, diciamo invece <em>stesso lato</em> o <em>lati opposti</em>.</p>`,
  spiegazione: String.raw`<p>Quando $r$ e $s$ sono parallele, le 5 famiglie di coppie (uno preso sull'incrocio con $r$ e uno sull'incrocio con $s$) obbediscono a regole fisse:</p><div class="math-table-wrap"><table class="math-table"><thead><tr><th>Tipo di coppia</th><th>Posizione rispetto a $r, s$</th><th>Posizione rispetto a $t$</th><th>Relazione</th></tr></thead><tbody><tr><td><strong>Corrispondenti</strong></td><td>Uno interno, uno esterno (stessa "posizione" nei due incroci)</td><td>Stesso lato</td><td><strong>Congruenti</strong> ($\alpha = \beta$)</td></tr><tr><td><strong>Alterni interni</strong></td><td>Entrambi interni (forma a "Z")</td><td>Lati opposti</td><td><strong>Congruenti</strong> ($\alpha = \beta$)</td></tr><tr><td><strong>Alterni esterni</strong></td><td>Entrambi esterni</td><td>Lati opposti</td><td><strong>Congruenti</strong> ($\alpha = \beta$)</td></tr><tr><td><strong>Coniugati interni</strong></td><td>Entrambi interni (forma a "C" o "U")</td><td>Stesso lato</td><td><strong>Supplementari</strong> ($\alpha + \beta = 180^\circ$)</td></tr><tr><td><strong>Coniugati esterni</strong></td><td>Entrambi esterni</td><td>Stesso lato</td><td><strong>Supplementari</strong> ($\alpha + \beta = 180^\circ$)</td></tr></tbody></table></div><p>Vale anche il <strong>criterio inverso</strong>: se due rette tagliate da una trasversale formano anche solo una coppia di angoli alterni (o corrispondenti) congruenti, oppure coniugati supplementari, allora le due rette sono sicuramente parallele.</p>`,
  titoloDimostrazione: "Perché bastano gli angoli corrispondenti per dimostrare gli altri",
  dimostrazione: [
    {
      titolo: "Passo 1: Parti dai corrispondenti (copia traslata)",
      testo: String.raw`Poiché $r \parallel s$, puoi immaginare di far scorrere l'incrocio su $r$ lungo la trasversale $t$ fino a farlo sovrapporre perfettamente all'incrocio su $s$. Per questo gli <strong>angoli corrispondenti sono congruenti</strong> (è la proprietà di base delle parallele).`
    },
    {
      titolo: "Passo 2: Ricava gli alterni interni ed esterni",
      testo: String.raw`Prendi un angolo interno $\alpha$ su $r$ e il suo corrispondente $\alpha'$ su $s$ ($\alpha = \alpha'$). L'angolo opposto al vertice di $\alpha'$ è proprio l'alterno interno di $\alpha$! Poiché gli angoli opposti al vertice sono congruenti, anche gli <strong>alterni interni sono congruenti</strong>. Lo stesso trucco funziona per gli <strong>alterni esterni</strong>.`
    },
    {
      titolo: "Passo 3: Ricava i coniugati interni ed esterni",
      testo: String.raw`L'angolo coniugato interno $\beta$ sta sullo stesso lato di $t$, accanto all'angolo corrispondente $\alpha'$ lungo la retta $s$. Quindi $\alpha' + \beta = 180^\circ$. Dato che $\alpha = \alpha'$, sostituendo otteniamo $\alpha + \beta = 180^\circ$: i <strong>coniugati interni sono supplementari</strong>. Stesso ragionamento per i coniugati esterni.`
    }
  ],
  esempio: {
    testo: String.raw`Due rette parallele $r \parallel s$ sono tagliate da una trasversale $t$. Un angolo acuto su $r$ misura $58^\circ$. Quanto misurano il suo alterno interno e il suo coniugato interno su $s$?`,
    svolgimento: String.raw`<p><strong>Alterno interno:</strong> gli alterni interni sono congruenti, quindi misura esattamente $58^\circ$.</p><p><strong>Coniugato interno:</strong> i coniugati interni sono supplementari, quindi misura $180^\circ - 58^\circ = 122^\circ$.</p><p>In generale, di tutti gli 8 angoli formati da $r, s$ e $t$, ce ne sono quattro acuti da $58^\circ$ e quattro ottusi da $122^\circ$!</p>`
  },
  attenzione: String.raw`<p>Queste relazioni valgono <strong>soltanto se $r$ e $s$ sono parallele</strong>! Se le due rette sono leggermente storte e si incontrerebbero da qualche parte, le coppie continuano a chiamarsi "corrispondenti", "alterni" e "coniugati", ma <strong>non</strong> sono più congruenti né supplementari. Trucco visivo: se una delle due rette è trasversale a due parallele, controlla sempre a occhio se l'angolo è acuto o ottuso — tra i due tipi possibili, tutti gli acuti sono uguali tra loro e tutti gli ottusi sono uguali tra loro.</p>`
});
