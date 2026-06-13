import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { accountService } from '@/services/account.service'
import { transactionService } from '@/services/transaction.service'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

const schema = z.object({
  fromAccount: z.string().min(1, 'Select a source account'),
  toAccount: z.string().min(1, 'Select a destination account'),
  amount: z.coerce.number().positive('Amount must be positive'),
  idempotencyKey: z.string().min(1, 'Idempotency key is required'),
})

type FormValues = z.infer<typeof schema>

export function TransactionsPage() {
  const { data: accounts = [] } = useQuery({ queryKey: ['accounts'], queryFn: accountService.listAccounts })
  const { register, handleSubmit, reset } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: FormValues) => {
    await transactionService.createTransaction(values)
    reset()
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Payments</p>
        <h1 className="text-3xl font-semibold text-white">Transfer funds</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div className="glass-panel p-6" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <h2 className="text-xl font-semibold text-white">Transfer details</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm text-slate-300">From account</label>
              <select className="h-12 w-full rounded-2xl border border-white/10 bg-white/10 px-4 text-sm text-white" {...register('fromAccount')}>
                <option value="">Choose an account</option>
                {accounts.map((account) => <option key={account._id} value={account._id}>{account._id}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300">To account</label>
              <select className="h-12 w-full rounded-2xl border border-white/10 bg-white/10 px-4 text-sm text-white" {...register('toAccount')}>
                <option value="">Choose an account</option>
                {accounts.map((account) => <option key={account._id} value={account._id}>{account._id}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300">Amount</label>
              <Input type="number" placeholder="Enter amount" {...register('amount')} />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300">Idempotency key</label>
              <Input placeholder="unique-key" {...register('idempotencyKey')} />
            </div>
            <Button type="submit" className="w-full">Send transfer</Button>
          </form>
        </motion.div>

        <motion.div className="glass-panel p-6" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <h2 className="text-xl font-semibold text-white">Why this feels safe</h2>
          <div className="mt-6 space-y-4 text-sm text-slate-400">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">Real transfer flow with backend validation, account checks, and idempotency protection.</div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">Ledger-backed balance updates to ensure every movement is auditable and consistent.</div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">Responsive experience designed for both mobile and desktop finance workflows.</div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
