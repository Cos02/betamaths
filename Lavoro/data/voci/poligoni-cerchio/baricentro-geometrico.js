window.FORMULARIO_VOCE({
  id: "baricentro-geometrico",
  categoria: "poligoni-cerchio",
  sottocategoria: "analitica-base",
  titolo: "Baricentro di un triangolo nel piano cartesiano",
  sottotitolo: "Le coordinate del punto di equilibrio sono la media aritmetica dei vertici",
  paroleChiave: ["baricentro", "triangolo", "mediane", "media", "coordinate", "piano cartesiano"],
  formula: String.raw`G = \left(\frac{x_1 + x_2 + x_3}{3},\; \frac{y_1 + y_2 + y_3}{3}\right)`,
  notaFormula: String.raw`Dove $A(x_1, y_1)$, $B(x_2, y_2)$ e $C(x_3, y_3)$ sono i tre vertici del triangolo (quaderno, pag. 40).`,
  diagramma: "baricentro-cartesiano",
  partenza: String.raw`<p>Immagina di ritagliare un triangolo di cartone uniforme e di volerlo tenere in equilibrio perfetto sulla punta di una matita: il punto esatto in cui devi poggiare la punta è il <strong>baricentro</strong> $G$ (che coincide con il punto di incontro delle tre <em>mediane</em>, i segmenti che uniscono ogni vertice al punto medio del lato opposto).</p>`,
  spiegazione: String.raw`<p>Calcolare il baricentro sul piano cartesiano è semplicissimo: fai la <strong>media</strong> delle tre ascisse $x$ e la <strong>media</strong> delle tre ordinate $y$!</p>
<ul>
  <li>Ascissa: $x_G = \frac{x_1 + x_2 + x_3}{3}$.</li>
  <li>Ordinata: $y_G = \frac{y_1 + y_2 + y_3}{3}$.</li>
</ul>
<p>Ricorda anche la proprietà geometrica chiave: il baricentro $G$ divide ogni mediana in due pezzi in rapporto $2 : 1$ — la parte che va dal vertice a $G$ è sempre il <strong>doppio</strong> della parte che va da $G$ al punto medio del lato opposto!</p>`,
  titoloDimostrazione: "Perché esce proprio la media diviso 3",
  dimostrazione: [
    {
      titolo: "Passo 1: Trova il punto medio M del lato BC",
      testo: String.raw`Il punto medio tra $B(x_2, y_2)$ e $C(x_3, y_3)$ ha coordinate $x_M = \frac{x_2 + x_3}{2}$ e $y_M = \frac{y_2 + y_3}{2}$.`
    },
    {
      titolo: "Passo 2: Posiziona G a 2/3 del cammino da A a M",
      testo: String.raw`Poiché $G$ divide la mediana $AM$ in rapporto $2:1$ partendo dal vertice $A$, per spostarci da $A$ a $G$ dobbiamo percorrere esattamente i $\frac{2}{3}$ dell'intero spostamento da $A$ a $M$: $x_G = x_1 + \frac{2}{3}(x_M - x_1)$.`
    },
    {
      titolo: "Passo 3: Semplifica l'espressione",
      testo: String.raw`Svolgiamo i conti: $x_G = x_1 - \frac{2}{3}x_1 + \frac{2}{3}x_M = \frac{1}{3}x_1 + \frac{2}{3}\cdot\frac{x_2 + x_3}{2} = \frac{1}{3}x_1 + \frac{x_2 + x_3}{3} = \frac{x_1 + x_2 + x_3}{3}$. Lo stesso calcolo identico su $y$ dà $y_G = \frac{y_1 + y_2 + y_3}{3}$.`
    }
  ],
  esempio: {
    testo: String.raw`Calcola il baricentro del triangolo di vertici $A(8, 3)$, $B(1, 1)$ e $C(3, 4)$. (Esempio del quaderno, pag. 40.)`,
    svolgimento: String.raw`<p><strong>Ascissa di $G$:</strong> $x_G = \frac{8 + 1 + 3}{3} = \frac{12}{3} = 4$.</p><p><strong>Ordinata di $G$:</strong> $y_G = \frac{3 + 1 + 4}{3} = \frac{8}{3} \approx 2{,}67$.</p><p>Quindi il baricentro è $G\left(4,\; \frac{8}{3}\right)$.</p>`
  },
  attenzione: String.raw`<p>La formula con la media dei vertici funziona sempre per i <strong>triangoli</strong> (e per i punti materiali di massa uguale), ma non è automaticamente il baricentro della superficie piena di un quadrilatero o poligono irregolare generico! Lì conta anche come è distribuita l'area (e non solo la posizione dei vertici).</p>`
});
