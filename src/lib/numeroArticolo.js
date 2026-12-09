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
