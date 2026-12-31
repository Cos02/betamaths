window.FORMULARIO_VOCE({
  id: "assiomi-peano",
  categoria: "successioni",
  sottocategoria: "logica-limiti",
  titolo: "I 5 assiomi di Peano",
  sottotitolo: "Le cinque regole elementari su cui si costruiscono tutti i numeri naturali ℕ",
  paroleChiave: ["peano", "assiomi", "numeri naturali", "successivo", "induzione", "fondamenti"],
  formule: [
    String.raw`1)\ 0 \in \mathbb{N} \qquad 2)\ \forall n \in \mathbb{N},\ S(n) \in \mathbb{N}`,
    String.raw`3)\ \forall n,\ S(n) \neq 0 \qquad 4)\ S(n) = S(m) \Rightarrow n = m`,
    String.raw`5)\ \big(0 \in A \ \land \ (n \in A \Rightarrow S(n) \in A)\big) \Rightarrow A = \mathbb{N}`
  ],
  notaFormula: String.raw`Il simbolo $S(n)$ indica il <strong>successivo</strong> di $n$ (cioè, nella vita quotidiana, $n + 1$).`,
  partenza: String.raw`<p>Tutti usiamo $0, 1, 2, 3, \dots$ da quando siamo piccoli, ma come si spiega con precisione matematica <em>che cos'è</em> l'insieme dei numeri naturali $\mathbb{N}$ senza usare la frase circolare "sono i numeri per contare"? Alla fine dell'Ottocento il matematico italiano Giuseppe Peano scoprì che bastano <strong>5 regoline</strong> (assiomi) — riprese negli appunti a p. 31!</p>`,
  spiegazione: String.raw`<p>Traduciamo ciascuno dei 5 assiomi in italiano semplice:</p><ol><li><strong>Esiste un punto di partenza:</strong> $0$ è un numero naturale.</li><li><strong>Si può sempre fare "+1":</strong> ogni numero naturale $n$ ha un unico numero "dopo di lui", chiamato il suo <em>successivo</em> $S(n)$, che è ancora un numero naturale (quindi non esiste un numero più grande di tutti!).</li><li><strong>Non si torna mai indietro a zero:</strong> $0$ non è il successivo di nessun numero naturale. (Così la fila non può chiudersi a cerchio tornando su $0$, come le ore di un orologio!)</li><li><strong>Non si creano biforcazioni o cicli interni:</strong> due numeri diversi non possono avere lo stesso successivo (se $S(n) = S(m)$, allora per forza $n = m$).</li><li><strong>Assioma di induzione:</strong> se un insieme (o una proprietà) contiene $0$ e, ogni volta che contiene un numero $n$, contiene anche il suo successivo $S(n)$, allora contiene <strong>tutti</strong> i numeri naturali $\mathbb{N}$! (Non esistono numeri "nascosti" isolati fuori dalla catena!)</li></ol>`,
  titoloDimostrazione: "Perché servono proprio tutti e 5 gli assiomi?",
  dimostrazione: [
    {
      titolo: "Cosa succede se togli il 3° assioma",
      testo: String.raw`Pensa a un orologio con solo i numeri $0, 1, 2$ dove dopo il $2$ torni a $0$ ($S(2) = 0$). Gli assiomi 1, 2, 4 e 5 sono tutti rispettati, eppure questo piccolo cerchio non è affatto $\mathbb{N}$! Il 3° assioma vieta il ritorno a $0$.`
    },
    {
      titolo: "Cosa succede se togli il 4° assioma",
      testo: String.raw`Potresti avere una coda che va $0 \to 1 \to 2 \to 1 \to 2 \to \dots$, dove sia $0$ sia $2$ hanno come successivo $1$! Il 4° assioma impedisce alla catena di ripiegarsi su se stessa.`
    },
    {
      titolo: "Cosa succede se togli il 5° assioma",
      testo: String.raw`Potresti avere i soliti numeri $0, 1, 2, \dots$ e, staccata da qualche parte nell'universo, un'altra isoletta di numeri strani che non raggiungi mai partendo da $0$. Il 5° assioma spazza via ogni isoletta extra e fonda il <strong>principio di induzione</strong>!`
    }
  ],
  esempio: {
    testo: String.raw`Come si definiscono i primi numeri naturali usando solo $0$ e la funzione "successivo" $S$?`,
    svolgimento: String.raw`<ul><li>$0$ (dato dall'assioma 1)</li><li>$1 = S(0)$ (il successivo di $0$)</li><li>$2 = S(1) = S(S(0))$</li><li>$3 = S(2) = S(S(S(0)))$</li></ul><p>E da qui si definiscono perfino la somma ($n + 0 = n$, $n + S(m) = S(n + m)$) e poi la moltiplicazione, le potenze e tutta l'aritmetica!</p>`
  },
  attenzione: String.raw`<p>Alcuni libri italiani enunciano gli assiomi di Peano partendo da $1$ invece che da $0$ (usando $\mathbb{N} = \{1, 2, 3, \dots\}$). È esattamente lo stesso sistema con il punto di partenza spostato di uno! Controlla sempre nel tuo esercizio o libro se $0$ è incluso tra i naturali oppure no.</p>`
});
