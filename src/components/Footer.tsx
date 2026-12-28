import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0c0c0e] text-sm text-zinc-500">
      <div className="wrap flex flex-wrap justify-between gap-3 py-7">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="flex flex-wrap gap-x-4 gap-y-1">
          <a className="hover:text-white" href={profile.github} target="_blank" rel="noopener">GitHub</a>
          <a className="hover:text-white" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <span>{profile.location}</span>
        </span>
      </div>
    </footer>
  )
}
