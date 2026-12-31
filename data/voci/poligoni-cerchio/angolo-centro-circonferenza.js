window.FORMULARIO_VOCE({
  id: "angolo-centro-circonferenza",
  categoria: "poligoni-cerchio",
  sottocategoria: "circonferenza-teoremi",
  titolo: "Angoli al centro e alla circonferenza",
  sottotitolo: "L'angolo alla circonferenza è sempre la metà dell'angolo al centro sullo stesso arco",
  paroleChiave: ["angolo al centro", "angolo alla circonferenza", "semicirconferenza", "triangolo rettangolo", "arco"],
  formula: String.raw`\beta = \frac{1}{2}\alpha`,
  notaFormula: String.raw`Se $AB$ è un diametro ($\alpha = 180^\circ$), ogni angolo inscritto sulla semicirconferenza è retto ($\beta = 90^\circ$).`,
  diagramma: "angolo-centro",
  partenza: String.raw`<p>Prendi due punti $A$ e $B$ su una circonferenza di centro $O$. L'angolo $\alpha = \angle AOB$ con vertice nel centro è l'<strong>angolo al centro</strong>. Se invece scegli un punto $V$ sul resto della circonferenza e formi $\beta = \angle AVB$, ottieni un <strong>angolo alla circonferenza</strong> che insiste sullo stesso arco $AB$. Qualunque posizione tu scelga per $V$ su quell'arco, $\beta$ vale sempre esattamente la metà di $\alpha$!</p>`,
  spiegazione: String.raw`<p>Da questa sola relazione discendono due conseguenze potentissime usate in quasi tutti gli esercizi di geometria:</p>
<ul>
  <li><strong>Tutti gli angoli alla circonferenza sullo stesso arco sono uguali:</strong> spostando il vertice $V$ lungo l'arco, l'angolo $\beta = \frac{1}{2}\alpha$ non cambia mai!</li>
  <li><strong>Triangolo inscritto in una semicirconferenza:</strong> se la corda $AB$ è un diametro, l'angolo al centro $\alpha$ è un angolo piatto ($180^\circ$). Allora per qualunque punto $V$ sulla circonferenza, $\angle AVB = \frac{180^\circ}{2} = 90^\circ$: il triangolo $\triangle AVB$ è <strong>sempre rettangolo</strong> con ipotenusa $AB$!</li>
</ul>`,
  titoloDimostrazione: "Dimostrazione con i triangoli isosceli",
  dimostrazione: [
    {
      titolo: "Passo 1: Caso facile — il centro O sta su uno dei lati dell'angolo",
      testo: String.raw`Supponiamo che il lato $VB$ passi per il centro $O$ (quindi $VB$ è un diametro). Unisci $O$ con $A$: nel triangolo $\triangle VOA$, i lati $VO$ e $OA$ sono entrambi raggi ($r$), quindi il triangolo è isoscele! I due angoli alla base sono entrambi uguali a $\beta$: $\angle OVA = \angle OAV = \beta$.`
    },
    {
      titolo: "Passo 2: Applica il teorema dell'angolo esterno",
      testo: String.raw`L'angolo al centro $\alpha = \angle AOB$ è un angolo esterno del triangolo $\triangle VOA$, quindi è uguale alla somma dei due angoli interni non adiacenti: $\alpha = \beta + \beta = 2\beta$, cioè $\beta = \frac{1}{2}\alpha$.`
    },
    {
      titolo: "Passo 3: Centro O dentro l'angolo β",
      testo: String.raw`Se $O$ si trova dentro $\angle AVB$, traccia il diametro che parte da $V$, passa per $O$ e incontra la circonferenza in $D$. Così dividi sia $\beta$ sia $\alpha$ in due pezzi a cui vale già il caso facile: $\angle AOD = 2\angle AVD$ e $\angle DOB = 2\angle DVB$. Sommando ottieni $\alpha = 2\beta$.`
    },
    {
      titolo: "Passo 4: Centro O fuori dall'angolo β",
      testo: String.raw`Se $O$ si trova fuori da $\angle AVB$, lo stesso diametro $VD$ permette di fare una sottrazione invece di una somma: $\alpha = \angle DOB - \angle DOA = 2\angle DVB - 2\angle DVA = 2\beta$. In tutti e tre i casi vale $\beta = \frac{1}{2}\alpha$!`
    }
  ],
  esempio: {
    testo: String.raw`Due punti $A$ e $B$ su una circonferenza sottendono un angolo al centro di $110^\circ$. Quanto misura un angolo alla circonferenza $\beta$ che insiste sullo stesso arco minore $AB$? E se $AB$ fosse un diametro?`,
    svolgimento: String.raw`<p>Sullo stesso arco minore $AB$, l'angolo alla circonferenza è la metà dell'angolo al centro:</p><p>$\beta = \frac{110^\circ}{2} = 55^\circ$.</p><p>Se $AB$ fosse un diametro ($\alpha = 180^\circ$), allora $\beta = \frac{180^\circ}{2} = 90^\circ$ (triangolo rettangolo).</p>`
  },
  attenzione: String.raw`<p>Fai attenzione a quale dei due archi tra $A$ e $B$ stai guardando! Se metti il vertice $V$ dall'altra parte (sull'arco minore $AB$ invece che su quello maggiore), l'angolo al centro corrispondente è l'angolo concavo $360^\circ - \alpha$, quindi l'angolo inscritto vale $\frac{360^\circ - \alpha}{2} = 180^\circ - \beta$ (supplementare del primo!). Nell'esempio di sopra: dall'altro lato misurerebbe $180^\circ - 55^\circ = 125^\circ$.</p>`
});
