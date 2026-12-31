window.FORMULARIO_VOCE({
  id: "sostituzione-variabile",
  categoria: "algebra",
  sottocategoria: "polinomi-equazioni",
  titolo: "Sostituzione di variabile (trucco t = ...)",
  sottotitolo: "Cambiare nome a un pezzo ripetuto per abbassare il grado o semplificare i conti",
  paroleChiave: ["sostituzione", "variabile ausiliaria", "biquadratica", "t = x^2", "semplificazione", "cambio di variabile"],
  formula: String.raw`ax^4 + bx^2 + c = 0 \;\xrightarrow{\;t = x^2\;}\; at^2 + bt + c = 0`,
  notaFormula: String.raw`Dopo aver risolto l'equazione nella nuova incognita $t$, ricordati <strong>sempre</strong> di tornare alla $x$ originale (e per $t = x^2$ nei reali accetta solo $t \ge 0$!).`,
  partenza: String.raw`<p>Quando in un'espressione compare sempre lo stesso "blocchetto" complicato (come $x^2$, oppure $x + 32$, oppure $x^2 + 3x$), trascinarselo dietro riga dopo riga fa venire il mal di testa e moltiplica gli errori. L'idea è dargli un nome provvisorio semplicissimo, di solito $t$, risolvere il problema in versione mini e poi rimettere la $x$ al posto di $t$.</p>`,
  spiegazione: String.raw`<p>La sostituzione torna comodissima in due situazioni classiche:</p><ul><li><strong>Equazioni biquadratiche (e simili):</strong> in $x^4 - 5x^2 + 4 = 0$ compare solo $x^2$ e il suo quadrato $x^4 = (x^2)^2$. Chiamando $t = x^2$, l'equazione di 4° grado diventa un'equazione di 2° grado normalissima: $t^2 - 5t + 4 = 0$.</li><li><strong>Espressioni "centrate" o annidate:</strong> completando il quadrato in una formula con numeri grandi (come $x^2 + 64x + 992$), puoi raccogliere tutto dentro $(x + 32)$ e chiamarlo $t$. I conti crollano istantaneamente e vedi subito sia il valore minimo sia eventuali radici!</li></ul>`,
  titoloDimostrazione: "I 4 passi del cambio di variabile",
  dimostrazione: [
    {
      titolo: "Passo 1: individua il blocco ripetuto (o completa il quadrato)",
      testo: String.raw`Cerca un'espressione che si ripete più volte (ad esempio $x^2$, oppure $(x+32)$) e assegna $t = \text{blocco}$.`
    },
    {
      titolo: "Passo 2: riscrivi tutto usando solo t",
      testo: String.raw`Sostituisci ogni comparsa del blocco con $t$. Se resta ancora qualche $x$ sparsa, controlla di aver scelto la sostituzione giusta o prova a esprimere $x$ in funzione di $t$.`
    },
    {
      titolo: "Passo 3: risolvi l'equazione o l'espressione più semplice",
      testo: String.raw`Ora puoi usare tranquillamente la formula di 2° grado, i prodotti notevoli o leggere il minimo di un quadrato ($t^2 \ge 0$).`
    },
    {
      titolo: "Passo 4: torna indietro alla x",
      testo: String.raw`Per ogni valore di $t$ trovato, risolvi l'equazione che ti riporta a $x$. Ricorda i vincoli! Ad esempio, se hai posto $t = x^2$ e lavori nei numeri reali, un valore come $t = -3$ non dà nessuna soluzione reale.`
    }
  ],
  esempio: {
    testo: String.raw`1) Riscrivi in forma semplice $f(x) = x^2 + 64x + 992$ e trovane il minimo e gli zeri (stile appunti, p. 27).<br>2) Risolvi la biquadratica $x^4 - 5x^2 + 4 = 0$.`,
    svolgimento: String.raw`<p><strong>1) Sostituzione con completamento del quadrato:</strong> la metà di $64$ è $32$, e $32^2 = 1024$. Poiché $992 = 1024 - 32$, scriviamo: $$f(x) = (x^2 + 64x + 1024) - 32 = (x + 32)^2 - 32$$ Poniamo $t = x + 32$. La funzione diventa semplicemente $f = t^2 - 32$!<ul><li><strong>Minimo:</strong> dato che $t^2 \ge 0$, il valore minimo è $-32$, raggiunto per $t = 0$, cioè $x = -32$.</li><li><strong>Zeri ($f = 0$):</strong> $t^2 = 32 \implies t = \pm\sqrt{32} = \pm 4\sqrt{2}$, quindi $x = -32 \pm 4\sqrt{2}$.</li></ul></p><p><strong>2) Equazione biquadratica:</strong> poniamo $t = x^2$ (con $t \ge 0$ nei reali): $$t^2 - 5t + 4 = 0 \implies (t - 1)(t - 4) = 0 \implies t = 1 \;\text{ oppure }\; t = 4$$ Torniamo alla $x$: da $x^2 = 1$ abbiamo $x = \pm 1$; da $x^2 = 4$ abbiamo $x = \pm 2$. In tutto <strong>4 soluzioni reali</strong>: $-2, -1, 1, 2$.</p>`
  },
  attenzione: String.raw`<p>L'errore più comune è <strong>dimenticarsi l'ultimo passo</strong>: scrivere come risposta finale $t = 1$ e $t = 4$ invece di tornare a $x = \pm 1$ e $x = \pm 2$! Ricorda anche il segno $\pm$ quando estrai la radice da $x^2 = t$ (per $t > 0$ ottieni <em>due</em> valori di $x$, non uno solo!).</p>`
});
