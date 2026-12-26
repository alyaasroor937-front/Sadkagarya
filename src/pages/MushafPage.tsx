import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import QuranSections from '../components/quran/QuranSections'
import TafsirPanel from '../components/quran/TafsirPanel'
import { groupBySurah } from '../lib/quranText'
import type { Ayah } from '../lib/quranText'
import { markPageRead } from '../lib/wird'

const TOTAL_PAGES = 604
const READ_AFTER_MS = 10000

export default function MushafPage() {
  const { id } = useParams()
  const page = Number(id)
  const valid = Number.isInteger(page) && page >= 1 && page <= TOTAL_PAGES
  const [data, setData] = useState<{ id: string; ayahs: Ayah[] } | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!valid) return
    window.scrollTo(0, 0)
    fetch(`https://api.alquran.cloud/v1/page/${id}/quran-uthmani`)
      .then((res) => res.json())
      .then((json) => setData({ id: id!, ayahs: json.data.ayahs }))
      .catch(() => setError(true))
  }, [id, valid])

  // الصفحة تتحسب في الورد بعد ما تفضلي عليها 10 ثواني
  useEffect(() => {
    if (!valid) return
    const timer = setTimeout(() => markPageRead(page), READ_AFTER_MS)
    return () => clearTimeout(timer)
  }, [page, valid])

  if (!valid) {
    return <p className="text-center p-6">رقم الصفحة لازم يكون من ١ إلى ٦٠٤</p>
  }
  if (error) return <p className="text-center p-6">حصلت مشكلة، تأكد من الإنترنت</p>
  if (!data || data.id !== id) return <p className="text-center p-6">جاري التحميل...</p>

  return (
    <main className="max-w-2xl mx-auto p-4 text-center">
      <h1 className="font-heading text-2xl font-bold text-forest mb-4">
        صفحة {page.toLocaleString('ar-EG')}
      </h1>

      <QuranSections sections={groupBySurah(data.ayahs)} />

     <TafsirPanel key={page} source={`page/${page}`} />

      <div className="flex justify-between mt-6">
        {page > 1 ? (
          <Link to={`/quran/page/${page - 1}`} className="text-forest underline">
            الصفحة السابقة
          </Link>
        ) : (
          <span />
        )}
        {page < TOTAL_PAGES && (
          <Link to={`/quran/page/${page + 1}`} className="text-forest underline">
            الصفحة التالية
          </Link>
        )}
      </div>
    </main>
  )
}