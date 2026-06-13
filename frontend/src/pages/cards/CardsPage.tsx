import { motion } from 'framer-motion'
import { CreditCard, ShieldCheck, Sparkles } from 'lucide-react'

export function CardsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Cards</p>
        <h1 className="text-3xl font-semibold text-white">Card controls</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div className="glass-panel overflow-hidden p-6" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <div className="rounded-[28px] bg-gradient-to-br from-primary via-secondary to-accent p-6 text-white shadow-glow">
            <div className="flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.3em] text-white/70">Platinum debit</p>
              <CreditCard />
            </div>
            <div className="mt-12">
              <p className="text-3xl font-semibold tracking-[0.2em]">•••• 4821</p>
              <div className="mt-6 flex items-center justify-between text-sm text-white/80">
                <span>Ava Patel</span>
                <span>09/28</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div className="glass-panel p-6" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <div className="flex items-center gap-3 text-cyan-300">
            <ShieldCheck size={18} />
            <h2 className="font-semibold text-white">Card management</h2>
          </div>
          <div className="mt-6 space-y-4 text-sm text-slate-400">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">Freeze or unfreeze instantly for better security.</div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">Set spending limits and receive smart alerts.</div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">Track transactions in real time from the dashboard.</div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
