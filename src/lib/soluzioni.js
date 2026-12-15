// Le pagine per chi cerca di comprare (15-12-2026): una per ogni ricerca d'acquisto («Kanzleisoftware Schweiz»,
// «logiciel fiduciaire Suisse»…), nelle tre lingue. Per sua scelta senza prezzi e senza confronti con altri
// prodotti. I testi stanno in public/locales/<lingua>/soluzioni.json sotto la stessa chiave dell'id: una pagina
// senza testi non esiste (né nel sito né nella sitemap), così si aggiungono una alla volta. Li legge anche il
// build (scripts/generate-seo-pages.mjs).
export const SEGMENTO = { it: 'soluzioni', de: 'loesungen', fr: 'solutions' }

export const SOLUZIONI = [
    { id: 'software-avvocati', slug: { it: 'software-studio-legale-svizzera', de: 'kanzleisoftware-schweiz', fr: 'logiciel-etude-avocats-suisse' } },
    { id: 'software-fiduciari', slug: { it: 'software-fiduciari-svizzera', de: 'treuhandsoftware-schweiz', fr: 'logiciel-fiduciaire-suisse' } },
    { id: 'banca-dati', slug: { it: 'banca-dati-giuridica-svizzera', de: 'juristische-datenbank-schweiz', fr: 'base-de-donnees-juridique-suisse' } },
    { id: 'ai-avvocati', slug: { it: 'intelligenza-artificiale-per-avvocati', de: 'ki-fuer-anwaelte-schweiz', fr: 'ia-pour-avocats-suisse' } },
    { id: 'fatturazione-avvocati', slug: { it: 'fatturazione-studio-legale', de: 'honorarabrechnung-anwalt-software', fr: 'facturation-avocat-logiciel' } },
]

export const percorsoSoluzione = (x, lingua) => `/${lingua}/${SEGMENTO[lingua]}/${x.slug[lingua]}`

export function soluzioneDaSlug(lingua, slug) {
    return SOLUZIONI.find(x => x.slug[lingua] === slug) ?? null
}
