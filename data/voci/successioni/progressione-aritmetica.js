window.FORMULARIO_VOCE({
  id: "progressione-aritmetica",
  categoria: "successioni",
  sottocategoria: "progressioni",
  titolo: "Progressione aritmetica",
  sottotitolo: "Termine n-esimo e somma dei primi n termini con il passo costante d",
  paroleChiave: ["progressione aritmetica", "ragione", "termine n-esimo", "somma", "gauss", "passo costante"],
  formule: [
    String.raw`a_n = a_1 + (n - 1)d`,
    String.raw`S_n = \frac{n(a_1 + a_n)}{2} = na_1 + \frac{n(n - 1)d}{2}`
  ],
  notaFormula: String.raw`$a_1$ è il primo termine, $d$ è la <strong>ragione</strong> (quanto aggiungi ogni volta per passare al numero dopo) e $n$ è il numero di termini.`,
  partenza: String.raw`<p>Guarda questa sequenza di numeri: $3,\ 7,\ 11,\ 15,\ 19,\ \dots$. Per passare da un numero al successivo sommi sempre lo stesso numero ($+4$). Si chiama <strong>progressione aritmetica</strong>: è come salire una scala in cui tutti i gradini hanno esattamente la stessa altezza $d$ (che può essere positiva, negativa se si scende, o anche zero).</p>`,
  spiegazione: String.raw`<ul><li><strong>Perché c'è $(n - 1)$ e non $n$?</strong> Per arrivare al 1° gradino fai $0$ salti ($a_1 + 0d$); per il 2° gradino fai $1$ salto ($a_1 + 1d$); per il 10° gradino fai $9$ salti ($a_1 + 9d$). Quindi al termine $n$-esimo i salti sono sempre $n - 1$.</li><li><strong>Come si ricorda la somma $S_n$?</strong> È semplicemente: <em>(numero di termini) $\times$ (media tra il primo e l'ultimo)</em>! La prima forma è super comoda quando conosci già $a_1$ e $a_n$; la seconda nasce sostituendo $a_n = a_1 + (n-1)d$ ed è perfetta quando conosci solo $a_1$, $d$ e $n$.</li></ul>`,
  titoloDimostrazione: "Dimostrazione della somma col metodo delle coppie di Gauss",
  dimostrazione: [
    {
      titolo: "Passo 1: scriviamo la somma dritta e al contrario",
      testo: String.raw`Scriviamo $S_n$ dal primo all'ultimo termine, e subito sotto la stessa somma scritta al contrario, dall'ultimo al primo: $$S_n = a_1 + (a_1+d) + (a_1+2d) + \dots + a_n$$ $$S_n = a_n + (a_n-d) + (a_n-2d) + \dots + a_1$$`
    },
    {
      titolo: "Passo 2: sommiamo in colonna",
      testo: String.raw`Guarda ogni colonna verticale! Il primo paio dà $a_1 + a_n$. Il secondo dà $(a_1+d)+(a_n-d) = a_1 + a_n$ (i $+d$ e $-d$ si cancellano!). Succede in <em>tutte</em> le $n$ colonne! Quindi: $$2S_n = n(a_1 + a_n)$$`
    },
    {
      titolo: "Passo 3: dividiamo per 2",
      testo: String.raw`$$S_n = \frac{n(a_1 + a_n)}{2}$$ Sostituendo $a_n = a_1 + (n-1)d$ si ottiene anche la seconda forma: $$S_n = \frac{n\big(2a_1 + (n-1)d\big)}{2} = na_1 + \frac{n(n-1)d}{2}$$`
    }
  ],
  esempio: {
    testo: String.raw`Nella progressione $3,\ 7,\ 11,\ 15,\ \dots$, trova il 10° termine e la somma dei primi 10 termini.`,
    svolgimento: String.raw`<p>Il primo termine è $a_1 = 3$ e la ragione è $d = 7 - 3 = 4$, con $n = 10$.</p><p><strong>1) Decimo termine:</strong> $$a_{10} = 3 + (10 - 1)\cdot 4 = 3 + 36 = 39$$</p><p><strong>2) Somma dei primi 10 termini:</strong> $$S_{10} = \frac{10(3 + 39)}{2} = 5 \cdot 42 = 210$$ Controllo con la seconda formula: $10 \cdot 3 + \frac{10 \cdot 9 \cdot 4}{2} = 30 + 180 = 210$. Controllo accoppiando tutti i termini: $(3+39) + (7+35) + (11+31) + (15+27) + (19+23) = 5 \cdot 42 = 210$. Tutto esatto!</p>`
  },
  attenzione: String.raw`<p>L'errore più frequente è scrivere $a_n = a_1 + nd$ invece di $a_1 + (n-1)d$, oppure sbagliare a contare <em>quanti</em> termini ci sono tra un numero e l'altro! Regola veloce per contare i termini in un elenco con passo $d$: $$n = \frac{a_{\text{ultimo}} - a_{\text{primo}}}{d} + 1$$ Quel "$+1$" finale salva sempre la vita (ad esempio da $3$ a $39$ con passo $4$: $\frac{39-3}{4} + 1 = 9 + 1 = 10$ termini!).</p>`
});
