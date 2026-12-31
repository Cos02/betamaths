window.FORMULARIO_VOCE({
  id: "raggio-inscritta-rettangolo",
  categoria: "poligoni-cerchio",
  sottocategoria: "circonferenza-teoremi",
  titolo: "Raggio della circonferenza inscritta in un triangolo rettangolo",
  sottotitolo: "Scorciatoia immediata con cateti e ipotenusa (senza calcolare l'area)",
  paroleChiave: ["triangolo rettangolo", "circonferenza inscritta", "raggio", "cateti", "ipotenusa", "tangenti"],
  formula: String.raw`r = \frac{a + b - c}{2}`,
  notaFormula: String.raw`Dove $a$ e $b$ sono i due cateti e $c$ è l'ipotenusa (quaderno, pag. 39).`,
  diagramma: "raggio-inscritta-rettangolo",
  partenza: String.raw`<p>Nei triangoli qualsiasi, trovare il raggio $r$ della circonferenza inscritta richiede di calcolare l'area e il semiperimetro. Ma se il triangolo è <strong>rettangolo</strong>, esiste una scorciatoia fulminea: sommi i due cateti, togli l'ipotenusa e dividi per $2$!</p>`,
  spiegazione: String.raw`<p>La formula $r = \frac{a + b - c}{2}$ si ricorda benissimo come "somma dei cateti meno ipotenusa, diviso due". Inoltre, se sai già che il triangolo è rettangolo, puoi notare la curiosa relazione con il raggio circoscritto $R = \frac{c}{2}$: infatti $a + b = 2(r + R)$!</p>`,
  titoloDimostrazione: "Dimostrazione con i segmenti di tangenza",
  dimostrazione: [
    {
      titolo: "Passo 1: Comparirà un quadratino sull'angolo retto",
      testo: String.raw`Chiama $C$ il vertice dell'angolo retto, $I$ il centro della circonferenza inscritta e $M, N, T$ i punti di tangenza rispettivamente sul cateto $a = BC$, sul cateto $b = AC$ e sull'ipotenusa $c = AB$. I raggi $IM$ e $IN$ valgono $r$ e sono perpendicolari ai cateti: poiché anche $\angle MCN = 90^\circ$, la figura $IMCN$ è un <strong>quadrato</strong> di lato $r$. Quindi $CM = CN = r$.`
    },
    {
      titolo: "Passo 2: Scrivi i pezzi rimanenti dei cateti",
      testo: String.raw`Sul cateto $a$ resta il segmento $BM = a - r$. Sul cateto $b$ resta il segmento $AN = b - r$.`
    },
    {
      titolo: "Passo 3: Trasporta i pezzi sull'ipotenusa",
      testo: String.raw`Per il teorema dei segmenti di tangenza da un punto esterno, le due tangenti da $B$ sono uguali ($BT = BM = a - r$) e le due tangenti da $A$ sono uguali ($AT = AN = b - r$).`
    },
    {
      titolo: "Passo 4: Somma e isola r",
      testo: String.raw`L'intera ipotenusa $c$ è la somma dei due pezzi $BT + AT$: quindi $c = (a - r) + (b - r) = a + b - 2r$. Portando $2r$ a sinistra e $c$ a destra si ottiene $2r = a + b - c$, ovvero $r = \frac{a + b - c}{2}$.`
    }
  ],
  esempio: {
    testo: String.raw`Trova il raggio della circonferenza inscritta nel triangolo rettangolo $3$-$4$-$5$ (cateti $a = 3\text{ cm}$, $b = 4\text{ cm}$, ipotenusa $c = 5\text{ cm}$).`,
    svolgimento: String.raw`<p>Sostituiamo direttamente nella formula:</p><p>$r = \frac{3 + 4 - 5}{2} = \frac{2}{2} = 1\text{ cm}$.</p><p>Controllo con la formula generale $r = \frac{A}{p}$: $A = \frac{3\cdot 4}{2} = 6$, $p = \frac{3+4+5}{2} = 6$, quindi $r = \frac{6}{6} = 1\text{ cm}$. Identico!</p>`
  },
  attenzione: String.raw`<p>Questa scorciatoia vale <strong>soltanto per i triangoli rettangoli</strong> (perché sfrutta il quadratino $IMCN$ con angolo retto in $C$)! Inoltre controlla di mettere il segno meno davanti all'<strong>ipotenusa</strong> $c$, cioè al lato più lungo, e non davanti a uno dei cateti.</p>`
});
