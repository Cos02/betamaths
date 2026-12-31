window.FORMULARIO_VOCE({
  id: "progressione-geometrica",
  categoria: "successioni",
  sottocategoria: "progressioni",
  titolo: "Progressione geometrica",
  sottotitolo: "Termine n-esimo e somma dei primi n termini con il rapporto costante q",
  paroleChiave: ["progressione geometrica", "ragione q", "esponenziale", "somma geometrica", "telescopica", "potenze di 2"],
  formule: [
    String.raw`a_n = a_1 \cdot q^{n-1}`,
    String.raw`S_n = a_1 \cdot \frac{q^n - 1}{q - 1} \qquad (q \neq 1)`
  ],
  notaFormula: String.raw`$a_1$ è il primo termine e $q$ è la <strong>ragione</strong> (il numero per cui moltiplichi ogni volta). Se $q = 1$, i termini sono tutti uguali e la somma è semplicemente $S_n = n \cdot a_1$.`,
  partenza: String.raw`<p>Nella progressione aritmetica ogni volta <em>sommi</em> lo stesso numero. Nella <strong>progressione geometrica</strong> invece ogni volta <em>moltiplichi</em> per lo stesso numero $q$: per esempio $2,\ 4,\ 8,\ 16,\ 32,\ \dots$ (qui moltiplichi sempre per $q = 2$). I numeri crescono (o rimpiccioliscono, se $|q| < 1$) a una velocità impressionante!</p>`,
  spiegazione: String.raw`<ul><li><strong>Perché l'esponente è $n - 1$?</strong> Per il 1° termine moltiplichi $0$ volte per $q$ ($a_1 q^0 = a_1$); per il 2° una volta ($a_1 q^1$); per il 3° due volte ($a_1 q^2$); per l'$n$-esimo sempre $n - 1$ volte.</li><li><strong>Formula della somma:</strong> se $q$ è minore di $1$ (tipo $q = \frac{1}{2}$), per evitare segni meno sopra e sotto puoi scriverla in modo identico come $S_n = a_1 \cdot \frac{1 - q^n}{1 - q}$. Ricorda che l'esponente al numeratore è $n$ (il numero totale di termini che stai sommando!), <em>non</em> $n-1$!</li></ul>`,
  titoloDimostrazione: "Dimostrazione telescopica della somma (appunti, p. 41)",
  dimostrazione: [
    {
      titolo: "Passo 1: scriviamo la somma Sₙ",
      testo: String.raw`$$S_n = a_1 + a_1 q + a_1 q^2 + \dots + a_1 q^{n-1}$$`
    },
    {
      titolo: "Passo 2: moltiplichiamo tutta l'equazione per q",
      testo: String.raw`Ogni termine scivola di una potenza in avanti! $$qS_n = a_1 q + a_1 q^2 + \dots + a_1 q^{n-1} + a_1 q^n$$`
    },
    {
      titolo: "Passo 3: sottraiamo la prima riga dalla seconda",
      testo: String.raw`Quasi tutti i termini di mezzo sono identici e si cancellano a catena (effetto <em>telescopico</em>): sopravvivono solo l'ultimo termine della riga sopra ($a_1 q^n$) e il primo della riga sotto ($a_1$)! $$qS_n - S_n = a_1 q^n - a_1$$`
    },
    {
      titolo: "Passo 4: raccogliamo Sₙ e dividiamo per (q − 1)",
      testo: String.raw`$$(q - 1)S_n = a_1(q^n - 1)$$ Poiché $q \neq 1$, possiamo dividere per $(q - 1)$ e ottenere: $$S_n = a_1 \cdot \frac{q^n - 1}{q - 1}$$`
    }
  ],
  esempio: {
    testo: String.raw`Calcola la somma dei primi $20$ termini della progressione $2 + 4 + 8 + 16 + \dots$ (esempio dagli appunti, p. 41).`,
    svolgimento: String.raw`<p>Identifichiamo i tre dati: primo termine $a_1 = 2$, ragione $q = \frac{4}{2} = 2$, numero di termini $n = 20$.</p><p>Applichiamo la formula: $$S_{20} = 2 \cdot \frac{2^{20} - 1}{2 - 1} = 2 \cdot (2^{20} - 1) = 2^{21} - 2$$ Se vuoi anche il numero esatto: siccome $2^{10} = 1024$, si ha $2^{20} = 1\,048\,576$ e $2^{21} = 2\,097\,152$, quindi $S_{20} = 2\,097\,150$. Controllo sull'idea con soli 3 termini: $2 + 4 + 8 = 14$, e $2^{3+1} - 2 = 16 - 2 = 14$. Esatto!</p>`
  },
  attenzione: String.raw`<p>Non usare mai la formula con denominatore $q - 1$ quando $q = 1$, perché staresti dividendo per zero! E presta massima attenzione a distinguere la somma $1 + 2 + 4 + \dots + 2^{19}$ (che ha <strong>20</strong> termini e fa $2^{20} - 1$) da $2 + 4 + 8 + \dots$ con 20 termini (che parte da $a_1 = 2$, finisce a $2^{20}$ e fa $2^{21} - 2$): controllare sempre il caso piccolo $n = 2$ o $n = 3$ ti evita qualsiasi svista sull'esponente!</p>`
});
