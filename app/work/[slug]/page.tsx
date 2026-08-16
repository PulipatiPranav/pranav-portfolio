import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { projects, getProject } from '@/content/projects';
import { BlockRenderer } from '@/components/blocks';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.name, description: project.tagline };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const position = projects.findIndex((p) => p.slug === slug);
  const next = projects[(position + 1) % projects.length];

  return (
    <article>
      {/* ---------------------------------------------------------------- */}
      {/* Title page                                                        */}
      {/* ---------------------------------------------------------------- */}
      <header className="shell pb-16 pt-32 sm:pt-40">
        <Link href="/#work" className="t-label link text-ink-3! hover:text-accent!">
          &larr; Selected work
        </Link>

        <div className="mt-10 grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="t-numeral text-accent" aria-hidden data-reveal>
              {project.index}
            </p>
            <h1
              className="t-chapter mt-2"
              data-reveal
              style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
            >
              {project.name}
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pt-8">
            <p
              className="font-display text-[clamp(1.15rem,1.8vw,1.6rem)] leading-[1.3] tracking-[-0.015em]"
              data-reveal
              style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
            >
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Filing metadata */}
        <dl className="mt-14 grid gap-x-8 gap-y-6 border-t border-ink pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: 'Year', v: project.years },
            { k: 'Context', v: project.context ?? 'Personal project' },
            { k: 'Stack', v: project.stack.join(', ') },
          ].map((item) => (
            <div key={item.k}>
              <dt className="t-label">{item.k}</dt>
              <dd className="mt-2 text-[0.875rem] leading-relaxed text-ink-2">{item.v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 border-b border-ink pb-1 no-underline transition-colors hover:border-accent"
            >
              <span className="t-label text-ink! transition-colors group-hover:text-accent!">
                {link.label}
              </span>
              {link.note && <span className="t-meta">({link.note})</span>}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                &#8599;
              </span>
            </a>
          ))}
        </div>
      </header>

      {/* ---------------------------------------------------------------- */}
      {/* Level 1 and 2                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section data-ground="ink" className="py-20 sm:py-28">
        <div className="shell grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-label">In short</p>
            <p className="t-lead mt-4" data-reveal>
              {project.summary}
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="t-label">Why it exists</p>
            <div className="mt-4 space-y-4">
              {project.problem.map((p, i) => (
                <p
                  key={i}
                  className="t-body"
                  data-reveal
                  style={{ '--reveal-delay': `${i * 80}ms` } as React.CSSProperties}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Facts                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="shell py-16">
        <ul className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-ink pt-10 sm:grid-cols-4">
          {project.facts.map((fact, i) => (
            <li
              key={fact.label}
              data-reveal
              style={{ '--reveal-delay': `${i * 70}ms` } as React.CSSProperties}
            >
              <p className="font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-none tracking-tight tnum">
                {fact.value}
              </p>
              <p className="t-meta mt-2.5 leading-snug">{fact.label}</p>
              {fact.provenance === 'resume' && (
                <p className="mt-2 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-ink-4">
                  From my records
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Levels 3 to 5                                                     */}
      {/* ---------------------------------------------------------------- */}
      <div className="shell pb-16">
        {project.blocks.map((block, i) => (
          <BlockRenderer key={i} block={block} />
        ))}
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Limitations                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section data-ground="clay" className="py-20 sm:py-24">
        <div className="shell grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h2 className="t-label">Limitations</h2>
          </div>
          <div className="lg:col-span-8 lg:col-start-5">
            <ul className="border-t border-ink/20">
              {project.limitations.map((limitation, i) => (
                <li
                  key={i}
                  className="flex gap-5 border-b border-ink/20 py-5"
                  data-reveal
                  style={{ '--reveal-delay': `${i * 70}ms` } as React.CSSProperties}
                >
                  <span className="t-label shrink-0 text-accent! tnum">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="t-body text-[0.9rem]">{limitation}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Next                                                              */}
      {/* ---------------------------------------------------------------- */}
      <nav className="shell py-20 sm:py-24" aria-label="Next project">
        <div className="h-px w-full origin-left bg-ink" data-draw />
        <h2 className="sr-only">Next project</h2>
        <Link href={`/work/${next.slug}/`} className="group mt-8 block no-underline">
          <p className="t-label">Next</p>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
            <p className="t-title transition-colors duration-300 group-hover:text-accent">
              {next.name}
            </p>
            <span
              aria-hidden
              className="text-2xl transition-transform duration-300 group-hover:translate-x-1.5"
            >
              &rarr;
            </span>
          </div>
          <p className="t-body readable mt-3 text-[0.9rem]">{next.tagline}</p>
        </Link>
      </nav>
    </article>
  );
}
