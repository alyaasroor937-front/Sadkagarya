import { Link } from 'react-router'
import { BookMarked } from 'lucide-react'
import Card from '../ui/Card'

type LastSurah = { id: string; name: string }

function readLastSurah(): LastSurah | null {
  try {
    const raw = localStorage.getItem('lastSurah')
    if (!raw) return null
    const data = JSON.parse(raw)
    if (data?.id && data?.name) return { id: String(data.id), name: data.name }
  } catch {
    // لو البيانات بايظة نتجاهلها
  }
  return null
}

export default function ContinueCard() {
  const last = readLastSurah()
  if (!last) return null

  return (
    <Link to={`/quran/${last.id}`} className="block">
      <Card className="flex items-center gap-4 hover:border-sage transition">
        <BookMarked className="text-sage shrink-0" size={32} />
        <div>
          <p className="text-sm text-muted">تابعي القراءة</p>
          <p className="font-heading text-xl font-bold text-forest">{last.name}</p>
        </div>
      </Card>
    </Link>
  )
}