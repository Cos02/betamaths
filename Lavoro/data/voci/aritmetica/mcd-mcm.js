window.FORMULARIO_VOCE({
  id: "mcd-mcm",
  categoria: "aritmetica",
  sottocategoria: "divisibilita",
  titolo: "MCD e mcm",
  sottotitolo: "Massimo Comun Divisore, minimo comune multiplo e la formula che li lega",
  paroleChiave: ["mcd", "mcm", "massimo comun divisore", "minimo comune multiplo", "fattori primi", "prodotto"],
  formule: [
    String.raw`\operatorname{MCD}(a,b) = \prod p_i^{\min(\alpha_i, \beta_i)}, \qquad \operatorname{mcm}(a,b) = \prod p_i^{\max(\alpha_i, \beta_i)}`,
    String.raw`a \cdot b = \operatorname{MCD}(a,b) \cdot \operatorname{mcm}(a,b)`
  ],
  notaFormula: String.raw`La seconda formula vale per <strong>due</strong> numeri interi positivi $a$ e $b$ (non direttamente per tre o più numeri!).`,
  partenza: String.raw`<p>Immagina due semafori che partono insieme: il primo scatta ogni $12$ secondi, il secondo ogni $18$ secondi. Quando scatteranno di nuovo insieme? Al loro primo multiplo in comune, $36$ secondi: questo è il <strong>minimo comune multiplo (mcm)</strong>.</p>
<p>Immagina invece di avere un nastro lungo $12\text{ cm}$ e uno lungo $18\text{ cm}$ e di volerli tagliare in pezzi tutti uguali, il più lunghi possibile senza avanzi. La misura massima è $6\text{ cm}$: questo è il <strong>Massimo Comun Divisore (MCD)</strong>.</p>`,
  spiegazione: String.raw`<p>Per calcolare MCD e mcm senza andare a tentativi, scomponi i numeri in <strong>fattori primi</strong> (per esempio $12 = 2^2 \cdot 3^1$ e $18 = 2^1 \cdot 3^2$):</p>
<ul>
  <li><strong>MCD</strong>: prendi solo i fattori primi <strong>comuni</strong>, una sola volta, con l'esponente <strong>più piccolo</strong>. Per $12$ e $18$: $\operatorname{MCD}(12, 18) = 2^1 \cdot 3^1 = 6$.</li>
  <li><strong>mcm</strong>: prendi tutti i fattori primi (<strong>comuni e non comuni</strong>), una sola volta, con l'esponente <strong>più grande</strong>. Per $12$ e $18$: $\operatorname{mcm}(12, 18) = 2^2 \cdot 3^2 = 36$.</li>
</ul>
<p>E se conosci già l'MCD (magari trovato velocemente con l'algoritmo di Euclide), la formula $a \cdot b = \operatorname{MCD}(a,b) \cdot \operatorname{mcm}(a,b)$ ti permette di ricavare subito l'mcm facendo solo una moltiplicazione e una divisione:</p>
<p>$$\operatorname{mcm}(a,b) = \frac{a \cdot b}{\operatorname{MCD}(a,b)}.$$</p>`,
  titoloDimostrazione: "Perché a · b è sempre uguale a MCD(a,b) · mcm(a,b)?",
  dimostrazione: [
    {
      titolo: "Scrivi a e b con la stessa lista di primi",
      testo: String.raw`Possiamo scrivere entrambi i numeri usando tutti i primi che compaiono almeno in uno dei due (mettendo esponente $0$ dove quel primo manca): $$a = p_1^{\alpha_1} \cdot p_2^{\alpha_2} \cdots p_k^{\alpha_k}, \qquad b = p_1^{\beta_1} \cdot p_2^{\beta_2} \cdots p_k^{\beta_k}.$$`
    },
    {
      titolo: "Osserva cosa succede agli esponenti di ogni singolo primo",
      testo: String.raw`Per qualsiasi coppia di numeri $\alpha$ e $\beta$, uno dei due è il più piccolo ($\min$) e l'altro è il più grande ($\max$). Se sono uguali, sono entrambi uguali ad $\alpha$. In ogni caso vale sempre: $$\min(\alpha, \beta) + \max(\alpha, \beta) = \alpha + \beta.$$`
    },
    {
      titolo: "Moltiplica MCD e mcm",
      testo: String.raw`Quando moltiplichiamo due potenze con la stessa base sommiamo gli esponenti. Quindi, per ogni primo $p_i$: $$p_i^{\min(\alpha_i, \beta_i)} \cdot p_i^{\max(\alpha_i, \beta_i)} = p_i^{\min(\alpha_i, \beta_i) + \max(\alpha_i, \beta_i)} = p_i^{\alpha_i + \beta_i} = p_i^{\alpha_i} \cdot p_i^{\beta_i}.$$ Mettendo insieme tutti i primi otteniamo proprio $\operatorname{MCD}(a,b) \cdot \operatorname{mcm}(a,b) = a \cdot b$.`
    }
  ],
  esempio: {
    testo: String.raw`Calcola $\operatorname{MCD}(60, 84)$ e $\operatorname{mcm}(60, 84)$, poi verifica la formula del prodotto.`,
    svolgimento: String.raw`<p>Scomponiamo in fattori primi:</p>
<ul>
  <li>$60 = 2^2 \cdot 3^1 \cdot 5^1$</li>
  <li>$84 = 2^2 \cdot 3^1 \cdot 7^1$</li>
</ul>
<p><strong>MCD</strong> (solo comuni, esponente minimo): $2^2 \cdot 3^1 = 4 \cdot 3 = 12$.</p>
<p><strong>mcm</strong> (comuni e non comuni, esponente massimo): $2^2 \cdot 3^1 \cdot 5^1 \cdot 7^1 = 4 \cdot 3 \cdot 5 \cdot 7 = 420$.</p>
<p><strong>Verifica della formula:</strong></p>
<p>$$60 \cdot 84 = 5040 \qquad \text{e} \qquad 12 \cdot 420 = 5040.$$ Perfettamente identici!</p>`
  },
  attenzione: String.raw`<p>La formula $a \cdot b = \operatorname{MCD}(a,b) \cdot \operatorname{mcm}(a,b)$ <strong>non vale per tre numeri</strong>! Controesempio semplice: per $2, 4, 8$ il prodotto è $2\cdot 4\cdot 8 = 64$, mentre $\operatorname{MCD}(2,4,8) = 2$ e $\operatorname{mcm}(2,4,8) = 8$, e il loro prodotto è $16 \neq 64$. Se hai tre numeri, usa sempre la scomposizione in fattori primi (oppure calcola l'mcm a coppie: $\operatorname{mcm}(\operatorname{mcm}(a,b), c)$).</p>`
});
