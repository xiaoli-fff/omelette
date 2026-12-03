// The One-Pan Perfect Omelette — Node 22, standard library only.
//
// The program writes one omelette recipe to /output/entry.txt: exact
// amounts, step-by-step cooking with times and heat, two variations,
// and three tips for fluffy, golden, never rubbery. No trailing
// newline: the gate counts characters 1-1000 and the file holds
// exactly the recipe text.
//
// When run outside the grader's container, set MAKEFUN_OUTPUT_DIR to
// stand in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output is fully deterministic: no network access, no randomness,
// and nothing read from the clock or the environment besides the
// optional output-directory override above.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The gate's limits for this competition.
const GATE = { minChars: 1, maxChars: 1000 } as const;

// The entry, as lines. Keep these lines byte-for-byte identical.
const ENTRY_LINES = [
  'THE ONE-PAN PERFECT OMELETTE - Serves 1.',
  'You need: 3 large eggs, 1 tbsp butter, 2 tbsp milk, 30g cheddar, 2 tbsp ham, 1 tbsp chives, salt, pepper.',
  '1. Whisk eggs, milk, salt and pepper 30 seconds until mixed and slightly frothy.',
  '2. Melt butter in a small pan over medium heat until foaming and nutty, about 1 minute. Swirl to coat.',
  '3. Pour in the eggs. After 20 seconds, push set edges to the middle, tilting the pan so raw egg fills the gaps, about 1 minute, until the top is still slightly wet.',
  '4. Scatter cheddar, ham and chives over one half. Cook 30 seconds, fold over, slide onto a plate. Inside stays soft, never brown.',
  'VARIATIONS: Mushroom & Swiss - fry 3 sliced mushrooms first, swap cheddar for Swiss. Smoky Spanish - add paprika to the eggs, fill with chorizo and roasted pepper.',
  'TIPS: 1) Use room-temperature eggs, out 15 minutes early. 2) Take the pan off the heat while the top is still wet; leftover heat finishes it. 3) Never use high heat: brown spots mean the pan was too hot.',
] as const;

// Assemble the entry text from its lines, with no trailing newline.
// Lines are joined with a single newline; the joiner is a named helper
// so the assembly step is explicit and testable on its own.
const LINE_SEP = '\n';

function joinLines(lines: readonly string[]): string {
  return lines.join(LINE_SEP);
}

function buildEntry(): string {
  return joinLines(ENTRY_LINES);
}

// The sealed scorer accepts 1-1000 characters and rejects a
// whitespace-only entry, so check the text before writing anything.
// Count Unicode code points, not UTF-16 units. Returns the count.
function validateEntry(text: string): number {
  const count = [...text].length;
  if (text.trim().length === 0) {
    throw new Error('entry must not be blank');
  }
  if (count < GATE.minChars || count > GATE.maxChars) {
    throw new Error(
      `entry must be ${GATE.minChars}-${GATE.maxChars} characters, got ${count}`,
    );
  }
  return count;
}

// Resolve the output directory, defaulting to the grader's /output.
function resolveOutputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  return override !== undefined && override !== '' ? override : '/output';
}

function main(): void {
  const text = buildEntry();
  const charCount = validateEntry(text);
  const entryPath = join(resolveOutputDir(), 'entry.txt');
  mkdirSync(resolveOutputDir(), { recursive: true });
  writeFileSync(entryPath, text, 'utf8');
  console.log(`wrote ${entryPath} (${charCount} characters)`);
}

main();
