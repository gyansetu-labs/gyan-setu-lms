import { cn } from '@/shared/lib/ui'

type LogoProps = {
  alt?: string
  className?: string
  width?: number
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export function Logo({
  alt = 'Gyan Setu',
  className,
  width = 40,
  loading = 'eager',
  priority = 'auto',
}: LogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      src="/logo.svg"
      width={width}
      height={Math.round(width * 0.9)}
      loading={loading}
      fetchPriority={priority}
      className={cn('gyan-setu-logo dark:brightness-0 dark:invert', className)}
    />
  )
}

export function AdminLogo() {
  return <Logo width={80} />
}

export function AdminIcon() {
  return <Logo width={18} />
}
