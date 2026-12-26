import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { normalizeArabic } from '../lib/arabic'

type Surah = {
  number: number
  name: string
  numberOfAyahs: number
  revelationType: string
}

type TypeFilter = 'all' | 'Meccan' | 'Medinan'

const typeLabels: Record<string, string> = {
  Meccan: 'مكية',
  Medinan: 'مدنية',
}

const filters: { key: TypeFilter; label: string }[] = [
  { key: 'all', label: 'الكل' },
  { key: 'Meccan', label: 'مكية' },
  { key: 'Medinan', label: 'مدنية' },
]

export default function Quran() {
  const [surahs, setSurahs] = useState<Surah[]>([])
  const [error, setError] = useState(false)
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')
  const last = JSON.parse(localStorage.getItem('lastSurah') ?? 'null')

  const q = normalizeArabic(query)
  const filtered = surahs.filter(
    (s) =>
      (typeFilter === 'all' || s.revelationType === typeFilter) &&
      (normalizeArabic(s.name).includes(q) || String(s.number) === q)
  )

  useEffect(() => {
    fetch('https://api.alquran.cloud/v1/surah')
      .then((res) => res.json())
      .then((json) => setSurahs(json.data))
      .catch(() => setError(true))
  }, [])

  return (
    <main className="max-w-2xl mx-auto p-4">
      <h1 className="font-heading text-3xl font-bold text-forest text-center mb-4">
        القرآن الكريم
      </h1>

      {last && (
        <Link
          to={`/quran/${last.id}`}
          className="block text-center bg-forest text-warm rounded-2xl p-4 mb-4"
        >
          تابع القراءة: {last.name}
        </Link>
      )}

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ابحثي باسم السورة أو رقمها"
        className="w-full bg-warm border border-line rounded-2xl p-3 mb-3"
      />

      <div className="flex gap-2 mb-4">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setTypeFilter(f.key)}
            className={`px-4 py-1 rounded-full border border-line text-sm ${
              typeFilter === f.key ? 'bg-forest text-warm' : 'bg-warm'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error && <p className="text-center">حصلت مشكلة، تأكد من الإنترنت</p>}
      {!error && surahs.length === 0 && (
        <p className="text-center text-muted">جاري التحميل...</p>
      )}
      {surahs.length > 0 && filtered.length === 0 && (
        <p className="text-center text-muted">مفيش سورة بالاسم ده</p>
      )}

      {filtered.map((surah) => (
        <Link
          key={surah.number}
          to={`/quran/${surah.number}`}
          className="flex justify-between items-center bg-warm border border-line rounded-2xl p-4 mb-2"
        >
          <span className="text-xl">
            {surah.number}. {surah.name}
          </span>
          <span className="text-sm text-muted">
            {typeLabels[surah.revelationType] ?? ''} • {surah.numberOfAyahs} آية
          </span>
        </Link>
      ))}
    </main>
  )
}