window.FORMULARIO_VOCE({
  id: "area-esagono-apotema",
  categoria: "poligoni-cerchio",
  sottocategoria: "poligoni",
  titolo: "Area dell'esagono regolare dall'apotema",
  sottotitolo: "Calcolare l'area direttamente conoscendo solo l'apotema a",
  paroleChiave: ["esagono", "apotema", "area", "radice di 3", "triangolo equilatero"],
  formula: String.raw`A = 2\sqrt{3}\,a^2 = \frac{6}{\sqrt{3}}\,a^2 \approx 3{,}464\,a^2`,
  notaFormula: String.raw`Valida per l'esagono regolare, dove $a = \frac{\sqrt{3}}{2}\,l$ è l'apotema.`,
  diagramma: "esagono-apotema",
  partenza: String.raw`<p>Di solito nei problemi sull'esagono regolare conosci il lato $l$. Ma cosa fare se ti danno soltanto la distanza tra il centro e un lato (cioè l'<strong>apotema</strong> $a$, che è anche il raggio del cerchio inscritto, ad esempio la misura di un dado o di un bullone da chiave inglese)? Questa formula (quaderno, pag. 26) ti evita passaggi inutili!</p>`,
  spiegazione: String.raw`<p>L'esagono regolare è la figura perfetta per usare direttamente l'apotema perché si scompone esattamente in $6$ triangoli equilateri identici. Le tre scritture della formula sono identiche:</p>
<ul>
  <li>$\frac{6}{\sqrt{3}}\,a^2$: forma che esce direttamente dai calcoli.</li>
  <li>$2\sqrt{3}\,a^2$: forma razionalizzata (senza radice al denominatore), più elegante e usata nei libri.</li>
  <li>$3{,}464\,a^2$: comoda approssimazione decimale per avere subito un'idea della grandezza.</li>
</ul>`,
  titoloDimostrazione: "Dimostrazione dall'altezza del triangolo equilatero",
  dimostrazione: [
    {
      titolo: "Passo 1: L'apotema è l'altezza di un triangolo equilatero",
      testo: String.raw`Unendo il centro dell'esagono ai $6$ vertici si ottengono $6$ triangoli con angolo al centro $\frac{360^\circ}{6} = 60^\circ$ e due lati uguali al raggio: sono quindi $6$ triangoli equilateri di lato $l$. L'apotema $a$ coincide con l'altezza di uno di questi triangoli.`
    },
    {
      titolo: "Passo 2: Esprimi il lato l in funzione di a",
      testo: String.raw`L'altezza di un triangolo equilatero di lato $l$ (dal teorema di Pitagora su mezzo triangolo) è $a = \frac{\sqrt{3}}{2}\,l$. Invertendo la formula ricaviamo: $l = \frac{2}{\sqrt{3}}\,a$.`
    },
    {
      titolo: "Passo 3: Calcola l'area di un triangolo e moltiplica per 6",
      testo: String.raw`L'area di un solo triangolo è $A_{\triangle} = \frac{l \cdot a}{2} = \frac{\left(\frac{2}{\sqrt{3}}\,a\right) \cdot a}{2} = \frac{a^2}{\sqrt{3}}$. Moltiplicando per i $6$ triangoli otteniamo $A = \frac{6}{\sqrt{3}}\,a^2$.`
    },
    {
      titolo: "Passo 4: Razionalizza il denominatore",
      testo: String.raw`Moltiplicando numeratore e denominatore per $\sqrt{3}$: $\frac{6}{\sqrt{3}} \cdot \frac{\sqrt{3}}{\sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}$. Quindi $A = 2\sqrt{3}\,a^2 \approx 3{,}464\,a^2$.`
    }
  ],
  esempio: {
    testo: String.raw`Un'aiuola a forma di esagono regolare ha apotema $a = 5\text{ m}$. Quanto vale la sua area?`,
    svolgimento: String.raw`<p>Applichiamo la formula razionalizzata:</p><p>$A = 2\sqrt{3} \cdot 5^2 = 50\sqrt{3}\text{ m}^2 \approx 50 \cdot 1{,}732 = 86{,}60\text{ m}^2$.</p><p>Verifica con la forma approssimata: $3{,}464 \cdot 25 = 86{,}60\text{ m}^2$. Coincide al centesimo!</p>`
  },
  attenzione: String.raw`<p>Non confondere questa formula con l'area dell'esagono in funzione del <strong>lato</strong> $l$, che vale $A = \frac{3\sqrt{3}}{2}\,l^2 \approx 2{,}598\,l^2$! Perché qui il coefficiente è più grande ($3{,}464$ contro $2{,}598$)? Perché a parità di misura numerica, un esagono con apotema $5$ è più grande di un esagono con lato $5$ (infatti $a < l$).</p>`
});
