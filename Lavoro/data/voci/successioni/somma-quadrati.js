window.FORMULARIO_VOCE({
  id: "somma-quadrati",
  categoria: "successioni",
  sottocategoria: "somme-notevoli",
  titolo: "Somma dei primi n quadrati",
  sottotitolo: "Formula chiusa per 1² + 2² + 3² + ... + n²",
  paroleChiave: ["somma quadrati", "quadrati perfetti", "1^2+2^2+...+n^2", "n(n+1)(2n+1)/6", "telescopica"],
  formula: String.raw`1^2 + 2^2 + 3^2 + \dots + n^2 = \sum_{k=1}^{n} k^2 = \frac{n(n + 1)(2n + 1)}{6}`,
  notaFormula: String.raw`Trucco per ricordarla: prendi la somma dei naturali $\frac{n(n+1)}{2}$ e moltiplicala per $\frac{2n+1}{3}$! (Nota che $2n+1$ è la somma dei primi due fattori $n + (n+1)$.)`,
  partenza: String.raw`<p>Se sai sommare $1 + 2 + \dots + n$ in un secondo, prima o poi ti capiterà di dover sommare i loro quadrati: $1^2 + 2^2 + 3^2 + \dots + n^2$ (per esempio contando quanti quadrati di tutte le misure si nascondono in una scacchiera $8 \times 8$!). Questa formula ti dà subito il risultato senza fare decine di quadrati a mano.</p>`,
  spiegazione: String.raw`<p>Basta inserire il numero finale $n$ nei tre fattori sopra ($n$, $n+1$ e $2n+1$) e dividere per $6$. Il risultato è <strong>sempre</strong> un numero intero, perché tra $n$, $n+1$ e $2n+1$ c'è sempre un multiplo di $2$ e un multiplo di $3$!</p><p>Esempio lampo sulla scacchiera $8 \times 8$: il numero totale di quadrati (da $1 \times 1$ fino a $8 \times 8$) è $1^2 + 2^2 + \dots + 8^2 = \frac{8 \cdot 9 \cdot 17}{6} = 12 \cdot 17 = 204$!</p>`,
  titoloDimostrazione: "Dimostrazione telescopica partendo dai cubi (k+1)³ − k³",
  dimostrazione: [
    {
      titolo: "Passo 1: espandiamo la differenza tra due cubi consecutivi",
      testo: String.raw`Usando il cubo di binomio $(k+1)^3 = k^3 + 3k^2 + 3k + 1$: $$(k + 1)^3 - k^3 = 3k^2 + 3k + 1$$`
    },
    {
      titolo: "Passo 2: sommiamo da k = 1 fino a k = n",
      testo: String.raw`A sinistra tutto si cancella a telescopio tranne $(n+1)^3$ e $-1^3$: $$(n+1)^3 - 1 = 3\sum_{k=1}^{n} k^2 + 3\sum_{k=1}^{n} k + \sum_{k=1}^{n} 1$$ Chiamando $S_2$ la somma dei quadrati che cerchiamo e sostituendo $\sum k = \frac{n(n+1)}{2}$ e $\sum 1 = n$: $$n^3 + 3n^2 + 3n = 3S_2 + \frac{3n(n+1)}{2} + n$$`
    },
    {
      titolo: "Passo 3: isoliamo 3S₂ e semplifichiamo",
      testo: String.raw`$$3S_2 = n^3 + 3n^2 + 2n - \frac{3n^2 + 3n}{2} = \frac{2n^3 + 6n^2 + 4n - 3n^2 - 3n}{2}$$ $$= \frac{2n^3 + 3n^2 + n}{2} = \frac{n(2n^2 + 3n + 1)}{2} = \frac{n(n+1)(2n+1)}{2}$$`
    },
    {
      titolo: "Passo 4: dividiamo per 3",
      testo: String.raw`$$S_2 = \frac{n(n+1)(2n+1)}{6}$$`
    }
  ],
  esempio: {
    testo: String.raw`Calcola $1^2 + 2^2 + 3^2 + 4^2 + 5^2$ e la somma dei primi $10$ quadrati.`,
    svolgimento: String.raw`<p><strong>Per $n = 5$:</strong> $$\frac{5 \cdot 6 \cdot (2\cdot 5 + 1)}{6} = \frac{5 \cdot 6 \cdot 11}{6} = 55$$ Verifica a mano: $1 + 4 + 9 + 16 + 25 = 55$.</p><p><strong>Per $n = 10$:</strong> $$\frac{10 \cdot 11 \cdot 21}{6} = \frac{2310}{6} = 385$$ (Trucco di calcolo: semplifica prima il $6$ con il $10$ e il $21$, ottenendo $5 \cdot 11 \cdot 7 = 385$!)</p>`
  },
  attenzione: String.raw`<p>Un errore molto comune è scrivere $(2n + 2)$ oppure $(n + 2)$ al posto di $(2n + 1)$ nell'ultimo fattore! Controlla sempre la tua memoria su $n = 2$: deve fare $1^2 + 2^2 = 5$, e infatti $\frac{2 \cdot 3 \cdot 5}{6} = 5$. E ricorda che per sommare solo i quadrati pari o solo i dispari esistono formule dedicate.</p>`
});
