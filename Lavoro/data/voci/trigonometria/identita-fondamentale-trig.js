window.FORMULARIO_VOCE({
  id: "identita-fondamentale-trig",
  categoria: "trigonometria",
  sottocategoria: "funzioni-identita-trig",
  titolo: "Identità fondamentale e periodicità",
  sottotitolo: "La relazione di Pitagora tra seno e coseno e il motivo per cui si ripetono ogni giro",
  paroleChiave: ["identità fondamentale", "prima relazione", "sin2", "cos2", "periodicità", "2pi", "360", "quadrante", "pitagora"],
  formula: String.raw`\sin^2\alpha + \cos^2\alpha = 1`,
  notaFormula: String.raw`Periodicità ($k \in \mathbb{Z}$): $\sin(\alpha + 360^\circ k) = \sin(\alpha + 2\pi k) = \sin\alpha$ e $\cos(\alpha + 360^\circ k) = \cos(\alpha + 2\pi k) = \cos\alpha$.`,
  diagramma: "cerchio-trig",
  partenza: String.raw`<p>Seno e coseno non sono due numeri liberi di fare quello che vogliono: sono legati a doppio filo da un'equazione semplice e potentissima, vera per <strong>qualsiasi angolo $\alpha$</strong> esistente (positivo, negativo, enorme o piccolissimo). Di fatto è il teorema di Pitagora travestito da trigonometria!</p><p>In più, girando sulla circonferenza goniometrica, ogni volta che aggiungi o togli un giro completo ($360^\circ = 2\pi$) ritorni esattamente nello stesso punto $P$: per questo seno e coseno sono funzioni <strong>periodiche</strong>.</p>`,
  spiegazione: String.raw`<p>Ricorda la notazione: $\sin^2\alpha$ significa $(\sin\alpha)^2$ (si fa prima il seno dell'angolo, poi si eleva il risultato al quadrato), e lo stesso vale per $\cos^2\alpha = (\cos\alpha)^2$.</p><p><strong>Formule inverse (per trovare uno conoscendo l'altro):</strong></p><ul><li>$\sin\alpha = \pm\sqrt{1 - \cos^2\alpha}$</li><li>$\cos\alpha = \pm\sqrt{1 - \sin^2\alpha}$</li></ul><p>Come scegli il segno $+$ o $-$? Guardando in quale <strong>quadrante</strong> cade $\alpha$! (Il seno è positivo in alto: 1° e 2° quadrante; il coseno è positivo a destra: 1° e 4° quadrante.)</p><p><strong>Bonus utile:</strong> dividendo tutta l'identità per $\cos^2\alpha$ ($\cos\alpha \neq 0$) ottieni subito un'altra identità famosa:</p><p>$$\frac{\sin^2\alpha}{\cos^2\alpha} + \frac{\cos^2\alpha}{\cos^2\alpha} = \frac{1}{\cos^2\alpha} \implies \tan^2\alpha + 1 = \sec^2\alpha$$</p><p><strong>Periodicità (ripetizione ogni giro):</strong></p><ul><li>$\sin(\alpha + 360^\circ k) = \sin(\alpha + 2\pi k) = \sin\alpha$ &nbsp;e&nbsp; $\cos(\alpha + 360^\circ k) = \cos(\alpha + 2\pi k) = \cos\alpha$ (periodo $2\pi = 360^\circ$, per ogni intero $k = 0, \pm 1, \pm 2, \dots$).</li><li>Per la tangente bastano già <strong>mezzi giri</strong>: $\tan(\alpha + 180^\circ k) = \tan(\alpha + \pi k) = \tan\alpha$ (periodo $\pi = 180^\circ$).</li></ul>`,
  titoloDimostrazione: "Dimostrazione con il teorema di Pitagora sulla circonferenza unitaria",
  dimostrazione: [
    {
      titolo: "Passo 1: Disegna il punto P sulla circonferenza di raggio 1",
      testo: String.raw`Sulla circonferenza goniometrica centrata nell'origine $O(0,0)$ con raggio $r = 1$, l'angolo $\alpha$ individua il punto $P(\cos\alpha, \sin\alpha)$. Unendo $P$ con l'origine e proiettando $P$ sull'asse $x$ in $H$, ottieni un triangolo rettangolo $OHP$ con ipotenusa $OP = 1$ e cateti lunghi $|\cos\alpha|$ e $|\sin\alpha|$.`
    },
    {
      titolo: "Passo 2: Applica Pitagora (e osserva che i quadrati tolgono i segni meno)",
      testo: String.raw`Per il teorema di Pitagora vale: $$|\sin\alpha|^2 + |\cos\alpha|^2 = 1^2$$ Siccome elevando al quadrato qualsiasi numero negativo diventa positivo ($|\sin\alpha|^2 = \sin^2\alpha$ e $|\cos\alpha|^2 = \cos^2\alpha$), otteniamo subito: $$\sin^2\alpha + \cos^2\alpha = 1$$ (Funziona anche quando $P$ cade proprio sugli assi: ad esempio a $90^\circ$ hai $1^2 + 0^2 = 1$, a $180^\circ$ hai $0^2 + (-1)^2 = 1$!)`
    },
    {
      titolo: "Passo 3: Perché vale la periodicità",
      testo: String.raw`Aggiungere $360^\circ k$ (o $2\pi k$ radianti, con $k \in \mathbb{Z}$) significa fare esattamente $k$ giri completi in senso antiorario (se $k > 0$) o orario (se $k < 0$). Il punto di arrivo $P$ sulla circonferenza è identico a quello di partenza, quindi ha le stesse coordinate $x = \cos\alpha$ e $y = \sin\alpha$!`
    }
  ],
  esempio: {
    testo: String.raw`Sai che $\cos\alpha = -\frac{3}{5}$ e che l'angolo $\alpha$ si trova nel 2° quadrante ($90^\circ < \alpha < 180^\circ$). Trova $\sin\alpha$ e $\tan\alpha$. Inoltre semplifica $\sin(390^\circ)$.`,
    svolgimento: String.raw`<p><strong>Calcolo di $\sin\alpha$:</strong> dall'identità fondamentale,</p><p>$$\sin\alpha = \pm\sqrt{1 - \left(-\frac{3}{5}\right)^2} = \pm\sqrt{1 - \frac{9}{25}} = \pm\sqrt{\frac{16}{25}} = \pm\frac{4}{5}$$</p><p>Nel 2° quadrante il punto $P$ sta <em>sopra</em> l'asse $x$, quindi il seno è <strong>positivo</strong>: $\sin\alpha = +\frac{4}{5}$. Poi $\tan\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{4/5}{-3/5} = -\frac{4}{3}$.</p><p><strong>Periodicità:</strong> $390^\circ = 30^\circ + 360^\circ \cdot 1$, quindi $\sin(390^\circ) = \sin(30^\circ) = \frac{1}{2}$!</p>`
  },
  attenzione: String.raw`<p>Tre errori da evitare sempre:</p><ul><li>$\sin\alpha + \cos\alpha$ <strong>NON</strong> fa $1$! Solo la somma dei loro <strong>quadrati</strong> fa $1$. (Esempio: $\sin 45^\circ + \cos 45^\circ = \sqrt{2} \approx 1{,}41 \neq 1$.)</li><li>$\sin^2\alpha$ significa $(\sin\alpha)^2$, <strong>NON</strong> $\sin(\alpha^2)$!</li><li>Quando estrai la radice per trovare $\sin\alpha$ o $\cos\alpha$, non prendere automaticamente il segno $+$: controlla sempre in quale quadrante si trova $\alpha$!</li></ul>`
});
