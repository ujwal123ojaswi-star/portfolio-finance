import { Hero } from '@/components/home/Hero'
import { TechTicker } from '@/components/home/TechTicker'
import { AboutSummary } from '@/components/home/AboutSummary'
import { StatRow } from '@/components/home/StatRow'
import { SkillsGrid } from '@/components/home/SkillsGrid'

export function Home() {
  return (
    <>
      <Hero />
      <TechTicker />
      <AboutSummary />
      <StatRow />
      <SkillsGrid />
    </>
  )
}
