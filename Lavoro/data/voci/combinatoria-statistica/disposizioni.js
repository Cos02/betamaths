window.FORMULARIO_VOCE({
  id: "disposizioni",
  categoria: "combinatoria-statistica",
  sottocategoria: "calcolo-combinatorio",
  titolo: "Disposizioni",
  sottotitolo: "Scegliere solo alcuni elementi tenendo conto dell'ordine",
  paroleChiave: ["disposizioni", "ordine", "podio", "PIN", "semplici", "con ripetizione"],
  formule: [
    String.raw`D_{n,k} = \frac{n!}{(n-k)!} \qquad \text{(disposizioni semplici)}`,
    String.raw`D'_{n,k} = n^k \qquad \text{(disposizioni con ripetizione)}`
  ],
  notaFormula: String.raw`Qui $n$ è il numero totale di oggetti disponibili e $k$ è quanti ne scegli. Ricorda: l'ordine conta! Nelle disposizioni semplici deve essere $k \le n$; con ripetizione $k$ può anche superare $n$.`,
  partenza: String.raw`<p>Quando partecipano $10$ atleti a una gara, sul podio (oro, argento, bronzo) non ci vanno tutti ma solo $3$, e arrivare 1° è ben diverso da arrivare 3°. Ogni volta che scegli $k$ elementi su $n$ e <strong>l'ordine in cui escono è importante</strong>, stai usando le <strong>disposizioni</strong>.</p>`,
  spiegazione: String.raw`<p>Ci sono due casi possibili:</p>
<p><strong>Disposizioni semplici ($D_{n,k}$):</strong> non puoi ripetere lo stesso elemento (lo stesso atleta non può vincere sia l'oro che l'argento). Moltiplichi $k$ fattori a scendere partendo da $n$, cioè $n \cdot (n-1) \cdots (n-k+1)$, che si scrive in modo compatto come $\frac{n!}{(n-k)!}$.</p>
<p><strong>Disposizioni con ripetizione ($D'_{n,k}$):</strong> puoi scegliere più volte lo stesso elemento (come le cifre del PIN di un telefono). Per ognuno dei $k$ posti hai sempre tutte le $n$ opzioni, quindi moltiplichi $n$ per se stesso $k$ volte: $n^k$.</p>`,
  titoloDimostrazione: "Da dove viene e come si ricava",
  dimostrazione: [
    {
      titolo: "Passo 1: disposizioni semplici come caselle da riempire",
      testo: String.raw`Abbiamo $k$ caselle ordinate e $n$ elementi diversi senza ripetizione. Nella 1ª casella abbiamo $n$ scelte, nella 2ª ne restano $n-1$, nella 3ª ne restano $n-2$... fino alla $k$-esima casella, dove ne restano $n - k + 1$. Il totale è $D_{n,k} = n(n-1)(n-2)\cdots(n-k+1)$.`
    },
    {
      titolo: "Passo 2: riscriverle con i fattoriali",
      testo: String.raw`Per ottenere una formula chiusa, moltiplichiamo e dividiamo per $(n-k)!$: al numeratore si completa il prodotto fino a $1$ dando $n!$, mentre al denominatore resta $(n-k)!$. Così otteniamo $D_{n,k} = \frac{n!}{(n-k)!}$.`
    },
    {
      titolo: "Passo 3: disposizioni con ripetizione",
      testo: String.raw`Se gli elementi si possono ripetere, dopo aver riempito la 1ª casella le opzioni per la 2ª non diminuiscono: restano sempre $n$. Ripetendo questo ragionamento per tutte le $k$ caselle otteniamo $D'_{n,k} = \underbrace{n \cdot n \cdots n}_{k \text{ volte}} = n^k$.`
    }
  ],
  esempio: {
    testo: String.raw`1) In quanti modi si può formare il podio (oro, argento, bronzo) di una gara con $10$ atleti?<br>2) Quanti PIN diversi di $4$ cifre si possono creare usando le cifre da $0$ a $9$?`,
    svolgimento: String.raw`<p><strong>1) Podio (senza ripetizione, $n = 10$, $k = 3$):</strong></p>
<p>$$D_{10,3} = \frac{10!}{(10-3)!} = \frac{10!}{7!} = 10 \cdot 9 \cdot 8 = 720$$</p>
<p>Esistono $720$ podi diversi.</p>
<p><strong>2) PIN di 4 cifre (con ripetizione, $n = 10$, $k = 4$):</strong></p>
<p>$$D'_{10,4} = 10^4 = 10\,000$$</p>
<p>I PIN possibili vanno da $0000$ a $9999$: sono esattamente $10\,000$.</p>`
  },
  attenzione: String.raw`<p>Una trappola classica è credere che $D_{n,k}$ si fermi al fattore $n-k$. In realtà si ferma a <strong>$n-k+1$</strong>! Per controllare, conta quanti numeri stai moltiplicando: devono essere esattamente $k$. Nel caso $D_{10,3}$ moltiplichi $3$ numeri ($10 \cdot 9 \cdot 8$), non $4$.</p>`
});
