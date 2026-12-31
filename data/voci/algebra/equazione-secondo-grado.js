window.FORMULARIO_VOCE({
  id: "equazione-secondo-grado",
  categoria: "algebra",
  sottocategoria: "polinomi-equazioni",
  titolo: "Equazione di secondo grado",
  sottotitolo: "Formula risolutiva, discriminante Δ e derivazione completa",
  paroleChiave: ["equazione secondo grado", "quadratica", "delta", "discriminante", "formula risolutiva"],
  formule: [
    String.raw`ax^2 + bx + c = 0 \quad (a \neq 0)`,
    String.raw`\Delta = b^2 - 4ac, \qquad x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}`
  ],
  notaFormula: String.raw`<strong>I 3 casi del discriminante $\Delta$:</strong><br>• $\Delta > 0$: <strong>2 soluzioni reali distinte</strong>.<br>• $\Delta = 0$: <strong>1 soluzione reale doppia</strong>, cioè $x = -\frac{b}{2a}$.<br>• $\Delta < 0$: <strong>nessuna soluzione reale</strong> (2 soluzioni complesse coniugate).`,
  partenza: String.raw`<p>In un'equazione di primo grado come $2x - 6 = 0$ basta isolare la $x$ e trovi una soluzione sola. Quando compare anche $x^2$, come in $ax^2 + bx + c = 0$, la $x$ si trova in due posti diversi con potenze diverse: serve la famosa <strong>formula risolutiva</strong> per estrarla.</p>`,
  spiegazione: String.raw`<p>Prima di applicare la formula, scrivi sempre l'equazione in <strong>forma normale</strong> (cioè con tutti i termini a sinistra e $= 0$ a destra) e identifica con cura i segni dei tre numeri $a$ (davanti a $x^2$), $b$ (davanti a $x$) e $c$ (numero da solo).</p><p>Poi calcola il <strong>discriminante</strong> $\Delta = b^2 - 4ac$ (la lettera greca Delta maiuscola): si chiama così perché "discrimina", cioè distingue subito quante soluzioni reali esistono. Solo se $\Delta \ge 0$ puoi fare la radice quadrata nei numeri reali; il segno $\pm$ indica che otterrai una soluzione usando il $+$ e una usando il $-$.</p>`,
  titoloDimostrazione: "Come si ricava la formula completando il quadrato",
  dimostrazione: [
    {
      titolo: "Passo 1: dividiamo per a e spostiamo il termine noto",
      testo: String.raw`Partiamo da $ax^2 + bx + c = 0$ (con $a \neq 0$). Dividiamo tutto per $a$ e portiamo $\frac{c}{a}$ a destra: $$x^2 + \frac{b}{a}x = -\frac{c}{a}$$`
    },
    {
      titolo: "Passo 2: completiamo il quadrato a sinistra",
      testo: String.raw`La metà del coefficiente $\frac{b}{a}$ è $\frac{b}{2a}$, il cui quadrato è $\frac{b^2}{4a^2}$. Aggiungiamo questa stessa quantità a entrambi i membri: $$x^2 + \frac{b}{a}x + \frac{b^2}{4a^2} = \frac{b^2}{4a^2} - \frac{c}{a}$$`
    },
    {
      titolo: "Passo 3: riconosciamo il quadrato e facciamo il denominatore comune",
      testo: String.raw`Il lato sinistro è un quadrato di binomio perfetto; a destra portiamo tutto su $4a^2$: $$\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}$$`
    },
    {
      titolo: "Passo 4: estraiamo la radice quadrata e isoliamo x",
      testo: String.raw`Facendo la radice di entrambi i lati compaiono $+$ e $-$ (che assorbono anche l'eventuale segno di $a$ in $\sqrt{4a^2} = 2|a|$): $$x + \frac{b}{2a} = \pm\frac{\sqrt{b^2 - 4ac}}{2a}$$ Spostando $\frac{b}{2a}$ a destra e unendo le frazioni otteniamo la formula finale: $$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$`
    }
  ],
  esempio: {
    testo: String.raw`Risolvi l'equazione $2x^2 - 5x - 3 = 0$.`,
    svolgimento: String.raw`<p>Identifichiamo i coefficienti con i loro segni: $a = 2$, $b = -5$, $c = -3$.</p><p><strong>1) Calcoliamo $\Delta$:</strong> $$\Delta = (-5)^2 - 4(2)(-3) = 25 + 24 = 49$$ Poiché $\Delta = 49 > 0$, ci sono due soluzioni reali distinte (e $\sqrt{49} = 7$ è esatto!).</p><p><strong>2) Applichiamo la formula:</strong> $$x_{1,2} = \frac{-(-5) \pm \sqrt{49}}{2 \cdot 2} = \frac{5 \pm 7}{4}$$ Da cui ricaviamo: $$x_1 = \frac{5 + 7}{4} = \frac{12}{4} = 3, \qquad x_2 = \frac{5 - 7}{4} = \frac{-2}{4} = -\frac{1}{2}$$ Controllo: $2(3)^2 - 5(3) - 3 = 18 - 15 - 3 = 0$, e $2\left(-\frac{1}{2}\right)^2 - 5\left(-\frac{1}{2}\right) - 3 = \frac{1}{2} + \frac{5}{2} - 3 = 0$. Esatto!</p>`
  },
  attenzione: String.raw`<p>Tre errori da evitare come la peste:<br>1) <strong>Il segno di $b$:</strong> nella formula c'è $-b$, quindi se $b = -5$, $-b$ diventa $+5$!<br>2) <strong>Parentesi in $b^2$:</strong> $(-5)^2 = +25$, mai $-25$.<br>3) <strong>Linea di frazione:</strong> il denominatore $2a$ divide <em>tutto</em> il numeratore $-b \pm \sqrt{\Delta}$, non solo la radice. (Trucco bonus: se $b$ è pari e lo scrivi $b = 2k$, esiste la formula ridotta $x = \frac{-k \pm \sqrt{k^2 - ac}}{a}$, molto più veloce!)</p>`
});
