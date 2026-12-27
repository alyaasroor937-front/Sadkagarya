import { useState } from 'react'
import { Heart } from 'lucide-react'
import { quranDuas, duaTopics } from '../data/duas'
import ShareButton from '../components/ShareButton'
import { normalizeArabic } from '../lib/arabic'
import { useFavorites } from '../hooks/useFavorites'

export default function Duas() {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('all')
  const { ids, isFavorite, toggle } = useFavorites()

  // المواضيع اللي فيها أدعية فعلًا بس
  const topicsInUse = Array.from(new Set(quranDuas.map((d) => d.topic)))

  const q = normalizeArabic(query)
  const filtered = quranDuas.filter(
    (d) =>
      (topic === 'all' ||
        (topic === 'favorites' ? isFavorite(d.id) : d.topic === topic)) &&
      (normalizeArabic(d.text).includes(q) || normalizeArabic(d.source).includes(q))
  )

  const tabs = ['all', 'favorites', ...topicsInUse]

  function tabLabel(key: string) {
    if (key === 'all') return 'الكل'
    if (key === 'favorites') return `المفضلة (${ids.length.toLocaleString('ar-EG')})`
    return duaTopics[key]
  }

  return (
    <main className="max-w-2xl mx-auto p-4 text-center">
      <h1 className="font-heading text-3xl font-bold text-forest mb-4">الأدعية</h1>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ابحثي في الأدعية"
        className="w-full bg-warm border border-line rounded-2xl p-3 mb-3"
      />

      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {tabs.map((key) => (
          <button
            key={key}
            onClick={() => setTopic(key)}
            className={`px-4 py-1 rounded-full border border-line text-sm ${
              topic === key ? 'bg-forest text-warm' : 'bg-warm'
            }`}
          >
            {tabLabel(key)}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-muted">
          {topic === 'favorites' && query === ''
            ? 'لسه ما ضفتيش أدعية للمفضلة. دوسي على القلب جنب أي دعاء.'
            : 'مفيش دعاء بالاسم ده'}
        </p>
      )}

      {filtered.map((dua) => {
        const fav = isFavorite(dua.id)

        return (
          <div
            key={dua.id}
            className="relative bg-warm border border-line rounded-3xl p-6 mb-4"
          >
            <button
              onClick={() => toggle(dua.id)}
              aria-label={fav ? 'شيل من المفضلة' : 'ضيف للمفضلة'}
              className="absolute top-4 left-4"
            >
              <Heart
                size={24}
                className={fav ? 'fill-gold text-gold' : 'text-muted'}
              />
            </button>

            <p
              className={`text-2xl leading-loose ${
                dua.kind === 'quran' ? 'font-quran leading-[2.4]' : ''
              }`}
            >
              {dua.text}
            </p>
            <p className="text-sm text-muted my-3">{dua.source}</p>
            <button
              onClick={() => navigator.clipboard.writeText(`${dua.text}\n${dua.source}`)}
              className="px-4 py-2 rounded-full bg-forest text-warm"
            >
              نسخ
            </button>
            <ShareButton text={`${dua.text}\n${dua.source}`} />
          </div>
        )
      })}
    </main>
  )
}