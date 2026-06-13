import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.25),_transparent_30%),linear-gradient(135deg,_#060816_0%,_#0f172a_45%,_#111827_100%)] text-slate-100">
      <Sidebar />
      <main className="flex-1 p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  )
}
