window.FORMULARIO_VOCE({
  id: "tabella-angoli-notevoli",
  categoria: "trigonometria",
  sottocategoria: "funzioni-identita-trig",
  titolo: "Tabella degli angoli notevoli",
  sottotitolo: "Tutti i valori esatti da 0° a 180° e il trucco per ricostruirli in 10 secondi",
  paroleChiave: ["angoli notevoli", "tabella", "0", "30", "45", "60", "90", "120", "135", "150", "180", "seno", "coseno", "tangente", "radianti"],
  formula: String.raw`\sin\alpha = \frac{\sqrt{0}}{2},\; \frac{\sqrt{1}}{2},\; \frac{\sqrt{2}}{2},\; \frac{\sqrt{3}}{2},\; \frac{\sqrt{4}}{2}`,
  notaFormula: String.raw`In ordine per $0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ$! Per il coseno basta leggerla al contrario.`,
  diagramma: "cerchio-trig",
  partenza: String.raw`<p>Ci sono alcuni angoli che ritornano in quasi ogni esercizio di matematica e fisica: $0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ$ (e i loro "specchi" nel 2° quadrante: $120^\circ, 135^\circ, 150^\circ, 180^\circ$). Conoscere i loro valori esatti con le radici — senza approssimare con i decimali — ti fa risparmiare tantissimo tempo e mantiene i calcoli puliti.</p><p>E la bella notizia è che <strong>non serve imparare a memoria 27 numeri</strong>: con uno schemino da 10 secondi li ricavi tutti in automatico!</p>`,
  spiegazione: String.raw`<div class="math-table-wrap"><table class="math-table"><thead><tr><th>Angolo (gradi)</th><th>Radianti</th><th>$\sin\alpha$</th><th>$\cos\alpha$</th><th>$\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$</th></tr></thead><tbody><tr><td>$0^\circ$</td><td>$0$</td><td>$0$</td><td>$1$</td><td>$0$</td></tr><tr><td>$30^\circ$</td><td>$\frac{\pi}{6}$</td><td>$\frac{1}{2}$</td><td>$\frac{\sqrt{3}}{2}$</td><td>$\frac{\sqrt{3}}{3}$</td></tr><tr><td>$45^\circ$</td><td>$\frac{\pi}{4}$</td><td>$\frac{\sqrt{2}}{2}$</td><td>$\frac{\sqrt{2}}{2}$</td><td>$1$</td></tr><tr><td>$60^\circ$</td><td>$\frac{\pi}{3}$</td><td>$\frac{\sqrt{3}}{2}$</td><td>$\frac{1}{2}$</td><td>$\sqrt{3}$</td></tr><tr><td>$90^\circ$</td><td>$\frac{\pi}{2}$</td><td>$1$</td><td>$0$</td><td>non def.</td></tr><tr><td>$120^\circ$</td><td>$\frac{2\pi}{3}$</td><td>$\frac{\sqrt{3}}{2}$</td><td>$-\frac{1}{2}$</td><td>$-\sqrt{3}$</td></tr><tr><td>$135^\circ$</td><td>$\frac{3\pi}{4}$</td><td>$\frac{\sqrt{2}}{2}$</td><td>$-\frac{\sqrt{2}}{2}$</td><td>$-1$</td></tr><tr><td>$150^\circ$</td><td>$\frac{5\pi}{6}$</td><td>$\frac{1}{2}$</td><td>$-\frac{\sqrt{3}}{2}$</td><td>$-\frac{\sqrt{3}}{3}$</td></tr><tr><td>$180^\circ$</td><td>$\pi$</td><td>$0$</td><td>$-1$</td><td>$0$</td></tr></tbody></table></div><p><strong>Come passano dal 1° al 2° quadrante?</strong> Un angolo ottuso come $150^\circ$ è semplicemente il "gemello specchiato" di $180^\circ - 150^\circ = 30^\circ$ rispetto all'asse verticale $y$. Quindi ha la <strong>stessa altezza</strong> ($\sin$ identico e positivo) e la <strong>stessa ascissa ma dall'altra parte dello zero</strong> ($\cos$ opposto, quindi negativo, e $\tan$ opposta, quindi negativa)!</p>`,
  titoloDimostrazione: "Come ricordare tutta la tabella in 10 secondi (e da dove escono i numeri)",
  dimostrazione: [
    {
      titolo: "Passo 1: Il trucco 0-1-2-3-4 sotto radice",
      testo: String.raw`Scrivi la riga di $0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ$. Per il <strong>seno</strong> metti in fila $\frac{\sqrt{0}}{2}, \frac{\sqrt{1}}{2}, \frac{\sqrt{2}}{2}, \frac{\sqrt{3}}{2}, \frac{\sqrt{4}}{2}$ e semplifica le radici facili: obtieni subito $0,\; \frac{1}{2},\; \frac{\sqrt{2}}{2},\; \frac{\sqrt{3}}{2},\; 1$! Per il <strong>coseno</strong> scrivi la stessa identica sequenza al contrario ($4, 3, 2, 1, 0$ sotto radice): $1,\; \frac{\sqrt{3}}{2},\; \frac{\sqrt{2}}{2},\; \frac{1}{2},\; 0$!`
    },
    {
      titolo: "Passo 2: Ricava la tangente con una divisione (attenzione a 30°!)",
      testo: String.raw`Dividi ogni seno per il coseno corrispondente:<ul><li>A $30^\circ$: $\tan 30^\circ = \frac{1/2}{\sqrt{3}/2} = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$ (moltiplicando sopra e sotto per $\sqrt{3}$!).</li><li>A $45^\circ$: $\tan 45^\circ = \frac{\sqrt{2}/2}{\sqrt{2}/2} = 1$.</li><li>A $60^\circ$: $\tan 60^\circ = \frac{\sqrt{3}/2}{1/2} = \sqrt{3}$.</li><li>A $90^\circ$: $\frac{1}{0}$ è impossibile, quindi $\tan 90^\circ$ non è definita.</li></ul>`
    },
    {
      titolo: "Passo 3: Da dove arrivano geometricamente questi valori?",
      testo: String.raw`Non sono magie! I valori di $30^\circ$ e $60^\circ$ arrivano dritti dal triangolo rettangolo $30^\circ\text{-}60^\circ\text{-}90^\circ$ (metà equilatero di lato $1$, quindi cateti $\frac{1}{2}$ e $\frac{\sqrt{3}}{2}$). I valori di $45^\circ$ arrivano dal triangolo $45^\circ\text{-}45^\circ\text{-}90^\circ$ (metà quadrato di diagonale $1$, quindi cateti $\frac{\sqrt{2}}{2}$).`
    },
    {
      titolo: "Passo 4: Riempi il 2° quadrante per simmetria",
      testo: String.raw`Usa le coppie supplementari: $120^\circ \leftrightarrow 60^\circ$, $135^\circ \leftrightarrow 45^\circ$, $150^\circ \leftrightarrow 30^\circ$, $180^\circ \leftrightarrow 0^\circ$. Copia $\sin$ così com'è e metti il segno <strong>meno</strong> davanti a $\cos$ e $\tan$ (tranne $\tan 180^\circ = 0$).`
    }
  ],
  esempio: {
    testo: String.raw`Calcola il valore esatto dell'espressione $E = \sin 150^\circ + \cos 120^\circ - \tan 30^\circ \cdot \tan 60^\circ$.`,
    svolgimento: String.raw`<p>Sostituiamo ciascun valore esatto dalla tabella:</p><ul><li>$\sin 150^\circ = \sin 30^\circ = \frac{1}{2}$</li><li>$\cos 120^\circ = -\cos 60^\circ = -\frac{1}{2}$</li><li>$\tan 30^\circ = \frac{\sqrt{3}}{3}$ e $\tan 60^\circ = \sqrt{3}$</li></ul><p>Quindi:</p><p>$$E = \frac{1}{2} + \left(-\frac{1}{2}\right) - \frac{\sqrt{3}}{3}\cdot\sqrt{3} = 0 - \frac{3}{3} = -1$$</p>`
  },
  attenzione: String.raw`<p>Piccola correzione salvavita: negli appunti a mano (p. 42) per $\tan 30^\circ$ compare un piccolo refuso con $\frac{\sqrt{3}}{2}$! Quello è il valore di $\cos 30^\circ$ (e $\sin 60^\circ$), mentre la tangente giusta è <strong>$\tan 30^\circ = \frac{\sqrt{3}}{3} = \frac{1}{\sqrt{3}} \approx 0{,}58$</strong> (verifica rapida: $\tan 30^\circ \cdot \tan 60^\circ = \frac{\sqrt{3}}{3} \cdot \sqrt{3} = 1$, mentre $\frac{\sqrt{3}}{2}\cdot\sqrt{3} = \frac{3}{2} \neq 1$!). Ricorda anche che a $120^\circ, 135^\circ, 150^\circ$ il coseno e la tangente sono <strong>negativi</strong>, mentre il seno resta positivo.</p>`
});
