window.FORMULARIO_VOCE({
  id: "criteri-divisibilita-primi",
  categoria: "aritmetica",
  sottocategoria: "divisibilita",
  titolo: "Criteri di divisibilità per 7, 13, 17 e 19",
  sottotitolo: "Il metodo «togli l'ultima cifra» per domare i numeri primi più antipatici",
  paroleChiave: ["7", "13", "17", "19", "criterio", "ultima cifra", "divisibilità", "primi"],
  formule: [
    String.raw`n = 10a + b: \quad 7 \mid n \iff 7 \mid (a - 2b) \qquad 13 \mid n \iff 13 \mid (a + 4b)`,
    String.raw`17 \mid n \iff 17 \mid (a - 5b) \qquad 19 \mid n \iff 19 \mid (a + 2b)`
  ],
  notaFormula: String.raw`Qui $b$ è l'ultima cifra (quella delle unità) e $a$ è il numero che rimane cancellando $b$.`,
  partenza: String.raw`<p>Dopo i criteri facili fino all'$11$, di solito ci si ferma davanti a $7, 13, 17$ e $19$. In realtà esiste un'unica ricetta furba che vale per tutti: <strong>stacchi l'ultima cifra $b$</strong> dal resto del numero $a$, la moltiplichi per un piccolo numero magico, e la sommi o la sottrai ad $a$. Se il numero che esce è ancora grande, ripeti il trucco finché non diventa piccolissimo!</p>`,
  spiegazione: String.raw`<p>Se scrivi il numero come $n = 10a + b$ (per esempio per $n = 371$ hai $a = 37$ e $b = 1$), ecco la tabella dei quattro «moltiplicatori magici»:</p>
<div class="math-table-wrap">
  <table class="math-table">
    <thead>
      <tr>
        <th>Divisore</th>
        <th>Ricetta sull'ultima cifra $b$</th>
        <th>Formula</th>
        <th>Esempio</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>$7$</strong></td>
        <td>Togli $b$, <strong>raddoppia e sottrai</strong></td>
        <td>$a - 2b$</td>
        <td>$371 \to 37 - 2\cdot 1 = 35$ (multiplo di $7$)</td>
      </tr>
      <tr>
        <td><strong>$13$</strong></td>
        <td>Togli $b$, <strong>moltiplica per $4$ e somma</strong></td>
        <td>$a + 4b$</td>
        <td>$338 \to 33 + 4\cdot 8 = 65 = 5\cdot 13$</td>
      </tr>
      <tr>
        <td><strong>$17$</strong></td>
        <td>Togli $b$, <strong>moltiplica per $5$ e sottrai</strong></td>
        <td>$a - 5b$</td>
        <td>$442 \to 44 - 5\cdot 2 = 34 = 2\cdot 17$</td>
      </tr>
      <tr>
        <td><strong>$19$</strong></td>
        <td>Togli $b$, <strong>raddoppia e somma</strong></td>
        <td>$a + 2b$</td>
        <td>$437 \to 43 + 2\cdot 7 = 57 = 3\cdot 19$</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Trucco per ricordarli senza impararli a memoria: cerca un multiplo del divisore che finisca per <strong>$1$</strong> oppure per <strong>$9$</strong>! Poi guarda quante decine ha quel multiplo:
</p>
<ul>
  <li>Per $7$: $3 \cdot 7 = 21$ (una unità sopra $20$) → <strong>sottrai $2b$</strong>.</li>
  <li>Per $13$: $3 \cdot 13 = 39$ (una unità sotto $40$) → <strong>somma $4b$</strong>.</li>
  <li>Per $17$: $3 \cdot 17 = 51$ (una unità sopra $50$) → <strong>sottrai $5b$</strong>.</li>
  <li>Per $19$: $1 \cdot 19 = 19$ (una unità sotto $20$) → <strong>somma $2b$</strong>.</li>
</ul>`,
  titoloDimostrazione: "Perché funziona il trucco del multiplo che finisce per 1 o 9?",
  dimostrazione: [
    {
      titolo: "L'idea geniale: far sparire l'ultima cifra b",
      testo: String.raw`Partiamo da $n = 10a + b$. Aggiungere o togliere a $n$ un multiplo di $p$ <strong>non cambia</strong> se $n$ è divisibile per $p$. Scegliamo quel multiplo in modo da cancellare la cifra delle unità $b$ e ottenere così un multiplo pulito di $10$!`
    },
    {
      titolo: "Caso del 7 (usiamo 21 = 3 · 7)",
      testo: String.raw`Togliamo $21b$ (che è sempre multiplo di $7$): $$(10a + b) - 21b = 10a - 20b = 10 \cdot (a - 2b).$$ Poiché $10$ e $7$ non hanno divisori in comune ($\text{MCD}(10,7) = 1$), il fattore $10$ non può fornire il fattore $7$. Quindi $7$ divide $n$ <strong>se e solo se</strong> $7$ divide $(a - 2b)$!`
    },
    {
      titolo: "Stessa identica idea per 13, 17 e 19",
      testo: String.raw`<ul>
  <li><strong>$13$</strong> (usiamo $39 = 3 \cdot 13$): $(10a + b) + 39b = 10(a + 4b)$, con $\text{MCD}(10,13)=1$.</li>
  <li><strong>$17$</strong> (usiamo $51 = 3 \cdot 17$): $(10a + b) - 51b = 10(a - 5b)$, con $\text{MCD}(10,17)=1$.</li>
  <li><strong>$19$</strong> (usiamo $19 = 1 \cdot 19$): $(10a + b) + 19b = 10(a + 2b)$, con $\text{MCD}(10,19)=1$.</li>
</ul>
In linguaggio modulare è la stessa cosa: $10a + b \equiv 0 \pmod{19} \iff 10a + 20b \equiv 0 \pmod{19} \iff 10(a + 2b) \equiv 0 \pmod{19} \iff a + 2b \equiv 0 \pmod{19}$.`
    }
  ],
  esempio: {
    testo: String.raw`Verifica senza dividere se $2744$ è divisibile per $7$ e se $1105$ è divisibile per $13$ e per $17$.`,
    svolgimento: String.raw`<p><strong>$2744$ divisibile per $7$?</strong> Applichiamo $a - 2b$ due volte:</p>
<ul>
  <li>$2744$: $a = 274, b = 4 \implies 274 - 2 \cdot 4 = 266$.</li>
  <li>$266$: $a = 26, b = 6 \implies 26 - 2 \cdot 6 = 14$.</li>
</ul>
<p>$14$ è multiplo di $7$, quindi <strong>sì</strong>: $7 \mid 2744$ (infatti $2744 = 7 \cdot 392$).</p>
<p><strong>$1105$ divisibile per $13$?</strong> Usiamo $a + 4b$:</p>
<ul>
  <li>$1105 \to 110 + 4 \cdot 5 = 130$.</li>
</ul>
<p>$130 = 10 \cdot 13$, quindi <strong>sì</strong>: $13 \mid 1105$.</p>
<p><strong>$1105$ divisibile per $17$?</strong> Usiamo $a - 5b$:</p>
<ul>
  <li>$1105 \to 110 - 5 \cdot 5 = 85 = 5 \cdot 17$.</li>
</ul>
<p>Quindi <strong>sì</strong>: anche $17 \mid 1105$ (infatti $1105 = 5 \cdot 13 \cdot 17$!).</p>`
  },
  attenzione: String.raw`<p>Questi criteri ti dicono solo <strong>sì o no</strong> alla divisibilità (cioè se il resto è $0$ oppure no). Non danno direttamente il resto esatto della divisione, perché moltiplicare per $10$ cambia il resto quando non è zero. Se ti serve il resto preciso, usa l'aritmetica modulare!</p>
<p>E se durante il calcolo esce $0$ o un numero negativo come $-17$, va benissimo: $0$ è multiplo di tutti i numeri e $-17 = (-1) \cdot 17$ è multiplo di $17$.</p>`
});
