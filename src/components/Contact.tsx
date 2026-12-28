import { useState, type ReactNode } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon, Reveal } from './ui'

function Row({ icon, label, value, trail }: { icon: ReactNode; label: string; value: string; trail: ReactNode }) {
  return (
    <>
      <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/5">{icon}</span>
      <span className="min-w-0">
        <b className="block font-semibold">{label}</b>
        <small className="block break-all text-sm text-zinc-400">{value}</small>
      </span>
      <span className="text-zinc-500 transition-colors group-hover:text-white">{trail}</span>
    </>
  )
}

const row =
  'group grid min-h-[72px] w-full grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-left text-white transition hover:translate-x-1 hover:border-white/30 hover:bg-white/[0.06]'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-[#0c0c0e] py-20 text-white md:py-28">
      <div className="pointer-events-none absolute -right-40 -top-60 size-[600px] rounded-full bg-[#8ab4ff]/10 blur-3xl" />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <h2 className="text-[clamp(38px,6vw,68px)] tracking-[-0.035em]">Let’s build reliable software together.</h2>
          <p className="mt-5 max-w-[46ch] text-[17px] text-zinc-400">
            Open to conversations about SDET, quality engineering and AI evaluation roles, or just a chat about test architecture.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="grid gap-3">
          <button type="button" onClick={copy} className={row} aria-label={`Copy email address ${profile.email}`}>
            <Row
              icon={<Mail className="size-5" strokeWidth={1.8} />}
              label="Email"
              value={copied ? 'Copied to clipboard' : profile.email}
              trail={copied ? <Check className="size-5 text-[#4ade80]" /> : <Copy className="size-[18px]" />}
            />
          </button>
          <a href={profile.linkedin} target="_blank" rel="noopener" className={row}>
            <Row icon={<LinkedInIcon className="size-5" />} label="LinkedIn" value="linkedin.com/in/gorakhsawant" trail={<ArrowUpRight className="size-5" />} />
          </a>
          <a href={profile.github} target="_blank" rel="noopener" className={row}>
            <Row icon={<GitHubIcon className="size-5" />} label="GitHub" value="github.com/GorakhSawant" trail={<ArrowUpRight className="size-5" />} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
