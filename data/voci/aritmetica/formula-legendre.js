window.FORMULARIO_VOCE({
  id: "formula-legendre",
  categoria: "aritmetica",
  sottocategoria: "divisori-fattoriali",
  titolo: "Formula di Legendre",
  sottotitolo: "Quante volte un numero primo p compare dentro n!",
  paroleChiave: ["legendre", "fattoriale", "n!", "esponente primo", "valutazione p-adica", "parte intera", "47!"],
  formula: String.raw`v_p(n!) = \sum_{k \ge 1} \left\lfloor \frac{n}{p^k} \right\rfloor = \left\lfloor \frac{n}{p} \right\rfloor + \left\lfloor \frac{n}{p^2} \right\rfloor + \left\lfloor \frac{n}{p^3} \right\rfloor + \dots`,
  notaFormula: String.raw`Qui $p$ deve essere un <strong>numero primo</strong> e $\lfloor x \rfloor$ è la parte intera per difetto (butti via la virgola). La somma si ferma appena $p^k > n$.`,
  partenza: String.raw`<p>Ricorda che il fattoriale $n!$ è il prodotto $1 \cdot 2 \cdot 3 \cdots n$. Se qualcuno ti chiede «$47!$ è divisibile per $8^9$?», di sicuro non puoi moltiplicare tutti i numeri fino a $47$ (viene un mostro da $60$ cifre!). La <strong>formula di Legendre</strong> conta esattamente quante volte un numero primo $p$ compare nella scomposizione di $n!$.</p>`,
  spiegazione: String.raw`<p>Immagina di mettere in fila i numeri da $1$ a $n$ e voler contare quanti fattori $p$ portano in totale:</p>
<ul>
  <li>I multipli di $p$ (cioè $\lfloor n/p \rfloor$ numeri) ti danno almeno un fattore $p$ ciascuno.</li>
  <li>Ma i multipli di $p^2$ (cioè $\lfloor n/p^2 \rfloor$ numeri) hanno un <em>secondo</em> fattore $p$ extra!</li>
  <li>I multipli di $p^3$ (cioè $\lfloor n/p^3 \rfloor$ numeri) ti regalano un <em>terzo</em> fattore $p$ extra, e così via finché $p^k$ non supera $n$.</li>
</ul>
<p><strong>Trucco super veloce per il calcolo a mente:</strong> ogni nuovo addendo è semplicemente la parte intera dell'addendo <em>precedente</em> diviso ancora per $p$! Per esempio per $p=2$ e $n=47$: $47:2 = 23$, $23:2 = 11$, $11:2 = 5$, $5:2 = 2$, $2:2 = 1$, $1:2 = 0$ (stop!). Somma: $23+11+5+2+1 = 42$.</p>
<p>E se devi controllare la divisibilità per una potenza di un numero <strong>non primo</strong> (come $8^9$ o $6^9$), scomponilo prima in fattori primi: $8^9 = 2^{27}$ e $6^9 = 2^9 \cdot 3^9$!</p>`,
  titoloDimostrazione: "Perché non si contano doppi i multipli di p²?",
  dimostrazione: [
    {
      titolo: "Immagina di dare un gettone alla volta",
      testo: String.raw`Chiedi a tutti i numeri da $1$ a $n$ di posare un gettone sul tavolo se sono multipli di $p$. Quanti gettoni arrivano? Esattamente $\lfloor n/p \rfloor$. Ora però un numero come $p^2$ aveva <em>due</em> fattori $p$, ma ha messo sul tavolo un solo gettone.`
    },
    {
      titolo: "Secondo giro per i multipli di p²",
      testo: String.raw`Adesso chiedi ai multipli di $p^2$ di mettere un altro gettone (solo uno a testa!). Ne arrivano $\lfloor n/p^2 \rfloor$: ora i multipli di $p^2$ hanno versato $1 + 1 = 2$ gettoni esatti, mentre i multipli semplici di $p$ ne hanno ancora $1$.`
    },
    {
      titolo: "Ripeti per p³, p⁴, ...",
      testo: String.raw`Al $k$-esimo giro ogni multiplo di $p^k$ versa il suo $k$-esimo gettone, aggiungendo $\lfloor n/p^k \rfloor$. Così un numero in cui $p$ compare esattamente $e$ volte versa esattamente $1$ gettone nei primi $e$ giri, cioè $e$ gettoni in totale! Il totale di tutti i gettoni è dunque l'esponente esatto $v_p(n!)$.`
    }
  ],
  esempio: {
    testo: String.raw`(Dal quaderno) Verifica se $47!$ è divisibile per $8^9$ e se $47!$ è divisibile per $6^9$.`,
    svolgimento: String.raw`<p><strong>Domanda 1: $47!$ è divisibile per $8^9$?</strong></p>
<p>Prima trasformiamo in base prima: $8^9 = (2^3)^9 = 2^{27}$. Ci basta sapere se $47!$ contiene almeno $27$ fattori $2$. Applichiamo Legendre con $p = 2$ e $n = 47$:</p>
<p>$$v_2(47!) = \left\lfloor \frac{47}{2} \right\rfloor + \left\lfloor \frac{47}{4} \right\rfloor + \left\lfloor \frac{47}{8} \right\rfloor + \left\lfloor \frac{47}{16} \right\rfloor + \left\lfloor \frac{47}{32} \right\rfloor = 23 + 11 + 5 + 2 + 1 = 42.$$</p>
<p>Poiché $42 \ge 27$, <strong>sì</strong>: $47!$ è divisibile per $8^9$ (anzi, è divisibile addirittura fino a $8^{14}$, visto che $\lfloor 42/3 \rfloor = 14$!).</p>
<p><strong>Domanda 2: $47!$ è divisibile per $6^9$?</strong></p>
<p>Scomponiamo: $6^9 = 2^9 \cdot 3^9$. Dobbiamo avere almeno $9$ fattori $2$ e almeno $9$ fattori $3$. Sappiamo già che $v_2(47!) = 42 \ge 9$. Calcoliamo $v_3(47!)$:</p>
<p>$$v_3(47!) = \left\lfloor \frac{47}{3} \right\rfloor + \left\lfloor \frac{47}{9} \right\rfloor + \left\lfloor \frac{47}{27} \right\rfloor = 15 + 5 + 1 = 21.$$</p>
<p>Poiché $21 \ge 9$ e $42 \ge 9$, <strong>sì</strong>: $47!$ è divisibile per $6^9$ (anzi fino a $6^{21}$!).</p>`
  },
  attenzione: String.raw`<p><strong>Errore mortale da evitare:</strong> la formula di Legendre funziona <strong>solo se $p$ è un numero primo</strong>! Non scrivere mai $\lfloor 47/8 \rfloor + \lfloor 47/64 \rfloor$ per cercare la potenza di $8$, perché così ti perdi i fattori $2$ che si uniscono tra loro (come $2 \cdot 4 = 8$)! Scomponi sempre in numeri primi prima di applicare Legendre.</p>`
});
