import { LayoutDashboard, Landmark, ArrowLeftRight, CreditCard, HandCoins, UserCircle, ShieldCheck, LogOut } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '@/hooks/useAuth'

const links = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/accounts', label: 'Accounts', icon: Landmark },
  { to: '/transactions', label: 'Transfers', icon: ArrowLeftRight },
  { to: '/cards', label: 'Cards', icon: CreditCard },
  { to: '/loans', label: 'Loans', icon: HandCoins },
  { to: '/profile', label: 'Profile', icon: UserCircle },
  { to: '/security', label: 'Security', icon: ShieldCheck },
]

export function Sidebar() {
  const { logout } = useAuth()

  return (
    <motion.aside initial={{ x: -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="glass-panel flex h-screen w-72 flex-col p-6">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Northstar</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Digital Banking</h2>
      </div>

      <nav className="flex-1 space-y-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-white/15 text-white' : 'text-slate-400 hover:bg-white/10 hover:text-white'}`}>
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <button onClick={() => logout()} className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-300 transition hover:bg-white/10">
        <LogOut size={18} />
        Sign out
      </button>
    </motion.aside>
  )
}
