window.FORMULARIO_VOCE({
  id: "identita-fibonacci",
  categoria: "algebra",
  sottocategoria: "identita-prodotti",
  titolo: "Identità di Brahmagupta–Fibonacci",
  sottotitolo: "Il prodotto di due somme di quadrati è ancora una somma di quadrati",
  paroleChiave: ["fibonacci", "brahmagupta", "somma di quadrati", "identita", "due modi"],
  formule: [
    String.raw`(a^2 + b^2)(c^2 + d^2) = (ac - bd)^2 + (ad + bc)^2`,
    String.raw`(a^2 + b^2)(c^2 + d^2) = (ac + bd)^2 + (ad - bc)^2`
  ],
  notaFormula: String.raw`Si può scrivere lo stesso prodotto come somma di due quadrati in <strong>due modi diversi</strong>!`,
  partenza: String.raw`<p>Prendi due numeri che si scrivono come somma di due quadrati, per esempio $5 = 1^2 + 2^2$ e $13 = 2^2 + 3^2$. Se li moltiplichi ottieni $5 \cdot 13 = 65$. Anche $65$ si può scrivere come somma di due quadrati? Sì, addirittura in due modi: $65 = 4^2 + 7^2$ e $65 = 8^2 + 1^2$. Non è una coincidenza: ce lo garantisce sempre l'identità di Brahmagupta–Fibonacci.</p>`,
  spiegazione: String.raw`<p>Questa formula dice che moltiplicando una somma di due quadrati per un'altra somma di due quadrati si ottiene <strong>sempre</strong> una somma di due quadrati.</p><p>Per ricordarla facilmente pensa agli accoppiamenti incrociati tra $(a,b)$ e $(c,d)$:</p><ul><li>Metti in una parentesi i prodotti "dritto con dritto" ($ac$ e $bd$) e nell'altra quelli "incrociati" ($ad$ e $bc$).</li><li>Una parentesi ha il segno $-$ e l'altra ha il segno $+$ (non importa quale delle due: infatti esistono entrambe le versioni!).</li></ul>`,
  titoloDimostrazione: "Dimostrazione sviluppando entrambi i lati",
  dimostrazione: [
    {
      titolo: "Passo 1: espandiamo il lato sinistro",
      testo: String.raw`Moltiplichiamo termine per termine: $$(a^2 + b^2)(c^2 + d^2) = a^2c^2 + a^2d^2 + b^2c^2 + b^2d^2$$`
    },
    {
      titolo: "Passo 2: espandiamo la prima versione a destra",
      testo: String.raw`Usiamo la regola del quadrato di binomio su entrambe le parentesi: $$(ac - bd)^2 + (ad + bc)^2 = (a^2c^2 - 2abcd + b^2d^2) + (a^2d^2 + 2abcd + b^2c^2)$$ I due doppi prodotti $-2abcd$ e $+2abcd$ si cancellano e resta esattamente $a^2c^2 + a^2d^2 + b^2c^2 + b^2d^2$.`
    },
    {
      titolo: "Passo 3: espandiamo la seconda versione a destra",
      testo: String.raw`Facciamo la stessa cosa scambiando i segni: $$(ac + bd)^2 + (ad - bc)^2 = (a^2c^2 + 2abcd + b^2d^2) + (a^2d^2 - 2abcd + b^2c^2)$$ Di nuovo $+2abcd$ e $-2abcd$ si annullano, lasciando lo stesso identico risultato: $a^2c^2 + a^2d^2 + b^2c^2 + b^2d^2$.`
    }
  ],
  esempio: {
    testo: String.raw`Scrivi $65$ come somma di due quadrati in due modi diversi partendo da $65 = 5 \cdot 13$.`,
    svolgimento: String.raw`<p>Scriviamo $5 = 1^2 + 2^2$ e $13 = 2^2 + 3^2$, quindi $a=1,\ b=2,\ c=2,\ d=3$.</p><p><strong>Primo modo:</strong> $$(1\cdot 2 - 2\cdot 3)^2 + (1\cdot 3 + 2\cdot 2)^2 = (-4)^2 + 7^2 = 16 + 49 = 65$$</p><p><strong>Secondo modo:</strong> $$(1\cdot 2 + 2\cdot 3)^2 + (1\cdot 3 - 2\cdot 2)^2 = 8^2 + (-1)^2 = 64 + 1 = 65$$ E siccome nei quadrati il segno non conta, le due scritture positive sono $4^2 + 7^2 = 65$ e $8^2 + 1^2 = 65$!</p>`
  },
  attenzione: String.raw`<p>Questa identità è utile anche al contrario quando devi risolvere esercizi di numeri interi o trovare due coppie diverse di quadrati con la stessa somma. Ricorda solo di non mettere il segno $+$ in entrambe le parentesi (o il $-$ in entrambe): i doppi prodotti devono avere segni <strong>opposti</strong> per potersi cancellare!</p>`
});
