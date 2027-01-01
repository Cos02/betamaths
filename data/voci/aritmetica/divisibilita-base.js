window.FORMULARIO_VOCE({
  id: "divisibilita-base",
  categoria: "aritmetica",
  sottocategoria: "divisibilita",
  titolo: "Divisibilità e multipli",
  sottotitolo: "Divisione esatta tra numeri interi (resto nullo)",
  paroleChiave: ["divisibilità", "multipli", "divisori", "sottomultipli", "numero primo", "numero composto", "teorema fondamentale", "resto zero", "fattori primi"],
  formula: String.raw`a \mid b \iff \exists k \in \mathbb{Z} : b = k \cdot a`,
  notaFormula: String.raw`Lettura: <em>«$a$ divide $b$»</em>, <em>«$b$ è divisibile per $a$»</em>, <em>«$b$ è multiplo di $a$»</em>.`,
  partenza: String.raw`<p>Dati $a, b \in \mathbb{Z}$, si dice che $a$ <strong>divide</strong> $b$ (simbolo $a \mid b$) se esiste un numero intero $k$ tale che $b = k \cdot a$. Per $a \neq 0$, questo equivale a dire che la divisione $b : a$ dà resto $0$. In caso contrario si scrive $a \nmid b$ (<em>«$a$ non divide $b$»</em>).</p>`,
  spiegazione: String.raw`<ul>
  <li><strong>Divisore (o sottomultiplo):</strong> l'intero $a$ nella relazione $a \mid b$ (es. $3$ è divisore di $12$).</li>
  <li><strong>Multiplo:</strong> l'intero $b$ nella relazione $a \mid b$ (es. $12$ è multiplo di $3$ e di $4$).</li>
  <li><strong>Numero primo:</strong> intero maggiore di $1$ con esattamente due divisori positivi, $1$ e sé stesso ($2, 3, 5, 7, 11, 13, \dots$).</li>
  <li><strong>Numero composto:</strong> intero maggiore di $1$ non primo, scomponibile come prodotto di numeri primi minori (es. $12 = 2^2 \cdot 3$).</li>
</ul>
<p><strong>Proprietà:</strong></p>
<ul>
  <li><strong>Somma e differenza:</strong> se $d \mid a$ e $d \mid b$, allora $d \mid (a + b)$ e $d \mid (a - b)$.</li>
  <li><strong>Transitiva:</strong> se $a \mid b$ e $b \mid c$, allora $a \mid c$.</li>
  <li><strong>Teorema fondamentale dell'aritmetica:</strong> ogni intero maggiore di $1$ si scrive in modo unico (a meno dell'ordine dei fattori) come prodotto di numeri primi.</li>
</ul>`,
  titoloDimostrazione: "Dimostrazione: somma e differenza",
  dimostrazione: [
    {
      titolo: "Applica la definizione alle ipotesi",
      testo: String.raw`Da $d \mid a$ e $d \mid b$ esistono $k, h \in \mathbb{Z}$ tali che: $$a = k \cdot d \quad \text{e} \quad b = h \cdot d.$$`
    },
    {
      titolo: "Somma o sottrai le due uguaglianze",
      testo: String.raw`$$a \pm b = k \cdot d \pm h \cdot d.$$`
    },
    {
      titolo: "Raccogli d a fattor comune",
      testo: String.raw`$$a \pm b = (k \pm h) \cdot d.$$ Poiché $k \pm h \in \mathbb{Z}$, segue $d \mid (a \pm b)$.`
    }
  ],
  esempio: {
    testo: String.raw`Stabilisci se $7$ divide $91$, se $7$ divide $95$, e trova tutti i divisori positivi di $18$.`,
    svolgimento: String.raw`<p><strong>1. Il numero $7$ divide $91$?</strong></p>
<p>Per verificarlo conviene spezzare $91$ in multipli di $7$ facili da riconoscere a mente. Sappiamo che $70$ è $7 \cdot 10$ e che la parte restante, $91 - 70 = 21$, è esattamente $7 \cdot 3$. Mettendo insieme i due pezzi otteniamo $91 = 70 + 21 = 7 \cdot 10 + 7 \cdot 3 = 7 \cdot 13$. Abbiamo trovato l'intero $k = 13$ tale che $91 = 13 \cdot 7$: la divisione non lascia resto, quindi la risposta è sì, $7 \mid 91$.</p>
<p><strong>2. Il numero $7$ divide $95$?</strong></p>
<p>Possiamo riutilizzare subito il risultato appena ottenuto: $95$ supera $91$ di $4$, quindi $95 = 91 + 4 = 7 \cdot 13 + 4$. Il multiplo successivo di $7$ sarebbe $7 \cdot 14 = 98$, perciò $95$ cade esattamente tra due multipli consecutivi ($91$ e $98$) e lascia resto $4$. Non esiste alcun intero $k$ che soddisfi $95 = 7k$, quindi la risposta è no, $7 \nmid 95$.</p>
<p><strong>3. Quali sono tutti i divisori positivi di $18$?</strong></p>
<p>Per non dimenticarne nessuno conviene procedere con ordine, cercando tutte le coppie di interi positivi il cui prodotto fa $18$ partendo dal più piccolo:</p>
<ul>
  <li>Partiamo da $1$: funziona sempre, e dà la coppia $1 \cdot 18 = 18$.</li>
  <li>Proviamo con $2$: poiché $18$ è pari, otteniamo $2 \cdot 9 = 18$.</li>
  <li>Proviamo con $3$: anche questo funziona e dà $3 \cdot 6 = 18$.</li>
  <li>Proviamo con $4$: $18$ sta tra $4 \cdot 4 = 16$ e $4 \cdot 5 = 20$, quindi $4$ non divide $18$.</li>
  <li>Proviamo con $5$: $18$ sta tra $5 \cdot 3 = 15$ e $5 \cdot 4 = 20$, quindi neppure $5$ divide $18$.</li>
</ul>
<p>A questo punto possiamo fermarci: il numero successivo è $6$, ma lo abbiamo già trovato nella coppia $3 \cdot 6$. Proseguendo incontreremmo soltanto le stesse coppie scritte al contrario. Riordinando tutti i valori raccolti, i divisori positivi di $18$ sono:</p>
<p>$$\{1, 2, 3, 6, 9, 18\}$$</p>`
  },
  attenzione: String.raw`<ul>
  <li><strong>Non confondere $a \mid b$ con la frazione $a/b$:</strong> la barra verticale indica una relazione (<em>«$a$ divide $b$»</em>), con $b$ al dividendo. Esempio: $3 \mid 12$ è vera ($12 : 3 = 4$), $12 \mid 3$ è falsa.</li>
  <li><strong>Casi limite:</strong> $1 \mid n$ e $a \mid 0$ per ogni $n, a \in \mathbb{Z}$ ($n = n \cdot 1$ e $0 = 0 \cdot a$); la divisione $b : 0$ non è mai definita (nella definizione moltiplicativa, $0 \mid b \iff b = 0$).</li>
  <li><strong>Il numero $1$:</strong> non è né primo né composto, perché ha un solo divisore positivo.</li>
</ul>`
});
