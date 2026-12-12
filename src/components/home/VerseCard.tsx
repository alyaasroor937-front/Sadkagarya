import { useEffect, useState } from 'react'
import { BookOpen } from 'lucide-react'
import Card from '../ui/Card'
import { fetchVerse, getTodayRef } from '../../lib/dailyVerse'
import type { DailyVerse } from '../../lib/dailyVerse'

export default function VerseCard() {
  const [verse, setVerse] = useState<DailyVerse | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetchVerse(getTodayRef())
      .then(setVerse)
      .catch(() => setError(true))
  }, [])

  return (
    <Card>
      <div className="flex items-center gap-2 mb-3">
        <BookOpen className="text-sage" size={22} />
        <h3 className="font-heading text-lg font-bold text-forest">آية اليوم</h3>
      </div>

      {!verse && !error && <p className="text-muted text-center">جارٍ التحميل...</p>}
      {error && <p className="text-muted text-center">تعذر تحميل الآية، تأكدي من الاتصال بالإنترنت</p>}

      {verse && (
        <>
          <p className="font-quran text-2xl leading-loose text-center">{verse.text}</p>
          <p className="text-sm text-muted text-center mt-3">
            {verse.surah} - الآية {verse.number}
          </p>
        </>
      )}
    </Card>
  )
}