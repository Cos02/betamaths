window.FORMULARIO_VOCE({
  id: "combinazioni",
  categoria: "combinatoria-statistica",
  sottocategoria: "calcolo-combinatorio",
  titolo: "Combinazioni",
  sottotitolo: "Scegliere un gruppo di elementi quando l'ordine non conta",
  paroleChiave: ["combinazioni", "binomiale", "gruppi", "stelline e sbarrette", "stars and bars", "ordine irrilevante"],
  formule: [
    String.raw`C_{n,k} = \binom{n}{k} = \frac{n!}{k!\,(n-k)!} \qquad \text{(combinazioni semplici)}`,
    String.raw`C'_{n,k} = \binom{n+k-1}{k} = \frac{(n+k-1)!}{k!\,(n-1)!} \qquad \text{(combinazioni con ripetizione)}`
  ],
  notaFormula: String.raw`Il simbolo $\binom{n}{k}$ si chiama coefficiente binomiale e si legge "enne su kappa". Ricorda: nelle combinazioni Marco-Luca-Anna e Anna-Marco-Luca sono lo stesso identico gruppo.`,
  partenza: String.raw`<p>Se devi formare una squadra o scegliere $3$ rappresentanti di classe, non importa chi hai chiamato per primo: conta soltanto <strong>chi fa parte del gruppo</strong>. Ogni volta che l'ordine non fa differenza, entrano in gioco le <strong>combinazioni</strong>.</p>`,
  spiegazione: String.raw`<p><strong>Combinazioni semplici ($C_{n,k}$):</strong> scegli $k$ elementi distinti da un totale di $n$, senza ripetizioni e senza curarti dell'ordine. Sono sempre meno delle disposizioni, proprio perché raggruppano insieme tutte le permutazioni degli stessi $k$ oggetti.</p>
<p><strong>Combinazioni con ripetizione ($C'_{n,k}$):</strong> scegli $k$ elementi potendo ripeterli, sempre senza badare all'ordine. È il caso classico della gelateria: prendere 3 palline scegliendo tra 4 gusti (puoi anche chiedere 2 palline di cioccolato e 1 di fragola, e non ti importa l'ordine).</p>`,
  titoloDimostrazione: "Da dove viene e come si ricava",
  dimostrazione: [
    {
      titolo: "Passo 1: combinazioni semplici partendo dalle disposizioni",
      testo: String.raw`Se l'ordine contasse, avremmo $D_{n,k} = \frac{n!}{(n-k)!}$ sequenze. Ma ogni singolo gruppo di $k$ elementi può essere riordinato in $P_k = k!$ modi diversi, che per noi rappresentano lo stesso identico gruppo. Per eliminare questi doppioni dividiamo per $k!$: otteniamo $C_{n,k} = \frac{D_{n,k}}{k!} = \frac{n!}{k!(n-k)!}$.`
    },
    {
      titolo: "Passo 2: combinazioni con ripetizione (stelline e sbarrette)",
      testo: String.raw`Immagina le $k$ scelte come $k$ stelline ($\star$) identiche da distribuire in $n$ scatole (i gusti del gelato). Per separare $n$ scatole ti servono $n-1$ divisori, cioè sbarrette ($\mid$). Ad esempio, con $n=4$ gusti e $k=3$ palline, la fila $\star\star\mid\star\mid\mid$ significa "2 del 1° gusto, 1 del 2°, 0 del 3°, 0 del 4°".`
    },
    {
      titolo: "Passo 3: contare le disposizioni di stelline e sbarrette",
      testo: String.raw`In tutto hai una fila di $k + (n - 1) = n + k - 1$ simboli. Ti basta scegliere quali $k$ posizioni assegnare alle stelline (e le restanti saranno automaticamente sbarrette). Il numero di modi per farlo è proprio $\binom{n+k-1}{k} = \frac{(n+k-1)!}{k!(n-1)!}$.`
    }
  ],
  esempio: {
    testo: String.raw`1) In quanti modi si possono scegliere $3$ rappresentanti in una classe di $10$ studenti?<br>2) In gelateria ci sono $4$ gusti e vuoi un cono da $3$ palline (gusti ripetibili, ordine irrilevante): quante combinazioni diverse puoi ottenere?`,
    svolgimento: String.raw`<p><strong>1) Rappresentanti (semplici, $n = 10$, $k = 3$):</strong></p>
<p>$$C_{10,3} = \frac{10!}{3!\,7!} = \frac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = \frac{720}{6} = 120$$</p>
<p>Ci sono $120$ terne possibili.</p>
<p><strong>2) Cono gelato (con ripetizione, $n = 4$, $k = 3$):</strong></p>
<p>$$C'_{4,3} = \frac{(4+3-1)!}{3!\,(4-1)!} = \frac{6!}{3!\,3!} = \frac{6 \cdot 5 \cdot 4}{3 \cdot 2 \cdot 1} = \frac{120}{6} = 20$$</p>
<p>Puoi comporre $20$ coni diversi.</p>`
  },
  attenzione: String.raw`<p>La confusione più frequente è scambiare <strong>$n$</strong> e <strong>$k$</strong> nelle combinazioni con ripetizione: <strong>$n$</strong> è sempre il numero di <em>tipi/categorie</em> tra cui scegli (i gusti del gelato), mentre <strong>$k$</strong> è <em>quanti oggetti prendi</em> (le palline sul cono). Nota che con la ripetizione $k$ può essere anche più grande di $n$!</p>`
});
