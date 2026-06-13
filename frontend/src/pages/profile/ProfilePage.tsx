import { motion } from 'framer-motion'
import { UserCircle, BadgeCheck, BellRing } from 'lucide-react'

export function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Profile</p>
        <h1 className="text-3xl font-semibold text-white">Personal center</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div className="glass-panel p-6" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-white/10 p-4">
              <UserCircle size={28} className="text-cyan-300" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Ava Patel</h2>
              <p className="text-sm text-slate-400">Premium client • Verified</p>
            </div>
          </div>

          <div className="mt-6 space-y-4 text-sm text-slate-400">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">Email: ava@northstar.bank</div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">Phone: +91 98765 43210</div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">KYC status: Approved</div>
          </div>
        </motion.div>

        <motion.div className="glass-panel p-6" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <div className="flex items-center gap-3 text-cyan-300">
            <BellRing size={18} />
            <h2 className="font-semibold text-white">Security & alerts</h2>
          </div>
          <div className="mt-6 space-y-4 text-sm text-slate-400">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">Biometric login enabled</div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">Instant transaction alerts</div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">Fraud monitoring active</div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
