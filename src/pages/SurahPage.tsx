import AudioPlayer from '../components/AudioPlayer'
import TafsirPanel from '../components/quran/TafsirPanel'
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

  useEffect(() => {
    if (surah) {
      localStorage.setItem('lastSurah', JSON.stringify({ id, name: surah.name }))
    }
  }, [surah, id])

  if (error) return <p className="text-center p-6">حصلت مشكلة، تأكد من الإنترنت</p>
  if (!surah) return <p className="text-center p-6">جاري التحميل...</p>

  // فصل البسملة عن أول آية
  const words = surah.ayahs[0].text.replace('\uFEFF', '').split(' ')
  const firstWord = words[0].replace(/[\u064B-\u065F]/g, '')
  const hasBasmala = id !== '1' && id !== '9' && firstWord === 'بسم'
  const basmala = words.slice(0, 4).join(' ')

  return (
    <main className="max-w-2xl mx-auto p-4 text-center">
      <h1 className="font-heading text-2xl font-bold text-forest mb-4">{surah.name}</h1>

      {hasBasmala && <p className="font-quran text-2xl text-forest mb-4">{basmala}</p>}

      <p className="font-quran text-2xl leading-[2.8] bg-warm border border-line rounded-3xl p-5">
        {surah.ayahs.map((ayah) => (
          <span key={ayah.numberInSurah}>
            {hasBasmala && ayah.numberInSurah === 1 ? words.slice(4).join(' ') : ayah.text}{' '}
            <span className="text-gold">﴿{ayah.numberInSurah.toLocaleString('ar-EG')}﴾</span>{' '}
          </span>
        ))}
      </p>

      <TafsirPanel key={id} source={`surah/${id}`} />

      <AudioPlayer key={id} id={id!} />
    </main>
  )
}