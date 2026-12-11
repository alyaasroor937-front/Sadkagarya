import { getProgress } from '../lib/progress'

export default function Achievements() {
  const progress = getProgress()

  return (
    <main className="max-w-2xl mx-auto p-6 text-center">
      <h1 className="font-heading text-3xl font-bold text-forest">إنجازاتي</h1>
      <div className="w-16 h-1 bg-gold mx-auto my-5 rounded-full" />

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-warm border border-line rounded-3xl p-6">
          <p className="text-4xl font-bold text-forest">{progress.tasbeeh}</p>
          <p className="text-muted mt-2">تسبيحة</p>
        </div>
        <div className="bg-warm border border-line rounded-3xl p-6">
          <p className="text-4xl font-bold text-forest">{progress.adhkarDone}</p>
          <p className="text-muted mt-2">مرة أتممتِ فيها الأذكار</p>
        </div>
      </div>
    </main>
  )
}