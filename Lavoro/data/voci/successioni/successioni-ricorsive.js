window.FORMULARIO_VOCE({
  id: "successioni-ricorsive",
  categoria: "successioni",
  sottocategoria: "progressioni",
  titolo: "Successioni definite per ricorsione",
  sottotitolo: "Quando ogni termine nasce dal precedente (a₀ dato e regola per aₙ)",
  paroleChiave: ["ricorsione", "ricorsiva", "a_n", "a_{n-1}", "fibonacci", "condizione iniziale", "2021"],
  formule: [
    String.raw`\begin{cases} a_0 = c \\ a_n = f(a_{n-1}) \quad (n \ge 1) \end{cases}`,
    String.raw`F_0 = 0,\quad F_1 = 1,\quad F_n = F_{n-1} + F_{n-2} \quad (\text{Fibonacci})`
  ],
  notaFormula: String.raw`Una definizione ricorsiva ha sempre <strong>due pezzi</strong>: uno o più valori di partenza (<em>condizioni iniziali</em>) e una legge che dice come passare al termine dopo.`,
  partenza: String.raw`<p>Ci sono due modi per descrivere una fila infinita di numeri. Il modo <em>esplicito</em> ti dà subito il termine $n$-esimo (per esempio $a_n = 3n + 1$). Il modo <strong>ricorsivo</strong>, invece, è come una ricetta a catena: "ti dico da quale numero si parte, e poi ti spiego come fabbricare il numero di domani usando quello di oggi".</p>`,
  spiegazione: String.raw`<ul><li><strong>Perché serve almeno un punto di partenza?</strong> Se ti dicessero soltanto "$a_n = 2a_{n-1} + 3$" senza dirti quanto vale $a_0$, non potresti calcolare nulla! Conoscere $a_0$ (oppure $a_1$) fa partire tutta la catena.</li><li><strong>Quanti valori iniziali servono?</strong> Se ogni termine dipende solo dal <em>precedente</em> ($a_{n-1}$), basta 1 valore iniziale. Se dipende dai <em>due</em> precedenti ($a_{n-1}$ e $a_{n-2}$), come nella celebre successione di <strong>Fibonacci</strong> ($0, 1, 1, 2, 3, 5, 8, 13, 21, \dots$), servono 2 valori iniziali!</li></ul>`,
  titoloDimostrazione: "Come passare da una ricorsione alla formula esplicita (trucco dello slittamento)",
  dimostrazione: [
    {
      titolo: "Passo 1: osserviamo un esempio tipico aₙ = 2aₙ₋₁ + 3",
      testo: String.raw`Se non ci fosse quel "$+3$", sarebbe una banalissima progressione geometrica di ragione $2$! L'idea è trovare un numero costante $k$ tale che la successione spostata $b_n = a_n + k$ diventi geometrica.`
    },
    {
      titolo: "Passo 2: scegliamo k per assorbire il +3",
      testo: String.raw`Aggiungiamo $3$ a entrambi i lati di $a_n = 2a_{n-1} + 3$: $$a_n + 3 = 2a_{n-1} + 6 = 2(a_{n-1} + 3)$$ Ha funzionato perfettamente! Chiamando $b_n = a_n + 3$, otteniamo $b_n = 2b_{n-1}$: ad ogni passo raddoppia!`
    },
    {
      titolo: "Passo 3: risolviamo per bₙ e torniamo ad aₙ",
      testo: String.raw`Partendo da $b_0 = a_0 + 3$, dopo $n$ raddoppi si ha $b_n = b_0 \cdot 2^n$. Quindi: $$a_n = b_n - 3 = (a_0 + 3)\cdot 2^n - 3$$ (Con $a_0 = 2021$, si ha $b_0 = 2024$, dunque $a_n = 2024 \cdot 2^n - 3$!)`
    }
  ],
  esempio: {
    testo: String.raw`Data la successione $a_0 = 2021$ e $a_n = 2a_{n-1} + 3$ per $n \ge 1$ (esempio dagli appunti, p. 29), calcola $a_1, a_2, a_3$ e trova la formula chiusa.`,
    svolgimento: String.raw`<p><strong>Calcolo passo per passo:</strong></p><ul><li>$a_0 = 2021$</li><li>$a_1 = 2(2021) + 3 = 4042 + 3 = 4045$</li><li>$a_2 = 2(4045) + 3 = 8090 + 3 = 8093$</li><li>$a_3 = 2(8093) + 3 = 16\,186 + 3 = 16\,189$</li></ul><p><strong>Verifica con la formula chiusa $a_n = 2024 \cdot 2^n - 3$:</strong></p><ul><li>$n = 0$: $2024 \cdot 1 - 3 = 2021$</li><li>$n = 1$: $2024 \cdot 2 - 3 = 4048 - 3 = 4045$</li><li>$n = 2$: $2024 \cdot 4 - 3 = 8096 - 3 = 8093$</li><li>$n = 3$: $2024 \cdot 8 - 3 = 16\,192 - 3 = 16\,189$</li></ul><p>Ora puoi calcolare anche $a_{100}$ senza fare cento moltiplicazioni!</p>`
  },
  attenzione: String.raw`<p>Fai sempre attenzione all'indice di partenza: alcuni esercizi partono da $a_0$, altri da $a_1$! Se parti da $a_0$, allora $a_1$ è il <em>secondo</em> numero della lista e hai fatto 1 passo (quindi nella geometrica compare $2^n$, non $2^{n-1}$). Controlla sempre la tua formula chiusa sostituendo $n = 0$, $n = 1$ e $n = 2$!</p>`
});
