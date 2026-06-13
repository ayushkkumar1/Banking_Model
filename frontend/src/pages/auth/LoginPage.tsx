import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/hooks/useAuth'

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password should be at least 6 characters'),
})

type FormValues = z.infer<typeof schema>

export function LoginPage() {
  const { login, isLoading } = useAuth()
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: FormValues) => {
    await login(values)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.35),_transparent_40%),linear-gradient(135deg,_#060816_0%,_#0f172a_45%,_#111827_100%)] px-4">
      <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-panel w-full max-w-md p-8">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Northstar</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-400">Secure access to your premium banking workspace.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm text-slate-300">Email</label>
            <Input placeholder="name@bank.com" {...register('email')} />
            {errors.email && <p className="mt-1 text-sm text-rose-300">{errors.email.message}</p>}
          </div>
          <div>
            <label className="mb-2 block text-sm text-slate-300">Password</label>
            <Input type="password" placeholder="Enter password" {...register('password')} />
            {errors.password && <p className="mt-1 text-sm text-rose-300">{errors.password.message}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>

        <div className="mt-6 text-sm text-slate-400">
          New here? <Link className="text-cyan-300" to="/register">Create account</Link>
        </div>
      </motion.div>
    </div>
  )
}
