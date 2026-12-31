window.FORMULARIO_VOCE({
  id: "somma-coefficienti-polinomio",
  categoria: "algebra",
  sottocategoria: "polinomi-equazioni",
  titolo: "Somma dei coefficienti di un polinomio",
  sottotitolo: "Trovare somme, termini pari/dispari e termine noto usando P(1), P(−1) e P(0)",
  paroleChiave: ["somma coefficienti", "P(1)", "P(-1)", "P(0)", "termine noto", "potenze pari", "potenze dispari"],
  formule: [
    String.raw`\text{Somma di tutti i coefficienti} = P(1)`,
    String.raw`\text{Termine noto } a_0 = P(0)`,
    String.raw`\text{Pari} = \frac{P(1) + P(-1)}{2}, \qquad \text{Dispari} = \frac{P(1) - P(-1)}{2}`
  ],
  notaFormula: String.raw`Valgono per qualsiasi polinomio $P(x) = a_n x^n + \dots + a_1 x + a_0$, anche se è scritto in forma non sviluppata come $(2x - 1)^4$!`,
  partenza: String.raw`<p>Immagina che un esercizio ti chieda: "Se sviluppassi $(2x - 1)^{10}$, quanto farebbe la somma di tutti i coefficienti?". Fare il conto per esteso sarebbe un incubo! Ma grazie a un trucchetto semplicissimo puoi rispondere in due secondi senza espandere nemmeno una parentesi.</p>`,
  spiegazione: String.raw`<p>Quando devi sapere qualcosa sui numeri davanti alle $x$, basta scegliere un valore furbo da mettere al posto di $x$:</p><ul><li><strong>Metti $x = 1$:</strong> ogni potenza di $1$ fa ancora $1$ ($1^n = 1$), quindi tutte le $x$ "spariscono" lasciando esattamente la somma di tutti i coefficienti.</li><li><strong>Metti $x = 0$:</strong> ogni termine che contiene la $x$ diventa zero, e resta solo il termine noto $a_0$ (quello senza $x$).</li><li><strong>Metti $x = -1$:</strong> le potenze <em>pari</em> restano $+1$, mentre le potenze <em>dispari</em> diventano $-1$. Così ottieni la somma a segni alterni, e combinandola con $P(1)$ riesci a separare i coefficienti delle potenze pari da quelli delle potenze dispari!</li></ul>`,
  titoloDimostrazione: "Perché funzionano le formule con P(1), P(−1) e P(0)",
  dimostrazione: [
    {
      titolo: "Passo 1: calcoliamo P(1) e P(0)",
      testo: String.raw`Scriviamo $P(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \dots + a_n x^n$.<ul><li>Con $x = 1$: $P(1) = a_0 + a_1 + a_2 + a_3 + \dots + a_n$ (somma totale).</li><li>Con $x = 0$: $P(0) = a_0 + 0 + 0 + \dots + 0 = a_0$ (solo termine noto).</li></ul>`
    },
    {
      titolo: "Passo 2: calcoliamo P(−1)",
      testo: String.raw`Con $x = -1$, ricordando che $(-1)^{\text{pari}} = +1$ e $(-1)^{\text{dispari}} = -1$: $$P(-1) = a_0 - a_1 + a_2 - a_3 + \dots + (-1)^n a_n$$`
    },
    {
      titolo: "Passo 3: sommiamo e sottraiamo P(1) e P(−1)",
      testo: String.raw`Se chiamiamo $S_{\text{pari}}$ la somma dei coefficienti di grado pari ($a_0 + a_2 + a_4 + \dots$) e $S_{\text{disp}}$ la somma di quelli di grado dispari ($a_1 + a_3 + a_5 + \dots$), allora abbiamo $P(1) = S_{\text{pari}} + S_{\text{disp}}$ e $P(-1) = S_{\text{pari}} - S_{\text{disp}}$.<ul><li>Sommando: $P(1) + P(-1) = 2 S_{\text{pari}} \implies S_{\text{pari}} = \frac{P(1)+P(-1)}{2}$.</li><li>Sottraendo: $P(1) - P(-1) = 2 S_{\text{disp}} \implies S_{\text{disp}} = \frac{P(1)-P(-1)}{2}$.</li></ul>`
    }
  ],
  esempio: {
    testo: String.raw`Per il polinomio $P(x) = (2x - 1)^4$, trova senza espanderlo: la somma dei coefficienti, il termine noto, la somma dei coefficienti di grado pari e quella di grado dispari (stile appunti, p. 26).`,
    svolgimento: String.raw`<p>Calcoliamo i tre valori chiave:</p><ul><li>$P(1) = (2\cdot 1 - 1)^4 = 1^4 = 1$ (somma totale dei coefficienti)</li><li>$P(0) = (2\cdot 0 - 1)^4 = (-1)^4 = 1$ (termine noto)</li><li>$P(-1) = (2\cdot(-1) - 1)^4 = (-3)^4 = 81$</li></ul><p>Ora separiamo pari e dispari:</p><ul><li>Coefficienti di grado <strong>pari</strong>: $\frac{1 + 81}{2} = \frac{82}{2} = 41$</li><li>Coefficienti di grado <strong>dispari</strong>: $\frac{1 - 81}{2} = \frac{-80}{2} = -40$</li></ul><p>Verifica espandendo $(2x-1)^4 = 16x^4 - 32x^3 + 24x^2 - 8x + 1$: pari $16+24+1 = 41$; dispari $-32-8 = -40$; totale $41-40 = 1$. Tutto torna!</p>`
  },
  attenzione: String.raw`<p>Il termine noto $a_0$ (cioè quello di grado $0$, come $x^0$) è considerato di grado <strong>pari</strong>! Quindi rientra sempre in $\frac{P(1)+P(-1)}{2}$. Se un esercizio ti chiede la somma dei soli coefficienti con esponente pari <em>maggiore di zero</em> ($a_2 + a_4 + \dots$), ti basta sottrarre $a_0 = P(0)$ alla fine.</p>`
});
