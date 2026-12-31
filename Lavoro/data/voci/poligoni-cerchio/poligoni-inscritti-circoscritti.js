window.FORMULARIO_VOCE({
  id: "poligoni-inscritti-circoscritti",
  categoria: "poligoni-cerchio",
  sottocategoria: "circonferenza-teoremi",
  titolo: "Poligoni inscritti e circoscritti",
  sottotitolo: "Quando una circonferenza tocca tutti i vertici oppure tutti i lati (quadrilateri compresi)",
  paroleChiave: ["inscritto", "circoscritto", "circocentro", "incentro", "assi", "bisettrici", "quadrilatero"],
  formula: String.raw`\text{Inscr.: } \hat{A}+\hat{C}=180^\circ \qquad \text{Circoscr.: } AB+CD=BC+AD`,
  notaFormula: String.raw`Condizioni necessarie e sufficienti per un quadrilatero $ABCD$ (quaderno, pag. 36 e 39).`,
  diagramma: "inscritti-circoscritti",
  partenza: String.raw`<p>Un poligono si dice <strong>inscritto</strong> in una circonferenza se tutti i suoi vertici stanno appoggiati sul contorno del cerchio. Si dice invece <strong>circoscritto</strong> a una circonferenza se tutti i suoi lati sono tangenti (cioè sfiorano in un solo punto) una circonferenza disegnata al suo interno. Tutti i triangoli e tutti i poligoni regolari possono essere sia inscritti sia circoscritti, ma per un poligono generico da $4$ lati in poi non è detto!</p>`,
  spiegazione: String.raw`<ul>
  <li><strong>Poligoni inscritti (circocentro):</strong> un poligono è inscrittibile se e solo se gli <em>assi</em> di tutti i suoi lati (le rette perpendicolari passanti per il punto medio) si incontrano in un unico punto $O$, il <strong>circocentro</strong>, che è equidistante da tutti i vertici.</li>
  <li><strong>Quadrilatero inscritto:</strong> condizione facilissima! Gli angoli opposti devono essere supplementari: $\hat{A} + \hat{C} = 180^\circ$ e $\hat{B} + \hat{D} = 180^\circ$.</li>
  <li><strong>Poligoni circoscritti (incentro):</strong> un poligono è circoscrittibile se e solo se le <em>bisettrici</em> di tutti i suoi angoli interni si incontrano in un unico punto $I$, l'<strong>incentro</strong>, che è equidistante da tutti i lati.</li>
  <li><strong>Quadrilatero circoscritto:</strong> la somma di due lati opposti deve essere uguale alla somma degli altri due: $AB + CD = BC + AD$.</li>
</ul>`,
  titoloDimostrazione: "Perché valgono le due regole nei quadrilateri",
  dimostrazione: [
    {
      titolo: "Passo 1: Quadrilatero inscritto (angoli opposti = 180°)",
      testo: String.raw`In un quadrilatero $ABCD$ inscritto, i due angoli opposti $\hat{A}$ e $\hat{C}$ insistono su due archi complementari che insieme formano l'intera circonferenza ($360^\circ$). Siccome ogni angolo alla circonferenza è la metà dell'angolo al centro corrispondente, la loro somma vale $\hat{A} + \hat{C} = \frac{360^\circ}{2} = 180^\circ$. Lo stesso vale per $\hat{B} + \hat{D} = 180^\circ$.`
    },
    {
      titolo: "Passo 2: Quadrilatero circoscritto (segmenti di tangenza)",
      testo: String.raw`Se una circonferenza tocca i lati di $ABCD$ nei punti $M, N, P, Q$, ricorda che i due segmenti di tangenza tracciati da uno stesso punto esterno alla circonferenza sono sempre uguali!`
    },
    {
      titolo: "Passo 3: Somma i lati opposti",
      testo: String.raw`Chiama $x$ i due segmentini uguali da $A$, $y$ quelli da $B$, $z$ quelli da $C$ e $w$ quelli da $D$. Allora: $AB + CD = (x + y) + (z + w)$ e $BC + AD = (y + z) + (w + x)$. Sono esattamente la stessa somma $x + y + z + w$!`
    }
  ],
  esempio: {
    testo: String.raw`Un quadrilatero ha angoli $75^\circ, 110^\circ, 105^\circ, 70^\circ$ e lati consecutivi $AB=6$, $BC=9$, $CD=11$, $DA=8$. È inscrittibile? È circoscrittibile?`,
    svolgimento: String.raw`<p><strong>Inscrittibile?</strong> Sommiamo gli angoli opposti: $75^\circ + 105^\circ = 180^\circ$ e $110^\circ + 70^\circ = 180^\circ$. <strong>Sì, è inscrittibile!</strong></p><p><strong>Circoscrittibile?</strong> Sommiamo i lati opposti: $AB + CD = 6 + 11 = 17$ e $BC + DA = 9 + 8 = 17$. <strong>Sì, è anche circoscrittibile!</strong></p>`
  },
  attenzione: String.raw`<p>Fai una verifica rapida sulle figure più comuni: un <strong>rettangolo</strong> non quadrato è sempre inscrittibile ($90^\circ+90^\circ=180^\circ$) ma non circoscrittibile (la somma dei due lati lunghi supera quella dei due corti); al contrario un <strong>rombo</strong> non quadrato è sempre circoscrittibile (tutti i lati uguali) ma non inscrittibile (angoli opposti uguali ma non di $90^\circ$). Solo il quadrato li soddisfa sempre entrambi!</p>`
});
