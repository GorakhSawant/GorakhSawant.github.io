import type { ReactNode, SVGProps } from 'react'
import { motion } from 'motion/react'
import { Brain, Cloud, Code2, Database, FlaskConical, GitBranch, Plug, type LucideIcon } from 'lucide-react'

/** Fades and lifts its children into view the first time they scroll on screen. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 md:mb-14">
      <h2 className="text-[clamp(32px,5vw,52px)] tracking-tight">{title}</h2>
      {intro && <p className="max-w-[46ch] text-[17px] text-muted">{intro}</p>}
    </Reveal>
  )
}

export const icons: Record<string, LucideIcon> = {
  code: Code2,
  brain: Brain,
  cloud: Cloud,
  flask: FlaskConical,
  branch: GitBranch,
  db: Database,
  plug: Plug,
}

export function IconBox({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' }) {
  const Icon = icons[name]
  const box = size === 'sm' ? 'size-9 rounded-lg' : 'size-11 rounded-xl'
  return (
    <span className={`grid shrink-0 place-items-center border border-line bg-surface-2 text-ink ${box}`}>
      <Icon className={size === 'sm' ? 'size-[18px]' : 'size-5'} strokeWidth={1.8} />
    </span>
  )
}

// Lucide 1.x dropped brand logos, so these two are drawn here.
export const GitHubIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
)

export const LinkedInIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
)
