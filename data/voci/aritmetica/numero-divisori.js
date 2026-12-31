window.FORMULARIO_VOCE({
  id: "numero-divisori",
  categoria: "aritmetica",
  sottocategoria: "divisori-fattoriali",
  titolo: "Numero di divisori positivi",
  sottotitolo: "Contare quanti divisori ha un numero senza elencarli tutti a mano",
  paroleChiave: ["numero divisori", "quanti divisori", "d(n)", "tau", "esponenti", "fattorizzazione"],
  formula: String.raw`n = p_1^{\alpha_1} \cdot p_2^{\alpha_2} \cdots p_k^{\alpha_k} \implies d(n) = (\alpha_1 + 1)(\alpha_2 + 1) \cdots (\alpha_k + 1)`,
  notaFormula: String.raw`Scomponi $n$ in fattori primi, aggiungi $1$ a ciascun esponente e moltiplica i risultati tra loro.`,
  partenza: String.raw`<p>Se ti chiedono quanti divisori positivi ha $12$, puoi scriverli tutti: $1, 2, 3, 4, 6, 12$ → sono $6$. Ma quanti divisori positivi ha $3600$? Scriverli a mano sarebbe lunghissimo e facilissimo sbagliarne uno. Con la formula $d(n)$ lo trovi in cinque secondi!</p>`,
  spiegazione: String.raw`<p>Ogni divisore positivo di $n$ è come un «panino» che prepari scegliendo quali fattori primi di $n$ metterci dentro e quante volte. Se $n = p_1^{\alpha_1} \cdot p_2^{\alpha_2} \cdots p_k^{\alpha_k}$:</p>
<ol>
  <li>Scomponi $n$ in numeri primi distinti ($p_1, p_2, \dots, p_k$).</li>
  <li>Prendi ogni esponente $\alpha_i$ e aggiungi $1$ (quel «$+1$» serve a contare anche la scelta «esponente $0$», cioè non prendere quel primo!).</li>
  <li>Moltiplica tutti quei numeri tra loro.</li>
</ol>
<p><strong>Curiosità fighissima:</strong> $d(n)$ è un numero <strong>dispari</strong> se e solo se $n$ è un <strong>quadrato perfetto</strong>! Infatti in un quadrato perfetto tutti gli esponenti $\alpha_i$ sono pari, quindi tutti i fattori $(\alpha_i + 1)$ sono dispari, e il prodotto di numeri dispari è dispari.</p>`,
  titoloDimostrazione: "Perché si aggiunge 1 a ogni esponente e si moltiplica?",
  dimostrazione: [
    {
      titolo: "Come è fatto un divisore positivo di n",
      testo: String.raw`Se $n = p_1^{\alpha_1} \cdot p_2^{\alpha_2} \cdots p_k^{\alpha_k}$, un qualsiasi divisore positivo $t$ di $n$ non può contenere fattori primi nuovi (altrimenti non dividerebbe $n$), né può avere esponenti più grandi di quelli di $n$. Quindi ha sempre la forma: $$t = p_1^{\beta_1} \cdot p_2^{\beta_2} \cdots p_k^{\beta_k}$$ con $0 \le \beta_i \le \alpha_i$ per ogni $i$.`
    },
    {
      titolo: "Quante scelte hai per ciascun esponente?",
      testo: String.raw`Per il primo $p_1$, l'esponente $\beta_1$ può essere scelto tra $0, 1, 2, \dots, \alpha_1$: contando anche lo $0$, ci sono esattamente <strong>$\alpha_1 + 1$ scelte</strong>. Allo stesso modo hai $\alpha_2 + 1$ scelte per $p_2$, ..., fino ad $\alpha_k + 1$ scelte per $p_k$.`
    },
    {
      titolo: "Combina tutte le scelte",
      testo: String.raw`Le scelte per primi diversi sono indipendenti tra loro (come abbinare magliette e pantaloni), e per l'unicità della fattorizzazione ogni combinazione diversa genera un divisore diverso. Moltiplicando il numero di scelte otteniamo: $$d(n) = (\alpha_1 + 1)(\alpha_2 + 1) \cdots (\alpha_k + 1).$$`
    }
  ],
  esempio: {
    testo: String.raw`Quanti divisori positivi hanno $72$ e $3600$?`,
    svolgimento: String.raw`<p><strong>Per $72$:</strong> scomponiamo $72 = 8 \cdot 9 = 2^3 \cdot 3^2$.</p>
<p>Gli esponenti sono $3$ e $2$, quindi:</p>
<p>$$d(72) = (3 + 1)(2 + 1) = 4 \cdot 3 = 12.$$ Verifica elencandoli: $1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72$ → proprio $12$!</p>
<p><strong>Per $3600$:</strong> $3600 = 36 \cdot 100 = (2^2 \cdot 3^2) \cdot (2^2 \cdot 5^2) = 2^4 \cdot 3^2 \cdot 5^2$.</p>
<p>$$d(3600) = (4 + 1)(2 + 1)(2 + 1) = 5 \cdot 3 \cdot 3 = 45.$$ Nota che $45$ è dispari, proprio perché $3600 = 60^2$ è un quadrato perfetto!</p>`
  },
  attenzione: String.raw`<p>Prima di applicare la formula assicurati che le basi siano <strong>numeri primi tutti distinti</strong>! Se lasci $36 = 4 \cdot 9 = 4^1 \cdot 9^1$ e fai $(1+1)(1+1) = 4$ sbagli di grosso: devi scrivere $36 = 2^2 \cdot 3^2$ per ottenere $(2+1)(2+1) = 9$ divisori.</p>
<p>Ricorda anche che la formula conta i divisori <strong>positivi</strong> (compresi $1$ e $n$ stesso). Se un esercizio conta anche i divisori negativi, basta raddoppiare: $2 \cdot d(n)$.</p>`
});
