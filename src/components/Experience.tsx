import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { experience } from '../data/profile'
import { spotlight } from '../hooks/useSpotlight'
import { Reveal, SectionHeading } from './ui'

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" className="bg-surface-2/50 py-20 md:py-28">
      <div className="wrap">
        <SectionHeading title="Experience" intro="Four years across healthcare, fintech, cybersecurity and enterprise IT." />
        <div ref={ref} className="relative pl-8 md:pl-12">
          {/* timeline rail, filled as you scroll */}
          <div className="absolute bottom-2 left-[7px] top-2 w-0.5 rounded bg-line" />
          <motion.div style={{ scaleY: fill }} className="absolute bottom-2 left-[7px] top-2 w-0.5 origin-top rounded bg-ink" />

          <div className="grid gap-5">
            {experience.map((job) => (
              <Reveal key={job.company}>
                <article onPointerMove={spotlight} className="card spot grid gap-4 p-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10 md:p-8">
                  <span className="absolute -left-8 top-9 grid size-4 place-items-center rounded-full border-2 border-ink bg-bg md:-left-12">
                    {job.current && <span className="size-1.5 rounded-full bg-ink" />}
                  </span>
                  <div>
                    <div className="font-semibold tabular-nums">{job.period}</div>
                    <div className="mt-1 text-[15px] text-muted">{job.domain}</div>
                    {job.current && (
                      <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-2.5 py-0.5 text-[13px] font-semibold">
                        <span className="size-1.5 rounded-full bg-ok" /> Current role
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-[clamp(22px,2.4vw,28px)]">{job.title}</h3>
                    <div className="mb-4 mt-1 font-semibold text-accent">{job.company}</div>
                    <ul className="grid list-disc gap-2 pl-5 text-muted marker:text-line">
                      {job.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {job.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
