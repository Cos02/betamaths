window.FORMULARIO_VOCE({
  id: "tronco-cono",
  categoria: "geometria-solida",
  sottocategoria: "solidi-eulero",
  titolo: "Tronco di cono",
  sottotitolo: "Tutte le formule di un secchio o bicchiere conico: apotema, aree e volume",
  paroleChiave: ["tronco di cono", "apotema", "area laterale", "area totale", "volume", "raggi"],
  formula: String.raw`V = \frac{\pi h\left(R^2 + r^2 + Rr\right)}{3}`,
  notaFormula: String.raw`$A_L = \pi(R+r)a$, $A_T = \pi(R+r)a + \pi R^2 + \pi r^2$ e $a = \sqrt{h^2 + (R-r)^2}$ (quaderno, pag. 19).`,
  diagramma: "tronco-cono",
  partenza: String.raw`<p>Pensa a un bicchiere di carta, a un secchio o a un paralume: sono tutti <strong>tronchi di cono</strong>! Si ottengono tagliando via la punta di un cono con un piano parallelo alla base (oppure facendo ruotare di $360^\circ$ un trapezio rettangolo attorno alla sua altezza $h$).</p>`,
  spiegazione: String.raw`<p>Con $R$ raggio della base maggiore, $r$ raggio della base minore, $h$ altezza e $a$ apotema (lato obliquo):</p>
<ul>
  <li><strong>Apotema:</strong> $a = \sqrt{h^2 + (R - r)^2}$.</li>
  <li><strong>Superficie laterale:</strong> $A_L = \pi(R + r)a$ (nota quanto somiglia al trapezio: semisomma delle circonferenze $\frac{2\pi R + 2\pi r}{2}$ per lato obliquo $a$!).</li>
  <li><strong>Superficie totale:</strong> si sommano i due cerchi di base: $A_T = \pi(R + r)a + \pi R^2 + \pi r^2$.</li>
  <li><strong>Volume:</strong> $V = \frac{\pi h(R^2 + r^2 + Rr)}{3}$.</li>
</ul>`,
  titoloDimostrazione: "Come si ricavano apotema, area laterale e volume",
  dimostrazione: [
    {
      titolo: "Passo 1: Apotema con il teorema di Pitagora",
      testo: String.raw`Guardando la sezione verticale (un trapezio rettangolo con basi $R$ ed $r$ e altezza $h$), traccia l'altezza dal bordo della base minore fino alla base maggiore: ottieni un triangolo rettangolo con cateto verticale $h$, cateto orizzontale $R - r$ e ipotenusa $a$. Quindi $a = \sqrt{h^2 + (R - r)^2}$.`
    },
    {
      titolo: "Passo 2: Volume direttamente dal tronco di piramide",
      testo: String.raw`Sostituisci le aree delle due basi circolari $A_B = \pi R^2$ e $A_b = \pi r^2$ nella formula del tronco di piramide: poiché $\sqrt{A_B \cdot A_b} = \sqrt{\pi^2 R^2 r^2} = \pi Rr$, ottieni subito $V = \frac{h(\pi R^2 + \pi r^2 + \pi Rr)}{3} = \frac{\pi h(R^2 + r^2 + Rr)}{3}$.`
    },
    {
      titolo: "Passo 3: Area laterale sottraendo il cono piccolo",
      testo: String.raw`Chiama $x$ l'apotema del cono piccolo tagliato via (così il cono grande ha apotema $x + a$). Per similitudine dei triangoli rettangoli vale $\frac{x}{x+a} = \frac{r}{R}$, da cui $x = \frac{ar}{R-r}$. Sottraendo le superfici laterali: $A_L = \pi R(x+a) - \pi r x = \pi[Ra + x(R-r)] = \pi[Ra + ra] = \pi(R+r)a$.`
    }
  ],
  esempio: {
    testo: String.raw`Un tronco di cono ha raggi $R = 5\text{ cm}$, $r = 2\text{ cm}$ e altezza $h = 4\text{ cm}$. Calcola $a$, $A_L$, $A_T$ e $V$.`,
    svolgimento: String.raw`<p><strong>Apotema:</strong> $a = \sqrt{4^2 + (5 - 2)^2} = \sqrt{16 + 9} = \sqrt{25} = 5\text{ cm}$.</p><p><strong>Area laterale:</strong> $A_L = \pi(5 + 2)\cdot 5 = 35\pi\text{ cm}^2 \approx 109{,}96\text{ cm}^2$.</p><p><strong>Area totale:</strong> $A_T = 35\pi + 25\pi + 4\pi = 64\pi\text{ cm}^2 \approx 201{,}06\text{ cm}^2$.</p><p><strong>Volume:</strong> $V = \frac{\pi \cdot 4 \cdot (5^2 + 2^2 + 5\cdot 2)}{3} = \frac{4\pi \cdot 39}{3} = 52\pi\text{ cm}^3 \approx 163{,}36\text{ cm}^3$.</p>`
  },
  attenzione: String.raw`<p>Non confondere il segno nella parentesi di $a$ con quello di $A_L$! Nell'apotema si usa la <strong>differenza</strong> dei raggi $(R - r)$ perché deriva dal cateto del trapezio; nell'area laterale si usa la <strong>somma</strong> $(R + r)$! E se il problema riguarda un bicchiere aperto in alto, ricorda di togliere l'area del cerchio superiore ($\pi R^2$ o $\pi r^2$ a seconda di quale sia aperto).</p>`
});
