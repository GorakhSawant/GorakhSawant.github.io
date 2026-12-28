import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { pipeline } from '../data/profile'

/** Decorative console that walks through test stages on a loop. */
export default function Pipeline() {
  const reduce = useReducedMotion()
  const n = pipeline.length
  const [step, setStep] = useState(reduce ? n : 0)

  useEffect(() => {
    if (reduce) { setStep(n); return }
    const id = window.setInterval(() => setStep((s) => (s > n + 1 ? 0 : s + 1)), 1200)
    return () => clearInterval(id)
  }, [reduce, n])

  const done = step >= n
  const pct = (Math.min(step, n) / n) * 100

  return (
    <div
      role="img"
      aria-label="Illustration of a release pipeline running test stages"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0e] p-5 text-zinc-100 shadow-2xl shadow-black/30 sm:p-6"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[#8ab4ff]/10 blur-3xl" />
      <div className="relative mb-4 flex flex-wrap items-center gap-2.5 text-sm text-zinc-400">
        <span className="mr-1 flex gap-1.5">
          <i className="size-2.5 rounded-full bg-zinc-700" /><i className="size-2.5 rounded-full bg-zinc-700" /><i className="size-2.5 rounded-full bg-zinc-700" />
        </span>
        <b className="font-semibold text-white">release-candidate</b>
        <span className="font-mono text-xs">main</span>
        <span className="ml-auto flex items-center gap-2 font-medium text-white">
          <span className={`size-2 rounded-full ${done ? 'bg-[#4ade80]' : 'animate-pulse bg-[#8ab4ff]'}`} />
          {done ? 'All gates passed' : `Stage ${step + 1} of ${n}`}
        </span>
      </div>

      <ol className="relative">
        {pipeline.map((p, i) => {
          const state = i < step ? 'ok' : i === step ? 'run' : 'wait'
          return (
            <li
              key={p.name}
              className={`grid grid-cols-[24px_minmax(0,1fr)_auto] items-center gap-3 border-t border-white/[0.06] py-3 transition-opacity duration-300 ${state === 'wait' ? 'opacity-50' : ''}`}
            >
              <span className="grid size-[22px] place-items-center">
                {state === 'ok' ? (
                  <motion.svg initial={{ scale: 0.6 }} animate={{ scale: 1 }} viewBox="0 0 22 22" className="size-[22px]">
                    <circle cx="11" cy="11" r="11" fill="#4ade80" />
                    <path d="M6.5 11.5l3 3 6-6.5" fill="none" stroke="#0c0c0e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </motion.svg>
                ) : state === 'run' ? (
                  <span className="size-[22px] animate-spin rounded-full border-2 border-[#8ab4ff] border-t-transparent" />
                ) : (
                  <span className="size-[22px] rounded-full border-2 border-zinc-700" />
                )}
              </span>
              <span>
                <strong className="block text-[15px] font-semibold">{p.name}</strong>
                <small className="block truncate text-[13px] text-zinc-500">{p.detail}</small>
              </span>
              <em className={`text-[13px] not-italic ${state === 'ok' ? 'text-[#4ade80]' : state === 'run' ? 'text-[#8ab4ff]' : 'text-zinc-500'}`}>
                {state === 'ok' ? 'passed' : state === 'run' ? 'running' : 'queued'}
              </em>
            </li>
          )
        })}
      </ol>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
        <div className="h-full rounded-full bg-zinc-100 transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
      <p className="relative mt-3 text-[13px] text-zinc-500">The kind of pipeline I design: every stage is a gate.</p>
    </div>
  )
}
