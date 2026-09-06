import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/content/projects';
import { site, archive, about } from '@/content/site';
import { Pipeline, SectionHeading } from '@/components/blocks';

const [agent, joy, intelli, recon] = projects;

/* ========================================================================== */
/* Hero: identity, then straight into the work.                               */
/* ========================================================================== */

const index = [
  { n: '01', p: agent, line: 'Teaching a model to reason before it patches' },
  { n: '02', p: joy, line: 'Literacy games for dyslexic children, in a live pilot' },
  { n: '03', p: intelli, line: 'Finding defects when the defects are the rare case' },
  { n: '04', p: recon, line: 'Reconciling books that disagree for good reasons' },
];

function Hero() {
  return (
    <section className="shell pb-20 pt-32 sm:pt-40 lg:pt-40">
      <div className="grid items-end gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="t-label" data-reveal>
            Pranav Pulipati, Hyderabad
          </p>

          <h1
            className="t-hero mt-6"
            data-reveal
            style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
          >
            Hello.
            <br />
            I&rsquo;m Pranav.
          </h1>

          <div className="mt-12 lg:mt-14">
            <p
              className="font-display max-w-[34ch] text-[clamp(1.2rem,2.2vw,1.8rem)] leading-[1.3] tracking-[-0.018em]"
              data-reveal
              style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
            >
              Computer science student in Hyderabad, graduating 2027. I build machine learning
              systems and the software around them.
            </p>
            <p
              className="t-lead readable-tight mt-5"
              data-reveal
              style={{ '--reveal-delay': '200ms' } as React.CSSProperties}
            >
              The four I care about most are below.
            </p>
          </div>
        </div>

        {/* Cut out, standing on the paper. No frame, no plate. */}
        <div
          className="lg:col-span-4 lg:col-start-9 lg:self-end"
          data-reveal
          style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
        >
          <Image
            src="/assets/portrait/pranav.webp"
            alt="Pranav Pulipati"
            width={1024}
            height={1600}
            priority
            sizes="(max-width: 1024px) 62vw, 28vw"
            className="mx-auto block h-auto w-[62%] max-w-xs lg:mx-0 lg:w-full lg:max-w-none"
          />
        </div>
      </div>

      <ol className="mt-16 border-t border-ink lg:mt-20">
        {index.map((item, i) => (
          <li
            key={item.n}
            className="border-b border-rule"
            data-reveal
            style={{ '--reveal-delay': `${260 + i * 70}ms` } as React.CSSProperties}
          >
            <Link
              href={`/work/${item.p.slug}/`}
              className="group grid items-baseline gap-x-8 gap-y-1 py-5 no-underline sm:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,20rem)_auto]"
            >
              <span className="t-label text-accent! tnum">{item.n}</span>
              <span className="t-title transition-colors duration-300 group-hover:text-accent">
                {item.p.name}
              </span>
              <span className="t-meta hidden sm:block">{item.line}</span>
              <span
                aria-hidden
                className="hidden text-xl transition-transform duration-300 group-hover:translate-x-1.5 sm:block"
              >
                &rarr;
              </span>
              <span className="t-meta sm:hidden">{item.line}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ========================================================================== */
/* Shared chapter furniture                                                   */
/* ========================================================================== */

function ChapterHead({
  numeral,
  name,
  slug,
  tagline,
  meta,
}: {
  numeral: string;
  name: string;
  slug: string;
  tagline: string;
  meta: { k: string; v: string }[];
}) {
  return (
    <header className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
      <div className="lg:col-span-8">
        {/* The numeral is a graphic anchor, not a caption. */}
        <p className="t-numeral text-accent" aria-hidden data-reveal>
          {numeral}
        </p>
        <h2 className="t-chapter mt-2" data-reveal style={{ '--reveal-delay': '80ms' } as React.CSSProperties}>
          <Link href={`/work/${slug}/`} className="no-underline transition-colors hover:text-accent">
            {name}
          </Link>
        </h2>
      </div>

      <div className="lg:col-span-4 lg:pt-6">
        <p
          className="font-display text-[clamp(1.15rem,1.8vw,1.6rem)] leading-[1.3] tracking-[-0.015em]"
          data-reveal
          style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
        >
          {tagline}
        </p>
        <dl className="mt-8 space-y-4 border-t border-rule pt-6">
          {meta.map((m) => (
            <div key={m.k} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4">
              <dt className="t-label">{m.k}</dt>
              <dd className="text-[0.85rem] leading-snug text-ink-2">{m.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

function ChapterFacts({ facts }: { facts: { value: string; label: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-rule pt-10 sm:grid-cols-4">
      {facts.map((f, i) => (
        <li key={f.label} data-reveal style={{ '--reveal-delay': `${i * 70}ms` } as React.CSSProperties}>
          <p className="font-display text-[clamp(2.25rem,4.2vw,3.25rem)] leading-none tracking-tight tnum">
            {f.value}
          </p>
          <p className="t-meta mt-2.5 leading-snug">{f.label}</p>
        </li>
      ))}
    </ul>
  );
}

function ReadCase({ slug, name }: { slug: string; name: string }) {
  return (
    <Link
      href={`/work/${slug}/`}
      className="group inline-flex items-center gap-3 border-b-[1.5px] border-ink pb-1.5 no-underline transition-colors duration-300 hover:border-accent"
    >
      <span className="t-label text-ink! transition-colors group-hover:text-accent!">
        Read the case study
      </span>
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        &rarr;
      </span>
      <span className="sr-only">on {name}</span>
    </Link>
  );
}

/* ========================================================================== */
/* 01 — dark ground. It is a sandbox and a terminal; it belongs on black.      */
/* ========================================================================== */

function ChapterOne() {
  return (
    <article data-ground="ink" className="py-24 sm:py-32">
      <div className="shell">
        <ChapterHead
          numeral={agent.index}
          name={agent.name}
          slug={agent.slug}
          tagline={agent.tagline}
          meta={[
            { k: 'With', v: 'Shashaank Jain' },
            { k: 'Context', v: 'Meta AI Hackathon 2026, Grand Finalist' },
          ]}
        />

        <div className="mt-20 grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-body" data-reveal>
              {agent.summary}
            </p>
            <p className="t-body mt-5" data-reveal>
              The hard part is not the model. It is building something that can tell a real fix from
              a plausible one, safely, ninety times over, without ever trusting the code it grades.
            </p>
            <div className="mt-10" data-reveal>
              <ReadCase slug={agent.slug} name={agent.name} />
            </div>
          </div>

          {/* Real output from the tool, sitting on its own ground. */}
          <figure className="lg:col-span-6 lg:col-start-7" data-reveal>
            <div className="frame overflow-hidden">
              <Image
                src="/assets/agentdebugger/cli-episode.png"
                alt="Terminal output of the AgentDebuggerEnv CLI solving the race-condition task: a stated hypothesis, a sandbox result of 8 of 8 tests in 34ms, a step reward of +0.50 and a grader score of 1.00."
                width={810}
                height={682}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="t-meta mt-3 border-l border-rule pl-4">
              The reference agent on the hard task, from the CLI. Runs on CPU, no GPU and no API key.
            </figcaption>
          </figure>
        </div>

        <div className="mt-20">
          <p className="t-label">The loop it enforces</p>
          <Pipeline
            steps={[
              { name: 'Observe', detail: 'The broken function and its real test output' },
              { name: 'Hypothesise', detail: 'Required. Without one, nothing executes' },
              { name: 'Act', detail: 'The proposed fix runs inside the sandbox' },
              { name: 'Score', detail: 'Seven components price what actually happened' },
            ]}
          />
        </div>

        <div className="mt-20">
          <ChapterFacts facts={agent.facts} />
        </div>
      </div>
    </article>
  );
}

/* ========================================================================== */
/* 02 — paper. The dyslexia story leads, because it is the point.             */
/* ========================================================================== */

function ChapterTwo() {
  return (
    <article className="py-24 sm:py-32">
      <div className="shell">
        <ChapterHead
          numeral={joy.index}
          name={joy.name}
          slug={joy.slug}
          tagline={joy.tagline}
          meta={[
            { k: 'With', v: 'Satwik Chittanuri, Shreyas Reddy' },
            { k: 'Live', v: 'joyv.it.com' },
          ]}
        />

        {/* The statement that matters most on this project. */}
        <div className="mt-20 border-y border-ink py-12" data-reveal>
          <p className="font-display text-[clamp(1.5rem,3.6vw,2.9rem)] leading-[1.18] tracking-[-0.022em]">
            Dyslexia is not a reading problem you fix once. It is practice, every day, for years.
            JoyVerse makes that practice adapt to the child, and proves to a therapist that it
            worked.
          </p>
        </div>

        <div className="mt-16 grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-body" data-reveal>
              {joy.summary}
            </p>
            <p className="t-body mt-5" data-reveal>
              The difficulty engine checks whether a child is struggling before it checks whether
              they are bored. Protecting a child having a bad time outranks optimally challenging
              one who is not.
            </p>
            <div className="mt-10" data-reveal>
              <ReadCase slug={joy.slug} name={joy.name} />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="t-label">A face never leaves the browser</p>
            <Pipeline
              steps={[
                { name: 'Camera frame', detail: 'Never transmitted, never stored' },
                { name: '52 blendshapes', detail: 'MediaPipe, on-device' },
                { name: 'Smoothed signal', detail: 'EMA plus hysteresis' },
                { name: 'Difficulty engine', detail: 'Accuracy and frustration' },
              ]}
            />
          </div>
        </div>

        <div className="mt-20">
          <ChapterFacts facts={joy.facts} />
        </div>
      </div>
    </article>
  );
}

/* ========================================================================== */
/* 03 — clay. A third room, quieter than the first two.                       */
/* ========================================================================== */

function ChapterThree() {
  return (
    <article data-ground="clay" className="py-24 sm:py-32">
      <div className="shell">
        <ChapterHead
          numeral={intelli.index}
          name={intelli.name}
          slug={intelli.slug}
          tagline={intelli.tagline}
          meta={[
            { k: 'Year', v: '2025' },
            { k: 'Live', v: 'intellispect.vercel.app' },
          ]}
        />

        <div className="mt-20 grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-body" data-reveal>
              {intelli.summary}
            </p>
            <div className="mt-10" data-reveal>
              <ReadCase slug={intelli.slug} name={intelli.name} />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <dl className="border-t border-ink">
              {[
                {
                  k: 'The problem',
                  v: 'A working production line makes mostly good parts, so the defects are rare and they are exactly what you need the model to catch.',
                },
                {
                  k: 'The approach',
                  v: 'Generate the minority class with a diffusion model rather than reweighting the loss or oversampling the few real defects.',
                },
                {
                  k: 'The output',
                  v: 'A prediction overlay on the part itself, so an operator at a line gets a location rather than a number in a box.',
                },
              ].map((row) => (
                <div
                  key={row.k}
                  className="grid gap-1 border-b border-rule py-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6"
                  data-reveal
                >
                  <dt className="t-label sm:pt-1">{row.k}</dt>
                  <dd className="text-[0.9rem] leading-relaxed text-ink-2">{row.v}</dd>
                </div>
              ))}
            </dl>
            <p className="t-meta mt-6">
              Source is not public. Built from the deployed application, with figures that exist only
              in my own records marked as such throughout.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ========================================================================== */
/* 04 — back to ink. Measured work, and the audit trail is a terminal artefact. */
/* ========================================================================== */

function ChapterFour() {
  return (
    <article data-ground="ink" className="py-24 sm:py-32">
      <div className="shell">
        <ChapterHead
          numeral={recon.index}
          name={recon.name}
          slug={recon.slug}
          tagline={recon.tagline}
          meta={[
            { k: 'Context', v: 'Razorpay AI Buildathon, Track 04' },
            { k: 'Year', v: '2026' },
            { k: 'Source', v: 'Public, reproducible with make eval' },
          ]}
        />

        <div className="mt-20 grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-body" data-reveal>
              {recon.summary}
            </p>
            <p className="t-body mt-5" data-reveal>
              The brief&rsquo;s own baseline scores zero on the bank leg, structurally, because one
              credit covers up to sixty payments. So I report a stronger baseline as the number to
              beat instead. Beating a strawman proves nothing.
            </p>
            <div className="mt-10" data-reveal>
              <ReadCase slug={recon.slug} name={recon.name} />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="t-label mb-1">Each layer only sees what the last one could not place</p>
            <Pipeline
              steps={[
                { name: 'Exact', detail: 'UTR and order id joins, per settlement batch' },
                { name: 'Fuzzy', detail: 'Nine rules, tolerances measured on dev' },
                { name: 'Model', detail: 'The residue only, and declining is a valid answer' },
                { name: 'Evidence', detail: 'Every link carries its rule and reasoning' },
              ]}
            />
          </div>
        </div>

        <div className="mt-20">
          <ChapterFacts facts={recon.facts} />
        </div>
      </div>
    </article>
  );
}

/* ========================================================================== */
/* Archive preview                                                            */
/* ========================================================================== */

function ArchivePreview() {
  const featured = archive.filter((a) => a.weight === 'major');
  const rest = archive.filter((a) => a.weight === 'minor');

  return (
    <section data-ground="clay" className="py-24 sm:py-32">
      <div className="shell">
        <SectionHeading label="Also built" title="Archive" />

        <div className="mt-14 grid gap-x-12 gap-y-14 lg:grid-cols-2">
          {featured.map((entry, i) => (
            <article
              key={entry.name}
              data-reveal
              style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
                <h3 className="t-title">{entry.name}</h3>
                <span className="t-meta shrink-0 tnum">{entry.year}</span>
              </div>
              <p className="t-body mt-5 text-[0.95rem]">{entry.blurb}</p>
              <p className="t-meta mt-5">{entry.tags.join(' · ')}</p>
            </article>
          ))}
        </div>

        <ul className="mt-16 border-t border-rule">
          {rest.map((entry) => (
            <li
              key={entry.name}
              className="grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)_auto]"
              data-reveal
            >
              <p className="font-sans text-[0.95rem] font-medium text-ink">{entry.name}</p>
              <p className="text-[0.875rem] leading-relaxed text-ink-3">{entry.blurb}</p>
              <p className="t-meta tnum sm:text-right">{entry.year}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <Link
            href="/archive/"
            className="group inline-flex items-center gap-3 border-b border-ink pb-1 no-underline transition-colors hover:border-accent"
          >
            <span className="t-label text-ink! transition-colors group-hover:text-accent!">
              Full archive
            </span>
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/* About                                                                      */
/* ========================================================================== */

function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32">
      <div className="shell">
        <SectionHeading label="About" title="Some context" />

        <div className="mt-14 grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`readable ${i === 0 ? 't-lead' : 't-body'}`}
                  data-reveal
                  style={{ '--reveal-delay': `${i * 55}ms` } as React.CSSProperties}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <div className="border-t border-ink pt-6">
              <p className="t-label">Education</p>
              <p className="mt-2 font-sans text-[0.95rem] font-medium text-ink">
                {about.education.school}
              </p>
              <p className="t-meta mt-1">{about.education.degree}</p>
              <p className="t-meta">
                {about.education.when} · {about.education.place}
              </p>
            </div>

            <div className="mt-10 border-t border-rule pt-6">
              <p className="t-label">Experience</p>
              <p className="mt-2 font-sans text-[0.95rem] font-medium text-ink">
                {about.experience.org}
              </p>
              <p className="t-meta mt-1">{about.experience.role}</p>
              <p className="t-meta">{about.experience.when}</p>
              <p className="t-body mt-3 text-[0.875rem]">{about.experience.body}</p>
            </div>

            <div className="mt-10 border-t border-rule pt-6">
              <p className="t-label">Elsewhere</p>
              <ul className="mt-4 space-y-3">
                {[
                  { l: 'GitHub', v: 'PulipatiPranav', h: site.github },
                  { l: 'LinkedIn', v: 'pranavpulipati', h: site.linkedin },
                  { l: 'Email', v: site.email, h: `mailto:${site.email}` },
                ].map((row) => (
                  <li key={row.l}>
                    <a href={row.h} className="link t-meta text-ink-2!">
                      {row.v}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/* Contact                                                                    */
/* ========================================================================== */

function Contact() {
  return (
    <section id="contact" data-ground="ink" className="scroll-mt-24 py-24 sm:py-32">
      <div className="shell grid gap-x-12 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="t-label" data-reveal>
            Contact
          </p>
          <h2 className="t-chapter mt-6" data-reveal>
            Say hello.
          </h2>
          <p className="t-lead readable mt-8" data-reveal>
            I am always interested in hard problems, internships, and things that are slightly too
            ambitious. Email reaches me fastest.
          </p>

          <a
            href={`mailto:${site.email}`}
            className="group mt-10 inline-flex max-w-full items-center gap-4 border-b-[1.5px] border-ink pb-2 no-underline transition-colors duration-300 hover:border-accent"
            data-reveal
          >
            <span className="font-display text-[clamp(1.1rem,2.4vw,1.8rem)] leading-tight tracking-tight transition-colors duration-300 group-hover:text-accent">
              {site.email}
            </span>
            <span
              aria-hidden
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </a>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <ul className="border-t border-rule">
            {[
              { label: 'GitHub', value: 'PulipatiPranav', href: site.github },
              { label: 'LinkedIn', value: 'pranavpulipati', href: site.linkedin },
              { label: 'Résumé', value: 'PDF, one page', href: site.resume },
            ].map((row) => (
              <li key={row.label} className="border-b border-rule">
                <a
                  href={row.href}
                  className="group flex items-baseline justify-between gap-4 py-5 no-underline"
                  {...(row.label === 'Résumé'
                    ? { download: true }
                    : { target: '_blank', rel: 'noreferrer' })}
                >
                  <span className="t-label transition-colors group-hover:text-accent!">
                    {row.label}
                  </span>
                  <span className="text-[0.9rem] text-ink-2 transition-colors group-hover:text-accent">
                    {row.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */

export default function Home() {
  return (
    <>
      <Hero />
      <div id="work" className="scroll-mt-24">
        <ChapterOne />
        <ChapterTwo />
        <ChapterThree />
        <ChapterFour />
      </div>
      <ArchivePreview />
      <About />
      <Contact />
    </>
  );
}
