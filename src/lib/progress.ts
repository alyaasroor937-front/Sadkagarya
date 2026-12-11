const KEY = 'sadaka-progress'

export type Progress = {
  tasbeeh: number
  adhkarDone: number
}

export function getProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // لو البيانات بايظة نرجع للقيم الأولية
  }
  return { tasbeeh: 0, adhkarDone: 0 }
}

export function addProgress(part: Partial<Progress>) {
  const current = getProgress()
  const next = {
    tasbeeh: current.tasbeeh + (part.tasbeeh ?? 0),
    adhkarDone: current.adhkarDone + (part.adhkarDone ?? 0),
  }
  localStorage.setItem(KEY, JSON.stringify(next))
}