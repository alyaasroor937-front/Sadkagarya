import { useState } from 'react'
import { quranDuas, duaTopics } from '../data/duas'
import ShareButton from '../components/ShareButton'
import { normalizeArabic } from '../lib/arabic'

export default function Duas() {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('all')

  // المواضيع اللي فيها أدعية فعلًا بس
  const topicsInUse = Array.from(new Set(quranDuas.map((d) => d.topic)))

  const q = normalizeArabic(query)
  const filtered = quranDuas.filter(
    (d) =>
      (topic === 'all' || d.topic === topic) &&
      (normalizeArabic(d.text).includes(q) || normalizeArabic(d.source).includes(q))
  )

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
        {['all', ...topicsInUse].map((key) => (
          <button
            key={key}
            onClick={() => setTopic(key)}
            className={`px-4 py-1 rounded-full border border-line text-sm ${
              topic === key ? 'bg-forest text-warm' : 'bg-warm'
            }`}
          >
            {key === 'all' ? 'الكل' : duaTopics[key]}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-muted">مفيش دعاء بالاسم ده</p>
      )}

      {filtered.map((dua) => (
        <div key={dua.id} className="bg-warm border border-line rounded-3xl p-6 mb-4">
          <p className="text-2xl leading-loose">{dua.text}</p>
          <p className="text-sm text-muted my-3">{dua.source}</p>
          <button
            onClick={() => navigator.clipboard.writeText(`${dua.text}\n${dua.source}`)}
            className="px-4 py-2 rounded-full bg-forest text-warm"
          >
            نسخ
          </button>
          <ShareButton text={`${dua.text}\n${dua.source}`} />
        </div>
      ))}
    </main>
  )
}