window.FORMULARIO_VOCE({
  id: "apotema-poligoni-regolari",
  categoria: "poligoni-cerchio",
  sottocategoria: "poligoni",
  titolo: "Apotema e numeri fissi dei poligoni regolari",
  sottotitolo: "Legame tra apotema e lato con tabella completa dei numeri fissi e formula esatta",
  paroleChiave: ["apotema", "numero fisso", "poligoni regolari", "area", "perimetro", "tangente"],
  formula: String.raw`a = f \cdot l \qquad A = \frac{P \cdot a}{2}`,
  notaFormula: String.raw`Formula trigonometrica esatta del numero fisso: $f = \frac{1}{2\tan(180^\circ/n)}$.`,
  diagramma: "apotema-regolari",
  partenza: String.raw`<p>Un <strong>poligono regolare</strong> ha tutti i lati uguali e tutti gli angoli uguali. Dal suo centro puoi tracciare un segmento perpendicolare al punto medio di un lato: si chiama <strong>apotema</strong> ($a$) ed è anche il raggio della circonferenza inscritta nel poligono. La comodità è che, fissato il numero di lati $n$, il rapporto tra apotema e lato è sempre un numero costante chiamato <strong>numero fisso</strong> $f$.</p>`,
  spiegazione: String.raw`<p>Ecco la tabella completa dei numeri fissi $f$ (arrotondati a tre decimali, dal quaderno pag. 19) per i poligoni regolari da $3$ a $10$ lati:</p>
<table>
  <thead>
    <tr><th>Poligono regolare</th><th>Lati ($n$)</th><th>Numero fisso ($f$)</th><th>Valore esatto / origine</th></tr>
  </thead>
  <tbody>
    <tr><td>Triangolo equilatero</td><td>$3$</td><td>$0{,}289$</td><td>$\frac{\sqrt{3}}{6}$</td></tr>
    <tr><td>Quadrato</td><td>$4$</td><td>$0{,}5$</td><td>$\frac{1}{2}$</td></tr>
    <tr><td>Pentagono regolare</td><td>$5$</td><td>$0{,}688$</td><td>$\frac{1}{2\tan 36^\circ}$</td></tr>
    <tr><td>Esagono regolare</td><td>$6$</td><td>$0{,}866$</td><td>$\frac{\sqrt{3}}{2}$</td></tr>
    <tr><td>Ettagono regolare</td><td>$7$</td><td>$1{,}038$</td><td>$\frac{1}{2\tan(180^\circ/7)}$</td></tr>
    <tr><td>Ottagono regolare</td><td>$8$</td><td>$1{,}207$</td><td>$\frac{1+\sqrt{2}}{2}$</td></tr>
    <tr><td>Ennagono regolare</td><td>$9$</td><td>$1{,}374$</td><td>$\frac{1}{2\tan 20^\circ}$</td></tr>
    <tr><td>Decagono regolare</td><td>$10$</td><td>$1{,}539$</td><td>$\frac{1}{2\tan 18^\circ}$</td></tr>
  </tbody>
</table>
<p>Una volta noto l'apotema $a = f \cdot l$ e il perimetro $P = n \cdot l$, l'area del poligono si trova con $A = \frac{P \cdot a}{2}$. E se hai l'apotema e vuoi tornare al lato, basta invertire: $l = \frac{a}{f}$.</p>`,
  titoloDimostrazione: "Da dove vengono l'area e la formula esatta di f",
  dimostrazione: [
    {
      titolo: "Passo 1: Taglia il poligono in n spicchi triangolari",
      testo: String.raw`Congiungendo il centro con tutti gli $n$ vertici si ottengono $n$ triangoli isosceli uguali. Ciascuno ha base $l$ e altezza $a$ (l'apotema), quindi area $\frac{l \cdot a}{2}$.`
    },
    {
      titolo: "Passo 2: Somma gli n triangoli",
      testo: String.raw`Moltiplicando per $n$: $A = n \cdot \frac{l \cdot a}{2} = \frac{(n \cdot l)\cdot a}{2} = \frac{P \cdot a}{2}$.`
    },
    {
      titolo: "Passo 3: Ricava il numero fisso con la trigonometria",
      testo: String.raw`Al centro del poligono ci sono $n$ angoli uguali, ciascuno ampio $\frac{360^\circ}{n}$. L'apotema divide a metà uno di questi triangoli isosceli formando un triangolo rettangolo con angolo al centro $\frac{180^\circ}{n}$, cateto adiacente $a$ e cateto opposto $\frac{l}{2}$.`
    },
    {
      titolo: "Passo 4: Applica la tangente",
      testo: String.raw`Dalla definizione di tangente: $\tan\left(\frac{180^\circ}{n}\right) = \frac{l/2}{a} = \frac{l}{2a}$. Risolvendo per il rapporto $f = \frac{a}{l}$ si ottiene: $f = \frac{1}{2\tan(180^\circ/n)}$. Controllo sul quadrato ($n=4$): $\tan 45^\circ = 1 \implies f = \frac{1}{2} = 0{,}5$.`
    }
  ],
  esempio: {
    testo: String.raw`Calcola apotema e area di un pentagono regolare di lato $l = 10\text{ cm}$.`,
    svolgimento: String.raw`<p>Dalla tabella, per il pentagono ($n = 5$) vale $f = 0{,}688$.</p><p><strong>Apotema:</strong> $a = 0{,}688 \cdot 10 = 6{,}88\text{ cm}$.</p><p><strong>Perimetro:</strong> $P = 5 \cdot 10 = 50\text{ cm}$.</p><p><strong>Area:</strong> $A = \frac{50 \cdot 6{,}88}{2} = 25 \cdot 6{,}88 = 172\text{ cm}^2$.</p>`
  },
  attenzione: String.raw`<p>I numeri fissi della tabella sono arrotondati alla terza cifra decimale (tranne $0{,}5$ che è esatto). Quando usi la calcolatrice scientifica in modalità gradi (<code>DEG</code>), con $f = \frac{1}{2\tan(180^\circ/n)}$ puoi ottenere il valore con tutte le cifre esatte che vuoi — anche per poligoni con più di $10$ lati!</p>`
});
