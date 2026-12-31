window.FORMULARIO_VOCE({
  id: "sommatoria-produttoria",
  categoria: "successioni",
  sottocategoria: "progressioni",
  titolo: "Sommatoria (Σ) e Produttoria (Π)",
  sottotitolo: "Come leggere e usare i simboli compatti per somme e prodotti lunghi",
  paroleChiave: ["sommatoria", "sigma", "produttoria", "pi greco grande", "telescopica", "indice"],
  formule: [
    String.raw`\sum_{k=a}^{b} f(k) = f(a) + f(a+1) + \dots + f(b)`,
    String.raw`\prod_{k=a}^{b} f(k) = f(a) \cdot f(a+1) \cdots f(b)`
  ],
  notaFormula: String.raw`$\Sigma$ (Sigma maiuscola) sta per <strong>S</strong>omma; $\Pi$ (Pi maiuscola) sta per <strong>P</strong>rodotto. Il nome della lettera indice ($k$, $i$, $n$) non cambia mai il risultato!`,
  partenza: String.raw`<p>Scrivere $1^2 + 2^2 + 3^2 + \dots + 100^2$ con i puntini è un po' scomodo e a volte ambiguo. I matematici usano due simboli geniali che funzionano come un piccolo "ciclo": ti dicono <strong>da che numero partire</strong> (scritto sotto), <strong>dove fermarsi</strong> (scritto sopra) e <strong>che formula calcolare</strong> a ogni giro (scritta di fianco).</p>`,
  spiegazione: String.raw`<ul><li><strong>Sommatoria $\sum$:</strong> sostituisci $k$ con tutti i numeri interi da $a$ a $b$ (inclusi!), calcoli ogni pezzo $f(k)$ e li <strong>sommi</strong> tutti. Per esempio $\sum_{k=1}^{4} k^2 = 1^2 + 2^2 + 3^2 + 4^2 = 30$.</li><li><strong>Produttoria $\prod$:</strong> identica, ma invece di sommare <strong>moltiplichi</strong> tutti i pezzi! Per esempio $\prod_{k=1}^{n} k = 1 \cdot 2 \cdot 3 \cdots n = n!$ (il fattoriale!).</li><li><strong>Proprietà super utili:</strong> puoi portare fuori le costanti ($\sum c \cdot f(k) = c \sum f(k)$), spezzare una somma ($\sum [f(k) + g(k)] = \sum f(k) + \sum g(k)$) e ricordare che $\sum_{k=1}^{n} c = n \cdot c$.</li></ul>`,
  titoloDimostrazione: "Il trucco della somma telescopica",
  dimostrazione: [
    {
      titolo: "Cos'è un telescopio matematico",
      testo: String.raw`Quando il termine generale si può scrivere come differenza di due termini consecutivi, $f(k) = g(k) - g(k+1)$, scrivendo i pezzi in fila succede una magia: $$(g(1)-g(2)) + (g(2)-g(3)) + \dots + (g(n)-g(n+1))$$ Ogni pezzo negativo si chiude e si cancella con il pezzo positivo subito dopo, proprio come le sezioni di un cannocchiale che rientrano l'una nell'altra! Rimangono solo il <strong>primissimo</strong> e l'<strong>ultimissimo</strong>: $g(1) - g(n+1)$.`
    },
    {
      titolo: "Scomposizione classica di 1/(n² + n)",
      testo: String.raw`Notiamo che $\frac{1}{n^2 + n} = \frac{1}{n(n+1)} = \frac{1}{n} - \frac{1}{n+1}$. Verifichiamo facendo il denominatore comune: $\frac{(n+1) - n}{n(n+1)} = \frac{1}{n(n+1)}$. Perfetto!`
    }
  ],
  esempio: {
    testo: String.raw`Calcola $\sum_{n=1}^{5} \frac{1}{n^2 + n}$ (esempio dagli appunti, pp. 27–28) e $\prod_{k=1}^{4} \frac{k+1}{k}$.`,
    svolgimento: String.raw`<p><strong>1) Sommatoria telescopica:</strong> usiamo $\frac{1}{n^2+n} = \frac{1}{n} - \frac{1}{n+1}$ e scriviamo i 5 termini: $$\left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \left(\frac{1}{3} - \frac{1}{4}\right) + \left(\frac{1}{4} - \frac{1}{5}\right) + \left(\frac{1}{5} - \frac{1}{6}\right)$$ Tutti i termini intermedi si cancellano a coppie! Resta: $$1 - \frac{1}{6} = \frac{5}{6}$$ Verifica diretta: $\frac{1}{2} + \frac{1}{6} + \frac{1}{12} + \frac{1}{20} + \frac{1}{30} = \frac{30 + 10 + 5 + 3 + 2}{60} = \frac{50}{60} = \frac{5}{6}$.</p><p><strong>2) Produttoria telescopica:</strong> $$\prod_{k=1}^{4} \frac{k+1}{k} = \frac{2}{1} \cdot \frac{3}{2} \cdot \frac{4}{3} \cdot \frac{5}{4} = 5$$ Si semplificano in diagonale il $2$, il $3$ e il $4$, lasciando solo $\frac{5}{1} = 5$!</p>`
  },
  attenzione: String.raw`<p>Tre sviste classiche:<br>1) <strong>Contare i termini:</strong> da $k = a$ a $k = b$ inclusi i termini sono $b - a + 1$, non $b - a$!<br>2) <strong>Costante dentro la somma:</strong> $\sum_{k=1}^{5} 3$ fa $3+3+3+3+3 = 15$, <em>non</em> $3$!<br>3) <strong>Prodotto di somme vs somma di prodotti:</strong> in generale $\sum (a_k \cdot b_k) \neq \left(\sum a_k\right)\left(\sum b_k\right)$.</p>`
});
