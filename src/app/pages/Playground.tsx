import {
  ArrowUpRight,
  BrainCircuit,
  FlaskConical,
  Grid3X3,
  HeartHandshake,
  Palette,
  PenTool,
  Sigma,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router'

import { experimentals, funApps, type CuratedApp } from '../../data/site'
import { Lines, Reveal } from '../components/motion'

const icons: Record<string, LucideIcon> = {
  excalidraw: PenTool,
  piskel: Palette,
  '2048': Grid3X3,
  'evolution-of-trust': HeartHandshake,
  'tensorflow-playground': BrainCircuit,
  loopy: Workflow,
  'algorithm-visualizer': FlaskConical,
  micrograd: Sigma,
}

function AppCard({ app, index }: { app: CuratedApp; index: number }) {
  const Icon = icons[app.slug] ?? FlaskConical
  return (
    <Reveal delay={(index % 2) * 0.08}>
      <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1">
        <div className="relative flex min-h-[200px] items-end overflow-hidden p-6" style={{ background: app.tint }}>
          <span className="grain pointer-events-none absolute inset-0" aria-hidden />
          <span className="pointer-events-none absolute right-5 top-2 font-display text-[124px] leading-none text-fg/[0.07]" aria-hidden>
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="relative">
            <span className="mb-4 grid size-11 place-items-center rounded-[14px] bg-fg text-bg">
              <Icon className="size-5" />
            </span>
            <p className="text-[13px] text-muted">{app.category}</p>
            <h3 className="mt-1 font-display text-[32px] sm:text-[38px]">{app.name}</h3>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-pretty text-[15.5px] leading-relaxed text-fg/85">{app.description}</p>
          <p className="mt-4 border-l-2 border-accent pl-3 text-pretty text-[14px] leading-relaxed text-muted">{app.note}</p>
          <ul className="mt-5 mb-6 flex flex-wrap gap-2">
            {app.tags.map((tag) => (
              <li key={tag} className="rounded-[10px] border border-line-strong px-2.5 py-1 text-[12.5px] text-muted">
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <span className="pt-2 text-[12.5px] text-faint">
              {app.license} · {app.repo}
            </span>
            <div className="flex items-center gap-4 pt-2 text-[13.5px] font-medium">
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
}: {
  id: string
  eyebrow: string
  title: string
  blurb: string
  apps: CuratedApp[]
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line pt-14">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[12.5px] uppercase tracking-[0.16em] text-muted">{eyebrow}</p>
          <h2 className="mt-2 font-display text-[44px] sm:text-[64px]">{title}</h2>
        </div>
        <p className="max-w-md text-pretty text-[15px] leading-relaxed text-muted">{blurb}</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {apps.map((app, i) => (
          <AppCard key={app.slug} app={app} index={i} />
        ))}
      </div>
    </section>
  )
}

export function Playground() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <p className="text-[12.5px] uppercase tracking-[0.16em] text-muted">Curated from GitHub</p>
      <Lines as="h1" className="mt-4 font-display text-balance text-[clamp(44px,7.5vw,112px)]" lines={['Fun apps &', 'experiments']} />
      <Reveal delay={0.2} className="mt-8 max-w-2xl text-pretty text-[17px] leading-relaxed text-muted">
        <p>
          A small shelf of open-source apps and experiments from GitHub that I find fun or genuinely useful for learning. All credit goes
          to their creators - each card links to the original repository and, where available, a live version.
        </p>
      </Reveal>

      <div className="mt-16 space-y-24">
        <Showcase
          id="fun-apps"
          eyebrow="Section 01"
          title="Fun apps"
          blurb="Playful, browser-friendly tools to sketch, make pixel art, play a quick game, or explore an idea."
          apps={funApps}
        />
        <Showcase
          id="experimentals"
          eyebrow="Section 02"
          title="Experimentals"
          blurb="Interactive experiments for learning about neural networks, algorithms, systems and machine learning from scratch."
          apps={experimentals}
        />
      </div>

      <Reveal className="mt-20 rounded-card border border-line bg-surface p-6 sm:p-8">
        <p className="text-pretty text-[14px] leading-relaxed text-muted">
          These projects are not mine - they are open-source work by their respective authors, shared here with links to the original source.
          Looking for more free and open-source software?{' '}
          <Link to="/work/freevault" className="link-draw text-fg">
            Check out FreeVault
          </Link>
          .
        </p>
      </Reveal>
    </article>
  )
}
