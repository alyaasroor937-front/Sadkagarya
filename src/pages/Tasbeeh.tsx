import { useEffect, useState } from 'react'
import { addProgress } from '../lib/progress'

const adhkar = ['سبحان الله', 'الحمد لله', 'الله أكبر', 'أستغفر الله', 'لا إله إلا الله']

export default function Tasbeeh() {
  const [selected, setSelected] = useState(adhkar[0])

  // قراية من النوتة أول ما الصفحة تفتح
  const [counts, setCounts] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('tasbeeh')
    return saved ? JSON.parse(saved) : {}
  })

  // كتابة في النوتة كل ما العدد يتغير
  useEffect(() => {
    localStorage.setItem('tasbeeh', JSON.stringify(counts))
  }, [counts])

  const count = counts[selected] ?? 0

  return (
    <main className="flex flex-col items-center gap-6 p-8">
      <h1 className="font-heading text-3xl font-bold text-forest">السبحة</h1>

      <div className="flex flex-wrap justify-center gap-2">
        {adhkar.map((dhikr) => (
          <button
            key={dhikr}
            onClick={() => setSelected(dhikr)}
            className={`px-4 py-2 rounded-full border border-line ${
              selected === dhikr ? 'bg-forest text-warm' : 'bg-warm'
            }`}
          >
            {dhikr}
          </button>
        ))}
      </div>

      <button
        onClick={() => {
          setCounts({ ...counts, [selected]: count + 1 })
            addProgress({ tasbeeh: 1 })
}}
        className="w-52 h-52 rounded-full bg-forest text-warm text-6xl border-8 border-gold active:scale-95 transition"
      >
        {count}
      </button>

      <button
        onClick={() => {
          if (confirm('تصفير العداد؟')) setCounts({ ...counts, [selected]: 0 })
        }}
        className="text-muted underline"
      >
        تصفير
      </button>
    </main>
  )
}