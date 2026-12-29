// Portföy açıklamasının biçimi: düz metin + birkaç işaret. Veritabanında HTML tutulmaz;
// böylece eski düz metinler aynen çalışır, mobil uygulamadaki düz metin kutusunda da okunur kalır.
//   **kalın**   *eğik*   ## Başlık   - madde   1. numaralı madde   (emojiler olduğu gibi)
// Sitede gösterirken önce her şey kaçırılır, sonra yalnızca bu işaretler etikete çevrilir.

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Satır içi işaretler. `\*` düz yıldızdır. */
function inline(raw: string) {
  return escapeHtml(raw)
    .replace(/\\\*/g, '\u0000')
    .replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>')
    .replace(/\u0000/g, '*')
}

/** Açıklama metni → güvenli HTML. */
export function richToHtml(text: string) {
  const out: string[] = []
  let para: string[] = []
  let list: { tag: 'ul' | 'ol'; items: string[] } | null = null
  const flushPara = () => { if (para.length) out.push(`<p>${para.join('<br>')}</p>`); para = [] }
  const flushList = () => { if (list) out.push(`<${list.tag}>${list.items.map((i) => `<li>${i}</li>`).join('')}</${list.tag}>`); list = null }
  for (const rawLine of text.replace(/\r/g, '').split('\n')) {
    const line = rawLine.trim()
    const bullet = line.match(/^[-•]\s+(.*)$/)
    const numbered = line.match(/^\d{1,2}[.)]\s+(.*)$/)
    const heading = line.match(/^##\s+(.*)$/)
    if (!line) { flushPara(); flushList(); continue }
    if (bullet || numbered) {
      flushPara()
      const tag = bullet ? 'ul' : 'ol'
      if (list && list.tag !== tag) flushList()
      list ??= { tag, items: [] }
      list.items.push(inline((bullet ?? numbered)![1]))
      continue
    }
    flushList()
    if (heading) { flushPara(); out.push(`<h3>${inline(heading[1])}</h3>`); continue }
    para.push(inline(line))
  }
  flushPara(); flushList()
  return out.join('')
}

/** İşaretlerden arındırılmış düz metin (arama motoru açıklaması, paylaşım metni). */
export const richToPlain = (text: string) =>
  text.replace(/^##\s+/gm, '').replace(/^[-•]\s+/gm, '').replace(/\*\*([^*\n]+?)\*\*/g, '$1').replace(/(^|[^\\])\*([^*\n]+?)\*/g, '$1$2').replace(/\\\*/g, '*')
