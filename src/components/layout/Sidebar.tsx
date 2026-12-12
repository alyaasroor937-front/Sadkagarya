import { NavLink } from 'react-router'
import { navGroups } from '../../data/navigation'

export default function Sidebar() {
  return (
    <aside className="hidden lg:block w-64 shrink-0 bg-warm border-l border-line p-4 h-screen sticky top-0 overflow-y-auto">
      <p className="font-heading text-xl font-bold text-forest mb-1">صدقة جارية</p>
      <p className="text-sm text-muted mb-4">على روح نشوى فوزان محمدين</p>

      {navGroups.map((group) => (
        <div key={group.title} className="mb-4">
          <p className="text-xs text-muted mb-1 px-2">{group.title}</p>
          {group.items.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-xl text-sm ${
                  isActive ? 'bg-forest text-warm' : 'text-ink hover:bg-ivory'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </div>
      ))}
    </aside>
  )
}