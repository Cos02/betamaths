window.FORMULARIO_VOCE({
  id: "identita-gauss",
  categoria: "algebra",
  sottocategoria: "identita-prodotti",
  titolo: "Identità di Gauss (tre cubi)",
  sottotitolo: "Scomposizione di a³ + b³ + c³ − 3abc e i due corollari d'oro",
  paroleChiave: ["gauss", "tre cubi", "3abc", "corollario", "identita", "somma zero"],
  formula: String.raw`a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - ac - bc)`,
  notaFormula: String.raw`<strong>Due conseguenze famosissime:</strong><br>1) Se $a + b + c = 0$, allora $a^3 + b^3 + c^3 = 3abc$.<br>2) Per numeri reali $a, b, c$: se $a^2 + b^2 + c^2 = ab + ac + bc$, allora $a = b = c$.`,
  partenza: String.raw`<p>Abbiamo appena imparato a scomporre la somma di <strong>due</strong> cubi ($a^3 + b^3$). Ma nelle gare di matematica e nei problemi più ingegnosi compare spesso la somma di <strong>tre</strong> cubi accompagnata da $-3abc$. Questa identità è una vera bacchetta magica: trasforma calcoli che sembrano enormi in moltiplicazioni da fare in pochi secondi.</p>`,
  spiegazione: String.raw`<p>Il lato sinistro vale $0$ ogni volta che almeno una delle due parentesi a destra vale $0$. E questo ti regala due scorciatoie straordinarie:</p><ul><li><strong>Prima scorciatoia:</strong> quando la somma dei tre numeri fa zero ($a+b+c=0$), la prima parentesi si annulla e quindi $a^3 + b^3 + c^3 - 3abc = 0$, cioè $a^3 + b^3 + c^3 = 3abc$.</li><li><strong>Seconda scorciatoia (solo numeri reali):</strong> la seconda parentesi $a^2 + b^2 + c^2 - ab - ac - bc$ si può riscrivere come metà di una somma di tre quadrati, quindi non è mai negativa ed è zero <em>solo</em> quando tutti e tre i numeri sono identici: $a = b = c$.</li></ul><p>Mettendo insieme le due cose: per $a,b,c \in \mathbb{R}$, si ha $a^3 + b^3 + c^3 = 3abc$ <strong>se e solo se</strong> $a + b + c = 0$ oppure $a = b = c$.</p>`,
  titoloDimostrazione: "Dimostrazione dell'identità e dei due corollari",
  dimostrazione: [
    {
      titolo: "Passo 1: espandiamo il prodotto a destra",
      testo: String.raw`Moltiplichiamo ciascuno dei termini $a$, $b$, $c$ per la seconda parentesi $(a^2+b^2+c^2-ab-ac-bc)$:<ul><li>$a(\dots) = a^3 + ab^2 + ac^2 - a^2b - a^2c - abc$</li><li>$b(\dots) = a^2b + b^3 + bc^2 - ab^2 - abc - b^2c$</li><li>$c(\dots) = a^2c + b^2c + c^3 - abc - ac^2 - bc^2$</li></ul>`
    },
    {
      titolo: "Passo 2: cancelliamo i termini opposti",
      testo: String.raw`Sommando le tre righe, tutte le coppie miste si eliminano: $+ab^2 - ab^2 = 0$, $+ac^2 - ac^2 = 0$, $-a^2b + a^2b = 0$, $-a^2c + a^2c = 0$, $+bc^2 - bc^2 = 0$, $-b^2c + b^2c = 0$. Sopravvivono solo i tre cubi e i tre $-abc$: $$a^3 + b^3 + c^3 - 3abc$$`
    },
    {
      titolo: "Passo 3: dimostrazione del 1° corollario",
      testo: String.raw`Se $a + b + c = 0$, allora nell'identità il primo fattore a destra è $0$. Moltiplicando $0$ per qualunque cosa otteniamo $0$, quindi $a^3 + b^3 + c^3 - 3abc = 0$, cioè $a^3 + b^3 + c^3 = 3abc$.`
    },
    {
      titolo: "Passo 4: dimostrazione del 2° corollario",
      testo: String.raw`Moltiplichiamo e dividiamo per $2$ la seconda parentesi: $$a^2+b^2+c^2-ab-ac-bc = \frac{1}{2}\big(2a^2+2b^2+2c^2-2ab-2ac-2bc\big)$$ Raggruppiamo in tre quadrati di binomio: $$= \frac{1}{2}\big[(a-b)^2 + (b-c)^2 + (c-a)^2\big]$$ Nei numeri reali un quadrato non è mai negativo ($\ge 0$). Perciò la somma di tre quadrati vale $0$ solo se ciascuno è $0$: $a-b=0$, $b-c=0$, $c-a=0$, cioè $a = b = c$.`
    }
  ],
  esempio: {
    testo: String.raw`Calcola velocemente $12^3 + (-7)^3 + (-5)^3$ senza fare i cubi.`,
    svolgimento: String.raw`<p>Poniamo $a = 12$, $b = -7$ e $c = -5$. Prima controlliamo la somma: $$a + b + c = 12 + (-7) + (-5) = 0$$ Bingo! Possiamo usare il primo corollario: $$12^3 + (-7)^3 + (-5)^3 = 3 \cdot 12 \cdot (-7) \cdot (-5) = 36 \cdot 35 = 1260$$ Verifica a mano: $1728 - 343 - 125 = 1728 - 468 = 1260$. Molto più comodo con Gauss!</p>`
  },
  attenzione: String.raw`<p>Il secondo corollario ($a^2+b^2+c^2 = ab+ac+bc \implies a=b=c$) vale nei <strong>numeri reali</strong>, perché solo lì un quadrato è sempre $\ge 0$. Con i numeri complessi possono esserci anche soluzioni con $a, b, c$ diversi tra loro! Inoltre, prima di applicare il primo corollario controlla sempre che la somma $a+b+c$ sia davvero $0$.</p>`
});
