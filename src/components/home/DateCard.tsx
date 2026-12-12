import { CalendarDays } from 'lucide-react'
import Card from '../ui/Card'
import { getHijriDate, getGregorianDate, getWeekday } from '../../lib/hijri'

export default function DateCard() {
  return (
    <Card className="flex items-center gap-4">
      <CalendarDays className="text-sage shrink-0" size={32} />
      <div>
        <p className="text-sm text-muted">{getWeekday()}</p>
        <p className="font-heading text-xl font-bold text-forest">{getHijriDate()}</p>
        <p className="text-sm text-muted">{getGregorianDate()}</p>
      </div>
    </Card>
  )
}