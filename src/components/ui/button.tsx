import { cn } from "@/lib/utils";

/**
 * The Klack button set: solid, translucent, and a nested chip for the
 * trailing detail (a price there, a date or a count here). Fully rounded,
 * semibold, generous horizontal padding, no borders on the solid variant.
 */

type Variant = "solid" | "soft" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex shrink-0 items-center justify-center gap-2.5 rounded-[20px] font-semibold whitespace-nowrap transition-[transform,background-color,color] duration-200 will-change-transform hover:scale-[1.025] active:scale-[0.985]";

const variants: Record<Variant, string> = {
  solid: "bg-solid text-solid-ink",
  soft: "bg-surface text-ink hover:bg-surface-hover",
  ghost: "text-ink-muted hover:text-ink hover:bg-surface",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-[15px]",
  lg: "h-[52px] px-6 text-[16px]",
};

export function buttonClass({
  variant = "solid",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({
  children,
  variant = "solid",
  size = "md",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
}) {
  return (
    <button className={buttonClass({ variant, size, className })} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  variant = "solid",
  size = "md",
  className,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
}) {
  return (
    <a className={buttonClass({ variant, size, className })} {...props}>
      {children}
    </a>
  );
}

/**
 * The inset pill inside a button - Klack's "$4.99". It has to contrast with
 * the button it sits in, not with the page, so the tone names the host.
 */
export function ButtonChip({
  children,
  className,
  on = "solid",
}: {
  children: React.ReactNode;
  className?: string;
  on?: "solid" | "soft";
}) {
  return (
    <span
      className={cn(
        "-mr-1.5 rounded-[11px] px-2.5 py-1 text-[12px] font-semibold",
        on === "solid"
          ? "bg-solid-ink/12 text-solid-ink"
          : "bg-solid text-solid-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Standalone metadata pill: dates, counts, status. */
export function Chip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "bg-surface text-ink-muted inline-flex items-center gap-1.5 rounded-[12px] px-3 py-1.5 text-[12px] font-medium",
        className,
      )}
    >
      {children}
    </span>
  );
}
