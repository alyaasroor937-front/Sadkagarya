import { quranDuas } from '../data/duas'
import ShareButton from '../components/ShareButton'
export default function Duas() {
  return (
    <main className="max-w-2xl mx-auto p-4 text-center">
      <h1 className="font-heading text-3xl font-bold text-forest mb-4">أدعية قرآنية</h1>
      {quranDuas.map((dua) => (
        <div key={dua.source} className="bg-warm border border-line rounded-3xl p-6 mb-4">
          <p className="text-2xl leading-loose">{dua.text}</p>
          <p className="text-sm text-muted my-3">{dua.source}</p>
          <button
            onClick={() => navigator.clipboard.writeText(`${dua.text}\n${dua.source}`)}
            className="px-4 py-2 rounded-full bg-forest text-warm"
          >
            نسخ
          </button>
          <ShareButton text={`${dua.text}\n${dua.source}`} />
        </div>
      ))}
    </main>
  )
}