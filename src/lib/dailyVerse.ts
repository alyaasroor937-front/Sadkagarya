// مراجع فقط (سورة:آية)، والنص بيتجاب من الـ API
import { pickForToday } from './daily'
export const verseRefs = [
  '2:255',
  '2:286',
  '94:5',
  '94:6',
  '13:28',
  '2:152',
  '65:3',
  '39:53',
  '2:153',
  '3:139',
  '33:41',
  '2:186',
  '40:60',
]

export type DailyVerse = {
  text: string
  surah: string
  number: number
}

// function dayOfYear(date: Date): number {
//   const start = new Date(date.getFullYear(), 0, 0)
//   return Math.floor((date.getTime() - start.getTime()) / 86400000)
// }

export function getTodayRef(date: Date = new Date()): string {
  return pickForToday(verseRefs, date)
}

export async function fetchVerse(ref: string): Promise<DailyVerse> {
  const res = await fetch(`https://api.alquran.cloud/v1/ayah/${ref}/quran-uthmani`)
  if (!res.ok) throw new Error('تعذر تحميل الآية')

  const json = await res.json()
  return {
    text: json.data.text,
    surah: json.data.surah.name,
    number: json.data.numberInSurah,
  }
}