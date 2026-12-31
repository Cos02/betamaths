window.FORMULARIO_VOCE({
  id: "algoritmo-euclide",
  categoria: "aritmetica",
  sottocategoria: "divisibilita",
  titolo: "Algoritmo di Euclide",
  sottotitolo: "Trovare l'MCD di numeri enormi senza scomporli in fattori primi",
  paroleChiave: ["euclide", "algoritmo", "mcd", "divisioni successive", "resto", "sottrazione", "d divide m-n"],
  formule: [
    String.raw`d \mid m \text{ e } d \mid n \implies d \mid (m - n)`,
    String.raw`\operatorname{MCD}(m, n) = \operatorname{MCD}(n, r) \quad \text{dove } m = q \cdot n + r,\; 0 \le r < n`
  ],
  notaFormula: String.raw`Si ripete la divisione usando il divisore precedente e il resto, finché il resto diventa $0$: l'ultimo divisore è l'MCD.`,
  partenza: String.raw`<p>Finché devi trovare l'MCD di $12$ e $18$, scomporre in fattori primi è un gioco da ragazzi. Ma prova a farlo con $1071$ e $462$, o con due numeri da otto cifre! L'<strong>algoritmo di Euclide</strong> risolve questo problema con una serie di semplicissime divisioni con resto, senza dover cercare nessun numero primo.</p>`,
  spiegazione: String.raw`<p>Tutto nasce da un'osservazione super intuitiva (presente anche negli appunti del quaderno): se un numero $d$ divide sia $m$ sia $n$, allora <strong>$d$ divide anche la loro differenza $m - n$</strong>.</p>
<p>Quindi invece di cercare i divisori comuni di $m$ e $n$, puoi sottrarre $n$ da $m$ quante volte vuoi finché non arrivi al resto $r$ della divisione $m : n$: l'MCD resta identico!</p>
<p>Procedura passo-passo (supponendo $m \ge n > 0$):</p>
<ol>
  <li>Dividi $m$ per $n$ e trova il resto $r$.</li>
  <li>Se $r = 0$, hai finito: $\operatorname{MCD}(m,n) = n$.</li>
  <li>Se $r \neq 0$, scarta $m$ e riparti con la coppia più piccola $(n, r)$.</li>
</ol>
<p>L'<strong>ultimo resto diverso da zero</strong> che incontri prima di arrivare al resto $0$ è esattamente il Massimo Comun Divisore!</p>
<p><em>Nota utile (identità di Bézout):</em> ripercorrendo all'indietro le divisioni di Euclide si può anche dimostrare che esistono sempre due interi $x, y$ tali che $mx + ny = \operatorname{MCD}(m, n)$.</p>`,
  titoloDimostrazione: "Perché i divisori comuni non cambiano con sottrazioni e resti?",
  dimostrazione: [
    {
      titolo: "Se d divide m e n, allora divide m − n",
      testo: String.raw`Sia $d$ un divisore comune di $m$ e $n$. Allora esistono interi $k$ e $h$ tali che $m = k \cdot d$ e $n = h \cdot d$. Sottraendo: $$m - n = (k - h) \cdot d.$$ Poiché $k - h$ è intero, $d \mid (m - n)$.`
    },
    {
      titolo: "Estensione alla divisione con resto",
      testo: String.raw`Nella divisione euclidea scriviamo $m = q \cdot n + r$, cioè $r = m - q \cdot n$. Se $d \mid m$ e $d \mid n$, allora $d$ divide anche $q \cdot n$ e quindi divide la differenza $r = m - q \cdot n$.`
    },
    {
      titolo: "Vale anche al contrario!",
      testo: String.raw`Se un numero $d$ divide sia $n$ sia $r$, allora divide anche $q \cdot n + r = m$. Dunque la coppia $(m, n)$ e la coppia $(n, r)$ hanno <strong>esattamente gli stessi divisori comuni</strong>, e perciò anche lo stesso massimo: $$\operatorname{MCD}(m, n) = \operatorname{MCD}(n, r).$$`
    },
    {
      titolo: "Perché prima o poi ci si ferma?",
      testo: String.raw`Ad ogni passaggio il resto $r$ è un numero naturale strettamente più piccolo del divisore precedente ($0 \le r < n$). Una sequenza di numeri naturali non può scendere all'infinito: prima o poi si arriva a $r = 0$, e in quel momento $\operatorname{MCD}(n, 0) = n$.`
    }
  ],
  esempio: {
    testo: String.raw`Trova $\operatorname{MCD}(252, 105)$ usando l'algoritmo di Euclide (e poi verifica con i fattori primi).`,
    svolgimento: String.raw`<p>Eseguiamo le divisioni successive:</p>
<ol>
  <li>$252 = 2 \cdot 105 + \mathbf{42}$ (quindi $\operatorname{MCD}(252,105) = \operatorname{MCD}(105,42)$).</li>
  <li>$105 = 2 \cdot 42 + \mathbf{21}$ (quindi $\operatorname{MCD}(105,42) = \operatorname{MCD}(42,21)$).</li>
  <li>$42 = 2 \cdot 21 + 0$ (resto $0$: ci fermiamo!).</li>
</ol>
<p>L'ultimo resto diverso da zero è $\mathbf{21}$, quindi $\operatorname{MCD}(252, 105) = 21$.</p>
<p><strong>Controllo rapido:</strong> $252 = 21 \cdot 12$ e $105 = 21 \cdot 5$, e $12$ e $5$ non hanno fattori comuni: perfetto!</p>`
  },
  attenzione: String.raw`<p>L'errore più frequente è prendere il <strong>quoziente</strong> invece del <strong>resto</strong>! Guarda sempre il numero che <em>avanza</em> alla fine della riga ($r$), e usa il divisore della riga precedente come nuovo dividendo della riga successiva.</p>
<p>Quando vuoi solo dimostrazioni veloci, ricorda la versione con la differenza: se per esempio devi calcolare $\operatorname{MCD}(n, n+1)$, la differenza è $1$, quindi $\operatorname{MCD}(n, n+1) = \operatorname{MCD}(n, 1) = 1$ all'istante!</p>`
});
