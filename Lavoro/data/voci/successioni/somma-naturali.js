window.FORMULARIO_VOCE({
  id: "somma-naturali",
  categoria: "successioni",
  sottocategoria: "somme-notevoli",
  titolo: "Somma dei primi n numeri naturali",
  sottotitolo: "Formula rapida di Gauss per 1 + 2 + 3 + ... + n",
  paroleChiave: ["gauss", "somma naturali", "triangolari", "1+2+...+n", "somma consecutivi"],
  formula: String.raw`1 + 2 + 3 + \dots + n = \sum_{k=1}^{n} k = \frac{n(n + 1)}{2}`,
  notaFormula: String.raw`I risultati ($1,\ 3,\ 6,\ 10,\ 15,\ 21,\ \dots$) si chiamano <strong>numeri triangolari</strong> perché puoi disporre tanti pallini a forma di triangolo.`,
  partenza: String.raw`<p>Si racconta che quando il matematico Carl Friedrich Gauss era alle elementari, il maestro volle tenere occupata la classe chiedendo di sommare tutti i numeri da $1$ a $100$. Mentre gli altri erano ancora a $1+2+3+4+\dots$, Gauss scrisse $5050$ in pochi secondi! Il suo trucco è diventato la formula più usata di tutte le successioni.</p>`,
  spiegazione: String.raw`<p>Non devi sommare i numeri in fila indiana: basta <strong>moltiplicare l'ultimo numero $n$ per il suo successivo $(n+1)$ e dividere per $2$</strong>. Funziona per ogni intero positivo $n$ (e il risultato è sempre intero perché tra $n$ e $n+1$, due numeri consecutivi, uno è sicuramente pari!).</p>`,
  titoloDimostrazione: "Come fece Gauss a trovare 5050 in un lampo",
  dimostrazione: [
    {
      titolo: "Passo 1: scriviamo la somma due volte, la seconda al contrario",
      testo: String.raw`Chiamiamo $S$ la somma che cerchiamo: $$S = 1 + 2 + 3 + \dots + (n-1) + n$$ $$S = n + (n-1) + (n-2) + \dots + 2 + 1$$`
    },
    {
      titolo: "Passo 2: sommiamo in colonna",
      testo: String.raw`Guarda ogni coppia verticale: $1 + n = n+1$; $2 + (n-1) = n+1$; $3 + (n-2) = n+1$; fino all'ultima $n + 1$. Abbiamo esattamente $n$ colonne, e ciascuna fa $(n+1)$! Quindi: $$2S = n(n+1)$$`
    },
    {
      titolo: "Passo 3: dividiamo per 2 (abbiamo contato la somma due volte!)",
      testo: String.raw`$$S = \frac{n(n+1)}{2}$$ (È un caso speciale della progressione aritmetica con $a_1 = 1$, $a_n = n$ e $d = 1$!)`
    }
  ],
  esempio: {
    testo: String.raw`Calcola la somma dei numeri da $1$ a $100$ e controlla anche da $1$ a $10$.`,
    svolgimento: String.raw`<p><strong>Da 1 a 100 ($n = 100$):</strong> $$1 + 2 + \dots + 100 = \frac{100 \cdot 101}{2} = 50 \cdot 101 = 5050$$ (Sono $50$ coppie da $101$: $1+100$, $2+99$, $\dots$, $50+51$.)</p><p><strong>Da 1 a 10 ($n = 10$):</strong> $$\frac{10 \cdot 11}{2} = 5 \cdot 11 = 55$$ Controllo a mano: $1+2+3+4+5+6+7+8+9+10 = 55$. Perfetto!</p>`
  },
  attenzione: String.raw`<p>Questa formula vale <strong>solo</strong> se la somma parte da $1$ e cresce di $1$ alla volta senza saltare nessun numero! Se la somma parte da un altro numero (per esempio $4 + 5 + \dots + 16$), devi usare il trucco della differenza: calcoli fino a $16$ e togli i primi $3$.</p>`
});
