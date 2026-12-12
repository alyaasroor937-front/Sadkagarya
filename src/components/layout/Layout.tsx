import { Outlet } from 'react-router'
import Navbar from '../Navbar'
import Sidebar from './Sidebar'

export default function Layout() {
  return (
    <div className="lg:flex">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <div className="lg:hidden">
          <Navbar />
        </div>
        <Outlet />
      </div>
    </div>
  )
}