window.FORMULARIO_VOCE({
  id: "polinomio-monico",
  categoria: "algebra",
  sottocategoria: "polinomi-equazioni",
  titolo: "Polinomio monico e costruzione dalle radici",
  sottotitolo: "Quando il coefficiente davanti al termine di grado massimo è 1",
  paroleChiave: ["monico", "polinomio monico", "radici", "coefficiente direttivo", "fattorizzazione"],
  formule: [
    String.raw`P(x) = x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0 \quad (\text{cioè } a_n = 1)`,
    String.raw`P(x) = (x - x_1)(x - x_2)\cdots(x - x_n)`
  ],
  notaFormula: String.raw`La seconda formula costruisce l'unico polinomio monico di grado $n$ che si annulla esattamente nelle radici $x_1, x_2, \dots, x_n$.`,
  partenza: String.raw`<p>Un polinomio scritto in ordine dal grado più alto al più basso si presenta così: $a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0$. Il numero $a_n$ davanti alla potenza più alta si chiama <strong>coefficiente direttivo</strong>. Quando $a_n = 1$, il polinomio si dice <strong>monico</strong> (dal greco "uno, solo").</p>`,
  spiegazione: String.raw`<p>I polinomi monici sono i più comodi da maneggiare perché non ti portano dietro fastidiosi numeri davanti a $x^n$. Ci sono due operazioni chiave da ricordare:</p><ul><li><strong>Rendere monica un'equazione:</strong> se hai $a_n x^n + \dots + a_0 = 0$ con $a_n \neq 0$, puoi dividere tutta l'equazione per $a_n$ senza cambiare le sue soluzioni (perché $0$ diviso $a_n$ fa sempre $0$!).</li><li><strong>Costruire un polinomio conoscendo le radici:</strong> se sai che un'equazione ha come soluzioni $x_1, x_2, \dots, x_n$, allora moltiplicando i fattori $(x - x_1)(x - x_2)\cdots(x - x_n)$ ottieni un polinomio monico che vale esattamente $0$ in ciascuno di quei numeri (grazie alla legge di annullamento del prodotto!).</li></ul>`,
  titoloDimostrazione: "Perché dividere per aₙ funziona e perché i fattori si scrivono (x − xᵢ)",
  dimostrazione: [
    {
      titolo: "Rendere monica un'equazione (idea dagli appunti, p. 21)",
      testo: String.raw`Data l'equazione $a_n x^n + a_{n-1}x^{n-1} + \dots + a_0 = 0$ con $a_n \neq 0$, dividiamo entrambi i membri per $a_n$: $$x^n + \frac{a_{n-1}}{a_n}x^{n-1} + \dots + \frac{a_0}{a_n} = 0$$ Essendo un'equazione equivalente, le soluzioni (radici) non cambiano affatto, ma ora le frazioni mostrano direttamente i rapporti che compaiono nelle formule di Viète!`
    },
    {
      titolo: "Perché la radice xᵢ corrisponde al fattore (x − xᵢ)",
      testo: String.raw`Prova a sostituire $x = x_1$ dentro $P(x) = (x - x_1)(x - x_2)\cdots(x - x_n)$: il primo fattore diventa $(x_1 - x_1) = 0$, e zero moltiplicato per tutto il resto fa $0$! Lo stesso succede per $x_2, \dots, x_n$. Inoltre, moltiplicando tra loro le $n$ lettere $x$, il termine di grado massimo è $1 \cdot x^n$: ecco perché è monico.`
    }
  ],
  esempio: {
    testo: String.raw`1) Rendi monica l'equazione $2x^2 - 10x + 12 = 0$.<br>2) Costruisci il polinomio monico con radici $1$, $-2$ e $3$ (stile appunti, p. 29).`,
    svolgimento: String.raw`<p><strong>1) Divisione per $a_n = 2$:</strong> $$x^2 - 5x + 6 = 0$$ Le soluzioni restano le stesse: $x = 2$ e $x = 3$ (controllo nell'originale: $2(4)-20+12=0$ e $2(9)-30+12=0$).</p><p><strong>2) Costruzione dalle radici:</strong> fai molta attenzione ai segni! La radice $-2$ diventa $\big(x - (-2)\big) = (x+2)$: $$P(x) = (x - 1)(x + 2)(x - 3)$$ Moltiplichiamo i primi due: $(x-1)(x+2) = x^2 + x - 2$. Poi per $(x-3)$: $$P(x) = (x^2 + x - 2)(x - 3) = x^3 - 3x^2 + x^2 - 3x - 2x + 6 = x^3 - 2x^2 - 5x + 6$$ Verifica: $P(1) = 1-2-5+6 = 0$, $P(-2) = -8-8+10+6 = 0$, $P(3) = 27-18-15+6 = 0$. Perfetto!</p>`
  },
  attenzione: String.raw`<p>Fai attenzione a due trappole frequenti:<br>1) Se hai una radice negativa come $-2$, il fattore è $(x + 2)$, <strong>non</strong> $(x - 2)$.<br>2) Dividere per $a_n$ si può fare liberamente in un'<strong>equazione</strong> ($= 0$) per non cambiare le soluzioni; se invece hai una <strong>funzione</strong> o un polinomio generico $P(x)$, dividerlo per $a_n$ ne cambia il valore (ad esempio, per scrivere $P(x)$ a partire dalle sue radici devi moltiplicare per $a_n$: $P(x) = a_n(x-x_1)\cdots(x-x_n)$).</p>`
});
