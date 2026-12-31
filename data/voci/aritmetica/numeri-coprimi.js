window.FORMULARIO_VOCE({
  id: "numeri-coprimi",
  categoria: "aritmetica",
  sottocategoria: "divisibilita",
  titolo: "Numeri coprimi (primi tra loro)",
  sottotitolo: "Due numeri che non condividono nessun fattore primo",
  paroleChiave: ["coprimi", "primi tra loro", "mcd 1", "frazione ridotta", "lemma euclide", "bezout"],
  formula: String.raw`a \text{ e } b \text{ coprimi} \iff \operatorname{MCD}(a, b) = 1`,
  notaFormula: String.raw`Spesso si scrive anche $a \perp b$. Due numeri coprimi non devono per forza essere numeri primi!`,
  partenza: String.raw`<p>Prendi $8$ e $15$. Nessuno dei due è un numero primo (perché $8 = 2^3$ e $15 = 3 \cdot 5$), però se guardi le loro scomposizioni non hanno <strong>nessun fattore primo in comune</strong>: l'unico divisore positivo che condividono è $1$. Per questo si dice che $8$ e $15$ sono <strong>coprimi</strong> (o <em>primi tra loro</em>).</p>`,
  spiegazione: String.raw`<p>Sapere che due numeri sono coprimi apre la porta a tantissime scorciatoie in aritmetica:</p>
<ul>
  <li><strong>Frazione irriducibile</strong>: $\frac{a}{b}$ è ridotta ai minimi termini esattamente quando $a$ e $b$ sono coprimi.</li>
  <li><strong>mcm immediato</strong>: se $\operatorname{MCD}(a, b) = 1$, allora $\operatorname{mcm}(a, b) = a \cdot b$.</li>
  <li><strong>Criterio di divisibilità combinato</strong>: se $a \perp b$, un numero è divisibile per $a \cdot b$ se e solo se è divisibile sia per $a$ sia per $b$.</li>
  <li><strong>Lemma di Euclide generalizzato</strong>: se $a \mid (b \cdot c)$ e $\operatorname{MCD}(a, b) = 1$, allora $a$ deve dividere $c$ (in particolare, se $p$ è primo e $p \mid bc$, allora $p \mid b$ oppure $p \mid c$).</li>
  <li><strong>Numeri consecutivi</strong>: due interi consecutivi $n$ e $n+1$ sono <em>sempre</em> coprimi (la loro differenza è $1$).</li>
</ul>`,
  titoloDimostrazione: "Perché due numeri consecutivi n e n + 1 sono sempre coprimi?",
  dimostrazione: [
    {
      titolo: "Supponi di avere un divisore comune d",
      testo: String.raw`Sia $d$ un divisore positivo che divide sia $n$ sia $n + 1$.`
    },
    {
      titolo: "Applica la proprietà della differenza",
      testo: String.raw`Se $d$ divide entrambi i numeri, allora $d$ deve dividere anche la loro differenza: $$d \mid \bigl((n + 1) - n\bigr) \implies d \mid 1.$$`
    },
    {
      titolo: "Concludi",
      testo: String.raw`L'unico divisore positivo di $1$ è $1$ stesso! Quindi $d = 1$, il che significa che $\operatorname{MCD}(n, n+1) = 1$ per qualsiasi intero $n$.`
    }
  ],
  esempio: {
    testo: String.raw`Le coppie $(14, 15)$, $(14, 21)$ e $(9, 20)$ sono formate da numeri coprimi?`,
    svolgimento: String.raw`<ul>
  <li><strong>$(14, 15)$:</strong> $14 = 2 \cdot 7$ e $15 = 3 \cdot 5$. Nessun fattore in comune (e poi sono consecutivi!): $\operatorname{MCD}(14,15) = 1$ → <strong>coprimi</strong>.</li>
  <li><strong>$(14, 21)$:</strong> $14 = 2 \cdot 7$ e $21 = 3 \cdot 7$. Condividono il $7$: $\operatorname{MCD}(14,21) = 7 \neq 1$ → <strong>non coprimi</strong>.</li>
  <li><strong>$(9, 20)$:</strong> $9 = 3^2$ e $20 = 2^2 \cdot 5$. Nessun fattore in comune: $\operatorname{MCD}(9,20) = 1$ → <strong>coprimi</strong>, e infatti $\operatorname{mcm}(9,20) = 9 \cdot 20 = 180$.</li>
</ul>`
  },
  attenzione: String.raw`<p>Non confondere <strong>«numeri primi»</strong> con <strong>«numeri coprimi»</strong>! «Primo» è una proprietà di un singolo numero ($7$ è primo, $9$ no). «Coprimi» è una relazione tra due (o più) numeri: $9$ e $20$ sono entrambi composti, ma insieme sono coprimi perché non condividono fattori.</p>
<p>Attenzione anche con tre numeri: possono essere coprimi «tutti insieme» ($\operatorname{MCD}(6,10,15)=1$) senza esserlo a due a due ($\operatorname{MCD}(6,10)=2$). Quando un teorema chiede numeri <em>coprimi a due a due</em>, controlla ogni coppia!</p>`
});
