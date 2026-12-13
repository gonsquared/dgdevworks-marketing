import Link from "next/link";
import clsx from "clsx";

export interface LogotypeProps {
  className?: string;
}

/**
 * A miniature route signboard ("LK") plus the wordmark. The chip echoes
 * the home page's jeepney signboard so the brand mark and the signature
 * element read as one system.
 */
export function Logotype({ className }: LogotypeProps) {
  return (
    <Link
      href="/"
      className={clsx("inline-flex items-center gap-2.5 text-text-primary", className)}
      aria-label="Lakbay Kaagapay, home"
    >
      <span
        aria-hidden="true"
        className="signboard-text inline-flex h-8 items-center rounded-md border-2 border-signboard-edge bg-signboard px-1.5 text-[1.05rem] text-signboard-ink"
      >
        LK
      </span>
      <span className="font-heading whitespace-nowrap text-[1.55rem] font-extrabold leading-none">Lakbay Kaagapay</span>
    </Link>
  );
}
