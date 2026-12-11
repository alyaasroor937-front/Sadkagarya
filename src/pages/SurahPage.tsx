import { useEffect, useState } from 'react'
import { useParams } from 'react-router'

type Surah = { name: string; ayahs: { numberInSurah: number; text: string }[] }

export default function SurahPage() {
  const { id } = useParams()
  const [surah, setSurah] = useState<Surah | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(`https://api.alquran.cloud/v1/surah/${id}/quran-uthmani`)
      .then((res) => res.json())
      .then((json) => setSurah(json.data))
      .catch(() => setError(true))
  }, [id])

  if (error) return <p className="text-center p-6">حصلت مشكلة، تأكد من الإنترنت</p>
  if (!surah) return <p className="text-center p-6">جاري التحميل...</p>

  return (
    <main className="max-w-2xl mx-auto p-4 text-center">
      <h1 className="font-heading text-2xl font-bold text-forest mb-4">{surah.name}</h1>
      <p className="font-quran text-2xl leading-[2.8] bg-warm border border-line rounded-3xl p-5">
        {surah.ayahs.map((ayah) => (
          <span key={ayah.numberInSurah}>
            {ayah.text} <span className="text-gold">﴿{ayah.numberInSurah.toLocaleString('ar-EG')}﴾</span>{' '}
          </span>
        ))}
      </p>
    </main>
  )
}