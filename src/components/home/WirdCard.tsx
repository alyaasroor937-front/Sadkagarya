import { useState } from 'react'
import { Flame, Minus, Plus, Target } from 'lucide-react'
import Card from '../ui/Card'
import { changeToday, getStreak, getToday, getWird, setGoal } from '../../lib/wird'

export default function WirdCard() {
  const [wird, setWird] = useState(getWird)

  const today = getToday(wird)
  const streak = getStreak(wird)
  const percent = Math.min(100, Math.round((today / wird.goal) * 100))
  const done = today >= wird.goal

  function change(delta: number) {
    changeToday(delta)
    setWird(getWird())
  }

  function changeGoal(newGoal: number) {
    setGoal(newGoal)
    setWird(getWird())
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Target className="text-sage" size={22} />
          <h3 className="font-heading text-lg font-bold text-forest">وردي اليومي</h3>
        </div>
        <div className="flex items-center gap-1 text-sm text-muted">
          <Flame size={18} className="text-gold" />
          {streak.toLocaleString('ar-EG')} يوم متتالي
        </div>
      </div>

      <div className="h-2 bg-line rounded-full mb-4">
        <div
          className="h-2 bg-gold rounded-full transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="flex items-center justify-center gap-6 mb-3">
        <button
          onClick={() => change(-1)}
          aria-label="نقص صفحة"
          className="w-10 h-10 rounded-full border border-line bg-ivory flex items-center justify-center"
        >
          <Minus size={18} />
        </button>
        <p className="text-center">
          <span className="font-heading text-3xl font-bold text-forest">
            {today.toLocaleString('ar-EG')}
          </span>
          <span className="text-muted"> / {wird.goal.toLocaleString('ar-EG')} صفحة</span>
        </p>
        <button
          onClick={() => change(1)}
          aria-label="زود صفحة"
          className="w-10 h-10 rounded-full bg-forest text-warm flex items-center justify-center"
        >
          <Plus size={18} />
        </button>
      </div>

      {done && (
        <p className="text-center text-forest mb-3">ما شاء الله، أتممت وردك اليوم 🤍</p>
      )}

      <div className="flex items-center justify-center gap-3 text-sm text-muted border-t border-line pt-3">
        <span>الهدف اليومي</span>
        <button
          onClick={() => changeGoal(wird.goal - 1)}
          aria-label="قلل الهدف"
          className="w-7 h-7 rounded-full border border-line flex items-center justify-center"
        >
          <Minus size={14} />
        </button>
        <span className="font-bold text-ink">{wird.goal.toLocaleString('ar-EG')}</span>
        <button
          onClick={() => changeGoal(wird.goal + 1)}
          aria-label="زود الهدف"
          className="w-7 h-7 rounded-full border border-line flex items-center justify-center"
        >
          <Plus size={14} />
        </button>
        <span>صفحة</span>
      </div>
    </Card>
  )
}