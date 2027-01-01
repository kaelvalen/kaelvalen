"use client";

import { useI18n } from "@/lib/i18n";
import RichText from "./RichText";
import RelicStore from "./RelicStore";
import RelicPanel from "./diagram/RelicPanel";
import FlightRecorder from "./diagram/FlightRecorder";

// Development readings on Gemma 2 2B, 2,000 facts stored at once (%): relic/README.md (entries 202 and 205),
// in the dictionary's row order. null: not applicable.
const rows: [number, number | null][] = [
  [100, 1.2],
  [99.0, 0.8],
  [96.0, null],
  [100, null],
];

const panel = "overflow-hidden rounded-[3px] border border-line bg-surface";
const prose = "max-w-[66ch] space-y-5 text-b8 leading-[1.65] text-ink-soft";
const sub = "font-display text-[clamp(26px,2.4vw,32px)] leading-tight text-ink italic";

export default function Research() {
  const { t, locale } = useI18n();
  const r = t.research;
  const fmt = (n: number | null) =>
    n === null ? r.notMeasured : n.toLocaleString(locale === "tr" ? "tr-TR" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <section id="research" data-sheet-id="research" className="mx-auto max-w-[1280px] px-5 py-20 sm:px-12">
      <h2 className="max-w-[34ch] font-display text-[clamp(36px,3.6vw,48px)] leading-[1.08] tracking-[-0.02em] text-balance text-ink">{r.heading}</h2>

      <h3 className={`mt-14 ${sub}`}>{r.relicTitle}</h3>
      <div className="mt-5 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] lg:gap-16">
        <div className={prose}>
          {r.relic.map((p, i) => (
            <p key={i}>
              <RichText parts={p} />
            </p>
          ))}
        </div>

        <figure id="table-1">
          <table className="w-full text-sm">
            <caption className="mb-4 text-left text-sm text-pretty text-ink-soft">
              <span className="font-semibold text-accent">{r.benchFig}</span> {r.benchTitle}
            </caption>
            <thead>
              <tr className="border-y border-line text-xs text-ink">
                <th scope="col" className="py-2 pr-4 text-left font-semibold">
                  {r.benchReading}
                </th>
                <th scope="col" className="py-2 pr-4 text-right font-semibold">
                  RELIC
                </th>
                <th scope="col" className="py-2 text-right font-semibold">
                  {r.benchUnedited}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([relicVal, baseVal], i) => (
                <tr key={r.benchRows[i]} className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 text-left font-normal text-ink-soft text-pretty">
                    {r.benchRows[i]}
                  </th>
                  <td className="py-3 pr-4 text-right text-ink tabular-nums">{fmt(relicVal)}</td>
                  <td className={`py-3 text-right tabular-nums ${baseVal === null ? "text-muted" : "text-ink"}`}>{fmt(baseVal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      </div>

      <div id="fig-1" className={`mt-12 ${panel}`}>
        <RelicStore />
      </div>

      <details className="group mt-8 border-y border-line">
        <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 py-4 text-ink hover:text-accent [&::-webkit-details-marker]:hidden">
          <span>{r.details}</span>
          <span aria-hidden className="font-mono text-muted group-open:rotate-45">
            +
          </span>
        </summary>
        <div className="space-y-10 pt-2 pb-10">
          <RelicPanel />
          <ul className="grid gap-x-16 gap-y-4 text-sm leading-relaxed text-ink-soft lg:grid-cols-2">
            {r.notes.map((note) => (
              <li key={note} className="max-w-[66ch] text-pretty">
                {note}
              </li>
            ))}
          </ul>
        </div>
      </details>

      <h3 className={`mt-20 ${sub}`}>{r.runsTitle}</h3>
      <div className={`mt-5 ${prose}`}>
        {r.runs.map((p, i) => (
          <p key={i}>
            <RichText parts={p} />
          </p>
        ))}
      </div>

      <figure id="fig-2" className={`mt-12 ${panel}`}>
        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <FlightRecorder />
        </div>
        <figcaption className="border-t border-line px-5 py-3 text-sm text-pretty text-muted sm:px-8">
          <span className="font-semibold text-accent">{r.figRecorder}</span> {r.figRecorderCaption}
        </figcaption>
      </figure>
    </section>
  );
}
