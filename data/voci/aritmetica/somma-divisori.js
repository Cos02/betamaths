window.FORMULARIO_VOCE({
  id: "somma-divisori",
  categoria: "aritmetica",
  sottocategoria: "divisori-fattoriali",
  titolo: "Somma dei divisori positivi",
  sottotitolo: "Calcolare in un colpo solo la somma di tutti i divisori di un numero",
  paroleChiave: ["somma divisori", "sigma", "divisori positivi", "serie geometrica", "numero perfetto"],
  formule: [
    String.raw`\sigma(n) = (1 + p_1 + p_1^2 + \dots + p_1^{\alpha_1}) \cdots (1 + p_k + p_k^2 + \dots + p_k^{\alpha_k})`,
    String.raw`\sigma(n) = \prod_{i=1}^{k} \frac{p_i^{\alpha_i + 1} - 1}{p_i - 1}`
  ],
  notaFormula: String.raw`Qui $n = p_1^{\alpha_1} \cdot p_2^{\alpha_2} \cdots p_k^{\alpha_k}$ è la scomposizione in fattori primi distinti di $n$.`,
  partenza: String.raw`<p>Dopo aver imparato a <em>contare</em> quanti divisori ha un numero, la domanda naturale successiva è: «quanto fa la loro <strong>somma</strong>?». Per $6$, i divisori sono $1, 2, 3, 6$ e la somma è $1+2+3+6 = 12$. Quando il numero diventa grande, questa formula fa tutto il lavoro al posto nostro.</p>`,
  spiegazione: String.raw`<p>Per ogni primo $p$ che compare nella scomposizione con esponente $\alpha$, costruisci la somma di tutte le sue potenze partendo da $p^0 = 1$ fino a $p^\alpha$, cioè $(1 + p + p^2 + \dots + p^\alpha)$, e poi <strong>moltiplica tra loro</strong> tutte queste parentesi.</p>
<p>Se l'esponente $\alpha$ è alto (per esempio $2^7$), invece di sommare $1 + 2 + 4 + \dots + 128$ a mano puoi usare la scorciatoia della somma geometrica:</p>
<p>$$1 + p + p^2 + \dots + p^\alpha = \frac{p^{\alpha + 1} - 1}{p - 1}.$$</p>
<p>Per esempio, $1 + 2 + 4 + \dots + 128 = \frac{2^8 - 1}{2 - 1} = 255$.</p>`,
  titoloDimostrazione: "Perché sviluppando quel prodotto spuntano esattamente tutti i divisori?",
  dimostrazione: [
    {
      titolo: "Guarda cosa succede quando espandi le parentesi",
      testo: String.raw`Consideriamo il caso con due primi, $n = p^\alpha q^\beta$. Se provi a sviluppare il prodotto: $$(1 + p + p^2 + \dots + p^\alpha)(1 + q + q^2 + \dots + q^\beta),$$ per la proprietà distributiva devi prendere <strong>un termine dalla prima parentesi</strong> (una potenza $p^i$ con $0 \le i \le \alpha$) e moltiplicarlo per <strong>un termine dalla seconda parentesi</strong> (una potenza $q^j$ con $0 \le j \le \beta$), e poi sommare tutti i prodotti ottenuti.`
    },
    {
      titolo: "Ogni termine è un divisore di n, e non ne manca nessuno",
      testo: String.raw`I prodotti $p^i q^j$ ottenuti sono esattamente tutti i divisori positivi di $n$, ciascuno contato una sola volta! Lo stesso meccanismo vale identico con $3, 4$ o qualsiasi numero $k$ di primi distinti.`
    },
    {
      titolo: "Da somma a frazione (serie geometrica)",
      testo: String.raw`Chiamiamo $S = 1 + p + p^2 + \dots + p^\alpha$. Se moltiplichiamo tutto per $p$ otteniamo $pS = p + p^2 + \dots + p^\alpha + p^{\alpha + 1}$. Sottraendo la prima dalla seconda si cancellano tutti i termini in mezzo: $$pS - S = p^{\alpha + 1} - 1 \implies S(p - 1) = p^{\alpha + 1} - 1 \implies S = \frac{p^{\alpha + 1} - 1}{p - 1}.$$`
    }
  ],
  esempio: {
    testo: String.raw`Calcola la somma di tutti i divisori positivi di $72$ con entrambi i metodi.`,
    svolgimento: String.raw`<p>Scomponiamo in fattori primi: $72 = 2^3 \cdot 3^2$.</p>
<p><strong>Metodo 1 (parentesi esplicite):</strong></p>
<p>$$\sigma(72) = (1 + 2 + 2^2 + 2^3)(1 + 3 + 3^2) = (1 + 2 + 4 + 8)(1 + 3 + 9) = 15 \cdot 13 = 195.$$</p>
<p><strong>Metodo 2 (formula geometrica):</strong></p>
<p>$$\sigma(72) = \frac{2^4 - 1}{2 - 1} \cdot \frac{3^3 - 1}{3 - 1} = \frac{15}{1} \cdot \frac{26}{2} = 15 \cdot 13 = 195.$$</p>
<p><strong>Verifica a mano:</strong> $1 + 2 + 3 + 4 + 6 + 8 + 9 + 12 + 18 + 24 + 36 + 72 = 195$. Torna al centesimo!</p>`
  },
  attenzione: String.raw`<p>Non dimenticare l'<strong>$1$ iniziale</strong> (cioè $p^0$) dentro ogni parentesi! È proprio grazie a quel $1$ che nel prodotto riesci a formare anche i divisori che contengono un solo fattore primo (e il divisore $1$ stesso).</p>
<p>Nella formula con la frazione, controlla bene l'esponente al numeratore: è <strong>$\alpha + 1$</strong>, non $\alpha$!</p>`
});
