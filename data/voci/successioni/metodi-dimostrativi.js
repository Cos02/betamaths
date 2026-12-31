window.FORMULARIO_VOCE({
  id: "metodi-dimostrativi",
  categoria: "successioni",
  sottocategoria: "logica-limiti",
  titolo: "Assiomi, teoremi e metodi dimostrativi",
  sottotitolo: "La cassetta degli attrezzi logica per dimostrare qualsiasi affermazione",
  paroleChiave: ["dimostrazione", "assioma", "teorema", "assurdo", "contraddizione", "deduzione", "sovrapposizione", "costruzione ausiliaria"],
  formula: String.raw`\text{Ipotesi } (I) \;\Longrightarrow\; \text{passaggi logici} \;\Longrightarrow\; \text{Tesi } (T)`,
  notaFormula: String.raw`Un <strong>assioma</strong> è una regola di partenza accettata come vera senza dimostrazione; un <strong>teorema</strong> è un'affermazione che dobbiamo dimostrare usando assiomi e risultati già provati.`,
  partenza: String.raw`<p>In matematica non basta dire "ho provato con cinque numeri e funziona, quindi è sempre vero!". Per essere sicuri al 100% che una proprietà valga per <em>infiniti</em> casi serve una <strong>dimostrazione</strong>: una catena di passaggi logici indiscutibili che parte dalle <em>ipotesi</em> (ciò che sappiamo per certo) e arriva alla <em>tesi</em> (ciò che vogliamo provare).</p>`,
  spiegazione: String.raw`<p>Ecco i principali metodi dimostrativi (ripresi dagli appunti, pp. 31 e 35):</p><ul><li><strong>Deduzione diretta:</strong> parti dalle ipotesi e fai un passo logico dopo l'altro (calcoli algebrici, proprietà note, sostituzioni) fino a scrivere esattamente la tesi.</li><li><strong>Costruzioni ausiliarie:</strong> aggiungi "un aiutino" che non era nel testo originale! In geometria può essere tracciare una parallela o un'altezza (come per dimostrare che la somma degli angoli di un triangolo è $180^\circ$); in algebra può essere aggiungere e togliere la stessa quantità.</li><li><strong>Dimostrazione per assurdo (o contraddizione):</strong> fingi che la tesi sia <em>falsa</em>! Se ragionando correttamente finisci contro un muro impossibile (tipo $-1 > 0$, oppure "un numero è sia pari sia dispari"), allora aver negato la tesi era impossibile: quindi la tesi è per forza <strong>vera</strong>!</li><li><strong>Principio di uguaglianza (proprietà transitiva):</strong> se $A = C$ e $B = C$, allora $A = B$. Sembra ovvio, ma è il motore di metà delle dimostrazioni!</li><li><strong>Principio di sovrapposizione:</strong> tipico della geometria euclidea: sposti rigidamente una figura (senza deformarla) sopra un'altra per mostrare che coincidono perfettamente, punto per punto.</li></ul>`,
  titoloDimostrazione: "Come scegliere il metodo giusto in un esercizio",
  dimostrazione: [
    {
      titolo: "Prova prima la strada diretta",
      testo: String.raw`Scrivi chiaramente cosa sai (ipotesi) e dove devi arrivare (tesi). Chiediti: "posso trasformare il lato sinistro in quello destro con identità e formule note?". Se ti blocchi, cerca un'idea in più (una costruzione ausiliaria).`
    },
    {
      titolo: "Quando conviene l'assurdo",
      testo: String.raw`La dimostrazione per assurdo brilla soprattutto quando devi dimostrare frasi con <strong>"non esiste"</strong>, <strong>"è infinito"</strong>, <strong>"è irrazionale"</strong> oppure <strong>"è unico"</strong>: negandole ottieni un oggetto concreto ("supponiamo esista un massimo…") con cui puoi fare calcoli fino a trovare una contraddizione!`
    }
  ],
  esempio: {
    testo: String.raw`Dimostra per assurdo che i numeri primi sono infiniti (teorema di Euclide).`,
    svolgimento: String.raw`<p><strong>Supponiamo per assurdo</strong> che i numeri primi siano in numero <em>finito</em>: chiamiamoli tutti $p_1,\ p_2,\ \dots,\ p_k$.</p><p>Costruiamo (costruzione ausiliaria!) un nuovo numero gigante moltiplicandoli tutti tra loro e aggiungendo $1$: $$N = (p_1 \cdot p_2 \cdots p_k) + 1$$ Prova a dividere $N$ per uno qualsiasi dei nostri primi $p_i$: avanza sempre resto $1$, quindi <strong>nessun</strong> $p_i$ divide $N$!</p><p>Però ogni numero intero maggiore di $1$ o è esso stesso primo, oppure è divisibile per qualche numero primo. In entrambi i casi abbiamo trovato un numero primo che <em>non</em> stava nella lista iniziale! <strong>Contraddizione!</strong> Quindi la nostra ipotesi era falsa: i numeri primi sono infiniti.</p>`
  },
  attenzione: String.raw`<p>Due trappole classiche:<br>1) <strong>Gli esempi non dimostrano un teorema:</strong> provare 10 casi mostra che è <em>probabile</em>, ma basta <strong>un solo controesempio</strong> per dimostrare che una frase generale è <em>falsa</em>!<br>2) <strong>Non partire dalla tesi:</strong> in una dimostrazione diretta non puoi dare per scontato quello che devi ancora dimostrare (altrimenti fai un ragionamento circolare).</p>`
});
