import Image from 'next/image';

/* -------------------------------------------------------------------------- */
/* A framed screenshot. Captioned with what it is, never dressed up as a       */
/* mockup, never a fake browser chrome.                                        */
/* -------------------------------------------------------------------------- */

export function Shot({
  src,
  alt,
  caption,
  width = 1440,
  height = 900,
  priority = false,
  narrow = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  /** For tall portrait documents. Caps the plate and sets the caption beside it. */
  narrow?: boolean;
}) {
  const plate = (
    <div className="frame overflow-hidden bg-paper-raised">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={narrow ? '(max-width: 1024px) 70vw, 24rem' : '(max-width: 1024px) 100vw, 60vw'}
        className="block h-auto w-full"
      />
    </div>
  );

  if (narrow) {
    return (
      <figure
        className="mt-10 grid items-start gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]"
        data-reveal
      >
        {plate}
        {caption && (
          <figcaption className="t-meta max-w-[46ch] border-l border-rule pl-4 lg:pt-1">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className="mt-8" data-reveal>
      {plate}
      {caption && (
        <figcaption className="t-meta readable mt-3 border-l border-rule pl-4">{caption}</figcaption>
      )}
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Evidence. Captions describe only what the asset actually shows.            */
/* -------------------------------------------------------------------------- */

export type EvidenceItem =
  | {
      type: 'video';
      src: string;
      poster: string;
      title: string;
      caption: string;
    }
  | {
      type: 'image';
      src: string;
      alt: string;
      title: string;
      caption: string;
      width?: number;
      height?: number;
    };

export function Evidence({ items, note }: { items: EvidenceItem[]; note?: string }) {
  return (
    <section className="mt-16">
      <h2 className="t-subtitle readable-tight" data-reveal>
        Evidence
      </h2>
      {note && <p className="t-meta readable mt-3">{note}</p>}

      <div className="mt-8 grid gap-x-10 gap-y-12 lg:grid-cols-2">
        {items.map((item) => (
          <figure key={item.src} data-reveal>
            <div className="frame overflow-hidden bg-paper-raised">
              {item.type === 'video' ? (
                <video
                  controls
                  preload="none"
                  poster={item.poster}
                  className="block h-auto w-full"
                  playsInline
                >
                  <source src={item.src} type="video/mp4" />
                  Your browser does not support embedded video. The clip shows the Director of
                  Unique Intelligence Child Development Centre discussing JoyVerse.
                </video>
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width ?? 1600}
                  height={item.height ?? 1200}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="block h-auto w-full"
                />
              )}
            </div>
            <figcaption className="mt-4">
              <p className="t-label">{item.title}</p>
              <p className="t-body mt-1.5 max-w-[52ch] text-[0.85rem]">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
