window.FORMULARIO_VOCE({
  id: "piramide",
  categoria: "geometria-solida",
  sottocategoria: "solidi-eulero",
  titolo: "Piramide",
  sottotitolo: "Area laterale, totale, volume e perché compare sempre il fattore 1/3",
  paroleChiave: ["piramide", "apotema", "altezza", "area laterale", "volume", "un terzo"],
  formula: String.raw`A_L = \frac{P_b \cdot a}{2} \qquad A_T = A_L + A_b \qquad V = \frac{A_b \cdot h}{3}`,
  notaFormula: String.raw`In una piramide retta, l'apotema $a$ (altezza delle facce triangolari) è legato ad altezza $h$ e raggio inscritto nella base $r_b$ da $a = \sqrt{h^2 + r_b^2}$.`,
  diagramma: "piramide",
  partenza: String.raw`<p>Una <strong>piramide</strong> ha una sola base (un poligono qualsiasi) e tutte le facce laterali sono triangoli che salgono fino a incontrarsi in un unico punto in cima, il <em>vertice</em>. Se la base è un poligono regolare e il vertice cade esattamente sopra il centro della base, la piramide è <strong>retta regolare</strong> e tutte le facce laterali sono triangoli isosceli uguali.</p>`,
  spiegazione: String.raw`<ul>
  <li><strong>Area laterale (piramide retta):</strong> $A_L = \frac{P_b \cdot a}{2}$, dove $a$ è l'<strong>apotema della piramide</strong> (cioè l'altezza di una faccia triangolare, inclinata!).</li>
  <li><strong>Area totale:</strong> poiché la base è una sola, $A_T = A_L + A_b$.</li>
  <li><strong>Volume (vale per QUALSIASI piramide, anche obliqua!):</strong> $V = \frac{A_b \cdot h}{3}$, dove $h$ è l'<strong>altezza verticale</strong> (perpendicolare al piano della base).</li>
</ul>`,
  titoloDimostrazione: "Perché il volume ha il fattore 1/3 (il trucco del cubo diviso in 6 piramidi)",
  dimostrazione: [
    {
      titolo: "Passo 1: Taglia un cubo in 6 piramidi identiche",
      testo: String.raw`Prendi un cubo di lato $l$ e fissa il suo centro geometrico $O$ (proprio in mezzo al cubo). Unendo $O$ a tutti gli $8$ vertici del cubo, lo tagli perfettamente in <strong>$6$ piramidi a base quadrata tutte uguali</strong>: una appoggiata su ciascuna delle $6$ facce del cubo!`
    },
    {
      titolo: "Passo 2: Misura base e altezza di una piramide",
      testo: String.raw`Ciascuna di queste $6$ piramidi ha come base una faccia del cubo (quindi $A_b = l^2$) e come altezza esattamente metà del lato del cubo (perché $O$ è al centro): $h = \frac{l}{2}$, quindi $l = 2h$.`
    },
    {
      titolo: "Passo 3: Calcola il volume di una sola piramide",
      testo: String.raw`Poiché $6$ piramidi riempiono esattamente il cubo di volume $l^3$, il volume di una singola piramide è: $V = \frac{l^3}{6} = \frac{l^2 \cdot l}{6} = \frac{A_b \cdot (2h)}{6} = \frac{A_b \cdot h}{3}$. (Con il principio di Cavalieri, lo stesso fattore $\frac{1}{3}$ vale poi per qualunque piramide di qualsiasi base!)`
    },
    {
      titolo: "Passo 4: Da dove viene l'area laterale",
      testo: String.raw`In una piramide retta, ogni faccia triangolare ha la stessa altezza $a$ (l'apotema). Sommando le aree $\frac{l_i \cdot a}{2}$ di tutte le facce e raccogliendo $\frac{a}{2}$ si ottiene $A_L = \frac{P_b \cdot a}{2}$.`
    }
  ],
  esempio: {
    testo: String.raw`Una piramide regolare a base quadrata ha lato di base $l = 6\text{ cm}$ e altezza $h = 4\text{ cm}$. Calcola apotema, $A_L$, $A_T$ e $V$.`,
    svolgimento: String.raw`<p>Base: $A_b = 6^2 = 36\text{ cm}^2$, $P_b = 4 \cdot 6 = 24\text{ cm}$, apotema di base $r_b = \frac{6}{2} = 3\text{ cm}$.</p><p><strong>Apotema della piramide:</strong> $a = \sqrt{h^2 + r_b^2} = \sqrt{4^2 + 3^2} = \sqrt{25} = 5\text{ cm}$.</p><p><strong>Aree:</strong> $A_L = \frac{24 \cdot 5}{2} = 60\text{ cm}^2$, $A_T = 60 + 36 = 96\text{ cm}^2$.</p><p><strong>Volume:</strong> $V = \frac{36 \cdot 4}{3} = 48\text{ cm}^3$.</p>`
  },
  attenzione: String.raw`<p>Non scambiare mai l'<strong>apotema</strong> $a$ con l'<strong>altezza</strong> $h$! L'apotema $a$ (inclinato, lungo la faccia) serve per le <em>aree</em>; l'altezza $h$ (verticale, interna) serve per il <em>volume</em>. Inoltre $a$ è sempre più lungo di $h$ perché è l'ipotenusa del triangolo rettangolo interno con cateti $h$ e $r_b$!</p>`
});
