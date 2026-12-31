window.FORMULARIO_VOCE({
  id: "centro-di-massa",
  categoria: "poligoni-cerchio",
  sottocategoria: "analitica-base",
  titolo: "Centro di massa (baricentro pesato)",
  sottotitolo: "Media pesata delle coordinate quando i punti hanno masse diverse",
  paroleChiave: ["centro di massa", "baricentro", "masse", "media pesata", "sommatoria", "fisica"],
  formula: String.raw`x_G = \frac{\sum m_i x_i}{\sum m_i} \qquad y_G = \frac{\sum m_i y_i}{\sum m_i}`,
  notaFormula: String.raw`Ogni punto $i$ ha posizione $(x_i, y_i)$ e massa $m_i$. Il simbolo $\sum$ indica semplicemente "somma tutti i termini" (quaderno, pag. 41).`,
  diagramma: "baricentro-cartesiano",
  partenza: String.raw`<p>Se su un'asta leggera metti due pesi uguali, il punto di equilibrio sta esattamente a metà strada. Ma se uno pesa il triplo dell'altro, il punto di equilibrio si sposta vicino al peso più grande! Il <strong>centro di massa</strong> generalizza il baricentro geometrico tenendo conto di quanto "pesa" ciascun punto.</p>`,
  spiegazione: String.raw`<p>Per trovare le coordinate $(x_G, y_G)$ del centro di massa di $n$ punti materiali di masse $m_1, m_2, \dots, m_n$ si fa una <strong>media pesata</strong>:</p>
<ul>
  <li>Moltiplica ogni coordinata $x_i$ per la sua massa $m_i$, somma tutti i prodotti e dividi per la massa totale $M = m_1 + m_2 + \dots + m_n$: $x_G = \frac{m_1 x_1 + m_2 x_2 + \dots + m_n x_n}{m_1 + m_2 + \dots + m_n}$.</li>
  <li>Ripeti la stessa identica operazione per le ordinate $y_i$: $y_G = \frac{m_1 y_1 + m_2 y_2 + \dots + m_n y_n}{m_1 + m_2 + \dots + m_n}$.</li>
</ul>
<p>È lo stesso identico calcolo della media ponderata dei voti o dei crediti universitari: la massa gioca il ruolo del "peso" di ogni punto!</p>`,
  titoloDimostrazione: "Legame con il baricentro geometrico e l'equilibrio",
  dimostrazione: [
    {
      titolo: "Passo 1: Equilibrio dei momenti su una leva",
      testo: String.raw`Per una bilancia ad asta orizzontale con fulcro in $x_G$, il sistema è in equilibrio quando la somma dei "momenti" a destra uguaglia quella a sinistra, cioè quando $\sum m_i (x_i - x_G) = 0$.`
    },
    {
      titolo: "Passo 2: Isola la posizione x_G",
      testo: String.raw`Distribuendo la moltiplicazione: $\sum m_i x_i - x_G \sum m_i = 0$. Portando il secondo termine a destra e dividendo per la massa totale $\sum m_i$ otteniamo: $x_G = \frac{\sum m_i x_i}{\sum m_i}$. Lo stesso ragionamento sull'asse verticale dà $y_G$.`
    },
    {
      titolo: "Passo 3: Caso speciale — masse tutte uguali",
      testo: String.raw`Se $n = 3$ punti hanno tutti la stessa massa $m_1 = m_2 = m_3 = m$, possiamo raccogliere $m$ sopra e sotto e semplificarlo: $x_G = \frac{m(x_1 + x_2 + x_3)}{3m} = \frac{x_1 + x_2 + x_3}{3}$. Ritrovi esattamente il baricentro geometrico del triangolo!`
    }
  ],
  esempio: {
    testo: String.raw`Un punto di massa $m_1 = 2\text{ kg}$ si trova in $A(1, 2)$ e un secondo punto di massa $m_2 = 6\text{ kg}$ si trova in $B(5, 6)$. Dove si trova il centro di massa $G$?`,
    svolgimento: String.raw`<p>La massa totale è $m_1 + m_2 = 2 + 6 = 8\text{ kg}$.</p><p><strong>Ascissa:</strong> $x_G = \frac{2 \cdot 1 + 6 \cdot 5}{8} = \frac{2 + 30}{8} = \frac{32}{8} = 4$.</p><p><strong>Ordinata:</strong> $y_G = \frac{2 \cdot 2 + 6 \cdot 6}{8} = \frac{4 + 36}{8} = \frac{40}{8} = 5$.</p><p>Il centro di massa è $G(4, 5)$: come ci aspettavamo, è molto più vicino al punto pesante $B(5, 6)$ (a distanza $1$ in $x$ e $1$ in $y$) che al punto leggero $A(1, 2)$ (a distanza $3$ in $x$ e $3$ in $y$)!</p>`
  },
  attenzione: String.raw`<p>Al denominatore devi mettere la <strong>somma delle masse</strong> ($\sum m_i$), NON il numero dei punti $n$! E se il problema ti chiede di aggiungere un terzo punto in un esercizio già impostato, ricorda di ricalcolare sia il numeratore sia il denominatore includendo la nuova massa.</p>`
});
