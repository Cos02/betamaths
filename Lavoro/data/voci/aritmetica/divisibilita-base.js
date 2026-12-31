window.FORMULARIO_VOCE({
  id: "divisibilita-base",
  categoria: "aritmetica",
  sottocategoria: "divisibilita",
  titolo: "Divisibilità e multipli",
  sottotitolo: "Quando un numero divide esattamente un altro senza lasciare resto",
  paroleChiave: ["divisibile", "multiplo", "divisore", "sottomultiplo", "resto", "zero", "divisione esatta"],
  formula: String.raw`a \mid b \iff b = k \cdot a \quad (k \in \mathbb{Z})`,
  notaFormula: String.raw`Si legge: "$a$ divide $b$" (oppure "$b$ è divisibile per $a$", "$b$ è multiplo di $a$").`,
  partenza: String.raw`<p>Immagina di avere $12$ caramelle e di volerle dividere in parti uguali tra $3$ amici. Ogni amico ne riceve $4$ e non ne avanza nessuna: il <strong>resto è $0$</strong>. In matematica diciamo che $12$ è <strong>divisibile</strong> per $3$, oppure che $3$ <strong>divide</strong> $12$.</p>
<p>Se invece provi a dividere $12$ caramelle tra $5$ amici, ne dai $2$ a testa e te ne avanzano $2$: siccome c'è un resto diverso da zero, $5$ <strong>non divide</strong> $12$ (e si scrive $5 \nmid 12$).</p>`,
  spiegazione: String.raw`<p>Scrivere $a \mid b$ con una sbarra verticale significa dire che la divisione $b : a$ viene esatta, cioè esiste un numero intero $k$ (positivo, negativo o zero) tale che $b = k \cdot a$. Ecco il vocabolario essenziale, tradotto in parole semplici:</p>
<ul>
  <li><strong>Divisore</strong> (o sottomultiplo): è il numero che "taglia" in parti uguali ($a$). Per esempio, $3$ è divisore di $12$.</li>
  <li><strong>Multiplo</strong>: è il risultato che ottieni moltiplicando $a$ per un intero ($b$). Per esempio, $12$ è multiplo di $3$ (e di $4$).</li>
  <li><strong>Numero primo</strong>: un intero maggiore di $1$ che ha solo due divisori positivi, cioè $1$ e sé stesso ($2, 3, 5, 7, 11, 13, \dots$).</li>
  <li><strong>Numero composto</strong>: un intero maggiore di $1$ che non è primo, cioè si può scomporre come prodotto di numeri primi più piccoli (es. $12 = 2^2 \cdot 3$).</li>
</ul>
<p>Alcune proprietà comodissime che si usano ovunque negli esercizi:</p>
<ul>
  <li>Se $d \mid a$ e $d \mid b$, allora $d$ divide anche la loro somma e la loro differenza: $d \mid (a + b)$ e $d \mid (a - b)$.</li>
  <li>Se $a \mid b$ e $b \mid c$, allora $a \mid c$ (proprietà transitiva: "se $3$ divide $6$ e $6$ divide $24$, allora $3$ divide $24$").</li>
  <li><strong>Teorema fondamentale dell'aritmetica</strong>: ogni numero intero maggiore di $1$ si scrive in modo <em>unico</em> (a meno dell'ordine) come prodotto di numeri primi.</li>
</ul>`,
  titoloDimostrazione: "Perché se d divide a e b divide anche somma e differenza?",
  dimostrazione: [
    {
      titolo: "Traduci la parola «divide» in moltiplicazioni",
      testo: String.raw`Dire che $d \mid a$ e $d \mid b$ significa che esistono due numeri interi $k$ e $h$ tali che: $$a = k \cdot d \qquad \text{e} \qquad b = h \cdot d.$$`
    },
    {
      titolo: "Somma o sottrai le due uguaglianze",
      testo: String.raw`Se li sommi ottieni $a + b = k \cdot d + h \cdot d$. Se li sottrai ottieni $a - b = k \cdot d - h \cdot d$.`
    },
    {
      titolo: "Raccogli d a fattor comune",
      testo: String.raw`$$a + b = (k + h) \cdot d \qquad \text{e} \qquad a - b = (k - h) \cdot d.$$ Poiché $k+h$ e $k-h$ sono ancora numeri interi, entrambi i risultati sono multipli di $d$. Quindi $d \mid (a+b)$ e $d \mid (a-b)$!`
    }
  ],
  esempio: {
    testo: String.raw`Stabilisci se $7$ divide $91$, se $7$ divide $95$, e trova tutti i divisori positivi di $18$.`,
    svolgimento: String.raw`<p><strong>$7$ divide $91$?</strong> Proviamo: $91 = 70 + 21 = 7 \cdot 10 + 7 \cdot 3 = 7 \cdot 13$. Esiste l'intero $k = 13$, resto $0$, quindi <strong>sì</strong>: $7 \mid 91$.</p>
<p><strong>$7$ divide $95$?</strong> Siccome $95 = 91 + 4 = 7 \cdot 13 + 4$, resta un avanzo di $4$: non esiste alcun intero $k$ con $95 = 7k$. Quindi <strong>no</strong>: $7 \nmid 95$.</p>
<p><strong>Divisori positivi di $18$:</strong> cerchiamo tutte le coppie di interi positivi il cui prodotto fa $18$:</p>
<ul>
  <li>$1 \cdot 18 = 18$</li>
  <li>$2 \cdot 9 = 18$</li>
  <li>$3 \cdot 6 = 18$</li>
</ul>
<p>Mettendoli in ordine, i divisori positivi di $18$ sono: $\{1, 2, 3, 6, 9, 18\}$.</p>`
  },
  attenzione: String.raw`<p><strong>Non confondere $a \mid b$ con la frazione $a / b$!</strong> La sbarra dritta $a \mid b$ è una frase ("$a$ divide $b$", cioè $b$ sta sopra nella divisione $b : a$). Per esempio, $3 \mid 12$ è vero (perché $12 : 3 = 4$), mentre $12 \mid 3$ è falso.</p>
<p>Inoltre ricorda due casi limite: <strong>$1$ divide tutti</strong> i numeri interi, mentre <strong>$0$ è multiplo di tutti</strong> ($0 = 0 \cdot a$), ma non si può mai dividere per $0$.</p>`
});
