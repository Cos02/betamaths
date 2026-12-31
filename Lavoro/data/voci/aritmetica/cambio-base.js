window.FORMULARIO_VOCE({
  id: "cambio-base",
  categoria: "aritmetica",
  sottocategoria: "basi-trucchi",
  titolo: "Cambio di base (base 10 ↔ base b)",
  sottotitolo: "Passare dal sistema decimale a binario (o qualsiasi base) e viceversa",
  paroleChiave: ["cambio base", "binario", "divisioni successive", "base 2", "base 10", "conversione", "resti"],
  formule: [
    String.raw`10 \to b:\; \text{dividi ripetutamente per } b \text{ e leggi i resti dal basso verso l'alto}`,
    String.raw`b \to 10:\; (c_k \dots c_1 c_0)_b = c_k b^k + \dots + c_1 b + c_0`
  ],
  notaFormula: String.raw`In pratica: da base $10$ a base $b$ si <strong>divide</strong>; da base $b$ a base $10$ si <strong>moltiplica per le potenze di $b$</strong>.`,
  partenza: String.raw`<p>Devi tradurre il numero $19$ nel linguaggio del computer (base $2$, fatta solo di $0$ e $1$), oppure leggere $(243)_5$ nel nostro solito sistema decimale? Ti bastano due tecniche semplicissime e speculari: una usa le divisioni con resto, l'altra somma le potenze della base.</p>`,
  spiegazione: String.raw`<p><strong>Da base $10$ a base $b$ (metodo delle divisioni successive):</strong></p>
<ol>
  <li>Dividi il numero $N$ per la nuova base $b$, segnando sia il quoziente $q$ sia il resto $r$.</li>
  <li>Se $q > 0$, ripeti dividendo il nuovo quoziente $q$ ancora per $b$.</li>
  <li>Fermati quando il quoziente arriva a $0$.</li>
  <li>Leggi tutti i resti ottenuti <strong>al contrario, dall'ultimo al primo</strong> (dal basso verso l'alto): ecco le cifre del numero in base $b$!</li>
</ol>
<p><strong>Da base $b$ a base $10$ (espansione polinomiale):</strong></p>
<p>Scrivi sotto ogni cifra (partendo da destra) le potenze $b^0, b^1, b^2, \dots$, moltiplica ogni cifra per la sua potenza e somma tutto.</p>
<p><em>Esempio lampo con la base $5$:</em></p>
<ul>
  <li>$(243)_5 \to$ base $10$: $2 \cdot 5^2 + 4 \cdot 5^1 + 3 \cdot 5^0 = 50 + 20 + 3 = 73$.</li>
  <li>Controllo inverso $73 \to$ base $5$: $73 = 5 \cdot 14 + \mathbf{3}$, $14 = 5 \cdot 2 + \mathbf{4}$, $2 = 5 \cdot 0 + \mathbf{2}$. Dal basso: $(243)_5$!</li>
</ul>`,
  titoloDimostrazione: "Perché i resti delle divisioni per b danno proprio le cifre al contrario?",
  dimostrazione: [
    {
      titolo: "Immagina di non conoscere ancora le cifre, ma solo la forma del numero",
      testo: String.raw`$$N = c_k b^k + \dots + c_2 b^2 + c_1 b + c_0.$$`
    },
    {
      titolo: "La prima divisione per b fa cadere l'ultima cifra c₀",
      testo: String.raw`Raccogli $b$ da tutti i termini tranne $c_0$: $$N = b \cdot \bigl(c_k b^{k-1} + \dots + c_2 b + c_1\bigr) + c_0.$$ Siccome $0 \le c_0 < b$, per l'unicità della divisione euclidea il primo <strong>resto è esattamente $c_0$</strong> (l'ultima cifra a destra!), e il quoziente è il numero "accorciato" senza $c_0$.`
    },
    {
      titolo: "Ripetendo, stacchi le cifre una dopo l'altra verso sinistra",
      testo: String.raw`Dividendo il nuovo quoziente per $b$ il resto sarà $c_1$, poi $c_2$, e così via fino a $c_k$ (quando il quoziente scende a $0$). Ecco perché il primo resto che trovi è l'ultima cifra e l'ultimo resto è la prima cifra!`
    }
  ],
  esempio: {
    testo: String.raw`Converti $19$ e $5379$ (esempio del quaderno) in base $2$, poi riconverti $(10011)_2$ in base $10$.`,
    svolgimento: String.raw`<p><strong>$19$ in base $2$:</strong></p>
<ul>
  <li>$19 = 2 \cdot 9 + \mathbf{1}$</li>
  <li>$9 = 2 \cdot 4 + \mathbf{1}$</li>
  <li>$4 = 2 \cdot 2 + \mathbf{0}$</li>
  <li>$2 = 2 \cdot 1 + \mathbf{0}$</li>
  <li>$1 = 2 \cdot 0 + \mathbf{1}$</li>
</ul>
<p>Leggendo i resti dal basso verso l'alto: $19 = (10011)_2$.</p>
<p><strong>Verifica inversa $(10011)_2 \to$ base $10$:</strong> $1 \cdot 16 + 0 \cdot 8 + 0 \cdot 4 + 1 \cdot 2 + 1 \cdot 1 = 19$.</p>
<p><strong>$5379$ in base $2$ (svolgimento completo corretto):</strong></p>
<div class="math-table-wrap">
  <table class="math-table">
    <thead>
      <tr><th>Divisione</th><th>Quoziente</th><th>Resto</th></tr>
    </thead>
    <tbody>
      <tr><td>$5379 : 2$</td><td>$2689$</td><td><strong>$1$</strong></td></tr>
      <tr><td>$2689 : 2$</td><td>$1344$</td><td><strong>$1$</strong></td></tr>
      <tr><td>$1344 : 2$</td><td>$672$</td><td><strong>$0$</strong></td></tr>
      <tr><td>$672 : 2$</td><td>$336$</td><td><strong>$0$</strong></td></tr>
      <tr><td>$336 : 2$</td><td>$168$</td><td><strong>$0$</strong></td></tr>
      <tr><td>$168 : 2$</td><td>$84$</td><td><strong>$0$</strong></td></tr>
      <tr><td>$84 : 2$</td><td>$42$</td><td><strong>$0$</strong></td></tr>
      <tr><td>$42 : 2$</td><td>$21$</td><td><strong>$0$</strong></td></tr>
      <tr><td>$21 : 2$</td><td>$10$</td><td><strong>$1$</strong></td></tr>
      <tr><td>$10 : 2$</td><td>$5$</td><td><strong>$0$</strong></td></tr>
      <tr><td>$5 : 2$</td><td>$2$</td><td><strong>$1$</strong></td></tr>
      <tr><td>$2 : 2$</td><td>$1$</td><td><strong>$0$</strong></td></tr>
      <tr><td>$1 : 2$</td><td>$0$</td><td><strong>$1$</strong></td></tr>
    </tbody>
  </table>
</div>
<p>Leggendo i resti dal basso verso l'alto: $5379 = (1010100000011)_2$.</p>
<p><strong>Controllo:</strong> $2^{12} + 2^{10} + 2^8 + 2^1 + 2^0 = 4096 + 1024 + 256 + 2 + 1 = 5379$!</p>`
  },
  attenzione: String.raw`<p>Due errori super comuni (facilissimi da evitare con una verifica finale):</p>
<ul>
  <li>Leggere i resti <strong>dall'alto verso il basso</strong> invece che dal basso verso l'alto!</li>
  <li>Fare un errore di divisione a metà strada o fermarsi prima che il quoziente arrivi a $0$ (negli appunti del quaderno p.14, ad esempio, $2689 : 2$ era stato scritto $1334$ invece di $1344$ e la catena si era interrotta su $10011_2$, che in realtà vale $19$ e non $5379$!).</li>
</ul>
<p>Fai sempre la <strong>prova inversa</strong> con le potenze di $b$: in pochi secondi sai subito se il risultato è giusto.</p>`
});
