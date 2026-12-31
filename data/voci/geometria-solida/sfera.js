window.FORMULARIO_VOCE({
  id: "sfera",
  categoria: "geometria-solida",
  sottocategoria: "solidi-eulero",
  titolo: "Sfera",
  sottotitolo: "Superficie e volume della palla perfetta e il celebre teorema di Archimede",
  paroleChiave: ["sfera", "superficie", "volume", "Archimede", "cilindro", "arancia", "raggio"],
  formula: String.raw`S = 4\pi r^2 \qquad V = \frac{4}{3}\pi r^3`,
  notaFormula: String.raw`Dove $r$ è il raggio della sfera. Inverse: $r = \sqrt{\frac{S}{4\pi}}$ e $r = \sqrt[3]{\frac{3V}{4\pi}}$ (quaderno, pag. 19, 20 e 44).`,
  diagramma: "sfera",
  partenza: String.raw`<p>La <strong>sfera</strong> è il solido perfettamente simmetrico formato da tutti i punti dello spazio che distano al massimo $r$ dal centro $O$. A differenza di un cilindro o di un cono, la buccia di una sfera non può essere stesa piatta senza strapparla o piegarla (è il motivo per cui tutte le mappe del mondo deformano la Groenlandia!). Eppure la sua area e il suo volume hanno due formule pulitissime.</p>`,
  spiegazione: String.raw`<ul>
  <li><strong>Superficie sferica:</strong> $S = 4\pi r^2$ — cioè esattamente <strong>$4$ volte</strong> l'area del suo cerchio massimo ($\pi r^2$)!</li>
  <li><strong>Volume della sfera:</strong> $V = \frac{4}{3}\pi r^3$. Attenzione all'esponente: nei volumi il raggio compare sempre al <strong>cubo</strong> ($r^3$)!</li>
  <li><strong>Nota sulla "buccia d'arancia":</strong> se sbucci un'arancia e schiacci tutta la buccia piatta sul tavolo per riempire cerchi dello stesso raggio dell'arancia, riempi esattamente $4$ cerchi interi ($4\pi r^2$)!</li>
</ul>`,
  titoloDimostrazione: "Il capolavoro di Archimede (e il trucco delle piramidine)",
  dimostrazione: [
    {
      titolo: "Passo 1: Chiudi la sfera dentro un cilindro su misura",
      testo: String.raw`Archimede chiese di incidere questa figura perfino sulla propria tomba! Prendi una sfera di raggio $r$ e chiudila esattamente dentro un cilindro di raggio $r$ e altezza $h = 2r$ (un cilindro equilatero).`
    },
    {
      titolo: "Passo 2: Confronta con il cilindro (il rapporto è 2/3!)",
      testo: String.raw`Il cilindro ha superficie laterale $A_{L,\text{cil}} = 2\pi r \cdot (2r) = 4\pi r^2$, che è <strong>identica</strong> alla superficie della sfera ($S = 4\pi r^2$)! Inoltre il cilindro ha superficie totale $6\pi r^2$ e volume $V_{\text{cil}} = \pi r^2 \cdot (2r) = 2\pi r^3$: sia la superficie sia il volume della sfera valgono esattamente i $\frac{2}{3}$ di quelli del cilindro ($\frac{2}{3}\cdot 6\pi r^2 = 4\pi r^2$ e $\frac{2}{3}\cdot 2\pi r^3 = \frac{4}{3}\pi r^3$)!`
    },
    {
      titolo: "Passo 3: Come collegare S = 4πr² al volume V = 4/3 πr³",
      testo: String.raw`Immagina di coprire tutta la superficie della sfera con milioni di piccolissimi triangolini piatti, la cui area totale vale $S = 4\pi r^2$. Collegando i vertici di ogni triangolino al centro della sfera la riempi di milioni di piramidine sottili tutte di altezza $r$. Sommando i volumi $\frac{A_i \cdot r}{3}$ ottieni: $V = \frac{S \cdot r}{3} = \frac{(4\pi r^2)\cdot r}{3} = \frac{4}{3}\pi r^3$!`
    }
  ],
  esempio: {
    testo: String.raw`Calcola superficie e volume di una sfera di raggio $r = 3\text{ cm}$.`,
    svolgimento: String.raw`<p><strong>Superficie:</strong> $S = 4\pi \cdot 3^2 = 4\pi \cdot 9 = 36\pi\text{ cm}^2 \approx 113{,}10\text{ cm}^2$.</p><p><strong>Volume:</strong> $V = \frac{4}{3}\pi \cdot 3^3 = \frac{4}{3}\pi \cdot 27 = 36\pi\text{ cm}^3 \approx 113{,}10\text{ cm}^3$.</p><p>Curiosità: solo per $r = 3$ i due numeri coincidono ($36\pi$), ma indicano grandezze diverse ($\text{cm}^2$ contro $\text{cm}^3$)! Prova a controllare con il cilindro circoscritto ($h=6$): $V_{\text{cil}} = \pi \cdot 9 \cdot 6 = 54\pi$, e infatti $\frac{2}{3} \cdot 54\pi = 36\pi$.</p>`
  },
  attenzione: String.raw`<p>Per non scambiare mai le due formule guarda le unità di misura e il trucco della derivata: la superficie è un'area, quindi ha $r^2$ ($4\pi r^2$); il volume è uno spazio 3D, quindi ha $r^3$ e il denominatore $3$ ($\frac{4}{3}\pi r^3$). Se poi raddoppi il raggio di un pallone, la sua superficie diventa $4$ volte più grande ma il volume diventa ben <strong>$8$ volte</strong> più grande ($2^3 = 8$)! Ricorda anche di dividere per $2$ se il problema ti dà il diametro.</p>`
});
