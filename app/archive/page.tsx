import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { archive } from '@/content/site';
import { Shot } from '@/components/media';

export const metadata: Metadata = {
  title: 'Archive',
  description: 'Smaller projects, coursework and things built for competitions.',
};

export default function Archive() {
  const major = archive.filter((a) => a.weight === 'major');
  const minor = archive.filter((a) => a.weight === 'minor');

  return (
    <div className="shell pb-24 pt-32 sm:pt-40">
      <Link href="/" className="t-label link text-ink-3! hover:text-accent!">
        &larr; Home
      </Link>

      <h1 className="t-display mt-10" data-reveal>
        Archive
      </h1>
      <p className="t-lead readable mt-6" data-reveal>
        Everything else worth keeping. Competition builds, internship work, and one platform that
        got considerably out of hand.
      </p>

      {/* Larger entries get room to explain themselves. */}
      <div className="mt-20 space-y-20">
        {major.map((entry) => (
          <article key={entry.name} className="border-t border-ink pt-8">
            <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="t-title" data-reveal>
                  {entry.name}
                </h2>
                <div className="mt-5 space-y-3">
                  <div>
                    <p className="t-label">Year</p>
                    <p className="t-meta mt-0.5 text-ink-2! tnum">{entry.year}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {entry.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="t-label link text-ink! hover:text-accent!"
                    >
                      {link.label} &#8599;
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 lg:col-start-6">
                <p className="t-lead readable" data-reveal>
                  {entry.blurb}
                </p>
                {entry.detail && (
                  <p className="t-body readable mt-5" data-reveal>
                    {entry.detail}
                  </p>
                )}
                <p className="t-meta mt-6">{entry.tags.join(' · ')}</p>
                {entry.image && (
                  <Shot
                    src={entry.image.src}
                    alt={entry.image.alt}
                    caption={entry.image.caption}
                    width={entry.image.width}
                    height={entry.image.height}
                  />
                )}

                {entry.evidence && (
                  <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2">
                    {entry.evidence.map((item) => (
                      <figure key={item.src} data-reveal>
                        <div className="frame overflow-hidden bg-paper-raised">
                          <Image
                            src={item.src}
                            alt={item.alt}
                            width={item.width}
                            height={item.height}
                            sizes="(max-width: 640px) 100vw, 40vw"
                            className="block h-auto w-full"
                          />
                        </div>
                        <figcaption className="mt-3">
                          <p className="t-label">{item.title}</p>
                          <p className="t-body mt-1 max-w-[42ch] text-[0.8125rem]">{item.caption}</p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Smaller entries stay a list. Breadth without inflation. */}
      <section className="mt-24">
        <div className="h-px w-full origin-left bg-ink" data-draw />
        <h2 className="t-title mt-8" data-reveal>
          Smaller things
        </h2>

        <ul className="mt-10 border-t border-rule">
          {minor.map((entry) => (
            <li
              key={entry.name}
              className="grid gap-x-8 gap-y-2 border-b border-rule py-7 lg:grid-cols-12"
              data-reveal
            >
              <div className="lg:col-span-3">
                <h3 className="font-sans text-[0.975rem] font-medium leading-snug text-ink">
                  {entry.name}
                </h3>
                <p className="t-meta mt-1 tnum">{entry.year}</p>
              </div>

              <div className="lg:col-span-6">
                <p className="t-body text-[0.9rem]">{entry.blurb}</p>
                {entry.detail && <p className="t-body mt-3 text-[0.85rem] text-ink-3!">{entry.detail}</p>}
                <p className="t-meta mt-3">{entry.tags.join(' · ')}</p>
              </div>

              <div className="lg:col-span-2 lg:col-start-11">
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {entry.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="t-label link text-ink! hover:text-accent!"
                    >
                      {link.label} &#8599;
                    </a>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
