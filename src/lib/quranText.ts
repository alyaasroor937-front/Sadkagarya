export type Ayah = {
  numberInSurah: number
  text: string
  surah: { number: number; name: string }
}

export type Section = { number: number; name: string; ayahs: Ayah[] }

// بيفصل البسملة عن أول آية في السورة (الفاتحة والتوبة مستثناتين)
export function splitBasmala(text: string, surahNumber: number, numberInSurah: number) {
  if (numberInSurah !== 1 || surahNumber === 1 || surahNumber === 9) {
    return { basmala: '', text }
  }
  const words = text.replace('\uFEFF', '').split(' ')
  const firstWord = words[0].replace(/[\u064B-\u065F]/g, '')
  if (firstWord !== 'بسم') return { basmala: '', text }
  return { basmala: words.slice(0, 4).join(' '), text: words.slice(4).join(' ') }
}

// بيقسّم الآيات لمجموعات حسب السورة
export function groupBySurah(ayahs: Ayah[]): Section[] {
  const sections: Section[] = []
  for (const ayah of ayahs) {
    const lastSection = sections[sections.length - 1]
    if (lastSection && lastSection.number === ayah.surah.number) {
      lastSection.ayahs.push(ayah)
    } else {
      sections.push({ number: ayah.surah.number, name: ayah.surah.name, ayahs: [ayah] })
    }
  }
  return sections
}