window.FORMULARIO_VOCE({
  id: "cilindro",
  categoria: "geometria-solida",
  sottocategoria: "solidi-eulero",
  titolo: "Cilindro",
  sottotitolo: "Superficie laterale, totale e volume di un cilindro circolare retto",
  paroleChiave: ["cilindro", "area laterale", "area totale", "volume", "raggio", "altezza", "rotazione"],
  formula: String.raw`A_L = 2\pi r h \qquad A_T = 2\pi r h + 2\pi r^2 \qquad V = \pi r^2 h`,
  notaFormula: String.raw`L'area totale si può anche scrivere raccolta come $A_T = 2\pi r(h + r)$.`,
  diagramma: "cilindro",
  partenza: String.raw`<p>Pensa a una lattina di bibita o a un barattolo di pelati: ecco un <strong>cilindro circolare retto</strong>! Si ottiene anche facendo ruotare di $360^\circ$ un rettangolo attorno a uno dei suoi lati. Funziona esattamente come un prisma, solo che al posto di un poligono alla base c'è un cerchio di raggio $r$.</p>`,
  spiegazione: String.raw`<ul>
  <li><strong>Superficie laterale:</strong> $A_L = C \cdot h = 2\pi r h$.</li>
  <li><strong>Superficie totale:</strong> si aggiungono i due coperchi circolari (sotto e sopra), ciascuno di area $\pi r^2$: $A_T = 2\pi r h + 2\pi r^2 = 2\pi r(h + r)$.</li>
  <li><strong>Volume:</strong> area di base per altezza, $V = A_b \cdot h = \pi r^2 h$.</li>
</ul>
<p>Un cilindro si dice <strong>equilatero</strong> quando la sua altezza è uguale al diametro della base ($h = 2r$): in quel caso $V = 2\pi r^3$, $A_L = 4\pi r^2$ e $A_T = 6\pi r^2$ (esattamente il cilindro in cui si incastra perfettamente una sfera di raggio $r$!).</p>`,
  titoloDimostrazione: "Come si ricavano area laterale e volume",
  dimostrazione: [
    {
      titolo: "Passo 1: Srotola l'etichetta della lattina",
      testo: String.raw`Immagina di staccare l'etichetta intorno alla lattina e stenderla piatta sul tavolo: ottieni un rettangolo perfetto! La sua altezza è $h$, e la sua base è lunga quanto il giro completo del bordo circolare, cioè la circonferenza $2\pi r$. Quindi $A_L = (2\pi r) \cdot h = 2\pi r h$.`
    },
    {
      titolo: "Passo 2: Aggiungi base inferiore e superiore",
      testo: String.raw`Le due basi sono due cerchi identici di raggio $r$, ciascuno con area $\pi r^2$. Quindi $A_T = 2\pi r h + 2\pi r^2$.`
    },
    {
      titolo: "Passo 3: Impila monete sottili per il volume",
      testo: String.raw`Immagina il cilindro come una pila di monetine rotonde identiche di area $\pi r^2$ impilate fino ad altezza $h$: proprio come per un prisma, $V = A_b \cdot h = \pi r^2 h$.`
    }
  ],
  esempio: {
    testo: String.raw`Un barattolo cilindrico ha raggio di base $r = 3\text{ cm}$ e altezza $h = 10\text{ cm}$. Calcola $A_L$, $A_T$ e $V$.`,
    svolgimento: String.raw`<p><strong>Area laterale:</strong> $A_L = 2\pi \cdot 3 \cdot 10 = 60\pi\text{ cm}^2 \approx 188{,}50\text{ cm}^2$.</p><p><strong>Area totale:</strong> $A_T = 60\pi + 2\pi \cdot 3^2 = 60\pi + 18\pi = 78\pi\text{ cm}^2 \approx 245{,}04\text{ cm}^2$.</p><p><strong>Volume:</strong> $V = \pi \cdot 3^2 \cdot 10 = 90\pi\text{ cm}^3 \approx 282{,}74\text{ cm}^3$.</p>`
  },
  attenzione: String.raw`<p>Controlla sempre se il problema ti dà il <strong>raggio</strong> $r$ o il <strong>diametro</strong> $d$! È uno degli errori più classici in assoluto: se il testo dice "diametro $6\text{ cm}$", devi prima dividere per $2$ ($r = 3\text{ cm}$) prima di applicare $\pi r^2 h$ — altrimenti otterresti un volume $4$ volte troppo grande!</p>`
});
