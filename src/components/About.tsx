import { about, focus } from '../data/profile'
import { spotlight } from '../hooks/useSpotlight'
import { IconBox, Reveal } from './ui'

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <Reveal>
            <h2 className="text-[clamp(32px,5vw,52px)] tracking-tight">About</h2>
            <p className="mt-6 font-display text-[clamp(24px,3vw,34px)] font-medium leading-tight tracking-tight">
              Quality is an engineering problem. I solve it with code, pipelines and evidence.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-4 text-[17px] text-muted">
            {about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {focus.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div onPointerMove={spotlight} className="card spot h-full p-6">
                <IconBox name={f.icon} />
                <h3 className="mb-2 mt-5 text-xl">{f.title}</h3>
                <p className="text-[15px] text-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
