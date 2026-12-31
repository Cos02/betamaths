window.FORMULARIO_VOCE({
  id: "parallelepipedo-prisma",
  categoria: "geometria-solida",
  sottocategoria: "solidi-eulero",
  titolo: "Prisma retto e parallelepipedo",
  sottotitolo: "Superficie laterale, totale, volume e diagonale di una scatola rettangolare",
  paroleChiave: ["prisma", "parallelepipedo", "cubo", "area laterale", "area totale", "volume", "diagonale"],
  formula: String.raw`A_L = P_b \cdot h \qquad A_T = A_L + 2A_b \qquad V = A_b \cdot h`,
  notaFormula: String.raw`Parallelepipedo rettangolo di spigoli $a, b, c$: $V = abc$, $A_T = 2(ab+bc+ac)$, diagonale $d = \sqrt{a^2+b^2+c^2}$.`,
  diagramma: "prisma",
  partenza: String.raw`<p>Un <strong>prisma retto</strong> è un solido formato da due basi identiche e parallele (un triangolo, un rettangolo, un pentagono…) collegate da pareti rettangolari verticali alte $h$. Pensa a un mazzo di carte o a un palazzo con ogni piano identico al piano terra! Il <strong>parallelepipedo rettangolo</strong> è semplicemente il prisma la cui base è un rettangolo (una classica scatola).</p>`,
  spiegazione: String.raw`<ul>
  <li><strong>Prisma retto generico:</strong> con $P_b$ perimetro di base, $A_b$ area di una base e $h$ altezza: $A_L = P_b \cdot h$, $A_T = A_L + 2A_b$ e $V = A_b \cdot h$.</li>
  <li><strong>Parallelepipedo rettangolo ($a, b, c$):</strong> $A_L = 2(a+b)c$, $A_T = 2(ab + bc + ac)$, $V = a \cdot b \cdot c$ e diagonale interna $d = \sqrt{a^2 + b^2 + c^2}$.</li>
  <li><strong>Cubo (spigolo $l$, cioè $a=b=c=l$):</strong> $A_L = 4l^2$, $A_T = 6l^2$, $V = l^3$ e diagonale $d = l\sqrt{3}$.</li>
</ul>`,
  titoloDimostrazione: "Come si ottengono superficie e diagonale 3D",
  dimostrazione: [
    {
      titolo: "Passo 1: Apri le pareti laterali",
      testo: String.raw`Se tagli verticalmente le pareti laterali del prisma e le stendi piatte sul tavolo, formano un unico grande rettangolo la cui base è la somma di tutti i lati della base (cioè il perimetro $P_b$) e la cui altezza è $h$. Quindi $A_L = P_b \cdot h$. Aggiungendo pavimento e soffitto ($2$ basi identiche) si ha $A_T = A_L + 2A_b$.`
    },
    {
      titolo: "Passo 2: Volume come pila di strati",
      testo: String.raw`Ogni fetta orizzontale alta $1$ occupa un volume numericamente pari all'area di base $A_b$. Impilando uno spessore pari ad $h$, lo spazio totale occupato è $V = A_b \cdot h$.`
    },
    {
      titolo: "Passo 3: Diagonale del parallelepipedo (doppio Pitagora)",
      testo: String.raw`Prima trova la diagonale del pavimento rettangolare di lati $a$ e $b$: $d_b^2 = a^2 + b^2$. Poi usa il triangolo rettangolo verticale che ha per cateti $d_b$ e l'altezza $c$, e per ipotenusa la diagonale 3D $d$: $d^2 = d_b^2 + c^2 = a^2 + b^2 + c^2$, quindi $d = \sqrt{a^2 + b^2 + c^2}$.`
    }
  ],
  esempio: {
    testo: String.raw`Una scatola a forma di parallelepipedo rettangolo ha dimensioni $a = 3\text{ cm}$, $b = 4\text{ cm}$ e altezza $c = 12\text{ cm}$. Calcola $A_L$, $A_T$, $V$ e la diagonale $d$.`,
    svolgimento: String.raw`<p>Base: $P_b = 2(3 + 4) = 14\text{ cm}$, $A_b = 3 \cdot 4 = 12\text{ cm}^2$.</p><p><strong>Area laterale:</strong> $A_L = 14 \cdot 12 = 168\text{ cm}^2$.</p><p><strong>Area totale:</strong> $A_T = 168 + 2 \cdot 12 = 192\text{ cm}^2$.</p><p><strong>Volume:</strong> $V = 3 \cdot 4 \cdot 12 = 144\text{ cm}^3$.</p><p><strong>Diagonale:</strong> $d = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13\text{ cm}$.</p>`
  },
  attenzione: String.raw`<p>Non dimenticare il <strong>$2$</strong> davanti ad $A_b$ nell'area totale ($A_T = A_L + 2A_b$): il prisma ha due basi (sotto e sopra), mentre la piramide ne ha solo una! Se il problema chiede la superficie di una scatola <em>senza coperchio</em> (o di una piscina), allora si somma una sola base: $A_L + A_b$.</p>`
});
