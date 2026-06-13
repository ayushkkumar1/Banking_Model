import { motion } from 'framer-motion'
import { HandCoins, Calculator, CalendarRange } from 'lucide-react'

export function LoansPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Borrowing</p>
        <h1 className="text-3xl font-semibold text-white">Loan workspace</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {[
          { title: 'Loan dashboard', body: 'Track active facilities, repayment outlook, and due amounts.', icon: HandCoins },
          { title: 'EMI calculator', body: 'Estimate installments before applying for new financing.', icon: Calculator },
          { title: 'Repayment schedule', body: 'See upcoming due dates and history in one place.', icon: CalendarRange },
        ].map((item, index) => (
          <motion.div key={item.title} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: index * 0.08 }} className="glass-panel p-6">
            <div className="flex items-center gap-3 text-cyan-300">
              <item.icon size={18} />
              <h2 className="font-semibold text-white">{item.title}</h2>
            </div>
            <p className="mt-4 text-sm text-slate-400">{item.body}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
