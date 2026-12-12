export function dayOfYear(date: Date = new Date()): number {
  const start = new Date(date.getFullYear(), 0, 0)
  return Math.floor((date.getTime() - start.getTime()) / 86400000)
}

export function pickForToday<T>(list: T[], date: Date = new Date()): T {
  return list[dayOfYear(date) % list.length]
}