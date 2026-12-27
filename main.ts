import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line = "Whisk 1 cup flour, 2 tsp baking powder, 1 tbsp sugar and salt with 3/4 cup milk and 1 egg, rest 10 minutes, fry on medium until bubbles pop, flip once.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), line + "\n", "utf8");
