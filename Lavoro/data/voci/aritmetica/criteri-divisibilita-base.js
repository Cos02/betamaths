window.FORMULARIO_VOCE({
  id: "criteri-divisibilita-base",
  categoria: "aritmetica",
  sottocategoria: "divisibilita",
  titolo: "Criteri di divisibilità (2, 3, 4, 5, 6, 8, 9, 10, 11, 25)",
  sottotitolo: "Capire al volo se un numero si divide senza fare la divisione in colonna",
  paroleChiave: ["criterio", "divisibilità", "2", "3", "4", "5", "6", "8", "9", "10", "11", "25", "somma cifre", "segni alterni"],
  formule: [
    String.raw`3 \mid n \iff 3 \mid (\text{somma delle cifre}) \qquad 9 \mid n \iff 9 \mid (\text{somma delle cifre})`,
    String.raw`11 \mid n \iff 11 \mid \bigl|(\text{cifre posto dispari}) - (\text{cifre posto pari})\bigr|`
  ],
  notaFormula: String.raw`I criteri di $3$, $9$ e $11$ usano le cifre del numero in base $10$; quelli di $2, 4, 5, 8, 10, 25$ guardano solo le ultime cifre.`,
  partenza: String.raw`<p>Se qualcuno ti chiede «$2728$ è divisibile per $11$?» oppure «$4563$ è divisibile per $9$?», non serve prendere carta e penna e fare la divisione lunga. I <strong>criteri di divisibilità</strong> sono scorciatoie intelligenti che ti fanno scoprire la risposta in pochi secondi guardando solo le cifre del numero.</p>`,
  spiegazione: String.raw`<p>Ecco la tabella completa dei criteri più usati a scuola e nelle gare di matematica:</p>
<div class="math-table-wrap">
  <table class="math-table">
    <thead>
      <tr>
        <th>Divisore</th>
        <th>Regola pratica</th>
        <th>Esempio rapido</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>$2$</strong></td>
        <td>L'ultima cifra è pari ($0, 2, 4, 6, 8$).</td>
        <td>$384$ (finisce con $4$) → sì</td>
      </tr>
      <tr>
        <td><strong>$3$</strong></td>
        <td>La somma delle cifre è multiplo di $3$.</td>
        <td>$384$: $3+8+4=15$ → sì</td>
      </tr>
      <tr>
        <td><strong>$4$</strong></td>
        <td>Le ultime $2$ cifre formano un multiplo di $4$ (o sono $00$).</td>
        <td>$384$: $84 = 4\cdot 21$ → sì</td>
      </tr>
      <tr>
        <td><strong>$5$</strong></td>
        <td>L'ultima cifra è $0$ oppure $5$.</td>
        <td>$385$ (finisce con $5$) → sì</td>
      </tr>
      <tr>
        <td><strong>$6$</strong></td>
        <td>È divisibile <em>sia</em> per $2$ <em>sia</em> per $3$.</td>
        <td>$384$: pari e $3+8+4=15$ → sì</td>
      </tr>
      <tr>
        <td><strong>$8$</strong></td>
        <td>Le ultime $3$ cifre formano un multiplo di $8$ (o sono $000$).</td>
        <td>$1256$: $256 = 8\cdot 32$ → sì</td>
      </tr>
      <tr>
        <td><strong>$9$</strong></td>
        <td>La somma delle cifre è multiplo di $9$.</td>
        <td>$729$: $7+2+9=18$ → sì</td>
      </tr>
      <tr>
        <td><strong>$10$</strong></td>
        <td>L'ultima cifra è $0$.</td>
        <td>$390$ (finisce con $0$) → sì</td>
      </tr>
      <tr>
        <td><strong>$11$</strong></td>
        <td>Differenza tra somma cifre di posto dispari e somma cifre di posto pari multiplo di $11$ (anche $0$).</td>
        <td>$2728$: $(2+2)-(7+8)=-11$ → sì</td>
      </tr>
      <tr>
        <td><strong>$25$</strong></td>
        <td>Le ultime $2$ cifre sono $00, 25, 50$ oppure $75$.</td>
        <td>$375$ (finisce con $75$) → sì</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Trucco bonus: per capire se un numero è divisibile per un numero composto come $6 = 2 \cdot 3$, $12 = 3 \cdot 4$ o $15 = 3 \cdot 5$, controlla i criteri di due fattori <strong>coprimi</strong> (senza divisori in comune oltre a $1$). Per esempio, $12 \mid n \iff 3 \mid n \text{ e } 4 \mid n$.</p>`,
  titoloDimostrazione: "Perché funzionano i criteri di 3, 9 e 11 (e quelli di 2, 4, 8)?",
  dimostrazione: [
    {
      titolo: "Scrivi il numero come somma di potenze di 10",
      testo: String.raw`Prendiamo un numero di quattro cifre $\overline{abcd}$, cioè: $$n = 1000a + 100b + 10c + d.$$`
    },
    {
      titolo: "Perché 3 e 9 guardano la somma delle cifre",
      testo: String.raw`Ogni potenza di $10$ è uguale a un numero fatto di soli $9$ più $1$: $$10 = 9 + 1, \qquad 100 = 99 + 1, \qquad 1000 = 999 + 1.$$ Sostituendo otteniamo: $$n = (999a + 99b + 9c) + (a + b + c + d).$$ Il primo blocco $(999a + 99b + 9c)$ è sempre divisibile per $9$ (e quindi anche per $3$, visto che $3 \mid 9$). Dunque $n$ è divisibile per $9$ (o per $3$) <strong>se e solo se</strong> lo è $(a + b + c + d)$, cioè la somma delle sue cifre!`
    },
    {
      titolo: "Perché 11 usa i segni alterni",
      testo: String.raw`Guarda quanto distano le potenze di $10$ da un multiplo di $11$: $$10 = 11 - 1, \qquad 100 = 99 + 1, \qquad 1000 = 1001 - 1$$ (infatti $1001 = 11 \cdot 91$). Sostituendo nel numero: $$n = (1001a + 99b + 11c) + (-a + b - c + d).$$ Il primo blocco è sempre multiplo di $11$. Quindi $11 \mid n$ se e solo se $11$ divide $(d - c + b - a)$, cioè la somma delle cifre con segni alterni (o il valore assoluto della differenza tra posti dispari e posti pari).`
    },
    {
      titolo: "Perché 2, 4, 8 (e 5, 25) guardano le ultime cifre",
      testo: String.raw`Perché $10$ è multiplo di $2$ e $5$, quindi tutte le cifre prima dell'ultima valgono un multiplo di $10$. Analogamente $100$ è multiplo di $4$ e $25$ (contano le ultime $2$ cifre), e $1000$ è multiplo di $8$ (contano le ultime $3$ cifre).`
    }
  ],
  esempio: {
    testo: String.raw`Il numero $5148$ è divisibile per $2, 3, 4, 5, 6, 8, 9, 11$?`,
    svolgimento: String.raw`<ul>
  <li><strong>Per $2$:</strong> finisce con $8$ (pari) → <strong>sì</strong>.</li>
  <li><strong>Per $3$ e $9$:</strong> somma cifre $5 + 1 + 4 + 8 = 18$, multiplo sia di $3$ sia di $9$ → <strong>sì per entrambi</strong>.</li>
  <li><strong>Per $4$:</strong> ultime $2$ cifre $48 = 4 \cdot 12$ → <strong>sì</strong>.</li>
  <li><strong>Per $5$:</strong> finisce con $8$ (non $0$ né $5$) → <strong>no</strong>.</li>
  <li><strong>Per $6$:</strong> è divisibile sia per $2$ sia per $3$ → <strong>sì</strong>.</li>
  <li><strong>Per $8$:</strong> ultime $3$ cifre $148$: $148 = 8 \cdot 18 + 4$ (resto $4$) → <strong>no</strong>.</li>
  <li><strong>Per $11$:</strong> $(5 + 4) - (1 + 8) = 9 - 9 = 0$, e $0$ è multiplo di $11$ → <strong>sì</strong> (infatti $5148 = 11 \cdot 468$).</li>
</ul>`
  },
  attenzione: String.raw`<p>Un errore classicissimo: per capire se $n$ è divisibile per $8$, <strong>non basta</strong> che sia divisibile per $2$ e per $4$! Per esempio $12$ è divisibile sia per $2$ sia per $4$, ma non per $8$. Questa regola funziona solo se i due fattori sono coprimi (cioè $\text{MCD} = 1$), come $2$ e $3$ per $6$, oppure $3$ e $4$ per $12$.</p>
<p>Per il criterio dell'$11$, ricordati che anche <strong>$0$ è divisibile per $11$</strong> (e anche $-11, -22, \dots$ lo sono!).</p>`
});
