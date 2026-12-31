window.FORMULARIO_VOCE({
  id: "teorema-moduli-coprimi",
  categoria: "aritmetica",
  sottocategoria: "aritmetica-modulare",
  titolo: "Teorema dei moduli coprimi",
  sottotitolo: "Spezzare un modulo grande in fattori coprimi per risolvere congruenze difficili",
  paroleChiave: ["moduli coprimi", "teorema cinese", "crt", "182", "13^100", "sistema congruenze", "spezzare modulo"],
  formula: String.raw`\begin{cases} a \equiv b \pmod{k} \\ a \equiv b \pmod{m} \end{cases} \quad \text{e} \quad \operatorname{MCD}(k, m) = 1 \implies a \equiv b \pmod{k \cdot m}`,
  notaFormula: String.raw`Vale anche in senso inverso (sempre!) e si estende a $3$ o più moduli purché siano <strong>coprimi a due a due</strong>.`,
  partenza: String.raw`<p>Calcolare $13^{100} \bmod 182$ direttamente sarebbe un incubo, perché $182$ è un modulo grande e scomodo. Però guarda come si scompone: $182 = 2 \cdot 7 \cdot 13$! Lavorare modulo $2$, modulo $7$ e modulo $13$ separatamente è facilissimo — e il <strong>teorema dei moduli coprimi</strong> (un primo passo verso il <em>Teorema cinese del resto</em>) ci permette poi di riattaccare i pezzi in modo sicuro!</p>`,
  spiegazione: String.raw`<p>Se conosci il resto di un numero $x$ modulo $k$ e il suo resto modulo $m$, e i due moduli <strong>non condividono fattori primi</strong> ($\operatorname{MCD}(k, m) = 1$):</p>
<ul>
  <li><strong>Caso speciale (stesso resto $b$):</strong> se $x \equiv b \pmod k$ e $x \equiv b \pmod m$, allora puoi subito scrivere $x \equiv b \pmod{k \cdot m}$. (Es. $x \equiv 4 \pmod 2$ e $x \equiv 4 \pmod 3 \implies x \equiv 4 \pmod 6$, perché $2$ e $3$ sono coprimi.)</li>
  <li><strong>Caso generale (resti diversi):</strong> il <strong>Teorema cinese del resto</strong> garantisce che il sistema ha comunque un'<em>unica</em> soluzione modulo $k \cdot m$. Per trovarla in fretta, elenca i numeri che soddisfano la prima congruenza (saltando di $k$ in $k$) finché non becchi il primo che soddisfa anche la seconda!</li>
</ul>`,
  titoloDimostrazione: "Perché serve proprio che k e m siano coprimi?",
  dimostrazione: [
    {
      titolo: "Traduci le due congruenze in divisibilità",
      testo: String.raw`Dire $a \equiv b \pmod k$ e $a \equiv b \pmod m$ significa che sia $k$ sia $m$ dividono la stessa differenza $D = a - b$: $$k \mid D \qquad \text{e} \qquad m \mid D.$$`
    },
    {
      titolo: "Usa la condizione MCD(k, m) = 1",
      testo: String.raw`Poiché $k \mid D$, possiamo scrivere $D = k \cdot q$ per qualche intero $q$. Ora sappiamo che anche $m \mid D$, cioè $m \mid (k \cdot q)$. Ma siccome $m$ e $k$ non hanno alcun fattore primo in comune ($\operatorname{MCD}(k,m)=1$), per il Lemma di Euclide tutti i fattori primi di $m$ devono trovarsi dentro $q$: quindi $m \mid q$, cioè $q = m \cdot t$!`
    },
    {
      titolo: "Ricostruisci D = a − b",
      testo: String.raw`Sostituendo $q = mt$ otteniamo $a - b = k \cdot (mt) = (km) \cdot t$, cioè $(km) \mid (a - b)$, che significa esattamente: $$a \equiv b \pmod{k \cdot m}.$$`
    }
  ],
  esempio: {
    testo: String.raw`(Dal quaderno, p.13) Calcola $13^{100} \bmod 182$.`,
    svolgimento: String.raw`<p><strong>Passo 1:</strong> scomponiamo $182$ in fattori primi: $182 = 2 \cdot 91 = 2 \cdot 7 \cdot 13$. I tre numeri sono primi distinti, quindi coprimi a due a due!</p>
<p><strong>Passo 2:</strong> chiamiamo $x = 13^{100}$ e calcoliamolo separatamente nei tre piccoli moduli:</p>
<ul>
  <li><strong>Modulo $2$:</strong> $13 \equiv 1 \implies x \equiv 1^{100} = 1 \pmod 2$.</li>
  <li><strong>Modulo $7$:</strong> $13 = 2 \cdot 7 - 1 \equiv -1 \implies x \equiv (-1)^{100} = 1 \pmod 7$ (perché $100$ è pari!).</li>
  <li><strong>Modulo $13$:</strong> $13 \equiv 0 \implies x \equiv 0^{100} = 0 \pmod{13}$.</li>
</ul>
<p><strong>Passo 3:</strong> uniamo le prime due congruenze! Poiché $x \equiv 1 \pmod 2$ e $x \equiv 1 \pmod 7$ hanno lo stesso resto $1$ e $\operatorname{MCD}(2,7)=1$, il teorema dà subito:</p>
<p>$$x \equiv 1 \pmod{14}.$$</p>
<p><strong>Passo 4:</strong> ora dobbiamo trovare l'unico $x$ tra $0$ e $181$ che verifica sia $x \equiv 1 \pmod{14}$ sia $x \equiv 0 \pmod{13}$. Elenchiamo i numeri del tipo $14t + 1$ finché non troviamo un multiplo di $13$:</p>
<p>$$1,\; 15,\; 29,\; 43,\; 57,\; 71,\; 85,\; 99,\; 113,\; 127,\; 141,\; 155,\; \mathbf{169}.$$</p>
<p>Ci fermiamo a $169$ perché $169 = 13 \cdot 13$ è multiplo di $13$! (Scorciatoia algebrica super furba: $14t + 1 \equiv t + 1 \equiv 0 \pmod{13} \implies t = 12 \implies x = 14 \cdot 12 + 1 = 169$.)</p>
<p><strong>Conclusione:</strong> poiché $14$ e $13$ sono coprimi e $14 \cdot 13 = 182$, la soluzione modulo $182$ è unica: $$13^{100} \equiv \mathbf{169} \pmod{182}.$$</p>`
  },
  attenzione: String.raw`<p><strong>Non dimenticare mai il controllo $\operatorname{MCD}(k, m) = 1$!</strong> Se i due moduli condividono fattori non puoi moltiplicarli: per esempio $x = 6$ soddisfa sia $x \equiv 0 \pmod 2$ sia $x \equiv 0 \pmod 6$, ma non è affatto congruo a $0$ modulo $2 \cdot 6 = 12$! Quando non sono coprimi vale solo modulo $\operatorname{mcm}(k, m)$.</p>
<p>Un piccolo check anche sull'elenco del quaderno p.13: saltava per distrazione i numeri $71$ e $141$ nella progressione $+14$, ma il risultato finale $169$ ($= 14 \cdot 12 + 1 = 13^2$) è perfettamente giusto!</p>`
});
