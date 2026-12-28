import { Award, GraduationCap } from 'lucide-react'
import { certification, education } from '../data/profile'
import { spotlight } from '../hooks/useSpotlight'
import { Reveal, SectionHeading } from './ui'

export default function Credentials() {
  return (
    <section id="credentials" className="py-20 md:py-28">
      <div className="wrap">
        <SectionHeading title="Certification and education" />
        <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="h-full">
            <div className="relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0e] p-7 text-white sm:p-9">
              <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-[#8ab4ff]/10 blur-3xl" />
              <div className="relative flex items-center gap-3 text-sm font-medium text-zinc-400">
                <Award className="size-5 text-white" strokeWidth={1.8} /> Certification
              </div>
              <div className="relative flex flex-wrap items-center gap-6">
                <div className="grid size-24 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/5 font-display text-2xl font-bold">AWS</div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[clamp(20px,2.2vw,26px)] leading-tight">{certification.name}</h3>
                  <p className="mt-2 text-[15px] text-zinc-400">
                    {certification.issuer} · Issued {certification.issued} · Valid until {certification.expires}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={0.08 + i * 0.08}>
                <div onPointerMove={spotlight} className="card spot flex gap-4 p-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2">
                    <GraduationCap className="size-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className="text-sm text-muted">{e.period}</div>
                    <h3 className="mb-1 mt-1 text-xl">{e.degree}</h3>
                    <p className="text-[15px] text-muted">
                      {e.school} · <b className="font-semibold text-ink">{e.grade}</b>
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
