window.FORMULARIO_VOCE({
  id: "tronco-piramide",
  categoria: "geometria-solida",
  sottocategoria: "solidi-eulero",
  titolo: "Tronco di piramide",
  sottotitolo: "Volume e superfici di una piramide tagliata da un piano parallelo alla base",
  paroleChiave: ["tronco di piramide", "volume", "basi parallele", "media geometrica", "area laterale"],
  formula: String.raw`V = \frac{h\left(A_B + A_b + \sqrt{A_B \cdot A_b}\right)}{3}`,
  notaFormula: String.raw`Tronco retto: $A_L = \frac{(P_B + P_b)\cdot a}{2}$ e $A_T = A_L + A_B + A_b$, dove $A_B, A_b$ sono base maggiore e minore (quaderno, pag. 19).`,
  diagramma: "tronco-piramide",
  partenza: String.raw`<p>Immagina di prendere una piramide e di tagliarle via la punta con una lama perfettamente parallela alla base: la parte che resta sotto è un <strong>tronco di piramide</strong>! Ha due basi parallele e <em>simili</em> (una grande di area $A_B$ e una più piccola di area $A_b$), separate dall'altezza $h$, mentre le facce laterali sono dei trapezi.</p>`,
  spiegazione: String.raw`<p>La formula del volume è elegante e simmetrica: dentro parentesi compaiono l'area della base grande $A_B$, l'area della base piccola $A_b$ e la loro <strong>media geometrica</strong> $\sqrt{A_B \cdot A_b}$!</p>
<ul>
  <li>Controllo rapido dei casi estremi: se la punta non è tagliata ($A_b = 0$), la formula diventa $\frac{h A_B}{3}$ (una piramide intera!). Se le due basi fossero uguali ($A_b = A_B$), diventa $\frac{h(3A_B)}{3} = h A_B$ (un prisma!).</li>
  <li>Se il tronco è regolare retto, ogni faccia laterale è un trapezio isoscele di altezza $a$ (apotema del tronco), quindi $A_L = \frac{(P_B + P_b)\cdot a}{2}$ e $A_T = A_L + A_B + A_b$.</li>
</ul>`,
  titoloDimostrazione: "Derivazione sottraendo la piramide piccola tagliata via",
  dimostrazione: [
    {
      titolo: "Passo 1: Ricostruisci la piramide completa",
      testo: String.raw`Chiama $x$ l'altezza della piramidina tagliata via sopra la base minore. La piramide grande intera ha quindi altezza $H = h + x$. Volume del tronco: $V = V_{\text{grande}} - V_{\text{piccola}} = \frac{A_B(h + x)}{3} - \frac{A_b x}{3} = \frac{h A_B + x(A_B - A_b)}{3}$.`
    },
    {
      titolo: "Passo 2: Trova x con la similitudine",
      testo: String.raw`Due figure piane simili hanno aree proporzionali al <em>quadrato</em> delle lunghezze (qui delle altezze): $\frac{A_b}{A_B} = \left(\frac{x}{x + h}\right)^2$. Estraendo la radice quadrata: $\frac{\sqrt{A_b}}{\sqrt{A_B}} = \frac{x}{x + h}$. Moltiplicando a croce: $x\sqrt{A_B} = x\sqrt{A_b} + h\sqrt{A_b}$, da cui $x = \frac{h\sqrt{A_b}}{\sqrt{A_B} - \sqrt{A_b}}$.`
    },
    {
      titolo: "Passo 3: Scomponi come differenza di quadrati",
      testo: String.raw`Nota che $A_B - A_b = \left(\sqrt{A_B} - \sqrt{A_b}\right)\left(\sqrt{A_B} + \sqrt{A_b}\right)$. Sostituendo $x$, il fattore $\left(\sqrt{A_B} - \sqrt{A_b}\right)$ si semplifica perfettamente: $x(A_B - A_b) = h\sqrt{A_b}\left(\sqrt{A_B} + \sqrt{A_b}\right) = h\sqrt{A_B \cdot A_b} + h A_b$.`
    },
    {
      titolo: "Passo 4: Rientra nella formula del volume",
      testo: String.raw`Sostituendo nel Passo 1 e raccogliendo $h$: $V = \frac{h A_B + h\sqrt{A_B \cdot A_b} + h A_b}{3} = \frac{h\left(A_B + A_b + \sqrt{A_B \cdot A_b}\right)}{3}$.`
    }
  ],
  esempio: {
    testo: String.raw`Un tronco di piramide a basi quadrate ha lati di base $l_B = 6\text{ cm}$ e $l_b = 4\text{ cm}$, e altezza $h = 3\text{ cm}$. Qual è il suo volume?`,
    svolgimento: String.raw`<p>Calcoliamo le aree delle basi: $A_B = 6^2 = 36\text{ cm}^2$ e $A_b = 4^2 = 16\text{ cm}^2$.</p><p>Media geometrica: $\sqrt{36 \cdot 16} = 6 \cdot 4 = 24\text{ cm}^2$.</p><p><strong>Volume:</strong> $V = \frac{3 \cdot (36 + 16 + 24)}{3} = 76\text{ cm}^3$.</p><p>Controllo sottraendo le piramidi: la punta ha altezza $x = 6\text{ cm}$ e la piramide intera $H = 9\text{ cm}$, quindi $\frac{36\cdot 9}{3} - \frac{16\cdot 6}{3} = 108 - 32 = 76\text{ cm}^3$. Perfetto!</p>`
  },
  attenzione: String.raw`<p>Attenzione: il volume del tronco di piramide <strong>non</strong> è la media semplice delle due aree per l'altezza, cioè $\frac{A_B + A_b}{2} \cdot h$ darebbe un valore troppo grande (nell'esempio darebbe $\frac{36+16}{2}\cdot 3 = 78$ invece di $76$)! Devi usare proprio la formula con $\sqrt{A_B \cdot A_b}$ e il denominatore $3$.</p>`
});
