window.FORMULARIO_VOCE({
  id: "quadrilateri-aree",
  categoria: "poligoni-cerchio",
  sottocategoria: "poligoni",
  titolo: "Aree dei quadrilateri notevoli",
  sottotitolo: "Parallelogramma, quadrato, rombo, trapezio e proprietà dei triangoli laterali",
  paroleChiave: ["quadrilateri", "area", "parallelogramma", "quadrato", "rombo", "trapezio", "diagonali"],
  formula: String.raw`A_{\text{trap}} = \frac{(B + b)\cdot h}{2}`,
  notaFormula: String.raw`Parallelogramma: $b \cdot h$. Quadrato: $l^2$. Rombo: $\frac{d_1 d_2}{2} = l \cdot h$.`,
  diagramma: "quadrilateri",
  partenza: String.raw`<p>Le aree dei principali quadrilateri si ricavano tutte da un'unica idea: ritagliare e ricomporre la figura in un rettangolo. Inoltre, nel trapezio le diagonali nascondono una bellissima proprietà di simmetria delle aree (quaderno, pag. 35).</p>`,
  spiegazione: String.raw`<table>
  <thead>
    <tr><th>Quadrilatero</th><th>Formula dell'area</th><th>Cosa indicano le lettere</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Parallelogramma</strong></td><td>$A = b \cdot h$</td><td>$b$ = base, $h$ = altezza perpendicolare alla base</td></tr>
    <tr><td><strong>Quadrato</strong></td><td>$A = l^2 = \frac{d^2}{2}$</td><td>$l$ = lato, $d$ = diagonale</td></tr>
    <tr><td><strong>Rombo</strong></td><td>$A = \frac{d_1 \cdot d_2}{2} = l \cdot h$</td><td>$d_1, d_2$ = diagonali, $l$ = lato, $h$ = altezza</td></tr>
    <tr><td><strong>Trapezio</strong></td><td>$A = \frac{(B + b)\cdot h}{2}$</td><td>$B$ = base maggiore, $b$ = base minore, $h$ = altezza</td></tr>
  </tbody>
</table>
<p><strong>Proprietà delle diagonali del trapezio:</strong> tracciando le due diagonali $AC$ e $BD$ che si incontrano in $O$, il trapezio si divide in $4$ triangoli. I due triangoli "laterali" $\triangle AOD$ e $\triangle BOC$ (quelli appoggiati ai lati obliqui) hanno <strong>sempre la stessa area</strong>, anche se il trapezio non è isoscele!</p>`,
  titoloDimostrazione: "Perché i due triangoli laterali del trapezio hanno area uguale",
  dimostrazione: [
    {
      titolo: "Passo 1: Confronta due triangoli con la stessa base",
      testo: String.raw`Considera un trapezio $ABCD$ con basi parallele $AB = B$ e $CD = b$. Guarda i due triangoli grandi $\triangle ABD$ e $\triangle ABC$: entrambi hanno come base lo stesso segmento $AB$ e come altezza la distanza $h$ tra le due rette parallele delle basi.`
    },
    {
      titolo: "Passo 2: Hanno la stessa area",
      testo: String.raw`Poiché base e altezza sono identiche, vale: $\text{Area}(\triangle ABD) = \frac{AB \cdot h}{2} = \frac{AB \cdot h}{2} = \text{Area}(\triangle ABC)$.`
    },
    {
      titolo: "Passo 3: Togli il triangolo in comune",
      testo: String.raw`Entrambi i triangoli contengono lo stesso "triangolo basso" $\triangle AOB$. Togliendone l'area a entrambi resta: $\text{Area}(\triangle AOD) = \text{Area}(\triangle ABD) - \text{Area}(\triangle AOB) = \text{Area}(\triangle ABC) - \text{Area}(\triangle AOB) = \text{Area}(\triangle BOC)$. Fatto!`
    },
    {
      titolo: "Passo 4: Da dove viene la formula del trapezio",
      testo: String.raw`Se affianchi due copie identiche del trapezio (una capovolta), formano un parallelogramma di base $B + b$ e altezza $h$, la cui area è $(B + b)\cdot h$. Un solo trapezio è la metà: $A = \frac{(B+b)\cdot h}{2}$.`
    }
  ],
  esempio: {
    testo: String.raw`Un trapezio ha basi $B = 10\text{ cm}$ e $b = 6\text{ cm}$, altezza $h = 4\text{ cm}$. Calcola l'area totale e controlla che i due triangoli laterali siano equivalenti (con triangolo inferiore $\triangle AOB$ di altezza $2{,}5\text{ cm}$).`,
    svolgimento: String.raw`<p><strong>Area del trapezio:</strong> $A = \frac{(10 + 6)\cdot 4}{2} = \frac{16\cdot 4}{2} = 32\text{ cm}^2$.</p><p><strong>Controllo dei triangoli:</strong> $\text{Area}(\triangle ABD) = \frac{10\cdot 4}{2} = 20\text{ cm}^2$ e $\text{Area}(\triangle ABC) = \frac{10\cdot 4}{2} = 20\text{ cm}^2$. Il triangolo comune ha area $\text{Area}(\triangle AOB) = \frac{10\cdot 2{,}5}{2} = 12{,}5\text{ cm}^2$. Quindi $\text{Area}(\triangle AOD) = 20 - 12{,}5 = 7{,}5\text{ cm}^2$ e $\text{Area}(\triangle BOC) = 20 - 12{,}5 = 7{,}5\text{ cm}^2$: sono esattamente uguali!</p>`
  },
  attenzione: String.raw`<p>L'errore più frequente nel parallelogramma e nel trapezio è usare la lunghezza del <strong>lato obliquo</strong> al posto dell'<strong>altezza</strong> $h$. L'altezza forma sempre un angolo di $90^\circ$ con la base! Nel rombo, invece, i due triangoli laterali del trapezio non vanno confusi con i quattro triangoli rettangoli del rombo: nel rombo tutte e $4$ le parti formate dalle diagonali hanno la stessa area.</p>`
});
