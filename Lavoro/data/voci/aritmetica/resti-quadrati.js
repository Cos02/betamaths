window.FORMULARIO_VOCE({
  id: "resti-quadrati",
  categoria: "aritmetica",
  sottocategoria: "aritmetica-modulare",
  titolo: "Resti possibili di un quadrato",
  sottotitolo: "Un quadrato perfetto non può lasciare qualsiasi resto: ecco il filtro modulo 3, 4, 5, 8 e 30",
  paroleChiave: ["resti quadrati", "residui quadratici", "quadrato perfetto", "mod 3", "mod 4", "mod 8", "mod 30", "57^2"],
  formule: [
    String.raw`n \equiv r \pmod{m} \implies n^2 \equiv r^2 \pmod{m}`,
    String.raw`(30q + r)^2 \equiv r^2 \pmod{30}`
  ],
  notaFormula: String.raw`In particolare: $n^2 \equiv 0, 1 \pmod 3$ e $n^2 \equiv 0, 1 \pmod 4$.`,
  partenza: String.raw`<p>Se ti chiedono «$2023$ può essere la somma di due quadrati perfetti?», non serve provare tutte le coppie fino a $45$! Basta guardare il resto modulo $4$: un quadrato perfetto diviso per $4$ lascia <strong>solo resto $0$ oppure $1$</strong> (mai $2$, mai $3$). È uno degli strumenti più potenti per dimostrare che certe equazioni non hanno soluzioni intere!</p>`,
  spiegazione: String.raw`<p>Per scoprire quali resti può lasciare $n^2$ modulo $m$, non devi controllare infiniti numeri: ti basta elevare al quadrato solo i possibili resti $r = 0, 1, 2, \dots, m - 1$ e ridurli modulo $m$!</p>
<div class="math-table-wrap">
  <table class="math-table">
    <thead>
      <tr><th>Modulo $m$</th><th>Quadrati dei resti $r^2 \bmod m$</th><th>Resti possibili di $n^2$</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>$3$</strong></td>
        <td>$0^2=0,\; 1^2=1,\; 2^2=4\equiv 1$</td>
        <td><strong>$0,\; 1$</strong> (mai $2$)</td>
      </tr>
      <tr>
        <td><strong>$4$</strong></td>
        <td>$0^2=0,\; 1^2=1,\; 2^2=4\equiv 0,\; 3^2=9\equiv 1$</td>
        <td><strong>$0,\; 1$</strong> (mai $2, 3$)</td>
      </tr>
      <tr>
        <td><strong>$5$</strong></td>
        <td>$0^2=0,\; 1^2=1,\; 2^2=4,\; 3^2=9\equiv 4,\; 4^2=16\equiv 1$</td>
        <td><strong>$0,\; 1,\; 4$</strong> (mai $2, 3$)</td>
      </tr>
      <tr>
        <td><strong>$8$</strong></td>
        <td>$0^2=0,\; 1^2=1,\; 2^2=4,\; 3^2\equiv 1,\; 4^2\equiv 0,\; 5^2\equiv 1,\; 6^2\equiv 4,\; 7^2\equiv 1$</td>
        <td><strong>$0,\; 1,\; 4$</strong> (dispari: sempre $1$!)</td>
      </tr>
    </tbody>
  </table>
</div>
<p>E lo stesso trucco vale anche per moduli grandi come $m = 30$ (riportato nel quaderno p.30): se vuoi trovare il resto di $57^2$ diviso $30$, scrivi $57 = 30q + r$, butta via la parte $30q$ e fai solo $r^2 \bmod 30$!</p>`,
  titoloDimostrazione: "Perché (mq + r)² dà sempre lo stesso resto di r² modulo m?",
  dimostrazione: [
    {
      titolo: "Scrivi il numero n tramite la divisione per m",
      testo: String.raw`$$n = m q + r \qquad (q \in \mathbb{Z},\; 0 \le r < m).$$`
    },
    {
      titolo: "Sviluppa il quadrato di binomio",
      testo: String.raw`$$n^2 = (mq + r)^2 = m^2 q^2 + 2mqr + r^2 = m \cdot \bigl(mq^2 + 2qr\bigr) + r^2.$$`
    },
    {
      titolo: "Elimina il multiplo di m",
      testo: String.raw`Nel caso $m = 30$ del quaderno viene $(30q + r)^2 = 900q^2 + 60qr + r^2 = 30(30q^2 + 2qr) + r^2$. Siccome il primo blocco è sempre multiplo di $30$, il resto di $n^2$ modulo $30$ coincide sempre con il resto di $r^2$ modulo $30$!`
    }
  ],
  esempio: {
    testo: String.raw`1) Calcola il resto di $57^2$ diviso $30$ (esempio del quaderno).<br>2) Dimostra che $2023$ non si può scrivere come somma di due quadrati perfetti.`,
    svolgimento: String.raw`<p><strong>1) Resto di $57^2$ modulo $30$:</strong></p>
<p>Dividiamo $57$ per $30$: $57 = 1 \cdot 30 + 27$, quindi $r = 27$. Allora:</p>
<p>$$57^2 = (1 \cdot 30 + 27)^2 \equiv 27^2 = 729 = 24 \cdot 30 + 9 \equiv \mathbf{9} \pmod{30}.$$</p>
<p><em>Scorciatoia col resto negativo:</em> $27 \equiv -3 \pmod{30}$, quindi $57^2 \equiv (-3)^2 = \mathbf{9} \pmod{30}$ in un solo secondo! (Verifica: $57^2 = 3249 = 108 \cdot 30 + 9$.)</p>
<p><strong>2) $2023 = a^2 + b^2$ ha soluzioni intere?</strong></p>
<p>Guardiamo tutto modulo $4$: $2023 = 4 \cdot 505 + 3 \equiv 3 \pmod 4$. D'altra parte, sia $a^2$ sia $b^2$ possono valere solo $0$ o $1 \pmod 4$. Sommandone due possiamo ottenere solo:</p>
<ul>
  <li>$0 + 0 = 0$</li>
  <li>$0 + 1 = 1$</li>
  <li>$1 + 1 = 2$</li>
</ul>
<p>Non possiamo <strong>mai</strong> ottenere $3 \pmod 4$! Quindi $2023$ non può essere somma di due quadrati perfetti.</p>`
  },
  attenzione: String.raw`<p>Attenzione alla direzione della freccia: se un numero dà resto $1$ modulo $4$ (come $21$), <strong>non è detto</strong> che sia un quadrato perfetto! Questo è un <em>filtro per scartare</em> i numeri impossibili: «resto diverso da $0,1$ modulo $4 \implies$ sicuramente non è un quadrato». Però un resto valido da solo non basta a garantire che lo sia.</p>`
});
