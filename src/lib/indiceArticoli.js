// src/lib/indiceArticoli.js
// L'elenco degli articoli di una legge, nell'ordine giusto su tutte le pagine.
// Prima si legge l'indice della legge (solo id e numeri: al massimo qualche centinaio di righe per le
// norme cantonali, 1.601 per il codice federale più lungo), lo si mette in ordine con ordinaArticoli,
// poi si caricano solo gli articoli della pagina. Con l'ordine fatto dal database, gli articoli con lo
// stesso numero d'ordine («5», «5a», «5b») uscivano a caso, e lo stesso articolo poteva comparire in due
// pagine.

const BLOCCO = 1000 // righe al massimo per richiesta

// creaQuery: funzione che restituisce la query già filtrata, con i soli campi dell'indice.
// Restituisce le righe, oppure null se una richiesta non va a buon fine.
export async function leggiIndice(creaQuery) {
  const righe = []
  for (let da = 0; ; da += BLOCCO) {
    const { data, error } = await creaQuery()
      .order('id', { ascending: true })
      .range(da, da + BLOCCO - 1)
    if (error) return null
    righe.push(...(data ?? []))
    if (!data || data.length < BLOCCO) return righe
  }
}

// Gli articoli della pagina, nell'ordine degli id dati. Restituisce null se la richiesta non va.
export async function leggiPagina(creaQuery, ids) {
  if (!ids.length) return []
  const { data, error } = await creaQuery().in('id', ids)
  if (error) return null
  const posto = new Map(ids.map((id, i) => [id, i]))
  return (data ?? []).sort((a, b) => posto.get(a.id) - posto.get(b.id))
}
