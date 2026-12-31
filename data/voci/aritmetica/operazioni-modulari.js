window.FORMULARIO_VOCE({
  id: "operazioni-modulari",
  categoria: "aritmetica",
  sottocategoria: "aritmetica-modulare",
  titolo: "Operazioni con i moduli",
  sottotitolo: "Sostituire ogni numero col suo resto prima di sommare, sottrarre, moltiplicare o elevare",
  paroleChiave: ["operazioni modulari", "somma modulo", "prodotto modulo", "potenza modulo", "mod 6", "resti"],
  formule: [
    String.raw`a \equiv a',\; b \equiv b' \pmod{m} \implies a \pm b \equiv a' \pm b' \pmod{m}`,
    String.raw`a \cdot b \equiv a' \cdot b' \pmod{m}, \qquad a^k \equiv (a')^k \pmod{m} \quad (k \in \mathbb{N})`
  ],
  notaFormula: String.raw`Puoi sostituire la <strong>base</strong> di una somma, differenza, prodotto o potenza con qualsiasi numero a essa congruo modulo $m$ (anche negativo!).`,
  partenza: String.raw`<p>Se devi trovare il resto modulo $6$ di $9^3 + 19^4 - 27^2 + 7 \cdot 61$, calcolare $19^4 = 130\,321$ a mano sarebbe una follia. La magia dell'aritmetica modulare è che puoi <strong>ridurre subito ogni numero al suo resto modulo $6$</strong> prima di fare qualsiasi operazione, trasformando quel mostro in conti da scuola elementare!</p>`,
  spiegazione: String.raw`<p>Le operazioni che «rispettano» il modulo $m$ (cioè ti danno lo stesso resto sia che riduci prima sia che riduci alla fine) sono:</p>
<ul>
  <li><strong>Addizione:</strong> $(a + b) \bmod m$ si può calcolare sommando i resti di $a$ e $b$.</li>
  <li><strong>Sottrazione:</strong> $(a - b) \bmod m$ si può calcolare sottraendo i resti (se viene negativo, aggiungi $m$).</li>
  <li><strong>Moltiplicazione:</strong> $(a \cdot b) \bmod m$ si può calcolare moltiplicando i resti.</li>
  <li><strong>Potenza (con esponente intero non negativo $k$):</strong> la potenza è solo una moltiplicazione ripetuta, quindi puoi ridurre la <em>base</em> $a$ prima di elevare a $k$!</li>
</ul>
<p>In più, ogni volta che durante i calcoli compare un numero più grande di $m$ (o vicino a $m$, come $5 \equiv -1 \pmod 6$), puoi ridurlo di nuovo in qualsiasi momento per tenere i numeri sempre minuscoli.</p>`,
  titoloDimostrazione: "Perché si possono sostituire i numeri coi loro resti?",
  dimostrazione: [
    {
      titolo: "Scrivi a e b partendo dai loro sostituti a' e b'",
      testo: String.raw`Dire $a \equiv a' \pmod m$ e $b \equiv b' \pmod m$ significa che esistono interi $k$ e $h$ tali che: $$a = a' + km, \qquad b = b' + hm.$$`
    },
    {
      titolo: "Controlla somma e differenza",
      testo: String.raw`$$a \pm b = (a' \pm b') + (k \pm h)m.$$ Il secondo pezzo è un multiplo di $m$, quindi la differenza tra $a \pm b$ e $a' \pm b'$ è divisibile per $m$: cioè $a \pm b \equiv a' \pm b' \pmod m$!`
    },
    {
      titolo: "Controlla il prodotto (e quindi le potenze)",
      testo: String.raw`Espandendo il prodotto: $$a \cdot b = (a' + km)(b' + hm) = a'b' + \underbrace{(a'h + b'k + khm)}_{\text{intero}} \cdot m.$$ Anche qui tutto ciò che si aggiunge ad $a'b'$ è un multiplo di $m$, quindi $a \cdot b \equiv a'b' \pmod m$. Applicando questa proprietà $k$ volte a $a \cdot a \cdots a$, ottieni subito $a^k \equiv (a')^k \pmod m$!`
    }
  ],
  esempio: {
    testo: String.raw`(Dal quaderno) Calcola $(9^3 + 19^4 - 27^2 + 7 \cdot 61) \bmod 6$.`,
    svolgimento: String.raw`<p><strong>Passo 1:</strong> riduciamo ogni singolo numero modulo $6$:</p>
<ul>
  <li>$9 = 1 \cdot 6 + 3 \implies 9 \equiv 3 \pmod 6$</li>
  <li>$19 = 3 \cdot 6 + 1 \implies 19 \equiv 1 \pmod 6$</li>
  <li>$27 = 4 \cdot 6 + 3 \implies 27 \equiv 3 \pmod 6$</li>
  <li>$7 = 1 \cdot 6 + 1 \implies 7 \equiv 1 \pmod 6$</li>
  <li>$61 = 10 \cdot 6 + 1 \implies 61 \equiv 1 \pmod 6$</li>
</ul>
<p><strong>Passo 2:</strong> sostituiamo dentro l'espressione:</p>
<p>$$(9^3 + 19^4 - 27^2 + 7 \cdot 61) \equiv 3^3 + 1^4 - 3^2 + 1 \cdot 1 = 27 + 1 - 9 + 1 \pmod 6.$$</p>
<p><strong>Passo 3:</strong> riduciamo ancora modulo $6$ ($27 \equiv 3$ e $9 \equiv 3$, oppure sommiamo prima $27 + 1 - 9 + 1 = 20$):</p>
<p>$$3 + 1 - 3 + 1 = 2 \equiv \mathbf{2} \pmod 6 \quad (\text{stesso risultato di } 20 = 3 \cdot 6 + 2!).$$</p>
<p>(Verifica esatta: $9^3 + 19^4 - 27^2 + 7\cdot 61 = 729 + 130\,321 - 729 + 427 = 130\,748 = 21\,791 \cdot 6 + 2$!)</p>`
  },
  attenzione: String.raw`<p>Due divieti fondamentali da ricordare sempre:</p>
<ul>
  <li><strong>NON ridurre l'esponente modulo $m$!</strong> Per esempio, $2^4 = 16 \equiv 1 \pmod 3$, ma se riducessi l'esponente $4 \equiv 1 \pmod 3$ otterresti $2^1 = 2 \not\equiv 1 \pmod 3$! Si riduce solo la <em>base</em>.</li>
  <li><strong>NON dividere con leggerezza:</strong> per esempio $2 \cdot 1 \equiv 2 \cdot 4 \pmod 6$ è vero ($2 \equiv 8$), ma se tagliassi il $2$ otterresti $1 \equiv 4 \pmod 6$, che è falso! Si può semplificare un fattore $c$ solo quando $\operatorname{MCD}(c, m) = 1$ (altrimenti devi dividere per $\operatorname{MCD}(c,m)$ anche il modulo $m$!).</li>
</ul>`
});
