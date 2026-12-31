window.FORMULARIO_VOCE({
  id: "media-ponderata",
  categoria: "combinatoria-statistica",
  sottocategoria: "statistica",
  titolo: "Media ponderata",
  sottotitolo: "Quando alcuni valori contano più di altri perché hanno un peso diverso",
  paroleChiave: ["media ponderata", "pesi", "voti", "percentuali", "problema inverso", "crediti"],
  formula: String.raw`\bar{x}_p = \frac{x_1 p_1 + x_2 p_2 + \dots + x_n p_n}{p_1 + p_2 + \dots + p_n} = \frac{\sum_{i=1}^{n} x_i p_i}{\sum_{i=1}^{n} p_i}`,
  notaFormula: String.raw`Ogni valore $x_i$ viene moltiplicato per il suo peso $p_i$. Al denominatore non va il numero di valori $n$, ma la <strong>somma dei pesi</strong>!`,
  partenza: String.raw`<p>Un voto di una verifica importante o un esame da 12 crediti non può contare quanto una domandina da 2 minuti. La <strong>media ponderata</strong> (o media pesata) assegna a ogni valore un "peso" che misura quanto è importante nel risultato finale.</p>`,
  spiegazione: String.raw`<p>Calcolarla è molto semplice: moltiplichi ogni dato per il suo peso, sommi tutti questi prodotti e poi dividi il totale per la <strong>somma di tutti i pesi</strong>.</p>
<p>Se tutti i pesi fossero uguali (per esempio tutti $1$), riottieni la solita media aritmetica. Se i pesi sono percentuali che sommano già a $100\%$ (cioè $1$ in forma decimale), il denominatore vale $1$ e ti resta soltanto la somma dei prodotti!</p>`,
  titoloDimostrazione: "Da dove viene e come si ricava",
  dimostrazione: [
    {
      titolo: "Passo 1: collegarla alla media aritmetica",
      testo: String.raw`Se hai tre voti $8$ e un solo voto $6$, puoi fare $\frac{8 + 8 + 8 + 6}{4}$. Raggruppando i tre $8$, ottieni $\frac{8 \cdot 3 + 6 \cdot 1}{3 + 1}$: esattamente la media ponderata dove $3$ e $1$ sono i pesi.`
    },
    {
      titolo: "Passo 2: estenderla a pesi qualsiasi",
      testo: String.raw`Lo stesso ragionamento vale anche quando i pesi non sono numeri interi, ma decimali (come $0{,}3$) o percentuali (come $10\%$ e $90\%$): si divide sempre per la somma totale dei pesi $p_1 + p_2 + \dots + p_n$ per ottenere una media correttamente scalata.`
    }
  ],
  esempio: {
    testo: String.raw`<strong>Esempio A (voti con pesi):</strong> hai preso i voti $\{10,\; 8,\; 2\}$ con pesi $\{0{,}3;\; 1;\; 1\}$. Calcola la media ponderata.<br><strong>Esempio B (inverso con percentuali):</strong> il $10\%$ di una classe ha media $95$ e la media totale della classe è $88$. Qual è la media del restante $90\%$?`,
    svolgimento: String.raw`<p><strong>Esempio A:</strong></p>
<p>$$\bar{x}_p = \frac{10 \cdot 0{,}3 + 8 \cdot 1 + 2 \cdot 1}{0{,}3 + 1 + 1} = \frac{3 + 8 + 2}{2{,}3} = \frac{13}{2{,}3} = \frac{130}{23} \approx 5{,}65$$</p>
<p>Nota che il $10$ pesa molto meno dell'$8$ e del $2$, quindi trascina la media molto meno verso l'alto.</p>
<p><strong>Esempio B (problema inverso):</strong></p>
<p>Scriviamo i pesi in forma decimale ($10\% = 0{,}10$ e $90\% = 0{,}90$) e chiamiamo $x$ la media incognita del $90\%$:</p>
<p>$$0{,}10 \cdot 95 + 0{,}90 \cdot x = 88$$</p>
<p>$$9{,}5 + 0{,}90 \cdot x = 88 \implies 0{,}90 \cdot x = 88 - 9{,}5 = 78{,}5$$</p>
<p>$$x = \frac{78{,}5}{0{,}90} = \frac{785}{9} = 87{,}\overline{2} \approx 87{,}2$$</p>`
  },
  attenzione: String.raw`<p>L'errore più classico è dividere per il numero dei voti ($3$ nell'Esempio A) invece che per la <strong>somma dei pesi</strong> ($2{,}3$). Controlla sempre che il risultato finale sia compreso tra il valore minimo e il valore massimo dei tuoi dati!</p>`
});
