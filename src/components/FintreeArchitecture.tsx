import { ArchNode, ArrowDefs } from './GruArchitecture';

/**
 * Fintree's local-first sync as one SVG in the site's own colours. The UI only ever reads the phone's own
 * database; writes travel as operations, and the server re-plans them with the same shared planner.
 */
export function FintreeArchitecture() {
  const line = { className: 'stroke-[var(--blueberry)]', strokeWidth: 1.5, fill: 'none', markerEnd: 'url(#ft-arrow)' } as const;
  const dashed = { className: 'stroke-[var(--muted)]', strokeWidth: 1.25, fill: 'none', strokeDasharray: '4 4' } as const;
  return (
    <figure className="surface p-4 sm:p-6">
      <figcaption>
        <p className="label">Architecture, from the project brief</p>
        <p className="mt-1 text-lg font-semibold tracking-tight">Local-first: the phone is the source the UI reads</p>
      </figcaption>
      <div className="-mx-1 overflow-x-auto px-1" tabIndex={0} aria-label="Diagram, scrolls sideways on small screens">
      <svg viewBox="0 0 760 360" role="img" aria-labelledby="ft-arch-t ft-arch-d" className="mt-4 block h-auto w-full min-w-[620px]">
        <title id="ft-arch-t">Fintree architecture</title>
        <desc id="ft-arch-d">
          On the phone, a React 19 PWA reads only from IndexedDB through Dexie. Every write is an operation applied locally and queued in an outbox. The outbox
          pushes operations to a Cloudflare Worker running Hono, which re-plans each one with the same shared planner, validates the rows and writes them, with
          a change log, to a D1 SQLite database. Devices pull changes back incrementally. The shared planner and zod schemas live in one package used by both
          the phone and the Worker.
        </desc>
        <ArrowDefs id="ft-arrow" />
        <rect x={10} y={10} width={250} height={250} rx={12} className="fill-none stroke-[var(--line)]" strokeWidth={1.25} />
        <text x={24} y={34} className="fill-[var(--muted)]" fontSize={12} fontWeight={600}>
          PHONE · REACT 19 PWA
        </text>
        <ArchNode x={30} y={48} w={210} h={52} title="UI" sub="reads only from local data" />
        <ArchNode x={30} y={118} w={210} h={52} title="IndexedDB (Dexie)" sub="works fully offline" />
        <ArchNode x={30} y={188} w={210} h={52} title="Outbox" sub="idempotent operations" accent />
        <path d="M135 100V116" {...line} />
        <path d="M120 170V186" {...line} />
        <path d="M150 186V172" {...line} />

        <ArchNode x={320} y={110} w={200} h={110} title="Cloudflare Worker" sub="Hono · re-plan · validate" accent />
        <ArchNode x={580} y={110} w={170} h={110} title="D1 (SQLite)" sub="rows + change log" />

        <path d="M240 210C285 210 280 180 318 180" {...line} />
        <text x={276} y={226} className="fill-[var(--muted)]" fontSize={11}>
          push
        </text>
        <path d="M318 140C280 140 285 144 242 144" {...line} />
        <text x={278} y={128} className="fill-[var(--muted)]" fontSize={11}>
          pull
        </text>
        <path d="M520 158H578" {...line} />
        <path d="M578 176H522" {...line} />

        <ArchNode x={60} y={292} w={480} h={56} title="Shared planner + zod schemas" sub="packages/core · packages/contracts" />
        <path d="M135 260V290" {...dashed} />
        <path d="M420 220V290" {...dashed} />
      </svg>
      </div>
    </figure>
  );
}
