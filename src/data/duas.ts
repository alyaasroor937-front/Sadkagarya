export type DuaKind = 'quran' | 'sunnah'

export type Dua = {
  id: string
  text: string
  source: string
  kind: DuaKind
  topic: string
}

export const duaKinds: Record<DuaKind, string> = {
  quran: 'أدعية قرآنية',
  sunnah: 'أدعية نبوية',
}

// مفتاح الموضوع ← اسمه بالعربي
export const duaTopics: Record<string, string> = {
  comprehensive: 'أدعية جامعة',
  forgiveness: 'المغفرة',
  knowledge: 'العلم',
  parents: 'الوالدين',
  deceased: 'الميت',
  anxiety: 'الهم والحزن',
  relief: 'الفرج',
  provision: 'الرزق',
  healing: 'الشفاء',
  guidance: 'الهداية',
  success: 'التوفيق',
  protection: 'الحماية',
  occasions: 'المناسبات',
}

export const quranDuas: Dua[] = [
  {
    id: 'quran-baqara-201',
    text: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    source: 'البقرة: 201',
    kind: 'quran',
    topic: 'comprehensive',
  },
  {
    id: 'quran-taha-114',
    text: 'رَبِّ زِدْنِي عِلْمًا',
    source: 'طه: 114',
    kind: 'quran',
    topic: 'knowledge',
  },
  {
    id: 'quran-hashr-10',
    text: 'رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ',
    source: 'الحشر: 10',
    kind: 'quran',
    topic: 'forgiveness',
  },
]