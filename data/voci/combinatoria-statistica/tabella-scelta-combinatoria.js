window.FORMULARIO_VOCE({
  id: "tabella-scelta-combinatoria",
  categoria: "combinatoria-statistica",
  sottocategoria: "calcolo-combinatorio",
  titolo: "Quale formula combinatoria scegliere?",
  sottotitolo: "Tabella rapida per riconoscere permutazioni, disposizioni e combinazioni",
  paroleChiave: ["tabella", "scelta", "permutazioni", "disposizioni", "combinazioni", "riassunto", "decisione"],
  formula: String.raw`\text{Conta l'ordine?} \;\longrightarrow\; \text{Usi tutti gli elementi?} \;\longrightarrow\; \text{Si possono ripetere?}`,
  notaFormula: String.raw`Rispondere a queste tre domande in sequenza ti porta sempre alla formula giusta senza andare a tentativi.`,
  partenza: String.raw`<p>Negli esercizi di calcolo combinatorio la parte difficile non è quasi mai fare il conto, ma capire <strong>quale formula usare</strong>. Questa tabella ti dà una mappa immediata: guardi tre indizi nel testo del problema e trovi subito lo strumento esatto.</p>`,
  spiegazione: String.raw`<div class="math-table-wrap"><table class="math-table">
<thead>
<tr>
<th>Strumento</th>
<th>Conta l'ordine?</th>
<th>Quanti elementi usi?</th>
<th>Ripetizioni ammesse?</th>
<th>Formula</th>
<th>Esempio tipico</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Permutazioni semplici</strong></td>
<td>Sì</td>
<td>Tutti ($k = n$)</td>
<td>No</td>
<td>$P_n = n!$</td>
<td>Mettere in fila $n$ persone diverse</td>
</tr>
<tr>
<td><strong>Permutazioni con ripetizione</strong></td>
<td>Sì</td>
<td>Tutti ($k = n$)</td>
<td>Sì</td>
<td>$P_n^{(r_1,\dots,r_k)} = \frac{n!}{r_1!\cdots r_k!}$</td>
<td>Anagrammi di parole con doppie</td>
</tr>
<tr>
<td><strong>Disposizioni semplici</strong></td>
<td>Sì</td>
<td>Una parte ($k \le n$)</td>
<td>No</td>
<td>$D_{n,k} = \frac{n!}{(n-k)!}$</td>
<td>Podio (oro, argento, bronzo)</td>
</tr>
<tr>
<td><strong>Disposizioni con ripetizione</strong></td>
<td>Sì</td>
<td>Una parte o più ($k$ libero)</td>
<td>Sì</td>
<td>$D'_{n,k} = n^k$</td>
<td>PIN numerico o lancio di $k$ dadi</td>
</tr>
<tr>
<td><strong>Combinazioni semplici</strong></td>
<td>No</td>
<td>Una parte ($k \le n$)</td>
<td>No</td>
<td>$C_{n,k} = \frac{n!}{k!(n-k)!}$</td>
<td>Scegliere una squadra o una terna</td>
</tr>
<tr>
<td><strong>Combinazioni con ripetizione</strong></td>
<td>No</td>
<td>Una parte o più ($k$ libero)</td>
<td>Sì</td>
<td>$C'_{n,k} = \frac{(n+k-1)!}{k!(n-1)!}$</td>
<td>Cono gelato con gusti ripetibili</td>
</tr>
</tbody>
</table></div>`,
  titoloDimostrazione: "Come usare il metodo in 3 mosse",
  dimostrazione: [
    {
      titolo: "Mossa 1: controlla se l'ordine conta",
      testo: String.raw`Fai questo test mentale: prendi una possibile soluzione e scambia due elementi tra loro. Ottieni un risultato <em>diverso</em> (es. cambiare il 1° col 2° classificato o scambiare due cifre di un PIN)? Allora l'ordine conta (permutazioni o disposizioni). Ottieni lo <em>stesso</em> risultato (es. due amici in una stessa squadra)? Allora l'ordine non conta (combinazioni).`
    },
    {
      titolo: "Mossa 2: controlla se li usi tutti",
      testo: String.raw`Se l'ordine conta, chiediti: "sto ordinando tutti gli $n$ oggetti che ho?" Se sì, è una permutazione. Se invece ne pesco solo $k$ lasciandone fuori altri, è una disposizione.`
    },
    {
      titolo: "Mossa 3: controlla se sono ammesse ripetizioni",
      testo: String.raw`Infine chiediti se lo stesso oggetto può comparire più volte nella risposta (come la cifra 7 in un PIN 7707 o il gusto cioccolato in un gelato doppio cioccolato). Se sì, usa la versione "con ripetizione".`
    }
  ],
  esempio: {
    testo: String.raw`Identifica la formula corretta per: <em>"Da un mazzo di $40$ carte ne pesco $5$ in blocco per giocare a scala"</em>.`,
    svolgimento: String.raw`<p>Seguiamo le 3 mosse:</p>
<p>1. <strong>Conta l'ordine?</strong> No: le 5 carte che hai in mano formano la stessa mano in qualunque ordine ti siano arrivate. Quindi parliamo di <strong>combinazioni</strong>.</p>
<p>2. <strong>Ripetizioni ammesse?</strong> No: non puoi pescare due volte la stessa identica carta dallo stesso mazzo.</p>
<p>Usiamo quindi le <strong>combinazioni semplici</strong>: $C_{40,5} = \binom{40}{5} = \frac{40!}{5!\,35!} = 658\,008$ mani possibili.</p>`
  },
  attenzione: String.raw`<p>Non farti ingannare dalle parole del testo: termini come "combinazione di una cassaforte" nella vita quotidiana sono un falso amico! In una cassaforte l'ordine delle cifre <strong>conta eccome</strong> (1234 non apre 4321) e le cifre possono ripetersi: matematicamente è una <strong>disposizione con ripetizione</strong> ($D'_{n,k} = n^k$).</p>`
});
