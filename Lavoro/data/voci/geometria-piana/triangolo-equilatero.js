window.FORMULARIO_VOCE({
  id: "triangolo-equilatero",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-notevoli",
  titolo: "Triangolo equilatero",
  sottotitolo: "Altezza, area, raggio inscritto, raggio circoscritto e formule inverse da ricordare al volo",
  paroleChiave: ["triangolo equilatero", "altezza", "area", "raggio inscritto", "raggio circoscritto", "apotema", "formula inversa", "l", "h"],
  formula: String.raw`h = \frac{\sqrt{3}}{2}\,l \qquad | \qquad A = \frac{\sqrt{3}}{4}\,l^2 \qquad | \qquad l = \frac{2}{\sqrt{3}}\,h`,
  notaFormula: String.raw`In più: raggio inscritto $r = \frac{l}{2\sqrt{3}} = \frac{h}{3}$ e raggio circoscritto $R = \frac{\sqrt{3}}{3}\,l = \frac{2}{3}\,h$.`,
  diagramma: "triangolo-equilatero",
  partenza: String.raw`<p>Il triangolo equilatero è il più simmetrico di tutti i triangoli: 3 lati uguali di lunghezza $l$ e 3 angoli uguali da $60^\circ$. Per questo basta conoscere <strong>un solo numero</strong> (il lato $l$, oppure l'altezza $h$, oppure uno dei raggi $r, R$) per trovare immediatamente tutto il resto!</p><p>In più, nel triangolo equilatero baricentro, incentro, circocentro e ortocentro <strong>coincidono tutti in un unico centro</strong>.</p>`,
  spiegazione: String.raw`<div class="math-table-wrap"><table class="math-table"><thead><tr><th>Grandezza</th><th>In funzione del lato $l$</th><th>In funzione dell'altezza $h$</th><th>Significato geometrico</th></tr></thead><tbody><tr><td><strong>Perimetro $2p$</strong></td><td>$3l$</td><td>$2\sqrt{3}\,h$</td><td>Somma dei 3 lati</td></tr><tr><td><strong>Altezza $h$</strong></td><td>$h = \frac{\sqrt{3}}{2}\,l$</td><td>$h$</td><td>Coincide con mediana, asse e bisettrice</td></tr><tr><td><strong>Lato $l$</strong> (inversa)</td><td>$l$</td><td>$l = \frac{2}{\sqrt{3}}\,h = \frac{2\sqrt{3}}{3}\,h$</td><td>Formula inversa per risalire da $h$ a $l$</td></tr><tr><td><strong>Area $A$</strong></td><td>$A = \frac{\sqrt{3}}{4}\,l^2$</td><td>$A = \frac{h^2}{\sqrt{3}} = \frac{\sqrt{3}}{3}\,h^2$</td><td>Superficie del triangolo</td></tr><tr><td><strong>Raggio inscritto $r$</strong></td><td>$r = \frac{l}{2\sqrt{3}} = \frac{\sqrt{3}}{6}\,l$</td><td>$r = \frac{h}{3}$</td><td>Distanza del centro dai lati (<em>apotema</em>)</td></tr><tr><td><strong>Raggio circoscritto $R$</strong></td><td>$R = \frac{\sqrt{3}}{3}\,l = \frac{l}{\sqrt{3}}$</td><td>$R = \frac{2}{3}\,h$</td><td>Distanza del centro dai vertici ($R = 2r$)</td></tr></tbody></table></div>`,
  titoloDimostrazione: "Come ricavare tutte le 5 formule partendo solo da Pitagora",
  dimostrazione: [
    {
      titolo: "Passo 1: Altezza h e formula inversa per il lato l",
      testo: String.raw`Traccia l'altezza $h$: divide il triangolo equilatero in due triangoli rettangoli $30^\circ\text{-}60^\circ\text{-}90^\circ$ di ipotenusa $l$ e base $\frac{l}{2}$. Per Pitagora: $$h = \sqrt{l^2 - \left(\frac{l}{2}\right)^2} = \sqrt{\frac{3}{4}\,l^2} = \frac{\sqrt{3}}{2}\,l$$ Invertendo (moltiplicando per $\frac{2}{\sqrt{3}}$) ottieni subito la formula inversa: $$l = \frac{2}{\sqrt{3}}\,h = \frac{2\sqrt{3}}{3}\,h$$`
    },
    {
      titolo: "Passo 2: Area A",
      testo: String.raw`Applica la classica formula $A = \frac{\text{base} \cdot \text{altezza}}{2}$ usando base $l$ e $h = \frac{\sqrt{3}}{2}\,l$: $$A = \frac{l \cdot \frac{\sqrt{3}}{2}\,l}{2} = \frac{\sqrt{3}}{4}\,l^2$$`
    },
    {
      titolo: "Passo 3: Raggio inscritto r e raggio circoscritto R",
      testo: String.raw`Poiché nel triangolo equilatero il centro coincide con il <strong>baricentro</strong>, e il baricentro taglia ogni mediana (che qui è anche altezza!) in rapporto $2 : 1$, la parte corta verso il lato è il raggio inscritto $r$ e la parte lunga verso il vertice è il raggio circoscritto $R$: $$r = \frac{1}{3}\,h = \frac{1}{3} \cdot \frac{\sqrt{3}}{2}\,l = \frac{\sqrt{3}}{6}\,l = \frac{l}{2\sqrt{3}}$$ $$R = \frac{2}{3}\,h = \frac{2}{3} \cdot \frac{\sqrt{3}}{2}\,l = \frac{\sqrt{3}}{3}\,l$$ Nota che vale sempre $R = 2r$ e $r + R = h$!`
    }
  ],
  esempio: {
    testo: String.raw`Un triangolo equilatero ha altezza $h = 6\text{ cm}$. Calcola il lato $l$, l'area $A$, il raggio inscritto $r$ e il raggio circoscritto $R$.`,
    svolgimento: String.raw`<p><strong>Lato $l$ (formula inversa):</strong> $l = \frac{2}{\sqrt{3}} \cdot 6 = \frac{12}{\sqrt{3}} = \frac{12\sqrt{3}}{3} = 4\sqrt{3}\text{ cm} \approx 6{,}93\text{ cm}$.</p><p><strong>Area $A$:</strong> $A = \frac{\sqrt{3}}{4}(4\sqrt{3})^2 = \frac{\sqrt{3}}{4} \cdot (16 \cdot 3) = 12\sqrt{3}\text{ cm}^2 \approx 20{,}78\text{ cm}^2$. (Controllo: $\frac{b\cdot h}{2} = \frac{4\sqrt{3}\cdot 6}{2} = 12\sqrt{3}\text{ cm}^2$!)</p><p><strong>Raggi:</strong> $r = \frac{h}{3} = \frac{6}{3} = 2\text{ cm}$ e $R = \frac{2}{3}h = \frac{2}{3}\cdot 6 = 4\text{ cm}$. (Controllo con il lato: $R = \frac{\sqrt{3}}{3}\cdot 4\sqrt{3} = \frac{4\cdot 3}{3} = 4\text{ cm}$ e $r = \frac{4\sqrt{3}}{2\sqrt{3}} = 2\text{ cm}$!)</p>`
  },
  attenzione: String.raw`<p>Non dimenticare il <strong>denominatore 4</strong> nella formula dell'area ($\frac{\sqrt{3}}{4}l^2$), diverso dal <strong>2</strong> dell'altezza ($\frac{\sqrt{3}}{2}l$)! E ricorda che $\frac{\sqrt{3}}{6}l$ e $\frac{l}{2\sqrt{3}}$ sono <strong>lo stesso identico numero</strong> (basta moltiplicare sopra e sotto $\frac{l}{2\sqrt{3}}$ per $\sqrt{3}$): non sono due formule diverse!</p>`
});
