import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { profile, stats } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './ui'
import Pipeline from './Pipeline'

function Typed({ words }: { words: string[] }) {
  const reduce = useReducedMotion()
  const [text, setText] = useState(words[0])
  useEffect(() => {
    if (reduce) return
    let w = 0, c = words[0].length, deleting = true, t: number
    const step = () => {
      c += deleting ? -1 : 1
      setText(words[w].slice(0, c))
      let wait = deleting ? 30 : 55
      if (!deleting && c === words[w].length) { deleting = true; wait = 2200 }
      else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; wait = 300 }
      t = window.setTimeout(step, wait)
    }
    t = window.setTimeout(step, 2600)
    return () => clearTimeout(t)
  }, [words, reduce])
  return (
    <span className="text-accent">
      {text}
      <span className="ml-0.5 inline-block h-[0.95em] w-[3px] translate-y-[0.12em] animate-blink bg-accent align-baseline" />
    </span>
  )
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!inView || reduce || !ref.current) return
    const el = ref.current
    const c = animate(0, value, { duration: 1.4, ease: 'easeOut', onUpdate: (v) => (el.textContent = Math.round(v) + suffix) })
    return () => c.stop()
  }, [inView, reduce, value, suffix])
  return <span ref={ref}>{value + suffix}</span>
}

const rise = (d: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease: [0.2, 0.7, 0.2, 1] as const },
})

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-[calc(68px+48px)] md:pb-24 md:pt-[calc(68px+88px)]">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 2xl:gap-24">
        <div>
          <motion.div {...rise(0)} className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-ok" />
            </span>
            {profile.role} at {profile.company} · {profile.location}
          </motion.div>

          <motion.h1 {...rise(0.08)} className="text-[clamp(46px,8vw,88px)] leading-[0.95] tracking-[-0.04em]">
            {profile.name}
          </motion.h1>

          <motion.p {...rise(0.16)} className="mb-4 mt-5 min-h-[2.6em] font-display text-[clamp(21px,2.6vw,28px)] font-semibold leading-tight">
            I build <Typed words={profile.roles} />
            <br />
            that let teams ship with confidence.
          </motion.p>

          <motion.p {...rise(0.24)} className="max-w-[56ch] text-[17px] text-muted">
            {profile.summary}
          </motion.p>

          <motion.div {...rise(0.32)} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary group">
              See my work <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={profile.github} target="_blank" rel="noopener" className="btn">
              <GitHubIcon className="size-4" /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener" className="btn">
              <LinkedInIcon className="size-4" /> LinkedIn
            </a>
          </motion.div>

          <motion.dl {...rise(0.4)} className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="card p-4 hover:-translate-y-0.5 transition-transform">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-[clamp(26px,3vw,32px)] font-semibold leading-none tracking-tight">
                  {'value' in s ? <Counter value={s.value} suffix={s.suffix} /> : s.text}
                </dd>
                <dd className="mt-1.5 text-[13px] leading-snug text-muted">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div {...rise(0.2)}>
          <Pipeline />
        </motion.div>
      </div>
    </section>
  )
}
