import { useState } from 'react'
import { NavLink } from 'react-router'
import { Menu, X } from 'lucide-react'
import { navGroups } from '../../data/navigation'

export default function MobileMenu() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="lg:hidden sticky top-0 z-20 flex items-center gap-3 bg-warm border-b border-line px-4 py-3">
        <button onClick={() => setOpen(true)} aria-label="فتح القائمة">
          <Menu size={24} className="text-forest" />
        </button>
        <p className="font-heading font-bold text-forest">صدقة جارية</p>
      </header>

      {open && (
        <div className="lg:hidden fixed inset-0 z-30">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />
          <nav className="absolute top-0 right-0 h-full w-72 max-w-[85%] bg-warm p-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <p className="font-heading text-lg font-bold text-forest">القائمة</p>
              <button onClick={() => setOpen(false)} aria-label="إغلاق القائمة">
                <X size={22} />
              </button>
            </div>

            {navGroups.map((group) => (
              <div key={group.title} className="mb-4">
                <p className="text-xs text-muted mb-1 px-2">{group.title}</p>
                {group.items.map(({ to, label, Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2 rounded-xl text-sm ${
                        isActive ? 'bg-forest text-warm' : 'text-ink'
                      }`
                    }
                  >
                    <Icon size={18} />
                    {label}
                  </NavLink>
                ))}
              </div>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}