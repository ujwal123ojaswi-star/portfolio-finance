import { skillGroups } from '@/data/skills'

const allSkills = skillGroups.flatMap((group) => group.skills)
const loopSkills = [...allSkills, ...allSkills]

export function TechTicker() {
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-bg-alt/70 py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg-alt to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg-alt to-transparent md:w-32" />
      <div className="ticker-track flex w-max items-center gap-10">
        {loopSkills.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="flex items-center gap-10 whitespace-nowrap text-xs font-medium uppercase tracking-[0.2em] text-text-muted"
          >
            {skill}
            <span className="h-1 w-1 rounded-full bg-accent/60" />
          </span>
        ))}
      </div>
    </div>
  )
}
