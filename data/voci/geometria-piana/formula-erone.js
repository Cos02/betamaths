window.FORMULARIO_VOCE({
  id: "formula-erone",
  categoria: "geometria-piana",
  sottocategoria: "triangoli-notevoli",
  titolo: "Formula di Erone",
  sottotitolo: "Calcolare l'area del triangolo conoscendo solo la lunghezza dei tre lati",
  paroleChiave: ["erone", "area", "triangolo", "semiperimetro", "lati", "altezza"],
  formula: String.raw`A = \sqrt{p(p-a)(p-b)(p-c)}`,
  notaFormula: String.raw`dove $p = \frac{a+b+c}{2}$ è il semiperimetro (metà del perimetro del triangolo).`,
  diagramma: "erone",
  partenza: String.raw`<p>Fin dalle elementari sai che l'area di un triangolo si calcola con $\frac{\text{base} \cdot \text{altezza}}{2}$. Ma cosa fai se conosci <strong>solo i tre lati</strong> $a, b, c$ e non hai né l'altezza né un angolo?</p><p>Qui ti salva la <strong>formula di Erone</strong> (attribuita al matematico Erone di Alessandria, circa I secolo d.C.): ti basta fare la metà del perimetro e moltiplicare quattro numeri sotto radice!</p>`,
  spiegazione: String.raw`<p>Prima calcoli il <strong>semiperimetro</strong> $p = \frac{a+b+c}{2}$, poi togli da $p$ ciascuno dei tre lati ottenendo $(p-a)$, $(p-b)$ e $(p-c)$, infine moltiplichi tutto insieme insieme a $p$ e fai la radice quadrata.</p><p>Come bonus immediato, una volta trovata l'area $A$, puoi anche scoprire qualsiasi altezza $h_c$ relativa al lato $c$ usando la formula inversa dell'area: $$h_c = \frac{2A}{c} = \frac{2}{c}\sqrt{p(p-a)(p-b)(p-c)}$$</p><p>Controllo di sicurezza integrato: per ogni triangolo valido, tutti e quattro i fattori $p$, $(p-a)$, $(p-b)$ e $(p-c)$ sono <strong>strettamente positivi</strong> (grazie alla disuguaglianza triangolare!). Se uno venisse zero o negativo, quei tre lati non formano affatto un triangolo.</p>`,
  titoloDimostrazione: "Come si ricava passo per passo dal teorema di Pitagora",
  dimostrazione: [
    {
      titolo: "Passo 1: Taglia il triangolo in due triangoli rettangoli",
      testo: String.raw`Appoggia il triangolo sul lato $c$ come base e traccia l'altezza $h$ (supponiamo gli angoli alla base acuti; nel caso ottuso il conto algebrico è identico). L'altezza spezza $c$ in un tratto $x$ (sotto il lato $a$) e nel tratto restante $c - x$ (sotto il lato $b$). Applicando Pitagora a ciascuno dei due triangoli rettangoli: $$h^2 = a^2 - x^2 \qquad \text{e} \qquad h^2 = b^2 - (c - x)^2$$`
    },
    {
      titolo: "Passo 2: Trova x uguagliando le due espressioni di h²",
      testo: String.raw`Sviluppa $(c-x)^2 = c^2 - 2cx + x^2$ e uguaglia: $$a^2 - x^2 = b^2 - c^2 + 2cx - x^2$$ I termini $-x^2$ si cancellano! Isolando $x$ otteniamo: $$2cx = a^2 + c^2 - b^2 \implies x = \frac{a^2 + c^2 - b^2}{2c}$$`
    },
    {
      titolo: "Passo 3: Scomponi h² come differenza di quadrati",
      testo: String.raw`Usa il prodotto notevole $h^2 = a^2 - x^2 = (a + x)(a - x)$. Sostituendo $x$: $$a + x = \frac{2ac + a^2 + c^2 - b^2}{2c} = \frac{(a+c)^2 - b^2}{2c} = \frac{(a+c+b)(a+c-b)}{2c}$$ $$a - x = \frac{2ac - a^2 - c^2 + b^2}{2c} = \frac{b^2 - (a-c)^2}{2c} = \frac{(b+a-c)(b-a+c)}{2c}$$`
    },
    {
      titolo: "Passo 4: Riconosci il semiperimetro p e chiudi",
      testo: String.raw`Dato che $a + b + c = 2p$, guarda i quattro numeratori:<ul><li>$a + b + c = 2p$</li><li>$a + c - b = (a+b+c) - 2b = 2(p - b)$</li><li>$a + b - c = (a+b+c) - 2c = 2(p - c)$</li><li>$b + c - a = (a+b+c) - 2a = 2(p - a)$</li></ul>Moltiplicando le due frazioni: $$h^2 = \frac{2p \cdot 2(p-b) \cdot 2(p-c) \cdot 2(p-a)}{4c^2} = \frac{16\,p(p-a)(p-b)(p-c)}{4c^2} = \frac{4\,p(p-a)(p-b)(p-c)}{c^2}$$ Quindi $h = \frac{2}{c}\sqrt{p(p-a)(p-b)(p-c)}$. Moltiplicando per $\frac{c}{2}$ otteniamo l'area: $$A = \frac{c \cdot h}{2} = \sqrt{p(p-a)(p-b)(p-c)}$$`
    }
  ],
  esempio: {
    testo: String.raw`Calcola l'area di un triangolo con lati $a = 13\text{ cm}$, $b = 14\text{ cm}$ e $c = 15\text{ cm}$ (e trova l'altezza relativa al lato $b = 14\text{ cm}$).`,
    svolgimento: String.raw`<p><strong>Passo 1 (semiperimetro):</strong> $p = \frac{13 + 14 + 15}{2} = \frac{42}{2} = 21\text{ cm}$.</p><p><strong>Passo 2 (sottrazioni):</strong> $p - a = 21 - 13 = 8$, $p - b = 21 - 14 = 7$, $p - c = 21 - 15 = 6$.</p><p><strong>Passo 3 (Erone):</strong></p><p>$$A = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{(3\cdot 7)\cdot 8 \cdot 7 \cdot (2\cdot 3)} = \sqrt{3^2 \cdot 7^2 \cdot 16} = 3 \cdot 7 \cdot 4 = 84\text{ cm}^2$$</p><p>Trucco furbo: scomporre in fattori evita di moltiplicare numeroni (comunque $21\cdot 8\cdot 7\cdot 6 = 7056$ e $\sqrt{7056} = 84$). L'altezza relativa a $b = 14$ è $h_b = \frac{2A}{b} = \frac{168}{14} = 12\text{ cm}$.</p>`
  },
  attenzione: String.raw`<p>L'errore classico è usare il <strong>perimetro intero</strong> $2p$ al posto del <strong>semiperimetro</strong> $p$! Se dimentichi di dividere per 2, il risultato esce 4 volte più grande di quello giusto. Inoltre controlla sempre che le tre misure siano nella stessa unità (tutti cm, o tutti m) prima di iniziare.</p>`
});
