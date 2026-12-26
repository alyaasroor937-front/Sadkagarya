import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import QuranSections from '../components/quran/QuranSections'
import { groupBySurah } from '../lib/quranText'
import type { Ayah } from '../lib/quranText'

export default function JuzPage() {
  const { id } = useParams()
  const juz = Number(id)
  const [data, setData] = useState<{ id: string; ayahs: Ayah[] } | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(`https://api.alquran.cloud/v1/juz/${id}/quran-uthmani`)
      .then((res) => res.json())
      .then((json) => setData({ id: id!, ayahs: json.data.ayahs }))
      .catch(() => setError(true))
  }, [id])

  if (error) return <p className="text-center p-6">حصلت مشكلة، تأكد من الإنترنت</p>
  if (!data || data.id !== id) return <p className="text-center p-6">جاري التحميل...</p>

  return (
    <main className="max-w-2xl mx-auto p-4 text-center">
      <h1 className="font-heading text-2xl font-bold text-forest mb-4">
        الجزء {juz.toLocaleString('ar-EG')}
      </h1>

      <QuranSections sections={groupBySurah(data.ayahs)} />

      <div className="flex justify-between mt-6">
        {juz > 1 ? (
          <Link to={`/quran/juz/${juz - 1}`} className="text-forest underline">
            الجزء السابق
          </Link>
        ) : (
          <span />
        )}
        {juz < 30 && (
          <Link to={`/quran/juz/${juz + 1}`} className="text-forest underline">
            الجزء التالي
          </Link>
        )}
      </div>
    </main>
  )
}