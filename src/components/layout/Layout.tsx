import { Outlet } from 'react-router'
import Navbar from '../Navbar'
import Sidebar from './Sidebar'
import MobileMenu from './MobileMenu'
export default function Layout() {
  return (
    <div className="lg:flex">
      <Sidebar />
      <div className="flex-1 min-w-0">
       <MobileMenu />
<div className="sm:hidden">
  <Navbar />
</div>
        <Outlet />
      </div>
    </div>
  )
}