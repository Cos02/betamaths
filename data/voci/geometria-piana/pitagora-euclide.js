window.FORMULARIO_VOCE({
  id: "pitagora-euclide",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-notevoli",
  titolo: "Teorema di Pitagora e teoremi di Euclide",
  sottotitolo: "Le tre formule regine del triangolo rettangolo e delle sue proiezioni",
  paroleChiave: ["pitagora", "euclide", "primo euclide", "secondo euclide", "triangolo rettangolo", "ipotenusa", "cateti", "proiezioni", "altezza"],
  formula: String.raw`a^2 + b^2 = c^2 \quad | \quad a^2 = c\cdot p,\; b^2 = c\cdot q \quad | \quad h^2 = p\cdot q`,
  notaFormula: String.raw`Cateti $a, b$, ipotenusa $c$, altezza relativa all'ipotenusa $h$, proiezioni $p$ (di $a$) e $q$ (di $b$) con $p + q = c$.`,
  diagramma: "pitagora-euclide",
  partenza: String.raw`<p>Prendi un triangolo rettangolo $ABC$, con l'angolo retto in $C$ e l'ipotenusa $c = AB$ appoggiata come base. Se lasci cadere l'altezza $h = CH$ da $C$ sull'ipotenusa, spezzi il triangolo grande in <strong>due triangoli rettangoli più piccoli</strong> e dividi l'ipotenusa $c$ in due tratti: $p = BH$ (l'ombra, cioè la <strong>proiezione</strong>, del cateto $a$) e $q = AH$ (la proiezione del cateto $b$).</p><p>Il fatto straordinario è che entrambi i triangoli piccoli hanno gli stessi identici angoli di quello grande: sono <strong>tutti e tre simili</strong> tra loro! Da questa similitudine scaturiscono sia Euclide sia Pitagora.</p>`,
  spiegazione: String.raw`<div class="math-table-wrap"><table class="math-table"><thead><tr><th>Teorema</th><th>Formula</th><th>Formule inverse utili</th></tr></thead><tbody><tr><td><strong>Pitagora</strong></td><td>$a^2 + b^2 = c^2$</td><td>$c = \sqrt{a^2 + b^2}$, $\quad a = \sqrt{c^2 - b^2}$, $\quad b = \sqrt{c^2 - a^2}$</td></tr><tr><td><strong>1° di Euclide</strong></td><td>$a^2 = c \cdot p$ &nbsp;e&nbsp; $b^2 = c \cdot q$</td><td>$p = \frac{a^2}{c}$, $\quad q = \frac{b^2}{c}$, $\quad c = \frac{a^2}{p}$</td></tr><tr><td><strong>2° di Euclide</strong></td><td>$h^2 = p \cdot q$</td><td>$h = \sqrt{p \cdot q}$, $\quad p = \frac{h^2}{q}$, $\quad q = \frac{h^2}{p}$</td></tr></tbody></table></div><p>A parole, i due teoremi di Euclide dicono che: (1°) ogni cateto è <em>medio proporzionale</em> tra l'intera ipotenusa e la sua proiezione ($c : a = a : p$); (2°) l'altezza relativa all'ipotenusa è <em>media proporzionale</em> tra le due proiezioni dei cateti ($p : h = h : q$). E ricorda anche la comoda formula dell'area: $h = \frac{a \cdot b}{c}$!</p>`,
  titoloDimostrazione: "Dimostrazione con i triangoli simili",
  dimostrazione: [
    {
      titolo: "Passo 1: Riconosci i tre triangoli simili",
      testo: String.raw`Chiama $\alpha$ l'angolo in $A$ e $\beta$ l'angolo in $B$: siccome in $\triangle ABC$ c'è l'angolo retto in $C$, vale $\alpha + \beta = 90^\circ$. Nel triangolo rettangolo $ACH$ l'angolo in $A$ è $\alpha$, quindi l'angolo $\angle ACH$ deve essere $\beta$ ($90^\circ - \alpha$). Allo stesso modo, in $\triangle CBH$ l'angolo in $B$ è $\beta$, quindi $\angle BCH = \alpha$. I tre triangoli $\triangle ABC$, $\triangle ACH$ e $\triangle CBH$ hanno gli stessi angoli ($\alpha, \beta, 90^\circ$): sono <strong>tutti simili</strong>!`
    },
    {
      titolo: "Passo 2: Ricava il 1° teorema di Euclide",
      testo: String.raw`Confronta $\triangle ABC$ e $\triangle CBH$ mettendo in rapporto i lati opposti agli stessi angoli (ipotenusa e cateto opposto ad $\alpha$): $$\frac{AB}{BC} = \frac{BC}{BH} \implies \frac{c}{a} = \frac{a}{p} \implies a^2 = c \cdot p$$ Ripetendo il confronto tra $\triangle ABC$ e $\triangle ACH$ (ipotenusa e cateto opposto a $\beta$) ottieni: $$\frac{AB}{AC} = \frac{AC}{AH} \implies \frac{c}{b} = \frac{b}{q} \implies b^2 = c \cdot q$$`
    },
    {
      titolo: "Passo 3: Ricava il 2° teorema di Euclide",
      testo: String.raw`Confronta i due triangolini $\triangle ACH$ e $\triangle CBH$ mettendo in rapporto il cateto opposto a $\beta$ con quello opposto ad $\alpha$: $$\frac{AH}{CH} = \frac{CH}{BH} \implies \frac{q}{h} = \frac{h}{p} \implies h^2 = p \cdot q$$`
    },
    {
      titolo: "Passo 4: Somma le due formule di Euclide e ottieni Pitagora!",
      testo: String.raw`Sommando membro a membro $a^2 = c \cdot p$ e $b^2 = c \cdot q$, e ricordando che $p + q = c$, otteniamo direttamente il teorema di Pitagora: $$a^2 + b^2 = c \cdot p + c \cdot q = c(p + q) = c \cdot c = c^2$$`
    }
  ],
  esempio: {
    testo: String.raw`Nel classico triangolo rettangolo di cateti $a = 3\text{ cm}$ e $b = 4\text{ cm}$, calcola l'ipotenusa $c$, le proiezioni $p, q$ e l'altezza $h$.`,
    svolgimento: String.raw`<p><strong>Pitagora:</strong> $c = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5\text{ cm}$.</p><p><strong>1° di Euclide:</strong> $p = \frac{a^2}{c} = \frac{9}{5} = 1{,}8\text{ cm}$ e $q = \frac{b^2}{c} = \frac{16}{5} = 3{,}2\text{ cm}$. (Controllo: $1{,}8 + 3{,}2 = 5\text{ cm}$!)</p><p><strong>2° di Euclide:</strong> $h = \sqrt{p \cdot q} = \sqrt{1{,}8 \cdot 3{,}2} = \sqrt{5{,}76} = 2{,}4\text{ cm}$. (Controllo con l'area: $\frac{3 \cdot 4}{5} = 2{,}4\text{ cm}$, identico!)</p>`
  },
  attenzione: String.raw`<p>Pitagora ed Euclide valgono <strong>esclusivamente nei triangoli rettangoli</strong>! E nel 1° teorema di Euclide stai attento ad abbinare ogni cateto alla <em>sua</em> proiezione (quella subito sotto di lui, adiacente al cateto), non a quella dell'altro cateto. Infine ricorda che $\sqrt{a^2 + b^2}$ <strong>non</strong> è uguale a $a + b$!</p>`
});
