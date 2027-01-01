/**
 * Replaces unpaired UTF-16 surrogates with U+FFFD. encodeURIComponent throws
 * on them, and they can arrive through copy and paste. Paired surrogates
 * (emoji and other astral characters) are kept.
 */
export function wellFormed(text: string): string {
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = text.charCodeAt(i + 1);
      if (next >= 0xdc00 && next <= 0xdfff) {
        out += text[i] + text[i + 1];
        i++;
      } else {
        out += "\uFFFD";
      }
    } else if (code >= 0xdc00 && code <= 0xdfff) {
      out += "\uFFFD";
    } else {
      out += text[i];
    }
  }
  return out;
}

/** Percent-encodes text for a URL query value (spaces as %20, never "+"). */
export const encodeText = (text: string) =>
  encodeURIComponent(wellFormed(text));
