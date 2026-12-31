window.FORMULARIO_VOCE({
  id: "addizione-sottrazione-angoli",
  categoria: "trigonometria",
  sottocategoria: "funzioni-identita-trig",
  titolo: "Formule di addizione e sottrazione",
  sottotitolo: "Come calcolare seno e coseno della somma o differenza di due angoli",
  paroleChiave: ["addizione", "sottrazione", "angoli", "sin(a+b)", "cos(a+b)", "75", "15", "duplicazione"],
  formula: String.raw`\begin{aligned}\sin(\alpha \pm \beta) &= \sin\alpha\cos\beta \pm \cos\alpha\sin\beta \\ \cos(\alpha \pm \beta) &= \cos\alpha\cos\beta \mp \sin\alpha\sin\beta\end{aligned}`,
  notaFormula: String.raw`Nel seno il segno si <strong>mantiene</strong> ($\pm \to \pm$); nel coseno il segno si <strong>inverte</strong> ($\pm \to \mp$)!`,
  diagramma: "cerchio-trig",
  partenza: String.raw`<p>Una tentazione molto umana è pensare che $\sin(45^\circ + 30^\circ)$ faccia $\sin 45^\circ + \sin 30^\circ$. Facciamo subito una prova: $\sin 45^\circ + \sin 30^\circ \approx 0{,}71 + 0{,}50 = 1{,}21$, che è <strong>impossibile</strong> perché il seno non può mai superare $1$!</p><p>Il motivo è che gli angoli girano su un cerchio, non crescono in linea retta. Per trovare il seno o il coseno di angoli come $75^\circ = 45^\circ + 30^\circ$ o $15^\circ = 45^\circ - 30^\circ$, servono le <strong>formule di addizione e sottrazione</strong>.</p>`,
  spiegazione: String.raw`<p>Scritte separatamente una per una, le quattro formule sono:</p><ul><li>$\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$</li><li>$\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta$</li><li>$\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$</li><li>$\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$</li></ul><p><strong>Trucco per memorizzarle in 5 secondi:</strong></p><ul><li>Il <strong>seno è "misto e fedele"</strong>: mescola seno e coseno ($\sin\cos$, poi $\cos\sin$) e <em>mantiene</em> il segno ($+$ resta $+$, $-$ resta $-$).</li><li>Il <strong>coseno è "egoista e bastian contrario"</strong>: mette insieme i due coseni e poi i due seni ($\cos\cos$, poi $\sin\sin$) e <em>ribalta</em> il segno ($+$ diventa $-$, $-$ diventa $+$).</li></ul><p><strong>Regalo immediato (duplicazione):</strong> mettendo $\beta = \alpha$ ottieni $\sin(2\alpha) = 2\sin\alpha\cos\alpha$ e $\cos(2\alpha) = \cos^2\alpha - \sin^2\alpha$!</p>`,
  titoloDimostrazione: "Come si ricavano tutte e 4 dalla distanza tra due punti sul cerchio unitario",
  dimostrazione: [
    {
      titolo: "Passo 1: Confronta due corde uguali sulla circonferenza unitaria",
      testo: String.raw`Segna sul cerchio di raggio $1$ i punti $A(\cos\alpha, \sin\alpha)$ e $B(\cos\beta, \sin\beta)$: l'angolo al centro tra loro è $\alpha - \beta$. Ora ruota tutto indietro di $\beta$: ottieni due nuovi punti $P(\cos(\alpha-\beta), \sin(\alpha-\beta))$ e $Q(1, 0)$, con la <strong>stessa identica corda</strong> ($AB = PQ$, quindi $AB^2 = PQ^2$).`
    },
    {
      titolo: "Passo 2: Calcola AB² e PQ² e semplifica con sin² + cos² = 1",
      testo: String.raw`Usando Pitagora per la distanza tra due punti: $$\begin{aligned}AB^2 &= (\cos\alpha - \cos\beta)^2 + (\sin\alpha - \sin\beta)^2 \\ &= (\cos^2\alpha + \sin^2\alpha) + (\cos^2\beta + \sin^2\beta) - 2(\cos\alpha\cos\beta + \sin\alpha\sin\beta) \\ &= 2 - 2(\cos\alpha\cos\beta + \sin\alpha\sin\beta)\end{aligned}$$ Mentre per $PQ^2$: $$PQ^2 = (\cos(\alpha-\beta) - 1)^2 + \sin^2(\alpha-\beta) = 2 - 2\cos(\alpha-\beta)$$ Uguagliando $AB^2 = PQ^2$, togliendo il $2$ e dividendo per $-2$ salta fuori: $$\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$$`
    },
    {
      titolo: "Passo 3: Ricava cos(α + β) cambiando il segno di β",
      testo: String.raw`Sostituisci $\beta$ con $-\beta$. Sulla circonferenza unitaria il punto $(x, -y)$ mostra che $\cos(-\beta) = \cos\beta$ e $\sin(-\beta) = -\sin\beta$. Quindi: $$\cos(\alpha + \beta) = \cos(\alpha - (-\beta)) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$$`
    },
    {
      titolo: "Passo 4: Ricava le due formule del seno usando gli angoli complementari",
      testo: String.raw`Ricorda che in un triangolo rettangolo gli angoli acuti sono complementari, quindi $\sin x = \cos(90^\circ - x)$ e $\cos(90^\circ - x) = \sin x$. Applicando la formula di $\cos(u - v)$: $$\begin{aligned}\sin(\alpha + \beta) &= \cos\big((90^\circ - \alpha) - \beta\big) \\ &= \cos(90^\circ - \alpha)\cos\beta + \sin(90^\circ - \alpha)\sin\beta \\ &= \sin\alpha\cos\beta + \cos\alpha\sin\beta\end{aligned}$$ Infine, sostituendo $\beta$ con $-\beta$, trovi anche $\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta$!`
    }
  ],
  esempio: {
    testo: String.raw`Calcola il valore esatto di $\sin 75^\circ$ (e per controllo anche di $\cos 15^\circ$).`,
    svolgimento: String.raw`<p>Scomponiamo $75^\circ$ come somma di due angoli notevoli: $75^\circ = 45^\circ + 30^\circ$.</p><p>$$\begin{aligned}\sin 75^\circ &= \sin(45^\circ + 30^\circ) = \sin 45^\circ \cos 30^\circ + \cos 45^\circ \sin 30^\circ \\ &= \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6}}{4} + \frac{\sqrt{2}}{4} = \frac{\sqrt{6} + \sqrt{2}}{4}\end{aligned}$$</p><p>In decimale fa circa $\frac{2{,}449 + 1{,}414}{4} \approx 0{,}966$ (molto vicino a $1$, sensatissimo visto che $75^\circ$ è vicino a $90^\circ$!). E nota che $\cos 15^\circ = \cos(90^\circ - 75^\circ) = \sin 75^\circ = \frac{\sqrt{6}+\sqrt{2}}{4}$!</p>`
  },
  attenzione: String.raw`<p>Non distribuire mai $\sin$ o $\cos$ sulle parentesi! $\sin(\alpha + \beta) \neq \sin\alpha + \sin\beta$ e $\cos(\alpha - \beta) \neq \cos\alpha - \cos\beta$. Controesempio lampante: $\sin(30^\circ + 60^\circ) = \sin 90^\circ = 1$, mentre $\sin 30^\circ + \sin 60^\circ = \frac{1+\sqrt{3}}{2} \approx 1{,}37$! Controlla sempre anche il segno ribaltato nel coseno.</p>`
});
