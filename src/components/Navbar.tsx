import { NavLink } from 'react-router'


const links = [
  { to: '/', label: 'الرئيسية' },
  { to: '/quran', label: 'القرآن' },
  { to: '/dua', label: 'الأدعية' },
  { to: '/about', label: 'عن نشوى' },
]

export default function Navbar() {
  return (
    <nav className="flex justify-center gap-4 p-4 bg-warm border-b border-line">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `px-4 py-2 rounded-full ${isActive ? 'bg-forest text-warm' : 'text-ink'}`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}