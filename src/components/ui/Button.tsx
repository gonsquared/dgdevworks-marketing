import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import clsx from "clsx";

export type ButtonVariant = "solid" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full text-ui transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const variantClasses: Record<ButtonVariant, string> = {
  solid: "bg-accent text-accent-on-fill hover:bg-accent-hover",
  outline:
    "border border-border-strong text-text-primary hover:border-accent hover:text-accent bg-transparent",
  ghost: "text-text-primary hover:bg-surface-sunken bg-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5",
  lg: "h-13 px-7 text-base",
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof CommonProps> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const OWN_PROP_KEYS = ["variant", "size", "className", "children", "href", "external"] as const;

/** Strips the Button component's own props, leaving only pass-through DOM attributes. */
function omitOwnProps<T extends object>(props: T): Omit<T, (typeof OWN_PROP_KEYS)[number]> {
  const rest: Record<string, unknown> = { ...(props as Record<string, unknown>) };
  for (const key of OWN_PROP_KEYS) {
    delete rest[key];
  }
  return rest as Omit<T, (typeof OWN_PROP_KEYS)[number]>;
}

/** Small arrow-out-of-box glyph: the visual "opens in a new tab" cue. */
function ExternalLinkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-[0.85em] w-[0.85em] shrink-0" fill="none">
      <path
        d="M9.5 2.5h4v4M13.5 2.5 7 9M11.5 9.5v3a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Shared button primitive — renders a <button> or, when given `href`, a
 * next/link (internal) or plain <a> (external, with safe rel/target).
 *
 * Usage:
 *   <Button variant="solid" size="lg" href="/contact">Plan my trip</Button>
 *   <Button variant="outline" href="/tours">Browse tours</Button>
 *   <Button variant="outline" href="mailto:hello@example.com">Email us</Button>
 *   <Button variant="ghost" onClick={...}>Cancel</Button>
 */
export function Button(props: ButtonProps) {
  const { variant = "solid", size = "md", className, children } = props;
  const classes = clsx(baseClasses, variantClasses[variant], sizeClasses[size], className);

  if ("href" in props && props.href) {
    const { href, external } = props;
    const anchorRest = omitOwnProps(props);

    // mailto:/tel: links hand off to another app: a plain <a>, no client-side
    // routing, and no new tab.
    if (/^(mailto|tel):/i.test(href)) {
      return (
        <a href={href} className={classes} {...anchorRest}>
          {children}
        </a>
      );
    }

    // External links open in a new tab, so they carry both cues: an icon
    // for sighted users and "(opens in new tab)" for screen readers.
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...anchorRest}>
          {children}
          <ExternalLinkIcon />
          {/* Separate text node so the accessible name keeps the space; a
              whitespace-only flex child isn't rendered, so layout is unchanged. */}
          {" "}
          <span className="sr-only">(opens in new tab)</span>
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = omitOwnProps(props as ButtonAsButton);
  return (
    <button className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
