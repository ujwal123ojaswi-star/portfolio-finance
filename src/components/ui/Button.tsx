import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

const MotionLink = motion.create(Link)

interface BaseProps {
  variant?: 'primary' | 'ghost'
  className?: string
  children: React.ReactNode
  onClick?: () => void
}

interface InternalButtonProps extends BaseProps {
  to: string
  href?: never
}

interface ExternalButtonProps extends BaseProps {
  href: string
  to?: never
  target?: string
  rel?: string
  title?: string
}

type ButtonProps = InternalButtonProps | ExternalButtonProps

export function Button({
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
    variant === 'primary'
      ? 'bg-accent text-bg shadow-[0_0_28px_-6px_var(--color-accent)] hover:shadow-[0_0_36px_-4px_var(--color-accent)] hover:brightness-110'
      : 'border border-white/15 bg-white/[0.03] text-text hover:border-accent/50 hover:text-accent',
    className,
  )

  if ('to' in props && props.to) {
    const { to, onClick } = props
    return (
      <MotionLink
        to={to}
        onClick={onClick}
        className={classes}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
      >
        {children}
      </MotionLink>
    )
  }

  const { href, target, rel, title, onClick } = props as ExternalButtonProps
  return (
    <motion.a
      href={href}
      target={target}
      rel={rel}
      title={title}
      onClick={onClick}
      className={classes}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.a>
  )
}
