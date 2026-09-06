import type { Block } from '@/content/projects';
import { Shot, Evidence } from '@/components/media';

/* -------------------------------------------------------------------------- */
/* Section heading: a filed, numbered heading with a rule that draws itself.   */
/* -------------------------------------------------------------------------- */

export function SectionHeading({
  label,
  title,
  className = '',
}: {
  label?: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="h-px w-full origin-left bg-rule" data-draw />
      <div className="mt-5 flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-6">
        {label && <span className="t-label shrink-0">{label}</span>}
        <h2 className="t-title" data-reveal>
          {title}
        </h2>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Pipeline: a real flow. Horizontal track on desktop, vertical on mobile.     */
/* -------------------------------------------------------------------------- */

export function Pipeline({
  steps,
  note,
}: {
  steps: { name: string; detail: string }[];
  note?: string;
}) {
  return (
    <figure className="mt-8">
      {/* Desktop: nodes strung along a single horizontal rule. */}
      <div className="hidden md:block">
        <div className="relative">
          <div className="absolute left-0 right-0 top-[7px] h-px origin-left bg-ink/25" data-draw />
          <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
            {steps.map((step, i) => (
              <li
                key={step.name}
                className="pr-5"
                data-reveal
                style={{ '--reveal-delay': `${i * 70}ms` } as React.CSSProperties}
              >
                <span
                  aria-hidden
                  className="block size-[15px] rounded-full border-[1.5px] border-ink bg-paper"
                />
                <p className="t-label mt-4 text-accent! tnum">{String(i + 1).padStart(2, '0')}</p>
                <p className="mt-1.5 font-sans text-[0.95rem] font-medium leading-snug text-ink">
                  {step.name}
                </p>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-3">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Mobile: the same flow, turned on its side. */}
      <ol className="md:hidden">
        {steps.map((step, i) => (
          <li key={step.name} className="relative pb-6 pl-7 last:pb-0" data-reveal>
            <span
              aria-hidden
              className="absolute left-0 top-[5px] size-[13px] rounded-full border-[1.5px] border-ink bg-paper"
            />
            {i < steps.length - 1 && (
              <span aria-hidden className="absolute bottom-1 left-[6px] top-[18px] w-px bg-ink/25" />
            )}
            <p className="t-label text-accent! tnum">{String(i + 1).padStart(2, '0')}</p>
            <p className="mt-1 font-sans text-[0.95rem] font-medium leading-snug text-ink">{step.name}</p>
            <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-3">{step.detail}</p>
          </li>
        ))}
      </ol>

      {note && (
        <figcaption className="t-meta readable mt-8 border-l border-rule pl-4">{note}</figcaption>
      )}
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Layers: an ordered stack where order is the point.                          */
/* -------------------------------------------------------------------------- */

export function Layers({
  layers,
  note,
}: {
  layers: { order: string; name: string; detail: string }[];
  note?: string;
}) {
  return (
    <figure className="mt-8">
      <ol className="border-t border-ink/20">
        {layers.map((layer, i) => (
          <li
            key={layer.order}
            className="grid gap-x-6 gap-y-2 border-b border-ink/20 py-6 sm:grid-cols-[auto_minmax(0,14rem)_minmax(0,1fr)]"
            data-reveal
            style={{ '--reveal-delay': `${i * 80}ms` } as React.CSSProperties}
          >
            <span className="t-label text-accent! tnum sm:pt-1">{layer.order}</span>
            <h3 className="font-sans text-[0.95rem] font-medium leading-snug text-ink">{layer.name}</h3>
            <p className="t-body text-[0.9rem]!">{layer.detail}</p>
          </li>
        ))}
      </ol>
      {note && (
        <figcaption className="t-meta readable mt-5 border-l border-rule pl-4">{note}</figcaption>
      )}
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Table                                                                       */
/* -------------------------------------------------------------------------- */

export function DataTable({
  columns,
  rows,
  note,
}: {
  columns: string[];
  rows: string[][];
  note?: string;
}) {
  return (
    <figure className="mt-8">
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[34rem] border-collapse text-left">
          <thead>
            <tr className="border-y border-ink/25">
              {columns.map((col, i) => (
                <th
                  key={col || i}
                  scope="col"
                  className={`t-label py-3 pr-6 align-bottom font-medium ${i > 0 && i < columns.length - 1 ? 'tnum' : ''}`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r} className="border-b border-rule align-top">
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={`py-4 pr-6 text-[0.9rem] leading-relaxed ${
                      c === 0 ? 'font-medium text-ink' : 'text-ink-2'
                    } ${/^[\d.,%−+/ ]+$/.test(cell) ? 'tnum whitespace-nowrap font-mono text-[0.85rem]!' : ''}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && (
        <figcaption className="t-meta readable mt-5 border-l border-rule pl-4">{note}</figcaption>
      )}
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Callout: the framed aside. Used for failures and caveats.                   */
/* -------------------------------------------------------------------------- */

export function Callout({ heading, body }: { heading: string; body: string[] }) {
  return (
    <aside className="frame mt-12 bg-paper-raised p-6 sm:p-9" data-reveal>
      <div className="grid gap-x-10 gap-y-4 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
        <h3 className="t-subtitle text-balance">{heading}</h3>
        <div className="space-y-3">
          {body.map((p, i) => (
            <p key={i} className="t-body max-w-[62ch]">
              {p}
            </p>
          ))}
        </div>
      </div>
    </aside>
  );
}

/* -------------------------------------------------------------------------- */
/* Block dispatcher                                                            */
/* -------------------------------------------------------------------------- */

export function BlockRenderer({ block }: { block: Block }) {
  switch (block.kind) {
    case 'prose':
      return (
        <div className="mt-14">
          {block.heading && (
            <h2 className="t-subtitle readable-tight" data-reveal>
            {block.heading}
          </h2>
          )}
          <div className="readable mt-4 space-y-4">
            {block.body.map((p, i) => (
              <p key={i} className="t-body" data-reveal style={{ '--reveal-delay': `${i * 60}ms` } as React.CSSProperties}>
                {p}
              </p>
            ))}
          </div>
        </div>
      );

    case 'pipeline':
      return (
        <section className="mt-16">
          <h2 className="t-subtitle readable-tight" data-reveal>
            {block.heading}
          </h2>
          <Pipeline steps={block.steps} note={block.note} />
        </section>
      );

    case 'layers':
      return (
        <section className="mt-16">
          <h2 className="t-subtitle readable-tight" data-reveal>
            {block.heading}
          </h2>
          <Layers layers={block.layers} note={block.note} />
        </section>
      );

    case 'table':
      return (
        <section className="mt-16">
          <h2 className="t-subtitle readable-tight" data-reveal>
            {block.heading}
          </h2>
          <DataTable columns={block.columns} rows={block.rows} note={block.note} />
        </section>
      );

    case 'callout':
      return <Callout heading={block.heading} body={block.body} />;

    case 'shot':
      return (
        <Shot
          src={block.src}
          alt={block.alt}
          caption={block.caption}
          width={block.width}
          height={block.height}
          narrow={block.narrow}
        />
      );

    case 'evidence':
      return <Evidence items={block.items} note={block.note} />;

    case 'code':
      return (
        <section className="mt-16">
          <h2 className="t-subtitle readable-tight">{block.heading}</h2>
          <pre className="frame mt-6 overflow-x-auto bg-paper-raised p-5 font-mono text-[0.8125rem] leading-relaxed text-ink-2">
            <code>{block.code}</code>
          </pre>
          {block.note && <p className="t-meta readable mt-4 border-l border-rule pl-4">{block.note}</p>}
        </section>
      );

    default:
      return null;
  }
}
