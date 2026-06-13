import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { PlusCircle } from 'lucide-react'
import { accountService } from '@/services/account.service'
import { Button } from '@/components/ui/Button'

export function AccountsPage() {
  const queryClient = useQueryClient()
  const { data: accounts = [], isLoading } = useQuery({
    queryKey: ['accounts'],
    queryFn: accountService.listAccounts,
  })

  const createAccountMutation = useMutation({
    mutationFn: accountService.createAccount,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['accounts'] }),
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Banking</p>
          <h1 className="text-3xl font-semibold text-white">Accounts</h1>
        </div>
        <Button onClick={() => createAccountMutation.mutate()}>
          <PlusCircle className="mr-2" size={16} /> Create account
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {isLoading ? (
          <div className="glass-panel p-6 text-slate-400">Loading accounts...</div>
        ) : accounts.length === 0 ? (
          <div className="glass-panel p-6 text-slate-400">No accounts found. Create one to begin.</div>
        ) : (
          accounts.map((account) => (
            <motion.div key={account._id} whileHover={{ y: -4 }} className="glass-panel p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{account.currency}</p>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-300">{account.status}</span>
              </div>
              <h2 className="mt-6 text-xl font-semibold text-white">Primary account</h2>
              <p className="mt-2 text-sm text-slate-400">ID: {account._id}</p>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}
