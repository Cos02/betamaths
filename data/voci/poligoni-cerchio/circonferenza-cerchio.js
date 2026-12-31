window.FORMULARIO_VOCE({
  id: "circonferenza-cerchio",
  categoria: "poligoni-cerchio",
  sottocategoria: "circonferenza-teoremi",
  titolo: "Circonferenza e area del cerchio",
  sottotitolo: "Le due formule fondamentali con π e perché l'area vale πr²",
  paroleChiave: ["circonferenza", "cerchio", "raggio", "diametro", "pi greco", "area"],
  formula: String.raw`C = 2\pi r = \pi d \qquad A = \pi r^2`,
  notaFormula: String.raw`Con $\pi \approx 3{,}14159$ e diametro $d = 2r$. Formule inverse: $r = \frac{C}{2\pi}$ e $r = \sqrt{\frac{A}{\pi}}$.`,
  diagramma: "cerchio-base",
  partenza: String.raw`<p>In geometria <strong>circonferenza</strong> e <strong>cerchio</strong> non sono la stessa cosa: la <em>circonferenza</em> è soltanto la linea curva del contorno (una lunghezza, si misura in cm o m), mentre il <em>cerchio</em> è tutta la superficie piena al suo interno (un'area, si misura in cm² o m²). Il numero $\pi$ ("pi greco", circa $3{,}14$) misura proprio quante volte il diametro sta nella lunghezza del contorno.</p>`,
  spiegazione: String.raw`<ul>
  <li><strong>Lunghezza della circonferenza:</strong> $C = \pi d = 2\pi r$. Se srotoli un anello di diametro $1\text{ m}$ lungo un tavolo, ottieni un segmento lungo circa $3{,}14\text{ m}$.</li>
  <li><strong>Area del cerchio:</strong> $A = \pi r^2$. Attenzione all'esponente: si eleva al quadrato il raggio $r$, non $\pi$!</li>
  <li><strong>Formule inverse:</strong> se conosci il contorno $C$, trovi il raggio con $r = \frac{C}{2\pi}$; se conosci l'area $A$, trovi il raggio con $r = \sqrt{\frac{A}{\pi}}$.</li>
</ul>`,
  titoloDimostrazione: "Perché l'area vale πr² (il trucco degli spicchi di pizza)",
  dimostrazione: [
    {
      titolo: "Passo 1: Taglia il cerchio in tanti spicchi uguali",
      testo: String.raw`Immagina di tagliare un cerchio (come una pizza) in moltissimi spicchi sottili e identici, ad esempio $16$, poi $64$, poi $1000$.`
    },
    {
      titolo: "Passo 2: Incastrali alternando punte in alto e in basso",
      testo: String.raw`Disponi metà spicchi con la punta verso l'alto e metà incastrati al contrario con la punta verso il basso. Man mano che gli spicchi diventano più sottili, la figura che si forma assomiglia sempre di più a un rettangolo.`
    },
    {
      titolo: "Passo 3: Misura base e altezza del rettangolo",
      testo: String.raw`L'altezza del rettangolo coincide con il lato dello spicchio, cioè il raggio $r$. La base superiore raccoglie metà dei bordi curvi e quella inferiore l'altra metà: quindi la base è esattamente mezza circonferenza, cioè $\frac{C}{2} = \frac{2\pi r}{2} = \pi r$.`
    },
    {
      titolo: "Passo 4: Moltiplica base per altezza",
      testo: String.raw`Al limite, per spicchi infinitamente sottili, il rettangolo è perfetto e la sua area vale: $A = \text{base} \cdot \text{altezza} = (\pi r) \cdot r = \pi r^2$.`
    }
  ],
  esempio: {
    testo: String.raw`Calcola circonferenza e area di un cerchio di raggio $r = 5\text{ cm}$.`,
    svolgimento: String.raw`<p><strong>Circonferenza:</strong> $C = 2\pi \cdot 5 = 10\pi\text{ cm} \approx 31{,}42\text{ cm}$.</p><p><strong>Area:</strong> $A = \pi \cdot 5^2 = 25\pi\text{ cm}^2 \approx 78{,}54\text{ cm}^2$.</p><p>Suggerimento: se il problema chiede il risultato <em>esatto</em>, lascia scritto $10\pi$ e $25\pi$ senza arrotondare!</p>`
  },
  attenzione: String.raw`<p>Non confondere $2\pi r$ con $\pi r^2$: hanno gli stessi simboli ma ruoli diversi! Nel $2\pi r$ il $2$ è davanti (dà una lunghezza in cm, lineare in $r$), mentre in $\pi r^2$ il $2$ è un esponente su $r$ (dà un'area in cm², quadratica in $r$). Inoltre, se raddoppi il raggio, la circonferenza raddoppia ma l'area diventa <strong>quattro volte</strong> più grande!</p>`
});
