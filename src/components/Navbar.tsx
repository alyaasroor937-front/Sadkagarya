import { NavLink } from 'react-router'
import { Home, BookOpen, CircleDot, HandHeart, Heart, Trophy } from 'lucide-react'


const links = [
  { to: '/', label: 'الرئيسية', Icon: Home },
  { to: '/quran', label: 'القرآن', Icon: BookOpen },
  { to: '/tasbeeh', label: 'السبحة', Icon: CircleDot },
  { to: '/dua', label: 'الأدعية', Icon: HandHeart },
  { to: '/achievements', label: 'إنجازاتي', Icon: Trophy },
  { to: '/about', label: 'عن نشوى', Icon: Heart },
]

export default function Navbar() {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-10 flex justify-around bg-warm border-t border-line p-2 sm:static sm:justify-center sm:gap-4 sm:border-b">
      {links.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 px-3 py-2 rounded-2xl text-xs sm:text-base ${
              isActive ? 'bg-forest text-warm' : 'text-ink'
            }`
          }
        >
          <Icon size={20} />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}