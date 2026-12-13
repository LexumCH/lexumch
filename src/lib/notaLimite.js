// 13-12-2026: due aiuti per chi manda a Lex domande molto ampie o più documenti lunghi (decisione del 13/12, dopo una
// domanda con 5 allegati lunghi la cui risposta è arrivata alla lunghezza massima). Come su Lexum IT.
//  1. Prima dell'invio: sotto gli allegati, il consiglio di procedere una domanda alla volta (documento.consiglio_piu_documenti).
//  2. Dopo: se la risposta arriva alla lunghezza massima, Lex la chiude con una nota su come proseguire (lex.nota_limite*).
// La nota fa parte del testo della risposta e resta nella conversazione salvata; il PDF la toglie.
// I testi sono nel namespace avv_banca_dati: `t` è quello della pagina.

const SEPARATORE = '\n\n---\n\n'

export function notaLimite(t, numeroDocumenti) {
    const consiglio = numeroDocumenti >= 2 ? t('lex.nota_limite_consiglio_documenti') : t('lex.nota_limite_consiglio')
    return `${SEPARATORE}*${t('lex.nota_limite')} ${consiglio}*`
}

// Il testo della risposta senza la nota finale (per il PDF), nella lingua in cui si legge
export function senzaNotaLimite(t, testo) {
    if (typeof testo !== 'string') return testo
    for (const nota of [notaLimite(t, 2), notaLimite(t, 0)]) {
        if (testo.endsWith(nota)) return testo.slice(0, -nota.length)
    }
    return testo
}

// Un passaggio indicizzato vale circa 1.400 caratteri (CHUNK_TARGET di analizza-documento): 25 passaggi sono circa
// 35.000 caratteri, una quindicina di pagine.
const SOGLIA_PASSAGGI_CONSIGLIO = 25

export function serveConsiglioAllegati(documenti) {
    if (!Array.isArray(documenti) || documenti.length < 2) return false
    return documenti.reduce((somma, d) => somma + (Number(d.n_chunk) || 0), 0) >= SOGLIA_PASSAGGI_CONSIGLIO
}
