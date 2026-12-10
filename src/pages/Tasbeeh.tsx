import { useState } from 'react'

export default function Tasbeeh() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex flex-col items-center gap-6 p-8">
      <h1 className="font-heading text-3xl font-bold text-forest">السبحة</h1>

      <button
        onClick={() => setCount(count + 1)}
        className="w-52 h-52 rounded-full bg-forest text-warm text-6xl border-8 border-gold active:scale-95 transition"
      >
        {count}
      </button>

      <button onClick={() => setCount(0)} className="text-muted underline">
        تصفير
      </button>
    </main>
  )
}