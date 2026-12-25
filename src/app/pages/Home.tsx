import { AnimatePresence, motion } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { education, experimentals, funApps, projects, site, skills } from '../../data/site'
import { Lines, Magnetic, Parallax, Reveal } from '../components/motion'
import { WorkCard } from '../components/WorkCard'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
        <HeroField />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-10 pt-28 sm:px-8 sm:pb-14">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mb-6 text-[16px] text-muted sm:text-[18px]"
          >
            Hi, I'm <span className="text-fg">{site.name}</span>.
          </motion.p>
          <h1 className="font-display text-[clamp(52px,11vw,176px)]">
            {['Building ideas', 'into reality.'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.25 + i * 0.12, ease }}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.7, ease }} className="mt-10 border-t border-fg/15 pt-6">
            <p className="max-w-xl text-pretty text-[16px] leading-relaxed text-muted sm:text-[18px]">
              <span className="text-fg">{site.role}</span> at ANITS. {site.intro}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a href="#projects" className="inline-flex h-12 items-center gap-2 rounded-[14px] bg-fg px-6 text-[15px] font-medium text-bg transition-colors hover:bg-[#2b2925]">
                  Explore my projects
                  <ArrowDownRight className="size-4" />
                </a>
              </Magnetic>
              <Magnetic>
                <Link to="/#contact" className="inline-flex h-12 items-center gap-2 rounded-[14px] border border-line-strong px-6 text-[15px] font-medium transition-colors hover:border-fg hover:bg-fg hover:text-bg">
                  Let's connect
                  <ArrowUpRight className="size-4" />
                </Link>
              </Magnetic>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-line py-5" aria-hidden>
        <ul className="font-display flex w-max animate-marquee items-center gap-10 whitespace-nowrap text-[28px] text-fg/70 sm:text-[36px]">
          {[...site.marquee, ...site.marquee].map((item, i) => (
            <li key={i} className="flex items-center gap-10">
              {item}
              <span className="round size-2 rounded-full bg-accent" />
            </li>
          ))}
        </ul>
      </div>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="flex items-end justify-between">
          <Lines as="h2" className="font-display text-[44px] sm:text-[64px]" lines={['Projects']} />
          <Reveal className="hidden text-[14px] text-muted sm:block">{projects.length} projects across web, automata and electronics</Reveal>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
          {projects.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* Playground */}
      <section id="playground" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="flex items-end justify-between gap-6">
          <Lines as="h2" className="font-display text-[44px] sm:text-[64px]" lines={['Playground']} />
          <Link to="/playground" className="link-draw mb-1 inline-flex shrink-0 items-center gap-1.5 text-[15px] font-medium">
            Explore all
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <Reveal delay={0.1} className="mt-4 max-w-xl text-pretty text-[16px] leading-relaxed text-muted">
          <p>A hand-picked shelf of fun open-source apps and experiments from GitHub, alongside my own projects.</p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal>
            <Link
              to="/playground#fun-apps"
              className="group block h-full rounded-card border border-line p-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 sm:p-8"
              style={{ background: '#e2efe6' }}
            >
              <p className="text-[12.5px] uppercase tracking-[0.16em] text-muted">Collection 01</p>
              <h3 className="mt-2 font-display text-[38px] sm:text-[48px]">Fun apps</h3>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
                Playful browser-friendly tools to sketch, make pixel art, play a quick game, or explore an idea.
              </p>
              <ul className="mt-6 space-y-2 border-t border-fg/10 pt-4 text-[14.5px]">
                {funApps.map((app) => (
                  <li key={app.slug} className="flex items-center justify-between gap-4">
                    <span>{app.name}</span>
                    <span className="text-[13px] text-muted">{app.category}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-medium">
                Browse fun apps
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/playground#experimentals"
              className="group block h-full rounded-card border border-line p-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 sm:p-8"
              style={{ background: '#e3e4f7' }}
            >
              <p className="text-[12.5px] uppercase tracking-[0.16em] text-muted">Collection 02</p>
              <h3 className="mt-2 font-display text-[38px] sm:text-[48px]">Experimentals</h3>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
                Interactive experiments for learning about neural networks, algorithms, systems and ML from scratch.
              </p>
              <ul className="mt-6 space-y-2 border-t border-fg/10 pt-4 text-[14.5px]">
                {experimentals.map((app) => (
                  <li key={app.slug} className="flex items-center justify-between gap-4">
                    <span>{app.name}</span>
                    <span className="text-[13px] text-muted">{app.category}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-medium">
                Browse experimentals
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* About teaser */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <Parallax src="/images/portrait.jpg" alt={site.name} className="aspect-[3/4] max-w-[460px] rounded-image" strength={6} />
          </Reveal>
          <div className="flex flex-col justify-center">
            <Lines
              as="h2"
              className="font-display text-balance text-[40px] sm:text-[56px] lg:text-[64px]"
              lines={['Curious student,', 'hands-on builder']}
            />
            <Reveal delay={0.2} className="mt-8 max-w-xl text-pretty text-[17px] leading-relaxed text-muted">
              <p>
                I'm a second-year Computer Science Engineering student specializing in Data Science at ANITS. I like to learn by building: from an open-source software platform to an Arduino fault detector.
              </p>
              <p className="mt-4">My goal is to grow into a software developer and Python developer who ships useful tools.</p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8">
              <Link to="/about" className="link-draw inline-flex items-center gap-1.5 text-[15px] font-medium">
                More about me
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <Lines as="h2" className="font-display text-[40px] sm:text-[56px]" lines={['Skills']} />
            <Reveal delay={0.1} className="mt-4 max-w-xs text-[15px] text-muted">
              Languages, fundamentals and tools I work with now.
            </Reveal>
          </div>
          <Skills />
        </div>
      </section>

      {/* Education */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <Lines as="h2" className="font-display text-[40px] sm:text-[56px]" lines={['Education']} />
        <ol className="mt-10 divide-y divide-line border-y border-line">
          {education.map((e, i) => (
            <Reveal key={e.qualification} delay={i * 0.06}>
              <li className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:items-baseline">
                <div>
                  <p className="font-display text-[24px] sm:text-[30px]">{e.qualification}</p>
                  <p className="mt-1 text-[15px] text-muted">{e.institution}</p>
                </div>
                <div className="sm:text-right">
                  <p className="text-[17px] font-medium">{e.result}</p>
                  {e.detail && <p className="mt-1 text-[13.5px] text-faint">{e.detail}</p>}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  )
}

// Slow colour fields behind the hero: the accent, a coral and a warm peach,
// blurred and drifting, fading into the paper before the intro line. The
// grain keeps it from reading as a flat gradient.
function HeroField() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_60%,transparent_96%)]">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, ease }} className="absolute inset-0">
        <div className="round absolute -top-[25%] right-[-12%] h-[95%] w-[70%] animate-drift-a rounded-full bg-[radial-gradient(closest-side,rgb(47_59_255/0.72),transparent)] blur-3xl" />
        <div className="round absolute -top-[10%] left-[-12%] h-[80%] w-[62%] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgb(255_106_61/0.62),transparent)] blur-3xl" />
        <div className="round absolute top-[22%] left-[32%] h-[70%] w-[56%] animate-drift-c rounded-full bg-[radial-gradient(closest-side,rgb(255_196_120/0.7),transparent)] blur-3xl" />
        <div className="round absolute top-[45%] right-[12%] h-[50%] w-[40%] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgb(196_170_255/0.55),transparent)] blur-3xl" />
      </motion.div>
      <div className="grain absolute inset-0" />
    </div>
  )
}

function Skills() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="border-t border-line">
      {skills.map((s, i) => {
        const isOpen = open === i
        return (
          <li key={s.title} className="border-b border-line">
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} className="group flex w-full items-center gap-6 py-7 text-left">
              <span className="w-10 shrink-0 text-[14px] tabular-nums text-faint">0{i + 1}</span>
              <span className={cx('font-display flex-1 text-[30px] transition-colors sm:text-[42px]', isOpen ? 'text-fg' : 'text-fg/60 group-hover:text-fg')}>{s.title}</span>
              <span className={cx('grid size-10 shrink-0 place-items-center rounded-[12px] border border-line-strong transition-colors duration-300', isOpen && 'border-fg bg-fg text-bg')}>
                <Plus className={cx('size-4 transition-transform duration-500', isOpen && 'rotate-45')} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <ul className="flex max-w-2xl flex-wrap gap-2 pb-8 pl-16">
                    {s.items.map((item) => (
                      <li key={item} className="rounded-[12px] border border-line-strong px-3.5 py-1.5 text-[14.5px] text-fg/85">
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
