import { getProgress } from '../lib/progress'
import { getStreak, getWird } from '../lib/wird'

export default function Achievements() {
  const progress = getProgress()
  const wird = getWird()
  const streak = getStreak(wird)
  const totalPages = Object.values(wird.days).reduce((sum, n) => sum + n, 0)

  const stats = [
    { value: progress.tasbeeh, label: 'تسبيحة' },
    { value: progress.adhkarDone, label: 'مرة أتممتِ فيها الأذكار' },
    { value: streak, label: 'يوم متتالي في الورد' },
    { value: totalPages, label: 'صفحة في وردك' },
  ]

  return (
    <main className="max-w-2xl mx-auto p-6 text-center">
      <h1 className="font-heading text-3xl font-bold text-forest">إنجازاتي</h1>
      <div className="w-16 h-1 bg-gold mx-auto my-5 rounded-full" />

      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-warm border border-line rounded-3xl p-6">
            <p className="text-4xl font-bold text-forest">
              {stat.value.toLocaleString('ar-EG')}
            </p>
            <p className="text-muted mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </main>
  )
}