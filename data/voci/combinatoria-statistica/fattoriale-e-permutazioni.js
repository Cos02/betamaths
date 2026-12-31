window.FORMULARIO_VOCE({
  id: "fattoriale-e-permutazioni",
  categoria: "combinatoria-statistica",
  sottocategoria: "calcolo-combinatorio",
  titolo: "Fattoriale e permutazioni",
  sottotitolo: "Contare in quanti modi puoi mettere in fila tutti gli elementi",
  paroleChiave: ["fattoriale", "permutazioni", "anagrammi", "ripetizione", "ordine", "n!"],
  formule: [
    String.raw`n! = n \cdot (n-1) \cdot (n-2) \cdots 2 \cdot 1, \qquad 0! = 1`,
    String.raw`P_n = n! \qquad \text{(permutazioni semplici)}`,
    String.raw`P_n^{(r_1, r_2, \dots, r_k)} = \frac{n!}{r_1!\, r_2! \cdots r_k!} \qquad \text{(permutazioni con ripetizione)}`
  ],
  notaFormula: String.raw`Il punto esclamativo non è uno scherzo: $n!$ si legge "enne fattoriale" ed è il prodotto di tutti i numeri interi da $1$ fino a $n$.`,
  partenza: String.raw`<p>Immagina di avere una fila di sedie vuote e un gruppo di amici tutti diversi: in quanti modi possibili puoi farli sedere? Le <strong>permutazioni</strong> rispondono esattamente a questa domanda: usi <em>tutti</em> gli elementi a disposizione e ti interessa <em>l'ordine</em> in cui li metti.</p>`,
  spiegazione: String.raw`<p>Il <strong>fattoriale</strong> $n!$ è lo strumento base del calcolo combinatorio: moltiplica $n$ per ogni numero intero positivo più piccolo fino a $1$. Per esempio, $5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$.</p>
<p>Se gli $n$ elementi sono tutti distinti (permutazioni semplici), il numero di ordinamenti possibili è semplicemente $P_n = n!$.</p>
<p>Se invece alcuni elementi sono identici tra loro (come le lettere doppie in una parola), scambiare tra loro due elementi uguali non crea un nuovo ordinamento. Per non contarli più volte, si divide $n!$ per i fattoriali delle rispettive ripetizioni $r_1!, r_2!, \dots, r_k!$.</p>`,
  titoloDimostrazione: "Da dove viene e come si ricava",
  dimostrazione: [
    {
      titolo: "Passo 1: perché le permutazioni semplici valgono n!",
      testo: String.raw`Pensa di riempire $n$ posti uno dopo l'altro. Per il 1° posto puoi scegliere tra tutti gli $n$ elementi. Per il 2° posto te ne restano $n-1$. Per il 3° posto te ne restano $n-2$, e così via fino all'ultimo posto, dove resta $1$ sola scelta. Moltiplicando tutte le possibilità si ottiene $n \cdot (n-1) \cdot (n-2) \cdots 2 \cdot 1 = n!$.`
    },
    {
      titolo: "Passo 2: perché si definisce 0! = 1",
      testo: String.raw`Dalla regola $n! = n \cdot (n-1)!$ ricaviamo $(n-1)! = \frac{n!}{n}$. Se sostituiamo $n = 1$, otteniamo $0! = \frac{1!}{1} = 1$. È la convenzione che mantiene coerenti tutte le formule del calcolo combinatorio.`
    },
    {
      titolo: "Passo 3: togliere i doppioni nelle permutazioni con ripetizione",
      testo: String.raw`Se un elemento compare $r_1$ volte, quelle $r_1$ copie uguali si possono scambiare tra loro in $r_1!$ modi senza cambiare l'aspetto finale. Lo stesso vale per ogni altro gruppo di elementi uguali ($r_2!, \dots, r_k!$). Quindi il totale $n!$ conta ogni configurazione distinta esattamente $r_1! \cdot r_2! \cdots r_k!$ volte: dividendo si ottiene la formula corretta.`
    }
  ],
  esempio: {
    testo: String.raw`Calcola quanti anagrammi (anche privi di senso) si possono formare con le lettere della parola <strong>CASA</strong>.`,
    svolgimento: String.raw`<p>La parola <strong>CASA</strong> ha $n = 4$ lettere totali: C, A, S, A.</p>
<p>La lettera <strong>A</strong> compare $r_1 = 2$ volte, mentre C e S compaiono $1$ volta ciascuna ($1! = 1$).</p>
<p>Applichiamo la formula delle permutazioni con ripetizione:</p>
<p>$$P_4^{(2)} = \frac{4!}{2!} = \frac{4 \cdot 3 \cdot 2 \cdot 1}{2 \cdot 1} = \frac{24}{2} = 12$$</p>
<p>Ci sono esattamente $12$ anagrammi distinti (la metà dei $24$ che avremmo avuto se le lettere fossero state tutte diverse).</p>`
  },
  attenzione: String.raw`<p>Non dimenticare la regola d'oro: <strong>$0! = 1$</strong>, mai $0$! Se valesse $0$, comparirebbe al denominatore di tantissime formule rendendole impossibili. Inoltre, fai attenzione a non confondere permutazioni e disposizioni: nelle permutazioni usi <em>sempre tutti</em> gli $n$ elementi.</p>`
});
