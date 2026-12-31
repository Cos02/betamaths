window.FORMULARIO_VOCE({
  id: "triangolazione-punti-interni",
  categoria: "poligoni-cerchio",
  sottocategoria: "poligoni",
  titolo: "Triangolazione con punti interni",
  sottotitolo: "Quanti triangoli si ottengono aggiungendo m punti dentro un poligono di n lati",
  paroleChiave: ["triangolazione", "punti interni", "poligono", "triangoli", "somma angoli"],
  formula: String.raw`T = 2m + n - 2`,
  notaFormula: String.raw`$n$ = numero di lati (vertici sul bordo), $m$ = numero di punti scelti all'interno.`,
  diagramma: "triangolazione-interna",
  partenza: String.raw`<p>Immagina un poligono convesso di $n$ lati sul cui interno disegni $m$ puntini sparsi (non tre allineati e nessuno sui lati). Poi tracci dei segmenti che non si incrociano mai per collegare i vertici e i puntini interni fino a riempire tutto il poligono con triangoli non sovrapposti. Qualunque sia il modo in cui li disegni, otterrai <strong>sempre esattamente lo stesso numero di triangoli</strong>!</p>`,
  spiegazione: String.raw`<p>La formula $T = 2m + n - 2$ ti dice subito quanti triangoli riempiranno il poligono:</p>
<ul>
  <li>Se non aggiungi punti interni ($m = 0$), ritrovi la classica triangolazione dalle diagonali: $T = n - 2$.</li>
  <li>Ogni singolo punto interno che aggiungi aumenta sempre il numero totale di triangoli esattamente di $2$!</li>
</ul>`,
  titoloDimostrazione: "La dimostrazione con la somma degli angoli",
  dimostrazione: [
    {
      titolo: "Passo 1: Conta tutti gli angoli guardando i triangoli",
      testo: String.raw`Se alla fine hai ottenuto $T$ triangoli e ogni triangolo ha una somma angolare di $180^\circ$, allora la somma di <em>tutti</em> gli angoli di <em>tutti</em> i triangoli messi insieme è $180^\circ \cdot T$.`
    },
    {
      titolo: "Passo 2: Conta gli stessi angoli guardando dove si trovano",
      testo: String.raw`Quelli stessi angoli si radunano in due soli posti: lungo il bordo formano gli angoli interni del poligono, la cui somma è $(n - 2)\cdot 180^\circ$; attorno a ciascuno degli $m$ punti interni completano un intero angolo giro di $360^\circ$, contribuendo per $m \cdot 360^\circ$.`
    },
    {
      titolo: "Passo 3: Uguaglia i due modi di contare",
      testo: String.raw`Scriviamo l'uguaglianza: $180^\circ \cdot T = (n - 2)\cdot 180^\circ + m \cdot 360^\circ$.`
    },
    {
      titolo: "Passo 4: Dividi tutto per 180°",
      testo: String.raw`Poiché $\frac{360^\circ}{180^\circ} = 2$, semplificando ogni termine per $180^\circ$ resta immediatamente: $T = (n - 2) + 2m = 2m + n - 2$.`
    }
  ],
  esempio: {
    testo: String.raw`Un esagono ($n = 6$) contiene $m = 3$ punti interni. In quanti triangoli viene suddiviso da una triangolazione completa? (Esempio del quaderno, pag. 37.)`,
    svolgimento: String.raw`<p>Sostituiamo $n = 6$ e $m = 3$ nella formula:</p><p>$T = 2 \cdot 3 + 6 - 2 = 6 + 6 - 2 = 10$ triangoli.</p><p>Verifica con gli angoli: $10$ triangoli sommano $10 \cdot 180^\circ = 1800^\circ$. Sul bordo l'esagono somma $(6-2)\cdot 180^\circ = 720^\circ$ e i $3$ punti interni sommano $3 \cdot 360^\circ = 1080^\circ$. Totale: $720^\circ + 1080^\circ = 1800^\circ$. Perfetto!</p>`
  },
  attenzione: String.raw`<p>La formula $T = 2m + n - 2$ vale se tutti gli $m$ punti stanno <strong>strettamente dentro</strong> il poligono e nessun triangolo "contiene" un punto sul mezzo di un lato (cioè nessun segmento è interrotto a metà da un punto). Ogni segmento deve andare da un vertice/punto a un altro senza attraversamenti.</p>`
});
