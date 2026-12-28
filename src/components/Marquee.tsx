import { marquee } from '../data/profile'

export default function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div
      aria-hidden="true"
      className="group overflow-hidden border-y border-line bg-surface-2/60 py-5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div className="flex w-max animate-marquee gap-12 group-hover:[animation-play-state:paused]">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap font-display text-xl font-semibold text-muted">
            {t}
            <span className="size-1.5 rounded-full bg-line" />
          </span>
        ))}
      </div>
    </div>
  )
}
