export type PrayerKey = 'Fajr' | 'Sunrise' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha'

export type PrayerTimes = Record<PrayerKey, string>

export const prayerOrder: PrayerKey[] = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']

export const prayerNames: Record<PrayerKey, string> = {
  Fajr: 'الفجر',
  Sunrise: 'الشروق',
  Dhuhr: 'الظهر',
  Asr: 'العصر',
  Maghrib: 'المغرب',
  Isha: 'العشاء',
}

export const egyptCities = [
  { name: 'القاهرة', api: 'Cairo' },
  { name: 'الجيزة', api: 'Giza' },
  { name: 'الإسكندرية', api: 'Alexandria' },
  { name: 'بورسعيد', api: 'Port Said' },
  { name: 'السويس', api: 'Suez' },
  { name: 'الإسماعيلية', api: 'Ismailia' },
  { name: 'المنصورة', api: 'Mansoura' },
  { name: 'طنطا', api: 'Tanta' },
  { name: 'الزقازيق', api: 'Zagazig' },
  { name: 'دمنهور', api: 'Damanhur' },
  { name: 'دمياط', api: 'Damietta' },
  { name: 'الفيوم', api: 'Faiyum' },
  { name: 'بني سويف', api: 'Beni Suef' },
  { name: 'المنيا', api: 'Minya' },
  { name: 'أسيوط', api: 'Asyut' },
  { name: 'سوهاج', api: 'Sohag' },
  { name: 'قنا', api: 'Qena' },
  { name: 'الأقصر', api: 'Luxor' },
  { name: 'أسوان', api: 'Aswan' },
  { name: 'الغردقة', api: 'Hurghada' },
  { name: 'شرم الشيخ', api: 'Sharm El Sheikh' },
  { name: 'العريش', api: 'Arish' },
]

export async function fetchPrayerTimes(city: string): Promise<PrayerTimes> {
  const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=EG&method=5`
  const res = await fetch(url)
  if (!res.ok) throw new Error('تعذر تحميل المواقيت')

  const json = await res.json()
  const timings = json.data.timings

  const result = {} as PrayerTimes
  for (const key of prayerOrder) {
    result[key] = String(timings[key]).slice(0, 5)
  }
  return result
}
export function getNextPrayer(times: PrayerTimes, now: Date = new Date()): PrayerKey {
  const minutesNow = now.getHours() * 60 + now.getMinutes()
  const prayers: PrayerKey[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']

  for (const key of prayers) {
    const [h, m] = times[key].split(':').map(Number)
    if (h * 60 + m > minutesNow) return key
  }
  return 'Fajr'
}