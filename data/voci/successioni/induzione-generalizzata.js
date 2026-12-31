window.FORMULARIO_VOCE({
  id: "induzione-generalizzata",
  categoria: "successioni",
  sottocategoria: "logica-limiti",
  titolo: "Principio di induzione generalizzata",
  sottotitolo: "Quando la proprietà diventa vera solo da un certo numero k in poi",
  paroleChiave: ["induzione generalizzata", "caso base k", "n >= k", "domino", "disuguaglianza"],
  formule: [
    String.raw`\text{1) Caso base: } P(k) \text{ è vera (per un fissato } k \in \mathbb{N}\text{)}`,
    String.raw`\text{2) Passo induttivo: } \forall n \ge k,\; P(n) \implies P(n + 1)`
  ],
  notaFormula: String.raw`Conclusione: la proprietà $P(n)$ è vera per <strong>tutti i naturali $n \ge k$</strong> (mentre per i numeri minori di $k$ può benissimo essere falsa!).`,
  partenza: String.raw`<p>Molte belle disuguaglianze non funzionano per i primi numeri piccoli ($0, 1, 2, 3$), ma poi da un certo punto in avanti diventano vere per sempre! Per esempio, un poligono deve avere almeno $n = 3$ lati, oppure $2^n$ supera $n^2$ solo partendo da $n = 5$. Con l'<strong>induzione generalizzata</strong> (appunti, p. 33) puoi far partire l'effetto domino da qualunque tessera $k$ tu voglia!</p>`,
  spiegazione: String.raw`<p>Pensa alla solita fila infinita di tessere del domino: se invece di spingere la tessera numero $0$ vai a spingere la tessera numero $5$ (e ogni tessera da lì in poi fa cadere la successiva), resteranno in piedi le tessere $0, 1, 2, 3, 4$, ma cadranno <strong>tutte</strong> le infinite tessere dalla $5$ in poi!</p><p>L'unica accortezza in più rispetto all'induzione normale è che nel passo induttivo puoi usare l'ipotesi extra <strong>$n \ge k$</strong> (che spesso è proprio ciò che ti serve per chiudere una disuguaglianza!).</p>`,
  titoloDimostrazione: "Perché si riconduce subito all'induzione normale",
  dimostrazione: [
    {
      titolo: "Trucco dello slittamento dell'indice",
      testo: String.raw`Definiamo una nuova proprietà $Q(m)$ che significa "$P(m + k)$ è vera", per $m = 0, 1, 2, \dots$.<ul><li>$Q(0)$ è proprio $P(k)$ (che è vera per il caso base!).</li><li>$Q(m) \implies Q(m+1)$ è proprio $P(m+k) \implies P(m+k+1)$ (che è vera per il passo induttivo, perché $n = m + k \ge k$!).</li></ul>Per l'induzione classica, $Q(m)$ è vera per ogni $m \ge 0$, il che significa che $P(n)$ è vera per ogni $n \ge k$!`
    }
  ],
  esempio: {
    testo: String.raw`Dimostra che $2^n > n^2$ per ogni numero naturale $n \ge 5$.`,
    svolgimento: String.raw`<p>Prima verifichiamo perché non possiamo partire prima: per $n = 2$ si ha $4 > 4$ (falsa!), per $n = 3$ si ha $8 > 9$ (falsa!), per $n = 4$ si ha $16 > 16$ (falsa!).</p><p><strong>1) Caso base ($k = 5$):</strong> $2^5 = 32$ e $5^2 = 25$. Poiché $32 > 25$, è <strong>vera</strong>!</p><p><strong>2) Passo induttivo (con $n \ge 5$):</strong> supponiamo $2^n > n^2$ e dimostriamo che $2^{n+1} > (n + 1)^2$. Moltiplichiamo l'ipotesi per $2$: $$2^{n+1} = 2 \cdot 2^n > 2n^2 = n^2 + n^2$$ Ora confrontiamo il secondo $n^2$ con $2n + 1$ sfruttando il fatto che $n \ge 5$: $$n^2 \ge 5n = 2n + 3n \ge 2n + 15 > 2n + 1$$ Quindi otteniamo: $$2^{n+1} > n^2 + (2n + 1) = (n + 1)^2$$ Dimostrata per tutti gli $n \ge 5$! (Verifica rapida: per $n = 6$, $2^6 = 64 > 36 = 6^2$.)</p>`
  },
  attenzione: String.raw`<p>Nell'esempio sopra hai visto quanto è preziosa la condizione $n \ge 5$: se $n$ fosse stato $1$ o $2$, non sarebbe stato vero che $n^2 > 2n + 1$! Quando fai il passo induttivo controlla sempre se stai usando un'ipotesi che vale per <em>tutti</em> gli $n \ge k$; se una disuguaglianza inizia a valere solo da $n = 6$, devi spostare il caso base a $6$ e controllare a mano il caso $n = 5$!</p>`
});
