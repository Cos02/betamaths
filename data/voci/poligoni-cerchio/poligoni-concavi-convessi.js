window.FORMULARIO_VOCE({
  id: "poligoni-concavi-convessi",
  categoria: "poligoni-cerchio",
  sottocategoria: "poligoni",
  titolo: "Poligoni concavi e convessi",
  sottotitolo: "Come riconoscere subito se un poligono ha una rientranza oppure no",
  paroleChiave: ["poligono", "concavo", "convesso", "angolo", "rientranza", "prolungamento", "lati"],
  formula: String.raw`\text{Convesso: ogni angolo interno } < 180^\circ`,
  notaFormula: String.raw`Un poligono è concavo se ha almeno un angolo interno maggiore di $180^\circ$.`,
  diagramma: "concavo-convesso",
  partenza: String.raw`<p>Un <strong>poligono</strong> è una figura piana chiusa formata da una spezzata di segmenti (i <em>lati</em>) che non si incrociano. Prima ancora di calcolare aree o angoli, conviene sapere se la figura è "piena e regolare verso l'esterno" oppure se presenta una "rientranza" verso l'interno.</p>`,
  spiegazione: String.raw`<p>Esistono tre modi equivalenti e facilissimi per distinguere un poligono <strong>convesso</strong> da uno <strong>concavo</strong>:</p>
<ul>
  <li><strong>Test degli angoli interni:</strong> se tutti gli angoli interni sono minori di $180^\circ$ (cioè più piccoli di un angolo piatto), il poligono è convesso. Se anche solo uno supera $180^\circ$ (angolo concavo), il poligono è concavo.</li>
  <li><strong>Test del segmento:</strong> scegli due punti qualsiasi dentro il poligono e uniscili con un segmento. Nel convesso il segmento resta sempre tutto dentro; nel concavo puoi trovare due punti il cui segmento esce fuori dalla figura.</li>
  <li><strong>Test dei prolungamenti dei lati:</strong> se prolunghi un lato all'infinito, in un poligono convesso tutta la figura resta sempre dalla stessa parte della retta. In un poligono concavo, prolungando almeno uno dei lati, la retta "taglia in due" la figura entrando al suo interno.</li>
</ul>`,
  titoloDimostrazione: "Perché i triangoli sono sempre convessi?",
  dimostrazione: [
    {
      titolo: "Passo 1: Somma degli angoli di un triangolo",
      testo: String.raw`In qualsiasi triangolo la somma dei tre angoli interni vale esattamente $180^\circ$.`
    },
    {
      titolo: "Passo 2: Ogni angolo deve essere positivo",
      testo: String.raw`Se un angolo fosse $\ge 180^\circ$, agli altri due resterebbero $0^\circ$ o meno, cosa impossibile per un triangolo vero. Quindi ogni triangolo ha tutti e tre gli angoli strettamente minori di $180^\circ$ ed è sempre convesso.`
    },
    {
      titolo: "Passo 3: Dal quadrilatero in poi",
      testo: String.raw`Con $n = 4$ lati la somma degli angoli sale a $360^\circ$. A quel punto un angolo può benissimo superare $180^\circ$ (ad esempio $210^\circ$) lasciando $150^\circ$ da dividere tra gli altri tre: ecco perché il poligono concavo più semplice possibile è un quadrilatero a forma di freccia o boomerang.`
    }
  ],
  esempio: {
    testo: String.raw`Un quadrilatero ha angoli interni di $40^\circ$, $50^\circ$, $40^\circ$ e $230^\circ$. È concavo o convesso?`,
    svolgimento: String.raw`<p>Controlliamo prima la somma: $40^\circ + 50^\circ + 40^\circ + 230^\circ = 360^\circ$, quindi il quadrilatero può esistere.</p><p>Poiché un angolo interno misura $230^\circ$ e $230^\circ > 180^\circ$, il poligono è <strong>concavo</strong> (ha una rientranza in corrispondenza di quel vertice).</p>`
  },
  attenzione: String.raw`<p>Non confondere il test del segmento con i vertici: nei poligoni concavi un segmento che unisce due punti interni può uscire fuori, e per questo alcune formule semplici (come la somma degli angoli esterni $= 360^\circ$) richiedono di fare molta attenzione e valgono nella loro forma standard per i poligoni <strong>convessi</strong>.</p>`
});
