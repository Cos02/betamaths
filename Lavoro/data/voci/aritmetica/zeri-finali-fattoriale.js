window.FORMULARIO_VOCE({
  id: "zeri-finali-fattoriale",
  categoria: "aritmetica",
  sottocategoria: "divisori-fattoriali",
  titolo: "Zeri finali di un fattoriale",
  sottotitolo: "Quanti zeri ci sono alla fine di n! contando solo il fattore 5",
  paroleChiave: ["zeri finali", "fattoriale", "n!", "fattore 5", "100!", "legendre", "zeri alla fine"],
  formula: String.raw`Z(n!) = v_5(n!) = \left\lfloor \frac{n}{5} \right\rfloor + \left\lfloor \frac{n}{25} \right\rfloor + \left\lfloor \frac{n}{125} \right\rfloor + \dots`,
  notaFormula: String.raw`Uno zero finale nasce da un fattore $10 = 2 \cdot 5$; siccome di fattori $2$ ce ne sono sempre in abbondanza, comandano i fattori $5$.`,
  partenza: String.raw`<p>Prova a guardare $5! = 120$: finisce con $1$ zero. Guarda $10! = 3\,628\,800$: finisce con $2$ zeri. Con quanti zeri finisce $100!$? Non serve calcolare quel numero gigantesco da $158$ cifre: basta contare quante volte compare il numero <strong>$5$</strong> nella scomposizione di $100!$.</p>`,
  spiegazione: String.raw`<p>Ogni zero in fondo a un numero scritto in base $10$ corrisponde esattamente a un fattore $10$ nella sua scomposizione. E per fabbricare un $10$ serve una coppia formata da un fattore $2$ e un fattore $5$ ($10 = 2 \cdot 5$).</p>
<p>In un fattoriale $n! = 1 \cdot 2 \cdot 3 \cdots n$:</p>
<ul>
  <li>Un numero su $2$ è pari, quindi i fattori $2$ sono tantissimi.</li>
  <li>Solo un numero su $5$ è multiplo di $5$, quindi i fattori $5$ sono molti di meno.</li>
</ul>
<p>È come assemblare biciclette: se hai $97$ ruote e $24$ telai, puoi costruire al massimo $24$ biciclette. Il numero di coppie $(2, 5)$ è quindi sempre uguale al numero di fattori $5$, che calcoliamo con la <strong>formula di Legendre per $p = 5$</strong>!</p>
<p>Ricordati di controllare anche i multipli di $25 = 5^2$ (danno un $5$ extra), di $125 = 5^3$ (danno un terzo $5$), di $625 = 5^4$, e così via.</p>`,
  titoloDimostrazione: "Perché v₂(n!) è sempre maggiore o uguale a v₅(n!)?",
  dimostrazione: [
    {
      titolo: "Confronta termine per termine la formula di Legendre",
      testo: String.raw`$$v_2(n!) = \left\lfloor \frac{n}{2} \right\rfloor + \left\lfloor \frac{n}{4} \right\rfloor + \left\lfloor \frac{n}{8} \right\rfloor + \dots, \qquad v_5(n!) = \left\lfloor \frac{n}{5} \right\rfloor + \left\lfloor \frac{n}{25} \right\rfloor + \left\lfloor \frac{n}{125} \right\rfloor + \dots$$`
    },
    {
      titolo: "Ogni potenza di 2 è più piccola della corrispondente potenza di 5",
      testo: String.raw`Per ogni $k \ge 1$ vale $2^k < 5^k$, quindi dividendo $n$ per un numero più piccolo si ottiene un risultato più grande (o uguale): $$\left\lfloor \frac{n}{2^k} \right\rfloor \ge \left\lfloor \frac{n}{5^k} \right\rfloor.$$`
    },
    {
      titolo: "Concludi con le coppie (2, 5)",
      testo: String.raw`Sommando tutti i termini si ottiene $v_2(n!) \ge v_5(n!)$ sempre, per qualunque $n$. Quindi il numero di fattori $10 = 2 \cdot 5$ è $\min\bigl(v_2(n!),\, v_5(n!)\bigr) = v_5(n!)$.`
    }
  ],
  esempio: {
    testo: String.raw`Con quanti zeri finiscono $47!$ e $100!$?`,
    svolgimento: String.raw`<p><strong>Per $47!$</strong> (ci fermiamo a $25$ perché $125 > 47$):</p>
<p>$$Z(47!) = \left\lfloor \frac{47}{5} \right\rfloor + \left\lfloor \frac{47}{25} \right\rfloor = 9 + 1 = 10\text{ zeri finali.}$$</p>
<p><strong>Per $100!$</strong> (anche qui $125 > 100$):</p>
<p>$$Z(100!) = \left\lfloor \frac{100}{5} \right\rfloor + \left\lfloor \frac{100}{25} \right\rfloor = 20 + 4 = 24\text{ zeri finali.}$$</p>
<p>(Il trucco rapido: $100 : 5 = 20$, poi $20 : 5 = 4$, e $4 : 5 = 0$. Somma: $20 + 4 = 24$!)</p>`
  },
  attenzione: String.raw`<p>L'errore classico è fermarsi al primo addendo $\lfloor n/5 \rfloor$ e rispondere che $100!$ ha $20$ zeri! Non dimenticare che $25, 50, 75$ e $100$ contengono <strong>due</strong> fattori $5$ ciascuno ($25 = 5 \cdot 5$), quindi aggiungono altri $4$ zeri.</p>
<p>Questa formula conta solo gli zeri <strong>alla fine</strong> del numero, non quelli che compaiono in mezzo alle altre cifre.</p>`
});
