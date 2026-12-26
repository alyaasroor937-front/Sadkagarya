import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'

type Ayah = {
  numberInSurah: number
  text: string
  surah: { number: number; name: string }
}

type Section = { number: number; name: string; ayahs: Ayah[] }

// نفس فكرة فصل البسملة اللي في SurahPage
function splitBasmala(text: string, surahNumber: number, numberInSurah: number) {
  if (numberInSurah !== 1 || surahNumber === 1 || surahNumber === 9) {
    return { basmala: '', text }
  }
  const words = text.replace('\uFEFF', '').split(' ')
  const firstWord = words[0].replace(/[\u064B-\u065F]/g, '')
  if (firstWord !== 'بسم') return { basmala: '', text }
  return { basmala: words.slice(0, 4).join(' '), text: words.slice(4).join(' ') }
}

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

  // نقسّم الآيات حسب السورة
  const sections: Section[] = []
  for (const ayah of data.ayahs) {
    const lastSection = sections[sections.length - 1]
    if (lastSection && lastSection.number === ayah.surah.number) {
      lastSection.ayahs.push(ayah)
    } else {
      sections.push({ number: ayah.surah.number, name: ayah.surah.name, ayahs: [ayah] })
    }
  }

  return (
    <main className="max-w-2xl mx-auto p-4 text-center">
      <h1 className="font-heading text-2xl font-bold text-forest mb-4">
        الجزء {juz.toLocaleString('ar-EG')}
      </h1>

      {sections.map((section) => {
        const first = splitBasmala(
          section.ayahs[0].text,
          section.number,
          section.ayahs[0].numberInSurah
        )

        return (
          <section key={section.number} className="mb-6">
            <h2 className="font-heading text-xl font-bold text-forest mb-3">{section.name}</h2>

            {first.basmala && (
              <p className="font-quran text-2xl text-forest mb-3">{first.basmala}</p>
            )}

            <p className="font-quran text-2xl leading-[2.8] bg-warm border border-line rounded-3xl p-5">
              {section.ayahs.map((ayah, index) => (
                <span key={ayah.numberInSurah}>
                  {index === 0 ? first.text : ayah.text}{' '}
                  <span className="text-gold">
                    ﴿{ayah.numberInSurah.toLocaleString('ar-EG')}﴾
                  </span>{' '}
                </span>
              ))}
            </p>
          </section>
        )
      })}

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