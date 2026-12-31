window.FORMULARIO_VOCE({
  id: "radice-quadrata-mano",
  categoria: "aritmetica",
  sottocategoria: "basi-trucchi",
  titolo: "Radice quadrata a mano",
  sottotitolo: "L'algoritmo classico a coppie di cifre per calcolare una radice senza calcolatrice",
  paroleChiave: ["radice quadrata", "a mano", "algoritmo", "coppie di cifre", "2304", "48", "senza calcolatrice"],
  formula: String.raw`(10a + c)^2 = 100a^2 + (20a + c) \cdot c`,
  notaFormula: String.raw`È l'identità segreta che fa funzionare ogni singolo passo dell'algoritmo classico!`,
  partenza: String.raw`<p>Sei a una verifica senza calcolatrice e ti spunta $\sqrt{2304}$. Potresti andare a tentativi, oppure usare l'elegante metodo della <strong>radice quadrata a mano</strong>: raggruppi le cifre a due a due da destra e trovi il risultato una cifra alla volta, con la stessa comodità di una divisione in colonna.</p>`,
  spiegazione: String.raw`<p>Ecco la procedura passo-passo per calcolare $\sqrt{N}$ di un intero positivo:</p>
<ol>
  <li><strong>Dividi in coppie da destra:</strong> separa le cifre di $N$ in gruppi di $2$ partendo dall'ultima cifra a destra (il primo gruppo a sinistra può avere anche solo $1$ cifra, es. $625 \to 6 \mid 25$).</li>
  <li><strong>Trova la prima cifra $a$:</strong> guarda il primo gruppo a sinistra e trova la cifra più grande $a$ il cui quadrato $a^2$ non supera quel gruppo. Scrivi $a$ nel risultato.</li>
  <li><strong>Sottrai e abbassa la coppia successiva:</strong> calcola il resto e scrivi subito accanto la coppia di cifre successiva.</li>
  <li><strong>Raddoppia il risultato parziale:</strong> prendi tutto il numero scritto finora nel risultato, raddoppialo ($2a$) e lascialo come «decine» con uno spazio vuoto a destra per una cifra $c$ (cioè scrivi $\overline{(2a)\,c} \cdot c$).</li>
  <li><strong>Trova la cifra più grande $c$</strong> (da $0$ a $9$) tale che $(20a + c) \cdot c$ sia $\le$ del resto con la coppia abbassata. Scrivi $c$ nel risultato, sottrai il prodotto e, se ci sono altre coppie, riparti dal punto 3!</li>
</ol>`,
  titoloDimostrazione: "Perché si raddoppia il risultato e si fa (20a + c) · c?",
  dimostrazione: [
    {
      titolo: "Immagina di aver trovato le prime cifre a e cercare la cifra c successiva",
      testo: String.raw`Il nuovo risultato parziale sarà formato dalle cifre di $a$ seguite da $c$, cioè vale $10a + c$.`
    },
    {
      titolo: "Eleva al quadrato usando il quadrato di un binomio",
      testo: String.raw`$$(10a + c)^2 = 100a^2 + 20ac + c^2 = 100a^2 + (20a + c) \cdot c.$$`
    },
    {
      titolo: "Leggi l'algoritmo dentro quella formula",
      testo: String.raw`Il termine $100a^2$ è proprio il quadrato che abbiamo <strong>già sottratto</strong> nel passaggio precedente (spostato a sinistra di due posti grazie alle due cifre abbassate!). Per controllare se il nuovo quadrato entra ancora nel numero, ci resta solo da vedere qual è la cifra $c$ più grande tale che <strong>$(20a + c) \cdot c$</strong> non superi il resto attuale!`
    }
  ],
  esempio: {
    testo: String.raw`Calcola a mano $\sqrt{2304}$ (esempio del quaderno) e $\sqrt{1369}$.`,
    svolgimento: String.raw`<p><strong>Calcolo di $\sqrt{2304}$:</strong></p>
<ol>
  <li><strong>Coppie da destra:</strong> $23 \mid 04$.</li>
  <li><strong>Primo gruppo ($23$):</strong> $4^2 = 16 \le 23$ mentre $5^2 = 25 > 23$. Quindi la prima cifra è <strong>$4$</strong>.</li>
  <li><strong>Resto e abbasso:</strong> $23 - 16 = 7$. Abbasso $04$ e ottengo $704$.</li>
  <li><strong>Raddoppio:</strong> il doppio di $4$ è $8$. Cerco la cifra $c$ tale che $\overline{8c} \cdot c \le 704$ (cioè $(80 + c) \cdot c \le 704$).</li>
  <li><strong>Provo $c = 8$:</strong> $88 \cdot 8 = 704$. Sottraggo: $704 - 704 = 0$ (resto zero: quadrato perfetto!).</li>
</ol>
<p>Risultato: $\sqrt{2304} = \mathbf{48}$ (controllo: $48^2 = 2304$).</p>
<p><strong>Altro esempio rapido, $\sqrt{1369}$:</strong></p>
<ol>
  <li><strong>Coppie:</strong> $13 \mid 69$.</li>
  <li>$3^2 = 9 \le 13 < 16 \implies$ prima cifra <strong>$3$</strong>. Resto $13 - 9 = 4$, abbasso $69 \to 469$.</li>
  <li>Raddoppio $3 \to 6$. Cerco $c$ tale che $(60 + c) \cdot c \le 469$. Provo $c = 7$: $67 \cdot 7 = 469$, resto $0$!</li>
</ol>
<p>Risultato: $\sqrt{1369} = \mathbf{37}$ (controllo: $37^2 = 1369$).</p>`
  },
  attenzione: String.raw`<p>Due sviste tipiche: <strong>dividere le coppie da sinistra</strong> invece che da destra (sbagliato: per $625$ deve venire $6 \mid 25$, non $62 \mid 5$!), e dimenticare che se il numero non è un quadrato perfetto l'algoritmo non finisce con resto $0$ (il numero che ottieni è la parte intera della radice, e se vuoi i decimali puoi aggiungere coppie di zeri «$,00$» dopo la virgola).</p>`
});
