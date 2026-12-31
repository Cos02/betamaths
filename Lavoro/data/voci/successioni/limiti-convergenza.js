window.FORMULARIO_VOCE({
  id: "limiti-convergenza",
  categoria: "successioni",
  sottocategoria: "logica-limiti",
  titolo: "Limiti e convergenza di una successione",
  sottotitolo: "Cosa significa intuitivamente che 1/i tende a 0 quando i va all'infinito",
  paroleChiave: ["limite", "convergenza", "divergenza", "infinito", "1/i", "successione oscillante", "asintotico"],
  formule: [
    String.raw`\lim_{i \to \infty} \frac{1}{i} = 0`,
    String.raw`\lim_{n \to \infty} \left(\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \dots + \frac{1}{2^n}\right) = 1`
  ],
  notaFormula: String.raw`Il simbolo $\lim_{i \to \infty} a_i = L$ si legge: "il limite di $a_i$, per $i$ che tende a infinito, è uguale a $L$".`,
  partenza: String.raw`<p>Immagina di avere una torta e di dividerla in $i$ fette uguali: se la dividi in $2$ fette ciascuna è $\frac{1}{2}$; se la dividi in $10$ fette ciascuna è $0{,}1$; in $1000$ fette è $0{,}001$; in un milione di fette è una briciola invisibile $0{,}000001$. La fetta non diventa mai esattamente "zero", però <strong>più aumenti $i$, più ti avvicini a $0$ quanto vuoi tu!</strong> In matematica questo si scrive $\lim_{i \to \infty} \frac{1}{i} = 0$ (appunti, p. 28).</p>`,
  spiegazione: String.raw`<p>Quando osservi il comportamento a lungo andare di una successione $a_i$ (cioè cosa fa quando $i$ diventa gigantesco), ci sono tre possibili destini:</p><ul><li><strong>Converge (tende a un numero finito $L$):</strong> come $\frac{1}{i} \to 0$, oppure $\frac{n}{n+1} \to 1$ ($0{,}5,\ 0{,}67,\ 0{,}75,\ \dots,\ 0{,}99,\ \dots$). Qualunque margine minuscolo tu fissi attorno a $L$ (un centesimo, un milionesimo, ecc.), da un certo indice in poi <em>tutti</em> i termini restano intrappolati dentro quel margine!</li><li><strong>Diverge (tende a $+\infty$ oppure $-\infty$):</strong> i numeri crescono senza freno superando qualunque soglia (es. $a_i = i$, $a_i = 2^i$), oppure diventano negativi sempre più grandi in valore assoluto (es. $a_i = -i^2 \to -\infty$).</li><li><strong>Indeterminata / oscillante:</strong> non si ferma né vicino a un numero né va a infinito, ma continua a rimbalzare, come $a_i = (-1)^i$, che fa $-1,\ 1,\ -1,\ 1,\ \dots$ per sempre!</li></ul>`,
  titoloDimostrazione: "La sfida del margine: perché 1/i converge davvero a 0",
  dimostrazione: [
    {
      titolo: "Fissa un margine piccolissimo qualsiasi ε > 0",
      testo: String.raw`Chiunque può sfidarti scegliendo una distanza piccolissima da $0$ (per esempio $\varepsilon = 0{,}001$, oppure un miliardesimo). Tu devi trovare un indice $N$ tale che per <em>tutti</em> gli $i > N$ si abbia $\frac{1}{i} < \varepsilon$.`
    },
    {
      titolo: "Vinci sempre la sfida scegliendo i > 1/ε",
      testo: String.raw`Ribaltando la disuguaglianza $\frac{1}{i} < \varepsilon$ otteniamo $i > \frac{1}{\varepsilon}$! Per esempio, se ti sfidano con $\varepsilon = 0{,}001$, basta prendere $i > 1000$: da $a_{1001} = \frac{1}{1001}$ in poi, tutti i termini sono più vicini a $0$ di $0{,}001$! Siccome funziona per <em>qualunque</em> $\varepsilon > 0$, il limite è rigorosamente $0$.`
    }
  ],
  esempio: {
    testo: String.raw`Spiega perché la somma infinita $\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} + \dots$ ha come limite $1$.`,
    svolgimento: String.raw`<p>È una progressione geometrica con primo termine $a_1 = \frac{1}{2}$ e ragione $q = \frac{1}{2}$. Calcoliamo la somma dei primi $n$ termini con la formula: $$S_n = \frac{1}{2} \cdot \frac{1 - \left(\frac{1}{2}\right)^n}{1 - \frac{1}{2}} = \frac{1}{2} \cdot \frac{1 - \frac{1}{2^n}}{\frac{1}{2}} = 1 - \frac{1}{2^n}$$ Quando $n \to \infty$, il denominatore $2^n$ diventa astronomico e la frazione $\frac{1}{2^n}$ tende a $0$! Quindi: $$\lim_{n \to \infty} S_n = 1 - 0 = 1$$ (Immagina di colorare prima metà foglio, poi metà di ciò che resta, poi metà ancora: ti avvicini sempre di più a colorare l'intero foglio!)</p>`
  },
  attenzione: String.raw`<p>Ricorda che "$\lim_{i\to\infty} \frac{1}{i} = 0$" <strong>non</strong> significa che esiste un numero gigantesco $i$ tale che $\frac{1}{i} = 0$ (una frazione con $1$ sopra non fa mai zero!), e l'infinito $\infty$ <strong>non è un numero</strong> con cui puoi fare divisioni normali tipo $\frac{\infty}{\infty} = 1$. È una descrizione del comportamento quando $i$ diventa sempre più grande senza mai fermarsi.</p>`
});
