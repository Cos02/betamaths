window.FORMULARIO_VOCE({
  id: "media-geometrica",
  categoria: "combinatoria-statistica",
  sottocategoria: "statistica",
  titolo: "Media geometrica",
  sottotitolo: "La media giusta quando i numeri si moltiplicano invece di sommarsi",
  paroleChiave: ["media geometrica", "radice n-esima", "prodotto", "tassi di crescita", "variazioni percentuali"],
  formula: String.raw`M_g = \sqrt[n]{x_1 \cdot x_2 \cdots x_n} \qquad \text{(con } x_1, x_2, \dots, x_n > 0\text{)}`,
  notaFormula: String.raw`Invece di sommare $n$ numeri e dividere per $n$, li <strong>moltiplichi</strong> tutti e poi estrai la <strong>radice $n$-esima</strong>.`,
  partenza: String.raw`<p>Se nella media aritmetica cerchi un numero unico che, ripetuto $n$ volte e <em>sommato</em>, dia la stessa somma dei dati, nella <strong>media geometrica</strong> cerchi un numero unico che, ripetuto $n$ volte e <em>moltiplicato</em>, dia lo stesso prodotto dei dati.</p>`,
  spiegazione: String.raw`<p>Si usa soprattutto quando si lavora con rapporti, fattori di crescita o interessi composti nel tempo (per esempio: un investimento che raddoppia un anno e si moltiplica per $8$ l'anno dopo ha come fattore medio $\sqrt{2 \cdot 8} = \sqrt{16} = 4$).</p>
<p>Una proprietà bellissima e sempre vera è che, per numeri positivi, la media geometrica non supera mai la media aritmetica: $M_g \le \bar{x}$ (sono uguali solo se tutti i valori sono identici).</p>`,
  titoloDimostrazione: "Da dove viene e come si ricava",
  dimostrazione: [
    {
      titolo: "Passo 1: sostituire i dati con un solo numero costante",
      testo: String.raw`Vogliamo trovare un valore costante $M_g$ tale che moltiplicarlo per se stesso $n$ volte dia lo stesso prodotto dei dati iniziali: $M_g \cdot M_g \cdots M_g = x_1 \cdot x_2 \cdots x_n$, cioè $M_g^n = x_1 \cdot x_2 \cdots x_n$.`
    },
    {
      titolo: "Passo 2: estrarre la radice n-esima",
      testo: String.raw`Per isolare $M_g$ applichiamo la radice $n$-esima a entrambi i membri (che è l'operazione inversa dell'elevamento alla $n$-esima potenza): $M_g = \sqrt[n]{x_1 \cdot x_2 \cdots x_n}$.`
    }
  ],
  esempio: {
    testo: String.raw`Calcola la media geometrica dei $5$ numeri positivi: $$1,\; 4,\; 3,\; 2,\; 6$$`,
    svolgimento: String.raw`<p>Qui ci sono $n = 5$ valori. Prima calcoliamo il loro prodotto:</p>
<p>$$1 \cdot 4 \cdot 3 \cdot 2 \cdot 6 = 144$$</p>
<p>Poi estraiamo la radice quinta ($n = 5$):</p>
<p>$$M_g = \sqrt[5]{144} \approx 2{,}70$$</p>
<p><em>Confronto veloce:</em> la media aritmetica degli stessi numeri sarebbe $\frac{1+4+3+2+6}{5} = \frac{16}{5} = 3{,}2$. Come promesso, $M_g < \bar{x}$ ($2{,}70 < 3{,}2$).</p>`
  },
  attenzione: String.raw`<p>Fai attenzione all'indice della radice: non è sempre la radice quadrata! Se hai $5$ numeri devi fare la <strong>radice quinta</strong> ($\sqrt[5]{\cdot}$), se ne hai $3$ la <strong>radice cubica</strong> ($\sqrt[3]{\cdot}$). Inoltre la media geometrica si usa solo con <strong>numeri positivi</strong>: se c'è uno zero il prodotto si annulla subito, e con i negativi possono nascere problemi con le radici di indice pari.</p>`
});
