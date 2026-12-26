import { useState } from 'react'
import { groupBySurah } from '../../lib/quranText'
import type { Ayah } from '../../lib/quranText'

type Props = { page: number }

export default function TafsirPanel({ page }: Props) {
  const [open, setOpen] = useState(false)
  const [ayahs, setAyahs] = useState<Ayah[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  function toggle() {
    const willOpen = !open
    setOpen(willOpen)

    if (willOpen && !ayahs && !loading) {
      setLoading(true)
      setError(false)
      fetch(`https://api.alquran.cloud/v1/page/${page}/ar.muyassar`)
        .then((res) => res.json())
        .then((json) => setAyahs(json.data.ayahs))
        .catch(() => setError(true))
        .finally(() => setLoading(false))
    }
  }

  return (
    <div className="mt-6 text-right">
      <button
        onClick={toggle}
        className="w-full py-3 rounded-2xl border border-line bg-warm text-forest font-bold"
      >
        {open ? 'إخفاء التفسير' : 'عرض التفسير الميسّر'}
      </button>

      {open && (
        <div className="mt-3 bg-warm border border-line rounded-3xl p-5">
          {loading && <p className="text-center text-muted">جاري التحميل...</p>}
          {error && (
            <p className="text-center text-muted">تعذر تحميل التفسير، تأكدي من الاتصال بالإنترنت</p>
          )}

          {ayahs &&
            groupBySurah(ayahs).map((section) => (
              <div key={section.number} className="mb-4">
                <h3 className="font-heading font-bold text-forest mb-2">{section.name}</h3>
                {section.ayahs.map((ayah) => (
                  <p key={ayah.numberInSurah} className="leading-loose mb-2">
                    <span className="text-gold">
                      ﴿{ayah.numberInSurah.toLocaleString('ar-EG')}﴾
                    </span>{' '}
                    {ayah.text}
                  </p>
                ))}
              </div>
            ))}

          {ayahs && (
            <p className="text-xs text-muted text-center mt-3">المصدر: التفسير الميسّر</p>
          )}
        </div>
      )}
    </div>
  )
}