export function getHijriDate(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function getGregorianDate(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('ar-EG-u-ca-gregory', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function getWeekday(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(date)
}