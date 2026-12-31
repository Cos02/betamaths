window.FORMULARIO_VOCE({
  id: "prodotti-notevoli-base",
  categoria: "algebra",
  sottocategoria: "identita-prodotti",
  titolo: "Prodotti notevoli di base",
  sottotitolo: "Quadrato di binomio, somma per differenza e cubo di binomio",
  paroleChiave: ["prodotti notevoli", "quadrato di binomio", "somma per differenza", "cubo di binomio", "a+b"],
  formule: [
    String.raw`(a \pm b)^2 = a^2 \pm 2ab + b^2`,
    String.raw`(a + b)(a - b) = a^2 - b^2`,
    String.raw`(a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3`
  ],
  notaFormula: String.raw`Il simbolo $\pm$ significa che puoi scegliere il segno $+$ oppure il segno $-$: nel cubo di binomio, se usi il $-$, i segni si alternano: $+,\ -,\ +,\ -$.`,
  partenza: String.raw`<p>Quando moltiplichi due parentesi tra loro, dovresti fare ogni termine della prima per ogni termine della seconda. I <strong>prodotti notevoli</strong> sono semplicemente delle scorciatoie già calcolate una volta per tutte per le moltiplicazioni che capitano più spesso.</p><p>Funzionano con qualsiasi cosa al posto di $a$ e $b$: numeri interi, frazioni, potenze come $x^2$, oppure espressioni intere come $3x - 1$.</p>`,
  spiegazione: String.raw`<ul><li><strong>Quadrato di binomio:</strong> il quadrato del primo, più (o meno) il doppio prodotto dei due termini, più il quadrato del secondo. Quel termine centrale $\pm 2ab$ non va mai dimenticato!</li><li><strong>Somma per differenza:</strong> se due parentesi hanno gli stessi termini ma una con $+$ e l'altra con $-$, i due prodotti incrociati si cancellano e resta solo il primo al quadrato meno il secondo al quadrato.</li><li><strong>Cubo di binomio:</strong> i coefficienti sono $1,\ 3,\ 3,\ 1$ (la quarta riga del triangolo di Tartaglia), gli esponenti di $a$ scendono da $3$ a $0$ e quelli di $b$ salgono da $0$ a $3$.</li></ul>`,
  titoloDimostrazione: "Come si ottengono (e perché funzionano anche con la geometria)",
  dimostrazione: [
    {
      titolo: "Quadrato di binomio: un quadrato diviso in 4 pezzi",
      testo: String.raw`Immagina un quadrato di lato $a + b$. La sua area è $(a+b)^2$. Se tracci un taglio verticale e uno orizzontale a distanza $a$ dallo spigolo, ottieni: un quadrato grande di area $a^2$, un quadrato piccolo di area $b^2$ e <strong>due rettangoli uguali</strong> di area $a \cdot b$. Sommando i quattro pezzi: $a^2 + ab + ab + b^2 = a^2 + 2ab + b^2$. Algebricamente, $(a-b)(a-b) = a^2 - ab - ba + b^2 = a^2 - 2ab + b^2$.`
    },
    {
      titolo: "Somma per differenza: i termini di mezzo spariscono",
      testo: String.raw`Sviluppiamo il prodotto pezzo per pezzo: $$(a+b)(a-b) = a^2 - ab + ba - b^2$$ Poiché $ba = ab$, i due termini $-ab$ e $+ab$ si annullano a vicenda e rimane $a^2 - b^2$. Geometricamente, parti da un quadrato di lato $a$, ritagli un angolino $b \times b$ (area rimasta $a^2 - b^2$), stacchi il rettangolo a destra e lo incolli in basso: ottieni un rettangolo di lati $(a+b)$ e $(a-b)$.`
    },
    {
      titolo: "Cubo di binomio: moltiplichiamo un'altra volta",
      testo: String.raw`Per calcolare $(a+b)^3$, basta moltiplicare il quadrato appena trovato per $(a+b)$: $$(a+b)^3 = (a^2 + 2ab + b^2)(a+b)$$ Distribuiamo: $$a^3 + a^2b + 2a^2b + 2ab^2 + ab^2 + b^3 = a^3 + 3a^2b + 3ab^2 + b^3$$ Sostituendo $b$ con $-b$ otteniamo subito la versione con il segno meno: $(a-b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$.`
    }
  ],
  esempio: {
    testo: String.raw`Calcola a mente $103^2$ e $98 \cdot 102$, poi sviluppa $(2x - 3)^3$.`,
    svolgimento: String.raw`<p><strong>1) Quadrato di binomio:</strong> scriviamo $103 = 100 + 3$: $$103^2 = (100+3)^2 = 100^2 + 2\cdot 100\cdot 3 + 3^2 = 10\,000 + 600 + 9 = 10\,609$$</p><p><strong>2) Somma per differenza:</strong> notiamo che $98$ e $102$ stanno alla stessa distanza da $100$: $$98 \cdot 102 = (100 - 2)(100 + 2) = 100^2 - 2^2 = 10\,000 - 4 = 9\,996$$</p><p><strong>3) Cubo di binomio:</strong> poniamo $a = 2x$ e $b = 3$ nella formula con il segno meno: $$(2x-3)^3 = (2x)^3 - 3(2x)^2(3) + 3(2x)(3)^2 - 3^3 = 8x^3 - 36x^2 + 54x - 27$$ Controllo veloce con $x=1$: $(-1)^3 = -1$, e $8 - 36 + 54 - 27 = -1$. Perfetto!</p>`
  },
  attenzione: String.raw`<p>L'errore più classico di tutta l'algebra è scrivere $(a+b)^2 = a^2 + b^2$ oppure $(a+b)^3 = a^3 + b^3$. Non funziona mai! Prova con $a=1$ e $b=1$: $(1+1)^2 = 4$, mentre $1^2+1^2 = 2$. Ricorda sempre che il quadrato di una somma ha <strong>tre</strong> termini, non due.</p>`
});
