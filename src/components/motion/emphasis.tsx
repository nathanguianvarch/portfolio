import { parseEmphasis } from "@/lib/copy";
import { cn } from "@/lib/utils";

/**
 * Static version of the grey-copy / bright-keyword treatment, for text that
 * shouldn't wait on a scroll trigger (headings, captions, short paragraphs).
 * Wrap the words to emphasise in *asterisks*.
 */
export function Emphasis({
  text,
  className,
  as: Component = "p",
}: {
  text: string;
  className?: string;
  as?: "p" | "span" | "h2" | "h3" | "div";
}) {
  return (
    <Component className={cn("text-ink-muted", className)}>
      {parseEmphasis(text).map((token, i) =>
        token.em ? (
          <span key={i} className="text-ink">
            {token.text}
          </span>
        ) : (
          <span key={i}>{token.text}</span>
        ),
      )}
    </Component>
  );
}
