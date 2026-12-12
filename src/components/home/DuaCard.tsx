import { HandHeart } from 'lucide-react'
import Card from '../ui/Card'
import ShareButton from '../ShareButton'
import { quranDuas } from '../../data/duas'
import { pickForToday } from '../../lib/daily'

export default function DuaCard() {
  const dua = pickForToday(quranDuas)

  return (
    <Card>
      <div className="flex items-center gap-2 mb-3">
        <HandHeart className="text-sage" size={22} />
        <h3 className="font-heading text-lg font-bold text-forest">دعاء اليوم</h3>
      </div>

      <p className="font-quran text-2xl leading-loose text-center">{dua.text}</p>
      <p className="text-sm text-muted text-center mt-3">{dua.source}</p>

      <div className="flex justify-center mt-3">
        <ShareButton text={`${dua.text}\n(${dua.source})`} />
      </div>
    </Card>
  )
}