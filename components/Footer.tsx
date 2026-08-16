import Link from 'next/link';
import { site } from '@/content/site';

export default function Footer() {
  return (
    <footer data-ground="ink" className="border-t border-rule py-10">
      <div className="shell flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="t-label">{site.name}</p>
          <p className="t-meta mt-1">{site.location}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={`mailto:${site.email}`} className="t-meta link text-ink-3!">
            Email
          </a>
          <a href={site.github} className="t-meta link text-ink-3!" rel="me noreferrer" target="_blank">
            GitHub
          </a>
          <a href={site.linkedin} className="t-meta link text-ink-3!" rel="me noreferrer" target="_blank">
            LinkedIn
          </a>
          <a href={site.resume} className="t-meta link text-ink-3!" download>
            Résumé
          </a>
          <Link href="/archive/" className="t-meta link text-ink-3!">
            Archive
          </Link>
        </div>
      </div>
    </footer>
  );
}
