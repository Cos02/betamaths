window.FORMULARIO_VOCE({
  id: "terne-pitagoriche-dispari",
  categoria: "aritmetica",
  sottocategoria: "basi-trucchi",
  titolo: "Terne pitagoriche da un numero dispari",
  sottotitolo: "Fabbricare infinite terne pitagoriche a mente partendo da un numero dispari",
  paroleChiave: ["terne pitagoriche", "pitagora", "dispari", "k^2", "7 24 25", "3 4 5", "cateto"],
  formula: String.raw`k \text{ dispari} \ge 3,\quad k^2 = x + (x + 1) \implies \bigl(k,\; x,\; x + 1\bigr) \text{ è terna pitagorica}`,
  notaFormula: String.raw`In forma esplicita: $x = \dfrac{k^2 - 1}{2}$ e $x + 1 = \dfrac{k^2 + 1}{2}$, così $k^2 + x^2 = (x + 1)^2$.`,
  partenza: String.raw`<p>Tutti conoscono la terna pitagorica $(3, 4, 5)$, dove $3^2 + 4^2 = 5^2$. Ma se ti servono subito altre terne pitagoriche vere per inventare un esercizio o per un calcolo veloce? C'è un trucco bellissimo (riportato nel quaderno): <strong>prendi un numero dispari qualsiasi, fai il quadrato e spezzalo in due interi consecutivi!</strong></p>`,
  spiegazione: String.raw`<p>Una <strong>terna pitagorica</strong> è una tripla di interi positivi $(a, b, c)$ che soddisfano il teorema di Pitagora $a^2 + b^2 = c^2$ (cioè possono essere i lati di un triangolo rettangolo).</p>
<p>Ecco la ricetta lampo partendo da qualunque intero dispari $k \ge 3$:</p>
<ol>
  <li>Calcola il quadrato $k^2$ (sarà ancora un numero dispari!).</li>
  <li>Dividi $k^2$ in due interi consecutivi $x$ e $x + 1$ (basta dividere per $2$: prendi la parte appena sotto e quella appena sopra, cioè $\frac{k^2 - 1}{2}$ e $\frac{k^2 + 1}{2}$).</li>
  <li>Hai trovato la terna pitagorica <strong>$(k, x, x + 1)$</strong>: $k$ è il cateto minore, $x$ il cateto maggiore e $x + 1$ l'ipotenusa!</li>
</ol>
<div class="math-table-wrap">
  <table class="math-table">
    <thead>
      <tr><th>Dispari $k$</th><th>$k^2$</th><th>Spezzo in $x + (x+1)$</th><th>Terna $(k, x, x+1)$</th></tr>
    </thead>
    <tbody>
      <tr><td>$3$</td><td>$9$</td><td>$4 + 5$</td><td>$(3, 4, 5)$</td></tr>
      <tr><td>$5$</td><td>$25$</td><td>$12 + 13$</td><td>$(5, 12, 13)$</td></tr>
      <tr><td>$7$</td><td>$49$</td><td>$24 + 25$</td><td>$(7, 24, 25)$</td></tr>
      <tr><td>$9$</td><td>$81$</td><td>$40 + 41$</td><td>$(9, 40, 41)$</td></tr>
    </tbody>
  </table>
</div>
<p>Curiosità extra: tutte le terne generate così sono anche <strong>primitive</strong> (cioè i tre numeri non hanno fattori comuni oltre a $1$, perché $x$ e $x+1$ sono consecutivi e quindi coprimi!).</p>`,
  titoloDimostrazione: "Dimostrazione algebrica in due righe",
  dimostrazione: [
    {
      titolo: "Perché x e x + 1 sono sempre numeri interi positivi?",
      testo: String.raw`Poiché $k$ è dispari, si scrive $k = 2m + 1$ (con $m \ge 1$ visto che $k \ge 3$). Allora $k^2 = 4m^2 + 4m + 1$ è ancora dispari, quindi $k^2 - 1$ e $k^2 + 1$ sono entrambi pari e divisibili per $2$: $$x = \frac{k^2 - 1}{2} = 2m^2 + 2m, \qquad x + 1 = \frac{k^2 + 1}{2} = 2m^2 + 2m + 1.$$ Inoltre la loro somma è proprio $x + (x + 1) = 2x + 1 = k^2$.`
    },
    {
      titolo: "Verifica il teorema di Pitagora",
      testo: String.raw`Calcoliamo $k^2 + x^2$ sostituendo $k^2 = 2x + 1$: $$k^2 + x^2 = (2x + 1) + x^2 = x^2 + 2x + 1.$$`
    },
    {
      titolo: "Riconosci il quadrato di un binomio",
      testo: String.raw`$$x^2 + 2x + 1 = (x + 1)^2.$$ Quindi $k^2 + x^2 = (x + 1)^2$ vale <strong>sempre</strong>, per qualsiasi numero dispari $k \ge 3$!`
    }
  ],
  esempio: {
    testo: String.raw`Costruisci la terna pitagorica che parte da $k = 7$ (esempio del quaderno) e da $k = 11$, poi verifica entrambe.`,
    svolgimento: String.raw`<p><strong>Con $k = 7$:</strong></p>
<ul>
  <li>Quadrato: $7^2 = 49$.</li>
  <li>Spezziamo $49$ in due consecutivi: $x = \frac{49 - 1}{2} = 24$ e $x + 1 = \frac{49 + 1}{2} = 25$.</li>
  <li>Terna: <strong>$(7, 24, 25)$</strong>. Verifica: $7^2 + 24^2 = 49 + 576 = 625 = 25^2$!</li>
</ul>
<p><strong>Con $k = 11$:</strong></p>
<ul>
  <li>Quadrato: $11^2 = 121$.</li>
  <li>Due consecutivi: $x = \frac{121 - 1}{2} = 60$ e $x + 1 = 61$.</li>
  <li>Terna: <strong>$(11, 60, 61)$</strong>. Verifica: $11^2 + 60^2 = 121 + 3600 = 3721 = 61^2$!</li>
</ul>`
  },
  attenzione: String.raw`<p>Questo trucco funziona solo partendo da $k$ <strong>dispari e almeno $3$</strong> (se provi $k = 1$ esce $(1, 0, 1)$, che non è un triangolo vero; se $k$ è pari, $k^2 - 1$ è dispari e non si divide per $2$). Inoltre non genera <em>tutte</em> le terne pitagoriche esistenti: per esempio $(8, 15, 17)$ e $(20, 21, 29)$ non hanno questa forma, perché i due numeri maggiori non sono consecutivi.</p>`
});
