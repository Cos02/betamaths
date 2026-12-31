window.FORMULARIO_VOCE({
  id: "congruenze-modulo",
  categoria: "aritmetica",
  sottocategoria: "aritmetica-modulare",
  titolo: "Congruenze modulo m",
  sottotitolo: "L'aritmetica dell'orologio: quando due numeri hanno lo stesso resto",
  paroleChiave: ["congruenza", "modulo", "mod", "resto", "orologio", "resti negativi", "equiv"],
  formula: String.raw`a \equiv b \pmod{m} \iff m \mid (a - b)`,
  notaFormula: String.raw`Si legge: "$a$ è congruo a $b$ modulo $m$" (con $m$ intero positivo). Equivale a dire che $a$ e $b$ danno lo <strong>stesso resto</strong> se divisi per $m$.`,
  partenza: String.raw`<p>Guarda un orologio analogico: se adesso sono le $10$ e passano $4$ ore, che ore sono? Non dici «le $14$», dici <strong>«le $2$»</strong>! Sull'orologio da $12$ ore i numeri $2$, $14$ e $26$ indicano tutti la stessa posizione delle lancette, perché "ripartono da capo" ogni $12$ ore. In matematica questa aritmetica a giro si chiama <strong>aritmetica modulare</strong> e si scrive $14 \equiv 2 \pmod{12}$.</p>`,
  spiegazione: String.raw`<p>Come riportato negli appunti del quaderno, esistono <strong>due definizioni equivalenti</strong> di congruenza modulo $m$:</p>
<ol>
  <li><strong>Definizione con il resto:</strong> $a \equiv b \pmod{m}$ se e solo se $a$ e $b$, divisi per $m$, danno lo <strong>stesso resto</strong>. (Es. $49 \equiv 1 \pmod{24}$ perché $49 = 2 \cdot 24 + 1$ e $1 = 0 \cdot 24 + 1$.)</li>
  <li><strong>Definizione con la differenza:</strong> $a \equiv b \pmod{m}$ se e solo se <strong>$m$ divide $(a - b)$</strong>. (Es. $49 - 1 = 48$, divisibile per $24$.)</li>
</ol>
<p><strong>Come funzionano i numeri negativi?</strong> La seconda definizione è comodissima anche per i negativi! Per trovare il resto positivo (tra $0$ e $m - 1$) di un numero negativo, basta <strong>aggiungere $m$</strong> (o un multiplo di $m$) finché non diventa positivo:</p>
<p>$$-3 \equiv -3 + 8 = 5 \pmod{8}.$$</p>
<p>Controlla con la differenza: $5 - (-3) = 8$, che è multiplo di $8$! In pratica «tre ore prima di mezzanotte» e «cinque ore dopo le quattro» non c'entrano: su una ruota da $8$ spicchi, fare $3$ passi indietro ti porta sullo stesso spicchio di fare $5$ passi avanti.</p>`,
  titoloDimostrazione: "Perché le due definizioni dicono esattamente la stessa cosa?",
  dimostrazione: [
    {
      titolo: "Scrivi le divisioni con resto di a e di b per m",
      testo: String.raw`Per la divisione euclidea esistono quozienti $q_1, q_2$ e resti $r_1, r_2$ tali che: $$a = q_1 m + r_1, \qquad b = q_2 m + r_2, \qquad \text{con } 0 \le r_1, r_2 < m.$$`
    },
    {
      titolo: "Calcola la differenza a − b",
      testo: String.raw`$$a - b = (q_1 - q_2)m + (r_1 - r_2).$$ Il primo pezzo $(q_1 - q_2)m$ è sempre un multiplo di $m$. Quindi $m$ divide $a - b$ <strong>se e solo se</strong> $m$ divide $(r_1 - r_2)$.`
    },
    {
      titolo: "Guarda quanto può valere r₁ − r₂",
      testo: String.raw`Poiché sia $r_1$ sia $r_2$ stanno tra $0$ e $m - 1$, la loro differenza sta strettamente tra $-m$ e $+m$. L'<strong>unico</strong> multiplo di $m$ strettamente compreso tra $-m$ e $+m$ è $0$! Dunque: $$m \mid (r_1 - r_2) \iff r_1 - r_2 = 0 \iff r_1 = r_2.$$`
    }
  ],
  esempio: {
    testo: String.raw`Verifica le congruenze $2 \equiv 14 \pmod{12}$, $49 \equiv 1 \pmod{24}$ e trova il resto positivo di $-3$ modulo $8$ e di $-25$ modulo $7$.`,
    svolgimento: String.raw`<ul>
  <li><strong>$2 \equiv 14 \pmod{12}$:</strong> $2 : 12 = 0$ con resto $2$, e $14 : 12 = 1$ con resto $2$. Oppure $14 - 2 = 12$, divisibile per $12$ → <strong>vero!</strong></li>
  <li><strong>$49 \equiv 1 \pmod{24}$:</strong> $49 - 1 = 48 = 2 \cdot 24$, divisibile per $24$ → <strong>vero!</strong></li>
  <li><strong>$-3 \pmod{8}$:</strong> aggiungiamo $8$: $-3 + 8 = 5$. Quindi $-3 \equiv \mathbf{5} \pmod{8}$ (e infatti $5 - (-3) = 8$).</li>
  <li><strong>$-25 \pmod{7}$:</strong> aggiungiamo $4 \cdot 7 = 28$ (il primo multiplo di $7$ che supera $25$): $-25 + 28 = 3$. Quindi $-25 \equiv \mathbf{3} \pmod{7}$ (verifica: $3 - (-25) = 28 = 4 \cdot 7$).</li>
</ul>`
  },
  attenzione: String.raw`<p>Usa il simbolo <strong>$\equiv$</strong> (tre stanghette) e non $=$ quando scrivi una congruenza: $14$ non è uguale a $2$, ma è <em>congruo</em> a $2$ modulo $12$.</p>
<p>Ricorda che il <strong>resto standard</strong> (quello "ufficiale" della divisione) è sempre compreso tra $0$ e $m - 1$: scrivere $-3 \equiv 5 \pmod{8}$ è verissimo e utilissimo nei calcoli intermedi, ma se un esercizio chiede «il resto della divisione per $8$», rispondi sempre $5$ (non $-3$!).</p>`
});
