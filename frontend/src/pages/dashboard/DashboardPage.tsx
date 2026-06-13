import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { ArrowRightLeft, Landmark, Wallet2, TrendingUp, Sparkles } from 'lucide-react'
import { accountService } from '@/services/account.service'
import { Button } from '@/components/ui/Button'

export function DashboardPage() {
  const { data: accounts = [], isLoading } = useQuery({
    queryKey: ['accounts'],
    queryFn: accountService.listAccounts,
  })

  const firstAccount = accounts[0]

  const balanceQuery = useQuery({
    queryKey: ['balance', firstAccount?._id],
    queryFn: () => accountService.getBalance(firstAccount!._id),
    enabled: Boolean(firstAccount),
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Financial command center</p>
          <h1 className="text-3xl font-semibold text-white">Good evening, {localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!).name : 'Investor'}</h1>
        </div>
        <Button variant="outline">+ New transfer</Button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-panel overflow-hidden p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Total balance</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">₹{balanceQuery.data?.balance ?? 0}</h2>
            </div>
            <div className="rounded-2xl bg-white/10 p-3">
              <Wallet2 className="text-cyan-300" />
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-4">
              <p className="text-sm text-slate-400">Available balance</p>
              <p className="mt-2 text-xl font-semibold">₹{balanceQuery.data?.balance ?? 0}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-4">
              <p className="text-sm text-slate-400">Monthly flow</p>
              <p className="mt-2 text-xl font-semibold">+₹84.2k</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-panel p-6">
          <div className="flex items-center gap-3 text-cyan-300">
            <Sparkles size={18} />
            <p className="font-medium">Smart insights</p>
          </div>
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
              <p className="text-sm text-slate-400">Spend trend</p>
              <p className="mt-2 text-2xl font-semibold text-white">-12%</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
              <p className="text-sm text-slate-400">Savings rate</p>
              <p className="mt-2 text-2xl font-semibold text-white">32%</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div className="glass-panel p-6" whileHover={{ y: -4 }}>
          <div className="flex items-center gap-3">
            <Landmark className="text-primary" />
            <h3 className="font-semibold text-white">Accounts</h3>
          </div>
          <p className="mt-3 text-sm text-slate-400">{isLoading ? 'Loading...' : `${accounts.length} active account(s)`}</p>
        </motion.div>
        <motion.div className="glass-panel p-6" whileHover={{ y: -4 }}>
          <div className="flex items-center gap-3">
            <ArrowRightLeft className="text-accent" />
            <h3 className="font-semibold text-white">Transfers</h3>
          </div>
          <p className="mt-3 text-sm text-slate-400">Move funds instantly with idempotent safety checks.</p>
        </motion.div>
        <motion.div className="glass-panel p-6" whileHover={{ y: -4 }}>
          <div className="flex items-center gap-3">
            <TrendingUp className="text-success" />
            <h3 className="font-semibold text-white">Growth</h3>
          </div>
          <p className="mt-3 text-sm text-slate-400">Your balance is compounding with every scheduled transfer.</p>
        </motion.div>
      </div>
    </div>
  )
}
