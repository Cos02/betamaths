window.FORMULARIO_VOCE({
  id: "composizione-funzioni",
  categoria: "algebra",
  sottocategoria: "funzioni-complessi",
  titolo: "Composizione di funzioni",
  sottotitolo: "Applicare una funzione dentro l'altra: f(g(x)) ≠ g(f(x))",
  paroleChiave: ["composizione", "f(g(x))", "g(f(x))", "f(f(x))", "funzioni composte", "non commutativa"],
  formula: String.raw`(f \circ g)(x) = f\big(g(x)\big) \qquad (\text{in generale } f(g(x)) \neq g(f(x)))`,
  notaFormula: String.raw`Si legge da <strong>dentro verso fuori</strong> (cioè da destra verso sinistra): prima applichi $g$ a $x$, poi prendi il risultato e lo infili dentro $f$.`,
  partenza: String.raw`<p>Se una funzione è una macchina, la <strong>composizione</strong> significa mettere due macchine in fila sul nastro trasportatore: ciò che esce dalla prima macchina entra direttamente nella seconda! Nella vita reale l'ordine conta eccome: prima metti i calzini e poi le scarpe, mica il contrario! In matematica succede esattamente lo stesso.</p>`,
  spiegazione: String.raw`<p>Per scrivere la formula di $f(g(x))$ non serve nessuna magia:</p><ol><li>Prendi la ricetta della funzione <strong>esterna</strong> $f(x)$.</li><li>Ovunque compare la lettera $x$ in $f$, svuota il posto e apri una bella parentesi $(\ )$.</li><li>Infila dentro ogni parentesi l'intera espressione di $g(x)$, poi semplifica con attenzione.</li></ol><p>Puoi anche comporre una funzione con se stessa, scrivendo $f(f(x))$: semplicemente infili la formula di $f$ dentro se stessa!</p>`,
  titoloDimostrazione: "Verifica che l'ordine cambia il risultato",
  dimostrazione: [
    {
      titolo: "Un test lampo con un numero vero",
      testo: String.raw`Prendi $f(x) = x^2$ ("eleva al quadrato") e $g(x) = x + 1$ ("aggiungi 1"). Prova con $x = 3$:<ul><li>$f(g(3))$: prima $+1$ (esce $4$), poi al quadrato $\to 4^2 = 16$.</li><li>$g(f(3))$: prima al quadrato (esce $9$), poi $+1 \to 9 + 1 = 10$.</li></ul>$16 \neq 10$! Quindi la composizione <strong>non è commutativa</strong>.`
    },
    {
      titolo: "Verifica algebrica degli esempi del quaderno (p. 18)",
      testo: String.raw`Con $f(x) = 2x^2 + 3$ e $g(x) = 3x - 7x^2$ puoi notare subito anche la differenza nei coefficienti di grado massimo: in $f(g(x))$ comparirà $2(-7x^2)^2 = +98x^4$, mentre in $g(f(x))$ comparirà $-7(2x^2)^2 = -28x^4$!`
    }
  ],
  esempio: {
    testo: String.raw`1) Date $f(x) = 2x^2 + 3$ e $g(x) = 3x - 7x^2$, calcola $f(g(x))$ e $g(f(x))$.<br>2) Data $f(x) = x^2 + 1$, calcola $f(f(x))$ (esempi dagli appunti, p. 18).`,
    svolgimento: String.raw`<p><strong>1a) Calcolo di $f(g(x))$:</strong> mettiamo $g(x)$ al posto di $x$ dentro $f(\text{ }) = 2(\text{ })^2 + 3$: $$f(g(x)) = 2(3x - 7x^2)^2 + 3 = 2(9x^2 - 42x^3 + 49x^4) + 3 = 98x^4 - 84x^3 + 18x^2 + 3$$ Controllo con $x = 1$: $g(1) = -4$, $f(-4) = 2(16)+3 = 35$; formula: $98 - 84 + 18 + 3 = 35$!</p><p><strong>1b) Calcolo di $g(f(x))$:</strong> mettiamo $f(x)$ dentro $g(\text{ }) = 3(\text{ }) - 7(\text{ })^2$: $$g(f(x)) = 3(2x^2 + 3) - 7(2x^2 + 3)^2 = (6x^2 + 9) - 7(4x^4 + 12x^2 + 9)$$ $$= 6x^2 + 9 - 28x^4 - 84x^2 - 63 = -28x^4 - 78x^2 - 54$$ Controllo con $x = 1$: $f(1) = 5$, $g(5) = 15 - 175 = -160$; formula: $-28 - 78 - 54 = -160$!</p><p><strong>2) Auto-composizione di $f(x) = x^2 + 1$:</strong> $$f(f(x)) = (x^2 + 1)^2 + 1 = (x^4 + 2x^2 + 1) + 1 = x^4 + 2x^2 + 2$$ Controllo con $x = 2$: $f(2) = 5$, $f(5) = 26$; formula: $16 + 8 + 2 = 26$!</p>`
  },
  attenzione: String.raw`<p>Non confondere mai $f(g(x))$ con il <em>prodotto</em> $f(x) \cdot g(x)$! Nella composizione non moltiplichi le due funzioni: ne infili una <em>dentro</em> l'altra. Un ottimo modo per essere sicuro al 100% di non aver sbagliato i calcoli è fare un controllo lampo scegliendo $x = 1$ o $x = 2$ e confrontando il calcolo in due tappe con la tua formula finale.</p>`
});
