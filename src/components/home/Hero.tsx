import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Tag } from '@/components/ui/Tag'
import { Button } from '@/components/ui/Button'
import { RoleCycle } from '@/components/home/RoleCycle'
import { profile } from '@/data/profile'
import { fadeUp, staggerContainer } from '@/lib/motion'

const HeroScene = lazy(() =>
  import('@/components/home/HeroScene').then((mod) => ({ default: mod.HeroScene })),
)

const nameParts = profile.name.split(' ')
const firstName = nameParts[0]
const lastName = nameParts.slice(1).join(' ')

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-bg">
      <div className="ambient-glow pointer-events-none absolute inset-0 z-0" />
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-28 text-center md:py-40">
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <motion.div variants={fadeUp}>
            <Tag accent>{profile.role}</Tag>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="mt-8 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-text md:text-7xl"
          >
            {firstName} <span className="gradient-text">{lastName}</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg font-light text-text-muted"
          >
            <RoleCycle />
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-2 text-xs uppercase tracking-[0.2em] text-text-muted"
          >
            {profile.location}
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <Button to="/projects">View Projects</Button>
            <Button to="/contact" variant="ghost">
              Get In Touch
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
