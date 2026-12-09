// src/lib/numeroArticolo.js
// Numero di un articolo cantonale da mostrare: «10a», «34A», «1.1.1».
// Nel database article_num contiene già il numero completo e article_suffix ripete solo la parte finale
// («10a» con suffisso «a», «1.1.1» con suffisso «.1.1»): rimettere il suffisso dava «Art. 10aa».
// Il suffisso si aggiunge solo se il numero non finisce già con lui, senza guardare maiuscole e minuscole
// (in VS e FR ci sono numeri come «34A» con suffisso «a»).
export function numeroArticolo(a) {
  const num = a?.article_num == null ? '' : String(a.article_num).trim()
  const suf = a?.article_suffix == null ? '' : String(a.article_suffix).trim()
  if (!suf || num.toLowerCase().endsWith(suf.toLowerCase())) return num
  return num + suf
}

// ─── Ordine degli articoli ───
// Come nell'app (app-lexum/src/lex/bancaDati.ts): i suffissi latini nell'ordine in cui si susseguono,
// con le varianti di grafia.
const LATINI = [
  'bis', 'ter', 'quater', 'quinquies', 'sexies', 'septies', 'octies', 'novies', 'decies', 'undecies',
  'duodecies', 'terdecies', 'quaterdecies', 'quinquiesdecies', 'sexiesdecies', 'septiesdecies',
  'duodevicies', 'undevicies', 'vicies',
]
const VARIANTI = {
  nonies: 'novies',
  tredecies: 'terdecies',
  quindecies: 'quinquiesdecies',
  sedecies: 'sexiesdecies',
  octiesdecies: 'duodevicies',
  noviesdecies: 'undevicies',
}
const IN_FONDO = Number.MAX_SAFE_INTEGER

function rangoLatino(parola) {
  const i = LATINI.indexOf(VARIANTI[parola] ?? parola)
  return i < 0 ? -1 : i + 1
}

// Posto della parola dopo il numero: «bis» 1, «ter» 2…; «a» 100, «abis» 101, «ater» 102, «b» 200…
// Una parola sconosciuta va dopo quelle note.
function rangoParola(parola) {
  const latino = rangoLatino(parola)
  if (latino > 0) return latino
  const lettera = parola.charCodeAt(0) - 96
  if (lettera >= 1 && lettera <= 26) {
    if (parola.length === 1) return lettera * 100
    const resto = rangoLatino(parola.slice(1))
    if (resto > 0) return lettera * 100 + resto
  }
  return IN_FONDO
}

// I numeri romani contano solo se scritti in maiuscolo e non subito dopo una cifra: «Art. IV» è 4,
// «XIIter» è 12 ter, «IIIA» è 3 A; invece in «5C» la C è una lettera, e «Art. c» è la lettera c.
const VALORE_ROMANO = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }
const ROMANO = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})/

function romano(parola) {
  const m = ROMANO.exec(parola)
  if (!m || !m[0]) return null
  const resto = parola.slice(m[0].length).toLowerCase()
  if (resto && rangoParola(resto) === IN_FONDO) return null
  let n = 0
  for (let i = 0; i < m[0].length; i++) {
    const a = VALORE_ROMANO[m[0][i]]
    const b = VALORE_ROMANO[m[0][i + 1]] ?? 0
    n += a < b ? -a : a
  }
  return resto ? [String(n), resto] : [String(n)]
}

function pezzi(numero) {
  const grezzi = String(numero ?? '').match(/\d+|[A-Za-zÀ-ÖØ-öø-ÿ]+/g) ?? []
  const out = []
  for (const p of grezzi) {
    const dopoCifra = out.length > 0 && /^\d/.test(out[out.length - 1])
    if (!dopoCifra && /^[IVXLCDM]/.test(p)) {
      const r = romano(p)
      if (r) {
        out.push(...r)
        continue
      }
    }
    out.push(/^\d/.test(p) ? p : p.toLowerCase())
  }
  return out
}

// Confronto naturale di due numeri d'articolo:
// «5» < «5a» < «5b» < «5bbis» < «5c»; «9bis» < «9ter» < «9quater»; «1.2» < «1.2.1» < «1.10»;
// «A1-2» < «A2-1»; «Ziff. 2» < «Ziff. 10»; «Art. II» < «Art. IV» < «Art. IVbis» < «Art. IX».
export function confrontaNumeriArticolo(x, y) {
  const a = pezzi(x)
  const b = pezzi(y)
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    const p = a[i]
    const q = b[i]
    if (p === q) continue
    const pNum = /^\d/.test(p)
    const qNum = /^\d/.test(q)
    if (pNum !== qNum) return pNum ? -1 : 1
    if (pNum) {
      const d = Number(p) - Number(q)
      if (d !== 0) return d
      continue
    }
    const rp = rangoParola(p)
    const rq = rangoParola(q)
    if (rp !== rq) return rp < rq ? -1 : 1
    const c = p.localeCompare(q, 'de')
    if (c !== 0) return c
  }
  return a.length - b.length
}

// Gli articoli di una legge nell'ordine giusto. Prima il numero d'ordine del database (vuoti in fondo);
// a parità, il numero scritto in modo naturale; poi l'id. Per le norme cantonali i campi sono
// article_num_int e article_num, per quelle federali articolo_num e articolo_label.
// Prima l'elenco seguiva solo il numero d'ordine e a parità usciva a caso: «5g, 5d, 5, 5b…».
export function ordinaArticoli(righe, { intero = 'article_num_int', numero = 'article_num' } = {}) {
  return [...(righe ?? [])].sort((r, s) => {
    const a = r[intero] ?? IN_FONDO
    const b = s[intero] ?? IN_FONDO
    if (a !== b) return a < b ? -1 : 1
    return (
      confrontaNumeriArticolo(r[numero], s[numero]) ||
      String(r.id ?? '').localeCompare(String(s.id ?? ''))
    )
  })
}
