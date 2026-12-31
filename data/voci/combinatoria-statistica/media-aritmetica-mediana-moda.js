window.FORMULARIO_VOCE({
  id: "media-aritmetica-mediana-moda",
  categoria: "combinatoria-statistica",
  sottocategoria: "statistica",
  titolo: "Media aritmetica, mediana e moda",
  sottotitolo: "I tre indici principali per riassumere un elenco di dati",
  paroleChiave: ["media", "aritmetica", "mediana", "moda", "statistica", "indici di posizione"],
  formule: [
    String.raw`\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}`,
    String.raw`\text{Mediana } (Me) = \text{valore centrale dei dati ordinati}`,
    String.raw`\text{Moda } (Mo) = \text{valore che compare più spesso}`
  ],
  notaFormula: String.raw`Per la mediana devi <strong>sempre</strong> prima ordinare i dati dal più piccolo al più grande; se i dati sono in numero pari, la mediana è la media dei due valori centrali.`,
  partenza: String.raw`<p>Quando hai una lista lunga di numeri (voti, temperature, altezze), vuoi un solo numero che la rappresenti. In statistica ne usiamo tre diversi: la <strong>media</strong>, la <strong>mediana</strong> e la <strong>moda</strong>, ognuno con il suo punto di forza.</p>`,
  spiegazione: String.raw`<p><strong>Media aritmetica ($\bar{x}$):</strong> sommi tutti i valori e dividi per quanti sono ($n$). È la classica media scolastica, ma risente molto dei valori estremi (un solo numero enorme o piccolissimo la sposta parecchio).</p>
<p><strong>Mediana ($Me$):</strong> metti i dati in ordine crescente e prendi esattamente quello che sta a metà. Lascia metà dei valori alla sua sinistra e metà alla sua destra. Non si lascia ingannare dai valori estremi!</p>
<p><strong>Moda ($Mo$):</strong> è semplicemente il valore "più di moda", quello con la frequenza più alta. Un elenco può anche avere più di una moda oppure nessuna se tutti i numeri compaiono una sola volta.</p>`,
  titoloDimostrazione: "Come trovare la posizione della mediana",
  dimostrazione: [
    {
      titolo: "Caso 1: numero dispari di dati (n dispari)",
      testo: String.raw`Dopo aver ordinato i dati, la posizione centrale esatta è $\frac{n+1}{2}$. Ad esempio, con $n = 9$ dati la mediana è il $\frac{9+1}{2} = 5^\text{o}$ valore (ci sono $4$ valori prima e $4$ dopo).`
    },
    {
      titolo: "Caso 2: numero pari di dati (n pari)",
      testo: String.raw`Non c'è un solo elemento centrale, ma due: quelli nelle posizioni $\frac{n}{2}$ e $\frac{n}{2}+1$. La mediana è la loro media aritmetica. Ad esempio, con $n = 6$ dati fai la media tra il $3^\text{o}$ e il $4^\text{o}$ valore.`
    }
  ],
  esempio: {
    testo: String.raw`Considera l'insieme di $9$ dati: $$-2,\; -1,\; 3,\; 7,\; 7,\; 7,\; 7,\; 8,\; 9$$ Calcola media aritmetica, mediana e moda.`,
    svolgimento: String.raw`<p>I dati sono già ordinati in senso crescente e sono $n = 9$.</p>
<p><strong>1) Media aritmetica:</strong></p>
<p>$$\bar{x} = \frac{(-2) + (-1) + 3 + 7 + 7 + 7 + 7 + 8 + 9}{9} = \frac{0 + 28 + 17}{9} = \frac{45}{9} = 5$$</p>
<p><strong>2) Mediana:</strong> essendo $n = 9$ dispari, prendiamo il $\frac{9+1}{2} = 5^\text{o}$ valore della fila:</p>
<p>$$-2,\; -1,\; 3,\; 7,\; \mathbf{7},\; 7,\; 7,\; 8,\; 9 \implies Me = 7$$</p>
<p><strong>3) Moda:</strong> il numero che compare più volte è il $7$ (compare ben $4$ volte, tutti gli altri solo $1$ volta):</p>
<p>$$Mo = 7$$</p>
<p>Nota come i due numeri negativi ($-2$ e $-1$) abbiano tirato giù la media a $5$, mentre mediana e moda restano entrambe $7$!</p>`
  },
  attenzione: String.raw`<p>L'errore più banale sulla mediana è dimenticare di <strong>ordinare i dati</strong> prima di prendere il valore centrale. Inoltre, per la moda non devi scrivere <em>quante volte</em> compare il valore più frequente (qui $4$), ma <strong>qual è</strong> quel valore (qui $7$).</p>`
});
