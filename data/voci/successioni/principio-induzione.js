window.FORMULARIO_VOCE({
  id: "principio-induzione",
  categoria: "successioni",
  sottocategoria: "logica-limiti",
  titolo: "Principio di induzione",
  sottotitolo: "L'effetto domino per dimostrare proprietà vere per tutti i numeri naturali",
  paroleChiave: ["induzione", "principio di induzione", "domino", "caso base", "passo induttivo", "divisibilita per 6"],
  formule: [
    String.raw`\text{1) Caso base: } P(0) \text{ (o } P(1) \text{) è vera}`,
    String.raw`\text{2) Passo induttivo: } \forall n,\; P(n) \implies P(n + 1)`
  ],
  notaFormula: String.raw`Se entrambe le condizioni sono vere, allora la proprietà $P(n)$ è vera per <strong>tutti</strong> i numeri naturali $n \ge 0$ (o $n \ge 1$, a seconda del caso base)!`,
  partenza: String.raw`<p>Immagina una fila infinita di tessere del <strong>domino</strong> messe una dietro l'altra. Come fai a essere sicuro che cadranno <em>tutte</em> quante senza doverle spingere una per una? Ti bastano solo due cose:</p><ol><li><strong>Spingere la prima tessera</strong> (<em>caso base</em>).</li><li><strong>Essere certo che ogni tessera sia abbastanza vicina alla successiva</strong> da farla cadere quando cade lei (<em>passo induttivo</em>).</li></ol><p>Il principio di induzione funziona allo stesso modo per dimostrare infinite formule in soli due passi!</p>`,
  spiegazione: String.raw`<p>Nel <strong>passo induttivo</strong> non stai "imbrogliando" dando per vera la tesi! Stai solo dimostrando un'implicazione: "<em>se per caso</em> la formula vale per un generico numero $n$ (questa si chiama <strong>ipotesi induttiva</strong>), <em>allora</em> riesco a dimostrare che vale anche per $n + 1$". Siccome nel caso base hai verificato che per $n = 1$ vale davvero, parte la catena: $1 \Rightarrow 2 \Rightarrow 3 \Rightarrow 4 \Rightarrow \dots$ all'infinito!</p>`,
  titoloDimostrazione: "I 3 esempi classici svolti per induzione (appunti, pp. 32–33)",
  dimostrazione: [
    {
      titolo: "Esempio 1: la somma dei primi n dispari è n²",
      testo: String.raw`<strong>Tesi:</strong> $1 + 3 + \dots + (2n-1) = n^2$ per ogni $n \ge 1$.<ul><li><strong>Caso base ($n = 1$):</strong> a sinistra c'è solo $1$; a destra $1^2 = 1$. Vera!</li><li><strong>Passo induttivo:</strong> supponiamo vera $1 + 3 + \dots + (2n-1) = n^2$. Aggiungiamo il dispari successivo, che è $(2n + 1)$, a entrambi i lati: $$1 + 3 + \dots + (2n-1) + (2n+1) = n^2 + 2n + 1 = (n + 1)^2$$ È proprio la formula con $n+1$ al posto di $n$! Dimostrata!</li></ul>`
    },
    {
      titolo: "Esempio 2: somma dei primi n naturali = n(n+1)/2",
      testo: String.raw`<strong>Tesi:</strong> $1 + 2 + \dots + n = \frac{n(n+1)}{2}$ per ogni $n \ge 1$.<ul><li><strong>Caso base ($n = 1$):</strong> $1 = \frac{1 \cdot 2}{2} = 1$. Vera!</li><li><strong>Passo induttivo:</strong> supponiamo vera la formula per $n$ e aggiungiamo $(n + 1)$: $$\frac{n(n+1)}{2} + (n+1) = \frac{n(n+1) + 2(n+1)}{2} = \frac{(n+1)(n+2)}{2}$$ È esattamente la formula valutata in $(n+1)$! Dimostrata!</li></ul>`
    },
    {
      titolo: "Esempio 3: 6 divide n(n+1)(n+2) per ogni naturale n",
      testo: String.raw`<strong>Tesi:</strong> $6 \mid n(n+1)(n+2)$ per ogni $n \in \mathbb{N}$.<ul><li><strong>Caso base ($n = 0$):</strong> $0 \cdot 1 \cdot 2 = 0 = 6 \cdot 0$ (e per $n = 1$: $1 \cdot 2 \cdot 3 = 6$). Vera!</li><li><strong>Passo induttivo:</strong> supponiamo che $n(n+1)(n+2) = 6k$ per qualche intero $k$. Calcoliamo l'espressione per $n+1$: $$(n+1)(n+2)(n+3) = n(n+1)(n+2) + 3(n+1)(n+2) = 6k + 3(n+1)(n+2)$$ Ora $(n+1)$ e $(n+2)$ sono due numeri interi <em>consecutivi</em>: quindi uno dei due è sicuramente <strong>pari</strong>, ossia $(n+1)(n+2) = 2m$. Sostituendo: $$6k + 3(2m) = 6k + 6m = 6(k + m)$$ È chiaramente un multiplo di $6$! Dimostrata!</li></ul>`
    }
  ],
  esempio: {
    testo: String.raw`Verifica rapidamente una mini-induzione: dimostra che $2^n \ge n + 1$ per ogni $n \in \mathbb{N}$.`,
    svolgimento: String.raw`<p><strong>Caso base ($n = 0$):</strong> $2^0 = 1$ e $0 + 1 = 1$, quindi $1 \ge 1$ è vera!</p><p><strong>Passo induttivo:</strong> supponiamo $2^n \ge n + 1$. Moltiplichiamo per $2$ entrambi i lati: $$2^{n+1} = 2 \cdot 2^n \ge 2(n + 1) = 2n + 2$$ Poiché $n \ge 0$, si ha $2n + 2 \ge n + 2 = (n + 1) + 1$. Quindi $2^{n+1} \ge (n+1) + 1$. Finito!</p>`
  },
  attenzione: String.raw`<p>Il principio di induzione cade a pezzi se manca <strong>anche uno solo</strong> dei due ingredienti! Un celebre scherzo matematico: l'affermazione "$n = n + 1$" soddisfa perfettamente il passo induttivo (se $n = n+1$, sommando $1$ ottieni $n+1 = n+2$!), ma ovviamente è falsissima perché fallisce il caso base ($0 \neq 1$). Controlla <em>sempre</em> entrambi i passi!</p>`
});
