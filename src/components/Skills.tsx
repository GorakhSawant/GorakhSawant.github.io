import { useState } from 'react'
import { motion } from 'motion/react'
import { skills } from '../data/profile'
import { spotlight } from '../hooks/useSpotlight'
import { IconBox, Reveal, SectionHeading } from './ui'

const groups = ['All', ...new Set(skills.map((s) => s.group))]

export default function Skills() {
  const [group, setGroup] = useState('All')
  return (
    <section id="skills" className="bg-surface-2/50 py-20 md:py-28">
      <div className="wrap">
        <SectionHeading title="Skills" intro="The tools I use every day to design, run and scale test automation." />
        <Reveal className="mb-6 flex flex-wrap gap-2">
          <div role="group" aria-label="Filter skills" className="flex flex-wrap gap-2">
            {groups.map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={group === g}
                onClick={() => setGroup(g)}
                className={`relative min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors ${
                  group === g ? 'border-ink text-bg' : 'border-line bg-surface text-muted hover:text-ink'
                }`}
              >
                {group === g && (
                  <motion.span layoutId="skill-pill" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                )}
                <span className="relative">{g}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => {
            const dim = group !== 'All' && s.group !== group
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.06} className="h-full">
                <motion.div
                  onPointerMove={spotlight}
                  animate={{ opacity: dim ? 0.3 : 1, scale: dim ? 0.97 : 1 }}
                  transition={{ duration: 0.3 }}
                  data-group={s.group}
                  className="card spot h-full p-6"
                >
                  <h3 className="mb-4 flex items-center gap-3 text-lg">
                    <IconBox name={s.icon} size="sm" />
                    {s.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map((t) => <span key={t} className="chip">{t}</span>)}
                  </div>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
