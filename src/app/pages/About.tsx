import { ArrowUpRight } from 'lucide-react'

import { about, education, site, skills } from '../../data/site'
import { Lines, Parallax, Reveal } from '../components/motion'

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <Lines as="h1" className="font-display text-balance text-[clamp(44px,7.5vw,112px)]" lines={['Student, developer,', 'problem solver']} />
      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal>
          <Parallax src="/images/portrait.jpg" alt={site.name} className="aspect-[3/4] rounded-image" strength={6} />
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1 text-muted hover:text-fg">
                  {s.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <div>
          {about.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.05} className={i === 0 ? 'text-pretty text-[19px] leading-relaxed sm:text-[24px]' : 'mt-6 text-pretty text-[17px] leading-relaxed text-muted'}>
              <p>{paragraph}</p>
            </Reveal>
          ))}

          <Reveal delay={0.15} className="mt-14 grid grid-cols-3 gap-6">
            {[
              ['8.37', 'CGPA at ANITS'],
              ['95.4%', 'Intermediate'],
              ['97%', 'SSC'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-[40px] leading-none sm:text-[60px]">{value}</p>
                <p className="mt-2 text-[14px] text-muted">{label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[14px] text-muted">Education</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {education.map((e) => (
                <li key={e.qualification} className="grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:gap-6">
                  <span>
                    <span className="block text-[16px] font-medium">{e.qualification}</span>
                    <span className="block text-[14.5px] text-muted">{e.institution}{e.detail ? ` · ${e.detail}` : ''}</span>
                  </span>
                  <span className="text-[15px] font-medium sm:text-right">{e.result}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[14px] text-muted">Skills</h2>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {skills.map((s) => (
                <div key={s.title} className="grid gap-2 py-5 sm:grid-cols-[190px_1fr] sm:gap-6">
                  <dt className="text-[15px] font-medium">{s.title}</dt>
                  <dd className="text-[15px] text-muted">{s.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </article>
  )
}
