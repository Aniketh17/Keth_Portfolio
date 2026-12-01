/**
 * GRU's architecture as one SVG in the site's own colours. The same text is in the SVG's title and description,
 * so it reads the same for a screen reader.
 */
const BOX = 'fill-[var(--paper)] stroke-[var(--blueberry)]';

export function ArchNode({ x, y, w, h, title, sub, accent = false }: { x: number; y: number; w: number; h: number; title: string; sub?: string; accent?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} className={BOX} strokeWidth={accent ? 2 : 1.25} style={accent ? { fill: 'var(--canvas)' } : undefined} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" className="fill-[var(--blueberry)]" fontSize={14} fontWeight={600}>
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" className="fill-[var(--muted)]" fontSize={11.5}>
          {sub}
        </text>
      )}
    </g>
  );
}

export function ArrowDefs({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" className="fill-[var(--blueberry)]" />
      </marker>
    </defs>
  );
}

export function GruArchitecture() {
  const line = { className: 'stroke-[var(--blueberry)]', strokeWidth: 1.5, fill: 'none', markerEnd: 'url(#gru-arrow)' } as const;
  return (
    <figure className="surface p-4 sm:p-6">
      <figcaption>
        <p className="label">Conceptual architecture, from the project brief</p>
        <p className="mt-1 text-lg font-semibold tracking-tight">How the pieces connect</p>
      </figcaption>
      <div className="-mx-1 overflow-x-auto px-1" tabIndex={0} aria-label="Diagram, scrolls sideways on small screens">
      <svg viewBox="0 0 760 340" role="img" aria-labelledby="gru-arch-t gru-arch-d" className="mt-4 block h-auto w-full min-w-[620px]">
        <title id="gru-arch-t">GRU architecture</title>
        <desc id="gru-arch-d">
          A phone web app (React PWA) talks to a Cloudflare Worker (Hono API, run on a schedule by Cron Triggers). The Worker reads and writes a D1 database,
          reads job mail through the read-only Gmail API, checks public job feeds from careers systems such as Greenhouse, Lever and Ashby, calls Workers AI
          for scoring help, chat, speech-to-text and text-to-speech, and sends phone notifications. Large job feeds are fetched by the browser instead.
        </desc>
        <ArrowDefs id="gru-arrow" />
        <ArchNode x={10} y={135} w={170} h={70} title="Phone PWA" sub="React, installable" />
        <ArchNode x={250} y={115} w={200} h={110} title="Cloudflare Worker" sub="Hono API · Cron Triggers" accent />
        <ArchNode x={545} y={8} w={205} h={56} title="D1 database" sub="SQLite, encrypted fields" />
        <ArchNode x={545} y={74} w={205} h={56} title="Gmail API" sub="read-only, job mail only" />
        <ArchNode x={545} y={140} w={205} h={56} title="Job feeds" sub="Greenhouse · Lever · Ashby …" />
        <ArchNode x={545} y={206} w={205} h={56} title="Workers AI" sub="Gemma · Llama · Whisper · Aura" />
        <ArchNode x={545} y={272} w={205} h={56} title="Phone notifications" />
        <path d="M180 170H248" {...line} />
        <path d="M450 140C500 140 505 36 543 36" {...line} />
        <path d="M450 152C500 152 505 102 543 102" {...line} />
        <path d="M450 168H543" {...line} />
        <path d="M450 184C500 184 505 234 543 234" {...line} />
        <path d="M450 198C500 198 505 300 543 300" {...line} />
      </svg>
      </div>
    </figure>
  );
}
