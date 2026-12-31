window.FORMULARIO_VOCE({
  id: "punti-notevoli",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-fondamenti",
  titolo: "Punti notevoli del triangolo",
  sottotitolo: "Baricentro, incentro, circocentro e ortocentro: cosa sono e dove cadono",
  paroleChiave: ["punti notevoli", "baricentro", "incentro", "circocentro", "ortocentro", "2:1", "circonferenza inscritta", "circoscritta"],
  formula: String.raw`G \text{ (mediane)} \quad | \quad I \text{ (bisettrici)} \quad | \quad O \text{ (assi)} \quad | \quad H \text{ (altezze)}`,
  notaFormula: String.raw`Proprietà celebre del baricentro $G$: divide ogni mediana in rapporto $2 : 1$ ($AG = 2 \cdot GM$).`,
  diagramma: "punti-notevoli",
  partenza: String.raw`<p>In generale, se tracci tre rette a caso su un foglio, formano un piccolo triangolino e non si incontrano mai tutte nello stesso punto. La magia del triangolo è che le tre mediane si incontrano <strong>esattamente in un punto solo</strong> — e la stessa cosa succede alle tre bisettrici, ai tre assi e alle tre altezze!</p><p>Questi quattro punti speciali si chiamano <strong>punti notevoli</strong>.</p>`,
  spiegazione: String.raw`<div class="math-table-wrap"><table class="math-table"><thead><tr><th>Punto</th><th>Incontro di...</th><th>Dove cade</th><th>Proprietà chiave</th></tr></thead><tbody><tr><td><strong>Baricentro ($G$)</strong></td><td>3 mediane</td><td><strong>Sempre interno</strong></td><td>È il centro di equilibrio. Divide ogni mediana in parti <strong>$2 : 1$</strong> (la parte verso il vertice è il doppio di quella verso il lato: $AG = \frac{2}{3}AM$, $GM = \frac{1}{3}AM$).</td></tr><tr><td><strong>Incentro ($I$)</strong></td><td>3 bisettrici</td><td><strong>Sempre interno</strong></td><td>È equidistante dai 3 <strong>lati</strong>: è il centro della circonferenza <strong>inscritta</strong> (raggio $r = \frac{A}{p}$).</td></tr><tr><td><strong>Circocentro ($O$)</strong></td><td>3 assi</td><td>Acutangolo: interno<br>Rettangolo: punto medio ipotenusa<br>Ottusangolo: esterno</td><td>È equidistante dai 3 <strong>vertici</strong>: è il centro della circonferenza <strong>circoscritta</strong> (raggio $R$).</td></tr><tr><td><strong>Ortocentro ($H$)</strong></td><td>3 altezze (o prolungamenti)</td><td>Acutangolo: interno<br>Rettangolo: vertice dell'angolo retto<br>Ottusangolo: esterno</td><td>È legato alle altezze e ai triangoli rettangoli interni.</td></tr></tbody></table></div><p>Curiosità elegante: in ogni triangolo (non equilatero) i punti $O$, $G$ e $H$ stanno perfettamente allineati sulla stessa retta, chiamata <strong>retta di Eulero</strong>, con $GH = 2 \cdot GO$. Nel triangolo equilatero tutti e quattro ($G, I, O, H$) coincidono in un unico centro!</p>`,
  titoloDimostrazione: "Come ricordare posizione e proprietà senza imparare a memoria",
  dimostrazione: [
    {
      titolo: "Passo 1: Perché baricentro e incentro sono sempre interni",
      testo: String.raw`Ogni mediana e ogni bisettrice partono da un vertice e vanno a colpire il lato opposto, quindi viaggiano interamente <em>dentro</em> il triangolo. Due segmenti che stanno tutti dentro il triangolo non possono certo incontrarsi fuori!`
    },
    {
      titolo: "Passo 2: Perché nel triangolo rettangolo O sta sull'ipotenusa e H sul vertice retto",
      testo: String.raw`Nel triangolo rettangolo, i due cateti sono già perpendicolari tra loro: quindi sono già le altezze relative l'uno all'altro! Si incontrano per forza nel <strong>vertice dell'angolo retto</strong> ($H$). Inoltre, ogni angolo inscritto in una semicirconferenza è retto ($90^\circ$): quindi l'ipotenusa è il diametro della circonferenza circoscritta, e il centro ($O$) è il <strong>punto medio dell'ipotenusa</strong>.`
    },
    {
      titolo: "Passo 3: Intuizione del rapporto 2 : 1 del baricentro",
      testo: String.raw`Congiungi i punti medi $M$ (su $BC$) e $N$ (su $AC$) di due lati: per il teorema dei punti medi, $MN \parallel AB$ e $MN = \frac{1}{2}AB$. I triangoli $\triangle ABG$ e $\triangle MNG$ hanno gli angoli alterni interni uguali, quindi sono <strong>simili in rapporto $2 : 1$</strong>! Da qui segue subito che anche $AG = 2 \cdot GM$ e $BG = 2 \cdot GN$.`
    }
  ],
  esempio: {
    testo: String.raw`In un triangolo $ABC$, la mediana $AM$ misura $18\text{ cm}$ e $G$ è il baricentro. Quanto misurano i due tratti $AG$ e $GM$?`,
    svolgimento: String.raw`<p>Il baricentro $G$ divide la mediana $AM$ in rapporto $2 : 1$, cioè in $2 + 1 = 3$ parti uguali:</p><ul><li>La parte più corta (verso il lato $BC$) vale 1 parte: $GM = \frac{1}{3} \cdot 18 = 6\text{ cm}$.</li><li>La parte più lunga (verso il vertice $A$) vale 2 parti: $AG = \frac{2}{3} \cdot 18 = 12\text{ cm}$.</li></ul><p>Controllo: $12 + 6 = 18\text{ cm}$ e $12 = 2 \cdot 6$.</p>`
  },
  attenzione: String.raw`<p>Non invertire <strong>incentro</strong> e <strong>circocentro</strong>! Trucco: <strong>IN</strong>centro = cerchio <strong>IN</strong>scritto (tocca i lati da dentro, quindi è equidistante dai <em>lati</em>); <strong>CIRCO</strong>centro = cerchio <strong>CIRCO</strong>scritto (passa per le punte da fuori, quindi è equidistante dai <em>vertici</em>). E per il baricentro ricorda che il pezzo più lungo ($2/3$) sta sempre verso il <strong>vertice</strong>, dove il triangolo è più "largo" e va bilanciato.</p>`
});
