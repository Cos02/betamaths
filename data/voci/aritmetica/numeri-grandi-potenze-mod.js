window.FORMULARIO_VOCE({
  id: "numeri-grandi-potenze-mod",
  categoria: "aritmetica",
  sottocategoria: "aritmetica-modulare",
  titolo: "Numeri enormi e grandi potenze modulo m",
  sottotitolo: "Tre trucchi pratici per calcolare il resto di potenze con esponenti giganti",
  paroleChiave: ["grandi potenze", "3^33+8^33", "7^13 mod 100", "ciclo potenze", "resto 1", "fermat", "eulero"],
  formule: [
    String.raw`a \equiv -b \pmod{m} \implies a^n + b^n \equiv 0 \pmod{m} \quad (\text{se } n \text{ è dispari})`,
    String.raw`a^d \equiv 1 \pmod{m} \implies a^{dq + r} = (a^d)^q \cdot a^r \equiv a^r \pmod{m}`
  ],
  notaFormula: String.raw`Il segreto è cercare un piccolo esponente $d$ che faccia dare resto $1$ (o $-1$) alla potenza $a^d$, così tutto il resto crolla!`,
  partenza: String.raw`<p>Come si trovano le ultime due cifre di $7^{13}$ (cioè $7^{13} \bmod 100$), oppure come si dimostra che $3^{33} + 8^{33}$ è divisibile per $11$? Nessuna calcolatrice tascabile riesce a contenere potenze così grandi, ma con i tre trucchi dell'aritmetica modulare le risolvi in pochi secondi su un angolo del quaderno!</p>`,
  spiegazione: String.raw`<p>Ecco le tre strategie fondamentali (tutte riprese dal quaderno p.12):</p>
<ol>
  <li><strong>Sottrarre o aggiungere multipli comodi di $m$:</strong> per ridurre un numero molto grande come $573\,944 \bmod 6$, sottrai pezzi evidenti che sono multipli di $6$ (per esempio $570\,000$ è pari e $5+7=12$ divisibile per $3$, quindi è multiplo di $6$! Oppure $573\,942 = 6 \cdot 95\,657$): resta $573\,944 - 573\,942 = 2 \pmod 6$.</li>
  <li><strong>Usare il resto negativo (fantastico per somme di potenze):</strong> se due basi sommano $m$ (es. $3 + 8 = 11$), allora una è congrua all'opposto dell'altra ($8 \equiv -3 \pmod{11}$). Con esponente <em>dispari</em> le potenze si annullano subito!</li>
  <li><strong>Cercare la potenza che dà resto $1$ (o $-1$):</strong> calcola in fila $a^1, a^2, a^3, \dots \pmod m$ finché non trovi un esponente $d$ con $a^d \equiv 1 \pmod m$ (oppure $-1$). Poi spezza l'esponente grande come $dq + r$ e sostituisci $(a^d)^q \equiv 1^q = 1$!</li>
</ol>
<p><em>Strumenti extra (dalle Integrazioni):</em> quando il modulo è un numero primo $p$ che non divide $a$, il <strong>Piccolo Teorema di Fermat</strong> garantisce subito $a^{p-1} \equiv 1 \pmod p$ (es. $2^{10} \equiv 1 \pmod{11}$). In generale, se $\operatorname{MCD}(a, m) = 1$, il <strong>Teorema di Eulero</strong> garantisce $a^{\varphi(m)} \equiv 1 \pmod m$, dove $\varphi(m)$ conta i numeri da $1$ a $m$ coprimi con $m$.</p>`,
  titoloDimostrazione: "Come funziona la riduzione usando un blocco aᵈ ≡ 1 (mod m)?",
  dimostrazione: [
    {
      titolo: "Dividi l'esponente grande n per d",
      testo: String.raw`Scrivi la divisione con resto: $n = d \cdot q + r$ (con $0 \le r < d$).`
    },
    {
      titolo: "Applica le proprietà delle potenze",
      testo: String.raw`$$a^n = a^{dq + r} = a^{dq} \cdot a^r = (a^d)^q \cdot a^r.$$`
    },
    {
      titolo: "Sostituisci aᵈ ≡ 1 (mod m)",
      testo: String.raw`$$(a^d)^q \cdot a^r \equiv 1^q \cdot a^r = a^r \pmod m.$$ E se invece trovi $a^d \equiv -1 \pmod m$, ancora più comodo: sostituisci $(-1)^q$, che vale $+1$ se $q$ è pari e $-1$ se $q$ è dispari!`
    }
  ],
  esempio: {
    testo: String.raw`(Dal quaderno) Calcola $(3^{33} + 8^{33}) \bmod 11$ e trova $7^{13} \bmod 100$ (cioè le ultime due cifre di $7^{13}$).`,
    svolgimento: String.raw`<p><strong>Esempio 1: $(3^{33} + 8^{33}) \bmod 11$</strong></p>
<p>Osserviamo che $8 = 11 - 3$, quindi $8 \equiv -3 \pmod{11}$. Sostituiamo nella potenza:</p>
<p>$$3^{33} + 8^{33} \equiv 3^{33} + (-3)^{33} \pmod{11}.$$</p>
<p>Poiché $33$ è <strong>dispari</strong>, $(-3)^{33} = -3^{33}$, quindi:</p>
<p>$$3^{33} - 3^{33} = \mathbf{0} \pmod{11}.$$ Dunque $3^{33} + 8^{33}$ è esattamente divisibile per $11$!</p>
<p><strong>Esempio 2: $7^{13} \bmod 100$</strong></p>
<p>Costruiamo la tabella delle prime potenze di $7$ modulo $100$:</p>
<div class="math-table-wrap">
  <table class="math-table">
    <thead><tr><th>$n$</th><th>$7^n$</th><th>Resto $\bmod 100$</th></tr></thead>
    <tbody>
      <tr><td>$1$</td><td>$7$</td><td>$7$</td></tr>
      <tr><td>$2$</td><td>$49$</td><td>$49$</td></tr>
      <tr><td>$3$</td><td>$343$</td><td>$43$</td></tr>
      <tr><td>$4$</td><td>$2401$</td><td><strong>$1$</strong></td></tr>
    </tbody>
  </table>
</div>
<p>Trovato! $7^4 = 2401 \equiv 1 \pmod{100}$. Ora riscriviamo $7^{13}$ usando blocchi da $4$:</p>
<p>$$7^{13} = 7^{1 + 12} = 7^1 \cdot (7^4)^3 \equiv 7 \cdot 1^3 = \mathbf{7} \pmod{100}.$$ Quindi $7^{13}$ finisce con le cifre $07$!</p>`
  },
  attenzione: String.raw`<p>Occhio al segno quando usi $-b$ o $-1$: <strong>$(-1)^{\text{pari}} = +1$</strong>, mentre <strong>$(-1)^{\text{dispari}} = -1$</strong>! Se nell'esempio $3^{33} + 8^{33}$ l'esponente fosse stato pari (tipo $32$), avresti ottenuto $3^{32} + 3^{32} = 2 \cdot 3^{32}$, che <em>non</em> fa zero!</p>
<p>Per calcolare l'ultima cifra di un numero basta lavorare modulo $10$; per le ultime due cifre modulo $100$.</p>`
});
