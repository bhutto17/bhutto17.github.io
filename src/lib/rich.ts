// Tiny markup for site copy:
//   ==words==   draws the highlighter on "words"
//   {{id}}      a number that opens its receipt (ids live in src/data/projects.ts)

export type Segment =
  | { kind: 'text'; value: string }
  | { kind: 'hl'; value: string; index: number; tight: boolean }
  | { kind: 'num'; id: string };

const pattern = /==(.+?)==|\{\{(.+?)\}\}/g;
const punctuation = /^[.,;:!?)’'"”]/;

export function parseRich(text: string, start = 0): Segment[] {
  const out: Segment[] = [];
  let last = 0;
  let index = start;
  for (const m of text.matchAll(pattern)) {
    const at = m.index ?? 0;
    if (at > last) out.push({ kind: 'text', value: text.slice(last, at) });
    last = at + m[0].length;
    // "tight" = punctuation follows, so the stroke must not run under it
    if (m[1] !== undefined) out.push({ kind: 'hl', value: m[1], index: index++, tight: punctuation.test(text.slice(last)) });
    else out.push({ kind: 'num', id: m[2] });
  }
  if (last < text.length) out.push({ kind: 'text', value: text.slice(last) });
  return out;
}
