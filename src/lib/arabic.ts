// بيشيل التشكيل ويوحّد أشكال الحروف عشان البحث يلاقي الكلمة مهما اتكتبت
export function normalizeArabic(text: string): string {
  return text
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '') // التشكيل والتطويل
    .replace(/[\u0671\u0622\u0623\u0625]/g, '\u0627') // ٱ آ أ إ ← ا
    .replace(/\u0629/g, '\u0647') // ة ← ه
    .replace(/\u0649/g, '\u064A') // ى ← ي
    .trim()
}