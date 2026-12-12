import { useEffect, useState } from 'react'
import { Clock } from 'lucide-react'
import Card from '../ui/Card'
import {
  egyptCities,
  fetchPrayerTimes,
  getNextPrayer,
  prayerNames,
  prayerOrder,
} from '../../lib/prayer'
import type { PrayerTimes } from '../../lib/prayer'

const CITY_KEY = 'prayer-city'

export default function PrayerCard() {
  const [city, setCity] = useState(() => localStorage.getItem(CITY_KEY) ?? 'Cairo')
  const [times, setTimes] = useState<PrayerTimes | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    fetchPrayerTimes(city)
      .then((data) => {
        if (cancelled) return
        setTimes(data)
        setLoading(false)
      })
      .catch(() => {
        if (cancelled) return
        setError('تعذر تحميل المواقيت، تأكدي من الاتصال بالإنترنت')
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [city])

  function handleCityChange(newCity: string) {
    localStorage.setItem(CITY_KEY, newCity)
    setLoading(true)
    setError('')
    setCity(newCity)
  }

  const next = times ? getNextPrayer(times) : null

  return (
    <Card>
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Clock className="text-sage" size={22} />
          <h3 className="font-heading text-lg font-bold text-forest">مواقيت الصلاة</h3>
        </div>
        <select
          value={city}
          onChange={(e) => handleCityChange(e.target.value)}
          className="bg-ivory border border-line rounded-xl px-3 py-1 text-sm"
        >
          {egyptCities.map((c) => (
            <option key={c.api} value={c.api}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="text-muted text-center">جارٍ التحميل...</p>}
      {error && <p className="text-muted text-center">{error}</p>}

      {times && !loading && !error && next && (
        <>
          <p className="text-center mb-3">
            الصلاة القادمة:{' '}
            <span className="font-bold text-forest">
              {prayerNames[next]} {times[next]}
            </span>
          </p>
          <div className="grid grid-cols-3 gap-2">
            {prayerOrder.map((key) => (
              <div
                key={key}
                className={`rounded-2xl p-2 text-center ${
                  key === next ? 'bg-forest text-warm' : 'bg-ivory'
                }`}
              >
                <p className="text-sm">{prayerNames[key]}</p>
                <p className="font-bold">{times[key]}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  )
}