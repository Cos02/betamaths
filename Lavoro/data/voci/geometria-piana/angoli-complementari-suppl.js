window.FORMULARIO_VOCE({
  id: "angoli-complementari-suppl",
  categoria: "geometria-piana",
  sottocategoria: "angoli-rette",
  titolo: "Angoli complementari, supplementari ed esplementari",
  sottotitolo: "Le tre coppie di angoli che insieme formano un angolo retto, piatto o giro",
  paroleChiave: ["angoli", "complementari", "supplementari", "esplementari", "90", "180", "360", "retto", "piatto", "giro"],
  formula: String.raw`\alpha + \beta = 90^\circ \quad | \quad \alpha + \beta = 180^\circ \quad | \quad \alpha + \beta = 360^\circ`,
  notaFormula: String.raw`In ordine: complementari ($90^\circ = \frac{\pi}{2}$), supplementari ($180^\circ = \pi$), esplementari ($360^\circ = 2\pi$).`,
  diagramma: "angoli-somma",
  partenza: String.raw`<p>Immagina di ruotare una lancetta dell'orologio. Quando fai un <strong>quarto di giro</strong> hai un angolo retto ($90^\circ$); con <strong>mezzo giro</strong> hai un angolo piatto ($180^\circ$); con un <strong>giro completo</strong> hai un angolo giro ($360^\circ$).</p><p>Spesso due angoli $\alpha$ e $\beta$ "collaborano" per completare uno di questi tre traguardi. Invece di dire ogni volta "la loro somma fa 90, 180 o 360 gradi", la geometria dà un nome preciso a ciascun caso.</p>`,
  spiegazione: String.raw`<div class="math-table-wrap"><table class="math-table"><thead><tr><th>Nome</th><th>Somma</th><th>In radianti</th><th>Idea visiva</th></tr></thead><tbody><tr><td><strong>Complementari</strong></td><td>$\alpha + \beta = 90^\circ$</td><td>$\frac{\pi}{2}$</td><td>Completano un angolo retto (angolo di un foglio)</td></tr><tr><td><strong>Supplementari</strong></td><td>$\alpha + \beta = 180^\circ$</td><td>$\pi$</td><td>Completano un angolo piatto (una linea dritta)</td></tr><tr><td><strong>Esplementari</strong></td><td>$\alpha + \beta = 360^\circ$</td><td>$2\pi$</td><td>Completano un giro completo</td></tr></tbody></table></div><p>Un dettaglio comodo: per essere complementari, supplementari o esplementari, due angoli <strong>non devono per forza toccarsi</strong>! Basta che la loro somma dia il valore giusto. Se invece due angoli sono anche vicini e i loro lati esterni formano una linea dritta, si chiamano <strong>adiacenti</strong> (e sono sempre supplementari).</p>`,
  titoloDimostrazione: "Come ricavare subito l'angolo mancante",
  dimostrazione: [
    {
      titolo: "Passo 1: Usa la sottrazione inversa",
      testo: String.raw`Se conosci uno dei due angoli (chiamiamolo $\alpha$), l'altro si trova sottraendo $\alpha$ dal totale: complementare $= 90^\circ - \alpha$, supplementare $= 180^\circ - \alpha$, esplementare $= 360^\circ - \alpha$.`
    },
    {
      titolo: "Passo 2: Trucco per ricordare i tre nomi",
      testo: String.raw`I prefissi sono in <strong>ordine alfabetico</strong>: <strong>C</strong>omplementari ($90^\circ$), <strong>S</strong>upplementari ($180^\circ$), <strong>E</strong>splementari... aspetta, C-S-E non è alfabetico! Meglio pensare ai gradi che crescono: <strong>C</strong>ome un angolo retto ($90^\circ$), <strong>S</strong>opra una linea retta ($180^\circ$), <strong>E</strong>stero/intero giro ($360^\circ$).`
    },
    {
      titolo: "Passo 3: Controlla che abbiano senso",
      testo: String.raw`Per gli angoli positivi in geometria elementare, due angoli complementari sono sempre entrambi acuti ($< 90^\circ$). Due angoli supplementari sono o entrambi retti ($90^\circ + 90^\circ$) oppure uno acuto ($< 90^\circ$) e uno ottuso ($> 90^\circ$).`
    }
  ],
  esempio: {
    testo: String.raw`Dato un angolo $\alpha = 35^\circ$, trova il suo complementare, il suo supplementare e il suo esplementare.`,
    svolgimento: String.raw`<p><strong>Complementare:</strong> $90^\circ - 35^\circ = 55^\circ$. (Controllo: $35^\circ + 55^\circ = 90^\circ$.)</p><p><strong>Supplementare:</strong> $180^\circ - 35^\circ = 145^\circ$. (Controllo: $35^\circ + 145^\circ = 180^\circ$.)</p><p><strong>Esplementare:</strong> $360^\circ - 35^\circ = 325^\circ$. (Controllo: $35^\circ + 325^\circ = 360^\circ$.)</p>`
  },
  attenzione: String.raw`<p>Due angoli di $40^\circ$ e $140^\circ$ messi in due punti diversi del foglio sono comunque <strong>supplementari</strong> (la somma è $180^\circ$), anche se non sono adiacenti. E ricorda: un angolo ottuso (es. $110^\circ$) non ha un complementare positivo, perché $90^\circ - 110^\circ = -20^\circ$.</p>`
});
