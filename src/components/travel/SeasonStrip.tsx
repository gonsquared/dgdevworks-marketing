import clsx from "clsx";
import { months, seasonLabels } from "@/data/seasons";
import type { SeasonKind } from "@/data/types";

export const seasonFill: Record<SeasonKind, string> = {
  "cool-dry": "season-cool",
  "hot-dry": "season-hot",
  wet: "season-wet",
};

const SHORT_SEASON: Record<SeasonKind, string> = {
  "cool-dry": "Cool",
  "hot-dry": "Hot",
  wet: "Wet",
};

/**
 * Twelve-month season strip. Each month carries a text label as well as a
 * colour, so the season never relies on colour alone.
 */
export function SeasonStrip() {
  return (
    <div>
      <ol className="grid grid-cols-4 gap-1.5 sm:grid-cols-6 lg:grid-cols-12">
        {months.map((month) => (
          <li
            key={month.month}
            className={clsx("flex flex-col justify-between rounded-xl px-3 pb-3 pt-4", seasonFill[month.season])}
          >
            <span className="font-heading text-2xl font-bold leading-none">
              <abbr title={month.month} className="no-underline">
                {month.short}
              </abbr>
            </span>
            <span className="text-small mt-6 text-text-secondary">{SHORT_SEASON[month.season]}</span>
          </li>
        ))}
      </ol>
      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        {(Object.keys(seasonLabels) as SeasonKind[]).map((kind) => (
          <div key={kind}>
            <dt className="text-ui flex items-center gap-2.5">
              <span aria-hidden="true" className={clsx("h-4 w-4 shrink-0 rounded", seasonFill[kind])} />
              {seasonLabels[kind].name}
            </dt>
            <dd className="text-small text-text-secondary mt-1 pl-[1.625rem]">{seasonLabels[kind].summary}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
