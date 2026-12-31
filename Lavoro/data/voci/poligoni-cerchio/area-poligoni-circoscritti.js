window.FORMULARIO_VOCE({
  id: "area-poligoni-circoscritti",
  categoria: "poligoni-cerchio",
  sottocategoria: "circonferenza-teoremi",
  titolo: "Area dei poligoni circoscritti",
  sottotitolo: "Una formula universale che lega area, perimetro e raggio della circonferenza inscritta",
  paroleChiave: ["area", "poligono circoscritto", "semiperimetro", "raggio inscritto", "incentro"],
  formula: String.raw`A = \frac{P \cdot r}{2} = p \cdot r`,
  notaFormula: String.raw`$P$ = perimetro, $p = \frac{P}{2}$ = semiperimetro, $r$ = raggio della circonferenza inscritta (quaderno, pag. 44).`,
  diagramma: "poligono-circoscritto",
  partenza: String.raw`<p>Forse conosci già la formula $A = \frac{P \cdot a}{2}$ per i poligoni regolari. La sorpresa è che funziona anche per <strong>qualsiasi</strong> poligono (anche completamente irregolare!) purché al suo interno esista una circonferenza tangente a tutti i suoi lati: il raggio $r$ di quella circonferenza sostituisce esattamente l'apotema!</p>`,
  spiegazione: String.raw`<p>Chiamiamo $P$ il perimetro (somma di tutti i lati) e $p = \frac{P}{2}$ il <strong>semiperimetro</strong> (metà del perimetro). Se una circonferenza di raggio $r$ è inscritta nel poligono, l'area è semplicemente:</p>
<p>$A = \frac{P \cdot r}{2} = p \cdot r$.</p>
<p>Da qui si ricavano subito le due formule inverse comodissime: $r = \frac{2A}{P} = \frac{A}{p}$ e $P = \frac{2A}{r}$.</p>`,
  titoloDimostrazione: "Dimostrazione scomponendo il poligono in triangoli",
  dimostrazione: [
    {
      titolo: "Passo 1: Collega il centro I a tutti i vertici",
      testo: String.raw`Congiungi il centro $I$ della circonferenza inscritta (l'incentro) con ciascuno degli $n$ vertici del poligono. Ottieni $n$ triangoli che ricoprono tutto il poligono senza lasciare vuoti né sovrapposizioni.`
    },
    {
      titolo: "Passo 2: L'altezza di ogni triangolo vale r",
      testo: String.raw`Ogni lato del poligono è tangente alla circonferenza. Per una proprietà fondamentale, il raggio tracciato fino al punto di tangenza è sempre perpendicolare alla retta tangente: quindi l'altezza di <em>ogni singolo triangolo</em> rispetto al proprio lato è esattamente $r$!`
    },
    {
      titolo: "Passo 3: Somma le aree e raccogli r/2",
      testo: String.raw`Chiamando i lati $l_1, l_2, \dots, l_n$, l'area totale è: $A = \frac{l_1 r}{2} + \frac{l_2 r}{2} + \dots + \frac{l_n r}{2} = \frac{(l_1 + l_2 + \dots + l_n)\cdot r}{2} = \frac{P \cdot r}{2} = p \cdot r$.`
    }
  ],
  esempio: {
    testo: String.raw`Un quadrilatero circoscritto a una circonferenza di raggio $r = 3\text{ cm}$ ha lati $AB = 8\text{ cm}$, $BC = 7\text{ cm}$, $CD = 10\text{ cm}$, $AD = 11\text{ cm}$. Calcolane l'area.`,
    svolgimento: String.raw`<p>Verifichiamo che sia davvero circoscrittibile: $AB + CD = 8 + 10 = 18\text{ cm}$ e $BC + AD = 7 + 11 = 18\text{ cm}$. Perfetto!</p><p><strong>Perimetro e semiperimetro:</strong> $P = 8 + 7 + 10 + 11 = 36\text{ cm}$, quindi $p = \frac{36}{2} = 18\text{ cm}$.</p><p><strong>Area:</strong> $A = p \cdot r = 18 \cdot 3 = 54\text{ cm}^2$.</p>`
  },
  attenzione: String.raw`<p>Ricorda la differenza tra $P$ (maiuscolo = perimetro intero) e $p$ (minuscolo = semiperimetro, cioè metà perimetro)! Se scrivi $A = P \cdot r$ dimenticando di dividere per $2$, ottieni esattamente il doppio dell'area vera.</p>`
});
