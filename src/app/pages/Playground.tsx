import {
  ArrowUpRight,
  BrainCircuit,
  Cpu,
  FlaskConical,
  Gamepad2,
  Grid3X3,
  HeartHandshake,
  Network,
  Palette,
  PenTool,
  Sigma,
  Sparkles,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router'

import { experimentals, funApps, learnApps, type CuratedApp } from '../../data/site'
import { Lines, Reveal } from '../components/motion'

type SectionKey = 'fun' | 'experiment' | 'learn'

const icons: Record<string, LucideIcon> = {
  excalidraw: PenTool,
  piskel: Palette,
  '2048': Grid3X3,
  'evolution-of-trust': HeartHandshake,
  'tensorflow-playground': BrainCircuit,
  loopy: Workflow,
  'algorithm-visualizer': FlaskConical,
  micrograd: Sigma,
  'how-the-internet-works': Network,
  'quantum-computer': Cpu,
  silinx: Cpu,
  wirely: Cpu,
  'antenna-sim': Network,
  apex: Network,
}

const fallbackIcons: Record<SectionKey, LucideIcon> = {
  fun: Gamepad2,
  experiment: Sparkles,
  learn: FlaskConical,
}

const dateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
const NEW_WINDOW_MS = 1000 * 60 * 60 * 24 * 90

function launchLabel(created: string) {
  return dateFormatter.format(new Date(`${created}T00:00:00Z`))
}

function isNew(created: string) {
  return Date.now() - Date.parse(`${created}T00:00:00Z`) <= NEW_WINDOW_MS
}

function AppCard({ app, index, section }: { app: CuratedApp; index: number; section: SectionKey }) {
  const Icon = icons[app.slug] ?? fallbackIcons[section]
  return (
    <Reveal delay={(index % 3) * 0.06}>
      <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1">
        <div className="relative flex min-h-[190px] items-end overflow-hidden p-6" style={{ background: app.tint }}>
          <span className="grain pointer-events-none absolute inset-0" aria-hidden />
          <span className="pointer-events-none absolute right-5 top-2 font-display text-[112px] leading-none text-fg/[0.07]" aria-hidden>
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="relative">
            <span className="mb-4 grid size-11 place-items-center rounded-[14px] bg-fg text-bg">
              <Icon className="size-5" />
            </span>
            <p className="text-[13px] text-muted">{app.category}</p>
            <h3 className="mt-1 font-display text-[30px] leading-[1.08] sm:text-[36px]">{app.name}</h3>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-pretty text-[15.5px] leading-relaxed text-fg/85">{app.description}</p>
          <p className="mt-4 border-l-2 border-accent pl-3 text-pretty text-[14px] leading-relaxed text-muted">{app.note}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-[12px]">
            <span className="rounded-full border border-line-strong px-2.5 py-0.5 text-muted">★ {app.stars.toLocaleString('en-US')}</span>
            <span className="rounded-full border border-line px-2.5 py-0.5 text-muted">Launched {launchLabel(app.created)}</span>
            {isNew(app.created) && <span className="rounded-full bg-accent px-2.5 py-0.5 font-medium text-white">New</span>}
          </div>
          <ul className="mt-4 mb-6 flex flex-wrap gap-2">
            {app.tags.map((tag) => (
              <li key={tag} className="rounded-[10px] border border-line-strong px-2.5 py-1 text-[12.5px] text-muted">
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <span className="min-w-0 break-words pt-1 text-[12px] leading-relaxed text-faint">
              {app.license} · {app.repo}
            </span>
            <div className="flex shrink-0 items-center gap-4 pt-1 text-[13.5px] font-medium">
              {app.live && (
                <a href={app.live} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1">
                  Open app
                  <ArrowUpRight className="size-3.5" />
                </a>
              )}
              <a
                href={`https://github.com/${app.repo}`}
                target="_blank"
                rel="noreferrer"
                className="link-draw inline-flex items-center gap-1 text-muted transition-colors hover:text-fg"
              >
                Source
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function Showcase({
  id,
  eyebrow,
  title,
  blurb,
  apps,
  section,
}: {
  id: string
  eyebrow: string
  title: string
  blurb: string
  apps: CuratedApp[]
  section: SectionKey
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line pt-14">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[12.5px] uppercase tracking-[0.16em] text-muted">
            {eyebrow} · {apps.length} apps
          </p>
          <h2 className="mt-2 font-display text-[44px] sm:text-[64px]">{title}</h2>
        </div>
        <p className="max-w-md text-pretty text-[15px] leading-relaxed text-muted">{blurb}</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {apps.map((app, i) => (
          <AppCard key={app.slug} app={app} index={i} section={section} />
        ))}
      </div>
    </section>
  )
}

const collections = [
  { href: '#fun-apps', label: 'Fun apps', count: funApps.length },
  { href: '#experimentals', label: 'Experimentals', count: experimentals.length },
  { href: '#learn-simulate', label: 'Learn & simulate', count: learnApps.length },
]

export function Playground() {
  const total = funApps.length + experimentals.length + learnApps.length

  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <p className="text-[12.5px] uppercase tracking-[0.16em] text-muted">Curated from GitHub</p>
      <Lines as="h1" className="mt-4 font-display text-balance text-[clamp(44px,7.5vw,112px)]" lines={['Fun apps &', 'experiments']} />
      <Reveal delay={0.2} className="mt-8 max-w-3xl text-pretty text-[17px] leading-relaxed text-muted">
        <p>
          {total} open-source apps and experiments from GitHub, including brand-new launches and repos with just a single star. All credit
          goes to their creators - each card links to the original repository and, where available, a live version.
        </p>
      </Reveal>

      <Reveal delay={0.25} className="mt-8 flex flex-wrap gap-2">
        {collections.map((collection) => (
          <a
            key={collection.href}
            href={collection.href}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-[13.5px] text-fg/85 transition-colors hover:border-fg hover:bg-fg hover:text-bg"
          >
            {collection.label}
            <span className="text-[12px] opacity-60">{collection.count}</span>
          </a>
        ))}
      </Reveal>

      <div className="mt-16 space-y-24">
        <Showcase
          id="fun-apps"
          eyebrow="Section 01"
          title="Fun apps"
          blurb="Browser games, playful generators and handy creative tools - from a quick word game to a full whiteboard or CAD sketchpad."
          apps={funApps}
          section="fun"
        />
        <Showcase
          id="experimentals"
          eyebrow="Section 02"
          title="Experimentals"
          blurb="Creative coding, generative art, procedural worlds and browser toys that exist just to be explored."
          apps={experimentals}
          section="experiment"
        />
        <Showcase
          id="learn-simulate"
          eyebrow="Section 03"
          title="Learn & simulate"
          blurb="Interactive lessons and simulations for computer science, maths, physics, electronics and machine learning."
          apps={learnApps}
          section="learn"
        />
      </div>

      <Reveal className="mt-20 rounded-card border border-line bg-surface p-6 sm:p-8">
        <p className="text-pretty text-[14px] leading-relaxed text-muted">
          These projects are not mine - they are open-source work by their respective authors, shared here with links to the original source.
          Star counts and launch dates come from the GitHub API and were checked on 25 December 2026. Looking for more free and open-source
          software?{' '}
          <Link to="/work/freevault" className="link-draw text-fg">
            Check out FreeVault
          </Link>
          .
        </p>
      </Reveal>
    </article>
  )
}
