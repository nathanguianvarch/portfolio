export type Token = { text: string; em: boolean };

/** A word that must hug whatever came before it, e.g. a trailing comma. */
export type Word = Token & { tight: boolean };

/**
 * Copy is authored with `*asterisks*` around the words that should stand out.
 * Body text sits at --ink-muted and emphasised words jump to full --ink,
 * which is the Apple marketing-page treatment: a grey sentence where only
 * the words that carry the meaning are at full contrast.
 */
export function parseEmphasis(input: string): Token[] {
  const tokens: Token[] = [];
  const pattern = /\*([^*]+)\*/g;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > cursor) {
      tokens.push({ text: input.slice(cursor, match.index), em: false });
    }
    tokens.push({ text: match[1], em: true });
    cursor = match.index + match[0].length;
  }

  if (cursor < input.length) {
    tokens.push({ text: input.slice(cursor), em: false });
  }

  return tokens;
}

/** The same string with the markers removed - for aria-label and metadata. */
export function stripEmphasis(input: string): string {
  return input.replace(/\*/g, "");
}

/** Characters that hug the word before them when they start a token. */
const TIGHT_LEADING = /^[,.;:!?)\]}»…]/;

/**
 * Flattens marked-up copy into per-word tokens, preserving emphasis.
 *
 * Emphasis boundaries fall mid-sentence, so the punctuation that follows a
 * marked phrase ends up as its own word. Those are flagged `tight` and the
 * renderer drops the gap before them - otherwise the copy reads "Arkéa , and".
 */
export function toWords(input: string): Word[] {
  return parseEmphasis(input).flatMap(({ text, em }) =>
    text
      .split(/(\s+)/)
      .filter((part) => part.trim().length > 0)
      .map((word) => ({
        text: word,
        em,
        // Closing punctuation only, and deliberately no dashes: an em dash
        // here is a standalone separator that needs its spaces. Keep this
        // class free of hyphens — a stray one turns the neighbouring
        // characters into a range and silently matches the whole alphabet.
        tight: TIGHT_LEADING.test(word),
      })),
  );
}
