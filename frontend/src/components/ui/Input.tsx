import { forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn('h-12 w-full rounded-2xl border border-white/10 bg-white/10 px-4 text-sm text-white outline-none ring-0 placeholder:text-slate-400 backdrop-blur-xl', className)}
    {...props}
  />
))
Input.displayName = 'Input'
