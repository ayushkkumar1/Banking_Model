import { forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const variants = {
  default: 'bg-gradient-to-r from-primary to-secondary text-white shadow-glow',
  outline: 'border border-white/20 bg-white/10 text-white hover:bg-white/20',
  ghost: 'bg-transparent text-slate-300 hover:bg-white/10',
}

const sizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-4',
  lg: 'h-12 px-6 text-lg',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => (
    <button
      ref={ref}
      className={cn('inline-flex items-center justify-center rounded-2xl font-medium transition-all duration-200 disabled:opacity-50', variants[variant], sizes[size], className)}
      {...props}
    />
  ),
)
Button.displayName = 'Button'
