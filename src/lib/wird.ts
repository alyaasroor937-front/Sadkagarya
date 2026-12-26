const KEY = 'sadaka-wird'

export type Wird = {
  goal: number
  days: Record<string, number>
}

function todayKey(date: Date = new Date()): string {
  return date.toLocaleDateString('en-CA') // شكلها 2026-12-26
}

export function getWird(): Wird {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const data = JSON.parse(raw)
      return { goal: Number(data.goal) || 5, days: data.days ?? {} }
    }
  } catch {
    // لو البيانات بايظة نرجع للقيم الأولية
  }
  return { goal: 5, days: {} }
}

function save(wird: Wird) {
  localStorage.setItem(KEY, JSON.stringify(wird))
}

export function setGoal(goal: number) {
  const wird = getWird()
  wird.goal = Math.max(1, Math.floor(goal))
  save(wird)
}

export function changeToday(delta: number) {
  const wird = getWird()
  const key = todayKey()
  wird.days[key] = Math.max(0, (wird.days[key] ?? 0) + delta)
  save(wird)
}

export function getToday(wird: Wird = getWird()): number {
  return wird.days[todayKey()] ?? 0
}

export function getStreak(wird: Wird = getWird()): number {
  let streak = 0
  const day = new Date()

  // لو النهارده لسه ماكتملش، نبدأ العدّ من امبارح
  if ((wird.days[todayKey(day)] ?? 0) < wird.goal) {
    day.setDate(day.getDate() - 1)
  }
  while ((wird.days[todayKey(day)] ?? 0) >= wird.goal) {
    streak++
    day.setDate(day.getDate() - 1)
  }
  return streak
}
const PAGES_KEY = 'sadaka-wird-pages'

type PagesToday = { date: string; pages: number[] }

// الصفحات اللي اتحسبت النهارده (بتتصفّر مع كل يوم جديد)
function getPagesToday(): PagesToday {
  try {
    const raw = localStorage.getItem(PAGES_KEY)
    if (raw) {
      const data = JSON.parse(raw)
      if (data.date === todayKey() && Array.isArray(data.pages)) return data
    }
  } catch {
    // لو البيانات بايظة نبدأ من الأول
  }
  return { date: todayKey(), pages: [] }
}

// بتسجّل صفحة كمقروءة النهارده، ومبتحسبهاش تاني لو اتسجلت قبل كده
export function markPageRead(page: number): boolean {
  const today = getPagesToday()
  if (today.pages.includes(page)) return false

  today.pages.push(page)
  localStorage.setItem(PAGES_KEY, JSON.stringify(today))
  changeToday(1)
  return true
}