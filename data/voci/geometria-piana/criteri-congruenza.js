window.FORMULARIO_VOCE({
  id: "criteri-congruenza",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-fondamenti",
  titolo: "Criteri di congruenza dei triangoli",
  sottotitolo: "I dati minimi per essere sicuri che due triangoli sono identici e sovrapponibili",
  paroleChiave: ["congruenza", "criteri", "LAL", "ALA", "LLL", "triangoli rettangoli", "CC", "CA", "IA", "CI", "uguali"],
  formula: String.raw`\text{Generali: } \text{LAL, ALA, LLL} \qquad | \qquad \text{Rettangoli: } \text{CC, CA, IA, CI}`,
  notaFormula: String.raw`Due triangoli congruenti ($\triangle ABC \cong \triangle A'B'C'$) hanno tutti e 3 i lati e tutti e 3 gli angoli uguali.`,
  diagramma: "criteri-congruenza",
  partenza: String.raw`<p>Due triangoli sono <strong>congruenti</strong> quando sono la copia esatta l'uno dell'altro: anche se sono ruotati o capovolti sul foglio, puoi ritagliarne uno e appoggiarlo perfettamente sopra l'altro.</p><p>Per verificarlo non serve misurare tutti e 6 gli elementi (3 lati + 3 angoli): i <strong>criteri di congruenza</strong> ti dicono quali sono i pochissimi pezzi sufficienti a "bloccare" completamente la forma e la grandezza del triangolo.</p>`,
  spiegazione: String.raw`<p><strong>I 3 criteri generali (valgono per qualsiasi triangolo):</strong></p><div class="math-table-wrap"><table class="math-table"><thead><tr><th>Criterio</th><th>Sigla</th><th>Cosa deve coincidere</th><th>Nota pratica</th></tr></thead><tbody><tr><td><strong>1° criterio</strong></td><td><strong>LAL</strong></td><td>Due lati e l'angolo <strong>compreso</strong> tra essi</td><td>L'angolo deve stare proprio "in mezzo" ai due lati</td></tr><tr><td><strong>2° criterio</strong></td><td><strong>ALA</strong></td><td>Un lato e i due angoli <strong>adiacenti</strong> ad esso</td><td>Vale anche in forma AAL: se 2 angoli sono uguali, anche il 3° lo è (somma $180^\circ$)!</td></tr><tr><td><strong>3° criterio</strong></td><td><strong>LLL</strong></td><td>Tutti e tre i lati</td><td>Un triangolo costruito con 3 asticelle non si può deformare</td></tr></tbody></table></div><p><strong>I 4 criteri per i triangoli rettangoli:</strong> poiché un angolo è <em>già</em> uguale ($90^\circ$), basta confrontare soltanto <strong>2 elementi</strong>!</p><div class="math-table-wrap"><table class="math-table"><thead><tr><th>Sigla</th><th>Elementi congruenti</th><th>Da dove deriva</th></tr></thead><tbody><tr><td><strong>CC</strong></td><td>Due cateti ($a, b$)</td><td>È il 1° criterio <strong>LAL</strong>, perché l'angolo di $90^\circ$ è compreso tra i due cateti</td></tr><tr><td><strong>CA</strong></td><td>Un cateto e un angolo acuto corrispondente</td><td>È il 2° criterio <strong>ALA</strong> (o AAL, se l'angolo è opposto al cateto)</td></tr><tr><td><strong>IA</strong></td><td>L'ipotenusa e un angolo acuto</td><td>È il 2° criterio generalizzato (<strong>AAL</strong>): fissati $90^\circ$ e un angolo acuto, il terzo è obbligato</td></tr><tr><td><strong>CI</strong></td><td>Un cateto e l'ipotenusa</td><td>Caso speciale! Con Pitagora ($b = \sqrt{c^2 - a^2}$) anche il secondo cateto risulta uguale</td></tr></tbody></table></div>`,
  titoloDimostrazione: "Perché funzionano (e perché il criterio CI è un bonus del triangolo rettangolo)",
  dimostrazione: [
    {
      titolo: "Passo 1: Cosa significa 'bloccato' in modo rigido",
      testo: String.raw`In <strong>LAL</strong> disegni i due lati all'angolo fissato: gli estremi liberi determinano un unico terzo lato possibile. In <strong>ALA</strong> fissi la base e i due angoli agli estremi: le due semirette si possono incrociare in un solo punto. In <strong>LLL</strong>, una volta fissata la base, il terzo vertice si trova all'unica intersezione possibile tra due archi di compasso (uno per ciascun lato).`
    },
    {
      titolo: "Passo 2: La variante AAL del secondo criterio",
      testo: String.raw`Supponiamo di conoscere un lato e <em>due angoli qualunque</em> (anche uno non adiacente). Siccome la somma degli angoli interni è sempre $180^\circ$, anche il terzo angolo è automaticamente determinato e uguale nei due triangoli: così ricadiamo nel classico <strong>ALA</strong>.`
    },
    {
      titolo: "Passo 3: Perché CI funziona nei rettangoli (ma LLA non vale in generale!)",
      testo: String.raw`Se due triangoli rettangoli hanno un cateto $a$ e l'ipotenusa $c$ congruenti, per il teorema di Pitagora il secondo cateto vale $b = \sqrt{c^2 - a^2}$ in entrambi. Quindi hanno tutti e tre i lati uguali e sono congruenti per <strong>LLL</strong>!`
    }
  ],
  esempio: {
    testo: String.raw`In un triangolo isoscele $ABC$ (con $AC = BC$), tracci l'altezza $CH$ relativa alla base $AB$. Dimostra che $CH$ divide il triangolo in due triangoli congruenti (e quindi è anche mediana e bisettrice).`,
    svolgimento: String.raw`<p>Considera i due triangoli $ACH$ e $BCH$. Entrambi sono <strong>rettangoli</strong> in $H$ (perché $CH \perp AB$).</p><p>Confrontiamoli: hanno l'ipotenusa congruente ($AC = BC$, per ipotesi di isoscele) e il cateto $CH$ in comune ($CH = CH$).</p><p>Per il criterio <strong>CI</strong> (cateto e ipotenusa), i due triangoli sono congruenti: $\triangle ACH \cong \triangle BCH$. Da questo segue subito $AH = BH$ (quindi $CH$ è anche mediana) e $\angle ACH = \angle BCH$ (quindi $CH$ è anche bisettrice)!</p>`
  },
  attenzione: String.raw`<p>Due combinazioni sono <strong>false trappole</strong> che NON garantiscono la congruenza:</p><ul><li><strong>AAA</strong> (tre angoli uguali): i triangoli hanno la stessa forma ma possono essere uno piccolo e uno gigante (sono <em>simili</em>, non congruenti!).</li><li><strong>LLA</strong> (due lati e un angolo <em>non</em> compreso): in un triangolo generico, se l'angolo non è retto né ottuso, si possono spesso chiudere due triangoli diversi! Funziona solo quando l'angolo dato è $90^\circ$ (criterio CI) oppure ottuso.</li></ul>`
});
