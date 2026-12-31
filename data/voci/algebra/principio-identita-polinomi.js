window.FORMULARIO_VOCE({
  id: "principio-identita-polinomi",
  categoria: "algebra",
  sottocategoria: "polinomi-equazioni",
  titolo: "Principio di identità dei polinomi",
  sottotitolo: "Due polinomi sono uguali per ogni x solo se coincidono coefficiente per coefficiente",
  paroleChiave: ["identita polinomi", "principio di identita", "coefficienti", "uguaglianza polinomi", "incognite ausiliarie"],
  formula: String.raw`a_n x^n + \dots + a_1 x + a_0 = b_n x^n + \dots + b_1 x + b_0 \ \forall x \iff a_k = b_k \ \text{per ogni } k`,
  notaFormula: String.raw`Il simbolo $\forall x$ significa "per ogni valore di $x$". In particolare, un polinomio vale $0$ per ogni $x$ se e solo se <strong>tutti</strong> i suoi coefficienti sono $0$.`,
  partenza: String.raw`<p>Attento alla differenza tra un'<strong>equazione</strong> (come $2x = 6$, che è vera solo per $x = 3$) e un'<strong>identità</strong> (come $(x+1)^2 = x^2 + 2x + 1$, che è vera per qualunque numero metti al posto di $x$). Il principio di identità dei polinomi ci dice quando due polinomi sono "lo stesso polinomio travestito in due modi diversi".</p>`,
  spiegazione: String.raw`<p>Se due polinomi devono dare lo stesso risultato per tutti i numeri $x$, allora i numeri davanti alle stesse potenze di $x$ devono essere <strong>identici</strong>: il coefficiente di $x^3$ uguale a quello di $x^3$, il coefficiente di $x^2$ uguale a quello di $x^2$, quello di $x$ uguale a quello di $x$, e il termine noto uguale al termine noto.</p><p>È un trucco potentissimo: ti permette di trasformare una sola uguaglianza con delle lettere sconosciute (come $a, b, c$ o $A, B$) in un comodo sistemino di equazioni semplicissime.</p>`,
  titoloDimostrazione: "Perché i coefficienti devono coincidere uno per uno",
  dimostrazione: [
    {
      titolo: "Passo 1: spostiamo tutto a sinistra",
      testo: String.raw`Sottraendo il secondo polinomio dal primo otteniamo $D(x) = (a_n-b_n)x^n + \dots + (a_1-b_1)x + (a_0-b_0) = 0$ per tutti i valori di $x$. Dobbiamo capire perché ogni coefficiente $c_k = a_k - b_k$ deve essere zero.`
    },
    {
      titolo: "Passo 2: usiamo x = 0 per il termine noto",
      testo: String.raw`Sostituiamo $x = 0$: tutte le potenze di $x$ svaniscono e rimane $D(0) = c_0 = 0$. Quindi $a_0 = b_0$!`
    },
    {
      titolo: "Passo 3: un polinomio non nullo ha un numero finito di radici",
      testo: String.raw`Un polinomio non nullo di grado $n$ può annullarsi al massimo in $n$ valori distinti di $x$ (se $D(x)=x\cdot Q(x)=0$ per ogni $x \neq 0$, allora anche $Q(x)=0$ per infiniti $x$, e possiamo ripetere il ragionamento). Poiché $D(x)$ si annulla per <em>infiniti</em> valori di $x$, l'unica possibilità è che tutti i coefficienti $c_k$ siano $0$, cioè $a_k = b_k$ per ogni $k$.`
    }
  ],
  esempio: {
    testo: String.raw`1) Trova $a, b, c$ affinché $ax^2 + (b-1)x + c = 3x^2 + 4x - 5$ per ogni $x$ (stile appunti, p. 23).<br>2) Trova $A$ e $B$ tali che $\frac{5x+1}{(x-1)(x+2)} = \frac{A}{x-1} + \frac{B}{x+2}$ (stile appunti, p. 27).`,
    svolgimento: String.raw`<p><strong>1) Confronto diretto dei coefficienti:</strong></p><ul><li>Termine in $x^2$: $a = 3$</li><li>Termine in $x$: $b - 1 = 4 \implies b = 5$</li><li>Termine noto: $c = -5$</li></ul><p><strong>2) Frazioni parziali:</strong> facciamo il denominatore comune a destra e confrontiamo i numeratori: $$5x + 1 = A(x+2) + B(x-1) = (A+B)x + (2A - B)$$ Uguagliamo i coefficienti di $x$ e i termini noti: $$\begin{cases} A + B = 5 \\ 2A - B = 1 \end{cases}$$ Sommando le due equazioni otteniamo $3A = 6 \implies A = 2$, e poi $B = 5 - 2 = 3$. Verifica: $\frac{2}{x-1} + \frac{3}{x+2} = \frac{2x+4+3x-3}{(x-1)(x+2)} = \frac{5x+1}{(x-1)(x+2)}$. Esatto!</p>`
  },
  attenzione: String.raw`<p>Il principio vale quando l'uguaglianza è vera <strong>per ogni $x$</strong> (o almeno per più di $n$ valori distinti, dove $n$ è il grado massimo). Se invece l'uguaglianza vale solo per <em>un</em> numero specifico, non puoi uguagliare i coefficienti! E nei polinomi come $x^4 + ax^2 + 1 = (x^2+px+1)(x^2-px+1)$, ricorda di scrivere esplicitamente $0$ davanti ai termini mancanti (come $0x^3$ e $0x$) per non saltare nessun confronto.</p>`
});
