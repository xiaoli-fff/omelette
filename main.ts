import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUTPUT_NAME = "entry.txt";

function buildTitle(): string {
  return "THE ONE-PAN PERFECT OMELETTE - Serves 1.";
}

function buildIngredients(): string {
  return "You need: 3 large eggs, 1 tbsp butter, 2 tbsp milk, 30g cheddar, 2 tbsp ham, 1 tbsp chives, salt, pepper.";
}

function buildSteps(): string[] {
  return [
    "1. Whisk eggs, milk, salt and pepper 30 seconds until mixed and slightly frothy.",
    "2. Melt butter in a small pan over medium heat until foaming and nutty, about 1 minute. Swirl to coat.",
    "3. Pour in the eggs. After 20 seconds, push set edges to the middle, tilting the pan so raw egg fills the gaps, about 1 minute, until the top is still slightly wet.",
    "4. Scatter cheddar, ham and chives over one half. Cook 30 seconds, fold over, slide onto a plate. Inside stays soft, never brown.",
  ];
}

function buildVariations(): string {
  return "VARIATIONS: Mushroom & Swiss - fry 3 sliced mushrooms first, swap cheddar for Swiss. Smoky Spanish - add paprika to the eggs, fill with chorizo and roasted pepper.";
}

function buildTips(): string {
  return "TIPS: 1) Use room-temperature eggs, out 15 minutes early. 2) Take the pan off the heat while the top is still wet; leftover heat finishes it. 3) Never use high heat: brown spots mean the pan was too hot.";
}

function renderRecipe(): string {
  const lines = [buildTitle(), buildIngredients(), ...buildSteps(), buildVariations(), buildTips()];
  return lines.join("\n");
}

function main(): void {
  const text = renderRecipe();
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const target = join(OUTPUT_DIR, OUTPUT_NAME);
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${target} (${text.length} characters)`);
}

main();
