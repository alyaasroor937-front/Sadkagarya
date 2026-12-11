import { Link } from 'react-router'
import { Sun, Moon, CircleDot, BedDouble } from 'lucide-react'

const shortcuts = [
 
  { to: '/adhkar/morning', label: 'أذكار الصباح', Icon: Sun },
  { to: '/adhkar/evening', label: 'أذكار المساء', Icon: Moon },
  { to: '/adhkar/sleep', label: 'أذكار النوم', Icon: BedDouble },
  { to: '/tasbeeh', label: 'السبحة', Icon: CircleDot },
]


export default function Shortcuts() {
  return (
    <section className="max-w-2xl mx-auto m-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
      {shortcuts.map(({ to, label, Icon }) => (
        <Link
          key={to}
          to={to}
        className="text-center flex flex-col items-center gap-2 p-4 bg-warm border border-line rounded-2xl hover:border-sage transition"
        >
          <Icon className="text-sage" size={28} />
          <span className="text-sm font-medium">{label}</span>
        </Link>
      ))}
    </section>
  )
}