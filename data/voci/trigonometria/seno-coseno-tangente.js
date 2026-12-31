window.FORMULARIO_VOCE({
  id: "seno-coseno-tangente",
  categoria: "trigonometria",
  sottocategoria: "funzioni-identita-trig",
  titolo: "Seno, coseno, tangente, secante e cosecante",
  sottotitolo: "Le funzioni goniometriche spiegate sia sul triangolo rettangolo sia sulla circonferenza unitaria",
  paroleChiave: ["seno", "coseno", "tangente", "secante", "cosecante", "cotangente", "SOH-CAH-TOA", "circonferenza goniometrica", "radianti"],
  formula: String.raw`\sin\alpha = \frac{\text{opp}}{\text{ip}}, \quad \cos\alpha = \frac{\text{ad}}{\text{ip}}, \quad \tan\alpha = \frac{\text{opp}}{\text{ad}} = \frac{\sin\alpha}{\cos\alpha}`,
  notaFormula: String.raw`Funzioni reciproche: $\sec\alpha = \frac{1}{\cos\alpha}$ ($\cos\alpha \neq 0$) e $\csc\alpha = \frac{1}{\sin\alpha}$ ($\sin\alpha \neq 0$).`,
  diagramma: "cerchio-trig",
  partenza: String.raw`<p>Immagina due triangoli rettangoli con lo stesso angolo acuto $\alpha$: uno piccolo come una moneta e uno gigante come una casa. Sono <strong>simili</strong>, quindi se dividi il cateto opposto ad $\alpha$ per l'ipotenusa ottieni <em>esattamente lo stesso numero</em> in entrambi!</p><p>Quel numero dipende <strong>solo dall'angolo $\alpha$</strong>, mai dalla grandezza del triangolo. È proprio questa l'idea dietro seno, coseno e tangente: trasformare un angolo in un rapporto tra lunghezze.</p>`,
  spiegazione: String.raw`<p><strong>1. Sul triangolo rettangolo (trucco SOH-CAH-TOA):</strong></p><ul><li><strong>S</strong>in = <strong>O</strong>pposto / <strong>H</strong>ipotenusa: $\quad \sin\alpha = \frac{\text{cateto opposto ad }\alpha}{\text{ipotenusa}}$</li><li><strong>C</strong>os = <strong>A</strong>diacente / <strong>H</strong>ipotenusa: $\quad \cos\alpha = \frac{\text{cateto adiacente ad }\alpha}{\text{ipotenusa}}$</li><li><strong>T</strong>an = <strong>O</strong>pposto / <strong>A</strong>diacente: $\quad \tan\alpha = \frac{\text{cateto opposto ad }\alpha}{\text{cateto adiacente ad }\alpha} = \frac{\sin\alpha}{\cos\alpha}$</li></ul><p><strong>2. Sulla circonferenza goniometrica (raggio $r = 1$):</strong> quando un angolo supera $90^\circ$ non sta più in un triangolo rettangolo, ma possiamo disegnarlo su un cerchio di centro $(0,0)$ e raggio $1$! Partendo dal punto $(1,0)$ e ruotando in senso antiorario di un angolo $\alpha$, arriviamo in un punto $P(x_P, y_P)$:</p><ul><li>$\cos\alpha = x_P$ (la coordinata <strong>orizzontale</strong>, quindi $-1 \le \cos\alpha \le 1$).</li><li>$\sin\alpha = y_P$ (la coordinata <strong>verticale</strong>, quindi $-1 \le \sin\alpha \le 1$).</li><li>$\tan\alpha = \frac{y_P}{x_P}$ (la <strong>pendenza</strong> del raggio $OP$: si legge anche come altezza del punto in cui il prolungamento del raggio taglia la retta verticale $x = 1$).</li></ul><p><strong>3. Le funzioni reciproche (e la cotangente):</strong></p><div class="math-table-wrap"><table class="math-table"><thead><tr><th>Funzione</th><th>Definizione</th><th>Quando non esiste</th><th>Attenzione al nome!</th></tr></thead><tbody><tr><td><strong>Secante</strong></td><td>$\sec\alpha = \frac{1}{\cos\alpha}$</td><td>$\alpha = 90^\circ + 180^\circ k$</td><td>La <strong>s</strong>ecante è l'inversa del <strong>c</strong>oseno</td></tr><tr><td><strong>Cosecante</strong></td><td>$\csc\alpha = \frac{1}{\sin\alpha}$</td><td>$\alpha = 180^\circ k$</td><td>La <strong>c</strong>osecante è l'inversa del <strong>s</strong>eno</td></tr><tr><td><strong>Cotangente</strong></td><td>$\cot\alpha = \frac{1}{\tan\alpha} = \frac{\cos\alpha}{\sin\alpha}$</td><td>$\alpha = 180^\circ k$</td><td>Inversa della tangente</td></tr></tbody></table></div><p>Promemoria sui <strong>radianti</strong>: per convertire i gradi in radianti moltiplica per $\frac{\pi}{180^\circ}$ (quindi $180^\circ = \pi$, $90^\circ = \frac{\pi}{2}$, $360^\circ = 2\pi$).</p>`,
  titoloDimostrazione: "Perché le due definizioni coincidono (e perché tan α = sin α / cos α)",
  dimostrazione: [
    {
      titolo: "Passo 1: Disegna il triangolo rettangolo dentro il cerchio di raggio 1",
      testo: String.raw`Dal punto $P(x_P, y_P)$ sulla circonferenza unitaria lascia cadere la perpendicolare $PH$ sull'asse $x$. Ottieni un triangolo rettangolo $OPH$ con ipotenusa $OP = 1$ (è il raggio!), cateto orizzontale (adiacente ad $\alpha$) lungo $x_P$ e cateto verticale (opposto ad $\alpha$) lungo $y_P$.`
    },
    {
      titolo: "Passo 2: Dividere per 1 semplifica tutto",
      testo: String.raw`Applicando le definizioni del triangolo rettangolo (per $0^\circ < \alpha < 90^\circ$): $$\sin\alpha = \frac{y_P}{1} = y_P, \qquad \cos\alpha = \frac{x_P}{1} = x_P$$ Grazie al cerchio di raggio $1$, queste due formule continuano a funzionare per <strong>qualsiasi</strong> angolo (anche ottuso, piatto, negativo o oltre $360^\circ$)!`
    },
    {
      titolo: "Passo 3: Ricava la formula della tangente",
      testo: String.raw`Nel triangolo rettangolo (o dividendo numeratore e denominatore per l'ipotenusa $c$): $$\tan\alpha = \frac{\text{opp}}{\text{ad}} = \frac{\text{opp}/c}{\text{ad}/c} = \frac{\sin\alpha}{\cos\alpha}$$ La tangente non esiste quando il denominatore si annulla, cioè quando $\cos\alpha = 0$ (a $90^\circ, 270^\circ, \dots$).`
    }
  ],
  esempio: {
    testo: String.raw`In un triangolo rettangolo di cateti $3\text{ cm}$ (opposto ad $\alpha$) e $4\text{ cm}$ (adiacente ad $\alpha$) e ipotenusa $5\text{ cm}$, calcola $\sin\alpha, \cos\alpha, \tan\alpha, \sec\alpha$ e $\csc\alpha$.`,
    svolgimento: String.raw`<p>Applichiamo direttamente le definizioni:</p><ul><li>$\sin\alpha = \frac{3}{5} = 0{,}6$</li><li>$\cos\alpha = \frac{4}{5} = 0{,}8$</li><li>$\tan\alpha = \frac{3}{4} = 0{,}75$ (controllo: $\frac{\sin\alpha}{\cos\alpha} = \frac{3/5}{4/5} = \frac{3}{4}$!)</li><li>$\sec\alpha = \frac{1}{\cos\alpha} = \frac{5}{4} = 1{,}25$</li><li>$\csc\alpha = \frac{1}{\sin\alpha} = \frac{5}{3} \approx 1{,}67$</li></ul>`
  },
  attenzione: String.raw`<p>Due trappole classiche:</p><ul><li><strong>Secante e cosecante hanno le iniziali "incrociate"!</strong> $\sec\alpha = \frac{1}{\cos\alpha}$ (NON $\frac{1}{\sin\alpha}$!) e $\csc\alpha = \frac{1}{\sin\alpha}$ (NON $\frac{1}{\cos\alpha}$!).</li><li>Non scrivere mai $\sin$ da solo senza angolo: $\sin\alpha$ NON significa "$\sin$ moltiplicato per $\alpha$", è una funzione applicata ad $\alpha$. E ricorda: $\sin\alpha$ e $\cos\alpha$ non possono mai superare $1$ né scendere sotto $-1$!</li></ul>`
});
