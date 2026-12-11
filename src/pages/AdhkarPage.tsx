import { useState } from 'react'
import type { Dhikr } from '../data/adhkar'
import ShareButton from '../components/ShareButton'
import { addProgress } from '../lib/progress'

type Props = { title: string; list: Dhikr[] }

export default function AdhkarPage({ title, list }: Props) {
  const [index, setIndex] = useState(0)
  const [count, setCount] = useState(0)
  const dhikr = list[index]
  const done = index === list.length - 1 && count === dhikr.count

  function goTo(newIndex: number) {
    setIndex(newIndex)
    setCount(0)
  }
function handleCount() {
  if (count >= dhikr.count) return

  const next = count + 1
  setCount(next)

  if (next === dhikr.count) {
  if (index < list.length - 1) {
    setTimeout(() => goTo(index + 1), 400)
  } else {
    addProgress({ adhkarDone: 1 })
  }
}
}
  return (
    <main className="max-w-2xl mx-auto p-4 text-center">
      <h1 className="font-heading text-3xl font-bold text-forest">{title}</h1>
      <p className="text-muted my-3">{index + 1} من {list.length}</p>
          <div className="h-2 bg-line rounded-full mb-4">
          <div
    className="h-2 bg-gold rounded-full transition-all"
    style={{ width: `${((index + 1) / list.length) * 100}%` }}
  />
</div>
      <div className="bg-warm border border-line rounded-3xl p-6">
        <p className="text-2xl leading-loose whitespace-pre-line">{dhikr.text}</p>
        <p className="text-sm text-muted mt-4">{dhikr.source}</p>
        <ShareButton text={dhikr.text} />
      </div>

      <button
        onClick={handleCount}
        className="w-32 h-32 my-6 rounded-full bg-forest text-warm text-2xl border-4 border-gold active:scale-95"
      >
        {count} / {dhikr.count}
      </button>
      {done && (
  <div className="mb-6 p-4 rounded-2xl bg-warm border border-gold">
    <p className="text-lg text-forest">تقبّل الله منك، أتممت {title} 🤍</p>
    <button onClick={() => goTo(0)} className="mt-2 text-muted underline">
      البدء من جديد
    </button>
  </div>
)}

      <div className="flex justify-between">
        <button disabled={index === 0} onClick={() => goTo(index - 1)} className="disabled:opacity-30">
          السابق
        </button>
        <button disabled={index === list.length - 1} onClick={() => goTo(index + 1)} className="disabled:opacity-30">
          التالي
        </button>
      </div>
    </main>
  )
}