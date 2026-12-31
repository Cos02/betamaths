window.FORMULARIO_VOCE({
  id: "numeri-complessi-base",
  categoria: "algebra",
  sottocategoria: "funzioni-complessi",
  titolo: "Numeri complessi e unità immaginaria i",
  sottotitolo: "Introduzione a i² = −1, ciclo delle potenze e perché non esiste < o >",
  paroleChiave: ["complessi", "immaginari", "unita immaginaria", "i^2 = -1", "potenze di i", "delta negativo"],
  formule: [
    String.raw`i^2 = -1, \qquad z = a + bi \quad (a, b \in \mathbb{R})`,
    String.raw`i^0 = 1, \quad i^1 = i, \quad i^2 = -1, \quad i^3 = -i, \quad i^4 = 1 \;\text{ (ciclo di 4)}`
  ],
  notaFormula: String.raw`In $z = a + bi$, $a$ è la <strong>parte reale</strong> e $b$ è la <strong>parte immaginaria</strong>. Quando $b = 0$ ritrovi tutti i soliti numeri reali!`,
  partenza: String.raw`<p>Nei numeri reali non esiste nessun numero il cui quadrato faccia $-1$ (un numero positivo al quadrato è positivo, un negativo al quadrato è positivo e zero al quadrato è zero). Così un'equazione come $x^2 + 1 = 0$ non ha soluzioni reali. I matematici hanno allora "allargato" il mondo dei numeri introducendo un nuovo mattoncino chiamato <strong>unità immaginaria</strong> $i$, definito proprio dalla regola $i^2 = -1$!</p>`,
  spiegazione: String.raw`<ul><li><strong>Come si calcolano i numeri complessi:</strong> tratti $i$ come una normale lettera algebrica, e ogni volta che compare $i^2$ lo sostituisci con $-1$!</li><li><strong>Potenze enormi di $i$:</strong> si ripetono sempre nello stesso giro di 4 valori ($1,\ i,\ -1,\ -i$). Per calcolare $i^n$ dividi l'esponente $n$ per $4$ e tieni solo il <strong>resto</strong>: ad esempio $2025 = 4 \cdot 506 + 1$ ha resto $1$, quindi $i^{2025} = i^1 = i$!</li><li><strong>Risolvere equazioni con $\Delta < 0$:</strong> se nel discriminante esce un numero negativo come $-20$, lo scrivi come $20 \cdot i^2$, così la radice diventa $\pm i\sqrt{20} = \pm 2i\sqrt{5}$.</li></ul>`,
  titoloDimostrazione: "Perché nei numeri complessi non puoi scrivere < oppure >",
  dimostrazione: [
    {
      titolo: "Supponiamo per assurdo di poter ordinare i complessi",
      testo: String.raw`Vorremmo un ordinamento come quello dei numeri reali, dove per ogni numero diverso da $0$ vale o $z > 0$ oppure $z < 0$, e dove il prodotto di due numeri positivi è sempre positivo. Siccome $i \neq 0$ (perché $0^2 = 0 \neq -1$), ci sarebbero solo due possibilità.`
    },
    {
      titolo: "Caso 1: proviamo i > 0",
      testo: String.raw`Se $i$ fosse positivo, moltiplicando $i$ per se stesso (positivo per positivo) otterremmo $i^2 > 0$, cioè $-1 > 0$. Assurdo!`
    },
    {
      titolo: "Caso 2: proviamo i < 0",
      testo: String.raw`Se $i$ fosse negativo, allora il suo opposto $-i$ sarebbe positivo ($-i > 0$). Moltiplicandolo per se stesso otterremmo $(-i)^2 > 0$. Ma $(-i)^2 = (-1)^2 i^2 = i^2 = -1$, quindi di nuovo $-1 > 0$. Assurdo! Conclusione: i numeri complessi stanno su un <em>piano</em> (il piano di Gauss), non su una retta, quindi non ha senso dire che uno è "più grande" di un altro.`
    }
  ],
  esempio: {
    testo: String.raw`Risolvi l'equazione $x^2 + 2x + 6 = 0$ nei numeri complessi (esempio dagli appunti, p. 21).`,
    svolgimento: String.raw`<p>Qui $a = 1$, $b = 2$, $c = 6$. Calcoliamo il discriminante: $$\Delta = 2^2 - 4(1)(6) = 4 - 24 = -20$$ Nei numeri reali non ci sono soluzioni. Nei complessi scriviamo $-20 = 20 i^2 = 4 \cdot 5 \cdot i^2$, perciò $\pm\sqrt{\Delta} = \pm 2i\sqrt{5}$. Inseriamo nella formula risolutiva: $$x_{1,2} = \frac{-2 \pm 2i\sqrt{5}}{2} = -1 \pm i\sqrt{5}$$ Verifica sostituendo $x = -1 + i\sqrt{5}$: $$x^2 = 1 - 2i\sqrt{5} + 5i^2 = 1 - 2i\sqrt{5} - 5 = -4 - 2i\sqrt{5}$$ Sommando $2x = -2 + 2i\sqrt{5}$ e $+6$: $(-4 - 2 + 6) + (-2i\sqrt{5} + 2i\sqrt{5}) = 0$. Perfetto!</p>`
  },
  attenzione: String.raw`<p>Attento a non applicare a cuor leggero la regola $\sqrt{a}\cdot\sqrt{b} = \sqrt{ab}$ con numeri negativi! Se scrivessi $\sqrt{-1}\cdot\sqrt{-1} = \sqrt{(-1)(-1)} = \sqrt{1} = 1$, otterresti l'errore $i^2 = 1$ al posto di $i^2 = -1$. Trasforma sempre prima i negativi sotto radice usando $i$ (es. $\sqrt{-4} = 2i$) e poi moltiplica!</p>`
});
