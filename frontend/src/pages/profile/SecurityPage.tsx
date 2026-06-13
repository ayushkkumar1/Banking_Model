import { motion } from 'framer-motion'
import { ShieldCheck, KeyRound, Fingerprint } from 'lucide-react'

export function SecurityPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Security</p>
        <h1 className="text-3xl font-semibold text-white">Protect your account</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {[
          { title: 'Password reset', body: 'Secure recovery flow for account access.', icon: KeyRound },
          { title: 'MFA', body: 'Add layered verification to your login.', icon: ShieldCheck },
          { title: 'Device trust', body: 'Review trusted sessions and active devices.', icon: Fingerprint },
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
