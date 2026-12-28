import type { PointerEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/profile'
import { spotlight } from '../hooks/useSpotlight'
import { Reveal, SectionHeading } from './ui'

const canTilt = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

function tilt(e: PointerEvent<HTMLElement>) {
  spotlight(e)
  if (!canTilt()) return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  el.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`
}
const untilt = (e: PointerEvent<HTMLElement>) => (e.currentTarget.style.transform = '')

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="wrap">
        <SectionHeading title="Projects" intro="Open-source frameworks I’ve built. The code is on GitHub." />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="h-full">
              <article
                onPointerMove={tilt}
                onPointerLeave={untilt}
                className="card spot flex h-full flex-col transition-[transform,border-color] duration-200 ease-out"
              >
                <div className="border-b border-line bg-[#0c0c0e] px-5 py-4 font-mono text-[12.5px] leading-[1.8] text-zinc-300">
                  <div><span className="text-zinc-500">$</span> {p.command}</div>
                  {p.output.map((o) => (
                    <div key={o} className="flex justify-between gap-4">
                      <span className="truncate text-zinc-400">{o}</span>
                      <span className="text-[#4ade80]">pass</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-2.5 text-[13px] font-semibold text-accent">{p.kind}</div>
                  <h3 className="mb-2.5 text-2xl">{p.title}</h3>
                  <p className="text-[15px] text-muted">{p.description}</p>
                  <ul className="mt-4 grid list-disc gap-1.5 pl-5 text-[15px] marker:text-line">
                    {p.points.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {p.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                  </div>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener"
                    className="group mt-4 inline-flex min-h-11 items-center gap-1.5 self-start font-semibold hover:text-accent"
                  >
                    View on GitHub
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
