import { useState } from 'react'

export default function About() {
  const [prayed, setPrayed] = useState(false)

  return (
    <main className="max-w-2xl mx-auto p-6 text-center">
      <h1 className="font-heading text-3xl font-bold text-forest">
        نشوى فوزان محمدين
      </h1>
      <div className="w-16 h-1 bg-gold mx-auto my-5 rounded-full" />

      <p className="bg-warm border border-line rounded-3xl p-6 text-xl leading-loose">
        اللهم ارحم روحًا غابت عن أعيننا ولم تغب عن قلوبنا، اللهم اجعل قبرها روضةً من رياض الجنة، واجعل كل عمل صالح في هذا الموقع نورًا ورحمةً لها.
      </p>

      <button
        onClick={() => setPrayed(true)}
        className="mt-6 px-8 py-3 rounded-full bg-forest text-warm text-lg"
      >
        ادعُ لنشوى
      </button>

      {prayed && (
        <p className="mt-4 text-forest text-lg">
          اللهم اغفر لها وارحمها. جزاك الله خيرًا 🤍
        </p>
      )}
    </main>
  )
}