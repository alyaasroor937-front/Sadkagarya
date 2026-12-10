import { useState } from 'react'
import { morningAdhkar } from '../data/adhkar'

export default function MorningAdhkar() {
  const [index, setIndex] = useState(0)
  const [count, setCount] = useState(0)
  const dhikr = morningAdhkar[index]

  function goTo(newIndex: number) {
    setIndex(newIndex)
    setCount(0)
  }

  return (
    <main className="max-w-2xl mx-auto p-4 text-center">
      <h1 className="font-heading text-3xl font-bold text-forest">أذكار الصباح</h1>
      <p className="text-muted my-3">{index + 1} من {morningAdhkar.length}</p>

      <div className="bg-warm border border-line rounded-3xl p-6">
        <p className="text-2xl leading-loose whitespace-pre-line">{dhikr.text}</p>
        <p className="text-sm text-muted mt-4">{dhikr.source}</p>
      </div>

      <button
        onClick={() => count < dhikr.count && setCount(count + 1)}
        className="w-32 h-32 my-6 rounded-full bg-forest text-warm text-2xl border-4 border-gold active:scale-95"
      >
        {count} / {dhikr.count}
      </button>

      <div className="flex justify-between">
        <button disabled={index === 0} onClick={() => goTo(index - 1)} className="disabled:opacity-30">
          السابق
        </button>
        <button disabled={index === morningAdhkar.length - 1} onClick={() => goTo(index + 1)} className="disabled:opacity-30">
          التالي
        </button>
      </div>
    </main>
  )
}