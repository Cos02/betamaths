window.FORMULARIO_VOCE({
  id: "raggio-circoscritto-inscritto",
  categoria: "poligoni-cerchio",
  sottocategoria: "circonferenza-teoremi",
  titolo: "Raggio circoscritto e inscritto in un triangolo",
  sottotitolo: "Formule valide per QUALSIASI triangolo conoscendo lati e area",
  paroleChiave: ["raggio circoscritto", "raggio inscritto", "triangolo", "circocentro", "incentro", "area"],
  formula: String.raw`R = \frac{a \cdot b \cdot c}{4A} \qquad r = \frac{2A}{P} = \frac{A}{p}`,
  notaFormula: String.raw`Con $a, b, c$ lati del triangolo, $A$ area, $P = a+b+c$ perimetro e $p = \frac{P}{2}$ semiperimetro.`,
  diagramma: "inscritti-circoscritti",
  partenza: String.raw`<p>Ogni triangolo — che sia rettangolo, isoscele o completamente scaleno — possiede sempre sia una circonferenza <strong>circoscritta</strong> (che passa per i tre vertici, di raggio $R$) sia una circonferenza <strong>inscritta</strong> (che sfiora i tre lati dall'interno, di raggio $r$). Queste due formule ti permettono di calcolare entrambi i raggi conoscendo solo i lati e l'area!</p>`,
  spiegazione: String.raw`<ul>
  <li><strong>Raggio della circonferenza circoscritta ($R$):</strong> moltiplica tutti e tre i lati e dividi per $4$ volte l'area: $R = \frac{abc}{4A}$.</li>
  <li><strong>Raggio della circonferenza inscritta ($r$):</strong> dividi l'area per il semiperimetro $p$ (o il doppio dell'area per il perimetro $P$): $r = \frac{A}{p} = \frac{2A}{P}$.</li>
</ul>
<p>Un fatto affascinante: in qualunque triangolo vale sempre $R \ge 2r$, e l'uguaglianza $R = 2r$ si ha esattamente quando il triangolo è equilatero!</p>`,
  titoloDimostrazione: "Come si ricavano entrambe le formule",
  dimostrazione: [
    {
      titolo: "Passo 1: Formula del raggio inscritto r",
      testo: String.raw`Ogni triangolo è circoscritto alla sua circonferenza inscritta, quindi vale la formula dei poligoni circoscritti: $A = p \cdot r = \frac{P \cdot r}{2}$. Dividendo per $p$ otteniamo subito $r = \frac{A}{p} = \frac{2A}{P}$.`
    },
    {
      titolo: "Passo 2: Costruzione per il raggio circoscritto R",
      testo: String.raw`Considera un triangolo acutangolo $\triangle ABC$ inscritto nella circonferenza di raggio $R$, con lati $BC = a$, $CA = b$, $AB = c$. Traccia l'altezza $CH = h_c$ relativa al lato $c$, e poi il diametro $CD = 2R$ congiungendo $D$ con $B$.`
    },
    {
      titolo: "Passo 3: Riconosci due triangoli rettangoli simili",
      testo: String.raw`Nel triangolo $\triangle AHC$ l'angolo in $H$ è $90^\circ$. Anche nel triangolo $\triangle DBC$ l'angolo in $B$ è $90^\circ$ (perché inscritto in una semicirconferenza!). Inoltre $\angle CAB = \angle CDB$ perché entrambi angoli alla circonferenza sullo stesso arco $BC$. Quindi $\triangle AHC \sim \triangle DBC$.`
    },
    {
      titolo: "Passo 4: Proporzione e area",
      testo: String.raw`Dalla similitudine segue $\frac{b}{2R} = \frac{h_c}{a}$, cioè $2R \cdot h_c = ab$. Moltiplica entrambi i membri per $c$: $2R \cdot (c h_c) = abc$. Siccome $A = \frac{c h_c}{2}$, allora $c h_c = 2A$, quindi $2R \cdot (2A) = abc \implies 4AR = abc \implies R = \frac{abc}{4A}$. (Lo stesso risultato vale anche per triangoli rettangoli e ottusangoli, ad esempio usando il teorema dei seni $2R = \frac{a}{\sin \alpha}$ e $A = \frac{1}{2}bc\sin\alpha$.)`
    }
  ],
  esempio: {
    testo: String.raw`Calcola $R$ ed $r$ per il triangolo rettangolo di lati $3\text{ cm}$, $4\text{ cm}$ e $5\text{ cm}$.`,
    svolgimento: String.raw`<p>Calcoliamo prima area e semiperimetro: $A = \frac{3\cdot 4}{2} = 6\text{ cm}^2$, $P = 3+4+5 = 12\text{ cm}$, $p = 6\text{ cm}$.</p><p><strong>Raggio circoscritto:</strong> $R = \frac{3 \cdot 4 \cdot 5}{4 \cdot 6} = \frac{60}{24} = 2{,}5\text{ cm}$ (esattamente metà dell'ipotenusa $5$!).</p><p><strong>Raggio inscritto:</strong> $r = \frac{A}{p} = \frac{6}{6} = 1\text{ cm}$.</p>`
  },
  attenzione: String.raw`<p>Nel caso dei triangoli, $R$ (maiuscolo) indica quasi sempre la circonferenza <strong>circoscritta</strong> (quella esterna, più grande) ed $r$ (minuscolo) quella <strong>inscritta</strong> (quella interna, più piccola). Se dai calcoli ti uscisse $r > R$, c'è sicuramente un errore! Se il problema ti dà solo i tre lati senza l'area, trova prima $A$ con la formula di Erone.</p>`
});
