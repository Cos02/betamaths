window.FORMULARIO_VOCE({
  id: "completamento-quadrato-trick",
  categoria: "algebra",
  sottocategoria: "identita-prodotti",
  titolo: "Completamento del quadrato (e trucco di Sophie Germain)",
  sottotitolo: "Aggiungere e togliere un termine per far comparire un quadrato perfetto o una differenza di quadrati",
  paroleChiave: ["completamento del quadrato", "sophie germain", "aggiungi e togli", "scomposizione", "x^8"],
  formule: [
    String.raw`x^2 + bx + c = \left(x + \frac{b}{2}\right)^2 - \frac{b^2}{4} + c`,
    String.raw`a^4 + 4b^4 = (a^2 + 2b^2)^2 - (2ab)^2 = (a^2 + 2ab + 2b^2)(a^2 - 2ab + 2b^2)`
  ],
  notaFormula: String.raw`La seconda formula è la celebre <strong>identità di Sophie Germain</strong>: aggiunge e toglie $4a^2b^2$ per creare la differenza di due quadrati.`,
  partenza: String.raw`<p>A volte un polinomio non è un quadrato perfetto "per un pelo": gli manca un pezzetto al termine centrale, oppure ne ha uno di troppo. L'idea geniale è <strong>aggiungere e togliere la stessa quantità</strong> (che è come sommare zero, quindi non cambi il valore dell'espressione!) in modo da far nascere un quadrato perfetto e poi sfruttare la somma per differenza $A^2 - B^2 = (A-B)(A+B)$.</p>`,
  spiegazione: String.raw`<p>Ci sono due applicazioni pratiche di questa tecnica:</p><ul><li><strong>Polinomi di 2° grado:</strong> se hai $x^2 + 6x + 5$, guarda solo i primi due termini $x^2 + 6x$. Somigliano al quadrato $(x+3)^2 = x^2 + 6x + 9$, che ha $9$ al posto di $5$. Allora scrivi $x^2 + 6x + 5 = (x+3)^2 - 4$: da qui puoi trovare subito il minimo (è $-4$, quando $x=-3$) oppure scomporlo come $(x+3-2)(x+3+2) = (x+1)(x+5)$.</li><li><strong>Trucco dei gradi pari (tipo Sophie Germain):</strong> se hai solo termini di grado $4$ o $8$ e un numero positivo (tipo $x^4 + 4$ o $x^8 + 31x^4 + 256$), completa il quadrato usando il termine di grado massimo e il numero costante. Se ciò che devi sottrarre risulta a sua volta un quadrato perfetto, hai vinto: applichi $(A-B)(A+B)$!</li></ul>`,
  titoloDimostrazione: "Come funziona l'aggiungi-e-togli passo per passo",
  dimostrazione: [
    {
      titolo: "Completare il quadrato per x² + bx + c",
      testo: String.raw`Per far nascere $(x + k)^2 = x^2 + 2kx + k^2$ ci serve che $2k = b$, cioè $k = \frac{b}{2}$. Aggiungiamo e togliamo $k^2 = \frac{b^2}{4}$: $$x^2 + bx + \frac{b^2}{4} - \frac{b^2}{4} + c = \left(x + \frac{b}{2}\right)^2 - \frac{b^2}{4} + c$$`
    },
    {
      titolo: "Dimostrazione dell'identità di Sophie Germain",
      testo: String.raw`Osserva $a^4 + 4b^4$. Se fosse un quadrato di $(a^2 + 2b^2)$, gli servirebbe il doppio prodotto $2 \cdot a^2 \cdot 2b^2 = 4a^2b^2$. Aggiungiamolo e togliamolo: $$a^4 + 4a^2b^2 + 4b^4 - 4a^2b^2 = (a^2 + 2b^2)^2 - (2ab)^2$$ Ora è una differenza di quadrati! Applichiamo $A^2 - B^2 = (A-B)(A+B)$: $$= (a^2 + 2b^2 - 2ab)(a^2 + 2b^2 + 2ab)$$ Riordinando: $(a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2)$.`
    }
  ],
  esempio: {
    testo: String.raw`Scomponi $x^8 + 31x^4 + 256$ (esempio classico dagli appunti, p. 27).`,
    svolgimento: String.raw`<p>Guardiamo gli estremi: $x^8 = (x^4)^2$ e $256 = 16^2$. Se formiamo il quadrato $(x^4 + 16)^2$, otteniamo: $$(x^4 + 16)^2 = x^8 + 2 \cdot 16 \cdot x^4 + 256 = x^8 + 32x^4 + 256$$</p><p>Noi abbiamo $31x^4$, cioè esattamente <strong>un $x^4$ in meno</strong> di $32x^4$! Allora riscriviamo: $$x^8 + 31x^4 + 256 = (x^4 + 16)^2 - x^4$$</p><p>E che fortuna: $x^4 = (x^2)^2$ è un quadrato perfetto! Usiamo la differenza di quadrati con $A = x^4 + 16$ e $B = x^2$: $$= (x^4 - x^2 + 16)(x^4 + x^2 + 16)$$ Controllo con $x = 1$: a sinistra $1 + 31 + 256 = 288$; a destra $(1 - 1 + 16)(1 + 1 + 16) = 16 \cdot 18 = 288$. Esatto!</p>`
  },
  attenzione: String.raw`<p>Quando usi il trucco di Sophie Germain, devi quasi sempre provare il segno $+$ nel quadrato da completare, cioè $(A+B)^2 - C^2$, perché se scrivessi $(A-B)^2 + C^2$ otterresti una <em>somma</em> di quadrati che nei numeri reali non si scompone. E ricorda sempre: se davanti a $x^2$ c'è un coefficiente $a \neq 1$, raccoglilo prima di completare il quadrato!</p>`
});
